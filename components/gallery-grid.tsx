import { EmptyState } from "@/components/empty-state";
import { ImageCard } from "@/components/image-card";
import type { GalleryImage } from "@/contexts/gallery-context";
import type { SymbolViewProps } from "expo-symbols";
import { useCallback } from "react";
import {
  FlatList,
  type ListRenderItem,
  Platform,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

const COLUMNS = 2;
const HORIZONTAL_PADDING = 16;
const GAP = 16;

interface GalleryGridProps {
  images: GalleryImage[];
  onImagePress: (id: string) => void;
  emptyIcon: SymbolViewProps["name"];
  emptyTitle: string;
  emptySubtitle: string;
}

export function GalleryGrid({
  images,
  onImagePress,
  emptyIcon,
  emptyTitle,
  emptySubtitle,
}: GalleryGridProps) {
  const { width } = useWindowDimensions();
  const cardSize =
    (width - HORIZONTAL_PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS;

  const renderItem: ListRenderItem<GalleryImage> = useCallback(
    ({ item }) => (
      <ImageCard
        image={item}
        size={cardSize}
        onPress={() => onImagePress(item.id)}
      />
    ),
    [cardSize, onImagePress],
  );

  return (
    <FlatList
      data={images}
      numColumns={COLUMNS}
      keyExtractor={(item) => item.id}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Platform.select({ ios: 0, android: 100 }) },
      ]}
      columnWrapperStyle={images.length > 0 ? styles.row : undefined}
      renderItem={renderItem}
      ListEmptyComponent={
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle}
          subtitle={emptySubtitle}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    padding: HORIZONTAL_PADDING,
  },
  row: {
    gap: GAP,
    marginBottom: GAP,
  },
});
