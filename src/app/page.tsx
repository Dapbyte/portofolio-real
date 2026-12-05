import { Suspense } from "react";
import { connection } from "next/server";
import { PortfolioClient } from "@/components/PortfolioClient";
import { getGalleryItems } from "@/lib/gallery";
import { getProjectItems } from "@/lib/projects";

async function PortfolioData() {
  await connection();
  const [galleryItems, projectItems] = await Promise.all([
    getGalleryItems(),
    getProjectItems(),
  ]);
  return (
    <PortfolioClient
      galleryItems={galleryItems}
      projectItems={projectItems}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <PortfolioData />
    </Suspense>
  );
}
