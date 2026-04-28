'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SectionBlock from '@/components/SectionBlock';

const HeroScene = dynamic(() => import('@/components/HeroScene'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  'أقدم حضارة عرفها التاريخ.',
  'موقع استراتيجي يربط بين ثلاث قارات.',
  'تراث ثقافي وإنساني لا مثيل له.',
  'شعب عظيم يصنع المستقبل بعزيمة وإصرار.'
];

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.9
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    const elements = gsap.utils.toArray<HTMLElement>('.reveal');
    elements.forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 70 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 82%'
          }
        }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main ref={containerRef} className="bg-radial-luxury">
      <header className="relative flex min-h-screen items-center overflow-hidden px-6 pb-14 pt-32 md:px-12">
        <div className="absolute inset-0">
          <HeroScene />
          <div className="absolute inset-0 bg-gradient-to-b from-[#02050dcc] via-transparent to-[#030712]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <span className="glass-panel inline-flex items-center rounded-full px-5 py-2 text-sm text-slate-200">
            تجربة تفاعلية ثلاثية الأبعاد
          </span>
          <h1 className="mt-7 text-5xl font-extrabold leading-tight text-white md:text-8xl">
            <span className="gold-text">مصر أم الدنيا</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-100 md:text-2xl">
            تُشرق مصر في محراب التاريخ كشمسٍ لا تغيب، فهي فجر الضمير ومنبع الحضارة التي علّمت البشرية أبجديات الحياة.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            href="#history"
            className="mt-10 inline-flex rounded-full border border-gold/80 bg-gold px-8 py-4 text-lg font-bold text-[#211200] shadow-gold transition"
          >
            اكتشف عظمة مصر
          </motion.a>
        </motion.div>
      </header>

      <div className="reveal">
        <SectionBlock
          id="history"
          title="عظمة التاريخ"
          content="تقف الأهرامات في الجيزة شامخةً منذ آلاف السنين، شاهدةً على عبقرية هندسية أبهرت العالم. وبين أروقة معابد الأقصر والكرنك، تُروى حكايات الملوك الذين صنعوا المجد ونقشوا أسماءهم في سجل الخلود."
        >
          <div className="space-y-6">
            <div className="relative h-40 rounded-2xl bg-gradient-to-br from-[#8f6b2f] to-[#362713] p-4 shadow-soft">
              <div className="luxury-ring" />
              <p className="text-sm text-slate-100">أهرامات ثلاثية الأبعاد تتفاعل مع حركة المؤشر.</p>
            </div>
            <div className="flex gap-3 text-sm text-amber-100">
              {['𓂀', '𓆣', '𓇳', '𓏏', '𓀀'].map((glyph) => (
                <span key={glyph} className="animate-pulse rounded-lg bg-white/10 px-3 py-2">
                  {glyph}
                </span>
              ))}
            </div>
          </div>
        </SectionBlock>
      </div>

      <div className="reveal">
        <SectionBlock
          id="nile"
          title="هبة النيل وعبقرية المكان"
          content="لم يكن نهر النيل مجرد مجرى للمياه، بل كان شريان الحياة الذي منح مصر سر عظمتها. على ضفافه ازدهرت الزراعة، وتألق علم الفلك، وتشكلت واحدة من أعظم حضارات التاريخ."
        >
          <div className="space-y-5">
            <div className="h-4 overflow-hidden rounded-full bg-[#16345d]">
              <motion.div
                initial={{ x: '100%' }}
                whileInView={{ x: '-10%' }}
                transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse' }}
                className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-200 via-blue-300 to-indigo-600"
              />
            </div>
            <p className="text-sm leading-7 text-slate-100">
              محاكاة بصرية لانسياب النيل مع انعكاسات مائية ومراكب متحركة وتموجات ديناميكية مضيئة.
            </p>
          </div>
        </SectionBlock>
      </div>

      <div className="reveal">
        <SectionBlock
          id="science"
          title="منارة العلم والثقافة"
          content="من مكتبة الإسكندرية العريقة إلى الأزهر الشريف والجامعات الحديثة، ظلت مصر منارةً للعلم، ومنبعًا للفكر، وحاضنةً للإبداع الأدبي والفني."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {['المعرفة', 'الفلسفة', 'الأدب', 'الفنون'].map((item) => (
              <motion.article
                key={item}
                whileHover={{ rotateX: 8, rotateY: -8, scale: 1.03 }}
                className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center text-slate-100"
              >
                <p className="text-lg font-semibold gold-text">{item}</p>
              </motion.article>
            ))}
          </div>
        </SectionBlock>
      </div>

      <div className="reveal">
        <SectionBlock
          id="modern"
          title="مصر الحديثة"
          content="تواصل مصر اليوم رحلتها نحو المستقبل بإرادة لا تعرف المستحيل، من خلال المدن الذكية، والمشروعات العملاقة، ورؤية تنموية تجمع بين عراقة التاريخ وطموحات الغد."
        >
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              {[...Array(9)].map((_, index) => (
                <div key={index} className="h-12 rounded-lg bg-gradient-to-b from-slate-300/20 to-gold/30" />
              ))}
            </div>
            <p className="text-sm text-slate-100">شبكات مدن ذكية، خطوط بيانات متحركة، وملامح معمارية عصرية فاخرة.</p>
          </div>
        </SectionBlock>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <div className="glass-panel reveal rounded-3xl p-8 shadow-soft md:p-10">
          <h2 className="section-title">لماذا مصر؟</h2>
          <ul className="space-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-lg text-slate-100">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-gold" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-8 text-center md:px-10">
        <blockquote className="reveal text-4xl font-extrabold leading-relaxed text-white md:text-6xl">
          <span className="gold-text">&quot;مصر التي في خاطري وفي فمي، أحبها من كل روحي ودمي.&quot;</span>
        </blockquote>
        <p className="reveal mx-auto mt-8 max-w-4xl text-lg leading-9 text-slate-200 md:text-2xl">
          إن عظمة مصر ليست في آثارها وحدها، بل في شعبها، وفي إرادتها، وفي قدرتها الدائمة على صناعة المجد من جديد. ستظل مصر، عبر الزمان، منارةً للحضارة، وقلبًا نابضًا بالعزة والفخر.
        </p>
      </section>
    </main>
  );
}
