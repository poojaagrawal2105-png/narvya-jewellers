import Link from "next/link";
import type { Policy } from "@/lib/site";

export function PolicyView({ policy }: { policy: Policy }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Narvya Jewellers</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">{policy.title}</h1>
      <p className="mt-4 text-xs tracking-[0.14em] text-muted uppercase">Last updated {policy.updated}</p>
      <div className="mt-10 space-y-8">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-3xl text-narvya">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-ink/80">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm">
        Questions about this policy can be sent from the <Link href="/contact" className="underline">contact page</Link>.
      </p>
    </article>
  );
}
