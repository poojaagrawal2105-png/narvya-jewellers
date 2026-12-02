import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Narvya Jewellers collection.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <Suspense fallback={<p className="px-5 py-20 text-center text-sm text-muted">Searching the collection…</p>}>
      <SearchResults />
    </Suspense>
  );
}
