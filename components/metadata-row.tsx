import { StyleSheet, Text, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors, Fonts } from "@/constants/theme";

export function MetadataRow({
  icon,
  label,
  value,
}: {
  icon: Parameters<typeof IconSymbol>[0]["name"];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <IconSymbol
        name={icon}
        size={18}
        color={Colors.textSecondary}
        style={styles.icon}
      />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  icon: {
    marginRight: 12,
    width: 22,
  },
  label: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontFamily: Fonts?.sans,
    flex: 1,
  },
  value: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: "500",
    fontFamily: Fonts?.sans,
    textAlign: "right",
    flexShrink: 1,
    maxWidth: "55%",
  },
});
