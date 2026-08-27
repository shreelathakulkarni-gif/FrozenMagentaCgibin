import { motion } from 'framer-motion';

import { BrandMark, MicroLabel, PaperTag, WindowChrome, ease } from './shared';

const choices = ['Product Designer', 'Student / switching in', 'Mixed interview', 'Medium difficulty'];

export function Scene2() {
  return (
    <motion.section
      className="absolute inset-0"
      initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
      animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      exit={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
      transition={{ duration: .9, ease }}
      style={{ background: 'linear-gradient(115deg, rgba(238,232,220,.94), rgba(231,240,235,.93))' }}
    >
      <div className="absolute left-[8vw] top-[7vh]"><BrandMark /></div>
      <div className="absolute left-[8vw] top-[19vh] w-[31vw]">
        <MicroLabel>SET YOUR SIGNAL / 02</MicroLabel>
        <h2 className="display-font mt-[1.8vw] text-[5.1vw] font-semibold leading-[.92] tracking-[-.065em]">Choose the<br /><span className="text-[#187568]">room.</span></h2>
        <p className="mt-[1.8vw] w-[25vw] text-[1.1vw] leading-[1.55] text-[#596b70]">Role, level, format, difficulty. A few honest inputs make the questions feel like yours.</p>
        <div className="mt-[2.4vw] flex gap-[.65vw]"><PaperTag tone="mint">5 questions</PaperTag><PaperTag tone="gold">text mode</PaperTag></div>
      </div>
      <motion.div className="absolute left-[43vw] top-[15vh] w-[46vw]" initial={{ opacity: 0, y: '2vw', scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .28, duration: .85, ease }}>
        <WindowChrome>
          <div className="p-[1.65vw]">
            <div className="flex items-start justify-between">
              <div><div className="mono text-[.6vw] text-[#899494]">NEW PRACTICE</div><div className="display-font mt-[.55vw] text-[1.9vw] font-semibold">Build your room</div></div>
              <div className="grid h-[2.45vw] w-[2.45vw] place-items-center rounded-[.72vw] bg-[#d9ebe5] text-[#187568]"><span className="text-[1.35vw]">i</span></div>
            </div>
            <div className="mt-[1.45vw] grid grid-cols-2 gap-[.75vw]">
              {choices.map((choice, i) => (
                <motion.div key={choice} className="rounded-[.85vw] border border-[#cadcd5] bg-[#f8fbf7] px-[1vw] py-[.95vw]" initial={{ opacity: 0, x: '1vw' }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .55 + i * .14, duration: .5, ease }}>
                  <div className="mb-[.4vw] text-[.62vw] font-bold uppercase tracking-[.11em] text-[#899494]">{['TARGET ROLE', 'EXPERIENCE', 'INTERVIEW TYPE', 'DIFFICULTY'][i]}</div>
                  <div className="flex items-center justify-between text-[.86vw] font-semibold text-[#16263f]"><span>{choice}</span><span className="text-[#187568]">⌄</span></div>
                </motion.div>
              ))}
            </div>
            <div className="mt-[1.2vw] flex items-center justify-between border-t border-[#e0e2d7] pt-[1.05vw]"><div className="text-[.7vw] text-[#899494]">Mode <span className="ml-[.6vw] rounded-full bg-[#16263f] px-[.75vw] py-[.35vw] font-bold text-[#f7f1e7]">TEXT</span><span className="ml-[.35vw] text-[#9ba6a2]">VOICE</span></div><div className="rounded-[.7vw] bg-[#16263f] px-[1.15vw] py-[.62vw] text-[.72vw] font-bold text-[#f7f1e7]">Room ready <span className="ml-[.45vw] text-[#f6d36c]">→</span></div></div>
          </div>
        </WindowChrome>
      </motion.div>
      <motion.div className="absolute bottom-[8vh] left-[43vw] h-[.12vw] w-[39vw] bg-[#72c3b0]" initial={{ scaleX: 0, transformOrigin: 'left' }} animate={{ scaleX: 1 }} transition={{ delay: 1.35, duration: .8, ease }} />
    </motion.section>
  );
}