import type { Metadata } from "next";
import { ContactForm } from "@/components/content/SimpleForms";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Narvya Jewellers about a piece, a size, or an order.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 md:px-8 lg:grid-cols-2">
      <div>
        <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Contact</p>
        <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">Write to the studio</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The form is ready. Messages are delivered only after an inbox is connected, so this preview will tell you plainly if nothing was sent.
        </p>
        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${contact.email}`} className="hover:text-forest">{contact.email}</a>
            </dd>
          </div>
          {contact.phone ? (
            <div>
              <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Phone</dt>
              <dd className="mt-1"><a href={`tel:${contact.phone}`}>{contact.phone}</a></dd>
            </div>
          ) : null}
          <div>
            <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Studio</dt>
            <dd className="mt-1">{contact.address}<br />{contact.city}</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.16em] text-muted uppercase">Hours</dt>
            <dd className="mt-1">{contact.hours}</dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
