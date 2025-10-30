export interface Todo {
  id: string;
  title: string;
  description?: string;
  is_completed: boolean | number;
  created_at: string;
  updated_at: string;
  group_id: string;
}

export const sortTodos = (todos: Todo[]): Todo[] => {
  return todos.sort((a, b) => {
    const aCompleted = typeof a.is_completed === 'number' ? a.is_completed === 1 : a.is_completed;
    const bCompleted = typeof b.is_completed === 'number' ? b.is_completed === 1 : b.is_completed;

    if (aCompleted !== bCompleted) {
      return aCompleted ? 1 : -1;
    }

    const dateA = new Date(a.created_at).getTime();
    const dateB = new Date(b.created_at).getTime();
    return dateB - dateA;
  });
};

export const groupAndSortTodos = (todos: Todo[], groups: any[]) => {
  const grouped: Record<string, Todo[]> = {};

  groups.forEach((group) => {
    grouped[group.id] = [];
  });

  todos.forEach((todo) => {
    if (grouped[todo.group_id]) {
      grouped[todo.group_id].push(todo);
    }
  });

  Object.keys(grouped).forEach((groupId) => {
    grouped[groupId] = sortTodos(grouped[groupId]);
  });

  return grouped;
};
