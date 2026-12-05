import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Search, Star, X } from 'lucide-react';
import { PHOTO_ORDER_GROUPS, type PhotoCategory } from '../data/weddingData';

type FilterOption = 'All' | PhotoCategory;

const PINNED_STORAGE_KEY = 'ra-wedding-pinned-photo-orders';

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'All', label: `All (${PHOTO_ORDER_GROUPS.length})` },
  { value: 'Chhungkua', label: 'Chhungkua' },
  { value: 'AVS', label: 'AVS' },
  { value: 'Thiante & Welfare', label: 'Thiante & Welfare' },
];

export function PhotoOrderList() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [pinnedOrders, setPinnedOrders] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(PINNED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((n): n is number => typeof n === 'number');
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedOrders));
    } catch {
      // Ignore storage errors
    }
  }, [pinnedOrders]);

  const togglePin = (order: number) => {
    setPinnedOrders((prev) =>
      prev.includes(order) ? prev.filter((item) => item !== order) : [...prev, order]
    );
  };

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const pinnedSet = new Set(pinnedOrders);

    const matches = PHOTO_ORDER_GROUPS.filter((group) => {
      const matchesCategory =
        selectedCategory === 'All' || group.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        group.name.toLowerCase().includes(normalizedQuery) ||
        String(group.order).includes(normalizedQuery) ||
        group.categories.some((c) => c.toLowerCase().includes(normalizedQuery))
      );
    });

    return [...matches].sort((a, b) => {
      const aPinned = pinnedSet.has(a.order);
      const bPinned = pinnedSet.has(b.order);
      if (aPinned !== bPinned) return aPinned ? -1 : 1;
      return a.order - b.order;
    });
  }, [query, selectedCategory, pinnedOrders]);

  const pinnedSet = useMemo(() => new Set(pinnedOrders), [pinnedOrders]);

  return (
    <section id="thlalak-order" className="champagne-silk-section scroll-mt-24 px-4 py-16 sm:px-6 sm:py-22">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-7 text-center"
        >
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] text-[#C5A059] uppercase">
            <Camera className="h-3.5 w-3.5" />
            <span>Photo Queue Directory</span>
          </div>
          <h2 className="gold-text-shimmer font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
            Thlalak Dan Tur
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5C5549] sm:text-sm">
            Find your group number and tap the star icon to pin your turn to the top of the list.
          </p>
        </motion.div>

        {/* Royal Gold-Framed Glassmorphic Directory Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="relative rounded-3xl border border-[#C5A059]/45 bg-white/75 p-4 shadow-[0_20px_50px_rgba(28,27,24,0.08)] backdrop-blur-lg sm:p-6"
        >
          <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#C5A059]/20" />

          {/* Live Search Input */}
          <div className="relative z-10">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C5A059]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your name, veng, or group... e.g. Farkawn, AVS, PUC"
              aria-label="Search photo order directory"
              className="w-full rounded-2xl border border-[#C5A059]/40 bg-[#FAF7F2]/95 py-3 pr-10 pl-10 text-sm text-[#1C1B18] placeholder:text-[#5C5549]/65 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/25 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#5C5549] hover:bg-[#C5A059]/15 hover:text-[#1C1B18]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Quick Category Pills */}
          <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedCategory(option.value)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'border border-[#0F241D] bg-[#0F241D] text-[#F3E2A9] shadow-sm'
                      : 'border border-[#C5A059]/40 bg-[#FAF7F2]/85 text-[#5C5549] hover:border-[#C5A059] hover:text-[#1C1B18]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Pinned summary indicator */}
          {pinnedOrders.length > 0 && (
            <div className="relative z-10 mt-3 flex items-center justify-between rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-3.5 py-2 text-xs text-[#0F241D]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                {pinnedOrders.length} {pinnedOrders.length === 1 ? 'group' : 'groups'} pinned to top
              </span>
              <button
                type="button"
                onClick={() => setPinnedOrders([])}
                className="cursor-pointer text-[11px] font-semibold text-[#5C5549] underline-offset-2 hover:text-[#1C1B18] hover:underline"
              >
                Clear pins
              </button>
            </div>
          )}

          {/* Directory List */}
          <div className="relative z-10 mt-4 max-h-[470px] space-y-2.5 overflow-y-auto pr-1">
            {filteredAndSorted.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#5C5549]">
                No matching group found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filteredAndSorted.map((group) => {
                const isPinned = pinnedSet.has(group.order);
                const formattedOrder = `#${String(group.order).padStart(2, '0')}`;
                return (
                  <motion.div
                    key={group.order}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-200 ${
                      isPinned
                        ? 'border-[#D4AF37]/80 bg-gradient-to-r from-[#FFFDF7] to-[#FAF3E1] shadow-sm'
                        : 'border-[#C5A059]/25 bg-white/70 hover:border-[#C5A059]/55 hover:bg-white/95'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {/* Metallic Gold Number Badge (#01 - #44) */}
                      <span
                        className={`flex h-9 min-w-[2.5rem] shrink-0 items-center justify-center rounded-xl px-2 font-serif text-xs font-bold tracking-wider shadow-xs ${
                          isPinned
                            ? 'border border-[#D4AF37] bg-[#0F241D] text-[#F3E2A9]'
                            : 'border border-[#D4AF37]/60 bg-gradient-to-br from-[#F6E7B4] via-[#D4AF37] to-[#B68F40] text-[#0F241D]'
                        }`}
                      >
                        {formattedOrder}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium leading-snug text-[#1C1B18]">
                          {group.name}
                        </p>
                        {isPinned && (
                          <span className="mt-0.5 inline-block text-[10px] font-semibold tracking-wider text-[#B68F40] uppercase">
                            Pinned · My Turn
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePin(group.order)}
                      aria-label={
                        isPinned
                          ? `Unpin group ${group.order}: ${group.name}`
                          : `Pin group ${group.order}: ${group.name}`
                      }
                      title={isPinned ? 'Unpin from top' : 'Pin My Turn to top'}
                      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                        isPinned
                          ? 'bg-[#D4AF37]/20 text-[#B68F40]'
                          : 'text-[#5C5549]/50 hover:bg-[#C5A059]/15 hover:text-[#C5A059]'
                      }`}
                    >
                      <Star
                        className={`h-4 w-4 ${isPinned ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`}
                      />
                    </button>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
