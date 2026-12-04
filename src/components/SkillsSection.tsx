import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="03."
            title="Technical Skills"
            description="Core programming languages, web fundamentals, relational databases, and version control tools."
          />

          {/* Interactive category filter control */}
          <div
            role="group"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#101014] p-1 self-start md:self-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#F2B705] text-[#070709] font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <motion.li
              key={skill.name}
              layout="position"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-6 transition-colors duration-150 hover:border-white/[0.16]"
            >
              <div>
                <p className="text-xs text-zinc-500">{skill.category}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                  {skill.name}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {skill.context}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
