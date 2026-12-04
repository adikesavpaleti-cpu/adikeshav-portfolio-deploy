import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02."
          title="Education"
          description="Academic timeline across undergraduate engineering studies and pre-university schooling."
        />

        <ol className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {EDUCATION.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-sm font-medium text-[#F2B705] tabular-nums">
                  {item.period}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  <span>{item.institution}</span>
                  {item.location ? (
                    <>
                      <span aria-hidden="true" className="mx-2 text-zinc-600">
                        ·
                      </span>
                      <span>{item.location}</span>
                    </>
                  ) : null}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p className="font-mono text-sm text-zinc-300 tabular-nums">
                  {item.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
