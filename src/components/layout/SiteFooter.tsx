import { site } from "@/content/site";

export function SiteFooter() {
  const { phone, email, linkedin } = site.contact;

  return (
    <footer id="contact" className="on-dark bg-ink text-stone">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-8">
        <h2 className="display text-2xl">Contact</h2>
        <address className="flex flex-wrap items-center gap-x-6 not-italic">
          <a className="link inline-flex min-h-11 items-center" href={`tel:${phone}`}>{phone}</a>
          <a className="link inline-flex min-h-11 items-center" href={`mailto:${email}`}>{email}</a>
          <a className="link inline-flex min-h-11 items-center" href={linkedin}>LinkedIn</a>
        </address>
        <p className="text-sm text-haze">© {site.copyrightYear} {site.name}</p>
      </div>
    </footer>
  );
}
