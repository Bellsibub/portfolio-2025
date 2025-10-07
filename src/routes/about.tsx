import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <section className='container mx-auto px-2'>
      <div className='flex flex-col items-center gap-2 py-8 text-center md:py-16 lg:py-20 xl:gap-4'>
        <h1>About Project Name</h1>
      </div>
    </section>
  );
}
