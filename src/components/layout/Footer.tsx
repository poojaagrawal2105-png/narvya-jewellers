import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { categoryCollections } from "@/lib/collections";
import { brand, contact, paymentMarks } from "@/lib/site";

const help = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Track Order", href: "/track-order" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Return & Refund Policy", href: "/return-policy" },
];

const about = [
  { label: "About Narvya", href: "/about" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Account", href: "/account" },
  { label: "Staff", href: "/back" },
];

export function Footer() {
  return (
    <footer className="bg-narvya text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Narvya Jewellers, home">
            <Image src={brand.logo} alt="" width={96} height={96} className="h-24 w-24 object-cover ring-1 ring-gold/50" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/75">{brand.description}</p>
          <div className="mt-6 flex gap-4">
            <a href={contact.instagram} className="hover:text-gold" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={contact.facebook} className="hover:text-gold" aria-label="Facebook">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
              </svg>
            </a>
          </div>
          <div className="mt-8">
            <p className="text-[11px] tracking-[0.22em] text-gold uppercase">Newsletter</p>
            <div className="mt-4">
              <NewsletterForm compact tone="dark" />
            </div>
          </div>
        </div>
        <FooterColumn title="Shop">
          <FooterLink href="/shop">Shop All</FooterLink>
          <FooterLink href="/new-arrivals">New Arrivals</FooterLink>
          <FooterLink href="/best-sellers">Best Sellers</FooterLink>
          <FooterLink href="/collections/offers">Offers</FooterLink>
          {categoryCollections.map((item) => (
            <FooterLink key={item.slug} href={item.href}>
              {item.title}
            </FooterLink>
          ))}
          <FooterLink href="/gifts">Gifts</FooterLink>
        </FooterColumn>
        <FooterColumn title="Customer support">
          {help.map((item) => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title="About Narvya">
          {about.map((item) => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
          <li>
            <a href={`mailto:${contact.email}`} className="text-sm text-ivory/80 hover:text-gold">
              {contact.email}
            </a>
          </li>
          {contact.phone ? (
            <li>
              <a href={`tel:${contact.phone}`} className="text-sm text-ivory/80 hover:text-gold">
                {contact.phone}
              </a>
            </li>
          ) : null}
        </FooterColumn>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-xs text-ivory/60">© {new Date().getFullYear()} Narvya Jewellers. All rights reserved.</p>
          <div>
            <ul className="flex flex-wrap gap-2">
              {paymentMarks.map((mark) => (
                <li key={mark} className="border border-gold/40 px-2 py-1 text-[10px] tracking-[0.14em] text-gold uppercase">
                  {mark}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[11px] text-ivory/45">Payment marks are for reference. Charges run only after gateway verification is enabled.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="lg:col-span-2">
      <p className="text-[11px] tracking-[0.22em] text-gold uppercase">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "text-sm text-ivory/80 hover:text-gold";
  return (
    <li>
      {href === "/back" ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </li>
  );
}
