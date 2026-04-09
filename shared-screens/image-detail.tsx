import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { MetadataRow } from "@/components/metadata-row";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors, Fonts } from "@/constants/theme";
import { useGallery } from "@/contexts/gallery-context";
import {
  formatFileSize,
  formatShutterSpeed,
  parseExifDate,
} from "@/lib/format";

export default function ImageDetail() {
  const { id, variant = "gallery" } = useLocalSearchParams<{
    id: string;
    variant?: "gallery" | "favorites";
  }>();
  const router = useRouter();
  const { getImageById, toggleFavorite, removeImage } = useGallery();

  const image = getImageById(id);

  const [manipulatedUri, setManipulatedUri] = useState<string | undefined>();
  const [isManipulating, setIsManipulating] = useState<boolean>(true);

  const displayUri = image?.uri ?? manipulatedUri;

  function goBackPressHandler() {
    router.back();
  }

  if (!image) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Image not found</Text>
        <Pressable onPress={goBackPressHandler} style={styles.backButton}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const exif = image.exif;

  const parsedDate =
    parseExifDate(exif?.DateTimeOriginal) ?? new Date(image.addedAt);
  const formattedDate = parsedDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const dimensions =
    image.width && image.height ? `${image.width} x ${image.height}` : null;
  const fileSize = formatFileSize(image.fileSize);
  const cameraModel = exif?.Model || null;
  const aperture = exif?.FNumber ? `f/${exif.FNumber}` : null;
  const iso = exif?.ISOSpeedRatings?.[0] ?? exif?.ISO ?? null;
  const shutterSpeed = formatShutterSpeed(exif?.ExposureTime);
  const focalLength = exif?.FocalLength ? `${exif.FocalLength}mm` : null;

  function handleRotate(degrees: number) {
    if (!displayUri) return;
    if (process.env.EXPO_OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    setIsManipulating(true);

    const context: any = ImageManipulator.manipulate(displayUri);
    context.rotate(degrees);

    const imageRef = context.renderAsync();
    const result = imageRef.saveAsync({
      compress: 0.8,
      format: SaveFormat.JPEG,
    });

    setIsManipulating(false);
    setManipulatedUri(result.uri);
  }

  function handleToggleFavorite() {
    if (process.env.EXPO_OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    toggleFavorite(id);
  }

  function removeFavoritePressHandler() {
    handleToggleFavorite();
    router.back();
  }

  function handleRemove() {
    if (process.env.EXPO_OS === "ios") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
    removeImage(id);
    router.back();
  }

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        paddingBottom: Platform.select({
          ios: 0,
          android: 100,
        }),
      }}
    >
      {/* Hero image section */}
      <View style={styles.imageSection}>
        <Image
          source={{ uri: displayUri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={300}
        />

        <View style={styles.actionOverlay}>
          {variant === "gallery" ? (
            <>
              <Pressable
                onPress={handleToggleFavorite}
                style={({ pressed }) => [
                  styles.actionPill,
                  image.favorited && styles.actionPillFavorited,
                  pressed && styles.overlayButtonPressed,
                ]}
              >
                <IconSymbol
                  name={image.favorited ? "star.fill" : "star"}
                  size={18}
                  color={image.favorited ? Colors.favorite : "#FFFFFF"}
                />
                <Text style={styles.actionPillText}>
                  {image.favorited ? "Favorited" : "Favorite"}
                </Text>
              </Pressable>

              <Pressable
                onPress={handleRemove}
                style={({ pressed }) => [
                  styles.actionPill,
                  styles.actionPillDanger,
                  pressed && styles.overlayButtonPressed,
                ]}
              >
                <IconSymbol name="trash" size={18} color="#FFFFFF" />
                <Text style={styles.actionPillText}>Remove</Text>
              </Pressable>
            </>
          ) : (
            <Pressable
              onPress={removeFavoritePressHandler}
              style={({ pressed }) => [
                styles.actionPill,
                styles.actionPillDanger,
                pressed && styles.overlayButtonPressed,
              ]}
            >
              <IconSymbol name="star.slash" size={18} color="#FFFFFF" />
              <Text style={styles.actionPillText}>Remove from Favorites</Text>
            </Pressable>
          )}
        </View>

        {variant === "gallery" && (
          <View style={styles.rotateOverlay}>
            <Pressable
              onPress={() => handleRotate(-90)}
              style={({ pressed }) => [
                styles.actionPill,
                pressed && styles.overlayButtonPressed,
              ]}
            >
              <IconSymbol name="rotate.left" size={18} color="#FFFFFF" />
              <Text style={styles.actionPillText}>Rotate Left</Text>
            </Pressable>

            <Pressable
              onPress={() => handleRotate(90)}
              style={({ pressed }) => [
                styles.actionPill,
                pressed && styles.overlayButtonPressed,
              ]}
            >
              <IconSymbol name="rotate.right" size={18} color="#FFFFFF" />
              <Text style={styles.actionPillText}>Rotate Right</Text>
            </Pressable>
          </View>
        )}
      </View>

      {isManipulating && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.loader} />
        </View>
      )}

      {/* Metadata section */}
      <View style={styles.metadataSection}>
        <Text style={styles.metadataSectionTitle}>Details</Text>
        <View style={styles.metadataCard}>
          <MetadataRow icon="calendar" label="Date" value={formattedDate} />
          {dimensions && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow icon="ruler" label="Dimensions" value={dimensions} />
            </>
          )}
          {fileSize && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow icon="doc" label="File Size" value={fileSize} />
            </>
          )}
          {cameraModel && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow icon="camera" label="Camera" value={cameraModel} />
            </>
          )}
          {focalLength && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow
                icon="circle.circle"
                label="Focal Length"
                value={focalLength}
              />
            </>
          )}
          {aperture && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow
                icon="circle.circle"
                label="Aperture"
                value={aperture}
              />
            </>
          )}
          {iso != null && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow icon="number" label="ISO" value={String(iso)} />
            </>
          )}
          {shutterSpeed && (
            <>
              <View style={styles.metadataDivider} />
              <MetadataRow
                icon="timer"
                label="Shutter Speed"
                value={shutterSpeed}
              />
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  imageSection: {
    width: "100%",
    aspectRatio: 3 / 4,
    backgroundColor: "#000",
  },
  actionOverlay: {
    position: "absolute",
    top: 16,
    right: 16,
    left: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 10,
  },
  rotateOverlay: {
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  actionPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderCurve: "continuous",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  actionPillFavorited: {
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  actionPillDanger: {
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  overlayButtonPressed: {
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  actionPillText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    fontFamily: Fonts?.sans,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  metadataSection: {
    padding: 16,
  },
  metadataSectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
    fontFamily: Fonts?.sans,
  },
  metadataCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderCurve: "continuous",
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  metadataDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: 50,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderCurve: "continuous",
    backgroundColor: Colors.primary,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});
