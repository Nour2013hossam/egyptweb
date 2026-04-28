"use client";

import { motion } from "framer-motion";

type Props = {
  title: string;
  text: string;
  visual: string;
};

export default function StorySection({ title, text, visual }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9 }}
      className="glass mx-auto mt-16 grid w-[92%] max-w-6xl gap-8 rounded-3xl p-8 md:grid-cols-[1.2fr_1fr]"
    >
      <div>
        <h2 className="gold-text text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="mt-5 text-lg leading-9 text-slate-100/90">{text}</p>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#152443] to-[#050a15] p-6">
        <div className="absolute inset-0 bg-grain bg-[length:20px_20px] opacity-25" />
        <p className="relative text-base leading-8 text-amber-100/90">{visual}</p>
      </div>
    </motion.section>
  );
}
