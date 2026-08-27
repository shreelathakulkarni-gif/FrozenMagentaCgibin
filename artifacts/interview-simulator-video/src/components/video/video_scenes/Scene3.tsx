import { motion } from 'framer-motion';

import { BrandMark, Dots, MicroLabel, PaperTag, WindowChrome, ease } from './shared';

const bars = [28, 47, 35, 64, 42, 75, 53, 30, 60, 82, 48, 68, 37, 58, 76, 44, 66, 36, 52, 71, 39, 62];

export function Scene3() {
  return (
    <motion.section
      className="absolute inset-0 bg-[#16263f] text-[#f7f1e7]"
      initial={{ clipPath: 'circle(0% at 48% 50%)' }}
      animate={{ clipPath: 'circle(150% at 48% 50%)' }}
      exit={{ clipPath: 'circle(0% at 48% 50%)' }}
      transition={{ duration: 1.05, ease }}
    >
      <div className="absolute inset-0 opacity-30 grid-lines" style={{ filter: 'invert(1)' }} />
      <div className="absolute left-[8vw] top-[7vh]"><BrandMark light /></div>
      <div className="absolute right-[8vw] top-[7.2vh] flex items-center gap-[.7vw]"><span className="h-[.55vw] w-[.55vw] animate-pulse rounded-full bg-[#f6d36c]" /><span className="mono text-[.62vw] text-[#a9c2bd]">LIVE PRACTICE · 02:18</span></div>
      <div className="absolute left-[8vw] top-[21vh] z-10 w-[43vw]">
        <MicroLabel light>ONE QUESTION AT A TIME / 03</MicroLabel>
        <motion.div className="mt-[2vw] text-[3.2vw] leading-[1.04] tracking-[-.045em]" initial={{ opacity: 0, y: '2vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28, duration: .9, ease }}>
          “Tell me about a time<br />you changed your mind.”
        </motion.div>
        <motion.div className="mt-[3vw] flex h-[4.8vw] items-center gap-[.38vw]" initial={{ opacity: 0, scaleX: .7, transformOrigin: 'left' }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: .72, duration: .8, ease }}>
          {bars.map((height, i) => <motion.span key={i} className="w-[.28vw] rounded-full bg-[#72c3b0]" initial={{ height: '15%' }} animate={{ height: `${height}%` }} transition={{ delay: .78 + i * .035, duration: .6, ease, repeat: Infinity, repeatType: 'mirror', repeatDelay: .7 }} />)}
        </motion.div>
        <div className="mt-[1.2vw] flex items-center justify-between text-[.7vw] text-[#8fa6aa]"><span>Keep your answer concrete.</span><span className="mono">02 / 05</span></div>
      </div>
      <motion.div className="absolute right-[8vw] top-[20vh] w-[29vw] rotate-[3deg]" initial={{ opacity: 0, x: '4vw', rotate: 10 }} animate={{ opacity: 1, x: 0, rotate: 3 }} transition={{ delay: .45, duration: .95, ease }}>
        <WindowChrome dark>
          <div className="bg-[#1c3150] p-[1.4vw]">
            <div className="flex items-center justify-between"><PaperTag tone="gold">PRODUCT SENSE</PaperTag><Dots active={1} /></div>
            <div className="mt-[1.25vw] text-[1vw] leading-[1.45] text-[#dbe5de]">Think out loud. The useful part is how you get there.</div>
            <div className="mt-[1.65vw] flex items-center gap-[.7vw] border-t border-[#314661] pt-[1.2vw]"><div className="grid h-[2.3vw] w-[2.3vw] place-items-center rounded-full bg-[#d9ebe5] text-[.7vw] font-bold text-[#187568]">MC</div><div><div className="text-[.7vw] font-semibold">Maya Chen</div><div className="text-[.62vw] text-[#8fa6aa]">Product Designer</div></div><div className="ml-auto rounded-full bg-[#263b58] px-[.7vw] py-[.35vw] text-[.6vw] text-[#72c3b0]">thinking</div></div>
          </div>
        </WindowChrome>
      </motion.div>
      <motion.div className="absolute bottom-[8.5vh] left-[8vw] text-[.7vw] text-[#8fa6aa]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: .5 }}><span className="text-[#f6d36c]">●</span> Your answer stays private. Your progress does not.</motion.div>
    </motion.section>
  );
}