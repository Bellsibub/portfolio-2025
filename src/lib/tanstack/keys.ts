export const keys = {
  todos: {
    all: ['todos'] as const,
    single: (id: number) => ['todos', id] as const,
    create: ['todos', 'create'] as const,
  },
};
