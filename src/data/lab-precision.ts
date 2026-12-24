export type Domain = "Fintech" | "ERP & QA" | "Systems" | "Operations";

export const domainSlug = (domain: Domain): string => {
  const map: Record<Domain, string> = {
    Fintech: "fintech",
    "ERP & QA": "erp",
    Systems: "systems",
    Operations: "ops",
  };
  return map[domain];
};

/** Locale-facing domain badge label (canonical Domain stays English for CSS hooks). */
export const domainLabel = (domain: Domain, locale: "en" | "fr" = "en"): string => {
  if (locale === "en") return domain;
  const fr: Record<Domain, string> = {
    Fintech: "Fintech",
    "ERP & QA": "ERP & QA",
    Systems: "Systèmes",
    Operations: "Opérations",
  };
  return fr[domain];
};

export interface Surface {
  name: string;
  nameFr?: string;
  blurb: string;
  blurbFr?: string;
  url?: string;
  urlLabel?: string;
  urlLabelFr?: string;
  video?: string;
  poster?: string;
  stack: string[];
}

export interface Engagement {
  name: string;
  slug: string;
  domain: Domain;
  detail: string;
  /** Compact outcome line from case frontmatter (shown in dossier). */
  outcome?: string;
  /** Local logo path under /logos/ when available from the board asset set. */
  logo?: string;
  builds: number;
  period: string;
  /** Homepage conversion anchors (Everest, ERGOBIT toolkit, BocalBun). */
  featured: boolean;
  /** @deprecated /work case-study routes — dossiers use surface URLs instead. */
  href?: string;
  /** Everest surface id under /media/case-studies/everest-finance/ */
  media?: string;
  caption?: string;
  surfaces: Surface[];
}

/** Board-era logos reused on the Engagement Console (slug → public path). */
export const ENGAGEMENT_LOGOS: Record<string, string> = {
  "everest-finance": "/logos/everest-finance.png",
  "odoo-testing-toolkit": "/logos/ergobit.png",
  "bankingbook-analytics": "/logos/bbafintech.png",
  "ndouckmane-transit": "/logos/ndouckmane.svg",
  eduplan: "/logos/eduplan.svg",
  "les-hirondelles": "/logos/les-hirondelles.svg",
  gerpain: "/logos/gerpain.svg",
  "mansour-holding": "/logos/mansour.png",
  mamebimo: "/logos/mamebimo.png",
  asaaman: "/logos/asaaman.svg",
  "dakar-sport-shop": "/logos/dakar-sport.jpg",
};

/** Journey branch → logo (employers still on Background timeline). */
export const JOURNEY_LOGOS: Record<string, string> = {
  "everest-finance": "/logos/everest-finance.png",
  ergobit: "/logos/ergobit.png",
  bankingbook: "/logos/bbafintech.png",
  "purolator-lab": "/logos/purolator.png",
  "orange-dlab": "/logos/orange-dc.jpg",
  "itech-afrique": "/logos/itech-solutions.png",
};

/** Two-letter monogram when no logo asset exists. */
export function engagementMonogram(name: string): string {
  const parts = name
    .replace(/[—–].*$/, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

/** Placeholder URLs end with `*` until the real public link is known. */
export function isPendingUrl(url?: string): boolean {
  return Boolean(url?.includes("*"));
}

/** Strip trailing asterisk used as a “URL TBD” marker. */
export function pendingUrlLabel(url?: string, label?: string): string {
  const raw = label || url?.replace(/^https?:\/\//, "") || "";
  return raw;
}

/** Fixed rail order for featured anchors — founders/CTOs see proof depth first. */
export const ANCHOR_SLUGS = [
  "everest-finance",
  "odoo-testing-toolkit",
  "bocalbun-retrospective",
] as const;

export interface CapabilityGroup {
  capability: string;
  slug: string;
  engagements: Engagement[];
}

export function capabilitySlug(capability: string): string {
  return capability.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export interface JourneyEntry {
  period: string;
  periodFr?: string;
  branch: string;
  role: string;
  roleFr?: string;
  org: string;
  orgFr?: string;
  note: string;
  noteFr?: string;
}

/** Career git-graph stint (horizontal branch timeline). */
export interface CareerStint {
  key: string;
  lane: number;
  label: string;
  labelFr: string;
  name: string;
  nameFr?: string;
  role: string;
  roleFr?: string;
  period: string;
  periodFr?: string;
  proof: string;
  proofFr?: string;
  current?: boolean;
  /** When true, the Journey graph detail panel shows no outbound CTA. */
  noOutboundLink?: boolean;
  /** Engagement Console slug (`#engagement-<slug>` on the home Work surface). */
  caseSlug?: string;
  /**
   * Internship / COOP report URL (Google Drive or PDF).
   * CTA label: “Open case study”. Leave unset (and noOutboundLink) when none exists.
   */
  reportHref?: string;
}

/** True when the stint is internship / COOP (“Open case study” CTA). */
export function isCoopOrInternshipStint(stint: Pick<CareerStint, "label">): boolean {
  const key = stint.label.toLowerCase();
  return (
    key === "internship" ||
    key === "coop" ||
    key.startsWith("coop ") ||
    key.startsWith("coop ·") ||
    key.startsWith("coop·")
  );
}

export interface Credential {
  item: string;
  itemFr?: string;
  detail: string;
  detailFr?: string;
  /** Primary credentials shown first; others demoted. */
  featured?: boolean;
}

const domains: Domain[] = ["Fintech", "ERP & QA", "Systems", "Operations"];

export const domainOrder: Domain[] = domains;

/** Split entries into N columns (fill top-to-bottom per column). */
export function directoryColumns<T>(items: T[], columnCount = 2): T[][] {
  if (items.length === 0) return [];
  const cols = Math.max(1, Math.min(columnCount, items.length));
  const columns: T[][] = Array.from({ length: cols }, () => []);
  const perCol = Math.ceil(items.length / cols);
  items.forEach((item, index) => {
    const col = Math.min(Math.floor(index / perCol), cols - 1);
    columns[col]?.push(item);
  });
  return columns;
}

/** @deprecated Prefer careerStints for the Background graph. Kept for any residual callers. */
export const journey: JourneyEntry[] = [
  {
    period: "2025 - now",
    periodFr: "2025 - présent",
    branch: "everest-finance",
    role: "Software engineer",
    roleFr: "Ingénieur logiciel",
    org: "Everest Finance, Dakar",
    orgFr: "Everest Finance, Dakar",
    note: "Built Sama Naffa v1 solo, now shipping web and mobile in a two-engineer team.",
    noteFr: "Première version de Sama Naffa conçue seul, aujourd'hui web et mobile en équipe de deux.",
  },
  {
    period: "2024 - 26",
    periodFr: "2024 - 26",
    branch: "ergobit",
    role: "Software engineer",
    roleFr: "Ingénieur logiciel",
    org: "ERGOBIT, Dakar",
    orgFr: "ERGOBIT, Dakar",
    note: "Odoo modules and migration test discipline.",
    noteFr: "Modules Odoo et discipline de tests de migration.",
  },
  {
    period: "2024",
    periodFr: "2024",
    branch: "bankingbook",
    role: "Contract engineer",
    roleFr: "Ingénieur en contrat",
    org: "BankingBook Analytics",
    orgFr: "BankingBook Analytics",
    note: "Open-banking API layer for UEMOA ALM.",
    noteFr: "Couche API open banking pour l'ALM UEMOA.",
  },
  {
    period: "2023",
    periodFr: "2023",
    branch: "purolator-lab",
    role: "COOP engineer",
    roleFr: "Ingénieur COOP",
    org: "Purolator Digital Lab, Ottawa",
    orgFr: "Purolator Digital Lab, Ottawa",
    note: "CI/CD across three logistics codebases.",
    noteFr: "CI/CD sur trois bases de code logistique.",
  },
  {
    period: "2022",
    periodFr: "2022",
    branch: "orange-dlab",
    role: "COOP developer",
    roleFr: "Développeur COOP",
    org: "Orange Digital Lab",
    orgFr: "Orange Digital Lab",
    note: "Fitness community app, 1,000+ members.",
    noteFr: "App communauté fitness, plus de 1 000 membres.",
  },
  {
    period: "2019",
    periodFr: "2019",
    branch: "itech-afrique",
    role: "Intern",
    roleFr: "Stagiaire",
    org: "ITech Solutions Afrique",
    orgFr: "ITech Solutions Afrique",
    note: "Azure geolocation IoT.",
    noteFr: "IoT de géolocalisation Azure.",
  },
];

/**
 * Horizontal git-branch career graph — chronological left→right.
 * Topology adapted from myportfolio-nextjs synthesis career graph.
 */
export const careerStints: CareerStint[] = [
  {
    key: "daust",
    lane: 1,
    label: "Contract",
    labelFr: "Contrat",
    name: "DAUST",
    role: "Python tutoring & teaching assistant",
    roleFr: "Tutorat Python et assistant d'enseignement",
    period: "Nov 2018 → Jan 2019",
    periodFr: "nov. 2018 → janv. 2019",
    proof: "OOP mentoring for undergraduates and self-authored course material.",
    proofFr: "Mentorat OOP pour étudiants de premier cycle et matériel de cours auto-écrit.",
    noOutboundLink: true,
  },
  {
    key: "itech",
    lane: 0,
    label: "Internship",
    labelFr: "Stage",
    name: "ITech Solutions Afrique",
    role: "IoT development internship — Arduino geolocation",
    roleFr: "Stage IoT — géolocalisation Arduino",
    period: "Feb → Apr 2019",
    periodFr: "févr. → avr. 2019",
    proof: "Geolocation system on Azure; planning rework cut system costs by ~20%.",
    proofFr: "Système de géolocalisation sur Azure ; la replanification a réduit les coûts d'environ 20 %.",
    noOutboundLink: true,
  },
  {
    key: "orange",
    lane: 0,
    label: "COOP",
    labelFr: "COOP",
    name: "Orange Digital Lab",
    role: "Mobile development — COOP internship",
    roleFr: "Développement mobile — stage COOP",
    period: "Jun → Aug 2022",
    periodFr: "juin → août 2022",
    proof: "React Native fitness community app (1,000+ members) and impact reports for decision-makers.",
    proofFr: "App communauté fitness React Native (1 000+ membres) et rapports d'impact pour décideurs.",
    // TODO: paste Google Drive share URL for the Orange COOP report
    reportHref: "#",
  },
  {
    key: "ergobit-fe",
    lane: 0,
    label: "COOP",
    labelFr: "COOP",
    name: "ERGOBIT",
    role: "Frontend development — COOP internship",
    roleFr: "Développement frontend — stage COOP",
    period: "Feb → May 2023",
    periodFr: "févr. → mai 2023",
    proof: "Redesign of the ERGOBIT website on Odoo Website Builder, from user research to responsive build.",
    proofFr: "Refonte du site d'ERGOBIT sur Odoo Website Builder, de la recherche utilisateur à l'intégration responsive.",
    // TODO: paste Google Drive share URL for the ERGOBIT FE COOP report
    reportHref: "#",
  },
  {
    key: "purolator",
    lane: 0,
    label: "COOP · PT",
    labelFr: "COOP · TP",
    name: "Purolator Digital Lab",
    role: "Software engineering — COOP, then renewed as part-time contractor",
    roleFr: "Génie logiciel — COOP, puis renouvelé en contrat à temps partiel",
    period: "May → Dec 2023",
    periodFr: "mai → déc. 2023",
    proof: "CI/CD migration across three projects, internal Power Automate / Azure DevOps tooling, package-sorter SDK.",
    proofFr: "Migration CI/CD sur trois projets, outillage Power Automate / Azure DevOps, SDK trieuse de colis.",
    // TODO: paste Google Drive share URL for the Purolator COOP report
    reportHref: "#",
  },
  {
    key: "bankingbook",
    lane: 1,
    label: "Contract",
    labelFr: "Contrat",
    name: "BankingBook Analytics",
    role: "Software engineer — contract",
    roleFr: "Ingénieur logiciel — contrat",
    period: "Feb → Sep 2024",
    periodFr: "févr. → sept. 2024",
    proof: "Open-banking APIs for cloud-native ALM, UEMOA i18n, web and mail migration to bbafintech.com.",
    proofFr: "APIs open banking pour ALM cloud-native, i18n UEMOA, migration web et mail vers bbafintech.com.",
    caseSlug: "bankingbook-analytics",
  },
  {
    key: "ergobit-se",
    lane: 1,
    label: "Contract",
    labelFr: "Contrat",
    name: "ERGOBIT",
    role: "Software engineering & DevOps — back after the 2023 COOP, full-time until Everest",
    roleFr: "Génie logiciel et DevOps — de retour après le COOP 2023, temps plein jusqu'à Everest",
    period: "Jun 2024 → May 2026",
    periodFr: "juin 2024 → mai 2026",
    proof: "Hetzner/Proxmox servers, FastAPI Identity-Aware Proxy, custom Odoo ERP modules, and Odoo 18 acceptance-testing kit.",
    proofFr: "Serveurs Hetzner/Proxmox, proxy d'accès FastAPI, modules ERP Odoo custom et kit de tests d'acceptation Odoo 18.",
    caseSlug: "odoo-testing-toolkit",
  },
  {
    key: "everest",
    lane: 1,
    label: "Contract",
    labelFr: "Contrat",
    name: "Everest Finance",
    role: "Software engineer, web & mobile fintech — contract",
    roleFr: "Ingénieur logiciel, fintech web et mobile — contrat",
    period: "Jul 2025 → Now",
    periodFr: "juil. 2025 → présent",
    proof: "Built Sama Naffa v1 solo, then started the iOS/Android app and mobile Wave Checkout in a two-engineer team; also built Formos and staging ops tooling.",
    proofFr: "Première version de Sama Naffa conçue seul, puis lancement de l'app iOS/Android et Wave Checkout mobile en équipe de deux; aussi Formos et outils de préproduction.",
    current: true,
    caseSlug: "everest-finance",
  },
];

/** Parent → child edges. Use `between` to branch from the segment on the main line. */
export type CareerGraphEdge =
  | { from: string; to: string }
  | { from: string; between: string; to: string };

/** Parent → child edges (merge at ergobit-se). */
export const careerGraphEdges: CareerGraphEdge[] = [
  { from: "daust", to: "itech" },
  { from: "itech", to: "orange" },
  { from: "orange", to: "ergobit-fe" },
  { from: "ergobit-fe", to: "purolator" },
  { from: "purolator", to: "bankingbook" },
  { from: "purolator", to: "ergobit-se" },
  { from: "bankingbook", to: "ergobit-se" },
  { from: "ergobit-se", to: "everest" },
];

export const careerAxisYears = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026] as const;

export const credentials: Credential[] = [
  {
    item: "Computer Science coursework (resuming part-time Jan 2027)",
    itemFr: "Licence Informatique (reprise à temps partiel janv. 2027)",
    detail: "DAUST",
    detailFr: "DAUST",
    featured: true,
  },
  {
    item: "Software Engineering coursework (until 2024)",
    itemFr: "Études en génie logiciel (jusqu'en 2024)",
    detail: "University of Ottawa",
    detailFr: "Université d'Ottawa",
    featured: true,
  },
  {
    item: "Odoo 18 Functional",
    itemFr: "Odoo 18 Functional",
    detail: "Odoo",
    detailFr: "Odoo",
    featured: true,
  },
  {
    item: "Front-End Developer Professional",
    itemFr: "Front-End Developer Professional",
    detail: "Meta",
    detailFr: "Meta",
  },
  {
    item: "Python Data Science",
    itemFr: "Python Data Science",
    detail: "Datacamp",
    detailFr: "Datacamp",
  },
];

export const mediaRoot = "/media/case-studies/everest-finance";
