import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { QueryClient, QueryCache, QueryClientProvider } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { toast } from 'sonner'
import { handleServerError } from '@/lib/handle-server-error'
import { removeGlobalAuth, useGlobalAuth, useGlobalAuthStore } from '@/stores/auth-store'
import { TooltipProvider } from "@/components/ui/tooltip"

import '@/styles/global.css'

// import generated route tree
import { routeTree } from '@/routeTree.gen'
import { ThemeProvider } from '@/context/theme-provider'
import React from 'react'
import { ApiException } from '@/models/api-exception'



const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        // eslint-disable-next-line no-console
        if (import.meta.env.DEV) console.log({ failureCount, error })

        if (failureCount >= 0 && import.meta.env.DEV) return false
        if (failureCount > 3 && import.meta.env.PROD) return false

        return !(
          error instanceof AxiosError &&
          [401, 403].includes(error.response?.status ?? 0)
        )
      },
      refetchOnWindowFocus: import.meta.env.PROD,
      staleTime: 10 * 1000, // 10s
    },
    mutations: {
      onError: (error) => {
        handleServerError(error)

        if (error instanceof AxiosError) {
          if (error.response?.status === 304) {
            toast.error('Content not modified!')
          }
        }
      },
    },
  },

  queryCache: new QueryCache({
    onError: (error) => {

      if (error instanceof ApiException) {
        if (error.ApiError.prefix === 'E419ZCC25' ||
          error.ApiError.prefix === 'E401ZCC22') {
          toast.error('Session expired!')
          removeGlobalAuth()
          const redirect = `${router.history.location.href}`
          router.navigate({ to: '/sign-in', search: { redirect } })
        }
      }

      if (error instanceof AxiosError) {
        if (error.response?.status === 401 || error.response?.status === 419) {
          toast.error('Session expired!')
          removeGlobalAuth()
          const redirect = `${router.history.location.href}`
          router.navigate({ to: '/sign-in', search: { redirect } })
        }

        if (error.response?.status === 500) {
          toast.error('Internal Server Error!')
          // Only navigate to error page in production to avoid disrupting HMR in development
          if (import.meta.env.PROD) {
            router.navigate({ to: '/500' })
          }
        }

        if (error.response?.status === 403) {
          router.navigate({ to: '/403', replace: true })
        }
      }
    },
  }),
})

// Create a new router instance
const router = createRouter({
  routeTree,
  context: { queryClient: queryClient, auth: null },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// Render the app
const rootElement = document.getElementById('root')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}


function App() {
  const auth = useGlobalAuth()
  const authValue = useGlobalAuthStore()

  React.useEffect(() => {
    auth.sync()
  }, [authValue])

  return (
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <RouterProvider router={router} context={{ auth: auth }} />
          </ThemeProvider>
        </QueryClientProvider>
      </TooltipProvider>
  );
}