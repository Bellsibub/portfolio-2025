import { Link } from '@tanstack/react-router';

export const NotFound = () => {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-4 py-8 text-center'>
      <h1>404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to='/'>Go back to home</Link>
    </div>
  );
};
NotFound.displayName = 'NotFound';
