import { queryOptions } from '@tanstack/react-query';

import { fetchDemoTodo, fetchDemoTodos } from '@/lib/demo-api/todos/api';
import { keys } from '@/lib/tanstack';

export const getFetchTodosOptions = () =>
  queryOptions({
    queryKey: keys.todos.all,
    queryFn: () => fetchDemoTodos(),
    select: (data) => data.slice(0, 10), // Limit to first 10 todos for demo purposes
  });

export const getFetchTodoOptions = (id: number) =>
  queryOptions({
    queryKey: keys.todos.single(id),
    queryFn: () => fetchDemoTodo(id),
  });
