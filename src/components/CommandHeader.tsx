import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { CalendarDays, Clock3, RefreshCw, Search } from "lucide-react";
import KlysticLogo from "./KlysticLogo";
import { useMeetingsStore, toDateKey } from "@/store/useMeetingsStore";
import { useHealthStore } from "@/store/useHealthStore";
import { PLATFORMS } from "@/data/platforms";

type Props = {
  now: Date;
  calendarOpen: boolean;
  onToggleCalendar: () => void;
  dateTriggerRef: RefObject<HTMLButtonElement | null>;
};

function formatShortDate(date: Date) {
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function formatTime(date: Date) {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function CommandHeader({
  now,
  calendarOpen,
  onToggleCalendar,
  dateTriggerRef,
}: Props) {
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const todayKey = toDateKey(now);
  const todayCount = useMeetingsStore((s) => s.meetings[todayKey]?.length ?? 0);

  const results = useHealthStore((s) => s.results);
  const isChecking = useHealthStore((s) => s.isChecking);
  const runAllChecks = useHealthStore((s) => s.runAllChecks);

  const totalCount = PLATFORMS.length;
  const onlineCount = PLATFORMS.filter(
    (p) => results[p.id]?.status === "online" || results[p.id]?.status === "degraded",
  ).length;
  const offlineCount = PLATFORMS.filter(
    (p) => results[p.id]?.status === "offline",
  ).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    const url = new URL("https://www.google.com/search");
    url.searchParams.set("q", trimmed);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/70 bg-white/65 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <KlysticLogo className="w-[140px] sm:w-[165px]" />
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-ink-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-klystic-green" />
            Intranet
          </span>
        </div>

        <form
          onSubmit={handleSearch}
          className="order-3 flex w-full items-center gap-2 lg:order-2 lg:max-w-md lg:flex-1"
          role="search"
          aria-label="Google search"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400"
              strokeWidth={2}
            />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Google..."
              aria-label="Search Google"
              className="h-10 w-full rounded-xl border border-white/90 bg-white/85 pl-10 pr-10 text-sm text-ink-950 shadow-sm outline-none placeholder:text-ink-400 focus:border-klystic-blue/40 focus:ring-4 focus:ring-klystic-blue/15"
            />
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-ink-300/60 bg-canvas px-1.5 py-0.5 text-[10px] font-semibold text-ink-400 sm:inline-block">
              /
            </kbd>
          </div>
          <button
            type="submit"
            className="h-10 shrink-0 rounded-xl bg-ink-950 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-ink-900"
          >
            Search
          </button>
        </form>

        <div className="order-2 flex items-center gap-2 lg:order-3">
          <button
            type="button"
            onClick={() => void runAllChecks()}
            title="Run platform reachability checks"
            className="inline-flex items-center gap-2 rounded-xl border border-white/90 bg-white/85 px-3 py-2 text-xs font-semibold text-ink-800 shadow-sm transition hover:bg-white"
          >
            {isChecking ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-klystic-blue" />
            ) : (
              <span
                className={`h-2 w-2 rounded-full ${
                  offlineCount > 0
                    ? "bg-amber-500"
                    : onlineCount === totalCount
                      ? "bg-klystic-green"
                      : "bg-ink-300"
                }`}
              />
            )}
            <span className="hidden sm:inline">
              {isChecking
                ? "Checking..."
                : onlineCount > 0 || offlineCount > 0
                  ? `${onlineCount}/${totalCount} Up`
                  : "Check Status"}
            </span>
          </button>

          <div className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-white/90 bg-white/85 px-3 py-2 text-xs font-semibold text-ink-800 shadow-sm tabular-nums">
            <Clock3 className="h-3.5 w-3.5 text-klystic-teal" />
            {formatTime(now)}
          </div>

          <button
            ref={dateTriggerRef}
            type="button"
            onClick={onToggleCalendar}
            aria-haspopup="dialog"
            aria-expanded={calendarOpen}
            className="inline-flex items-center gap-2 rounded-xl border border-white/90 bg-white/85 px-3 py-2 text-xs font-semibold text-ink-800 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-klystic-indigo/25"
          >
            <CalendarDays className="h-3.5 w-3.5 text-klystic-indigo" />
            <span>{formatShortDate(now)}</span>
            {todayCount > 0 ? (
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-gradient px-1 text-[10px] font-bold text-white">
                {todayCount}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </header>
  );
}
