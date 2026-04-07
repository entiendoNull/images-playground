import { Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import type { GalleryImage } from '@/contexts/gallery-context';

interface ImageCardProps {
  image: GalleryImage;
  size: number;
  onPress: () => void;
}

export function ImageCard({ image, size, onPress }: ImageCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { width: size, height: size },
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={{ uri: image.uri }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      {image.favorited && (
        <View style={styles.badge}>
          <IconSymbol name="star.fill" size={16} color="white" />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: Colors.placeholder,
  },
  pressed: {
    opacity: 0.8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'black',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
