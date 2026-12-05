import { Activity, CalendarDays, Info, RefreshCw } from "lucide-react";
import { PLATFORMS } from "@/data/platforms";
import { useHealthStore } from "@/store/useHealthStore";
import { useMeetingsStore, toDateKey, type Meeting } from "@/store/useMeetingsStore";

const EMPTY_MEETINGS: Meeting[] = [];

type Props = {
  now: Date;
  onOpenCalendar: () => void;
};

function formatLastChecked(ts: number | null): string {
  if (!ts) return "Not run yet";
  return new Date(ts).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function StatusSidebar({ now, onOpenCalendar }: Props) {
  const results = useHealthStore((s) => s.results);
  const isChecking = useHealthStore((s) => s.isChecking);
  const lastCheckedAt = useHealthStore((s) => s.lastCheckedAt);
  const runAllChecks = useHealthStore((s) => s.runAllChecks);
  const checkOne = useHealthStore((s) => s.checkOne);

  const todayKey = toDateKey(now);
  const todayMeetings =
    useMeetingsStore((s) => s.meetings[todayKey]) ?? EMPTY_MEETINGS;

  return (
    <aside className="flex flex-col gap-6">
      <section
        aria-label="Platform health monitor"
        className="rounded-3xl glass-card p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-klystic-blue/10 text-klystic-blue">
              <Activity className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-ink-950">
                Platform Health
              </h2>
              <p className="text-[11px] text-ink-400">
                Last check: {formatLastChecked(lastCheckedAt)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void runAllChecks()}
            disabled={isChecking}
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink-950 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-ink-900 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isChecking ? "animate-spin" : ""}`} />
            {isChecking ? "Checking" : "Run"}
          </button>
        </div>

        <ul className="mt-4 divide-y divide-white/70">
          {PLATFORMS.map((platform) => {
            const h = results[platform.id];
            const status = h?.status ?? "idle";

            const dotClass =
              status === "online"
                ? "bg-klystic-green"
                : status === "degraded"
                  ? "bg-amber-500"
                  : status === "offline"
                    ? "bg-rose-500"
                    : status === "checking"
                      ? "bg-klystic-blue animate-pulse"
                      : "bg-ink-300";

            return (
              <li
                key={platform.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-1"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-semibold text-ink-900">
                        {platform.title}
                      </span>
                      <span className="rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink-500">
                        {platform.envLabel}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-ink-400">
                      {h?.detail ?? "Not checked yet"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void checkOne(platform.id)}
                  title={`Re-check ${platform.title}`}
                  className="shrink-0 rounded-lg border border-white/80 bg-white/70 p-1.5 text-ink-400 transition hover:bg-white hover:text-ink-800"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${status === "checking" ? "animate-spin text-klystic-blue" : ""}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-white/80 bg-white/60 p-3 text-[11px] leading-relaxed text-ink-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-klystic-indigo" />
          <span>
            Browser checks verify reachability &amp; response latency. Connect a
            server-side health endpoint for deep HTTP status &amp; auth checks.
          </span>
        </div>
      </section>

      <section
        aria-label="Today's schedule"
        className="rounded-3xl glass-card p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-klystic-indigo/10 text-klystic-indigo">
              <CalendarDays className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-sm font-bold text-ink-950">
                Today&apos;s Schedule
              </h2>
              <p className="text-[11px] text-ink-400">
                {todayMeetings.length}{" "}
                {todayMeetings.length === 1 ? "meeting" : "meetings"} today
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCalendar}
            className="rounded-xl border border-white/90 bg-white/85 px-3 py-1.5 text-xs font-semibold text-klystic-indigo shadow-sm transition hover:bg-white"
          >
            Calendar
          </button>
        </div>

        {todayMeetings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-ink-300/60 bg-white/45 p-4 text-center">
            <p className="text-xs font-medium text-ink-500">
              No meetings scheduled for today.
            </p>
            <button
              type="button"
              onClick={onOpenCalendar}
              className="mt-2 text-xs font-semibold text-klystic-blue hover:underline"
            >
              + Add a meeting
            </button>
          </div>
        ) : (
          <ul className="mt-4 flex flex-col gap-2.5">
            {todayMeetings.map((m) => (
              <li
                key={m.id}
                className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/75 p-3 shadow-sm"
              >
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: m.color }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-bold text-ink-900">
                      {m.title}
                    </span>
                    <span className="shrink-0 text-[11px] font-semibold tabular-nums text-ink-500">
                      {m.startTime}
                      {m.endTime ? `–${m.endTime}` : ""}
                    </span>
                  </div>
                  {m.notes ? (
                    <p className="mt-0.5 truncate text-[11px] text-ink-400">
                      {m.notes}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
