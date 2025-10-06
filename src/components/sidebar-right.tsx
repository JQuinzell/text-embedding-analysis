import type * as React from 'react'

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar'
import { SelectedHighlight } from './SelectedHighlight'

export function SidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible='none'
      className='sticky top-0 hidden h-svh border-l lg:flex'
      {...props}
    >
      <SidebarHeader className='border-sidebar-border h-16 border-b'></SidebarHeader>
      <SidebarContent>
        <SelectedHighlight />
      </SidebarContent>
      <SidebarFooter></SidebarFooter>
    </Sidebar>
  )
}
