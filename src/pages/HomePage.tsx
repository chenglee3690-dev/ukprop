import { useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  FileCheck2,
  Scale,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { HERO_IMAGE, ONSET_IMAGE, PRODUCTS, TESTIMONIALS } from "../data/catalog";
import { PageRoute, Product, ProductCategory } from "../types";
import { ProductVisual } from "../components/ProductVisual";

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { category?: ProductCategory; product?: Product }) => void;
  onAddToCart: (product: Product, qty?: number) => void;
}

const FEATURED_CATEGORIES: Array<{
  index: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  accentHex: string;
}> = [
  {
    index: "01",
    title: "£5 Notes",
    subtitle: "£5 prop money stack UK & five pound prop notes for retail scenes & wallet fillers",
    category: "£5 Notes",
    accentHex: "#0284C7",
  },
  {
    index: "02",
    title: "£10 Notes",
    subtitle: "Single sided prop pounds for film & theatre stage prop money UK",
    category: "£10 Notes",
    accentHex: "#B45309",
  },
  {
    index: "03",
    title: "£20 Notes",
    subtitle: "£20 prop money stack UK for photography prop banknotes GBP",
    category: "£20 Notes",
    accentHex: "#6D28D9",
  },
  {
    index: "04",
    title: "£50 Notes",
    subtitle: "£50 prop money stack 100 notes & music video prop cash UK",
    category: "£50 Notes",
    accentHex: "#9F1239",
  },
  {
    index: "05",
    title: "Mixed Bundles",
    subtitle: "4-denomination sets, heist briefcase kits & money rain prop notes UK",
    category: "Mixed Bundles",
    accentHex: "#047857",
  },
];

const HERO_INSPECTOR_SLUGS = [
  "50-pound-prop-money-stack",
  "20-pound-prop-money-stack",
  "10-pound-prop-money-stack",
  "5-pound-prop-money-stack",
  "mixed-5-10-20-50-prop-money-stack",
] as const;

export function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  const heroInspectorProducts = HERO_INSPECTOR_SLUGS.map(
    (slug) => PRODUCTS.find((p) => p.slug === slug)!
  ).filter(Boolean);

  const [selectedHeroId, setSelectedHeroId] = useState<string>(
    heroInspectorProducts[0]?.id ?? "prop-50-stack"
  );

  const activeHeroProduct =
    heroInspectorProducts.find((p) => p.id === selectedHeroId) ?? PRODUCTS[1];

  const featuredProducts = [
    PRODUCTS.find((p) => p.slug === "20-pound-prop-money-stack")!,
    PRODUCTS.find((p) => p.slug === "50-pound-prop-money-stack")!,
    PRODUCTS.find((p) => p.slug === "10-pound-prop-money-stack")!,
  ].filter(Boolean);

  return (
    <div className="bg-white">
      {/* 1. Full-Screen Edge-to-Edge Studio Hero Showcase */}
      <section className="relative w-full min-h-[calc(100svh-104px)] flex flex-col justify-between bg-[#162238] overflow-hidden">
        {/* Full-Screen Background Photography */}
        <img
          src={HERO_IMAGE}
          alt="Film production prop currency London workbench displaying £50, £20, and £10 realistic British prop banknotes marked SPECIMEN beside studio briefcase and clapperboard"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured Directional Contrast Scrim for Crisp 4.5:1+ Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#0F172A]/68 to-[#0F172A]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/30 to-transparent"
        />

        {/* Main Full-Screen Hero Overlay Content */}
        <div className="relative z-10 flex-1 flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 py-14 lg:py-20">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#34D399]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bank of England Section 18 Compliant · London NW10 Studio Dispatch</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-tight text-white">
                Cinema-Grade{" "}
                <span className="text-[#FCD34D]">UK Prop Notes</span> for Film, TV &amp; Music
                Videos
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl">
                Buy prop pounds UK printed as{" "}
                <strong className="text-white font-bold">
                  realistic British prop banknotes
                </strong>{" "}
                on 120gsm anti-glare matte stock—25% smaller than genuine sterling, stamped{" "}
                <strong className="text-white font-bold">SPECIMEN</strong>, and shipped with a
                signed{" "}
                <strong className="text-[#34D399] font-bold">
                  prop money compliance certificate UK
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/shop");
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors shadow-md whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Shop Prop Stacks</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/bulk-orders"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/bulk-orders");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border-2 border-white/85 bg-[#0F172A]/45 backdrop-blur-xs text-white text-sm font-bold hover:bg-white hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Custom Quote</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate("/contact")}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-lg text-xs sm:text-sm font-bold text-[#FCD34D] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>London Studio Desk</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Quiet Editorial Spec Metrics Strip */}
              <div className="pt-6 border-t border-white/20 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-mono font-bold text-lg sm:text-2xl text-[#FCD34D] tabular-nums">
                    25%
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5 leading-snug">
                    Smaller than real sterling
                  </p>
                </div>
                <div className="pl-5 border-l border-white/20">
                  <p className="font-mono font-bold text-lg sm:text-2xl text-white tabular-nums">
                    120gsm
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5 leading-snug">
                    Zero-glare 4K matte stock
                  </p>
                </div>
                <div className="pl-5 border-l border-white/20">
                  <p className="font-mono font-bold text-lg sm:text-2xl text-[#34D399] tabular-nums">
                    16:00
                  </p>
                  <p className="text-xs font-medium text-slate-200 mt-0.5 leading-snug">
                    Same-day UK courier cutoff
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Anchored Interactive Stack Quick-Selector Dock */}
        <div className="relative z-10 w-full bg-white/96 backdrop-blur-md border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Quick inspect prop banknote stack"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F1F5F9] border border-slate-200"
              >
                {heroInspectorProducts.map((item) => {
                  const isSelected = item.id === activeHeroProduct.id;
                  const label =
                    item.denomination === "mixed"
                      ? "£5–£50 Mixed Stack"
                      : `£${item.denomination} Stack`;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedHeroId(item.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? "bg-[#162238] text-white shadow-2xs"
                          : "text-[#334155] hover:text-[#0F172A]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-display font-bold text-[#0F172A]">
                  {activeHeroProduct.shortName}{" "}
                  <span className="font-mono text-xs font-semibold text-[#047857]">
                    · {activeHeroProduct.faceValueLabel}
                  </span>
                </p>
                <p className="text-xs text-[#334155] truncate max-w-md">
                  {activeHeroProduct.specs.dimensions} · {activeHeroProduct.specs.contents}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <span className="text-xs font-bold text-[#047857] hidden xl:inline-flex items-center gap-1 mr-1">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>In Stock</span>
              </span>
              <span className="font-mono tabular-nums font-extrabold text-lg text-[#0F172A]">
                £{activeHeroProduct.priceGbp.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => onAddToCart(activeHeroProduct, 1)}
                className="px-4 py-2 rounded-lg bg-[#F5C542] text-[#0F172A] text-xs font-bold hover:bg-[#FCD34D] transition-colors whitespace-nowrap cursor-pointer"
              >
                Quick Add Stack
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate("/shop/50-pound-prop-money-stack", {
                    product: activeHeroProduct,
                  })
                }
                className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Full Specs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Hairline Studio Guarantee Strip */}
      <section aria-label="Studio Guarantees" className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
            <div className="flex items-start gap-3 lg:pr-6">
              <Scale className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Bank of England Compliant Prop Money
                </h2>
                <p className="text-xs text-[#334155] mt-0.5 leading-relaxed">
                  25% smaller than genuine sterling with bold SPECIMEN marks
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:px-6">
              <FileCheck2 className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">
                  Signed Compliance Certificate UK
                </h2>
                <p className="text-xs text-[#334155] mt-0.5 leading-relaxed">
                  Printed &amp; digital clearance sheet packed in every parcel
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:px-6">
              <Camera className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">Matte Finish Prop Money UK</h2>
                <p className="text-xs text-[#334155] mt-0.5 leading-relaxed">
                  Zero glare under ARRI softboxes for photography prop banknotes GBP
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 lg:pl-6">
              <Truck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-[#0F172A]">
                  UK Prop Cash Next Day Delivery
                </h2>
                <p className="text-xs text-[#334155] mt-0.5 leading-relaxed">
                  Plain unbranded cartons · Free UK courier on orders over £75
                </p>
              </div>
            </div>
          </div>
      </section>

      {/* 2. Featured Collection Grid + Interactive Category Index */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#047857]">
              Music Video Prop Cash UK · Theatre Stage Prop Money UK · TikTok &amp; Film
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
              Production-Ready Stacks &amp; Kits
            </h2>
          </div>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/shop");
            }}
            className="text-sm font-bold text-[#0F172A] hover:text-[#047857] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Browse All {PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Clean 5-Column Category Index Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 border border-slate-200 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-white">
          {FEATURED_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => onNavigate("/shop", { category: cat.category })}
              className="group text-left p-5 hover:bg-[#F8FAFC] transition-colors cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#475569] tabular-nums">
                    {cat.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-6 rounded-xs"
                    style={{ backgroundColor: cat.accentHex }}
                  />
                </div>
                <h3 className="font-display font-bold text-base text-[#0F172A] group-hover:text-[#047857] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#334155] leading-relaxed">{cat.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] group-hover:text-[#047857] transition-colors">
                <span>View Category</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>

        {/* Best-Selling Flagship Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <a
                href={`/shop/${product.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/shop/50-pound-prop-money-stack", { product });
                }}
                className="aspect-[4/3] w-full bg-[#F8FAFC] overflow-hidden block border-b border-slate-200"
              >
                <ProductVisual product={product} />
              </a>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#334155]">
                    <span className="font-medium">
                      {product.category} · {product.faceValueLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#0F172A] tabular-nums shrink-0">
                      <Star className="w-3.5 h-3.5 text-[#B45309] fill-[#F5C542]" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F172A] mt-1.5">
                    <a
                      href={`/shop/${product.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/shop/50-pound-prop-money-stack", { product });
                      }}
                      className="text-left hover:text-[#047857] transition-colors"
                    >
                      {product.shortName}
                    </a>
                  </h3>
                  <p className="text-xs text-[#1E293B] mt-1.5 line-clamp-2 leading-relaxed">
                    {product.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3.5 border-t border-slate-200">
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
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, 1)}
                    className="px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#047857] transition-colors cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Studio Lighting Proof & 3-Step Ordering Architecture */}
      <section className="bg-[#F8FAFC] border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-xs">
                <img
                  src={ONSET_IMAGE}
                  alt="Film production prop currency London crew lighting matte finish prop money UK under overhead softbox for 4K cinema camera"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold text-[#047857]">
                Tested for Photography Prop Banknotes GBP &amp; 4K Cinema
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
                Matte Finish Prop Money UK Built for Studio Lighting
              </h2>
              <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
                Real sterling polymer reflects harsh white hotspots under overhead softboxes.
                Whether you need prop money for TikTok videos UK or macro feature inserts, our
                120gsm uncoated cellulose stock keeps every Bank of Albion line razor-sharp on
                camera.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  Contact London Production Desk
                </a>
                <a
                  href="/shop/50-pound-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find((p) => p.slug === "50-pound-prop-money-stack"),
                    });
                  }}
                  className="px-5 py-2.5 rounded-lg border-2 border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors cursor-pointer"
                >
                  Inspect £50 Prop Money Stack
                </a>
              </div>
            </div>
          </div>

          {/* How Production Ordering Works (3 Editorial Steps) */}
          <div className="pt-10 border-t border-slate-200">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A] mb-6">
              How Production Ordering Works
            </h2>
            <div className="grid md:grid-cols-3 border border-slate-200 rounded-xl bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
              <div className="p-6 space-y-2">
                <p className="font-mono text-xs font-bold text-[#B45309]">01. Choose Denomination</p>
                <h3 className="font-display font-bold text-base text-[#0F172A]">
                  Single Sided Prop Pounds or Mixed Sets
                </h3>
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  Pick £10s for theatre stage prop money UK, £20 prop money stack UK bricks for
                  drama, or £50 prop money stack 100 notes for music video prop cash UK drops.
                </p>
              </div>
              <div className="p-6 space-y-2">
                <p className="font-mono text-xs font-bold text-[#B45309]">
                  02. Select Stack, Kit, or Aged Finish
                </p>
                <h3 className="font-display font-bold text-base text-[#0F172A]">
                  Briefcase Kits, Money Rain &amp; Distressing
                </h3>
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  Order a 1,000-note heist scene prop money kit, 2,000 loose money rain prop notes
                  UK, or request{" "}
                  <a
                    href="/bulk-orders"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/bulk-orders");
                    }}
                    className="underline underline-offset-2 text-[#0F172A] font-semibold hover:text-[#047857]"
                  >
                    aged distressed prop money UK
                  </a>{" "}
                  for period dramas.
                </p>
              </div>
              <div className="p-6 space-y-2">
                <p className="font-mono text-xs font-bold text-[#B45309]">
                  03. Next-Day Tracked Delivery to Set
                </p>
                <h3 className="font-display font-bold text-base text-[#0F172A]">
                  UK Prop Cash Next Day Delivery
                </h3>
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  Orders before 4:00 PM GMT ship same day to film production prop currency London
                  soundstages, Manchester shoots, and regional sets with signed compliance paperwork.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Production Testimonials & Legal Compliance Callout */}
      <section className="max-w-7xl mx-auto px-6 py-16 space-y-12">
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 shadow-2xs"
            >
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#047857]">{t.productionType}</p>
                <p className="text-sm text-[#1E293B] leading-relaxed">“{t.quote}”</p>
              </div>
              <footer className="pt-3.5 border-t border-slate-200">
                <p className="font-display font-bold text-sm text-[#0F172A]">{t.name}</p>
                <p className="text-xs text-[#334155] mt-0.5">
                  {t.role} · {t.company} · {t.city}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="bg-[#162238] text-white rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-sm">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#34D399]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Legal Fake Money for Film UK · Bank of England Compliant</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Bank of England Compliant Prop Money for Legitimate UK Shoots
            </h2>
            <p className="text-sm text-slate-100 leading-relaxed">
              Every stack is manufactured <strong className="text-white">25% smaller</strong> than
              genuine currency under Bank of England banknote reproduction rules film standards,
              printed on non-polymer matte paper under the fictional{" "}
              <strong className="text-[#FCD34D]">“Bank of Albion”</strong> authority, and stamped{" "}
              <strong className="text-white">SPECIMEN / PROP USE ONLY</strong> with a signed
              compliance certificate UK crews can carry on location.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/compliance"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/compliance");
              }}
              className="px-5 py-3 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors whitespace-nowrap cursor-pointer"
            >
              Read UK Legal Compliance Guide
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
