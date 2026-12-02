import { HomePageShell } from "@/components/HomePageShell";
import { getGalleryImages } from "@/lib/gallery";

export default async function V1Page() {
  const galleryImages = await getGalleryImages();
  return <HomePageShell galleryImages={galleryImages} />;
}
