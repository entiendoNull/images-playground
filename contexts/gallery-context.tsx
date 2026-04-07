import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { loadImages, saveImages } from '@/lib/gallery-storage';

export interface GalleryImage {
  id: string;
  uri: string;
  favorited: boolean;
  addedAt: number;
  width?: number;
  height?: number;
  fileName?: string | null;
  fileSize?: number;
  mimeType?: string;
  exif?: Record<string, any> | null;
}

export type AddImageData = Omit<GalleryImage, 'id' | 'favorited' | 'addedAt'>;

const QUERY_KEY = ['gallery-images'] as const;

export function useGallery() {
  const queryClient = useQueryClient();

  const { data: images = [] } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: loadImages,
  });

  const addMutation = useMutation({
    mutationFn: async (data: AddImageData) => {
      const prev = await loadImages();
      const next = [
        { ...data, id: Date.now().toString(), favorited: false, addedAt: Date.now() },
        ...prev,
      ];
      await saveImages(next);
      return next;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEY, data);
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const prev = await loadImages();
      const next = prev.filter((img) => img.id !== id);
      await saveImages(next);
      return next;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<GalleryImage[]>(QUERY_KEY);
      queryClient.setQueryData<GalleryImage[]>(QUERY_KEY, (old = []) =>
        old.filter((img) => img.id !== id),
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) queryClient.setQueryData(QUERY_KEY, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async (id: string) => {
      const prev = await loadImages();
      const next = prev.map((img) =>
        img.id === id ? { ...img, favorited: !img.favorited } : img,
      );
      await saveImages(next);
      return next;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<GalleryImage[]>(QUERY_KEY);
      queryClient.setQueryData<GalleryImage[]>(QUERY_KEY, (old = []) =>
        old.map((img) =>
          img.id === id ? { ...img, favorited: !img.favorited } : img,
        ),
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) queryClient.setQueryData(QUERY_KEY, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  function addImage(data: AddImageData) {
    addMutation.mutate(data);
  }

  function removeImage(id: string) {
    removeMutation.mutate(id);
  }

  function toggleFavorite(id: string) {
    toggleFavoriteMutation.mutate(id);
  }

  function getImageById(id: string) {
    return images.find((img) => img.id === id);
  }

  return { images, addImage, removeImage, toggleFavorite, getImageById };
}
