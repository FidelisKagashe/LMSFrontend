'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Landmark,
  FileText,
  ShieldCheck,
  Settings,
  CircleHelp,
  Banknote
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLocale } from '@/context/LocaleContext';

const menuItems = [
  { href: '/dashboard', label: 'dashboard', icon: LayoutDashboard },
  { href: '/loans', label: 'loans', icon: Banknote },
  { href: '/applications', label: 'applications', icon: FileText },
  { href: '/kyc', label: 'kycTool', icon: ShieldCheck },
  { href: '/settings', label: 'settings', icon: Settings },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <Landmark className="text-primary w-8 h-8"/>
            <div className='group-data-[collapsible=icon]:hidden'>
              <h1 className="text-xl font-bold font-headline text-primary">LMS</h1>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={t(item.label)}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{t(item.label)}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={t('support')}>
                <Link href="#">
                    <CircleHelp />
                    <span>{t('support')}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 mt-4">
            <Avatar className="h-10 w-10">
                <AvatarImage src="https://picsum.photos/seed/1/100/100" data-ai-hint="person face" />
                <AvatarFallback>AU</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-sm truncate">Admin User</span>
                <span className="text-xs text-muted-foreground truncate">admin@lms.com</span>
            </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
