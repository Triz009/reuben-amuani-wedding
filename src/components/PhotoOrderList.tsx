import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  Cloud,
  Copy,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import {
  PHOTO_ORDER_GROUPS,
  type PhotoCategory,
  type PhotoOrderGroup,
} from '../data/weddingData';

type FilterOption = 'All' | PhotoCategory;

// Default Admin PIN for Thlalak Dan Tur management: 221226
const ADMIN_PIN = '221226';
const ADMIN_SESSION_KEY = 'ra_admin_unlocked_v1';
const GROUPS_STORAGE_KEY = 'ra_thlalak_dan_tur_v1';
const PINNED_STORAGE_KEY = 'ra-wedding-pinned-photo-orders';
const CLOUD_SYNC_URL = 'https://cnc-9d935-default-rtdb.firebaseio.com/thlalakDanTur.json';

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

  // Admin state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [cloudStatus, setCloudStatus] = useState<'idle' | 'syncing' | 'synced' | 'setup-needed'>('idle');

  // Add / Edit modal state
  const [editorMode, setEditorMode] = useState<'add' | 'edit' | null>(null);
  const [editingOrder, setEditingOrder] = useState<number | null>(null);
  const [formName, setFormName] = useState('');
  const [formNumber, setFormNumber] = useState('');

  // Load latest shared list from Firebase Realtime Database on mount (so all phones & PCs see Admin edits)
  useEffect(() => {
    let cancelled = false;
    fetch(CLOUD_SYNC_URL, { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          if (res.status === 404 || res.status === 401 || res.status === 403) {
            if (!cancelled) setCloudStatus('setup-needed');
          }
          return null;
        }
        return res.json();
      })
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
          setCloudStatus('synced');
        }
      })
      .catch(() => {
        // Offline or network error: keep localStorage / default list
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const pushToCloud = (nextGroups: PhotoOrderGroup[]) => {
    setCloudStatus('syncing');
    fetch(CLOUD_SYNC_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nextGroups),
    })
      .then((res) => {
        if (res.ok) {
          setCloudStatus('synced');
        } else {
          setCloudStatus('setup-needed');
        }
      })
      .catch(() => {
        setCloudStatus('setup-needed');
      });
  };

  useEffect(() => {
    try {
      localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(groups));
    } catch {
      // Ignore storage errors
    }
  }, [groups]);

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

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setIsAdmin(true);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore
      }
      setPinModalOpen(false);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleLogoutAdmin = () => {
    setIsAdmin(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  const openAddModal = () => {
    setEditorMode('add');
    setEditingOrder(null);
    setFormName('');
    setFormNumber(String(groups.length + 1));
  };

  const openEditModal = (group: PhotoOrderGroup) => {
    setEditorMode('edit');
    setEditingOrder(group.order);
    setFormName(group.name);
    setFormNumber(String(group.order));
  };

  const handleSaveEditor = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formName.trim();
    if (!trimmedName) return;

    const targetPos = Math.max(
      1,
      Math.min(
        editorMode === 'add' ? groups.length + 1 : groups.length,
        Number.parseInt(formNumber, 10) || groups.length + 1
      )
    );

    if (editorMode === 'add') {
      const next = [...groups];
      next.splice(targetPos - 1, 0, {
        order: targetPos,
        name: trimmedName,
        categories: [],
      });
      const updated = reindexGroups(next);
      setGroups(updated);
      pushToCloud(updated);
    } else if (editorMode === 'edit' && editingOrder !== null) {
      const idx = groups.findIndex((g) => g.order === editingOrder);
      if (idx !== -1) {
        const next = [...groups];
        const [removed] = next.splice(idx, 1);
        next.splice(targetPos - 1, 0, {
          ...removed,
          name: trimmedName,
        });
        const updated = reindexGroups(next);
        setGroups(updated);
        pushToCloud(updated);
      }
    }

    setEditorMode(null);
  };

  const handleMove = (order: number, direction: -1 | 1) => {
    const idx = groups.findIndex((g) => g.order === order);
    const targetIdx = idx + direction;
    if (idx === -1 || targetIdx < 0 || targetIdx >= groups.length) return;
    const next = [...groups];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    const updated = reindexGroups(next);
    setGroups(updated);
    pushToCloud(updated);
  };

  const handleDelete = (order: number) => {
    const next = groups.filter((g) => g.order !== order);
    const updated = reindexGroups(next);
    setGroups(updated);
    pushToCloud(updated);
    setPinnedOrders((prev) => prev.filter((p) => p !== order));
  };

  const handleCopyList = () => {
    const formatted = JSON.stringify(groups, null, 2);
    navigator.clipboard?.writeText(formatted).then(() => {
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 2200);
    });
  };

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const pinnedSet = new Set(pinnedOrders);

    const matches = groups.filter((group) => {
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

    // In Admin mode, keep natural order unless pinned
    return [...matches].sort((a, b) => {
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
      <div className="mx-auto max-w-3xl">
        {/* Header: stacked on mobile (<768px) to avoid overlap, original top-right Admin on desktop (>=768px) */}
        <div className="relative mb-8 flex flex-col items-center gap-2.5 text-center md:block">
          <div className="flex w-full justify-end md:absolute md:top-0 md:right-0 md:w-auto">
            <button
              type="button"
              onClick={() => (isAdmin ? handleLogoutAdmin() : setPinModalOpen(true))}
              aria-label={isAdmin ? 'Admin mode unlocked' : 'Admin login'}
              title={isAdmin ? 'Admin unlocked (click to lock)' : 'Admin'}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                isAdmin
                  ? 'border border-[#0D261E] bg-[#0D261E] text-[#F3E2A9]'
                  : 'border border-[#C5A059]/30 bg-transparent text-[#8C734B]/75 hover:border-[#C5A059]/60 hover:text-[#5C4827]'
              }`}
            >
              {isAdmin ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
              <span>Admin</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#9C762C] uppercase md:mb-2 md:tracking-[0.3em]">
            <Camera className="h-3.5 w-3.5" />
            <span>Royal Photo Queue Ledger</span>
          </div>
          <h2 className="gold-text-shimmer font-serif text-3xl font-semibold tracking-wide sm:text-4xl">
            Thlalak Dan Tur
          </h2>
          <p className="mx-auto max-w-md text-xs leading-relaxed text-[#5C5549] sm:text-sm md:mt-2">
            Find your group number and tap the star to save your turn to the top of the ledger.
          </p>
        </div>

        {/* Admin Toolbar (visible only when unlocked) */}
        {isAdmin && (
          <div className="mb-4 space-y-2 rounded-2xl border border-[#0D261E]/30 bg-[#0D261E] px-4 py-3 text-xs text-[#FAF7F2] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={openAddModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D4AF37] px-3.5 py-1.5 font-bold text-[#0D261E] transition-transform hover:scale-[1.02]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>+ Add Group</span>
                </button>

                <button
                  type="button"
                  onClick={() => pushToCloud(groups)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16382D] px-3.5 py-1.5 font-semibold text-[#F3E2A9] hover:bg-[#1E4A3C]"
                >
                  <Cloud className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>
                    {cloudStatus === 'syncing'
                      ? 'Syncing...'
                      : cloudStatus === 'synced'
                        ? 'Synced to All Devices ✓'
                        : 'Sync to Cloud'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyList}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16382D] px-3.5 py-1.5 font-semibold text-[#F3E2A9] hover:bg-[#1E4A3C]"
                >
                  {copiedFeedback ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Copy List</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleLogoutAdmin}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-[#FAF7F2]/85 hover:bg-white/10"
              >
                <LogOut className="h-3 w-3" />
                <span>Logout Admin</span>
              </button>
            </div>

            {cloudStatus === 'setup-needed' && (
              <p className="text-[11px] leading-relaxed text-[#F3E2A9]/90">
                To share edits live across all phones &amp; PCs, enable{' '}
                <a
                  href="https://console.firebase.google.com/project/cnc-9d935/database"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#D4AF37] underline"
                >
                  Firebase Realtime Database (Test Mode)
                </a>{' '}
                for project <code className="text-[#FAF7F2]">cnc-9d935</code>, then tap &ldquo;Sync to Cloud&rdquo;.
              </p>
            )}
          </div>
        )}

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
            <span>{isAdmin ? 'Admin / Saved' : 'Saved'}</span>
          </div>

          {/* Directory Ledger Rows */}
          <div className="relative z-10 max-h-[500px] overflow-y-auto pr-1">
            {filteredAndSorted.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#5C5549]">
                No matching group found for &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className={`grid grid-cols-1 ${isAdmin ? '' : 'sm:grid-cols-2 sm:gap-x-6'}`}>
                {filteredAndSorted.map((group) => {
                  const isPinned = pinnedSet.has(group.order);
                  const num = String(group.order).padStart(2, '0');
                  return (
                    <div
                      key={group.order}
                      className={`flex min-h-[52px] items-center justify-between gap-2.5 border-b border-[#C5A059]/25 py-3 transition-colors duration-150 ${
                        isPinned ? 'rounded-lg bg-[#FAF3E1]/65 px-2 -mx-2' : 'hover:bg-[#FAF6EE]/70'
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

                      <div className="flex shrink-0 items-center gap-1">
                        {isAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleMove(group.order, -1)}
                              disabled={group.order === 1}
                              aria-label={`Move group ${group.order} up`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#5C5549] hover:bg-[#FAF3E1] hover:text-[#0D261E] disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMove(group.order, 1)}
                              disabled={group.order === groups.length}
                              aria-label={`Move group ${group.order} down`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#5C5549] hover:bg-[#FAF3E1] hover:text-[#0D261E] disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(group)}
                              aria-label={`Edit group ${group.order}`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#0D261E] hover:bg-[#FAF3E1]"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(group.order)}
                              aria-label={`Remove group ${group.order}`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}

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
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Admin PIN Modal */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05110D]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Admin PIN Verification"
          onClick={() => setPinModalOpen(false)}
        >
          <form
            onSubmit={handleUnlockSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-2xl border border-[#D4AF37]/70 bg-[#FFFDF9] p-6 text-center shadow-2xl"
          >
            <Lock className="mx-auto mb-2 h-5 w-5 text-[#C5A059]" />
            <h3 className="font-serif text-2xl font-semibold text-[#0D261E]">Admin Access</h3>
            <p className="mt-1 text-xs text-[#5C5549]">
              Enter Admin PIN to manage Thlalak Dan Tur
            </p>
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter PIN"
              autoFocus
              className="mt-4 w-full rounded-xl border border-[#C5A059]/60 bg-[#FAF6EE] px-4 py-2.5 text-center text-sm tracking-[0.3em] text-[#0D261E] focus:border-[#C5A059] focus:outline-none"
            />
            {pinError && (
              <p className="mt-2 text-xs font-medium text-red-700">Incorrect PIN. Try again.</p>
            )}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                className="flex-1 cursor-pointer rounded-full border border-[#C5A059]/40 py-2 text-xs font-semibold text-[#5C5549]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-[#0D261E] py-2 text-xs font-semibold text-[#F3E2A9]"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add / Edit Group Modal */}
      {editorMode !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05110D]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={editorMode === 'add' ? 'Add Group' : 'Edit Group'}
          onClick={() => setEditorMode(null)}
        >
          <form
            onSubmit={handleSaveEditor}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-[#D4AF37]/70 bg-[#FFFDF9] p-6 shadow-2xl"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#0D261E]">
              {editorMode === 'add' ? 'Add Photo Group' : 'Edit Photo Group'}
            </h3>

            <label className="mt-4 block text-xs font-semibold text-[#5C5549] uppercase">
              Order Number
            </label>
            <input
              type="number"
              min={1}
              max={groups.length + 1}
              value={formNumber}
              onChange={(e) => setFormNumber(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#C5A059]/50 bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#0D261E] focus:border-[#C5A059] focus:outline-none"
            />

            <label className="mt-3 block text-xs font-semibold text-[#5C5549] uppercase">
              Group Name
            </label>
            <input
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="e.g. Pu Thasiama te chhungkua (AVS)"
              autoFocus
              className="mt-1 w-full rounded-xl border border-[#C5A059]/50 bg-[#FAF6EE] px-3.5 py-2 text-sm text-[#0D261E] focus:border-[#C5A059] focus:outline-none"
            />

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setEditorMode(null)}
                className="flex-1 cursor-pointer rounded-full border border-[#C5A059]/40 py-2.5 text-xs font-semibold text-[#5C5549]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-[#0D261E] py-2.5 text-xs font-semibold text-[#F3E2A9]"
              >
                {editorMode === 'add' ? 'Add Group' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
