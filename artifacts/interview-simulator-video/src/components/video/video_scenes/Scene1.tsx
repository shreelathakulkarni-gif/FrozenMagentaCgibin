import { motion } from 'framer-motion';

import { BrandMark, MicroLabel, PaperTag, WordReveal, ease } from './shared';

export function Scene1() {
  return (
    <motion.section
      className="absolute inset-0"
      initial={{ clipPath: 'circle(0% at 82% 24%)', opacity: .9 }}
      animate={{ clipPath: 'circle(150% at 82% 24%)', opacity: 1 }}
      exit={{ clipPath: 'circle(0% at 82% 24%)', opacity: 0 }}
      transition={{ duration: 1.15, ease }}
    >
      <div className="absolute left-[8vw] top-[7vh]"><BrandMark /></div>
      <div className="absolute left-[8vw] top-[24vh] z-10 max-w-[62vw]">
        <MicroLabel>THE PRACTICE ROOM / 01</MicroLabel>
        <h1 className="display-font mt-[2.2vw] text-[7.8vw] font-semibold leading-[.86] tracking-[-.075em]">
          <WordReveal delay={.18}>READY</WordReveal><br />
          <WordReveal delay={.34} className="text-[#187568]">IS REHEARSED.</WordReveal>
        </h1>
        <motion.p className="mt-[2.25vw] max-w-[30vw] text-[1.18vw] leading-[1.5] text-[#596b70]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .65, ease }}>
          Interview Simulator turns the nervous minutes before the room into useful reps.
        </motion.p>
      </div>
      <motion.div className="absolute right-[7vw] top-[14vh] h-[26vw] w-[21vw] rotate-[7deg] rounded-[1.2vw] bg-[#16263f] p-[1.25vw] text-[#f7f1e7] shadow-[0_2vw_5vw_rgba(22,38,63,.2)]" initial={{ opacity: 0, x: '5vw', rotate: 16 }} animate={{ opacity: 1, x: 0, rotate: 7 }} transition={{ delay: .45, duration: 1.1, ease }}>
        <div className="flex justify-between"><PaperTag tone="gold">PREP NOTE</PaperTag><span className="mono text-[.62vw] text-[#8fa6aa]">MAYA / 001</span></div>
        <div className="mt-[3.3vw] text-[1vw] uppercase tracking-[.16em] text-[#8fa6aa]">before the answer</div>
        <div className="display-font mt-[1.5vw] text-[3.05vw] font-semibold leading-[.98]">Find the<br /><span className="text-[#72c3b0]">signal.</span></div>
        <div className="absolute bottom-[1.25vw] left-[1.25vw] right-[1.25vw] border-t border-[#314661] pt-[1vw] text-[.76vw] text-[#adbfbb]">role · product design</div>
        <motion.div className="absolute -right-[2.1vw] -top-[2.1vw] h-[5vw] w-[5vw] rounded-full border-[.35vw] border-[#f6d36c]" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} />
      </motion.div>
      <motion.div className="absolute bottom-[9vh] right-[10vw] flex items-center gap-[.8vw]" initial={{ opacity: 0, y: '1vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: .55, ease }}>
        <span className="h-[.55vw] w-[.55vw] rounded-full bg-[#b44e43]" /><span className="mono text-[.67vw] text-[#596b70]">a calm space to build interview signal</span>
      </motion.div>
    </motion.section>
  );
}