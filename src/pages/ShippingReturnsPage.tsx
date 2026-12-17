import { useState } from "react";
import { Check, Clock, PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { PageRoute } from "../types";

interface ShippingReturnsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COURIER_TIERS = [
  {
    service: "UK Tracked 24 Next-Day Courier",
    cutoff: "Mon–Fri before 4:00 PM GMT",
    eta: "Next working day",
    cost: "£6.95 (FREE over £75.00)",
  },
  {
    service: "Pre-10:30 AM Location Guarantee",
    cutoff: "Mon–Fri before 3:30 PM GMT",
    eta: "Next working day by 10:30 AM",
    cost: "£14.95",
  },
  {
    service: "Saturday Morning Call-Sheet Courier",
    cutoff: "Friday before 3:30 PM GMT",
    eta: "Saturday 08:00–12:00",
    cost: "£16.50",
  },
  {
    service: "London Studio Same-Day Van / Bike",
    cutoff: "Mon–Fri before 2:00 PM GMT",
    eta: "Within 3 hours (M25, Pinewood, Leavesden, Elstree)",
    cost: "From £24.00",
  },
];

export function ShippingReturnsPage({ onNavigate }: ShippingReturnsPageProps) {
  const [orderValue, setOrderValue] = useState("85");
  const [orderedBeforeCutoff, setOrderedBeforeCutoff] = useState(true);

  const numericValue = Math.max(0, Number.parseFloat(orderValue) || 0);
  const qualifiesFreeShipping = numericValue >= 75;
  const remainingForFree = Math.max(0, 75 - numericValue);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          London NW10 Dispatch Hub · UK Tracked 24 &amp; Studio Couriers
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Shipping &amp; Returns Policy
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          UK Prop Notes dispatches every in-stock order in plain, unbranded outer cartons direct from
          our Park Royal London warehouse with a signed Section 18 Compliance Certificate inside.
        </p>
      </header>

      {/* Interactive Dispatch & Free Courier Checker */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold text-[#B45309]">
            <Truck className="w-4 h-4" aria-hidden="true" />
            <span>UK Courier Rate Table</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-[#0F172A]">
            UK Delivery Services &amp; Cut-Off Times
          </h2>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#162238] text-white text-xs">
                  <th className="py-3.5 px-4 font-display font-semibold">Courier Service</th>
                  <th className="py-3.5 px-4 font-display font-semibold">Order Cut-Off</th>
                  <th className="py-3.5 px-4 font-display font-semibold">Delivery Window</th>
                  <th className="py-3.5 px-4 font-display font-semibold text-[#FCD34D]">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COURIER_TIERS.map((tier) => (
                  <tr key={tier.service} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4 font-bold text-[#0F172A]">{tier.service}</td>
                    <td className="py-3.5 px-4 text-[#334155] tabular-nums">{tier.cutoff}</td>
                    <td className="py-3.5 px-4 text-[#1E293B]">{tier.eta}</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums font-bold text-[#0F172A] whitespace-nowrap">
                      {tier.cost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#334155] leading-relaxed">
            Highlands, Islands, and Northern Ireland tracked parcels typically arrive within 48 hours.
            Need an urgent production run directly to Pinewood, Leavesden, Elstree, or Salford?
            Message our{" "}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/contact");
              }}
              className="font-bold text-[#0F172A] underline underline-offset-2 hover:text-[#047857]"
            >
              Same-Day Dispatch Desk
            </a>
            .
          </p>
        </div>

        {/* Interactive Eligibility Estimator */}
        <aside className="lg:col-span-5 bg-[#162238] text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-[#FCD34D]">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>Dispatch Estimator</span>
          </div>
          <h2 className="font-display font-bold text-xl">
            Check Your Delivery &amp; Free Courier Status
          </h2>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="shipping-basket-input"
                className="block text-xs font-semibold text-slate-100 mb-1.5"
              >
                Estimated Basket Subtotal (GBP)
              </label>
              <input
                id="shipping-basket-input"
                type="number"
                min={0}
                step="5"
                value={orderValue}
                onChange={(e) => setOrderValue(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-[#0F172A] px-3.5 py-2.5 text-sm font-mono tabular-nums text-white focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOrderedBeforeCutoff(true)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  orderedBeforeCutoff
                    ? "bg-[#F5C542] text-[#0F172A] border-[#F5C542]"
                    : "border-slate-600 text-slate-100 hover:border-slate-400"
                }`}
              >
                Before 4:00 PM GMT
              </button>
              <button
                type="button"
                onClick={() => setOrderedBeforeCutoff(false)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  !orderedBeforeCutoff
                    ? "bg-[#F5C542] text-[#0F172A] border-[#F5C542]"
                    : "border-slate-600 text-slate-100 hover:border-slate-400"
                }`}
              >
                After 4:00 PM GMT
              </button>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-200">UK Tracked 24 Fee</span>
              <span className="font-mono tabular-nums font-bold text-[#34D399]">
                {qualifiesFreeShipping ? "FREE (£0.00)" : "£6.95"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-200">Dispatch Schedule</span>
              <span className="font-bold text-white">
                {orderedBeforeCutoff ? "Leaves London Today" : "Leaves Next Working Day"}
              </span>
            </div>
            {!qualifiesFreeShipping && (
              <p className="text-slate-100 pt-1">
                Add <strong className="text-[#FCD34D] font-mono">£{remainingForFree.toFixed(2)}</strong>{" "}
                more to qualify for free next-day UK courier delivery.
              </p>
            )}
          </div>

          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/shop");
            }}
            className="block text-center w-full py-3 px-4 rounded-lg bg-[#F5C542] text-[#0F172A] text-xs font-bold hover:bg-[#FCD34D] transition-colors"
          >
            Browse In-Stock Prop Stacks
          </a>
        </aside>
      </section>

      {/* Discreet Packaging & Returns Rules */}
      <section className="grid md:grid-cols-2 gap-8">
        <article className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#047857]">
            <PackageCheck className="w-4 h-4" aria-hidden="true" />
            <span>Discreet Outer Cartons</span>
          </div>
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            Packaging &amp; On-Set Compliance Paperwork
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Whether shipping to a residential address or a busy studio loading bay, outer labels
            carry only neutral logistics wording (&ldquo;UPN Studio Props&rdquo;) with zero cash
            references visible externally. Inside every parcel, you receive:
          </p>
          <ul className="space-y-2 text-sm text-[#1E293B]">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Factory-banded stacks wrapped in protective moisture-barrier film.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Printed and signed UK Prop Notes Section 18 Compliance Certificate.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Itemised UK VAT production invoice for line producers.</span>
            </li>
          </ul>
        </article>

        <article className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#B45309]">
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>14-Day Studio Return Policy</span>
          </div>
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            Returns, Exchanges &amp; Damaged Parcels
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Unused, factory-sealed stacks may be returned within <strong>14 calendar days</strong>{" "}
            of delivery for a full refund or denomination swap. Please note:
          </p>
          <ul className="space-y-2 text-sm text-[#1E293B]">
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A]">Unopened condition:</strong> Original currency bands and shrink sleeves must
                remain intact for hygiene and count verification.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="text-[#0F172A]">Exempt items:</strong> Loose unbanded Money Rain sacks once opened, scenic
                aged/distressed runs, and bespoke printed notes are non-returnable unless faulty.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                To initiate an RMA label or report transit damage, email{" "}
                <span className="font-mono font-semibold text-[#0F172A]">orders@ukpropnotes.co.uk</span> within 48
                hours with your order reference.
              </span>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}
