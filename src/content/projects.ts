import type { ProjectRecord } from "./types";

/**
 * Technical projects, in display order. The key is the project's id and the
 * slug of its case study at /projects/[slug].
 *
 * Every project appears on the projects index. A project gets a case study
 * page, and links to it appear, as soon as its record has `sections`. The
 * homepage shows only the projects named in `featuredProjectIds` below.
 */
export const projects = {
  "business-systems-digitalization": {
    title: "Business Systems Digitalization",
    categoryId: "business-systems",
    organizationId: "fosuaa-herbal-center",
    summary:
      "Fosuaa Herbal Center kept its sales records by hand. I researched and evaluated the options, handled procurement and implemented an Odoo-based point-of-sale system, then administered its users as staff moved their daily sales onto it.",
    skillIds: [
      "technology-evaluation",
      "procurement",
      "implementation",
      "user-administration",
      "business-process-improvement",
    ],
    feature: {
      kind: "beforeAfter",
      before: "Sales records were maintained manually, in notebooks.",
      after:
        "Staff process sales through the POS, and management can access sales totals through the software backend.",
    },
    coverEvidenceId: "fosuaa-pos-in-use",
    name: "Odoo POS Implementation",
    headline: "From Paper Records to Digital Sales Operations.",
    intro:
      "Fosuaa Herbal Center replaced handwritten sales recording with Odoo POS. Staff now process sales digitally, and management can access sales totals.",

    contribution: "Evaluated and recommended Odoo, then handled procurement and setup after management approval",
    technologies: ["Odoo point-of-sale software", "POS hardware"],
    competencies: [
      "technology-evaluation",
      { id: "procurement", label: "IT Procurement" },
      "business-systems-implementation",
      "software-configuration",
      { id: "user-administration", label: "User Account Administration" },
      "stakeholder-coordination",
      "business-process-digitalization",
      { id: "it-technical-support", label: "Technical Support" },
    ],
    sections: [
      {
        heading: "The business need",
        blocks: [{ kind: "prose", paragraphs: ["Sales and stock records were kept in notebooks. The business needed a more structured way to record sales and give management access to sales totals."] }],
      },
      {
        heading: "What I did",
        blocks: [{
          kind: "timeline",
          steps: [
            { label: "Evaluate", title: "Reviewed Odoo and suitable POS hardware." },
            { label: "Recommend", title: "Prepared pricing and a recommendation for management." },
            { label: "Procure", title: "Purchased the approved hardware and software." },
            { label: "Implement", title: "Set up the POS and created salesperson accounts." },
            { label: "Support", title: "Prepared the system for use and provided ongoing support." },
          ],
        }],
      },
      { heading: "Outcome", surface: "ink", blocks: [{ kind: "feature" }] },
    ],
  },
  "digital-infrastructure-improvement": {
    title: "Digital Infrastructure Improvement",
    categoryId: "digital-infrastructure",
    organizationId: "the-vaultz-news",
    summary:
      "At The Vaultz News I led technical website auditing and improvement initiatives, administered the publishing platforms the newsroom depends on, and implemented a self-managed email newsletter system.",
    skillIds: [
      "web-infrastructure-management",
      "systems-integration",
      "technical-troubleshooting",
      "technology-operations",
    ],
    feature: {
      kind: "stack",
      items: [
        {
          name: "Website audits",
          detail: "Led technical auditing and improvement initiatives.",
        },
        {
          name: "Publishing platforms",
          detail: "Ongoing administration of the platforms used to publish.",
        },
        {
          name: "Newsletter system",
          detail: "Implemented using Sendy with Amazon SES for delivery.",
        },
      ],
    },
    coverEvidenceId: "vaultz-publishing-infrastructure",
    name: "Digital Infrastructure & Platform Improvement",
    headline: "Auditing, Repairing and Extending a News Platform.",
    intro:
      "I corrected technical issues and broken links on The Vaultz News website, improved search indexing, and implemented its Sendy and Amazon SES newsletter system.",

    contribution: "Led the technical audit, the corrections and the newsletter implementation",
    technologies: ["Sendy", "Amazon Simple Email Service (SES)"],
    competencies: [
      "it-operations-management",
      { id: "web-infrastructure-management", label: "Website Infrastructure" },
      "technical-troubleshooting",
      "systems-integration",
      "platform-administration",
      "technology-implementation",
    ],
    sections: [
      {
        heading: "The business need",
        blocks: [{ kind: "prose", paragraphs: ["The news website had technical issues, broken links and limited search visibility. The organisation also needed a reliable way to distribute email newsletters."] }],
      },
      {
        heading: "What I did",
        blocks: [{ kind: "list", items: [
          "Audited the website and corrected identified issues.",
          "Repaired broken links and improved search indexing.",
          "Implemented Sendy with Amazon SES for newsletter delivery.",
          "Continue to maintain the website and administer the newsletter platform.",
        ] }],
      },
      {
        heading: "Outcome",
        surface: "ink",
        blocks: [{ kind: "prose", paragraphs: ["Website issues were addressed, search indexing was improved, and the organisation gained a newsletter system it manages through Sendy and Amazon SES."] }],
      },
    ],
  },
  "website-security-incident-response": {
    title: "Website Security Incident Response",
    categoryId: "security-response",
    organizationId: "pacific-solutions-ghana",
    summary:
      "When a Pacific Solutions Ghana website was compromised, I took responsibility for the response: containing the affected files, bringing the server environment up to date, checking the platforms connected to it and removing the malicious files that were identified.",
    skillIds: [
      "security-incident-response",
      "website-administration",
      "technical-investigation",
      "remediation",
    ],
    feature: {
      kind: "sequence",
      steps: [
        "Quarantined the affected files",
        "Updated the server environment",
        "Audited related platforms",
        "Removed identified malicious files",
      ],
    },
    coverEvidenceId: "pacific-incident-documentation",
    name: "Website Security Incident Response & Remediation",
    headline: "Responding to a Website Security Compromise.",
    intro:
      "I contained the affected files, investigated related platforms and removed the malicious files identified during the response to a website compromise.",

    contribution: "Carried out the incident response personally",
    competencies: [
      "security-incident-response",
      "website-administration",
      "technical-troubleshooting",
      "vulnerability-remediation",
      "server-maintenance",
      "operational-risk-awareness",
    ],
    sections: [
      {
        heading: "The business need",
        blocks: [{ kind: "prose", paragraphs: ["A website associated with Pacific Solutions Ghana had been compromised. The affected files needed to be contained and investigated, and related platforms checked for signs of malicious code."] }],
      },
      {
        heading: "What I did",
        blocks: [{
          kind: "timeline",
          layout: "log",
          steps: [
            { label: "Contain", title: "Quarantined the affected website files." },
            { label: "Maintain", title: "Updated the server environment." },
            { label: "Investigate", title: "Audited files and checked related platforms." },
            { label: "Remediate", title: "Removed malicious files identified during the investigation." },
          ],
        }],
      },
      {
        heading: "Outcome",
        surface: "ink",
        blocks: [{ kind: "prose", paragraphs: ["The identified malicious files were removed, and related websites were inspected for signs of compromise."] }],
      },
    ],
  },
} satisfies Record<string, ProjectRecord>;

export type ProjectId = keyof typeof projects;

/**
 * The projects shown under "Selected work" on the homepage, in order. This is
 * a deliberate selection: adding a project to the collection does not add it
 * here.
 */
export const featuredProjectIds: ProjectId[] = [
  "business-systems-digitalization",
  "digital-infrastructure-improvement",
  "website-security-incident-response",
];
