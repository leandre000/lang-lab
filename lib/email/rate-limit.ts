import { createAdminSupabase } from "@/lib/supabase/admin";

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, RateLimitRecord>();

export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Supabase-backed rate limiter with in-memory fallback when Supabase is not configured.
 */
export async function checkRateLimit(
  key: string,
  limit = 6,
  windowMs = 15 * 60 * 1000
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const admin = createAdminSupabase();

  if (admin) {
    try {
      const now = new Date();
      const { data: existing } = await admin
        .from("rate_limits")
        .select("count, reset_at")
        .eq("key", key)
        .maybeSingle();

      if (!existing || new Date(existing.reset_at) <= now) {
        await admin.from("rate_limits").upsert({
          key,
          count: 1,
          reset_at: new Date(now.getTime() + windowMs).toISOString(),
        });
        return { allowed: true, retryAfterSeconds: 0 };
      }

      if (existing.count >= limit) {
        const retryAfterSeconds = Math.max(
          1,
          Math.ceil((new Date(existing.reset_at).getTime() - now.getTime()) / 1000)
        );
        return { allowed: false, retryAfterSeconds };
      }

      await admin
        .from("rate_limits")
        .update({ count: existing.count + 1 })
        .eq("key", key);
      return { allowed: true, retryAfterSeconds: 0 };
    } catch {
      // Fall through to in-memory fallback
    }
  }

  const nowMs = Date.now();
  const existingMem = memoryStore.get(key);
  if (!existingMem || existingMem.resetAt <= nowMs) {
    memoryStore.set(key, { count: 1, resetAt: nowMs + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (existingMem.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existingMem.resetAt - nowMs) / 1000)),
    };
  }
  existingMem.count += 1;
  memoryStore.set(key, existingMem);
  return { allowed: true, retryAfterSeconds: 0 };
}
