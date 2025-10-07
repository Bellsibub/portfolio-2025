type ErrorRouteProps = {
  error: unknown; // <-- not Error | null
} & React.HTMLAttributes<HTMLDivElement>;

export const ErrorRoute = ({ error, ...props }: ErrorRouteProps) => {
  const message =
    error instanceof Error ? error.message : typeof error === 'string' ? error : 'Unknown error';

  // include stack/details in dev only
  const details =
    import.meta.env.DEV && error instanceof Error
      ? error.stack
      : typeof error === 'object'
        ? JSON.stringify(error, null, 2)
        : undefined;

  return (
    <div
      className='w-full h-full flex items-center justify-center flex-col p-4 gap-4'
      {...props}
    >
      <p className='text-center text-lg'>Something went wrong. Please try again later.</p>

      <div className='max-w-[80ch] w-full rounded-md bg-muted p-4 text-sm'>
        <div className='font-semibold mb-2'>Error</div>
        <pre className='whitespace-pre-wrap break-words'>
          {message}
          {details ? `\n\n${details}` : null}
        </pre>
      </div>
    </div>
  );
};

ErrorRoute.displayName = 'ErrorRoute';
