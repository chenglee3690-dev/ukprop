import { FormEvent, useState } from "react";
import { CheckCircle2, Film, Layers, MessageCircle, ShieldCheck, Wand2 } from "lucide-react";
import { PageRoute } from "../types";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface BulkOrdersPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function BulkOrdersPage({ onNavigate }: BulkOrdersPageProps) {
  const [companyName, setCompanyName] = useState("");
  const [shootDate, setShootDate] = useState("");
  const [denominations, setDenominations] = useState<string[]>(["£50", "£20"]);
  const [quantity, setQuantity] = useState("25");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [agedFinish, setAgedFinish] = useState(false);
  const [bespokeDesign, setBespokeDesign] = useState(false);
  const [notes, setNotes] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function toggleDenom(denom: string) {
    setDenominations((prev) =>
      prev.includes(denom) ? prev.filter((d) => d !== denom) : [...prev, denom]
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setValidationError(null);

    if (!companyName.trim() || !shootDate || !email.trim() || !postcode.trim()) {
      setValidationError("Please complete all required production and delivery fields.");
      return;
    }
    if (denominations.length === 0) {
      setValidationError("Select at least one required denomination.");
      return;
    }
    const ukPostcodePattern = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
    if (!ukPostcodePattern.test(postcode.trim())) {
      setValidationError("Please enter a valid UK delivery postcode (e.g. UB0 0NH or M50 2EQ).");
      return;
    }

    setSubmittedRef(`QUOTE-${Math.floor(10000 + Math.random() * 90000)}`);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          TV Production Currency Props UK · London & Manchester Studio Desk
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Bulk Prop Money Supplier UK & Bespoke Fictional Currency Printing
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          From <strong>London film prop money hire and buy</strong> packages at Pinewood and
          Leavesden to <strong>Manchester music video prop cash</strong> drops and{" "}
          <strong>TV production currency props UK</strong>, we deliver custom vault quantities,{" "}
          <strong>aged distressed prop money UK</strong>, and{" "}
          <strong>bespoke fictional currency printing UK</strong> nationwide.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Request-a-Quote Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
          {submittedRef ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#10B981]/15 text-[#047857] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#0F172A]">
                Production Quote Request Received ({submittedRef})
              </h2>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                Thank you, <strong>{companyName}</strong>. Our London studio desk has logged your
                request for <strong>{quantity} stacks</strong> ({denominations.join(", ")}) for
                your <strong>{shootDate}</strong> shoot date (delivery to{" "}
                <strong>{postcode.toUpperCase()}</strong>). Expect an itemised trade quote and PO
                invoice at <strong>{email}</strong> within 2 business hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-4 py-2.5 rounded-lg border-2 border-slate-300 text-xs font-bold text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
              >
                Submit Another Production Brief
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="font-display font-bold text-xl text-[#0F172A]">
                Request Bulk or Custom Production Quote
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prod-company"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    Production Company Name *
                  </label>
                  <input
                    id="prod-company"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Britannia Film Productions Ltd"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="shoot-date"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    First Shoot / Call Sheet Date *
                  </label>
                  <input
                    id="shoot-date"
                    type="date"
                    required
                    value={shootDate}
                    onChange={(e) => setShootDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#0F172A] mb-1.5">
                  Required Denominations *
                </span>
                <div className="flex flex-wrap gap-2">
                  {["£5", "£10", "£20", "£50", "Bespoke Fictional"].map((denom) => {
                    const active = denominations.includes(denom);
                    return (
                      <button
                        key={denom}
                        type="button"
                        onClick={() => toggleDenom(denom)}
                        className={`px-3.5 py-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#0F172A] text-white border-[#0F172A]"
                            : "bg-white text-[#1E293B] border-slate-300 hover:border-[#0F172A]"
                        }`}
                      >
                        {denom}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="stack-qty"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    Quantity (100-Note Stacks) *
                  </label>
                  <input
                    id="stack-qty"
                    type="number"
                    min={5}
                    max={5000}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="prod-email"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    Production Email *
                  </label>
                  <input
                    id="prod-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="artdept@studio.co.uk"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-postcode"
                    className="block text-xs font-bold text-[#0F172A] mb-1.5"
                  >
                    UK Delivery Postcode *
                  </label>
                  <input
                    id="delivery-postcode"
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="SL0 0NH"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm uppercase text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
              </div>

              {/* Specialist Finishing Options */}
              <div className="space-y-2.5 pt-2">
                <span className="block text-xs font-bold text-[#0F172A]">
                  Specialist Art Department Services
                </span>

                <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 cursor-pointer hover:border-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={agedFinish}
                    onChange={(e) => setAgedFinish(e.target.checked)}
                    className="mt-0.5 accent-[#0F172A] cursor-pointer"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-[#0F172A]">
                      Aged Distressed Prop Money UK (Scenic Breakdown)
                    </span>
                    <p className="text-[#334155] mt-0.5">
                      Hand-creased, circulated, or lightly weathered stacks for gritty street dramas
                      and period shoots
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 cursor-pointer hover:border-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={bespokeDesign}
                    onChange={(e) => setBespokeDesign(e.target.checked)}
                    className="mt-0.5 accent-[#0F172A] cursor-pointer"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-[#0F172A]">
                      Bespoke Fictional Currency Printing UK & Cast Portraits
                    </span>
                    <p className="text-[#334155] mt-0.5">
                      Custom issuing authority name, fictional cast portraits, or period/sci-fi
                      denominations (5-day lead time)
                    </p>
                  </div>
                </label>
              </div>

              <div>
                <label
                  htmlFor="prod-notes"
                  className="block text-xs font-bold text-[#0F172A] mb-1.5"
                >
                  Briefcase Dimensions, Vault Specs, or PO Details
                </label>
                <textarea
                  id="prod-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us if you need Manchester music video prop cash drops, London film prop money hire and buy options, or blank vault filler bricks..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-bold text-red-700">
                  {validationError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors cursor-pointer shadow-xs"
              >
                Submit Production Quote Request
              </button>
            </form>
          )}
        </div>

        {/* Right: Trade Tier Overview & Support */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#162238] text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="font-display font-bold text-xl">
              Bulk Prop Money Supplier UK Trade Tiers
            </h2>
            <div className="divide-y divide-slate-700 text-sm">
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-100">20 – 49 Stacks (2,000–4,900 Notes)</span>
                <span className="font-mono font-bold text-[#FCD34D]">20% Off</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-100">50 – 199 Stacks (5,000–19,900 Notes)</span>
                <span className="font-mono font-bold text-[#FCD34D]">32% Off</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-slate-100">200+ Stacks (TV & Feature Runs)</span>
                <span className="font-mono font-bold text-[#34D399]">Custom Rate</span>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              Net-30 production purchase orders accepted from VAT-registered TV production currency
              props UK departments, music labels, and commercial agencies.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold text-[#B45309]">
              <Wand2 className="w-4 h-4" aria-hidden="true" />
              <span>Bespoke Fictional Currency Printing UK</span>
            </div>
            <h3 className="font-display font-bold text-lg text-[#0F172A]">
              Speak With Our London Art Department Desk
            </h3>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              Need NDA-protected custom proofs, script-specific denominations, or same-day courier
              dispatch to Pinewood or Leavesden? Message our London desk directly.
            </p>
            <div className="space-y-2.5">
              <a
                href={getWhatsAppUrl("Hello UK Prop Notes, I would like a bulk or custom production quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#047857] text-white text-xs font-bold hover:bg-[#065F46] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp Desk</span>
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                className="block text-center w-full py-2.5 px-4 rounded-lg border-2 border-[#0F172A] text-xs font-bold text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors"
              >
                Contact Production Support
              </a>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-3 text-xs text-[#1E293B]">
            <div className="flex items-center gap-2 font-bold text-[#0F172A]">
              <Film className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>London Film Prop Money Hire and Buy Desk (Same-Day NW10)</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#0F172A]">
              <Layers className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>Manchester Music Video Prop Cash & UK Tracked 24 Dispatch</span>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#0F172A]">
              <ShieldCheck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
              <span>
                <a
                  href="/compliance"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("/compliance");
                  }}
                  className="underline underline-offset-2 hover:text-[#047857]"
                >
                  Signed Prop Money Compliance Certificate UK
                </a>{" "}
                Included
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
