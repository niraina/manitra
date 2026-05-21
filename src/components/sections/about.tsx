'use client';

import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 
  'PostgreSQL', 'Tailwind CSS', 'Shadcn UI', 
  'GraphQL', 'Docker', 'AWS'
];

export function About() {
  const t = useTranslations('Index.about');

  return (
    <section id="about" className="container mx-auto !px-3 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
            {t('title')}
          </h2>
          <p className="text-muted-foreground md:text-lg">
            {t('description1')}
          </p>
          <p className="text-muted-foreground md:text-lg">
            {t('description2')}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold">{t('skills')}</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
