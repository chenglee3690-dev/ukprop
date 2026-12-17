import { ArrowUpDown, Star } from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { PageRoute, Product, ProductCategory, SortOption } from "../types";
import { ProductVisual } from "../components/ProductVisual";

interface ShopPageProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  sortBy: SortOption;
  onChangeSort: (sort: SortOption) => void;
  onNavigate: (route: PageRoute, options?: { product?: Product }) => void;
  onAddToCart: (product: Product, qty?: number) => void;
}

const CATEGORIES: ProductCategory[] = [
  "All",
  "£5 Notes",
  "£10 Notes",
  "£20 Notes",
  "£50 Notes",
  "Mixed Bundles",
];

export function ShopPage({
  selectedCategory,
  onSelectCategory,
  sortBy,
  onChangeSort,
  onNavigate,
  onAddToCart,
}: ShopPageProps) {
  const filtered = PRODUCTS.filter((p) =>
    selectedCategory === "All" ? true : p.category === selectedCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.priceGbp - b.priceGbp;
    if (sortBy === "price-desc") return b.priceGbp - a.priceGbp;
    return a.bestSellerRank - b.bestSellerRank;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-bold text-[#047857]">
          Home / Buy Prop Pounds UK · UK Prop Cash Next Day Delivery
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Buy Prop Pounds UK & Realistic British Prop Banknotes
        </h1>
        <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
          Shop Bank of England compliant prop money across all four denominations: our{" "}
          £5 prop money stack UK (five pound prop notes), £10 single sided prop pounds for film,
          £20 prop money stack UK, £50 prop money stack 100 notes, prop money briefcase kit UK, and
          money rain prop notes UK on 120gsm matte finish stock.{" "}
          <a
            href="/compliance"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/compliance");
            }}
            className="underline underline-offset-2 font-semibold text-[#0F172A] hover:text-[#047857]"
          >
            View Section 18 compliance guide
          </a>
          .
        </p>
      </div>

      {/* Category Filter Bar & Sort Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Filter prop currency by category"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] border border-slate-200 rounded-xl"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => onSelectCategory(category)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "text-[#1E293B] hover:text-[#0F172A] hover:bg-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 self-start lg:self-auto">
          <ArrowUpDown className="w-4 h-4 text-[#334155]" aria-hidden="true" />
          <label htmlFor="catalog-sort" className="text-xs font-bold text-[#1E293B]">
            Sort:
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => onChangeSort(e.target.value as SortOption)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542] cursor-pointer"
          >
            <option value="best-selling">Best Selling</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {sorted.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-0.5 transition-transform shadow-2xs"
          >
            <a
              href={`/shop/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/shop/50-pound-prop-money-stack", { product });
              }}
              className="aspect-[4/3] w-full bg-slate-100 overflow-hidden block"
            >
              <ProductVisual product={product} />
            </a>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#334155]">
                  <span>
                    {product.category} · {product.noteCount.toLocaleString("en-GB")} notes
                  </span>
                  {product.badgeText && (
                    <span className="font-bold text-[#047857]">{product.badgeText}</span>
                  )}
                </div>

                <h2 className="font-display font-bold text-base text-[#0F172A] mt-1.5 leading-snug">
                  <a
                    href={`/shop/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/shop/50-pound-prop-money-stack", { product });
                    }}
                    className="text-left hover:underline"
                  >
                    {product.name}
                  </a>
                </h2>

                <p className="text-xs text-[#1E293B] mt-2 leading-relaxed">{product.summary}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums font-bold text-lg text-[#0F172A]">
                      £{product.priceGbp.toFixed(2)}
                    </span>
                    {product.compareAtGbp && (
                      <span className="font-mono tabular-nums text-xs text-[#475569] line-through">
                        £{product.compareAtGbp.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#1E293B]">
                    <Star className="w-3.5 h-3.5 fill-[#F5C542] text-[#B45309]" aria-hidden="true" />
                    <span className="font-mono tabular-nums font-bold text-[#0F172A]">
                      {product.rating.toFixed(1)}
                    </span>
                    <span className="text-[#475569]">({product.reviewCount})</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`/shop/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/shop/50-pound-prop-money-stack", { product });
                    }}
                    className="py-2.5 px-3 rounded-lg border-2 border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors text-center"
                  >
                    View Specs
                  </a>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    className="py-2.5 px-3 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
