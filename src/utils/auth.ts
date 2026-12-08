// Cryptographic Dashboard Authentication & Brute-Force Protection (Web Crypto API PBKDF2)

const AUTH_HASH_KEY = 'elsaeed_admin_cred_v2';
const AUTH_LOCK_KEY = 'elsaeed_admin_lock_v2';
const SESSION_KEY = 'elsaeed_admin_session_v2';

const PBKDF2_ITERATIONS = 100_000;
const SESSION_TTL_MS = 15 * 60 * 1000; // 15 minutes inactivity auto-lock
const MAX_ATTEMPTS = 5;
const BASE_LOCKOUT_MS = 60 * 1000; // 60s lockout after 5 failed attempts

interface StoredCredential {
  salt: string; // hex
  hash: string; // hex
  updatedAt: string;
}

interface LockState {
  attempts: number;
  lockedUntil: number;
  lockCount: number;
}

// Default initial passphrase: "Elsaeed@2026" (stored only as salted PBKDF2 hash once initialized)
const DEFAULT_INITIAL_PASSWORD = atob('RWxzYWVlZEAyMDI2');

function toHex(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function derivePBKDF2(password: string, saltBytes: Uint8Array): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBytes as unknown as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    256
  );

  return toHex(bits);
}

async function ensureCredentialExists(): Promise<StoredCredential> {
  try {
    const raw = localStorage.getItem(AUTH_HASH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredCredential;
      if (parsed.salt && parsed.hash) return parsed;
    }
  } catch {
    // Re-initialize if corrupted
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePBKDF2(DEFAULT_INITIAL_PASSWORD, salt);
  const cred: StoredCredential = {
    salt: toHex(salt),
    hash,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_HASH_KEY, JSON.stringify(cred));
  return cred;
}

function getLockState(): LockState {
  try {
    const raw = localStorage.getItem(AUTH_LOCK_KEY);
    if (raw) return JSON.parse(raw) as LockState;
  } catch {
    // Ignore
  }
  return { attempts: 0, lockedUntil: 0, lockCount: 0 };
}

function saveLockState(state: LockState): void {
  try {
    localStorage.setItem(AUTH_LOCK_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export function getRemainingLockSeconds(): number {
  const state = getLockState();
  const diff = state.lockedUntil - Date.now();
  return diff > 0 ? Math.ceil(diff / 1000) : 0;
}

export function getRemainingAttempts(): number {
  const state = getLockState();
  if (state.lockedUntil > Date.now()) return 0;
  return Math.max(0, MAX_ATTEMPTS - state.attempts);
}

export async function verifyDashboardPassword(
  password: string
): Promise<{ ok: boolean; lockedSeconds: number; remainingAttempts: number }> {
  const lockSec = getRemainingLockSeconds();
  if (lockSec > 0) {
    return { ok: false, lockedSeconds: lockSec, remainingAttempts: 0 };
  }

  const cred = await ensureCredentialExists();
  const candidateHash = await derivePBKDF2(password, fromHex(cred.salt));
  const match = constantTimeEqual(candidateHash, cred.hash);

  if (match) {
    saveLockState({ attempts: 0, lockedUntil: 0, lockCount: 0 });
    markSessionActive();
    return { ok: true, lockedSeconds: 0, remainingAttempts: MAX_ATTEMPTS };
  }

  const state = getLockState();
  const nextAttempts = state.attempts + 1;

  if (nextAttempts >= MAX_ATTEMPTS) {
    const nextLockCount = state.lockCount + 1;
    const duration = BASE_LOCKOUT_MS * Math.pow(2, Math.min(nextLockCount - 1, 4));
    saveLockState({
      attempts: 0,
      lockedUntil: Date.now() + duration,
      lockCount: nextLockCount,
    });
    return {
      ok: false,
      lockedSeconds: Math.ceil(duration / 1000),
      remainingAttempts: 0,
    };
  }

  saveLockState({ ...state, attempts: nextAttempts });
  return {
    ok: false,
    lockedSeconds: 0,
    remainingAttempts: MAX_ATTEMPTS - nextAttempts,
  };
}

export function evaluatePasswordStrength(pw: string): {
  score: number; // 0 to 4
  valid: boolean;
} {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return { score, valid: pw.length >= 8 && score >= 3 };
}

export async function changeDashboardPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; error?: 'wrong_current' | 'weak_password' }> {
  const check = await verifyDashboardPassword(currentPassword);
  if (!check.ok) {
    return { ok: false, error: 'wrong_current' };
  }

  const strength = evaluatePasswordStrength(newPassword);
  if (!strength.valid) {
    return { ok: false, error: 'weak_password' };
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePBKDF2(newPassword, salt);
  const cred: StoredCredential = {
    salt: toHex(salt),
    hash,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_HASH_KEY, JSON.stringify(cred));
  markSessionActive();
  return { ok: true };
}

export function markSessionActive(): void {
  try {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ expiresAt: Date.now() + SESSION_TTL_MS })
    );
  } catch {
    // Ignore
  }
}

export function isSessionAuthenticated(): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { expiresAt: number };
    if (parsed.expiresAt > Date.now()) {
      return true;
    }
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
  return false;
}

export function lockDashboardSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}
