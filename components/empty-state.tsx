import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors, Fonts } from "@/constants/theme";
import type { SymbolViewProps } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

interface EmptyStateProps {
  icon: SymbolViewProps["name"];
  title: string;
  subtitle: string;
}

export function EmptyState({ icon, title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <IconSymbol name={icon} size={64} color={Colors.border} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 200,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: Fonts?.rounded,
    color: Colors.text,
    marginTop: 16,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 6,
    textAlign: "center",
    lineHeight: 20,
  },
});
