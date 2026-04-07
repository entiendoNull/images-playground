import { Stack } from "expo-router/stack";

export default function GalleryLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "Gallery",
          headerLargeTitleEnabled: true,
        }}
      />
      <Stack.Screen name="image/[id]" options={{ title: "Image details" }} />
    </Stack>
  );
}
