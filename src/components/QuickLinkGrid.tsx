import { Search, Mail, ClipboardList } from "lucide-react";
import QuickLinkCard, { type QuickLinkData } from "./QuickLinkCard";

const LINKS: QuickLinkData[] = [
  {
    id: "google",
    title: "Google",
    description:
      "Search Google right from the homepage and open results in a new tab.",
    href: "https://www.google.com/search",
    hostLabel: "google.com/search",
    icon: Search,
    badge: "Search",
    search: {
      action: "https://www.google.com/search",
      param: "q",
      placeholder: "Search Google...",
      buttonLabel: "Search",
    },
    theme: {
      accent: "focus-visible:ring-[#EA4335]/40",
      ring: "card-ring-google",
      iconBg:
        "bg-gradient-to-br from-[#4285F4] via-[#EA4335] to-[#FBBC05]",
      iconText: "text-white",
      pill: "bg-[#EA4335]/10",
      pillText: "text-[#c5221f]",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-[#4285F4] group-hover:via-[#EA4335] group-hover:to-[#FBBC05]",
      arrowHoverText: "group-hover:text-white",
    },
  },
  {
    id: "webmail",
    title: "Webmail",
    description:
      "Check your inbox, manage conversations, and stay on top of messages.",
    href: "https://sv51.byethost51.org:2096/cpsess2166909244/webmail/jupiter/index.html?mailclient=none",
    icon: Mail,
    theme: {
      accent: "focus-visible:ring-klystic-blue/40",
      ring: "card-ring-webmail",
      iconBg:
        "bg-gradient-to-br from-klystic-blue via-klystic-indigo to-[#7b9dff]",
      iconText: "text-white",
      pill: "bg-klystic-blue/10",
      pillText: "text-klystic-blue",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-klystic-blue group-hover:via-klystic-indigo group-hover:to-[#7b9dff]",
      arrowHoverText: "group-hover:text-white",
    },
  },
  {
    id: "keplerio",
    title: "Keplerio",
    description:
      "Head over to keplerio.com for analytics, dashboards, and project intelligence.",
    href: "https://keplerio.com",
    iconImg: `${import.meta.env.BASE_URL}Keplerio-icon.png`,
    iconImgAlt: "Keplerio",
    iconWrapClassName: "h-16 w-16 rounded-[1.35rem] bg-transparent p-0 ring-0 shadow-none",
    iconImgClassName: "h-full w-full object-contain",
    theme: {
      accent: "focus-visible:ring-klystic-purple/40",
      ring: "card-ring-keplerio",
      iconBg: "bg-transparent",
      iconText: "text-klystic-purple",
      pill: "bg-klystic-purple/10",
      pillText: "text-klystic-purple",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-klystic-indigo group-hover:via-klystic-purple group-hover:to-klystic-pink",
      arrowHoverText: "group-hover:text-white",
    },
  },
  {
    id: "tarklen",
    title: "Tarklen",
    description:
      "Project & operations, planning & coordination — all in one on tarklen.com.",
    href: "https://tarklen.com/",
    iconImg: `${import.meta.env.BASE_URL}Tarklen-logo.png`,
    iconImgAlt: "Tarklen",
    theme: {
      accent: "focus-visible:ring-klystic-orange/40",
      ring: "card-ring-knoten",
      iconBg: "bg-white",
      iconText: "text-klystic-orange",
      pill: "bg-klystic-orange/10",
      pillText: "text-klystic-orange",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-klystic-orange group-hover:via-klystic-pink group-hover:to-klystic-purple",
      arrowHoverText: "group-hover:text-white",
    },
  },
];

const UAT_LINKS: QuickLinkData[] = [
  {
    id: "keplerio-uat",
    title: "Keplerio UAT",
    description:
      "User Acceptance Testing for Keplerio — validate analytics, dashboards, and intelligence features before production rollout.",
    href: "https://uat-keplerio.au/",
    iconImg: `${import.meta.env.BASE_URL}Keplerio-icon.png`,
    iconImgAlt: "Keplerio",
    iconWrapClassName: "h-16 w-16 rounded-[1.35rem] bg-transparent p-0 ring-0 shadow-none",
    iconImgClassName: "h-full w-full object-contain",
    badge: "UAT",
    theme: {
      accent: "focus-visible:ring-klystic-purple/40",
      ring: "card-ring-keplerio",
      iconBg: "bg-transparent",
      iconText: "text-klystic-purple",
      pill: "bg-klystic-purple/10",
      pillText: "text-klystic-purple",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-klystic-indigo group-hover:via-klystic-purple group-hover:to-klystic-pink",
      arrowHoverText: "group-hover:text-white",
    },
  },
  {
    id: "tarklen-uat",
    title: "Tarklen UAT",
    description:
      "User Acceptance Testing for Tarklen — verify project & operations planning, coordination, and workflow updates pre-release.",
    href: "https://knotenplanner.com/",
    iconImg: `${import.meta.env.BASE_URL}Tarklen-logo.png`,
    iconImgAlt: "Tarklen",
    badge: "UAT",
    theme: {
      accent: "focus-visible:ring-klystic-orange/40",
      ring: "card-ring-knoten",
      iconBg: "bg-white",
      iconText: "text-klystic-orange",
      pill: "bg-klystic-orange/10",
      pillText: "text-klystic-orange",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-klystic-orange group-hover:via-klystic-pink group-hover:to-klystic-purple",
      arrowHoverText: "group-hover:text-white",
    },
  },
  {
    id: "testcases",
    title: "Test Cases",
    description:
      "Regression & UAT test suites, runbooks, coverage reports, and script execution portal.",
    href: "https://uatscripts-klystic.au/login",
    icon: ClipboardList,
    theme: {
      accent: "focus-visible:ring-klystic-teal/40",
      ring: "card-ring-knoten",
      iconBg:
        "bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500",
      iconText: "text-white",
      pill: "bg-cyan-500/10",
      pillText: "text-cyan-700",
      arrowHoverBg:
        "group-hover:bg-gradient-to-br group-hover:from-cyan-400 group-hover:via-sky-500 group-hover:to-indigo-500",
      arrowHoverText: "group-hover:text-white",
    },
  },
];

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

function quoteOfTheDay() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (now.getTime() - startOfYear.getTime()) / 86_400_000,
  );
  return QUOTES[dayOfYear % QUOTES.length];
}

export default function QuickLinkGrid() {
  const googleLink = LINKS.find((link) => link.id === "google");
  const webmailLink = LINKS.find((link) => link.id === "webmail");
  const keplerioLink = LINKS.find((link) => link.id === "keplerio");
  const tarklenLink = LINKS.find((link) => link.id === "tarklen");

  const keplerioUatLink = UAT_LINKS.find((link) => link.id === "keplerio-uat");
  const tarklenUatLink = UAT_LINKS.find((link) => link.id === "tarklen-uat");
  const testCasesLink = UAT_LINKS.find((link) => link.id === "testcases");

  if (
    !googleLink ||
    !webmailLink ||
    !keplerioLink ||
    !tarklenLink ||
    !keplerioUatLink ||
    !tarklenUatLink ||
    !testCasesLink
  ) {
    return null;
  }

  return (
    <div className="relative z-10 w-full">
      <section className="w-full pb-14 md:pb-16">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 2xl:px-24">
          <div className="max-w-4xl text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-klystic-indigo shadow-glow-soft">
              Everyday Flow
            </div>
            <h2 className="mt-4 font-display text-[1.85rem] sm:text-[2.2rem] font-bold tracking-tight text-ink-950">
              {quoteOfTheDay()}
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap items-stretch gap-5 md:mt-10 md:gap-6">
            <div className="w-full lg:w-[calc(62%-12px)]">
              <QuickLinkCard data={googleLink} index={0} />
            </div>

            <div className="w-full md:w-[calc(50%-12px)] lg:w-[calc(38%-12px)] lg:translate-y-10">
              <QuickLinkCard data={webmailLink} index={1} />
            </div>

            <div className="w-full md:w-[calc(46%-12px)] lg:w-[calc(42%-12px)]">
              <QuickLinkCard data={keplerioLink} index={2} />
            </div>

            <div className="w-full md:w-[calc(54%-12px)] lg:w-[calc(52%-12px)] lg:mt-4 lg:ml-auto">
              <QuickLinkCard data={tarklenLink} index={3} />
            </div>
          </div>

          <div className="mt-8 rounded-[2rem] border border-white/80 bg-white/45 px-5 py-4 text-sm text-ink-500 shadow-glow-soft backdrop-blur md:mt-10 md:flex md:items-center md:justify-between md:gap-8">
            <p className="max-w-2xl leading-relaxed">
              The homepage now flows in a looser sequence: search first, communication second, and product environments after that.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-0">
              {LINKS.map((link, i) => (
                <span
                  key={link.id}
                  className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink-600 ring-1 ring-white/80"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background:
                        i === 0
                          ? "#EA4335"
                          : i === 1
                          ? "#0f8af5"
                          : i === 2
                          ? "#16a9f5"
                          : "#22d98c",
                    }}
                  />
                  {link.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full pb-20 md:pb-24">
        <div className="w-full px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 2xl:px-24">
          <div className="rounded-[2rem] border border-white/80 bg-white/55 p-5 shadow-glow-soft backdrop-blur sm:p-6 md:p-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9adbc1]/60 bg-[#eefaf4] px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#19845b] ring-1 ring-white/60">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22d98c]" />
                Testing Flow
              </div>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink-950">
                UAT &amp; Test Cases
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-500">
                Keep staging links, validation spaces, and test execution close together so release checks feel like one path instead of separate boxes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-stretch gap-5 md:gap-6">
              <div className="w-full md:w-[calc(48%-12px)]">
                <QuickLinkCard data={keplerioUatLink} index={LINKS.length} />
              </div>

              <div className="w-full md:w-[calc(52%-12px)] md:translate-y-8">
                <QuickLinkCard data={testCasesLink} index={LINKS.length + 2} />
              </div>

              <div className="w-full md:w-[calc(56%-12px)] lg:w-[calc(44%-12px)] md:-mt-2">
                <QuickLinkCard data={tarklenUatLink} index={LINKS.length + 1} />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-500">
              {UAT_LINKS.map((link, i) => (
                <span
                  key={link.id}
                  className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 ring-1 ring-white/80"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      background:
                        i === 0
                          ? "#16a9f5"
                          : i === 1
                          ? "#22d98c"
                          : "#0f8af5",
                    }}
                  />
                  {link.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
