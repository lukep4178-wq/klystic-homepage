import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PLATFORMS, type PlatformEnv, type PlatformItem } from "@/data/platforms";
import { useHealthStore, type HealthStatus } from "@/store/useHealthStore";

type Props = {
  now: Date;
};

type FilterTab = "all" | PlatformEnv;

const QUOTES: string[] = [
  "Move through the day without hopping between rigid panels.",
  "A calm start makes the whole day easier to carry.",
  "Small steps, taken daily, move the whole team forward.",
  "Good work begins with knowing where to begin.",
  "Clarity beats speed — the rest follows.",
  "One tidy morning saves an afternoon of searching.",
  "Progress is quiet, consistent, and closer than it looks.",
  "Do the next right thing, then the one after that.",
  "Strong teams are built on simple, repeatable habits.",
  "Start where you are, use what you have, keep going.",
  "Less scrolling, more doing.",
  "The best systems disappear into the background.",
  "Momentum is easier to steer than to start.",
  "Everything important today was once something small.",
];

function quoteOfTheDay(now: Date) {
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / 86_400_000);
  return QUOTES[dayOfYear % QUOTES.length];
}

function greeting(hour: number): string {
  if (hour < 5) return "Burning the midnight oil";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Good night";
}

function stripProtocol(url: string) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") + (u.pathname && u.pathname !== "/" ? u.pathname : "");
  } catch {
    return url;
  }
}

function StatusBadge({ status, latencyMs }: { status: HealthStatus; latencyMs: number | null }) {
  const config: Record<HealthStatus, { dot: string; text: string; bg: string; label: string }> = {
    idle: {
      dot: "bg-ink-300",
      text: "text-ink-500",
      bg: "bg-ink-300/20",
      label: "Pending",
    },
    checking: {
      dot: "bg-klystic-blue animate-ping",
      text: "text-klystic-blue",
      bg: "bg-klystic-blue/10",
      label: "Checking",
    },
    online: {
      dot: "bg-klystic-green",
      text: "text-[#148a5b]",
      bg: "bg-[#22d98c]/15",
      label: latencyMs ? `Online · ${latencyMs}ms` : "Online",
    },
    degraded: {
      dot: "bg-amber-500",
      text: "text-amber-700",
      bg: "bg-amber-500/15",
      label: latencyMs ? `Slow · ${latencyMs}ms` : "Slow",
    },
    offline: {
      dot: "bg-rose-500",
      text: "text-rose-700",
      bg: "bg-rose-500/15",
      label: "Unreachable",
    },
  };

  const c = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${c.bg} ${c.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function PlatformCard({ item }: { item: PlatformItem }) {
  const health = useHealthStore((s) => s.results[item.id]);
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${item.title} in a new tab`}
      className={`group relative flex flex-col justify-between rounded-2xl glass-card ${item.theme.ring} p-5 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 ${item.theme.accent}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl ${item.theme.iconBg} ${item.theme.iconText} shadow-sm ring-1 ring-white/80 ${item.iconWrapClassName ?? ""}`}
          >
            {item.iconImg ? (
              <img
                src={item.iconImg}
                alt={item.iconImgAlt ?? item.title}
                className={item.iconImgClassName ?? "h-full w-full object-contain"}
                draggable={false}
              />
            ) : Icon ? (
              <Icon className="h-6 w-6" strokeWidth={2} />
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${item.theme.pill} ${item.theme.pillText}`}
            >
              {item.envLabel}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/90 text-ink-400 shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-klystic-indigo">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
            </span>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink-950">
            {item.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
            {item.description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/70 pt-3">
        <span className="truncate text-[11px] font-medium text-ink-400">
          {stripProtocol(item.href)}
        </span>
        <StatusBadge
          status={health?.status ?? "idle"}
          latencyMs={health?.latencyMs ?? null}
        />
      </div>
    </a>
  );
}

export default function PlatformBento({ now }: Props) {
  const [filter, setFilter] = useState<FilterTab>("all");

  const prodPlatforms = PLATFORMS.filter((p) => p.environment === "prod");
  const uatPlatforms = PLATFORMS.filter((p) => p.environment === "uat");

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-3xl glass-card p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-klystic-indigo">
              <Sparkles className="h-3.5 w-3.5 text-klystic-teal" />
              {greeting(now.getHours())}
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-950">
              Welcome to <span className="text-brand-gradient">Klystic</span>
            </h1>
            <p className="mt-1.5 text-sm text-ink-500">{quoteOfTheDay(now)}</p>
          </div>

          <div
            className="inline-flex shrink-0 rounded-xl border border-white/90 bg-white/70 p-1 shadow-sm"
            role="tablist"
            aria-label="Filter platforms"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "prod", label: "Production" },
                { id: "uat", label: "UAT & QA" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? "bg-ink-950 text-white shadow-sm"
                    : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filter === "all" || filter === "prod" ? (
        <section aria-labelledby="prod-heading">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2
              id="prod-heading"
              className="font-display text-sm font-bold uppercase tracking-[0.16em] text-ink-700"
            >
              Production Platforms
            </h2>
            <span className="text-xs font-medium text-ink-400">
              {prodPlatforms.length} workspaces
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {prodPlatforms.map((item) => (
              <PlatformCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {filter === "all" || filter === "uat" ? (
        <section aria-labelledby="uat-heading">
          <div className="mb-3 flex items-center justify-between px-1">
            <h2
              id="uat-heading"
              className="font-display text-sm font-bold uppercase tracking-[0.16em] text-ink-700"
            >
              UAT &amp; Testing
            </h2>
            <span className="text-xs font-medium text-ink-400">
              {uatPlatforms.length} environments
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {uatPlatforms.map((item) => (
              <PlatformCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
