interface RateLimitEntry {
  timestamps: number[];
  expiresAt: number;
}

declare global {
  var __mwRateLimitStore: Map<string, RateLimitEntry> | undefined;
}

const store: Map<string, RateLimitEntry> =
  globalThis.__mwRateLimitStore ?? new Map<string, RateLimitEntry>();

if (!globalThis.__mwRateLimitStore) {
  globalThis.__mwRateLimitStore = store;
}

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

export function checkRateLimit(
  key: string,
  options: RateLimitOptions
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - options.windowMs;

  if (store.size > 500) {
    for (const [entryKey, entry] of store.entries()) {
      if (entry.expiresAt <= now) {
        store.delete(entryKey);
      }
    }
  }

  const existing = store.get(key);
  const activeTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > windowStart)
    : [];

  if (activeTimestamps.length >= options.maxRequests) {
    const oldest = activeTimestamps[0] ?? now;
    const retryAfterMs = Math.max(1000, oldest + options.windowMs - now);
    store.set(key, {
      timestamps: activeTimestamps,
      expiresAt: oldest + options.windowMs,
    });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  activeTimestamps.push(now);
  store.set(key, {
    timestamps: activeTimestamps,
    expiresAt: now + options.windowMs,
  });

  return {
    allowed: true,
    remaining: Math.max(0, options.maxRequests - activeTimestamps.length),
    retryAfterSeconds: 0,
  };
}

export function getPublicRateLimitConfig(): RateLimitOptions {
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS);
  const maxRequests = Number(process.env.RATE_LIMIT_MAX_REQUESTS);
  return {
    windowMs:
      Number.isFinite(windowMs) && windowMs >= 1000 ? windowMs : 15 * 60 * 1000,
    maxRequests:
      Number.isFinite(maxRequests) && maxRequests >= 1 ? maxRequests : 5,
  };
}

export function getAdminLoginRateLimitConfig(): RateLimitOptions {
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS);
  const maxRequests = Number(process.env.ADMIN_LOGIN_RATE_LIMIT_MAX);
  return {
    windowMs:
      Number.isFinite(windowMs) && windowMs >= 1000 ? windowMs : 15 * 60 * 1000,
    maxRequests:
      Number.isFinite(maxRequests) && maxRequests >= 1 ? maxRequests : 10,
  };
}
