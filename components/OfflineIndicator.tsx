import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNetwork } from "../lib/NetworkContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export const OfflineIndicator = () => {
  const { isConnected, isInternetReachable } = useNetwork();

  if (isConnected && isInternetReachable) {
    return null;
  }

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="wifi-off" size={16} color="#fff" />
      <Text style={styles.text}>
        {!isConnected
          ? "No Connection"
          : !isInternetReachable
          ? "No Internet"
          : "Offline Mode"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FF3B30",
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  text: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
