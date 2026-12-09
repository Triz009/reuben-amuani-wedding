export const VISITS_CLOUD_URL = 'https://cnc-9d935-default-rtdb.firebaseio.com/visits.json';
export const OWNER_DEVICE_KEY = 'ra_owner_portal_device_v1';
export const OWNER_ACTIVATION_CODE = 'ra221226';
const VISITOR_ID_KEY = 'ra_visitor_id_v1';

export interface VisitRecord {
  id?: string;
  visitorId: string;
  deviceType: 'phone' | 'pc';
  os: string;
  browser: string;
  screen: string;
  timestamp: string;
  isOwnerDevice?: boolean;
}

function getOrCreateVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }
}

function detectDeviceType(): 'phone' | 'pc' {
  const ua = navigator.userAgent || '';
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;
  if (mobileRegex.test(ua)) return 'phone';
  if (navigator.maxTouchPoints > 1 && window.innerWidth < 1024) return 'phone';
  return 'pc';
}

function detectOS(): string {
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Other';
}

function detectBrowser(): string {
  const ua = navigator.userAgent || '';
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\//i.test(ua) || /Opera/i.test(ua)) return 'Opera';
  if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) return 'Chrome';
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return 'Safari';
  if (/Firefox\//i.test(ua)) return 'Firefox';
  return 'Other';
}

export function checkAndActivateOwnerDevice(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    const ownerParam = params.get('owner');
    if (ownerParam === OWNER_ACTIVATION_CODE) {
      localStorage.setItem(OWNER_DEVICE_KEY, 'authorized');
      params.delete('owner');
      const cleanSearch = params.toString();
      const cleanUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', cleanUrl);
      return true;
    }
    return localStorage.getItem(OWNER_DEVICE_KEY) === 'authorized';
  } catch {
    return false;
  }
}

export function isOwnerDeviceAuthorized(): boolean {
  try {
    return localStorage.getItem(OWNER_DEVICE_KEY) === 'authorized';
  } catch {
    return false;
  }
}

export function revokeOwnerDeviceAuthorization(): void {
  try {
    localStorage.removeItem(OWNER_DEVICE_KEY);
  } catch {
    // Ignore
  }
}

export async function recordSiteVisit(): Promise<void> {
  const payload: VisitRecord = {
    visitorId: getOrCreateVisitorId(),
    deviceType: detectDeviceType(),
    os: detectOS(),
    browser: detectBrowser(),
    screen: `${window.screen.width}x${window.screen.height}`,
    timestamp: new Date().toISOString(),
    isOwnerDevice: isOwnerDeviceAuthorized(),
  };

  try {
    await fetch(VISITS_CLOUD_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    // Fail silently so guest experience is never interrupted
  }
}
