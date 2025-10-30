export interface Todo {
  id: string;
  user_id: string;
  group_id: string;
  title: string;
  description?: string;
  is_completed: boolean | number;
  created_at: string;
  updated_at: string;
}

export interface Group {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}

export interface SyncQueueItem {
  id: number;
  table_name: string;
  record_id: string;
  operation: 'insert' | 'update' | 'delete';
  data: string;
  created_at: string;
}
