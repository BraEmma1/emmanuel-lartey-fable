import type { OrganizationRecord } from "./types";

/** Every organization named anywhere on the site. The key is its id. */
export const organizations = {
  "the-vaultz-news": {
    name: "The Vaultz News",
    logo: "/images/organizations/the-vaultz-news.png",
    sector: "News and digital publishing",
  },
  "cyndex-limited": {
    name: "Cyndex Limited",
    logo: "/images/organizations/cyndex-limited.webp",
  },
  "pacific-solutions-ghana": {
    name: "Pacific Solutions Ghana",
    logo: "/images/organizations/pacific-solutions-ghana.webp",
  },
  "fosuaa-herbal-center": {
    name: "Fosuaa Herbal Center",
    logo: "/images/organizations/fosuaa-herbal-center.webp",
  },
} satisfies Record<string, OrganizationRecord>;

export type OrganizationId = keyof typeof organizations;
