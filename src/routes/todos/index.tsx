/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, Link } from '@tanstack/react-router';

import { ErrorRoute } from '@/layouts/error-route';
import { getFetchTodosOptions } from '@/lib/demo-api/todos/queries';
import { useTodosAll } from '@/lib/demo-api/todos/use-todos';
import { queryClient } from '@/lib/tanstack';

export const Route = createFileRoute('/todos/')({
  loader: async () => {
    await queryClient.ensureQueryData(getFetchTodosOptions());
  },
  component: RouteComponent,
  errorComponent: ErrorRoute,
  pendingComponent: () => <div>Loading...</div>,
  pendingMs: 150,
  pendingMinMs: 450,
});

function RouteComponent() {
  const { data: todos } = useTodosAll();
  return (
    <section className='container mx-auto px-2'>
      <div className='flex flex-col items-center gap-2 py-8 text-center md:py-16 lg:py-20 xl:gap-4'>
        <h1>Todos</h1>
      </div>
      <div>
        <ul>
          {todos?.map((todo: any) => (
            <Link
              key={todo.id}
              to={`/todos/${todo.id}`}
            >
              <li
                key={todo.id}
                className='border-b py-2'
              >
                <span className={todo.completed ? 'line-through' : ''}>{todo.title}</span>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </section>
  );
}
