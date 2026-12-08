export type SessionStatus = 'checking' | 'anonymous' | 'authenticated';

export type SessionUser = {
  id: string;
  name: string;
  email: string;
};

export const SESSION_STORAGE_KEY = 'projecthub-session';

export const DEMO_CREDENTIALS = {
  email: 'student@projecthub.dev',
  password: 'projecthub',
} as const;

const DEMO_USER: SessionUser = {
  id: 'student-1',
  name: 'Alex Morgan',
  email: DEMO_CREDENTIALS.email,
};

function yieldTurn(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

function isValidSessionUser(value: unknown): value is SessionUser {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string'
  );
}

/**
 * Restores a persisted demo session from sessionStorage asynchronously.
 * Educational adapter only; production apps must verify sessions server-side via HttpOnly cookies.
 */
export async function restoreSession(): Promise<SessionUser | null> {
  await yieldTurn();

  const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (isValidSessionUser(parsed)) {
      return parsed;
    }
  } catch {
    // Ignore malformed storage entries and treat as anonymous.
  }

  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  return null;
}

/**
 * Authenticates the documented demo account and stores safe user metadata in sessionStorage.
 */
export async function createSession(
  email: string,
  password: string,
): Promise<SessionUser> {
  await yieldTurn();

  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail !== DEMO_CREDENTIALS.email ||
    password !== DEMO_CREDENTIALS.password
  ) {
    throw new Error('Email or password is incorrect.');
  }

  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(DEMO_USER));
  return DEMO_USER;
}

/**
 * Clears the current demo session from sessionStorage.
 */
export async function destroySession(): Promise<void> {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  await yieldTurn();
}
