import { ArrowUpRight, type LucideIcon } from "lucide-react";
import type { FormEvent } from "react";

export type QuickLinkData = {
  id: string;
  title: string;
  description: string;
  href: string;
  hostLabel?: string;
  icon?: LucideIcon;
  iconImg?: string;
  iconImgAlt?: string;
  iconWrapClassName?: string;
  iconImgClassName?: string;
  badge?: string;
  search?: {
    action: string;
    param: string;
    placeholder: string;
    buttonLabel?: string;
  };
  theme: {
    accent: string;
    ring: string;
    iconBg: string;
    iconText: string;
    pill: string;
    pillText: string;
    arrowHoverBg: string;
    arrowHoverText: string;
  };
};

type Props = {
  data: QuickLinkData;
  index: number;
};

export default function QuickLinkCard({ data, index }: Props) {
  const Icon = data.icon;
  const baseDelay = 560;
  const stepDelay = 110;
  const delay = baseDelay + index * stepDelay;

  const isDisabled = data.href === "#";
  const isSearchCard = Boolean(data.search);
  const cardClassName = `group relative block w-full rounded-3xl glass-card ${data.theme.ring} p-6 sm:p-7 overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 ${data.theme.accent} animate-fade-up opacity-0 ${isDisabled ? "pointer-events-none" : ""}`;
  const sharedProps = {
    className: cardClassName,
    style: {
      animationDelay: `${delay}ms`,
      animationFillMode: "forwards" as const,
    },
  };
  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!data.search) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("query") ?? "").trim();

    if (!query) {
      return;
    }

    const url = new URL(data.search.action);
    url.searchParams.set(data.search.param, query);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const content = (
    <>
      <div
        className={`pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full ${data.theme.iconBg} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-70`}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl ${data.theme.iconBg} ${data.theme.iconText} shadow-lg ring-1 ring-white/80 ${data.iconWrapClassName ?? ""}`}
          aria-hidden="true"
        >
          {data.iconImg ? (
            <img
              src={data.iconImg}
              alt={data.iconImgAlt ?? data.title}
              className={data.iconImgClassName ?? "h-[92%] w-[92%] object-contain"}
              draggable={false}
            />
          ) : Icon ? (
            <Icon className="h-7 w-7" strokeWidth={2} />
          ) : null}
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white border border-white shadow-md text-ink-400 transition-all duration-400 ${isSearchCard ? "" : "group-hover:rotate-45"} group-hover:shadow-lg ${data.theme.arrowHoverBg} ${data.theme.arrowHoverText}`}
          aria-hidden="true"
        >
          <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.5} />
        </div>
      </div>

      <div className="relative mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink-950">
            {data.title}
          </h3>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${data.theme.pill} ${data.theme.pillText} ring-1 ring-white/60`}
          >
            {data.badge ?? "Open"}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {data.description}
        </p>
      </div>

      {isSearchCard ? (
        <form
          className="relative mt-5 flex flex-col gap-3 sm:flex-row"
          onSubmit={handleSearchSubmit}
        >
          <label htmlFor={`${data.id}-query`} className="sr-only">
            Search {data.title}
          </label>
          <input
            id={`${data.id}-query`}
            name="query"
            type="search"
            placeholder={data.search?.placeholder}
            className={`h-12 w-full rounded-2xl border border-white/80 bg-white/90 px-4 text-sm text-ink-950 shadow-sm outline-none placeholder:text-ink-400 focus:border-transparent focus:ring-4 ${data.theme.accent}`}
          />
          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-2xl bg-ink-950 px-5 text-sm font-semibold text-white shadow-md transition-transform duration-300 hover:-translate-y-px"
          >
            {data.search?.buttonLabel ?? "Search"}
          </button>
        </form>
      ) : null}

      <div className="relative mt-6 flex items-center justify-between text-xs font-semibold text-ink-400">
        <span className="truncate max-w-[70%]">
          {data.hostLabel ?? (data.href === "#" ? "URL to be provided" : stripProtocol(data.href))}
        </span>
        <span
          className={`inline-flex items-center gap-1 ${data.theme.iconText} transition-transform duration-400 group-hover:translate-x-1`}
        >
          {isSearchCard ? "Search" : "Visit"}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      </div>
    </>
  );

  if (isSearchCard) {
    return (
      <div {...sharedProps} aria-label={`${data.title} search card`}>
        {content}
      </div>
    );
  }

  return (
    <a
      {...sharedProps}
      href={data.href}
      target={isDisabled ? undefined : "_blank"}
      rel={isDisabled ? undefined : "noopener noreferrer"}
      aria-disabled={isDisabled || undefined}
      onClick={isDisabled ? (e) => e.preventDefault() : undefined}
      aria-label={`Open ${data.title} in a new tab`}
    >
      {content}
    </a>
  );
}

function stripProtocol(url: string) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") + (u.pathname && u.pathname !== "/" ? u.pathname : "");
  } catch {
    return url;
  }
}
