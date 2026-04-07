import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Icon,
  Label,
  NativeTabs,
  VectorIcon,
} from "expo-router/unstable-native-tabs";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: Infinity,
      retry: false,
    },
  },
});

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <QueryClientProvider client={queryClient}>
        <NativeTabs>
          <NativeTabs.Trigger name="(gallery)">
            <Icon
              sf={{
                default: "photo.on.rectangle",
                selected: "photo.on.rectangle.angled",
              }}
              androidSrc={
                <VectorIcon family={MaterialIcons} name="photo-library" />
              }
            />
            <Label>Gallery</Label>
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="favorites" role="favorites">
            <Icon
              sf={{ default: "star", selected: "star.fill" }}
              androidSrc={<VectorIcon family={MaterialIcons} name="star" />}
            />
            <Label>Favorites</Label>
          </NativeTabs.Trigger>
        </NativeTabs>
      </QueryClientProvider>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}
