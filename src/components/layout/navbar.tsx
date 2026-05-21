'use client';

import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { ThemeToggle } from './theme-toggle';
import { LanguageSwitcher } from './language-switcher';

export function Navbar() {
  const t = useTranslations('Index.nav');

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto !px-3">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="inline-block font-bold">Portfolio</span>
          </Link>
        </div>
          <nav className="hidden gap-6 md:flex">
            <Link
              href="#about"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t('about')}
            </Link>
            <Link
              href="#projects"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t('projects')}
            </Link>
            <Link
              href="#contact"
              className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {t('contact')}
            </Link>
          </nav>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
