import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";

import { GalleryGrid } from "@/components/gallery-grid";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useGallery } from "@/contexts/gallery-context";

export default function GalleryScreen() {
  const router = useRouter();
  const { images, addImage } = useGallery();
  const [isPickerLoading, setIsPickerLoading] = useState(false);

  function imagePressHandler(id: string) {
    router.push({ pathname: "/image/[id]", params: { id } });
  }

  async function addImagePressHandler() {
    if (isPickerLoading) return;
    if (process.env.EXPO_OS === "ios") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setIsPickerLoading(true);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Please allow access to your photo library in your device settings.",
      );
      setIsPickerLoading(false);
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
      exif: true,
    });

    if (result.canceled || !result.assets?.length) {
      setIsPickerLoading(false);
      return;
    }

    const asset = result.assets[0];
    addImage({
      uri: asset.uri,
      width: asset.width,
      height: asset.height,
      fileName: asset.fileName,
      fileSize: asset.fileSize,
      mimeType: asset.mimeType,
      exif: asset.exif,
    });
    setIsPickerLoading(false);
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={addImagePressHandler} style={styles.fab}>
              {isPickerLoading ? (
                <ActivityIndicator size="small" />
              ) : (
                <>
                  <Text style={{ fontSize: 16 }}>Add</Text>
                  <IconSymbol name="plus" size={16} color="#000" />
                </>
              )}
            </Pressable>
          ),
        }}
      />

      <GalleryGrid
        images={images}
        onImagePress={imagePressHandler}
        emptyIcon="photo.on.rectangle.angled"
        emptyTitle="No images yet"
        emptySubtitle="Tap the + button to add your first photo"
      />
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 4,
    padding: 8,
  },
});
