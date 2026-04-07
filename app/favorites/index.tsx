import { useRouter } from "expo-router";

import { GalleryGrid } from "@/components/gallery-grid";
import { useGallery } from "@/contexts/gallery-context";

export default function FavoritesScreen() {
  const router = useRouter();
  const { images } = useGallery();

  const favorites = images.filter((img) => img.favorited);

  function imagePressHandler(id: string) {
    router.push({
      pathname: "/favorites/favorite/[id]",
      params: { id, variant: "favorites" },
    });
  }

  return (
    <GalleryGrid
      images={favorites}
      onImagePress={imagePressHandler}
      emptyIcon="star"
      emptyTitle="No favorites yet"
      emptySubtitle="Star images from your gallery to see them here"
    />
  );
}
