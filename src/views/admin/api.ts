export interface Count {
  name: string;
  count: number;
}

export interface Day {
  day: string; // 2026-12-31
  visitors: number;
  views: number;
}

export interface Stats {
  email: string;
  days: number;
  online: number;
  totals: {
    visitors: number;
    views: number;
    contacts: number;
    previous_visitors: number;
    previous_views: number;
    previous_contacts: number;
  };
  daily: Day[];
  pages: Count[];
  sources: Count[];
  countries: Count[];
  languages: Count[];
  devices: Count[];
  actions: Count[];
  projects: Count[];
}

/** `code` is what the API answered, e.g. wrong_credentials; 'offline' when it did not answer. */
export class ApiError extends Error {
  code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

const request = async (path: string, init?: RequestInit) => {
  let res: Response;
  try {
    res = await fetch(`/api/admin/${path}`, init);
  } catch {
    throw new ApiError('offline');
  }
  if (res.ok) return res.status === 204 ? null : res.json();
  const body = (await res.json().catch(() => null)) as { error?: string } | null;
  throw new ApiError(body?.error ?? 'offline');
};

const post = (path: string, data: object = {}) =>
  request(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

export const signIn = (email: string, password: string) => post('login', { email, password });
export const signOut = () => post('logout');
export const changePassword = (current: string, next: string) => post('password', { current, next });
export const getStats = (days: number) => request(`stats?days=${days}`) as Promise<Stats>;
