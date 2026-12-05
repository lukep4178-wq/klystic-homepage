import { Mail, ClipboardList, type LucideIcon } from "lucide-react";

export type PlatformEnv = "prod" | "uat";

export type PlatformItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  checkUrl?: string;
  environment: PlatformEnv;
  envLabel: string;
  icon?: LucideIcon;
  iconImg?: string;
  iconImgAlt?: string;
  iconWrapClassName?: string;
  iconImgClassName?: string;
  theme: {
    accent: string;
    ring: string;
    iconBg: string;
    iconText: string;
    pill: string;
    pillText: string;
    dotColor: string;
  };
};

export const PLATFORMS: PlatformItem[] = [
  {
    id: "webmail",
    title: "Webmail",
    description:
      "Check your inbox, manage conversations, and stay on top of messages.",
    href: "https://mail.klystic.com/",
    environment: "prod",
    envLabel: "PROD",
    icon: Mail,
    theme: {
      accent: "focus-visible:ring-klystic-blue/40",
      ring: "card-ring-webmail",
      iconBg:
        "bg-gradient-to-br from-klystic-blue via-klystic-indigo to-[#7b9dff]",
      iconText: "text-white",
      pill: "bg-klystic-blue/10",
      pillText: "text-klystic-blue",
      dotColor: "#0f8af5",
    },
  },
  {
    id: "keplerio",
    title: "Keplerio",
    description:
      "Analytics, dashboards, and project intelligence on keplerio.com.",
    href: "https://keplerio.com",
    environment: "prod",
    envLabel: "PROD",
    iconImg: `${import.meta.env.BASE_URL}Keplerio-icon.png`,
    iconImgAlt: "Keplerio",
    iconWrapClassName: "bg-white/90 p-1.5",
    iconImgClassName: "h-full w-full object-contain",
    theme: {
      accent: "focus-visible:ring-klystic-purple/40",
      ring: "card-ring-keplerio",
      iconBg: "bg-white",
      iconText: "text-klystic-purple",
      pill: "bg-klystic-purple/10",
      pillText: "text-klystic-purple",
      dotColor: "#16a9f5",
    },
  },
  {
    id: "tarklen",
    title: "Tarklen",
    description:
      "Project & operations, planning & coordination on tarklen.com.",
    href: "https://tarklen.com/",
    environment: "prod",
    envLabel: "PROD",
    iconImg: `${import.meta.env.BASE_URL}Tarklen-logo.png`,
    iconImgAlt: "Tarklen",
    iconWrapClassName: "bg-white/90 p-1.5",
    iconImgClassName: "h-full w-full object-contain",
    theme: {
      accent: "focus-visible:ring-klystic-orange/40",
      ring: "card-ring-knoten",
      iconBg: "bg-white",
      iconText: "text-klystic-orange",
      pill: "bg-klystic-orange/10",
      pillText: "text-klystic-orange",
      dotColor: "#22d98c",
    },
  },
  {
    id: "keplerio-uat",
    title: "Keplerio UAT",
    description:
      "Staging validation for Keplerio analytics, dashboards, and features.",
    href: "https://uat-keplerio.au/",
    environment: "uat",
    envLabel: "UAT",
    iconImg: `${import.meta.env.BASE_URL}Keplerio-icon.png`,
    iconImgAlt: "Keplerio UAT",
    iconWrapClassName: "bg-white/90 p-1.5",
    iconImgClassName: "h-full w-full object-contain",
    theme: {
      accent: "focus-visible:ring-klystic-purple/40",
      ring: "card-ring-keplerio",
      iconBg: "bg-white",
      iconText: "text-klystic-purple",
      pill: "bg-klystic-purple/10",
      pillText: "text-klystic-purple",
      dotColor: "#16a9f5",
    },
  },
  {
    id: "tarklen-uat",
    title: "Tarklen UAT",
    description:
      "Pre-release staging for Tarklen planning, coordination, and workflows.",
    href: "https://knotenplanner.com/",
    environment: "uat",
    envLabel: "UAT",
    iconImg: `${import.meta.env.BASE_URL}Tarklen-logo.png`,
    iconImgAlt: "Tarklen UAT",
    iconWrapClassName: "bg-white/90 p-1.5",
    iconImgClassName: "h-full w-full object-contain",
    theme: {
      accent: "focus-visible:ring-klystic-orange/40",
      ring: "card-ring-knoten",
      iconBg: "bg-white",
      iconText: "text-klystic-orange",
      pill: "bg-klystic-orange/10",
      pillText: "text-klystic-orange",
      dotColor: "#22d98c",
    },
  },
  {
    id: "testcases",
    title: "Test Cases",
    description:
      "Regression & UAT test suites, runbooks, coverage reports, and scripts.",
    href: "https://uatscripts-klystic.au/login",
    environment: "uat",
    envLabel: "QA",
    icon: ClipboardList,
    theme: {
      accent: "focus-visible:ring-klystic-teal/40",
      ring: "card-ring-knoten",
      iconBg:
        "bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500",
      iconText: "text-white",
      pill: "bg-cyan-500/10",
      pillText: "text-cyan-700",
      dotColor: "#0ea5e9",
    },
  },
];
