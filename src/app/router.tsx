import { createBrowserRouter } from "react-router"

import { DashboardLayout } from "@/app/dashboard-layout"
import { ErrorBoundary } from "@/app/error-boundary"
import { HydrateFallback } from "@/app/hydrate-fallback"
import { NotFoundPage } from "@/app/not-found-page"
import { AuthLayout } from "@/features/auth/pages/auth-layout"
import { authRoutes } from "@/features/auth/routes"
import { guestOnly, requireSession } from "@/features/auth/session"
import { homeRoutes } from "@/features/home/routes"

export const router = createBrowserRouter([
  {
    ErrorBoundary,
    HydrateFallback,
    children: [
      { middleware: [guestOnly], Component: AuthLayout, children: authRoutes },
      {
        path: "/",
        middleware: [requireSession],
        Component: DashboardLayout,
        children: [...homeRoutes, { path: "*", Component: NotFoundPage }],
      },
    ],
  },
])
