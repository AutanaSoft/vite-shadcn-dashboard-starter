import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

type DashboardTemplateProps = Omit<React.ComponentProps<typeof AppSidebar>, "title"> & {
  title: string
  children: React.ReactNode
}

export function DashboardTemplate({ title, children, ...sidebarProps }: DashboardTemplateProps) {
  return (
    <SidebarProvider
      style={
        {
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" {...sidebarProps} />
      <SidebarInset>
        <SiteHeader title={title} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
