import { createRootRoute, Link, Outlet } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div className='flex min-h-svh flex-col'>
      <nav className='flex gap-4 p-4 bg-slate-200 items-center justify-center'>
        <Link
          to='/'
          activeProps={{ className: 'font-bold' }}
        >
          Home
        </Link>{' '}
        <Link
          to='/about'
          activeProps={{ className: 'font-bold' }}
        >
          About
        </Link>
        <Link
          to='/todos'
          activeProps={{ className: 'font-bold' }}
        >
          Todos
        </Link>
      </nav>
      <main className='flex flex-1 flex-col'>
        <Outlet />
      </main>
      <footer className='bg-accent py-4'>
        <div className='container mx-auto text-center'>
          <p>&copy; 2025 Project Name. All rights reserved.</p>
          <p>Made with ❤️ by dev</p>
        </div>
      </footer>
    </div>
  );
}
