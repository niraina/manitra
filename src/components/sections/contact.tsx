'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';

export function Contact() {
  const t = useTranslations('Index.contact');

  return (
    <section id="contact" className="container mx-auto !px-3 py-24 md:py-32">
      <div className="mx-auto max-w-[600px] space-y-8 text-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
            {t('title')}
          </h2>
          <p className="text-muted-foreground md:text-lg">
            {t('description')}
          </p>
        </div>
        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid gap-4 text-left"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('name')}
            </label>
            <Input id="name" placeholder={t('name')} />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('email')}
            </label>
            <Input id="email" type="email" placeholder={t('email')} />
          </div>
          <div className="grid gap-2">
            <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {t('message')}
            </label>
            <Textarea id="message" placeholder={t('message')} />
          </div>
          <Button type="submit" className="w-full">
            {t('send')}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
