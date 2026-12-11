import type { RouteObject } from "react-router"

import { authPaths } from "@/features/auth/paths"

export const authRoutes: RouteObject[] = [
  {
    path: authPaths.signIn,
    lazy: async () => ({
      Component: (await import("./pages/sign-in-page")).SignInPage,
    }),
  },
  {
    path: authPaths.signUp,
    lazy: async () => ({
      Component: (await import("./pages/sign-up-page")).SignUpPage,
    }),
  },
]
