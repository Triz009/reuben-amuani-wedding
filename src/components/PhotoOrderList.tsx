import { useEffect, useMemo, useState } from 'react';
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
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.3em] text-[#9C762C] uppercase">
            <Camera className="h-3.5 w-3.5" />
            <span>Royal Photo Queue Ledger</span>
          </div>
          <h2 className="gold-text-shimmer font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
            Thlalak Dan Tur
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5C5549] sm:text-sm">
            Find your group number and tap the star to save your turn to the top of the ledger.
          </p>
        </div>

        {/* Editorial Ledger Container (zero backdrop-blur for 60fps scroll) */}
        <div className="relative rounded-3xl border border-[#C5A059]/55 bg-[#FFFDF9] p-4 shadow-[0_14px_38px_rgba(28,27,24,0.07)] sm:p-7">
          <div className="pointer-events-none absolute inset-2 rounded-2xl border border-[#C5A059]/20" />

          {/* Search & Category Controls */}
          <div className="relative z-10">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C5A059]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your name, veng, or group... e.g. Farkawn, AVS, PUC"
                aria-label="Search photo order directory"
                className="w-full rounded-xl border border-[#C5A059]/45 bg-[#FAF6EE] py-2.5 pr-10 pl-10 text-sm text-[#0D261E] placeholder:text-[#5C5549]/65 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#5C5549] transition-colors hover:bg-[#C5A059]/15 hover:text-[#0D261E]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((option) => {
                const active = selectedCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setSelectedCategory(option.value)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'border border-[#0D261E] bg-[#0D261E] text-[#F3E2A9]'
                        : 'border border-[#C5A059]/40 bg-[#FAF6EE] text-[#5C5549] hover:border-[#C5A059] hover:text-[#0D261E]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {pinnedOrders.length > 0 && (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#FAF3E1] px-3.5 py-2 text-xs text-[#0D261E]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                  {pinnedOrders.length} {pinnedOrders.length === 1 ? 'group' : 'groups'} saved at top
                </span>
                <button
                  type="button"
                  onClick={() => setPinnedOrders([])}
                  className="cursor-pointer text-[11px] font-semibold text-[#5C5549] underline-offset-2 hover:text-[#0D261E] hover:underline"
                >
                  Clear saved
                </button>
              </div>
            )}
          </div>

          {/* Ledger Column Header */}
          <div className="relative z-10 mt-5 flex items-center justify-between border-b border-[#C5A059]/45 pb-2 text-[10px] font-semibold tracking-[0.24em] text-[#9C762C] uppercase">
            <span>No. · Group Name</span>
            <span>Saved</span>
          </div>

          {/* Editorial Two-Column Ledger on Desktop, Crisp Single-Column on Mobile */}
          <div className="relative z-10 max-h-[480px] overflow-y-auto pr-1">
            {filteredAndSorted.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#5C5549]">
                No matching group found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6">
                {filteredAndSorted.map((group) => {
                  const isPinned = pinnedSet.has(group.order);
                  const num = String(group.order).padStart(2, '0');
                  return (
                    <div
                      key={group.order}
                      className={`flex items-center justify-between gap-2.5 border-b border-[#C5A059]/25 py-3 transition-colors duration-150 ${
                        isPinned ? 'bg-[#FAF3E1]/65 px-2 -mx-2 rounded-lg' : 'hover:bg-[#FAF6EE]/70'
                      }`}
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="w-7 shrink-0 font-serif text-lg font-semibold tabular-nums text-[#C5A059]">
                          {num}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium leading-snug text-[#0D261E]">
                            {group.name}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                            {group.categories.map((cat) => (
                              <span
                                key={cat}
                                className="text-[10px] font-medium tracking-wide text-[#5C5549]/80"
                              >
                                {cat}
                              </span>
                            ))}
                            {isPinned && (
                              <span className="text-[10px] font-bold tracking-wider text-[#9C762C] uppercase">
                                · Saved
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePin(group.order)}
                        aria-label={
                          isPinned
                            ? `Remove group ${group.order} from saved`
                            : `Save group ${group.order} to top`
                        }
                        title={isPinned ? 'Saved' : 'Save my turn'}
                        className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 ${
                          isPinned
                            ? 'bg-[#0D261E] text-[#F3E2A9]'
                            : 'text-[#5C5549]/45 hover:bg-[#FAF3E1] hover:text-[#C5A059]'
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${isPinned ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
