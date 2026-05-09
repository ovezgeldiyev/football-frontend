import { App } from '@/components/App.tsx';
import { ErrorBoundary } from '@/components/ErrorBoundary.tsx';
import { SplashScreen } from '@/components/SplashScreen.tsx';
import { UserProvider } from '@/lib/UserContext';

function ErrorBoundaryError({ error }: { error: unknown }) {
  return (
    <div>
      <p>An unhandled error occurred:</p>
      <blockquote>
        <code>
          {error instanceof Error
            ? error.message
            : typeof error === 'string'
              ? error
              : JSON.stringify(error)}
        </code>
      </blockquote>
    </div>
  );
}

export function Root() {
  return (
    <ErrorBoundary fallback={ErrorBoundaryError}>
      <UserProvider>
        <SplashScreen>
          <App/>
        </SplashScreen>
      </UserProvider>
    </ErrorBoundary>
  );
}
