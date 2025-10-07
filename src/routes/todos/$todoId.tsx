import { createFileRoute } from '@tanstack/react-router';

import { ErrorRoute } from '@/layouts/error-route';
import { getFetchTodoOptions } from '@/lib/demo-api/todos/queries';
import { useTodoById } from '@/lib/demo-api/todos/use-todos';
import { queryClient } from '@/lib/tanstack';

export const Route = createFileRoute('/todos/$todoId')({
  loader: async ({ params }) => {
    const { todoId } = params;
    return await queryClient.ensureQueryData(getFetchTodoOptions(Number(todoId)));
  },
  component: RouteComponent,
  errorComponent: ErrorRoute,
  pendingComponent: () => <div>Loading...</div>,
  pendingMs: 150,
  pendingMinMs: 450,
});

function RouteComponent() {
  const { todoId } = Route.useParams();
  const { data: todo } = useTodoById(Number(todoId));
  return (
    <section className='container mx-auto px-2'>
      <div className='flex flex-col items-center gap-2 py-8 text-center md:py-16 lg:py-20 xl:gap-4'>
        <h1>Todo Details</h1>
      </div>
      <div>
        <h2 className={todo?.completed ? 'line-through' : ''}>{todo?.title}</h2>
        <p>Status: {todo?.completed ? 'Completed' : 'Pending'}</p>
      </div>
    </section>
  )
}
