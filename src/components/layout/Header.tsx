'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell, Languages } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { usePathname } from 'next/navigation';
import { t as staticT } from '@/lib/locales';

const getTitle = (pathname: string) => {
  if (pathname.startsWith('/dashboard')) return 'dashboard';
  if (pathname.startsWith('/loans/')) return 'loans';
  if (pathname.startsWith('/loans')) return 'loans';
  if (pathname.startsWith('/applications')) return 'applications';
  if (pathname.startsWith('/kyc')) return 'kycTool';
  if (pathname.startsWith('/settings')) return 'settings';
  return '';
}

export default function Header() {
  const { locale, setLocale, t } = useLocale();
  const pathname = usePathname();
  const titleKey = getTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card/80 backdrop-blur-sm px-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="text-xl font-semibold font-headline">
          {titleKey ? t(titleKey) : 'LMS'}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Languages className="h-[1.2rem] w-[1.2rem]" />
              <span className="sr-only">Change language</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLocale('en')} disabled={locale === 'en'}>
              {staticT['en'].language}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLocale('sw')} disabled={locale === 'sw'}>
              {staticT['sw'].language}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
      </div>
    </header>
  );
}
