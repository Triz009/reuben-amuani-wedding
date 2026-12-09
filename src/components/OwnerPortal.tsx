import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CloudUpload,
  Copy,
  EyeOff,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
} from 'lucide-react';
import {
  GROUPS_STORAGE_KEY,
  THLALAK_CLOUD_URL,
} from './PhotoOrderList';
import {
  VISITS_CLOUD_URL,
  revokeOwnerDeviceAuthorization,
  type VisitRecord,
} from '../utils/visitorTracker';

interface OwnerPortalProps {
  authorized: boolean;
  onRevoke: () => void;
}

export function OwnerPortal({ authorized, onRevoke }: OwnerPortalProps) {
  const [visits, setVisits] = useState<VisitRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [dbSetupNeeded, setDbSetupNeeded] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [copiedLocal, setCopiedLocal] = useState(false);

  const loadVisits = useCallback(async () => {
    if (!authorized) return;
    setLoading(true);
    try {
      const res = await fetch(VISITS_CLOUD_URL, { cache: 'no-store' });
      if (!res.ok) {
        if (res.status === 404 || res.status === 401 || res.status === 403) {
          setDbSetupNeeded(true);
        }
        return;
      }
      setDbSetupNeeded(false);
      const data = await res.json();
      if (data && typeof data === 'object') {
        const list: VisitRecord[] = Object.entries(data).map(([id, val]) => ({
          id,
          ...(val as VisitRecord),
        }));
        list.sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));
        setVisits(list);
      } else {
        setVisits([]);
      }
    } catch {
      // Ignore network errors
    } finally {
      setLoading(false);
    }
  }, [authorized]);

  useEffect(() => {
    if (authorized) {
      void loadVisits();
    }
  }, [authorized, loadVisits]);

  const stats = useMemo(() => {
    const total = visits.length;
    const uniqueVisitors = new Set(visits.map((v) => v.visitorId)).size;
    const phoneVisits = visits.filter((v) => v.deviceType === 'phone').length;
    const pcVisits = visits.filter((v) => v.deviceType === 'pc').length;

    const todayStr = new Date().toISOString().slice(0, 10);
    const todayVisits = visits.filter((v) => (v.timestamp || '').startsWith(todayStr)).length;

    const phonePct = total > 0 ? Math.round((phoneVisits / total) * 100) : 0;
    const pcPct = total > 0 ? Math.round((pcVisits / total) * 100) : 0;

    return { total, uniqueVisitors, phoneVisits, pcVisits, todayVisits, phonePct, pcPct };
  }, [visits]);

  const localGroupCount = useMemo(() => {
    try {
      const raw = localStorage.getItem(GROUPS_STORAGE_KEY);
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  }, []);

  const handleSyncLocalThlalak = async () => {
    try {
      const raw = localStorage.getItem(GROUPS_STORAGE_KEY);
      if (!raw) {
        setSyncMessage('No local Thlalak Dan Tur edits found in this browser.');
        return;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        setSyncMessage('Local Thlalak Dan Tur list is empty.');
        return;
      }
      const res = await fetch(THLALAK_CLOUD_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });
      if (!res.ok) {
        setDbSetupNeeded(true);
        setSyncMessage('Enable Firebase Realtime Database (Test Mode) first, then click Sync again.');
        return;
      }
      setDbSetupNeeded(false);
      setSyncMessage(`Synced all ${parsed.length} items to every phone & PC!`);
    } catch {
      setSyncMessage('Sync failed. Check connection and try again.');
    }
  };

  const handleCopyLocalThlalak = async () => {
    try {
      const raw = localStorage.getItem(GROUPS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      const text = parsed
        .map((g: { order: number; name: string }, i: number) => `${g.order || i + 1}. ${g.name}`)
        .join('\n');
      await navigator.clipboard.writeText(text);
      setCopiedLocal(true);
      window.setTimeout(() => setCopiedLocal(false), 2500);
    } catch {
      // Ignore
    }
  };

  // Completely invisible on every other PC and phone
  if (!authorized) return null;

  return (
    <section
      id="owner-portal"
      className="border-t border-[#D4AF37]/40 bg-[#0A1914] px-4 py-12 text-[#FAF7F2] sm:px-6"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border border-[#D4AF37]/45 bg-[#0F241D] p-5 shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#142F26] text-[#D4AF37]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
                Private · This Computer Only
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#FAF7F2]">
                Owner Visitor Portal
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadVisits()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#16382D] px-3.5 py-1.5 text-xs font-semibold text-[#F3E2A9] hover:bg-[#1E4A3C]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => {
                revokeOwnerDeviceAuthorization();
                onRevoke();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F2]/80 hover:bg-white/10"
            >
              <EyeOff className="h-3.5 w-3.5" />
              <span>Hide Portal</span>
            </button>
          </div>
        </div>

        {dbSetupNeeded && (
          <div className="mt-4 rounded-2xl border border-[#D4AF37]/50 bg-[#18352B] p-4 text-xs leading-relaxed text-[#F3E2A9]">
            <p className="font-semibold text-[#D4AF37]">
              One-time Firebase Realtime Database setup required:
            </p>
            <p className="mt-1">
              Enable Realtime Database in <strong>Test Mode</strong> for project{' '}
              <code className="text-white">cnc-9d935</code> at{' '}
              <a
                href="https://console.firebase.google.com/project/cnc-9d935/database"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#D4AF37] underline"
              >
                console.firebase.google.com/project/cnc-9d935/database
              </a>{' '}
              so visits from all phones and PCs are recorded live.
            </p>
          </div>
        )}

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#132C23] p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <Users className="h-3.5 w-3.5" />
              <span>Total Visits</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2]">{stats.total}</p>
            <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">Today: {stats.todayVisits}</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#132C23] p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <Users className="h-3.5 w-3.5" />
              <span>Unique Guests</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2]">
              {stats.uniqueVisitors}
            </p>
            <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">Distinct devices</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#132C23] p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <Smartphone className="h-3.5 w-3.5" />
              <span>From Phone</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2]">
              {stats.phoneVisits}
            </p>
            <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">{stats.phonePct}% of visits</p>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#132C23] p-4">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
              <Laptop className="h-3.5 w-3.5" />
              <span>From PC</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2]">{stats.pcVisits}</p>
            <p className="mt-0.5 text-[11px] text-[#FAF7F2]/65">{stats.pcPct}% of visits</p>
          </div>
        </div>

        {/* Local 50-item Thlalak Dan Tur Cloud Sync Helper */}
        {localGroupCount > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#132C23] px-4 py-3 text-xs">
            <div>
              <p className="font-semibold text-[#F3E2A9]">
                Thlalak Dan Tur ({localGroupCount} items saved on this computer)
              </p>
              <p className="text-[11px] text-[#FAF7F2]/70">
                Push your {localGroupCount} items to cloud so every phone &amp; PC sees them.
              </p>
              {syncMessage && (
                <p className="mt-1 text-[11px] font-semibold text-[#D4AF37]">{syncMessage}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleSyncLocalThlalak()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#D4AF37] px-3.5 py-1.5 font-bold text-[#0D261E] hover:bg-[#E2C15A]"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                <span>Sync to All Devices</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyLocalThlalak()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/50 px-3.5 py-1.5 font-semibold text-[#F3E2A9] hover:bg-[#1E4A3C]"
              >
                {copiedLocal ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedLocal ? 'Copied!' : 'Copy List'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Recent Visits Table */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0C1D17]">
          <div className="border-b border-[#D4AF37]/20 px-4 py-2.5 text-[11px] font-semibold tracking-wider text-[#D4AF37] uppercase">
            Recent Visits ({Math.min(visits.length, 30)} shown)
          </div>
          {visits.length === 0 ? (
            <p className="px-4 py-6 text-center text-xs text-[#FAF7F2]/60">
              No visits recorded yet.
            </p>
          ) : (
            <div className="max-h-72 overflow-y-auto divide-y divide-[#D4AF37]/15">
              {visits.slice(0, 30).map((visit, idx) => (
                <div
                  key={visit.id || `${visit.timestamp}-${idx}`}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                        visit.deviceType === 'phone'
                          ? 'bg-[#D4AF37]/20 text-[#F3E2A9]'
                          : 'bg-white/10 text-[#FAF7F2]'
                      }`}
                    >
                      {visit.deviceType === 'phone' ? (
                        <Smartphone className="h-3 w-3" />
                      ) : (
                        <Laptop className="h-3 w-3" />
                      )}
                      <span>{visit.deviceType}</span>
                    </span>
                    <span className="text-[#FAF7F2]/90">
                      {visit.os} · {visit.browser}
                    </span>
                    <span className="text-[11px] text-[#FAF7F2]/50">{visit.screen}</span>
                    {visit.isOwnerDevice && (
                      <span className="rounded bg-[#D4AF37]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#D4AF37] uppercase">
                        This PC
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[#FAF7F2]/60">
                    {visit.timestamp ? new Date(visit.timestamp).toLocaleString() : ''}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
