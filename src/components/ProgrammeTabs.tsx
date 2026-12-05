import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { PROGRAMME_TABS, type ProgrammeTab } from '../data/weddingData';

export function ProgrammeTabs() {
  const [activeId, setActiveId] = useState<ProgrammeTab['id']>('inneih');
  const activeTab = PROGRAMME_TABS.find((t) => t.id === activeId) ?? PROGRAMME_TABS[0];

  return (
    <section
      id="programme"
      className="emerald-velvet-section relative scroll-mt-24 border-y border-[#D4AF37]/30 px-4 py-16 text-[#FAF7F2] sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-2xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] text-[#D4AF37] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Order of Events</span>
          </p>
          <h2 className="gold-text-shimmer-light font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
            Inneih &amp; Lawm Programme
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-[#D4AF37]/45" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
            <span className="h-px w-12 bg-[#D4AF37]/45" />
          </div>
        </motion.div>

        {/* Tab Selector with Glowing Active Tab Transition */}
        <div
          role="tablist"
          aria-label="Wedding programme schedule"
          className="relative mb-6 grid grid-cols-2 rounded-2xl border border-[#D4AF37]/35 bg-[#091712]/70 p-1.5 shadow-[inset_0_1px_0_rgba(212,175,55,0.15)] backdrop-blur-md"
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
                  isActive ? 'text-[#0F241D]' : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="programme-tab-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#F3E2A9] via-[#D4AF37] to-[#B68F40] shadow-[0_0_24px_rgba(212,175,55,0.45)]"
                  />
                )}
                <span className="relative z-10 block text-xs font-bold tracking-wide sm:text-sm">
                  {tab.label}
                </span>
                <span
                  className={`relative z-10 mt-0.5 block text-[11px] font-semibold ${
                    isActive ? 'text-[#0F241D]/85' : 'text-[#D4AF37]'
                  }`}
                >
                  {tab.time}
                </span>
              </button>
            );
          })}
        </div>

        {/* Royal Emerald-and-Gold Framed Luxury Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-b from-[#132C24]/95 to-[#0A1914]/95 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.42)] backdrop-blur-md sm:p-9">
          <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#D4AF37]/20" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative z-10"
            >
              {/* Venue & Time Banner */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/25 pb-4 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#F3E2A9]">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {activeTab.time}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#FAF7F2]/90">
                  <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {activeTab.venue}
                </span>
              </div>

              {/* Vertical Timeline */}
              <ol className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[17px] before:w-px before:bg-gradient-to-b before:from-[#D4AF37]/75 before:via-[#D4AF37]/35 before:to-transparent">
                {activeTab.items.map((item) => (
                  <li key={item.step} className="relative flex items-start gap-4 pl-1">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/75 bg-gradient-to-br from-[#D4AF37] to-[#9B7528] font-serif text-sm font-bold text-[#0F241D] shadow-[0_0_14px_rgba(212,175,55,0.3)]">
                      {item.step}
                    </span>
                    <div className="flex-1 pt-0.5">
                      <p className="text-sm font-semibold text-[#FAF7F2] sm:text-base">
                        {item.title}
                      </p>
                      {item.speaker && (
                        <p className="mt-0.5 font-serif text-base italic text-[#F3E2A9]/90 sm:text-lg">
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
