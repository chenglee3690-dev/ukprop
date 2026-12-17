import { useState } from "react";
import { ArrowRight, ChevronDown, Download, FileCheck2, Printer, ShieldCheck } from "lucide-react";
import { COMPARISON_ROWS, COMPLIANCE_FAQS, PRODUCTS } from "../data/catalog";
import { PageRoute, Product } from "../types";

interface CompliancePageProps {
  onNavigate: (route: PageRoute, options?: { product?: Product }) => void;
}

export function CompliancePage({ onNavigate }: CompliancePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(COMPLIANCE_FAQS[0].id);
  const [certCompany, setCertCompany] = useState("Thameside Pictures Ltd");
  const [certProduction, setCertProduction] = useState("Docklands Heist (Feature Shoot)");

  function navigateToProductSlug(slug?: string) {
    if (!slug) {
      onNavigate("/shop");
      return;
    }
    const found = PRODUCTS.find((p) => p.slug === slug);
    onNavigate("/shop/50-pound-prop-money-stack", { product: found });
  }

  function handleDownloadCertificate() {
    const certText = [
      "UK PROP NOTES LTD — PROP MONEY COMPLIANCE CERTIFICATE UK",
      "---------------------------------------------------------",
      `Certificate Ref: UPN-SEC18-${new Date().getFullYear()}-0842`,
      `Production Company: ${certCompany}`,
      `Production Title: ${certProduction}`,
      "",
      "COMPLIANCE DECLARATION (UK FORGERY & COUNTERFEITING ACT 1981, SECTION 18):",
      "1. Physical Scale: All supplied Bank of Albion prop notes are manufactured",
      "   at least 25% smaller than genuine Bank of England currency:",
      "   - £10 Prop: 99mm x 52mm (Genuine BoE: 132mm x 69mm)",
      "   - £20 Prop: 104mm x 55mm (Genuine BoE: 139mm x 73mm)",
      "   - £50 Prop: 110mm x 58mm (Genuine BoE: 146mm x 77mm)",
      "2. Substrate: 120gsm uncoated matte finish prop money UK cellulose paper.",
      "3. Markings: Fictional 'Bank of Albion' issuing authority with bold",
      "   'SPECIMEN' and 'PROP USE ONLY' text on each note.",
      "4. Security Features: Contains zero metallic threads, foils, or holograms.",
      "",
      "Authorized Signatory: Head of Prop Compliance, UK Prop Notes",
      "Verification Desk: orders@ukpropnotes.co.uk | ukpropnotes.co.uk | London, UK",
    ].join("\n");

    const blob = new Blob([certText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uk-prop-notes-compliance-certificate-uk.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-14">
      {/* Header */}
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          Legal Fake Money for Film UK · Section 18 Compliance Guide
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Bank of England Compliant Prop Money & UK Legal Guide
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          Understanding <strong>Bank of England banknote reproduction rules film</strong> teams
          must follow is essential before ordering set cash. Under Section 18 of the Forgery and
          Counterfeiting Act 1981, legal fake money for film UK must be unmistakably non-genuine
          while still reading convincingly in 4K. Read how our{" "}
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/shop");
            }}
            className="underline underline-offset-2 font-semibold text-[#0F172A] hover:text-[#047857]"
          >
            realistic British prop banknotes
          </a>{" "}
          keep your shoot covered.
        </p>
      </header>

      {/* Regulatory Overview */}
      <section className="grid lg:grid-cols-3 gap-6">
        <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-2.5">
          <p className="font-mono text-xs font-bold text-[#B45309]">
            Rule 01 · 25% Scale Differential
          </p>
          <h2 className="font-display font-bold text-lg text-[#0F172A]">
            Bank of England Banknote Reproduction Rules Film Standard
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Every note in our{" "}
            <a
              href="/shop/50-pound-prop-money-stack"
              onClick={(e) => {
                e.preventDefault();
                navigateToProductSlug("50-pound-prop-money-stack");
              }}
              className="underline underline-offset-2 text-[#0F172A] font-semibold"
            >
              £50 prop money stack 100 notes
            </a>{" "}
            and{" "}
            <a
              href="/shop/20-pound-prop-money-stack"
              onClick={(e) => {
                e.preventDefault();
                navigateToProductSlug("20-pound-prop-money-stack");
              }}
              className="underline underline-offset-2 text-[#0F172A] font-semibold"
            >
              £20 prop money stack UK
            </a>{" "}
            is trimmed 25% smaller than genuine UK sterling so it satisfies Bank of England rules.
          </p>
        </article>

        <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-2.5">
          <p className="font-mono text-xs font-bold text-[#B45309]">
            Rule 02 · Markings & Authority
          </p>
          <h2 className="font-display font-bold text-lg text-[#0F172A]">
            SPECIMEN & Fictional Bank of Albion
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            To ensure there is no confusion when you buy prop pounds UK, official titles are
            replaced with fictional <strong>Bank of Albion</strong> artwork and high-contrast{" "}
            <strong>SPECIMEN / PROP USE ONLY</strong> stamps on every single sided or reverse note.
          </p>
        </article>

        <article className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-2.5">
          <p className="font-mono text-xs font-bold text-[#B45309]">
            Rule 03 · Non-Polymer Stock
          </p>
          <h2 className="font-display font-bold text-lg text-[#0F172A]">
            Matte Finish Prop Money UK (120gsm)
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Genuine sterling notes are glossy polymer with metallic foils. Our uncoated 120gsm paper
            feels crisp in actors&apos; hands, eliminates glare under softboxes, and contains zero
            security threads.
          </p>
        </article>
      </section>

      {/* Comparison Table */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F172A]">
            Difference Between Real and Prop Pounds (BoE vs. UK Prop Notes)
          </h2>
          <p className="text-sm text-[#1E293B] mt-1">
            Key physical and legal differences between genuine Bank of England currency and our{" "}
            <a
              href="/shop/mixed-prop-money-bundle"
              onClick={(e) => {
                e.preventDefault();
                navigateToProductSlug("mixed-prop-money-bundle");
              }}
              className="underline underline-offset-2 font-semibold text-[#0F172A]"
            >
              matte finish prop money UK bundles
            </a>{" "}
            for location managers and insurers.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto shadow-2xs">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#162238] text-white">
                <th className="py-4 px-5 font-display font-semibold">Specification</th>
                <th className="py-4 px-5 font-display font-semibold">Genuine Bank of England Note</th>
                <th className="py-4 px-5 font-display font-semibold text-[#FCD34D]">
                  UK Prop Notes (Legal Prop)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[#F8FAFC]">
                  <td className="py-4 px-5 font-bold text-[#0F172A] whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-4 px-5 text-[#334155] tabular-nums">{row.boe}</td>
                  <td className="py-4 px-5 font-semibold text-[#0F172A] tabular-nums">
                    {row.albion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Downloadable Sample Production Compliance Certificate Preview */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#047857]">
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            <span>Included With Every UK Order</span>
          </div>
          <h2 className="font-display font-bold text-2xl text-[#0F172A]">
            Prop Money Compliance Certificate UK Preview
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Every UK Prop Notes consignment—from a single{" "}
            <a
              href="/shop/10-pound-prop-money-stack"
              onClick={(e) => {
                e.preventDefault();
                navigateToProductSlug("10-pound-prop-money-stack");
              }}
              className="underline underline-offset-2 text-[#0F172A] font-semibold"
            >
              £10 stack
            </a>{" "}
            to a{" "}
            <a
              href="/shop/mixed-5-10-20-50-prop-money-stack"
              onClick={(e) => {
                e.preventDefault();
                navigateToProductSlug("mixed-5-10-20-50-prop-money-stack");
              }}
              className="underline underline-offset-2 text-[#0F172A] font-semibold"
            >
              Mixed £5–£50 Prop Money Stack
            </a>
            —ships with a signed prop money compliance certificate UK for your call sheet binder.
          </p>

          <div className="space-y-3 pt-2">
            <div>
              <label
                htmlFor="cert-company"
                className="block text-xs font-bold text-[#0F172A] mb-1"
              >
                Production Company
              </label>
              <input
                id="cert-company"
                type="text"
                value={certCompany}
                onChange={(e) => setCertCompany(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
              />
            </div>
            <div>
              <label
                htmlFor="cert-production"
                className="block text-xs font-bold text-[#0F172A] mb-1"
              >
                Project / Shoot Title
              </label>
              <input
                id="cert-production"
                type="text"
                value={certProduction}
                onChange={(e) => setCertProduction(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
                <span>Download Sample Certificate</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-slate-300 bg-white text-xs font-bold text-[#0F172A] hover:border-[#0F172A] transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print Preview</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white border-2 border-[#0F172A] rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-300 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#334155]">
                  REF: UPN-SEC18-2026-0842 · SAMPLE PREVIEW
                </p>
                <h3 className="font-display font-extrabold text-xl text-[#0F172A] mt-1">
                  Certificate of Prop Currency Compliance
                </h3>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>VERIFIED UK PROP</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#334155] font-medium block">Issued To Production Company</span>
                <strong className="text-sm text-[#0F172A]">{certCompany || "—"}</strong>
              </div>
              <div>
                <span className="text-[#334155] font-medium block">Production / Call Sheet Title</span>
                <strong className="text-sm text-[#0F172A]">{certProduction || "—"}</strong>
              </div>
            </div>

            <p className="text-xs text-[#1E293B] leading-relaxed">
              This document confirms that the Bank of Albion prop banknotes supplied to the above
              production are manufactured exclusively as theatrical/filming props in accordance with
              Bank of England reproduction guidance and Section 18 of the Forgery and
              Counterfeiting Act 1981 (25% reduced size, non-polymer matte paper, fictional
              authority, and permanent SPECIMEN / PROP USE ONLY markings).
            </p>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-[#334155]">
              <span className="font-medium">Signatory: UK Prop Notes Compliance Desk (London, UK)</span>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/contact");
                }}
                className="font-bold text-[#0F172A] underline underline-offset-2 hover:text-[#047857]"
              >
                Need shoot-specific advice? Contact Our London Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section with Direct Product Internal Links */}
      <section className="space-y-5 max-w-4xl">
        <h2 className="font-display font-bold text-2xl text-[#0F172A]">
          Is Prop Money Legal to Own in the UK? & Production FAQs
        </h2>
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-2xs">
          {COMPLIANCE_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#1E293B] shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 space-y-3 text-sm text-[#1E293B] leading-relaxed">
                    <p>{faq.answer}</p>
                    {faq.internalLinks && faq.internalLinks.length > 0 && (
                      <div className="flex flex-wrap gap-4 pt-1">
                        {faq.internalLinks.map((link) => {
                          const targetHref = link.productSlug
                            ? `/shop/${link.productSlug}`
                            : link.route;
                          return (
                            <a
                              key={link.label}
                              href={targetHref}
                              onClick={(e) => {
                                e.preventDefault();
                                if (link.productSlug) {
                                  navigateToProductSlug(link.productSlug);
                                } else {
                                  onNavigate(link.route);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#047857] hover:text-[#0F172A] underline underline-offset-4"
                            >
                              <span>{link.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
