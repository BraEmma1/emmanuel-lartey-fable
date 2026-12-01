import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { getExperiences, getFeaturedProjects } from "@/content/queries";

const skills = [
  [
    "IT Operations & Infrastructure",
    "Website and platform administration, hosting, business email, office networking and technical support.",
  ],
  [
    "Web & Business Systems",
    "WordPress and WooCommerce, website development, business systems implementation, e-commerce and process automation.",
  ],
  [
    "Social Media & Digital Campaigns",
    "Social media account and page setup, platform management, paid social advertising, campaign coordination and performance tracking.",
  ],
  [
    "Analytics & Performance Reporting",
    "GA4, Google Tag Manager, Looker Studio, conversion tracking and website performance reporting.",
  ],
  [
    "Security & Reliability",
    "Website security maintenance, incident response, vulnerability remediation, backups and account access management.",
  ],
  [
    "Technology Leadership & Delivery",
    "Team supervision, recruitment, workflow coordination, target setting, quality reviews and stakeholder communication.",
  ],
];

const dates: Partial<Record<ReturnType<typeof getExperiences>[number]["slug"], string>> = {
  "the-vaultz-news": "Feb 2025 – present",
  "cyndex-limited": "Feb 2025 – present",
  "fosuaa-herbal-center": "Jan 2023 – present",
};

const outcomes: Record<ReturnType<typeof getFeaturedProjects>[number]["slug"], string> = {
  "business-systems-digitalization": "Staff record sales in Odoo, and management can view totals directly.",
  "digital-infrastructure-improvement": "The newsroom sends newsletters through its own Sendy and Amazon SES setup.",
  "website-security-incident-response": "I removed malicious files, updated the server and checked related sites.",
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell border-t border-ink/25 py-9 md:py-12">
      <div className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id={`${id}-title`} className="display text-4xl md:text-5xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="skills" title="Skills">
        <dl className="grid gap-5 sm:grid-cols-2">
          {skills.map(([name, detail]) => (
            <div key={name}>
              <dt className="display text-xl">{name}</dt>
              <dd className="mt-1 text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="experience" title="Experience">
        <ul className="divide-y divide-ink/20">
          {getExperiences().map((entry) => (
            <li
              key={entry.slug}
              className={entry.organization.logo
                ? "grid gap-x-6 py-6 first:pt-0 md:grid-cols-[9rem_minmax(0,1fr)] md:items-start"
                : "py-4 first:pt-0"}
            >
              {entry.organization.logo && (
                <Image
                  src={entry.organization.logo}
                  alt=""
                  width={144}
                  height={72}
                  sizes="144px"
                  className="mb-3 h-16 w-36 object-contain object-left md:row-span-2 md:mb-0 md:h-[4.5rem]"
                />
              )}
              <h3 className="display text-2xl">
                {entry.href ? <Link className="link" href={entry.href}>{entry.organization.name}</Link> : entry.organization.name}
              </h3>
              <div className={entry.organization.logo ? "md:col-start-2" : undefined}>
                <p className="mt-1 font-medium">{entry.position.text}{dates[entry.slug] && ` · ${dates[entry.slug]}`}</p>
                <p className="mt-1 max-w-[65ch] text-muted">{entry.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="education" title="Education & Professional Development">
        <ul className="space-y-4">
          <li><h3 className="display text-xl">MSc Information Technology for Business</h3><p className="text-muted">University of Ghana · In progress</p></li>
          <li><h3 className="display text-xl">BSc Chemistry Education</h3><p className="text-muted">University of Education, Winneba</p></li>
          <li>
            <h3 className="display text-xl">Google Cybersecurity Professional Certificate</h3>
            <p className="text-muted">Google / Coursera · January–March 2024</p>
          </li>
          <li>
            <h3 className="display text-xl">GROW Web Development Programme</h3>
            <p className="text-muted">Generation Ghana / MEST Africa · May–August 2024</p>
          </li>
        </ul>
      </Section>
      <Section id="work" title="Selected projects">
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {getFeaturedProjects().map((project) => (
            <li key={project.slug} className="relative">
              <Image
                src={`/images/projects/${project.slug}.webp`}
                alt=""
                width={720}
                height={405}
                sizes="(min-width: 80rem) 22vw, (min-width: 40rem) 45vw, 100vw"
                className="aspect-video w-full object-cover"
              />
              <h3 className="display mt-3 text-2xl">
                {project.href ? (
                  <Link className="link after:absolute after:inset-0" href={project.href}>
                    {project.displayName}
                  </Link>
                ) : project.displayName}
              </h3>
              <p className="mt-2 text-muted">{outcomes[project.slug]}</p>
              <p className="meta mt-3 text-muted">{project.organization.name}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Contact />
    </>
  );
}
