import fs from "fs";
import path from "path";
import type { GalleryItem } from "@/data/portfolio";

type GalleryAspect = "portrait" | "square" | "landscape";

interface GalleryJsonEntry {
  file: string;
  title?: string;
  category?: string;
  cat?: string;
  aspect?: GalleryAspect;
  enabled?: boolean;
}

const ASPECT_DIMENSIONS: Record<GalleryAspect, [number, number]> = {
  portrait: [2.05, 2.85],
  square: [2.7, 2.7],
  landscape: [3.15, 2.65],
};

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function parseExifOrientation(app1: Buffer): number {
  if (app1.length < 14 || app1.toString("ascii", 0, 6) !== "Exif\0\0") return 1;
  const tiffStart = 6;
  const le = app1.toString("ascii", tiffStart, tiffStart + 2) === "II";
  const u16 = (off: number) =>
    le ? app1.readUInt16LE(off) : app1.readUInt16BE(off);
  const u32 = (off: number) =>
    le ? app1.readUInt32LE(off) : app1.readUInt32BE(off);
  if (u16(tiffStart + 2) !== 0x002a) return 1;
  const ifdOffset = tiffStart + u32(tiffStart + 4);
  if (ifdOffset + 2 > app1.length) return 1;
  const count = u16(ifdOffset);
  for (let i = 0; i < count; i++) {
    const entry = ifdOffset + 2 + i * 12;
    if (entry + 12 > app1.length) break;
    if (u16(entry) === 0x0112) {
      return u16(entry + 8);
    }
  }
  return 1;
}

function readImageDimensions(filePath: string): { width: number; height: number } | null {
  let fd: number | null = null;
  try {
    fd = fs.openSync(filePath, "r");
    const head = Buffer.alloc(32);
    const bytesRead = fs.readSync(fd, head, 0, head.length, 0);
    if (bytesRead < 24) return null;

    // PNG
    if (
      head[0] === 0x89 &&
      head[1] === 0x50 &&
      head[2] === 0x4e &&
      head[3] === 0x47
    ) {
      return {
        width: head.readUInt32BE(16),
        height: head.readUInt32BE(20),
      };
    }

    // WebP
    if (
      head.toString("ascii", 0, 4) === "RIFF" &&
      head.toString("ascii", 8, 12) === "WEBP"
    ) {
      const chunk = head.toString("ascii", 12, 16);
      if (chunk === "VP8 " && bytesRead >= 30) {
        return {
          width: head.readUInt16LE(26) & 0x3fff,
          height: head.readUInt16LE(28) & 0x3fff,
        };
      }
      if (chunk === "VP8L" && bytesRead >= 25) {
        const b = head.readUInt32LE(21);
        return {
          width: (b & 0x3fff) + 1,
          height: ((b >> 14) & 0x3fff) + 1,
        };
      }
      if (chunk === "VP8X" && bytesRead >= 30) {
        return {
          width: (head[24] | (head[25] << 8) | (head[26] << 16)) + 1,
          height: (head[27] | (head[28] << 8) | (head[29] << 16)) + 1,
        };
      }
    }

    // JPEG: walk markers directly on fd so large APP/ICC segments never truncate SOF
    if (head[0] === 0xff && head[1] === 0xd8) {
      const stat = fs.fstatSync(fd);
      const fileSize = stat.size;
      const segHead = Buffer.alloc(9);
      let offset = 2;
      let orientation = 1;

      while (offset + 4 < fileSize) {
        const n = fs.readSync(fd, segHead, 0, 4, offset);
        if (n < 4) break;
        if (segHead[0] !== 0xff) {
          offset += 1;
          continue;
        }
        const marker = segHead[1];
        if (marker === 0xff) {
          offset += 1;
          continue;
        }
        if (marker === 0xd9 || marker === 0xda) break;
        if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
          offset += 2;
          continue;
        }

        const segLen = segHead.readUInt16BE(2);
        if (segLen < 2) break;

        if (marker === 0xe1 && segLen >= 16 && segLen <= 65535) {
          const app1 = Buffer.alloc(Math.min(segLen - 2, 4096));
          fs.readSync(fd, app1, 0, app1.length, offset + 4);
          const parsedOrient = parseExifOrientation(app1);
          if (parsedOrient >= 1 && parsedOrient <= 8) orientation = parsedOrient;
        }

        const isSof =
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf);
        if (isSof && offset + 9 <= fileSize) {
          fs.readSync(fd, segHead, 0, 9, offset);
          const rawH = segHead.readUInt16BE(5);
          const rawW = segHead.readUInt16BE(7);
          const rotated = orientation >= 5 && orientation <= 8;
          return rotated
            ? { width: rawH, height: rawW }
            : { width: rawW, height: rawH };
        }

        offset += 2 + segLen;
      }
    }
  } catch {
    return null;
  } finally {
    if (fd !== null) {
      try {
        fs.closeSync(fd);
      } catch {
        // ignore close error
      }
    }
  }
  return null;
}

function detectAspect(filePath: string): GalleryAspect {
  const dims = readImageDimensions(filePath);
  if (!dims || dims.width <= 0 || dims.height <= 0) return "square";
  const ratio = dims.width / dims.height;
  if (ratio > 1.15) return "landscape";
  if (ratio < 1 / 1.15) return "portrait";
  return "square";
}

function formatTitleFromSlug(baseName: string): string {
  const cleaned = baseName
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  if (!cleaned) return `Gallery ${baseName}`;
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const dir = path.join(process.cwd(), "public", "images", "gallery");
  if (!fs.existsSync(dir)) return [];

  const jsonPath = path.join(dir, "gallery.json");
  let entries: GalleryJsonEntry[] = [];

  if (fs.existsSync(jsonPath)) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(jsonPath, "utf8")
      ) as GalleryJsonEntry[];
      if (Array.isArray(parsed)) {
        entries = parsed.filter((e) => e && typeof e.file === "string");
      }
    } catch {
      entries = [];
    }
  }

  const diskFiles = fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTS.has(path.extname(file).toLowerCase()))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    );

  const diskSet = new Set(diskFiles);

  // In local development, sync gallery.json with disk (new files -> enabled: true, missing files -> enabled: false)
  if (process.env.NODE_ENV === "development") {
    const knownFiles = new Set(entries.map((e) => e.file));
    let changed = false;

    for (const entry of entries) {
      const exists = diskSet.has(entry.file);
      if (!exists && entry.enabled !== false) {
        entry.enabled = false;
        changed = true;
      } else if (exists && entry.enabled !== true) {
        entry.enabled = true;
        changed = true;
      }
    }

    for (const file of diskFiles) {
      if (!knownFiles.has(file)) {
        const baseName = path.basename(file, path.extname(file));
        entries.push({
          file,
          title: formatTitleFromSlug(baseName),
          category: "Visual Documentation",
          enabled: true,
        });
        knownFiles.add(file);
        changed = true;
      }
    }

    if (changed) {
      try {
        fs.writeFileSync(jsonPath, `${JSON.stringify(entries, null, 2)}\n`, "utf8");
      } catch {
        // ignore write errors
      }
    }
  }

  // Web renders strictly from gallery.json (skip disabled or missing files)
  return entries
    .filter((entry) => entry.enabled !== false && diskSet.has(entry.file))
    .map((entry) => {
      const baseName = path.basename(entry.file, path.extname(entry.file));
      const aspect =
        entry.aspect && entry.aspect in ASPECT_DIMENSIONS
          ? entry.aspect
          : detectAspect(path.join(dir, entry.file));
      const [w, h] = ASPECT_DIMENSIONS[aspect];

      return {
        title: entry.title || formatTitleFromSlug(baseName),
        cat: entry.category || entry.cat || "Visual Documentation",
        img: `/images/gallery/${entry.file}`,
        w,
        h,
      };
    });
}
