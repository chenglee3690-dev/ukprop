import { useState } from "react";
import { Check, Lock, ShieldCheck } from "lucide-react";
import { PageRoute } from "../types";

interface PrivacyPolicyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  const [localCleared, setLocalCleared] = useState(false);

  function handleClearSavedBag() {
    try {
      localStorage.removeItem("uk_prop_notes_cart_v1");
      setLocalCleared(true);
    } catch {
      setLocalCleared(true);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 lg:py-14 space-y-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          UK GDPR &amp; Data Protection Act 2018 · Last Updated 17 December 2026
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Privacy Policy
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          <strong>UK Prop Notes Ltd</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects the
          confidentiality of film, television, music video, and individual customer orders placed at{" "}
          <span className="font-mono font-semibold text-sm text-[#0F172A]">ukpropnotes.co.uk</span>.
        </p>
      </header>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 divide-y divide-slate-200 space-y-8">
        <section className="space-y-2.5">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            01. Data Controller &amp; Contact
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            The Data Controller responsible for your personal information is{" "}
            <strong>UK Prop Notes Ltd</strong>, Unit 14, Park Royal Studio Park, London NW10 7SU,
            United Kingdom. For all privacy, subject access, or erasure requests, contact our data
            compliance team at{" "}
            <span className="font-mono text-[#0F172A]">orders@ukpropnotes.co.uk</span>.
          </p>
        </section>

        <section className="pt-8 space-y-2.5">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            02. Information We Collect
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            We collect only the details necessary to fulfil prop orders, issue Section 18 compliance
            certificates, and coordinate studio logistics:
          </p>
          <ul className="space-y-1.5 text-sm text-[#1E293B] list-disc pl-5">
            <li>
              <strong>Order &amp; Delivery Data:</strong> Recipient name, production company name,
              UK delivery address and postcode, email address, and order notes.
            </li>
            <li>
              <strong>Production Quotes &amp; Certificates:</strong> Call-sheet titles, denomination
              requirements, and company names submitted through our bulk quote or compliance certificate
              tools.
            </li>
            <li>
              <strong>3D &amp; Art Department Lab Inputs:</strong> Prompts or lighting stills
              submitted in the Art Department AI Lab are processed transiently to generate your
              preview and are never used to train third-party models or published publicly.
            </li>
          </ul>
        </section>

        <section className="pt-8 space-y-2.5">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            03. Lawful Basis &amp; Script NDA Discretion
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Under UK GDPR Article 6, we process customer data under <strong>Contractual
            Necessity</strong> (to dispatch orders and provide courier tracking),{" "}
            <strong>Legal Obligation</strong> (to maintain VAT and Section 18 compliance audit
            records), and <strong>Legitimate Interests</strong> (to answer trade enquiries). We never
            sell, rent, or disclose shoot titles or production schedules to third-party marketers.
          </p>
        </section>

        <section className="pt-8 space-y-2.5">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            04. Third-Party Sharing &amp; Storage
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Delivery details are shared strictly with vetted UK courier carriers (such as Royal Mail
            Tracked 24 and DPD UK) solely to deliver your parcel. Order and VAT accounting records are
            retained for 6 years as required by HMRC; general quote correspondence is purged after 24
            months of inactivity.
          </p>
        </section>

        <section className="pt-8 space-y-3">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            05. Browser Storage &amp; Essential Cookies
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            ukpropnotes.co.uk does not deploy invasive advertising trackers or third-party retargeting
            cookies. We use your browser&apos;s local storage key (
            <span className="font-mono text-xs text-[#0F172A]">uk_prop_notes_cart_v1</span>) strictly
            to remember items in your production shopping bag across page visits.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={handleClearSavedBag}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-[#0F172A] hover:border-[#0F172A] transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Local Bag Storage</span>
            </button>
            {localCleared && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981]">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Saved browser bag key cleared.</span>
              </span>
            )}
          </div>
        </section>

        <section className="pt-8 space-y-2.5">
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            06. Your UK GDPR Rights
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            You have the right to request access to, correction of, restriction of, or deletion of
            personal data we hold about you, as well as the right to lodge a complaint with the{" "}
            <strong>Information Commissioner&apos;s Office (ICO)</strong> in the UK. To exercise any
            of these rights, please reach out via our{" "}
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
            or review our{" "}
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/terms");
              }}
              className="font-semibold text-[#0F172A] underline underline-offset-2"
            >
              Terms &amp; Conditions
            </a>
            .
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#047857]">
            <ShieldCheck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
            <span>Protected under UK GDPR &amp; Data Protection Act 2018.</span>
          </div>
        </section>
      </div>
    </div>
  );
}
