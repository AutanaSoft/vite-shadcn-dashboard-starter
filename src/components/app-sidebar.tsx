import { TerminalIcon } from "lucide-react"
import { Link } from "react-router"

import { NavMain, type NavigationItem } from "@/components/nav-main"
import { NavUser, type NavUserData } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar({
  navigation,
  userNavigation,
  user,
  onLogout,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  navigation: NavigationItem[]
  userNavigation: NavigationItem[]
  user: NavUserData
  onLogout: () => void
}) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link to="/" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <TerminalIcon className="size-4" />
              </div>
              <span className="truncate font-medium">Dashboard Starter</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navigation} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} items={userNavigation} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  )
}
