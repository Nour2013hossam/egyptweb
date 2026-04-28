"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const DesertScene = dynamic(() => import("@/components/DesertScene"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    title: "عظمة التاريخ",
    body: "تقف الأهرامات في الجيزة شامخةً منذ آلاف السنين، شاهدةً على عبقرية هندسية أبهرت العالم. وبين أروقة معابد الأقصر والكرنك، تُروى حكايات الملوك الذين صنعوا المجد ونقشوا أسماءهم في سجل الخلود.",
  },
  {
    title: "هبة النيل وعبقرية المكان",
    body: "لم يكن نهر النيل مجرد مجرى للمياه، بل كان شريان الحياة الذي منح مصر سر عظمتها. على ضفافه ازدهرت الزراعة، وتألق علم الفلك، وتشكلت واحدة من أعظم حضارات التاريخ.",
  },
  {
    title: "منارة العلم والثقافة",
    body: "من مكتبة الإسكندرية العريقة إلى الأزهر الشريف والجامعات الحديثة، ظلت مصر منارةً للعلم، ومنبعًا للفكر، وحاضنةً للإبداع الأدبي والفني.",
  },
  {
    title: "مصر الحديثة",
    body: "تواصل مصر اليوم رحلتها نحو المستقبل بإرادة لا تعرف المستحيل، من خلال المدن الذكية، والمشروعات العملاقة، ورؤية تنموية تجمع بين عراقة التاريخ وطموحات الغد.",
  },
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.08 });
    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".story-section").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 70 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 78%" },
          },
        );
      });
    }, rootRef);

    return () => {
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-2xl">
        <nav className="mx-auto flex w-[min(1200px,92vw)] items-center justify-between py-4">
          <span className="font-[var(--font-kufi)] text-lg gold-text">مصر أم الدنيا</span>
          <a href="#discover" className="rounded-full border border-gold/60 px-5 py-2 text-sm text-gold">اكتشف عظمة مصر</a>
        </nav>
      </header>

      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <DesertScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#03060f]/95" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="relative z-10 mx-auto flex h-full w-[min(1100px,92vw)] items-center"
        >
          <div className="glass max-w-3xl rounded-3xl p-8 shadow-glow md:p-12">
            <h1 className="font-[var(--font-kufi)] text-4xl leading-tight md:text-6xl gold-text">مصر أم الدنيا</h1>
            <p className="mt-6 text-lg leading-9 text-white/90">
              تُشرق مصر في محراب التاريخ كشمسٍ لا تغيب، فهي فجر الضمير ومنبع الحضارة التي علّمت البشرية أبجديات الحياة.
            </p>
            <a id="discover" href="#sections" className="mt-8 inline-flex rounded-full border border-gold bg-gold/10 px-8 py-3 text-gold transition hover:bg-gold/20">اكتشف عظمة مصر</a>
          </div>
        </motion.div>
      </section>

      <main id="sections" className="space-y-10 py-20">
        {sections.map((section, idx) => (
          <section key={section.title} className="story-section section-wrap">
            <h2 className="font-[var(--font-kufi)] text-3xl text-gold md:text-4xl">{section.title}</h2>
            <p className="mt-5 text-lg leading-9 text-white/85">{section.body}</p>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {["بيئة ثلاثية الأبعاد", "حركة سينمائية", "إضاءة ذهبية"].map((item) => (
                <div key={item + idx} className="glass rounded-2xl p-4 text-sm text-white/80">{item}</div>
              ))}
            </div>
          </section>
        ))}

        <section className="story-section section-wrap">
          <h2 className="font-[var(--font-kufi)] text-3xl text-gold md:text-4xl">لماذا مصر؟</h2>
          <ul className="mt-8 space-y-4 text-lg text-white/90">
            <li>• أقدم حضارة عرفها التاريخ.</li>
            <li>• موقع استراتيجي يربط بين ثلاث قارات.</li>
            <li>• تراث ثقافي وإنساني لا مثيل له.</li>
            <li>• شعب عظيم يصنع المستقبل بعزيمة وإصرار.</li>
          </ul>
        </section>

        <section className="story-section mx-auto w-[min(1200px,92vw)] py-24 text-center">
          <p className="font-[var(--font-kufi)] text-4xl leading-[1.8] text-white md:text-6xl gold-text">
            "مصر التي في خاطري وفي فمي، أحبها من كل روحي ودمي."
          </p>
          <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-white/85">
            إن عظمة مصر ليست في آثارها وحدها، بل في شعبها، وفي إرادتها، وفي قدرتها الدائمة على صناعة المجد من جديد. ستظل مصر، عبر الزمان، منارةً للحضارة، وقلبًا نابضًا بالعزة والفخر.
          </p>
        </section>
      </main>
    </div>
  );
}
