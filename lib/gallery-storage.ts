import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GalleryImage } from '@/contexts/gallery-context';

const STORAGE_KEY = 'gallery-images';

export async function loadImages(): Promise<GalleryImage[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveImages(images: GalleryImage[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(images));
}
