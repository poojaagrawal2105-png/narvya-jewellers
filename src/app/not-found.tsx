import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">404</p>
      <h1 className="mt-4 font-serif text-5xl text-narvya">This page has left the edit</h1>
      <p className="mt-4 text-sm text-muted">The link may have changed. The collection is still here.</p>
      <div className="mt-8">
        <Button href="/shop">Shop the collection</Button>
      </div>
    </div>
  );
}
