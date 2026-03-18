import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { Toaster } from 'sonner'
import { NotFoundError } from '@/features/errors/not-found-error'
import { GeneralError } from '@/features/errors/general-error'
import { NavigationProgress } from '@/components/navigation-progress'
import { QueryClient } from '@tanstack/react-query'
import type { AuthState } from '@/stores/auth-store'


interface RouterContext {
  auth: AuthState | null
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({

  component: () => (
    <>
      <Outlet />

      <NavigationProgress />
      <Toaster position="top-right" expand={false} />

      {import.meta.env.MODE === 'development' && (
        <>

          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />

        </>
      )}

    </>
  ),

  notFoundComponent: NotFoundError,

  errorComponent: GeneralError,
})
