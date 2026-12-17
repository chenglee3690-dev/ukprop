import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  Layers,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { PageRoute, Product, ProductCategory } from "../types";
import { ProductVisual } from "../components/ProductVisual";

export type DenominationKeyRoute = "all" | "5" | "10" | "20" | "50";

interface DenominationsPageProps {
  activeDenom: DenominationKeyRoute;
  onNavigate: (route: PageRoute, options?: { category?: ProductCategory; product?: Product }) => void;
  onAddToCart: (product: Product, qty?: number) => void;
}

interface DenominationConfig {
  denom: "5" | "10" | "20" | "50";
  route: PageRoute;
  productSlug: string;
  navLabel: string;
  headline: string;
  toneName: string;
  accentHex: string;
  softSurfaceHex: string;
  showcaseImageUrl: string;
  showcaseImageAlt: string;
  useCaseHeadline: string;
  useCaseBody: string;
  cameraTips: string[];
}

export const DENOMINATION_CONFIGS: DenominationConfig[] = [
  {
    denom: "5",
    route: "/shop/5-pound-notes",
    productSlug: "5-pound-prop-money-stack",
    navLabel: "£5 Prop Notes",
    headline: "£5 Prop Notes — Teal-Blue Matte Banknote Stack",
    toneName: "Teal-Blue Series",
    accentHex: "#0284C7",
    softSurfaceHex: "#F0F9FF",
    showcaseImageUrl: "/src/assets/images/denom_five_pound_set_1797525542550.jpg",
    showcaseImageAlt: "Stack of legal UK 5 pound prop notes for film and TV",
    useCaseHeadline: "Best for Everyday Retail Scenes, Wallet Fillers & Extras",
    useCaseBody:
      "Teal-blue £5 prop notes add immediate realism to corner shop transactions, pub/café till drawers, wallet open shots, and background extra costume continuity where high-value £50s would look unnatural.",
    cameraTips: [
      "Balanced cyan-teal ink reads naturally under warm shopfront tungsten and fluorescent practicals.",
      "94mm × 49mm (25% smaller than genuine £5) slips smoothly inside actor bifold wallets without creasing.",
    ],
  },
  {
    denom: "10",
    route: "/shop/10-pound-notes",
    productSlug: "10-pound-prop-money-stack",
    navLabel: "£10 Prop Notes",
    headline: "£10 Prop Notes — Warm Copper-Brown Matte Stack",
    toneName: "Copper-Brown Series",
    accentHex: "#B45309",
    softSurfaceHex: "#FFFBEB",
    showcaseImageUrl: "/src/assets/images/denom_ten_pound_set_1797525544265.jpg",
    showcaseImageAlt: "Stack of legal UK 10 pound prop notes for film and TV",
    useCaseHeadline: "Best for Retail Counters, Theatre Stages & Period Drama",
    useCaseBody:
      "Warm copper-brown £10 prop notes offer unmistakably British banknote tones for cashier scenes, street-level dramatic hand-offs, theatre stage blocking, and mixed cash envelopes.",
    cameraTips: [
      "Rich orange-amber engraving avoids skin-tone muddy shifts in mid-shot dialogue coverage.",
      "Single-sided 120gsm uncoated finish prevents bright overhead stage follow-spot glare.",
    ],
  },
  {
    denom: "20",
    route: "/shop/20-pound-notes",
    productSlug: "20-pound-prop-money-stack",
    navLabel: "£20 Prop Notes",
    headline: "£20 Prop Notes — Violet-Purple Studio Close-Up Stack",
    toneName: "Violet-Purple Series",
    accentHex: "#6D28D9",
    softSurfaceHex: "#F5F3FF",
    showcaseImageUrl: "/src/assets/images/denom_twenty_pound_set_1797525543785.jpg",
    showcaseImageAlt: "Stack of legal UK 20 pound prop notes for film and TV",
    useCaseHeadline: "Best for 4K Studio Close-Ups, Drama Exchanges & Commercials",
    useCaseBody:
      "UK Britain's most recognised everyday denomination in crisp violet-purple, calibrated specifically for shallow-depth macro inserts, crime-drama envelopes, and tightly lit table swaps.",
    cameraTips: [
      "Crisp micro-line scrollwork holds detail on 4K–8K cinema sensors with zero polymer hotspot flare.",
      "Bound in an authentic £2,000 kraft currency band for believable table drops and counting shots.",
    ],
  },
  {
    denom: "50",
    route: "/shop/50-pound-notes",
    productSlug: "50-pound-prop-money-stack",
    navLabel: "£50 Prop Notes",
    headline: "£50 Prop Notes — Deep Burgundy Vault & Music Video Stack",
    toneName: "Deep Burgundy Series",
    accentHex: "#9F1239",
    softSurfaceHex: "#FFF1F2",
    showcaseImageUrl: "/src/assets/images/denom_fifty_pound_set_1797525544642.jpg",
    showcaseImageAlt: "Stack of legal UK 50 pound prop notes for film and TV",
    useCaseHeadline: "Best for Heist Briefcases, Club Scenes & Music Video Drops",
    useCaseBody:
      "Deep burgundy-red £50 prop notes deliver maximum visual prestige per frame—ideal for vault tables, open silver briefcases, high-stakes poker sets, and 120fps music video money drops.",
    cameraTips: [
      "High-contrast burgundy tone punches cleanly through moody club lighting, haze, and night exteriors.",
      "Available both as 100-note £5,000 banded bricks and 2,000-note anti-static Money Rain packs.",
    ],
  },
];

function DenominationSvgFallback({
  denom,
  accentHex,
  softSurfaceHex,
  toneName,
}: {
  denom: "5" | "10" | "20" | "50";
  accentHex: string;
  softSurfaceHex: string;
  toneName: string;
}) {
  return (
    <div
      className="w-full h-full flex items-center justify-center p-6"
      style={{ backgroundColor: softSurfaceHex }}
    >
      <svg viewBox="0 0 380 270" className="w-full h-full max-w-[360px]" aria-hidden="true">
        <rect x="34" y="64" width="290" height="145" rx="6" fill="#CBD5E1" />
        <rect x="28" y="56" width="290" height="145" rx="6" fill="#E2E8F0" />
        <rect
          x="22"
          y="48"
          width="290"
          height="145"
          rx="6"
          fill="#FFFFFF"
          stroke={accentHex}
          strokeWidth="2.5"
        />
        <rect
          x="32"
          y="58"
          width="270"
          height="125"
          rx="3"
          fill="none"
          stroke={accentHex}
          strokeWidth="0.9"
          strokeDasharray="4 3"
        />
        <rect x="136" y="47" width="64" height="147" fill={accentHex} />
        <text
          x="44"
          y="92"
          fontSize="30"
          fontWeight="800"
          fill={accentHex}
          fontFamily="Montserrat, sans-serif"
        >
          £{denom}
        </text>
        <text x="44" y="114" fontSize="11" fontWeight="700" fill="#0F172A">
          BANK OF ALBION
        </text>
        <text x="44" y="130" fontSize="9" fontWeight="600" fill="#475569">
          {toneName}
        </text>
        <text x="168" y="116" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
          100 NOTES
        </text>
        <text x="168" y="133" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FDE68A">
          25% REDUCED
        </text>
        <text
          x="252"
          y="150"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#B91C1C"
          transform="rotate(-14 252 150)"
        >
          SPECIMEN / PROP ONLY
        </text>
      </svg>
    </div>
  );
}

export function DenominationsPage({
  activeDenom,
  onNavigate,
  onAddToCart,
}: DenominationsPageProps) {
  const [qty, setQty] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setQty(1);
  }, [activeDenom]);

  const resolvedConfigs = DENOMINATION_CONFIGS.map((cfg) => ({
    ...cfg,
    product: PRODUCTS.find((p) => p.slug === cfg.productSlug)!,
  })).filter((c) => Boolean(c.product));

  const currentItem =
    activeDenom === "all"
      ? null
      : resolvedConfigs.find((item) => item.denom === activeDenom) ?? resolvedConfigs[0];

  const relatedCategoryProducts = currentItem
    ? PRODUCTS.filter(
        (p) => p.category === currentItem.product.category && p.id !== currentItem.product.id
      )
    : [];

  const fourStackTotal = resolvedConfigs.reduce((sum, item) => sum + item.product.priceGbp, 0);

  function handleAddAllFourStacks() {
    resolvedConfigs.forEach((item) => {
      onAddToCart(item.product, 1);
    });
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-10">
      {/* Quick Switcher Bar between £5, £10, £20, £50 & Overview */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Quick switch UK prop banknote denomination"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F5F9] border border-slate-200 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeDenom === "all"}
            onClick={() => onNavigate("/denominations")}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeDenom === "all"
                ? "bg-[#162238] text-white shadow-xs"
                : "text-[#1E293B] hover:text-[#0F172A] hover:bg-white"
            }`}
          >
            All 4 Notes
          </button>

          {resolvedConfigs.map((item) => {
            const isActive = activeDenom === item.denom;
            return (
              <button
                key={item.denom}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onNavigate(item.route)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#162238] text-white shadow-xs"
                    : "text-[#1E293B] hover:text-[#0F172A] hover:bg-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.accentHex }}
                />
                <span>{item.navLabel}</span>
              </button>
            );
          })}
        </div>

        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/shop", {
              category: currentItem ? currentItem.product.category : "All",
            });
          }}
          className="text-xs sm:text-sm font-bold text-[#0F172A] hover:text-[#047857] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>{currentItem ? `View in Shop (${currentItem.product.category})` : "Browse Full Shop"}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Dedicated Single-Denomination Page View */}
      {currentItem ? (
        <div className="space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left: Unique Denomination Product Image */}
            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-xs">
                {!failedImages[currentItem.denom] ? (
                  <img
                    src={currentItem.showcaseImageUrl}
                    alt={currentItem.showcaseImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [currentItem.denom]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <DenominationSvgFallback
                    denom={currentItem.denom}
                    accentHex={currentItem.accentHex}
                    softSurfaceHex={currentItem.softSurfaceHex}
                    toneName={currentItem.toneName}
                  />
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {currentItem.cameraTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex items-start gap-2.5 text-xs text-[#1E293B] leading-relaxed"
                  >
                    <Camera className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Denomination H1, Specs & Working Add to Cart */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#334155]">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: currentItem.accentHex }}
                  />
                  <span>{currentItem.toneName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#047857]">{currentItem.product.faceValueLabel}</span>
                </div>

                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] leading-tight">
                  {currentItem.headline}
                </h1>

                <div className="flex items-center gap-2 text-xs text-[#334155] pt-0.5">
                  <Star className="w-3.5 h-3.5 fill-[#F5C542] text-[#B45309]" aria-hidden="true" />
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {currentItem.product.rating.toFixed(1)}
                  </span>
                  <span>({currentItem.product.reviewCount} verified UK shoot reviews)</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#047857]">{currentItem.useCaseHeadline}</p>
                <p className="text-sm text-[#1E293B] leading-relaxed">{currentItem.useCaseBody}</p>
              </div>

              {/* Price & Quantity Add to Cart */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="font-mono tabular-nums font-extrabold text-3xl text-[#0F172A]">
                      £{currentItem.product.priceGbp.toFixed(2)}
                    </span>
                    <span className="text-xs text-[#334155] ml-2">
                      per 100-note banded stack
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#047857] inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>In Stock</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="inline-flex items-center justify-between border border-slate-300 rounded-lg bg-white px-2">
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease stack quantity"
                      className="p-2.5 text-[#334155] hover:text-[#0F172A] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="px-4 font-mono tabular-nums font-bold text-sm text-[#0F172A]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((prev) => prev + 1)}
                      aria-label="Increase stack quantity"
                      className="p-2.5 text-[#334155] hover:text-[#0F172A] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(currentItem.product, qty)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors shadow-xs cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      Add to Cart — £{(currentItem.product.priceGbp * qty).toFixed(2)}
                    </span>
                  </button>
                </div>
              </div>

              {/* Core Compliance & Material Specs */}
              <dl className="pt-4 border-t border-slate-200 space-y-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="font-bold text-[#0F172A] shrink-0">Scale Compliance</dt>
                  <dd className="text-[#1E293B] text-right font-mono tabular-nums">
                    {currentItem.product.specs.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-bold text-[#0F172A] shrink-0">Paper Stock</dt>
                  <dd className="text-[#1E293B] text-right">
                    120gsm matte anti-glare cardstock
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-bold text-[#0F172A] shrink-0">Legal Marking</dt>
                  <dd className="text-[#1E293B] text-right">
                    Marked “SPECIMEN / PROP USE ONLY”
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-bold text-[#0F172A] shrink-0">Pack Contents</dt>
                  <dd className="text-[#1E293B] text-right">{currentItem.product.specs.contents}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`/shop/${currentItem.product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/shop/50-pound-prop-money-stack", { product: currentItem.product });
                    }}
                    className="font-bold text-[#0F172A] hover:text-[#047857] underline underline-offset-4 cursor-pointer"
                  >
                    View Product in Shop
                  </a>
                  <a
                    href="/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/shop", { category: currentItem.product.category });
                    }}
                    className="font-bold text-[#047857] hover:text-[#0F172A] underline underline-offset-4 cursor-pointer"
                  >
                    Shop All {currentItem.product.category}
                  </a>
                </div>
                <a
                  href="/compliance"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/compliance");
                  }}
                  className="inline-flex items-center gap-1 font-bold text-[#047857] hover:underline"
                >
                  <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Section 18 Certificate</span>
                </a>
              </div>
            </div>
          </div>

          {/* Companion Products in this Denomination Category (e.g. Money Rain £50s) */}
          {relatedCategoryProducts.length > 0 && (
            <div className="pt-8 border-t border-slate-200 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-xl text-[#0F172A]">
                  More in {currentItem.product.category}
                </h2>
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/shop", { category: currentItem.product.category });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857] hover:text-[#0F172A]"
                >
                  <span>Shop All {currentItem.product.category}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedCategoryProducts.map((rel) => (
                  <article
                    key={rel.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col shadow-2xs"
                  >
                    <a
                      href={`/shop/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/shop/50-pound-prop-money-stack", { product: rel });
                      }}
                      className="aspect-[4/3] w-full bg-[#F8FAFC] overflow-hidden block border-b border-slate-200"
                    >
                      <ProductVisual product={rel} />
                    </a>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-xs font-medium text-[#334155]">
                          {rel.category} · {rel.faceValueLabel}
                        </p>
                        <h3 className="font-display font-bold text-base text-[#0F172A] mt-1">
                          <a
                            href={`/shop/${rel.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate("/shop/50-pound-prop-money-stack", { product: rel });
                            }}
                            className="hover:text-[#047857] transition-colors"
                          >
                            {rel.name}
                          </a>
                        </h3>
                        <p className="text-xs text-[#1E293B] mt-1.5 leading-relaxed line-clamp-2">
                          {rel.summary}
                        </p>
                      </div>
                      <div className="space-y-3 pt-3 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                          <span className="font-mono tabular-nums font-bold text-base text-[#0F172A]">
                            £{rel.priceGbp.toFixed(2)}
                          </span>
                          <a
                            href="/shop"
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate("/shop", { category: rel.category });
                            }}
                            className="text-xs font-bold text-[#047857] hover:underline"
                          >
                            View in Shop
                          </a>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <a
                            href={`/shop/${rel.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate("/shop/50-pound-prop-money-stack", { product: rel });
                            }}
                            className="py-2 px-3 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors text-center"
                          >
                            View Specs
                          </a>
                          <button
                            type="button"
                            onClick={() => onAddToCart(rel, 1)}
                            className="py-2 px-3 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#047857] transition-colors cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Overview Grid for All 4 Denominations (/denominations) */
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#047857]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Complete UK Prop Currency Lineup · 25% Reduced Bank of England Scale</span>
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
                All Four UK Prop Banknotes: £5, £10, £20 &amp; £50 Notes
              </h1>
              <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
                Compare every legal UK prop denomination side by side—from £5 teal retail fillers
                and £10 copper stage notes up to £20 violet drama stacks and £50 burgundy vault
                bricks. Select any denomination to inspect full studio specs or add straight to your
                production bag.
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center gap-4 shrink-0">
              <div>
                <p className="text-xs font-bold text-[#047857]">4-Denomination Starter Pack</p>
                <p className="text-sm font-display font-bold text-[#0F172A] mt-0.5">
                  100× £5, £10, £20 &amp; £50 (400 Notes)
                </p>
                <p className="text-xs text-[#334155] font-mono tabular-nums mt-0.5">
                  £8,500 prop face value · £{fourStackTotal.toFixed(2)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/shop", { category: "Mixed Bundles" });
                  }}
                  className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors whitespace-nowrap"
                >
                  Shop Bundles
                </a>
                <button
                  type="button"
                  onClick={handleAddAllFourStacks}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5C542] text-[#0F172A] text-xs font-bold hover:bg-[#FCD34D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add All 4 Stacks</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {resolvedConfigs.map((item) => (
              <article
                key={item.product.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow"
              >
                <a
                  href={`/shop/${item.product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/shop/50-pound-prop-money-stack", { product: item.product });
                  }}
                  className="aspect-[4/3] w-full bg-[#F8FAFC] overflow-hidden block border-b border-slate-200"
                >
                  {!failedImages[item.denom] ? (
                    <img
                      src={item.showcaseImageUrl}
                      alt={item.showcaseImageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.denom]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <DenominationSvgFallback
                      denom={item.denom}
                      accentHex={item.accentHex}
                      softSurfaceHex={item.softSurfaceHex}
                      toneName={item.toneName}
                    />
                  )}
                </a>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <a
                        href="/shop"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/shop", { category: item.product.category });
                        }}
                        className="flex items-center gap-2 text-xs font-bold text-[#334155] hover:text-[#047857]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.accentHex }}
                        />
                        <span>{item.navLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.toneName}</span>
                      </a>
                      <span className="font-mono text-xs font-bold text-[#047857] tabular-nums">
                        {item.product.faceValueLabel}
                      </span>
                    </div>

                    <h2 className="font-display font-extrabold text-xl text-[#0F172A]">
                      <a
                        href={`/shop/${item.product.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/shop/50-pound-prop-money-stack", { product: item.product });
                        }}
                        className="hover:text-[#047857] transition-colors"
                      >
                        {item.product.name}
                      </a>
                    </h2>

                    <p className="text-sm text-[#1E293B] leading-relaxed">{item.useCaseBody}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                    <div>
                      <span className="font-mono tabular-nums font-extrabold text-xl text-[#0F172A]">
                        £{item.product.priceGbp.toFixed(2)}
                      </span>
                      <span className="text-xs text-[#334155] ml-2">per 100-note stack</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href="/shop"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate("/shop", { category: item.product.category });
                        }}
                        className="px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors whitespace-nowrap"
                      >
                        Shop {item.product.category}
                      </a>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item.product, 1)}
                        className="px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#047857] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="bg-[#162238] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
                <h2 className="font-display font-bold text-base">
                  Quick Denomination Dimension &amp; Colour Matrix
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#34D399] inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Every denomination ships with signed Compliance Certificate UK</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-[#0F172A]">
                    <th className="py-3.5 px-5 font-bold">Denomination</th>
                    <th className="py-3.5 px-5 font-bold">Prop Size (25% Smaller)</th>
                    <th className="py-3.5 px-5 font-bold">Genuine BoE Size</th>
                    <th className="py-3.5 px-5 font-bold">Stack Face Value</th>
                    <th className="py-3.5 px-5 font-bold text-right">Stack Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[#1E293B]">
                  {resolvedConfigs.map((item) => (
                    <tr key={item.denom} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="py-3.5 px-5 font-display font-bold text-[#0F172A]">
                        <a
                          href={`/shop/${item.product.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate("/shop/50-pound-prop-money-stack", {
                              product: item.product,
                            });
                          }}
                          className="inline-flex items-center gap-2 hover:text-[#047857]"
                        >
                          <span
                            aria-hidden="true"
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: item.accentHex }}
                          />
                          <span>{item.navLabel}</span>
                        </a>
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums">
                        {item.product.specs.dimensions}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums text-[#334155]">
                        {item.product.specs.genuineComparison}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums font-semibold text-[#047857]">
                        {item.product.faceValueLabel}
                      </td>
                      <td className="py-3.5 px-5 font-mono tabular-nums font-bold text-[#0F172A] text-right">
                        <a
                          href="/shop"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate("/shop", { category: item.product.category });
                          }}
                          className="hover:text-[#047857] underline underline-offset-2"
                        >
                          £{item.product.priceGbp.toFixed(2)}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
