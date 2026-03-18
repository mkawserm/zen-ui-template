import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { NavUser } from './nav-user'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar } from '@/components/ui/avatar'
import { AvatarImage } from '@/components/ui/avatar'
import { AvatarFallback } from '@/components/ui/avatar'
import { Link } from '@tanstack/react-router'
import { ThemeSwitch } from '@/components/theme-switch'
import { sidebarData } from '@/components/layout/data/sidebar-data'
import { NavGroup } from '@/components/layout/nav-group'

export function AppSidebar() {

  return (
    <Sidebar
      collapsible="none"
      className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r h-svh sticky top-0 hidden md:flex transition-opacity duration-500 ease-in-out opacity-0 md:opacity-100"
    >

      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
              <Link to="/dashboard">
                <Avatar className='h-8 w-8 rounded-lg'>
                  <AvatarImage src="/brand.svg" alt="brand" className='p-1' />
                  <AvatarFallback className='rounded-lg'>
                    <Skeleton />
                  </AvatarFallback>
                </Avatar>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarContent>
          {sidebarData.navGroups.map((props) => (
            <NavGroup key={props.title} {...props} />
          ))}
        </SidebarContent>
      </SidebarContent>

      <SidebarFooter>
        <ThemeSwitch />
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  )
}
