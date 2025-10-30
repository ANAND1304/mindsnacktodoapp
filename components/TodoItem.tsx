import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { updateLocalTodo, deleteLocalTodo, addToSyncQueue } from "../lib/database";
import { supabase } from "../lib/supabase";
import { useNetwork } from "../lib/NetworkContext";
import { formatDate } from "../utils/date";

interface TodoItemProps {
  todo: any;
  onUpdate: () => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onUpdate }) => {
  const { isConnected } = useNetwork();
  const isCompleted = typeof todo.is_completed === 'number' 
    ? todo.is_completed === 1 
    : todo.is_completed;

  const handleToggleComplete = async () => {
    try {
      const newStatus = isCompleted ? 0 : 1;
      await updateLocalTodo(todo.id, { is_completed: newStatus });

      if (isConnected) {
        await supabase
          .from("todos")
          .update({ is_completed: newStatus === 1 })
          .eq("id", todo.id);
      } else {
        await addToSyncQueue("todos", todo.id, "update", {
          ...todo,
          is_completed: newStatus === 1,
        });
      }

      onUpdate();
    } catch (error) {
      Alert.alert("Error", "Failed to update todo");
    }
  };

  const handleDelete = () => {
    Alert.alert("Delete Todo", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteLocalTodo(todo.id);

            if (isConnected) {
              await supabase.from("todos").delete().eq("id", todo.id);
            } else {
              await addToSyncQueue("todos", todo.id, "delete", {});
            }

            onUpdate();
          } catch (error) {
            Alert.alert("Error", "Failed to delete todo");
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkContainer}
        onPress={handleToggleComplete}
      >
        <MaterialCommunityIcons
          name={isCompleted ? "checkbox-marked-circle" : "checkbox-blank-circle-outline"}
          size={28}
          color={isCompleted ? "#34C759" : "#007AFF"}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            isCompleted && styles.completedTitle,
          ]}
          numberOfLines={2}
        >
          {todo.title}
        </Text>
        {todo.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {todo.description}
          </Text>
        ) : null}
        <Text style={styles.date}>{formatDate(todo.created_at)}</Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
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
  checkContainer: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: "#999",
  },
  deleteButton: {
    padding: 5,
  },
});
