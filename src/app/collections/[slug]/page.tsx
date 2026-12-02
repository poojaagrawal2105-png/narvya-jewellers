import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CollectionScreen } from "@/components/collection/CollectionScreen";
import { collections, getCollection } from "@/lib/collections";

export function generateStaticParams() {
  return collections.filter((collection) => collection.href.startsWith("/collections/")).map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return { title: "Collection" };
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: collection.href },
    openGraph: { images: [collection.image], title: collection.title, description: collection.description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  if (collection.href !== `/collections/${slug}`) redirect(collection.href);
  return <CollectionScreen slug={slug} />;
}
