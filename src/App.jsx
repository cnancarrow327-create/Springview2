import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Waves } from "lucide-react";

const logoSrc = "https://www.dropbox.com/scl/fi/hv9azktq1avlguhkawdrp/ChatGPT-Image-Nov-1-2025-04_05_35-PM.png?raw=1";

const palette = {
  black: "#0A0A0A",
  gold: "#BFA14A",
  silver: "#C9C9C9",
};

export default function NoosaWagyuSite() {
  const serif = useMemo(() => ({ fontFamily: 'Cormorant Garamond, serif' }), []);
  const sans = useMemo(() => ({ fontFamily: 'Inter Tight, system-ui, sans-serif' }), []);

  return (
    <main className="min-h-screen" style={{ background: palette.black, color: palette.silver }}>
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="w-24 h-[2px]" style={{ background: `linear-gradient(90deg, ${palette.gold}, ${palette.silver})` }} />
            <h1 className="mt-6 text-4xl md:text-6xl leading-tight" style={{ color: "#F2F2F2", ...serif }}>
              Naturally Exquisite
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#d9d9d9]" style={sans}>
              Raised regeneratively on coastal hinterland pastures. Crafted in limited releases for discerning palates.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs text-[#bdbdbd]">
              <ShieldCheck size={16} color={palette.gold} /> Ethical animal welfare
              <span className="opacity-40">•</span>
              <Leaf size={16} color={palette.gold} /> Regenerative farming
              <span className="opacity-40">•</span>
              <Waves size={16} color={palette.gold} /> Cooroy Mountain spring heritage
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="flex justify-center">
            <div className="aspect-square w-[320px] md:w-[420px] rounded-3xl flex items-center justify-center bg-[#0f0f0f] border border-[#1d1d1d]">
              <img src={logoSrc} alt="Noosa Wagyu" className="w-3/4 h-auto" />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
