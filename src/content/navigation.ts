/**
 * Route registry and navigation.
 *
 * Every planned route is declared here with a status. Nothing on the site may
 * link to a route unless it is "live", so a link can never lead to a page that
 * does not exist. Shipping a page is two steps: add it under `src/app`, then
 * flip its status here. Navigation and record links follow automatically.
 */

export type RouteId =
  | "home"
  | "experience"
  | "experienceDetail"
  | "projects"
  | "projectDetail"
  | "about"
  | "resume"
  | "contact";

type RouteDefinition = {
  /** App Router path. Detail routes carry a `[slug]` segment. */
  path: `/${string}`;
  status: "live" | "planned";
};

export const routes: Record<RouteId, RouteDefinition> = {
  home: { path: "/", status: "live" },
  experience: { path: "/experience", status: "live" },
  experienceDetail: { path: "/experience/[slug]", status: "live" },
  projects: { path: "/projects", status: "live" },
  projectDetail: { path: "/projects/[slug]", status: "live" },
  about: { path: "/about", status: "planned" },
  resume: { path: "/resume", status: "planned" },
  contact: { path: "/contact", status: "planned" },
};

export type Href = `/${string}`;

/**
 * The link for a route, or null while the route is not live. Detail routes
 * take the record's slug.
 */
export function routeHref(id: RouteId, slug?: string): Href | null {
  const { path, status } = routes[id];
  if (status !== "live") return null;
  if (!path.includes("[slug]")) return path;
  return slug ? (path.replace("[slug]", slug) as Href) : null;
}

/* ── Primary navigation ───────────────────────────────────── */

export type NavItem = { label: string; href: Href };

export const navItems: NavItem[] = [
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Projects", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];
