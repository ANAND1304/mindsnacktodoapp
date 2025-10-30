// lib/database.ts - Simplified version without SQLite
// This version works with Supabase only (no offline mode)

export const initDatabase = async () => {
  console.log('Using cloud-only mode');
  return null;
};

export const getDatabase = async () => {
  return null;
};

export const getLocalGroups = async (userId: string) => {
  return [];
};

export const addLocalGroup = async (group: any, userId: string) => {
  // Data saved to Supabase directly
};

export const updateLocalGroup = async (id: string, name: string) => {
  // Data updated in Supabase directly
};

export const deleteLocalGroup = async (id: string) => {
  // Data deleted from Supabase directly
};

export const getLocalTodos = async (userId: string, groupId?: string) => {
  return [];
};

export const addLocalTodo = async (todo: any, userId: string) => {
  // Data saved to Supabase directly
};

export const updateLocalTodo = async (id: string, updates: any) => {
  // Data updated in Supabase directly
};

export const deleteLocalTodo = async (id: string) => {
  // Data deleted from Supabase directly
};

export const addToSyncQueue = async (
  tableName: string,
  recordId: string,
  operation: 'insert' | 'update' | 'delete',
  data: any
) => {
  // No sync queue needed for cloud-only mode
};

export const getSyncQueue = async () => {
  return [];
};

export const clearSyncQueue = async () => {
  // No sync queue to clear
};

export const removeSyncQueueItem = async (id: number) => {
  // No sync queue items to remove
};
