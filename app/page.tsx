"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import SmoothProvider from "@/components/SmoothProvider";
import StorySection from "@/components/StorySection";
import { sections } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const SceneCanvas = dynamic(() => import("@/components/SceneCanvas"), {
  ssr: false,
});

const visuals: Record<string, string> = {
  history:
    "Interactive 3D pyramids • Animated hieroglyphics • Sand particles • Scroll-triggered reveal animations",
  nile:
    "Flowing 3D Nile River • Water reflections • Sailing boats • Dynamic ripples • Glowing riverbanks",
  science:
    "Floating glass cards • 3D hover tilt • Golden light streaks • Elegant icon animations",
  modern:
    "Futuristic skyline • Smart city networks • Animated data lines • Modern architecture renders",
};

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-copy",
        { opacity: 0, y: 42 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
      );

      gsap.to(".hero-glow", {
        opacity: 1,
        yoyo: true,
        repeat: -1,
        duration: 2.6,
        ease: "sine.inOut",
      });

      ScrollTrigger.create({
        trigger: ".timeline-shell",
        start: "top 75%",
        onEnter: () => gsap.to(".timeline-shell", { opacity: 1, y: 0, duration: 1 }),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative overflow-hidden pb-20">
      <SmoothProvider />
      <section ref={heroRef} className="relative h-screen w-full">
        <div className="absolute inset-0">
          <SceneCanvas />
        </div>
        <div className="hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(244,206,110,0.35),transparent_38%)] opacity-40" />
        <div className="hero-copy relative z-10 mx-auto flex h-full w-[92%] max-w-6xl flex-col items-start justify-center gap-6">
          <h1 className="gold-text text-5xl font-extrabold leading-tight md:text-7xl">مصر أم الدنيا</h1>
          <p className="max-w-3xl text-xl leading-10 text-slate-100 md:text-2xl">
            تُشرق مصر في محراب التاريخ كشمسٍ لا تغيب، فهي فجر الضمير ومنبع الحضارة التي علّمت البشرية أبجديات الحياة.
          </p>
          <button className="glass rounded-full px-8 py-3 text-lg text-amber-100 transition hover:scale-[1.03] hover:shadow-luxury">
            اكتشف عظمة مصر
          </button>
        </div>
      </section>

      {sections.map((section) => (
        <StorySection
          key={section.id}
          title={section.title}
          text={section.text}
          visual={visuals[section.id]}
        />
      ))}

      <section className="timeline-shell mx-auto mt-20 w-[92%] max-w-6xl translate-y-12 rounded-3xl border border-gold/35 bg-black/35 p-10 opacity-0">
        <h2 className="gold-text text-4xl font-bold">لماذا مصر؟</h2>
        <ul className="mt-6 space-y-4 text-lg leading-9 text-slate-100/90">
          <li>• أقدم حضارة عرفها التاريخ.</li>
          <li>• موقع استراتيجي يربط بين ثلاث قارات.</li>
          <li>• تراث ثقافي وإنساني لا مثيل له.</li>
          <li>• شعب عظيم يصنع المستقبل بعزيمة وإصرار.</li>
        </ul>
      </section>

      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1 }}
        className="mx-auto mt-20 w-[92%] max-w-5xl text-center"
      >
        <p className="gold-text text-4xl font-bold leading-[1.7] md:text-6xl">
          "مصر التي في خاطري وفي فمي، أحبها من كل روحي ودمي."
        </p>
        <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-slate-100/90">
          إن عظمة مصر ليست في آثارها وحدها، بل في شعبها، وفي إرادتها، وفي قدرتها الدائمة على صناعة المجد من جديد. ستظل مصر، عبر الزمان، منارةً للحضارة، وقلبًا نابضًا بالعزة والفخر.
        </p>
      </motion.section>
    </main>
  );
}
