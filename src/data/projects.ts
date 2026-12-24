import type { Domain } from "@/data/lab-precision";

/** Row status on the home Work list. */
export type WorkStatus = "live" | "staging" | "building" | "private" | "stopped";

/**
 * Current projects, shown first on Work. Older proofs come from `content/work/` MDX
 * (see `getWorkRows` in work-registry). Dates are first-commit months, used for sorting.
 * When Zeffet ships: add `url` + `host` and set `status: "live"`.
 */
export interface CurrentProject {
  slug: string;
  name: string;
  url?: string;
  host?: string;
  status: WorkStatus;
  domain: Domain;
  date: string;
  what: string;
  whatFr: string;
}

/** Curatorial order for Work sort = Selected (see `getWorkRows`). */
export const selectedWorkOrder: string[] = [
  "sama-naffa",
  "zeffet",
  "gerpain",
  "everest-finance",
  "dakar-cafe-express",
  "mansour-holding",
  "ortho-international",
  "dakar-sport-shop",
  "sunu-justice",
  "asaaman",
  "les-hirondelles",
  "bankingbook-analytics",
  "mamebimo",
  "eduplan",
  "bocalbun-retrospective",
  "ndouckmane-transit",
  "odoo-testing-toolkit",
];

/**
 * Row media: `public/media/work/<slug>.webp` (1200x750 capture), plus `<slug>.mp4` (8 s scroll, muted) for "video".
 * Only rows with a clean capture of the real product. Desktop shows it on hover; touch shows the still in the row.
 */
export const workMedia: Record<string, "still" | "video"> = {
  "dakar-cafe-express": "video",
  "sama-naffa": "video",
  "everest-finance": "video",
  "ortho-international": "video",
  "mansour-holding": "video",
  "sunu-justice": "video",
  "dakar-sport-shop": "still",
  "les-hirondelles": "still",
  "bankingbook-analytics": "still",
  mamebimo: "still",
};

export const currentProjects: CurrentProject[] = [
  {
    slug: "dakar-cafe-express",
    name: "Dakar Café Express",
    // Prod is in maintenance. This path redirects to the dev site (see vercel.json).
    url: "/go/dakar-cafe-express",
    host: "dakarcafeexpress.com",
    status: "live",
    domain: "Operations",
    date: "2025-07",
    what: "Nespresso capsules, machines, and beans for homes and offices. Two-hour delivery in Dakar.",
    whatFr: "Capsules Nespresso, machines et grains pour particuliers et bureaux. Livraison en 2 h à Dakar.",
  },
  {
    slug: "sama-naffa",
    name: "Sama Naffa",
    url: "https://samanaffa.com",
    host: "samanaffa.com",
    status: "live",
    domain: "Fintech",
    date: "2025-06",
    what: "Savings app on web, iOS, and Android, with KYC, deposits, and an admin. Built for Everest Finance.",
    whatFr: "Application d'épargne web, iOS et Android, avec KYC, dépôts et back-office. Pour Everest Finance.",
  },
  {
    slug: "sunu-justice",
    name: "Sunu Justice",
    url: "https://sunujustice.chat",
    host: "sunujustice.chat",
    status: "live",
    domain: "Systems",
    date: "2026-09",
    what: "Independent citizen-intake prototype. Not a Ministry of Justice service.",
    whatFr: "Prototype indépendant d'accueil citoyen. Pas un service du Ministère de la Justice.",
  },
  {
    /* Same slug as the retired MDX case, so /work/everest-finance and old #engagement links land here. */
    slug: "everest-finance",
    name: "Everest Finance",
    url: "https://staging.everestfin.com",
    host: "staging.everestfin.com",
    status: "staging",
    domain: "Fintech",
    date: "2025-08",
    what: "Public site, CMS, and online account opening for a regulated investment firm in the UEMOA zone.",
    whatFr: "Site public, CMS et ouverture de compte en ligne pour une SGI agréée de la zone UEMOA.",
  },
  {
    slug: "ortho-international",
    name: "Ortho International",
    url: "https://www.orthointernational.org",
    host: "orthointernational.org",
    status: "live",
    domain: "Operations",
    date: "2026-11",
    what: "Bilingual site and partner catalogue for a Dakar defence and public-works supplier.",
    whatFr: "Site bilingue et catalogue partenaires pour un fournisseur défense et travaux publics à Dakar.",
  },
  {
    slug: "zeffet",
    name: "Zeffet",
    url: "https://github.com/aliouuuw/zeffet",
    host: "github.com/aliouuuw/zeffet",
    status: "live",
    domain: "Systems",
    date: "2026-09",
    what: "Open-source Swift 6 macOS tool that measures reclaimable disk space on APFS.",
    whatFr: "Outil macOS open-source en Swift 6 qui mesure l'espace disque réellement libérable sur APFS.",
  },
];
