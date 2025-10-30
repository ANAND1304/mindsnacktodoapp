import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { OfflineIndicator } from "../../components/OfflineIndicator";
import { GroupItem } from "../../components/GroupItem";
import { AddGroupModal } from "../../components/AddGroupModal";
import { getLocalGroups, deleteLocalGroup, addToSyncQueue } from "../../lib/database";
import { supabase } from "../../lib/supabase";
import { useNetwork } from "../../lib/NetworkContext";

export default function GroupsScreen() {
  const { userId } = useAuth();
  const { isConnected } = useNetwork();
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGroup, setEditingGroup] = useState<any>(null);

  const loadGroups = async () => {
    if (!userId) return;

    try {
      const groupsData = await getLocalGroups(userId);
      setGroups(groupsData as any[]);
    } catch (error) {
      console.error("Error loading groups:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGroups();
  }, [userId]);

  const handleAddGroup = () => {
    setEditingGroup(null);
    setModalVisible(true);
  };

  const handleEditGroup = (group: any) => {
    setEditingGroup(group);
    setModalVisible(true);
  };

  const handleDeleteGroup = async (group: any) => {
    Alert.alert(
      "Delete Group",
      `Are you sure you want to delete "${group.name}"? All todos in this group will also be deleted.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteLocalGroup(group.id);

              if (isConnected) {
                await supabase.from("groups").delete().eq("id", group.id);
              } else {
                await addToSyncQueue("groups", group.id, "delete", {});
              }

              loadGroups();
            } catch (error) {
              Alert.alert("Error", "Failed to delete group");
            }
          },
        },
      ]
    );
  };

  const handleGroupSaved = () => {
    loadGroups();
    setModalVisible(false);
    setEditingGroup(null);
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <OfflineIndicator />

      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <GroupItem
            group={item}
            onEdit={() => handleEditGroup(item)}
            onDelete={() => handleDeleteGroup(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="folder-outline"
              size={64}
              color="#ccc"
            />
            <Text style={styles.emptyText}>No groups yet</Text>
            <Text style={styles.emptySubtext}>
              Create groups to organize your todos
            </Text>
          </View>
        }
        contentContainerStyle={groups.length === 0 && styles.emptyList}
      />

      <TouchableOpacity style={styles.fab} onPress={handleAddGroup}>
        <MaterialCommunityIcons name="plus" size={28} color="#fff" />
      </TouchableOpacity>

      <AddGroupModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingGroup(null);
        }}
        onGroupSaved={handleGroupSaved}
        editingGroup={editingGroup}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#666",
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginTop: 8,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
