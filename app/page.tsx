'use client';

import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { HeroScene } from '@/components/hero-scene';
import { SmoothScroll } from '@/components/smooth-scroll';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 'history',
    title: 'عظمة التاريخ',
    content:
      'تقف الأهرامات في الجيزة شامخةً منذ آلاف السنين، شاهدةً على عبقرية هندسية أبهرت العالم. وبين أروقة معابد الأقصر والكرنك، تُروى حكايات الملوك الذين صنعوا المجد ونقشوا أسماءهم في سجل الخلود.',
    effects: ['أهرامات ثلاثية الأبعاد تفاعلية', 'هيروغليفية متحركة', 'جزيئات الرمال الذهبية']
  },
  {
    id: 'nile',
    title: 'هبة النيل وعبقرية المكان',
    content:
      'لم يكن نهر النيل مجرد مجرى للمياه، بل كان شريان الحياة الذي منح مصر سر عظمتها. على ضفافه ازدهرت الزراعة، وتألق علم الفلك، وتشكلت واحدة من أعظم حضارات التاريخ.',
    effects: ['نهر ثلاثي الأبعاد متدفق', 'انعكاسات مياه واقعية', 'قوارب شراعية وتموجات ديناميكية']
  },
  {
    id: 'science',
    title: 'منارة العلم والثقافة',
    content:
      'من مكتبة الإسكندرية العريقة إلى الأزهر الشريف والجامعات الحديثة، ظلت مصر منارةً للعلم، ومنبعًا للفكر، وحاضنةً للإبداع الأدبي والفني.',
    effects: ['بطاقات زجاجية عائمة', 'مؤثرات ميل ثلاثية الأبعاد', 'خيوط ضوء ذهبية أنيقة']
  },
  {
    id: 'modern',
    title: 'مصر الحديثة',
    content:
      'تواصل مصر اليوم رحلتها نحو المستقبل بإرادة لا تعرف المستحيل، من خلال المدن الذكية، والمشروعات العملاقة، ورؤية تنموية تجمع بين عراقة التاريخ وطموحات الغد.',
    effects: ['أفق مستقبلي متحرك', 'شبكات مدن ذكية', 'خطوط بيانات ومبانٍ حديثة']
  }
];

export default function Page() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%'
            }
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="relative">
      <SmoothScroll />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold tracking-wide text-gold">مصر أم الدنيا</span>
          <ul className="hidden items-center gap-7 text-sm md:flex">
            <li><a href="#history">التاريخ</a></li>
            <li><a href="#nile">النيل</a></li>
            <li><a href="#science">الثقافة</a></li>
            <li><a href="#modern">الحديثة</a></li>
          </ul>
        </nav>
      </header>

      <section className="relative h-screen overflow-hidden">
        <HeroScene />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="glass-panel max-w-4xl rounded-3xl p-7 md:p-12"
          >
            <h1 className="mb-5 text-4xl font-bold text-gold md:text-7xl">مصر أم الدنيا</h1>
            <p className="text-base leading-8 text-ivory/90 md:text-xl">
              تُشرق مصر في محراب التاريخ كشمسٍ لا تغيب، فهي فجر الضمير ومنبع الحضارة التي علّمت البشرية أبجديات الحياة.
            </p>
            <a
              href="#history"
              className="mt-8 inline-flex rounded-full border border-gold/80 bg-gold/20 px-8 py-3 text-lg text-gold transition hover:bg-gold hover:text-black"
            >
              اكتشف عظمة مصر
            </a>
          </motion.div>
        </div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        {sections.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            data-reveal
            className="my-14 rounded-3xl border border-white/10 bg-gradient-to-br from-royal/45 to-black/70 p-7 shadow-glow md:my-20 md:p-12"
          >
            <h2 className="section-title">{section.title}</h2>
            <div className="reveal-line my-6" />
            <p className="text-lg leading-9 text-ivory/90 md:text-xl">{section.content}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {section.effects.map((effect, idx) => (
                <motion.article
                  key={effect}
                  whileHover={{ rotateX: -4, rotateY: 6, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel rounded-2xl p-5"
                >
                  <p className="mb-2 text-gold">0{i + 1}.0{idx + 1}</p>
                  <p>{effect}</p>
                </motion.article>
              ))}
            </div>
          </section>
        ))}

        <section data-reveal className="glass-panel my-16 rounded-3xl p-8 md:p-12">
          <h2 className="section-title mb-6">لماذا مصر؟</h2>
          <ul className="space-y-4 text-lg leading-8 md:text-xl">
            <li>• أقدم حضارة عرفها التاريخ.</li>
            <li>• موقع استراتيجي يربط بين ثلاث قارات.</li>
            <li>• تراث ثقافي وإنساني لا مثيل له.</li>
            <li>• شعب عظيم يصنع المستقبل بعزيمة وإصرار.</li>
          </ul>
        </section>

        <section data-reveal className="py-14 text-center">
          <p className="text-3xl font-bold leading-[1.8] text-gold md:text-6xl">
            "مصر التي في خاطري وفي فمي، أحبها من كل روحي ودمي."
          </p>
          <p className="mx-auto mt-7 max-w-4xl text-lg leading-9 text-ivory/90 md:text-2xl">
            إن عظمة مصر ليست في آثارها وحدها، بل في شعبها، وفي إرادتها، وفي قدرتها الدائمة على صناعة المجد من جديد. ستظل مصر، عبر الزمان، منارةً للحضارة، وقلبًا نابضًا بالعزة والفخر.
          </p>
        </section>
      </main>
    </div>
  );
}
