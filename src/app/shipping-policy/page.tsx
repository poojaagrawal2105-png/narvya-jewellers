import type { Metadata } from "next";
import { PolicyView } from "@/components/content/PolicyView";
import { policies } from "@/lib/site";

export const metadata: Metadata = { title: policies.shipping.title, description: policies.shipping.description };

export default function Page() {
  return <PolicyView policy={policies.shipping} />;
}
