import { useState } from "react";
import {
  Check,
  FileCheck2,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { PageRoute, Product } from "../types";
import { ProductVisual } from "../components/ProductVisual";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (route: PageRoute, options?: { product?: Product }) => void;
  onAddToCart: (product: Product, qty?: number) => void;
}

export function ProductDetailPage({
  product,
  onNavigate,
  onAddToCart,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [includeCertificate, setIncludeCertificate] = useState(true);
  const [activeTab, setActiveTab] = useState<"specs" | "compliance" | "shipping">("specs");

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  function handleBuyNow() {
    onAddToCart(product, quantity);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#334155] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="hover:text-[#0F172A]"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/shop");
          }}
          className="hover:text-[#0F172A]"
        >
          Buy Prop Pounds UK
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#0F172A] font-bold">{product.shortName}</span>
      </nav>

      {/* Main Contiguous Purchase Grid */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Zoomable Studio Gallery */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xs">
            <div
              className={`w-full h-full transition-transform duration-200 ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((prev) => !prev)}
            >
              <ProductVisual product={product} />
            </div>

            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? "Zoom out product photo" : "Zoom in product photo"}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zoom 1.5x</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs text-[#1E293B]">
            <span>
              Click image to inspect matte finish prop money UK fibres and SPECIMEN markings
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(`Hello UK Prop Notes, I have a question about ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#047857] hover:underline underline-offset-2"
              >
                Chat on WhatsApp
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                className="inline-flex items-center gap-1.5 font-bold text-[#0F172A] hover:text-[#047857]"
              >
                <ShieldCheck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <span>Contact Production Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#334155]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.faceValueLabel}</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] leading-tight">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-mono tabular-nums font-extrabold text-2xl text-[#0F172A]">
                £{product.priceGbp.toFixed(2)}
              </span>
              {product.compareAtGbp && (
                <span className="font-mono tabular-nums text-sm text-[#475569] line-through">
                  £{product.compareAtGbp.toFixed(2)}
                </span>
              )}
              <span className="text-xs font-medium text-[#334155]">Inc. UK VAT</span>
            </div>
            <p className="text-xs font-bold text-[#047857] pt-1">
              In Stock – UK Prop Cash Next Day Delivery (Order Before 4:00 PM GMT)
            </p>
          </div>

          <p className="text-sm text-[#1E293B] leading-relaxed">{product.summary}</p>

          {/* Production Options */}
          <div className="space-y-2.5 pt-2 border-t border-slate-200">
            <p className="text-xs font-bold text-[#0F172A]">Production Add-Ons</p>

            <label className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 cursor-pointer hover:border-[#0F172A]">
              <input
                type="checkbox"
                checked={includeCertificate}
                onChange={(e) => setIncludeCertificate(e.target.checked)}
                className="mt-0.5 accent-[#0F172A] cursor-pointer"
              />
              <div className="flex-1 text-xs">
                <span className="font-bold text-[#0F172A]">
                  Include Prop Money Compliance Certificate UK (Free)
                </span>
                <p className="text-[#334155] mt-0.5">
                  Section 18 Forgery & Counterfeiting Act 1981 confirmation for location managers
                </p>
              </div>
            </label>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-[#1E293B] hover:text-[#0F172A] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-4 font-mono tabular-nums text-sm font-bold text-[#0F172A]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="p-3 text-[#1E293B] hover:text-[#0F172A] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 py-3.5 px-6 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors cursor-pointer shadow-xs"
            >
              Add to Cart — £{(product.priceGbp * quantity).toFixed(2)}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs font-medium text-[#1E293B]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Bank of England Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
              <span>Free Next-Day Over £75</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabbed Specifications, Legal Compliance, Shipping */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
        <div
          role="tablist"
          aria-label="Product technical and legal details"
          className="flex flex-wrap border-b border-slate-200 bg-[#F8FAFC] px-6 gap-6"
        >
          {[
            { id: "specs", label: "Technical Specifications" },
            { id: "compliance", label: "UK Legal Compliance" },
            { id: "shipping", label: "Shipping & Returns" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id as "specs" | "compliance" | "shipping")}
              className={`py-4 text-sm font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? "border-[#059669] text-[#0F172A]"
                  : "border-transparent text-[#334155] hover:text-[#0F172A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 lg:p-8">
          {activeTab === "specs" && (
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
              <div>
                <dt className="text-xs font-bold text-[#334155]">Prop Dimensions</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">{product.specs.dimensions}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#334155]">Genuine Banknote Reference</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">
                  {product.specs.genuineComparison}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#334155]">Paper GSM & Finish</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">{product.specs.paperStock}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#334155]">4K Camera Lighting</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">{product.specs.cameraFinish}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#334155]">Compliance Markings</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">{product.specs.markings}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#334155]">Pack Contents</dt>
                <dd className="mt-1 font-semibold text-[#0F172A]">{product.specs.contents}</dd>
              </div>
            </dl>
          )}

          {activeTab === "compliance" && (
            <div className="space-y-4 text-sm text-[#1E293B] leading-relaxed max-w-3xl">
              <div className="flex items-center gap-2 text-[#047857] font-bold">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>Bank of England Banknote Reproduction Rules Film Summary</span>
              </div>
              <p>
                Under Section 18 of the Forgery and Counterfeiting Act 1981 and Bank of England
                reproduction criteria, legal fake money for film UK must never be passable as legal
                tender. Every realistic British prop banknote stack from UK Prop Notes includes:
              </p>
              <ul className="space-y-2">
                {[
                  "At least 25% smaller physical dimensions than genuine sterling polymer notes.",
                  "Matte finish prop money UK printed on uncoated 120gsm paper with no holograms or metallic threads.",
                  "Fictional 'Bank of Albion' issuing authority and fictional portraits/serials.",
                  "Unmistakable 'SPECIMEN' and 'PROP USE ONLY' markings visible to camera and inspection.",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                <a
                  href="/compliance"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/compliance");
                  }}
                  className="font-bold text-[#0F172A] underline underline-offset-2 hover:text-[#047857]"
                >
                  Read our full Bank of England compliant prop money guide
                </a>
                .
              </p>
            </div>
          )}

          {activeTab === "shipping" && (
            <div className="space-y-4 text-sm text-[#1E293B] leading-relaxed max-w-3xl">
              <p>
                <strong className="text-[#0F172A]">UK Prop Cash Next Day Delivery:</strong> All orders confirmed before 4:00 PM
                GMT Monday–Friday leave our London warehouse the same afternoon.
              </p>
              <p>
                <strong className="text-[#0F172A]">Courier Options:</strong> Standard UK Tracked 24 is £6.95, or{" "}
                <strong className="text-[#0F172A]">FREE on orders over £75.00</strong>. Every parcel ships in plain, unbranded
                outer cartons with a printed prop money compliance certificate UK inside.
              </p>
              <p>
                <strong className="text-[#0F172A]">Returns:</strong> Unopened, unbanded stacks may be returned within 14 days
                for a full refund. Custom aged/distressed or bespoke printed runs are non-returnable.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="space-y-5">
        <h2 className="font-display font-bold text-xl text-[#0F172A]">
          Complete Your Scene Dressing
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {relatedProducts.map((rel) => (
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
                className="aspect-[4/3] w-full bg-slate-100 overflow-hidden block"
              >
                <ProductVisual product={rel} />
              </a>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-sm text-[#0F172A]">
                    <a
                      href={`/shop/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate("/shop/50-pound-prop-money-stack", { product: rel });
                      }}
                      className="text-left hover:underline"
                    >
                      {rel.shortName}
                    </a>
                  </h3>
                  <p className="font-mono tabular-nums text-xs font-semibold text-[#1E293B] mt-0.5">
                    £{rel.priceGbp.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(rel, 1)}
                  className="px-3.5 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] cursor-pointer shrink-0"
                >
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
