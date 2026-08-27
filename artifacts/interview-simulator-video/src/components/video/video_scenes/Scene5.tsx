import { motion } from 'framer-motion';

import { BrandMark, MicroLabel, ease } from './shared';

export function Scene5() {
  return (
    <motion.section
      className="absolute inset-0 bg-[#187568] text-[#f7f1e7]"
      initial={{ clipPath: 'circle(0% at 84% 78%)' }}
      animate={{ clipPath: 'circle(155% at 84% 78%)' }}
      exit={{ clipPath: 'circle(0% at 84% 78%)' }}
      transition={{ duration: 1.05, ease }}
    >
      <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 74% 30%, #f6d36c 0, transparent 26%), linear-gradient(135deg, transparent 0 50%, rgba(22,38,63,.22) 50% 51%, transparent 51%)' }} />
      <div className="absolute left-[8vw] top-[7vh]"><BrandMark light /></div>
      <div className="absolute right-[8vw] top-[7.2vh]"><MicroLabel light>THE NEXT ROOM IS CLOSER</MicroLabel></div>
      <div className="absolute left-[8vw] top-[25vh]">
        <motion.h2 className="display-font text-[8.2vw] font-semibold leading-[.84] tracking-[-.08em]" initial={{ opacity: 0, y: '2vw' }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .85, ease }}>
          SHOW UP<br /><span className="text-[#f6d36c]">READY.</span>
        </motion.h2>
        <motion.div className="mt-[2vw] flex items-center gap-[1vw]" initial={{ opacity: 0, x: '-1.5vw' }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .92, duration: .65, ease }}>
          <span className="h-[.18vw] w-[4vw] bg-[#f6d36c]" /><span className="text-[1.15vw] text-[#d9ebe5]">for the room.</span>
        </motion.div>
      </div>
      <motion.div className="absolute right-[11vw] top-[25vh] h-[22vw] w-[20vw] rotate-[8deg]" initial={{ opacity: 0, scale: .7, rotate: 24 }} animate={{ opacity: 1, scale: 1, rotate: 8 }} transition={{ delay: .44, duration: 1.1, ease }}>
        <img src={`${import.meta.env.BASE_URL}prepare-collage.png`} alt="" className="h-full w-full object-contain brightness-[1.12] contrast-[.92]" />
        <motion.div className="absolute -bottom-[1vw] -left-[1.2vw] grid h-[4.4vw] w-[4.4vw] place-items-center rounded-full bg-[#f6d36c] text-[#16263f] shadow-[0_1vw_2vw_rgba(22,38,63,.16)]" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.18, type: 'spring', stiffness: 300, damping: 19 }}><span className="text-[2vw] font-bold">✓</span></motion.div>
      </motion.div>
      <motion.div className="absolute bottom-[8vh] left-[8vw] flex items-center gap-[1vw] text-[.72vw] text-[#b8d6ce]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.33, duration: .6 }}>
        <span className="mono">INTERVIEW SIMULATOR</span><span className="h-[.25vw] w-[.25vw] rounded-full bg-[#f6d36c]" /><span>Practice with purpose.</span>
      </motion.div>
      <motion.div className="absolute bottom-[8vh] right-[8vw] h-[.13vw] w-[16vw] bg-[#f6d36c]" initial={{ scaleX: 0, transformOrigin: 'right' }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: .7, ease }} />
    </motion.section>
  );
}