import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { PROGRAMME_TABS, type ProgrammeTab } from '../data/weddingData';

export function ProgrammeTabs() {
  const [activeId, setActiveId] = useState<ProgrammeTab['id']>('inneih');
  const activeTab = PROGRAMME_TABS.find((t) => t.id === activeId) ?? PROGRAMME_TABS[0];

  return (
    <section id="programme" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
            Order of Events
          </p>
          <h2 className="font-serif text-3xl font-medium tracking-wide text-[#1C1B18] sm:text-4xl">
            Inneih &amp; Lawm Programme
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-[#C5A059]/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5A059]" />
            <span className="h-px w-10 bg-[#C5A059]/40" />
          </div>
        </div>

        {/* Tab Selector with Animated Gold Underline */}
        <div
          role="tablist"
          aria-label="Wedding programme schedule"
          className="relative mb-6 grid grid-cols-2 rounded-2xl border border-[#C5A059]/30 bg-white/70 p-1.5 backdrop-blur-md"
        >
          {PROGRAMME_TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative cursor-pointer rounded-xl px-3 py-3 text-center transition-colors duration-200 ${
                  isActive ? 'text-[#0F241D]' : 'text-[#5C5549] hover:text-[#1C1B18]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="programme-tab-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-[#C5A059]/40 bg-[#FAF7F2] shadow-sm"
                  />
                )}
                <span className="relative z-10 block text-xs font-semibold tracking-wide sm:text-sm">
                  {tab.label}
                </span>
                <span className="relative z-10 mt-0.5 block text-[11px] text-[#C5A059] font-medium">
                  {tab.time}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="programme-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-5 bottom-0 left-5 z-10 h-[2px] rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#C5A059]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <div className="overflow-hidden rounded-3xl border border-[#C5A059]/30 bg-white/75 p-5 shadow-[0_12px_40px_rgba(28,27,24,0.05)] backdrop-blur-md sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {/* Venue & Time Banner */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A059]/20 pb-4 text-xs text-[#5C5549]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F241D]">
                  <Clock className="h-3.5 w-3.5 text-[#C5A059]" />
                  {activeTab.time}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1C1B18]">
                  <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                  {activeTab.venue}
                </span>
              </div>

              {/* Vertical Timeline */}
              <ol className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-gradient-to-b before:from-[#C5A059]/60 before:via-[#C5A059]/30 before:to-transparent">
                {activeTab.items.map((item) => (
                  <li key={item.step} className="relative flex items-start gap-4 pl-1">
                    <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#FAF7F2] font-serif text-sm font-semibold text-[#0F241D] shadow-xs">
                      {item.step}
                    </span>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-semibold text-[#1C1B18] sm:text-base">
                        {item.title}
                      </p>
                      {item.speaker && (
                        <p className="mt-0.5 font-serif text-base italic text-[#5C5549] sm:text-lg">
                          {item.speaker}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
