import { useEffect, useMemo, useState } from 'react';
import { Camera, Search, Star, X } from 'lucide-react';
import {
  PHOTO_ORDER_GROUPS,
  type PhotoCategory,
  type PhotoOrderGroup,
} from '../data/weddingData';

type FilterOption = 'All' | PhotoCategory;

export const GROUPS_STORAGE_KEY = 'ra_thlalak_dan_tur_v1';
const PINNED_STORAGE_KEY = 'ra-wedding-pinned-photo-orders';
export const THLALAK_CLOUD_URL = 'https://cnc-9d935-default-rtdb.firebaseio.com/thlalakDanTur.json';

const DEFAULT_CATEGORIES = ['Chhungkua', 'AVS', 'Thiante & Welfare'] as const;

function reindexGroups(list: PhotoOrderGroup[]): PhotoOrderGroup[] {
  return list.map((item, idx) => ({ ...item, order: idx + 1 }));
}

export function PhotoOrderList() {
  const [groups, setGroups] = useState<PhotoOrderGroup[]>(() => {
    try {
      const saved = localStorage.getItem(GROUPS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return reindexGroups(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return PHOTO_ORDER_GROUPS;
  });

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

  // Fetch the shared 50-item list from Firebase Realtime Database so all phones & PCs see the latest update
  useEffect(() => {
    let cancelled = false;
    fetch(THLALAK_CLOUD_URL, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length > 0) {
          const normalized = reindexGroups(data);
          setGroups(normalized);
          try {
            localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(normalized));
          } catch {
            // Ignore
          }
        }
      })
      .catch(() => {
        // Offline or RTDB not yet initialized: keep localStorage / default list
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedOrders));
    } catch {
      // Ignore storage errors
    }
  }, [pinnedOrders]);

  const customCategoriesInUse = useMemo(() => {
    const baseSet = new Set<string>(DEFAULT_CATEGORIES);
    const extras = new Set<string>();
    for (const g of groups) {
      for (const c of g.categories) {
        if (c && !baseSet.has(c)) extras.add(c);
      }
    }
    return Array.from(extras);
  }, [groups]);

  const filterOptions: { value: FilterOption; label: string }[] = [
    { value: 'All', label: `All (${groups.length})` },
    { value: 'Chhungkua', label: 'Chhungkua' },
    { value: 'AVS', label: 'AVS' },
    { value: 'Thiante & Welfare', label: 'Thiante & Welfare' },
    ...customCategoriesInUse.map((c) => ({ value: c, label: c })),
  ];

  const togglePin = (order: number) => {
    setPinnedOrders((prev) =>
      prev.includes(order) ? prev.filter((item) => item !== order) : [...prev, order]
    );
  };

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const pinnedSet = new Set(pinnedOrders);

    return groups.filter((group) => {
      const matchesCategory =
        selectedCategory === 'All' || group.categories.includes(selectedCategory);
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;
      return (
        group.name.toLowerCase().includes(normalizedQuery) ||
        String(group.order).includes(normalizedQuery)
      );
    }).sort((a, b) => {
      const aPinned = pinnedSet.has(a.order);
      const bPinned = pinnedSet.has(b.order);
      if (aPinned !== bPinned) return aPinned ? -1 : 1;
      return a.order - b.order;
    });
  }, [groups, query, selectedCategory, pinnedOrders]);

  const pinnedSet = useMemo(() => new Set(pinnedOrders), [pinnedOrders]);

  return (
    <section
      id="thlalak-order"
      className="champagne-silk-section cv-section scroll-mt-24 px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#9C762C] uppercase sm:tracking-[0.3em]">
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

        {/* Editorial Ledger Container */}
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
              {filterOptions.map((option) => {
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
          </div>

          {/* Numbered Queue List (Two-Column & Internally Scrollable) */}
          <div className="relative z-10 mt-5">
            {filteredGroups.length === 0 ? (
              <div className="rounded-2xl border border-[#C5A059]/30 bg-[#FAF6EE] px-4 py-10 text-center">
                <p className="font-serif text-lg font-medium text-[#0D261E]">
                  No matching group found
                </p>
                <p className="mt-1 text-xs text-[#5C5549]">
                  Try clearing your search or selecting &ldquo;All&rdquo;.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-medium text-[#5C5549]/80">
                  <span>Showing {filteredGroups.length} groups</span>
                  <span>Scroll inside list</span>
                </div>
                <div className="max-h-[420px] overflow-y-auto overscroll-contain pr-1 sm:max-h-[480px] sm:pr-2">
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                    {filteredGroups.map((group) => {
                      const isPinned = pinnedSet.has(group.order);
                      return (
                        <li
                          key={`${group.order}-${group.name}`}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2.5 transition-colors sm:px-3 ${
                            isPinned
                              ? 'border-[#C5A059]/60 bg-[#FAF3E1]/85'
                              : 'border-[#C5A059]/20 bg-[#FAF6EE]/45 hover:border-[#C5A059]/45 hover:bg-[#FAF6EE]/85'
                          }`}
                        >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-serif text-xs font-bold ${
                            isPinned
                              ? 'border-[#C5A059] bg-[#0D261E] text-[#F3E2A9]'
                              : 'border-[#C5A059]/50 bg-[#FAF6EE] text-[#0D261E]'
                          }`}
                        >
                          {String(group.order).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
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
                            ? 'bg-[#C5A059]/20 text-[#9C762C]'
                            : 'text-[#C5A059]/60 hover:bg-[#C5A059]/10 hover:text-[#9C762C]'
                        }`}
                      >
                        <Star className={`h-4 w-4 ${isPinned ? 'fill-[#C5A059]' : ''}`} />
                      </button>
                    </li>
                  );
                })}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
