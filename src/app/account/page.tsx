import type { Metadata } from "next";
import { AccountLinks } from "@/components/content/SimpleForms";

export const metadata: Metadata = {
  title: "Account",
  description: "Narvya Jewellers account. Sign-in is not open yet.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Account</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">Your Narvya</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
        Customer sign-in is not open yet, so this page does not ask for a password and does not pretend you are logged in. Your bag and wishlist already stay in this browser.
      </p>
      <div className="mt-10">
        <AccountLinks />
      </div>
    </div>
  );
}
