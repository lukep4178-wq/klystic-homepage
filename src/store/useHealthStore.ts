import { create } from "zustand";
import { PLATFORMS, type PlatformItem } from "@/data/platforms";

export type HealthStatus = "idle" | "checking" | "online" | "degraded" | "offline";

export type PlatformHealth = {
  id: string;
  status: HealthStatus;
  latencyMs: number | null;
  checkedAt: number | null;
  detail: string;
};

type HealthState = {
  results: Record<string, PlatformHealth>;
  isChecking: boolean;
  lastCheckedAt: number | null;
  runAllChecks: () => Promise<void>;
  checkOne: (id: string) => Promise<void>;
};

const TIMEOUT_MS = 6500;
const DEGRADED_MS = 2500;

function initialResults(): Record<string, PlatformHealth> {
  const map: Record<string, PlatformHealth> = {};
  for (const p of PLATFORMS) {
    map[p.id] = {
      id: p.id,
      status: "idle",
      latencyMs: null,
      checkedAt: null,
      detail: "Not checked yet",
    };
  }
  return map;
}

/**
 * Probes a platform URL from the browser using no-cors fetch to verify
 * DNS resolution, TLS handshake, and server reachability without CORS console noise.
 */
async function probePlatform(platform: PlatformItem): Promise<PlatformHealth> {
  const target = platform.checkUrl ?? platform.href;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  const start = performance.now();

  try {
    await fetch(target, {
      method: "GET",
      mode: "no-cors",
      cache: "no-store",
      signal: controller.signal,
    });
    const latencyMs = Math.max(1, Math.round(performance.now() - start));
    const status: HealthStatus = latencyMs > DEGRADED_MS ? "degraded" : "online";
    return {
      id: platform.id,
      status,
      latencyMs,
      checkedAt: Date.now(),
      detail: status === "degraded" ? `Slow response (${latencyMs} ms)` : `Reachable (${latencyMs} ms)`,
    };
  } catch (err) {
    const isTimeout = err instanceof DOMException && err.name === "AbortError";
    return {
      id: platform.id,
      status: "offline",
      latencyMs: null,
      checkedAt: Date.now(),
      detail: isTimeout ? "Timed out" : "Unreachable",
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export const useHealthStore = create<HealthState>()((set, get) => ({
  results: initialResults(),
  isChecking: false,
  lastCheckedAt: null,

  checkOne: async (id: string) => {
    const platform = PLATFORMS.find((p) => p.id === id);
    if (!platform) return;

    set((state) => ({
      results: {
        ...state.results,
        [id]: {
          ...state.results[id],
          status: "checking",
          detail: "Checking...",
        },
      },
    }));

    const result = await probePlatform(platform);
    set((state) => ({
      results: {
        ...state.results,
        [id]: result,
      },
      lastCheckedAt: Date.now(),
    }));
  },

  runAllChecks: async () => {
    if (get().isChecking) return;

    set((state) => {
      const checkingMap: Record<string, PlatformHealth> = { ...state.results };
      for (const p of PLATFORMS) {
        checkingMap[p.id] = {
          ...checkingMap[p.id],
          status: "checking",
          detail: "Checking...",
        };
      }
      return { isChecking: true, results: checkingMap };
    });

    const optionalApi = import.meta.env.VITE_HEALTH_API_URL as string | undefined;
    if (optionalApi) {
      try {
        const res = await fetch(optionalApi, { cache: "no-store" });
        if (res.ok) {
          const payload = (await res.json()) as Record<
            string,
            { status: HealthStatus; latencyMs?: number; detail?: string }
          >;
          const now = Date.now();
          set((state) => {
            const next = { ...state.results };
            for (const p of PLATFORMS) {
              const entry = payload[p.id];
              if (entry) {
                next[p.id] = {
                  id: p.id,
                  status: entry.status,
                  latencyMs: entry.latencyMs ?? null,
                  checkedAt: now,
                  detail: entry.detail ?? entry.status,
                };
              }
            }
            return { results: next, isChecking: false, lastCheckedAt: now };
          });
          return;
        }
      } catch {
        // Fall back to client-side reachability probes if optional API is unavailable
      }
    }

    const checks = await Promise.all(PLATFORMS.map((p) => probePlatform(p)));
    const now = Date.now();
    set((state) => {
      const next = { ...state.results };
      for (const item of checks) {
        next[item.id] = item;
      }
      return { results: next, isChecking: false, lastCheckedAt: now };
    });
  },
}));
