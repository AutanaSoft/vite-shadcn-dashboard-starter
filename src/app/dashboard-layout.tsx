import { Outlet, useLocation, useNavigate } from "react-router"

import { mainNavigation, userNavigation } from "@/app/navigation"
import { authPaths } from "@/features/auth/paths"
import { destroySession, getSession } from "@/features/auth/session"
import { DashboardTemplate } from "@/app/dashboard-template"

export function DashboardLayout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const user = getSession()

  // Signed out: nothing to show while the redirect happens.
  if (!user) return null

  function handleLogout() {
    destroySession()
    navigate(authPaths.signIn, { replace: true })
  }

  const current = mainNavigation.find((item) => item.url === pathname)

  return (
    <DashboardTemplate
      title={current?.title ?? "Page not found"}
      navigation={mainNavigation}
      userNavigation={userNavigation}
      user={user}
      onLogout={handleLogout}
    >
      <Outlet />
    </DashboardTemplate>
  )
}
