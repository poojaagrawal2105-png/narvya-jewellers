"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { applyFilters, createFilters, type FilterState, type SortKey } from "@/lib/filters";
import { cn } from "@/lib/format";
import { categoryLabels, colourSwatch } from "@/lib/labels";
import type { Colour, Product } from "@/lib/types";

const sorts: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "bestselling", label: "Best Selling" },
];

export function CollectionView({ products, initial }: { products: Product[]; initial: Partial<FilterState> }) {
  const [filters, setFilters] = useState(() => createFilters(initial));
  const [open, setOpen] = useState(false);
  const result = useMemo(() => applyFilters(products, filters), [products, filters]);

  const categories = Object.entries(categoryLabels);
  const types = unique(products.map((product) => product.jewelleryType));
  const colours = unique(products.map((product) => product.colour)) as Colour[];
  const materials = unique(products.map((product) => product.material).filter((item): item is string => Boolean(item)));
  const occasions = unique(products.flatMap((product) => product.occasion));

  function update(partial: Partial<FilterState>) {
    setFilters((current) => ({ ...current, ...partial }));
  }

  function toggle(list: string[], value: string) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  const panel = (
    <div className="space-y-8">
      <FilterGroup title="Category">
        {categories.map(([slug, label]) => (
          <Check
            key={slug}
            label={label}
            checked={filters.categories.includes(slug)}
            onChange={() => update({ categories: toggle(filters.categories, slug) })}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Price range">
        <div className="flex gap-2">
          <input
            inputMode="numeric"
            aria-label="Minimum price"
            placeholder="Min"
            value={filters.priceMin}
            onChange={(event) => update({ priceMin: event.target.value.replace(/[^\d]/g, "") })}
            className="w-full border border-line px-3 py-2 text-sm"
          />
          <input
            inputMode="numeric"
            aria-label="Maximum price"
            placeholder="Max"
            value={filters.priceMax}
            onChange={(event) => update({ priceMax: event.target.value.replace(/[^\d]/g, "") })}
            className="w-full border border-line px-3 py-2 text-sm"
          />
        </div>
      </FilterGroup>
      <FilterGroup title="Jewellery type">
        {types.map((type) => (
          <Check key={type} label={type} checked={filters.types.includes(type)} onChange={() => update({ types: toggle(filters.types, type) })} />
        ))}
      </FilterGroup>
      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2">
          {colours.map((colour) => (
            <button
              key={colour}
              type="button"
              aria-pressed={filters.colours.includes(colour)}
              onClick={() => update({ colours: toggle(filters.colours, colour) })}
              className={cn(
                "inline-flex items-center gap-2 border px-2 py-1 text-xs",
                filters.colours.includes(colour) ? "border-narvya" : "border-line",
              )}
            >
              <span className="h-3 w-3 border border-black/10" style={{ background: colourSwatch[colour] }} />
              {colour}
            </button>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Material">
        {materials.length ? (
          materials.map((material) => (
            <Check
              key={material}
              label={material}
              checked={filters.materials.includes(material)}
              onChange={() => update({ materials: toggle(filters.materials, material) })}
            />
          ))
        ) : (
          <p className="text-sm leading-relaxed text-muted">Material is listed only when it has been verified for a piece.</p>
        )}
      </FilterGroup>
      <FilterGroup title="Occasion">
        {occasions.map((occasion) => (
          <Check
            key={occasion}
            label={occasion}
            checked={filters.occasions.includes(occasion)}
            onChange={() => update({ occasions: toggle(filters.occasions, occasion) })}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Availability">
        {(
          [
            ["all", "All"],
            ["in", "In stock"],
            ["out", "Out of stock"],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="availability"
              checked={filters.availability === value}
              onChange={() => update({ availability: value })}
            />
            {label}
          </label>
        ))}
      </FilterGroup>
      <FilterGroup title="Discount">
        <Check label="On offer" checked={filters.onOffer} onChange={() => update({ onOffer: !filters.onOffer })} />
        <Check label="New arrivals" checked={filters.isNew} onChange={() => update({ isNew: !filters.isNew })} />
        <Check label="Best sellers" checked={filters.isBestSeller} onChange={() => update({ isBestSeller: !filters.isBestSeller })} />
      </FilterGroup>
      <button type="button" onClick={() => setFilters(createFilters(initial))} className="text-[11px] tracking-[0.16em] text-gold-deep uppercase">
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 md:px-8 lg:grid-cols-[260px_1fr] lg:py-14">
      <aside className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">{panel}</div>
      </aside>
      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            Showing {result.length} {result.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="flex items-center gap-3">
            <button type="button" className="inline-flex items-center gap-2 border border-line px-3 py-2 text-sm lg:hidden" onClick={() => setOpen(true)}>
              <SlidersHorizontal className="h-4 w-4" />
              Filter
            </button>
            <label className="text-sm text-muted">
              <span className="sr-only">Sort</span>
              <select
                value={filters.sort}
                onChange={(event) => update({ sort: event.target.value as SortKey })}
                className="border border-line bg-paper px-3 py-2"
              >
                {sorts.map((sort) => (
                  <option key={sort.value} value={sort.value}>
                    {sort.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {result.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
            {result.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-line px-6 py-16 text-center">
            <p className="font-serif text-3xl text-narvya">No pieces match these filters</p>
            <button type="button" onClick={() => setFilters(createFilters(initial))} className="mt-6 text-[11px] tracking-[0.18em] uppercase text-gold-deep">
              Reset filters
            </button>
          </div>
        )}
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-narvya/40 lg:hidden">
          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-paper p-5">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-3xl">Filter</h2>
              <button type="button" aria-label="Close filters" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            {panel}
            <button type="button" onClick={() => setOpen(false)} className="mt-8 w-full bg-narvya py-3 text-[11px] tracking-[0.18em] text-ivory uppercase">
              Show {result.length} pieces
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function unique(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-[11px] tracking-[0.2em] text-narvya uppercase">{title}</legend>
      <div className="mt-3 space-y-2">{children}</div>
    </fieldset>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}
