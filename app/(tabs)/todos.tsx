import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "@clerk/clerk-expo";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { OfflineIndicator } from "../../components/OfflineIndicator";
import { TodoItem } from "../../components/TodoItem";
import { AddTodoModal } from "../../components/AddTodoModal";
import { getLocalTodos, getLocalGroups } from "../../lib/database";
import { syncWithSupabase } from "../../lib/sync";
import { useNetwork } from "../../lib/NetworkContext";
import { sortTodos } from "../../utils/sorting";

export default function TodosScreen() {
  const { userId } = useAuth();
  const { isConnected } = useNetwork();
  const [todos, setTodos] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const loadData = async () => {
    if (!userId) return;

    try {
      const [todosData, groupsData] = await Promise.all([
        getLocalTodos(userId),
        getLocalGroups(userId),
      ]);

      setTodos(sortTodos(todosData as any[]));
      setGroups(groupsData as any[]);

      // Sync with Supabase if online
      if (isConnected) {
        await syncWithSupabase(userId);
        const updatedTodos = await getLocalTodos(userId);
        setTodos(sortTodos(updatedTodos as any[]));
      }
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userId]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData();
  }, [userId]);

  const handleAddTodo = () => {
    setModalVisible(true);
  };

  const handleTodoAdded = () => {
    loadData();
    setModalVisible(false);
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
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} onUpdate={loadData} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="checkbox-blank-circle-outline"
              size={64}
              color="#ccc"
            />
            <Text style={styles.emptyText}>No todos yet</Text>
            <Text style={styles.emptySubtext}>
              Tap the + button to create your first todo
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={todos.length === 0 && styles.emptyList}
      />

      <TouchableOpacity style={styles.fab} onPress={handleAddTodo}>
        <MaterialCommunityIcons name="plus" size={28} color="#fff" />
      </TouchableOpacity>

      <AddTodoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onTodoAdded={handleTodoAdded}
        groups={groups}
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
