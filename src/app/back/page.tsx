import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff",
  description: "Narvya staff cash collection.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Staff</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">Staff sign in</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
        This page is only for staff. Cash collection opens when the office computer that has BUSY is connected.
      </p>
    </div>
  );
}
