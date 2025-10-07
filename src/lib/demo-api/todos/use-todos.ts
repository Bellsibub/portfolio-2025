import { useMutation, useQuery } from '@tanstack/react-query';

import { createDemoTodo } from '@/lib/demo-api/todos/api';
import { getFetchTodoOptions, getFetchTodosOptions } from '@/lib/demo-api/todos/queries';
import { keys, queryClient } from '@/lib/tanstack';

export const useTodosAll = () => {
  return useQuery(getFetchTodosOptions());
};
export const useTodoById = (id: number) => {
  return useQuery(getFetchTodoOptions(id));
};
export const useTodoCreate = () => {
  return useMutation({
    mutationKey: keys.todos.create,
    mutationFn: (title: string) => createDemoTodo(title),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: keys.todos.all });
    },
  });
};
