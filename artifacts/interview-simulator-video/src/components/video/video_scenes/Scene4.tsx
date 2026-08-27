import { motion } from 'framer-motion';

import { BrandMark, MetricBar, MicroLabel, PaperTag, ease } from './shared';

export function Scene4() {
  return (
    <motion.section
      className="absolute inset-0"
      initial={{ clipPath: 'polygon(0 50%, 0 50%, 100% 50%, 100% 50%)' }}
      animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
      exit={{ clipPath: 'polygon(0 50%, 0 50%, 100% 50%, 100% 50%)' }}
      transition={{ duration: .86, ease }}
      style={{ background: 'linear-gradient(130deg, #f5efe5 0%, #f8f4eb 62%, #e3eee9 100%)' }}
    >
      <div className="absolute left-[8vw] top-[7vh]"><BrandMark /></div>
      <div className="absolute left-[8vw] top-[19vh] w-[27vw]">
        <MicroLabel>THE DEBRIEF / 04</MicroLabel>
        <h2 className="display-font mt-[1.8vw] text-[4.7vw] font-semibold leading-[.93] tracking-[-.065em]">See what<br /><span className="text-[#187568]">landed.</span></h2>
        <p className="mt-[1.7vw] text-[1.08vw] leading-[1.55] text-[#596b70]">A useful report, not a mystery score. Strengths, weak areas, suggested answers, and the next right rep.</p>
        <div className="mt-[2.35vw] flex gap-[.62vw]"><PaperTag tone="mint">Clarity · 84</PaperTag><PaperTag tone="coral">Storytelling · 61</PaperTag></div>
      </div>
      <motion.div className="absolute left-[39vw] top-[13vh] w-[48vw]" initial={{ opacity: 0, y: '2vw', scale: .93, rotate: -1 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 1.2 }} transition={{ delay: .24, duration: 1, ease }}>
        <div className="overflow-hidden rounded-[1.35vw] border border-[#d4d7c9] bg-[#fbf8f0] p-[1.55vw] shadow-[0_2vw_5vw_rgba(23,47,59,.14)]">
          <div className="flex items-start justify-between border-b border-[#e0e2d7] pb-[1.2vw]"><div><div className="mono text-[.6vw] text-[#899494]">PERFORMANCE REPORT · 08 FEB</div><div className="display-font mt-[.45vw] text-[1.85vw] font-semibold">Product Designer / mixed</div></div><div className="text-right"><div className="display-font text-[3vw] font-semibold leading-none text-[#187568]">76</div><div className="text-[.65vw] text-[#899494]">readiness score</div></div></div>
          <div className="mt-[1.25vw] grid grid-cols-[.95fr_1.05fr] gap-[1.65vw]">
            <div className="space-y-[1vw]"><MetricBar label="Clarity" value={84} delay={.6} /><MetricBar label="Structure" value={78} color="#d9a748" delay={.72} /><MetricBar label="Confidence" value={73} color="#187568" delay={.84} /><MetricBar label="Storytelling" value={61} color="#b44e43" delay={.96} /></div>
            <div className="relative min-h-[10vw] rounded-[.9vw] bg-[#e6f2ef] p-[1.1vw]"><div className="text-[.63vw] font-bold uppercase tracking-[.12em] text-[#187568]">Next best move</div><div className="display-font mt-[.7vw] text-[1.55vw] font-semibold leading-[1.05] text-[#16263f]">Quantify your<br />impact.</div><div className="mt-[1vw] text-[.72vw] leading-[1.4] text-[#596b70]">“I improved the flow” becomes “completion rose 18%.”</div><motion.div className="absolute bottom-[.95vw] right-[.9vw] h-[2.3vw] w-[2.3vw] rounded-full border-[.23vw] border-[#187568]" initial={{ scale: .4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.35, duration: .5, ease }}><span className="absolute left-[.55vw] top-[.2vw] text-[1.1vw] text-[#187568]">↗</span></motion.div></div>
          </div>
          <div className="mt-[1.2vw] flex items-center justify-between border-t border-[#e0e2d7] pt-[1.1vw]"><span className="text-[.68vw] text-[#899494]">You are building a stronger signal.</span><span className="font-bold text-[.7vw] text-[#187568]">3 strengths · 2 focus areas</span></div>
        </div>
      </motion.div>
      <motion.div className="absolute bottom-[7vh] right-[8vw] h-[4.2vw] w-[4.2vw] opacity-90" animate={{ rotate: [0, 7, 0], y: [0, -.5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <img src={`${import.meta.env.BASE_URL}report-collage.png`} alt="" className="h-full w-full object-contain" />
      </motion.div>
    </motion.section>
  );
}