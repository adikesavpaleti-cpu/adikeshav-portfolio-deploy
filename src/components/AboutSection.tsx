import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SectionHeader index="01." title="About Me" />

            <p className="mt-6 text-lg font-medium leading-relaxed text-zinc-200">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {PROFILE.aboutBody}
            </p>
          </motion.div>

          {/* Interests & Mindset Hairline Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
              {PROFILE.interests.map((interest, idx) => (
                <div
                  key={interest.title}
                  className="border-t border-white/[0.08] pt-5"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-zinc-100">
                      {interest.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {interest.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
