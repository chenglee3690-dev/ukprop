import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { CartItem } from "../types";
import { ProductVisual } from "./ProductVisual";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 75;
const STANDARD_COURIER_GBP = 6.95;

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout" | "confirmed">("cart");
  const [orderNumber, setOrderNumber] = useState("");

  // Checkout form state
  const [productionName, setProductionName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [deliveryPhone, setDeliveryPhone] = useState("");

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceGbp * item.quantity, 0);
  const discountRate = appliedPromo === "STUDIO10" ? 0.1 : 0;
  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const qualifiesFreeShipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost =
    items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_COURIER_GBP;
  const total = discountedSubtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const progressPercent = Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  function handleApplyPromo(e: FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "STUDIO10") {
      setAppliedPromo("STUDIO10");
      setPromoError(null);
    } else {
      setPromoError("Invalid code. Try STUDIO10 for 10% production discount.");
    }
  }

  function handleCompleteOrder(e: FormEvent) {
    e.preventDefault();
    const generated = `UPN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generated);
    setCheckoutStep("confirmed");
    onClearCart();
  }

  function handleCloseAndReset() {
    if (checkoutStep === "confirmed") {
      setCheckoutStep("cart");
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/60"
      role="dialog"
      aria-modal="true"
      aria-label="Production Shopping Cart"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-slate-200">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0F172A]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#0F172A]">
              {checkoutStep === "confirmed"
                ? "Order Confirmed"
                : checkoutStep === "checkout"
                  ? "Studio Dispatch Checkout"
                  : `Production Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close shopping cart"
            className="p-2 rounded-lg text-[#334155] hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Next-Day Shipping Progress Bar */}
        {checkoutStep === "cart" && (
          <div className="px-6 py-3.5 bg-[#F8FAFC] border-b border-slate-200">
            <div className="flex items-center justify-between text-xs font-semibold text-[#1E293B] mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                {qualifiesFreeShipping ? (
                  <span className="text-[#047857] font-bold">
                    Unlocked: Free Next-Day UK Tracked Courier
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums text-[#0F172A]">£{remainingForFreeShipping.toFixed(2)}</strong> for
                    Free Next-Day UK Courier
                  </span>
                )}
              </span>
              <span className="font-mono tabular-nums text-[#334155]">£75.00</span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#059669] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkoutStep === "confirmed" ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#10B981]/15 text-[#047857] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#0F172A]">
                Order #{orderNumber} Confirmed
              </h3>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                Discreet studio dispatch scheduled for <strong>{productionName || "Your Production"}</strong>{" "}
                ({postcode.toUpperCase() || "UK Mainland"}). A signed PDF Production Compliance
                Certificate has been attached to your confirmation email at{" "}
                <strong>{contactEmail}</strong>.
              </p>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-left text-xs text-[#1E293B] space-y-1.5">
                <p className="font-bold text-[#0F172A]">Included in Your Parcel:</p>
                <p>· Plain unbranded double-walled studio carton</p>
                <p>· Signed UK Prop Notes Section 18 Compliance Certificate</p>
                <p>· DPD / Royal Mail Tracked 24 consignment link</p>
              </div>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full py-3 px-4 rounded-lg bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#64748B] mx-auto" aria-hidden="true" />
              <p className="font-display font-bold text-base text-[#0F172A]">
                Your production bag is empty
              </p>
              <p className="text-sm text-[#334155]">
                Add £10, £20, or £50 Bank of Albion prop stacks, briefcase kits, or spare currency
                bands.
              </p>
            </div>
          ) : checkoutStep === "checkout" ? (
            <form id="studio-checkout-form" onSubmit={handleCompleteOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutStep("cart")}
                className="text-xs font-semibold text-[#334155] hover:text-[#047857] underline underline-offset-2 cursor-pointer"
              >
                Back to bag items
              </button>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Production Company / Full Name
                </label>
                <input
                  type="text"
                  required
                  value={productionName}
                  onChange={(e) => setProductionName(e.target.value)}
                  placeholder="e.g. Thameside Pictures / Callum Mercer"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Compliance Certificate Email
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="orders@production.co.uk"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">
                    UK Delivery Postcode
                  </label>
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="W1F 8HT"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] uppercase focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">
                    Set Contact Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={deliveryPhone}
                    onChange={(e) => setDeliveryPhone(e.target.value)}
                    placeholder="020 7946 0192"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Studio / Soundstage / Location Address
                </label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Stage 3 Reception, Pinewood Road, Iver"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-[#1E293B] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Demo Checkout Preview: No live card charge is processed. Submitting generates a
                  sample production dispatch confirmation.
                </span>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 pb-4 border-b border-slate-200 last:border-b-0"
                >
                  <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F8FAFC] shrink-0 border border-slate-200">
                    <ProductVisual
                      product={{
                        imageUrl: item.imageUrl,
                        imageAlt: item.name,
                        visualVariant: item.visualVariant,
                        shortName: item.name,
                        faceValueLabel: item.subtitle,
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] leading-snug line-clamp-2">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#334155] mt-0.5">{item.subtitle}</p>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center border border-slate-300 rounded-md bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 text-[#334155] hover:text-[#0F172A] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums font-bold text-[#0F172A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 text-[#334155] hover:text-[#0F172A] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold font-mono tabular-nums text-[#0F172A]">
                          £{(item.priceGbp * item.quantity).toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#475569] hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <label
                  htmlFor="promo-code-input"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  Production Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-3.5 h-3.5 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="promo-code-input"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="STUDIO10"
                      className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-[#0F172A] uppercase font-mono focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-xs text-[#047857] font-bold mt-1.5">
                    Applied {appliedPromo} (10% production discount active)
                  </p>
                )}
                {promoError && <p className="text-xs font-semibold text-red-700 mt-1.5">{promoError}</p>}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== "confirmed" && (
          <div className="border-t border-slate-200 bg-[#F8FAFC] px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1E293B]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums font-medium">£{subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#047857] font-bold">
                  <span>Promo (STUDIO10)</span>
                  <span className="font-mono tabular-nums">-£{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#1E293B]">
                <span>UK Tracked Next-Day Courier</span>
                <span className="font-mono tabular-nums font-medium">
                  {shippingCost === 0 ? "FREE" : `£${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-display font-bold text-base text-[#0F172A] pt-2 border-t border-slate-200">
                <span>Total (Inc. VAT)</span>
                <span className="font-mono tabular-nums">£{total.toFixed(2)}</span>
              </div>
            </div>

            {checkoutStep === "cart" ? (
              <button
                type="button"
                onClick={() => setCheckoutStep("checkout")}
                className="w-full py-3 px-5 rounded-lg bg-[#0F172A] text-white text-sm font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Proceed to Studio Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="studio-checkout-form"
                className="w-full py-3 px-5 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors cursor-pointer"
              >
                Confirm Dispatch Order (£{total.toFixed(2)})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
