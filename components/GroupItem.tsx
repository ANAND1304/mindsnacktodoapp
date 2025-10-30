import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface GroupItemProps {
  group: any;
  onEdit: () => void;
  onDelete: () => void;
}

export const GroupItem: React.FC<GroupItemProps> = ({ group, onEdit, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons name="folder" size={32} color="#007AFF" />
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {group.name}
        </Text>
        <Text style={styles.date}>
          Created {new Date(group.created_at).toLocaleDateString()}
        </Text>
      </View>

      <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
        <MaterialCommunityIcons name="pencil-outline" size={24} color="#007AFF" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
        <MaterialCommunityIcons name="delete-outline" size={24} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  iconContainer: {
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: "#999",
  },
  actionButton: {
    padding: 5,
    marginLeft: 8,
  },
});
