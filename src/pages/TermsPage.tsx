import { FileCheck2, Scale, ShieldCheck } from "lucide-react";
import { PageRoute } from "../types";

interface TermsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const SECTIONS = [
  { id: "scope", title: "01. Company Information & Scope" },
  { id: "compliance", title: "02. Statutory Compliance & Lawful Use" },
  { id: "specifications", title: "03. Prop Banknote Specifications" },
  { id: "pricing", title: "04. Orders, Pricing & UK VAT" },
  { id: "delivery", title: "05. Dispatch, Delivery & Inspection" },
  { id: "custom", title: "06. Bespoke Printing & Aged Runs" },
  { id: "liability", title: "07. Liability & Governing Law" },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          Legal Notice · Effective 17 December 2026
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Terms &amp; Conditions of Sale
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          These Terms &amp; Conditions govern all purchases, bespoke art department commissions, and
          production trade accounts placed with <strong>UK Prop Notes Ltd</strong> via{" "}
          <span className="font-mono font-semibold text-sm text-[#0F172A]">ukpropnotes.co.uk</span>.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left Navigation Index */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <nav
            aria-label="Terms and Conditions sections"
            className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-3"
          >
            <p className="font-display font-bold text-sm text-[#0F172A]">Clause Directory</p>
            <ul className="space-y-2 text-xs font-medium text-[#1E293B]">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="hover:text-[#047857] hover:underline underline-offset-4 transition-colors"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="bg-[#162238] text-white rounded-2xl p-6 space-y-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#34D399]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Section 18 Lawful Prop Guarantee</span>
            </div>
            <p className="text-xs text-slate-100 leading-relaxed">
              All currency props supplied by UK Prop Notes strictly comply with Section 18 of the
              Forgery and Counterfeiting Act 1981 and Bank of England reproduction criteria.
            </p>
            <a
              href="/compliance"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/compliance");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FCD34D] hover:underline underline-offset-4"
            >
              <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Section 18 Compliance Guide</span>
            </a>
          </div>
        </aside>

        {/* Right Full Clauses */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 divide-y divide-slate-200 space-y-8">
          <section id="scope" className="space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              01. Company Information &amp; Scope
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              This storefront is operated by <strong>UK Prop Notes Ltd</strong>, dispatching from
              Unit 14, Park Royal Studio Park, London NW10 7SU, United Kingdom (contact desk:{" "}
              <span className="font-mono text-[#0F172A]">orders@ukpropnotes.co.uk</span>). By
              placing an order on ukpropnotes.co.uk, you confirm that you are at least 18 years of
              age or ordering on behalf of an authorised film, television, stage, photography, or
              event production company.
            </p>
          </section>

          <section id="compliance" className="pt-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#047857]">
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span>Mandatory Legal Undertaking</span>
            </div>
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              02. Statutory Compliance &amp; Lawful Use
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              All UK Prop Notes products are non-legal tender theatrical props supplied exclusively
              for film, television, music videos, theatre, photography, training demonstrations, and
              lawful private display.
            </p>
            <ul className="space-y-2 text-sm text-[#1E293B] list-disc pl-5">
              <li>
                You must never attempt to spend, tender, deposit, or pass any prop banknote as
                genuine Bank of England currency. Doing so is a criminal offence under the Forgery
                and Counterfeiting Act 1981.
              </li>
              <li>
                You must not alter, trim, glue together, or obscure the{" "}
                <strong>SPECIMEN</strong>, <strong>PROP USE ONLY</strong>, or{" "}
                <strong>Bank of Albion</strong> markings printed on any note.
              </li>
              <li>
                Location managers and prop masters are encouraged to retain the signed Compliance
                Certificate included in every parcel on set during public or exterior shoots.
              </li>
            </ul>
          </section>

          <section id="specifications" className="pt-8 space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              03. Prop Banknote Specifications
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              Every standard £10, £20, and £50 prop stack manufactured by UK Prop Notes is at least
              25% smaller than genuine Bank of England notes, printed on 120gsm uncoated matte
              cellulose paper, and omits all holograms, foil patches, and metallic threads. Minor
              ink-tone shifts (under 5%) may occur between print batches due to uncoated paper
              absorption.
            </p>
          </section>

          <section id="pricing" className="pt-8 space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              04. Orders, Pricing &amp; UK VAT
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              All prices displayed on ukpropnotes.co.uk are stated in Pounds Sterling (GBP) and
              include UK VAT at the prevailing rate unless explicitly quoted ex-VAT on a trade
              proforma invoice. Approved VAT-registered UK production houses may request Net-30
              purchase order terms via our{" "}
              <a
                href="/bulk-orders"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/bulk-orders");
                }}
                className="font-semibold text-[#0F172A] underline underline-offset-2"
              >
                Bulk Orders desk
              </a>
              .
            </p>
          </section>

          <section id="delivery" className="pt-8 space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              05. Dispatch, Delivery &amp; Inspection
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              In-stock orders confirmed before 4:00 PM GMT (Monday–Friday) dispatch the same
              working day from London NW10. Risk of loss passes to the buyer upon signed courier
              delivery. Please inspect consignments within 48 hours of arrival and review our full{" "}
              <a
                href="/shipping-returns"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/shipping-returns");
                }}
                className="font-semibold text-[#0F172A] underline underline-offset-2"
              >
                Shipping &amp; Returns Policy
              </a>
              .
            </p>
          </section>

          <section id="custom" className="pt-8 space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              06. Bespoke Printing &amp; Aged Runs
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              Custom fictional currency commissions, cast-portrait notes, and scenic aged/distressed
              treatments require written PDF proof sign-off prior to press setup. Bespoke runs and
              custom weathered props are exempt from standard 14-day change-of-mind cancellation
              once production commences, except where goods arrive defective.
            </p>
          </section>

          <section id="liability" className="pt-8 space-y-3">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              07. Liability &amp; Governing Law
            </h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              UK Prop Notes Ltd&apos;s maximum aggregate liability for any claim arising from an order
              shall not exceed the total purchase price paid for that consignment, except where
              liability cannot be excluded under UK statutory law. These Terms &amp; Conditions are
              governed by and construed in accordance with the laws of England and Wales, and any
              disputes are subject to the exclusive jurisdiction of the courts of England and
              Wales. For clarifications, please visit our{" "}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                className="font-semibold text-[#0F172A] underline underline-offset-2"
              >
                Contact page
              </a>{" "}
              or read our{" "}
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/privacy-policy");
                }}
                className="font-semibold text-[#0F172A] underline underline-offset-2"
              >
                Privacy Policy
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
