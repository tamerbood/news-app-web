'use server';

export type DeletionState = { status: 'idle' | 'invalid' | 'unavailable' | 'received' };

export async function submitDeletionRequest(_previous: DeletionState, form: FormData): Promise<DeletionState> {
  const raw = form.get('email');
  const email = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'invalid' };
  }
  try {
    const configured = process.env.WORD_HUNT_API_ORIGIN || process.env.NEXT_PUBLIC_API_URL;
    if (!configured) return { status: 'unavailable' };
    const origin = new URL(configured);
    const local = process.env.NODE_ENV !== 'production' && ['localhost', '127.0.0.1'].includes(origin.hostname);
    if (origin.username || origin.password || (origin.protocol !== 'https:' && !(local && origin.protocol === 'http:'))) {
      return { status: 'unavailable' };
    }
    const response = await fetch(new URL('/api/word-hunt/v1/privacy/deletion', origin.origin), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });
    return { status: response.ok ? 'received' : 'unavailable' };
  } catch {
    return { status: 'unavailable' };
  }
}
