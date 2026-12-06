import type { ProjectItem } from "@/data/portfolio";

const loadedSrcs = new Set<string>();

export function getProjectGallery(project: ProjectItem): string[] {
  return project.images.length > 0 ? project.images : [project.img];
}

export function markImageDecoded(src: string): void {
  if (src) loadedSrcs.add(src);
}

export function isImageDecoded(src: string): boolean {
  return Boolean(src && loadedSrcs.has(src));
}
