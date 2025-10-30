import { supabase } from './supabase';
import {
  getSyncQueue,
  removeSyncQueueItem,
  addLocalGroup,
  addLocalTodo,
} from './database';

export const syncWithSupabase = async (userId: string) => {
  try {
    await processSyncQueue();
    await pullDataFromSupabase(userId);
    return { success: true };
  } catch (error) {
    console.error('Sync error:', error);
    return { success: false, error };
  }
};

const processSyncQueue = async () => {
  const queue = await getSyncQueue();

  for (const item of queue as any[]) {
    try {
      const data = JSON.parse(item.data);

      if (item.table_name === 'groups') {
        if (item.operation === 'insert' || item.operation === 'update') {
          await supabase.from('groups').upsert(data);
        } else if (item.operation === 'delete') {
          await supabase.from('groups').delete().eq('id', item.record_id);
        }
      } else if (item.table_name === 'todos') {
        if (item.operation === 'insert' || item.operation === 'update') {
          await supabase.from('todos').upsert(data);
        } else if (item.operation === 'delete') {
          await supabase.from('todos').delete().eq('id', item.record_id);
        }
      }

      await removeSyncQueueItem(item.id);
    } catch (error) {
      console.error(`Failed to sync item ${item.id}:`, error);
    }
  }
};

const pullDataFromSupabase = async (userId: string) => {
  const { data: groups, error: groupsError } = await supabase
    .from('groups')
    .select('*')
    .eq('user_id', userId);

  if (!groupsError && groups) {
    for (const group of groups) {
      await addLocalGroup(group, userId);
    }
  }

  const { data: todos, error: todosError } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', userId);

  if (!todosError && todos) {
    for (const todo of todos) {
      await addLocalTodo(todo, userId);
    }
  }
};
