import fs from "fs";
import path from "path";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectJsonEntry extends Omit<ProjectItem, "img" | "images" | "tags"> {
  slug?: string;
  img?: string;
  images?: string[];
  tags?: string[];
  enabled?: boolean;
}

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function publicFileExists(webPath: string): boolean {
  if (!webPath) return false;
  if (/^https?:\/\//i.test(webPath)) return true;
  const rel = webPath.startsWith("/") ? webPath.slice(1) : webPath;
  const absPath = path.join(process.cwd(), "public", rel);
  try {
    return fs.existsSync(absPath) && fs.statSync(absPath).isFile();
  } catch {
    return false;
  }
}

function readFolderImages(absDir: string, webPrefix: string): string[] {
  if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) return [];
  return fs
    .readdirSync(absDir)
    .filter((file) => IMAGE_EXTS.has(path.extname(file).toLowerCase()))
    .sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
    )
    .map((file) => `${webPrefix}/${file}`);
}

function formatTitleFromSlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export async function getProjectItems(): Promise<ProjectItem[]> {
  const dir = path.join(process.cwd(), "public", "images", "projects");
  if (!fs.existsSync(dir)) return [];

  const jsonPath = path.join(dir, "projects.json");
  let entries: ProjectJsonEntry[] = [];

  if (fs.existsSync(jsonPath)) {
    try {
      const parsed = JSON.parse(
        fs.readFileSync(jsonPath, "utf8")
      ) as ProjectJsonEntry[];
      if (Array.isArray(parsed)) {
        entries = parsed.filter((e) => e && typeof e.title === "string");
      }
    } catch {
      entries = [];
    }
  }

  // In local development, sync project subfolders into projects.json (new folders added as enabled: false drafts)
  if (process.env.NODE_ENV === "development") {
    const bySlug = new Map<string, ProjectJsonEntry>();
    for (const entry of entries) {
      const slug = entry.slug?.trim();
      if (slug) bySlug.set(slug, entry);
    }

    let changed = false;
    const subDirs = fs.readdirSync(dir, { withFileTypes: true });
    for (const d of subDirs) {
      if (!d.isDirectory()) continue;
      const subImages = readFolderImages(
        path.join(dir, d.name),
        `/images/projects/${d.name}`
      );
      if (subImages.length === 0) continue;

      const existing = bySlug.get(d.name);
      if (!existing) {
        entries.push({
          slug: d.name,
          enabled: false,
          title: formatTitleFromSlug(d.name),
          period: "2026",
          role: "Full Stack Developer",
          images: subImages,
          desc: {
            en: "Add English project description here.",
            id: "Tambahkan deskripsi proyek bahasa Indonesia di sini.",
          },
          highlights: {
            en: [],
            id: [],
          },
          techStack: [],
        });
        changed = true;
      } else {
        const currentImages = Array.isArray(existing.images)
          ? existing.images
          : [];
        const existingSet = new Set(currentImages);
        const added = subImages.filter((img) => !existingSet.has(img));
        if (added.length > 0) {
          existing.images = [...currentImages, ...added];
          changed = true;
        }
      }
    }

    for (const entry of entries) {
      const slug = entry.slug?.trim();
      const folderImages = slug
        ? readFolderImages(path.join(dir, slug), `/images/projects/${slug}`)
        : [];
      const validJsonImages = Array.isArray(entry.images)
        ? entry.images.filter((img) => Boolean(img) && publicFileExists(img))
        : [];
      const hasAnyImage =
        validJsonImages.length > 0 ||
        folderImages.length > 0 ||
        Boolean(entry.img && publicFileExists(entry.img));

      if (!hasAnyImage && entry.enabled !== false) {
        entry.enabled = false;
        changed = true;
      } else if (
        hasAnyImage &&
        entry.enabled !== true &&
        entry.desc?.en !== "Add English project description here."
      ) {
        entry.enabled = true;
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

  // Web renders strictly from projects.json (skip disabled or projects with no existing images)
  return entries
    .filter((entry) => entry.enabled !== false)
    .flatMap((entry) => {
      const slug = entry.slug?.trim();
      const folderImages = slug
        ? readFolderImages(path.join(dir, slug), `/images/projects/${slug}`)
        : [];
      const jsonImages = Array.isArray(entry.images)
        ? entry.images.filter((img) => Boolean(img) && publicFileExists(img))
        : [];
      const fallbackImg =
        entry.img && publicFileExists(entry.img) ? [entry.img] : [];
      const merged = Array.from(
        new Set([...jsonImages, ...folderImages, ...fallbackImg])
      );

      if (merged.length === 0) return [];

      return [
        {
          ...entry,
          tags: entry.tags ?? [],
          img: merged[0],
          images: merged,
        },
      ];
    });
}
