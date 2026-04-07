import { Stack } from "expo-router/stack";

export default function FavoritesLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "Favorites",
          headerLargeTitleEnabled: true,
        }}
      />
      <Stack.Screen name="favorite/[id]" options={{ title: "Image details" }} />
    </Stack>
  );
}
