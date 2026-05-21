'use client';

import { useTranslations } from 'next-intl';
import { buttonVariants } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';

export function Hero() {
  const t = useTranslations('Index.hero');

  return (
    <section className="container mx-auto !px-3 flex h-[600px] md:min-h-[calc(100vh-64px)] flex-col items-center justify-center space-y-4 py-24 text-center md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <h2 className="text-xl font-medium text-muted-foreground">
          {t('greeting')} <span className="text-primary">{t('name')}</span>
        </h2>
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          {t('role')}
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
          {t('description')}
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <Link
          href="#projects"
          className={cn(buttonVariants({ size: 'lg' }), "mt-4")}
        >
          {t('cta')}
        </Link>
      </motion.div>
    </section>
  );
}
