'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type SectionBlockProps = {
  title: string;
  content: string;
  children: ReactNode;
  id: string;
};

export default function SectionBlock({ title, content, children, id }: SectionBlockProps) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-6 py-24 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="grid gap-8 lg:grid-cols-[1.15fr_1fr]"
      >
        <div>
          <h2 className="section-title gold-text">{title}</h2>
          <p className="section-copy">{content}</p>
        </div>
        <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/20 p-6 shadow-gold md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-glow/10" />
          <div className="relative">{children}</div>
        </div>
      </motion.div>
    </section>
  );
}
