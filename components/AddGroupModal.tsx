import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { addLocalGroup, updateLocalGroup, addToSyncQueue } from "../lib/database";
import { supabase } from "../lib/supabase";
import { useNetwork } from "../lib/NetworkContext";

interface AddGroupModalProps {
  visible: boolean;
  onClose: () => void;
  onGroupSaved: () => void;
  editingGroup?: any;
}

export const AddGroupModal: React.FC<AddGroupModalProps> = ({
  visible,
  onClose,
  onGroupSaved,
  editingGroup,
}) => {
  const { userId } = useAuth();
  const { isConnected } = useNetwork();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingGroup) {
      setName(editingGroup.name);
    } else {
      setName("");
    }
  }, [editingGroup, visible]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter a group name");
      return;
    }

    setLoading(true);
    try {
      if (editingGroup) {
        // Update existing group
        await updateLocalGroup(editingGroup.id, name.trim());

        if (isConnected) {
          await supabase
            .from("groups")
            .update({ name: name.trim() })
            .eq("id", editingGroup.id);
        } else {
          await addToSyncQueue("groups", editingGroup.id, "update", {
            ...editingGroup,
            name: name.trim(),
          });
        }
      } else {
        // Create new group
        const newGroup = {
          id: Math.random().toString(36).substr(2, 9),
          user_id: userId,
          name: name.trim(),
          created_at: new Date().toISOString(),
        };

        await addLocalGroup(newGroup, userId!);

        if (isConnected) {
          await supabase.from("groups").insert(newGroup);
        } else {
          await addToSyncQueue("groups", newGroup.id, "insert", newGroup);
        }
      }

      setName("");
      onGroupSaved();
    } catch (error) {
      Alert.alert("Error", "Failed to save group");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>
            {editingGroup ? "Edit Group" : "Add New Group"}
          </Text>

          <Text style={styles.label}>Group Name *</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter group name"
            editable={!loading}
          />

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={loading}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
              disabled={loading}
            >
              <Text style={styles.saveText}>
                {loading ? "Saving..." : "Save"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1a1a1a",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#1a1a1a",
  },
  input: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  buttons: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#f5f5f5",
  },
  saveButton: {
    backgroundColor: "#007AFF",
  },
  cancelText: {
    color: "#666",
    fontSize: 16,
    fontWeight: "600",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
