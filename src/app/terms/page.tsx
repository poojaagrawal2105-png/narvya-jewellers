import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { policies } from "@/lib/site";

export const metadata: Metadata = { title: policies.terms.title, description: policies.terms.description };

export default function Page() {
  return <PolicyView policy={policies.terms} />;
}
