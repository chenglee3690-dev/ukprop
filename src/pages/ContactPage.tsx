import { FormEvent, useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { PageRoute } from "../types";
import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from "../utils/whatsapp";

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [topic, setTopic] = useState("Order & Delivery Support");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [orderRef, setOrderRef] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ticketRef, setTicketRef] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please enter your name, email address, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setTicketRef(`UPN-MSG-${Math.floor(10000 + Math.random() * 90000)}`);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#047857]">
          UK Prop Notes Production Support · London NW10
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
          Contact UK Prop Notes
        </h1>
        <p className="text-base text-[#1E293B] leading-relaxed">
          Speak directly with our London prop desk for courier updates, urgent same-day Pinewood or
          Elstree studio dispatches, Section 18 compliance letters, or returns assistance.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Direct Message Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xs">
          {ticketRef ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#10B981]/15 text-[#047857] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-display font-bold text-2xl text-[#0F172A]">
                Message Logged ({ticketRef})
              </h2>
              <p className="text-sm text-[#1E293B] leading-relaxed">
                Thank you, <strong>{name}</strong>. Your inquiry regarding{" "}
                <strong>{topic}</strong> has been assigned to our London desk. Expect a reply at{" "}
                <strong>{email}</strong> within 2 business hours (Mon–Fri, 08:30–18:00 GMT).
              </p>
              <button
                type="button"
                onClick={() => {
                  setTicketRef(null);
                  setMessage("");
                }}
                className="px-4 py-2.5 rounded-lg border-2 border-slate-300 text-xs font-bold text-[#0F172A] hover:border-[#0F172A] cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="font-display font-bold text-xl text-[#0F172A]">
                Send a Message to Our London Desk
              </h2>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                >
                  <option value="Order & Delivery Support">Order &amp; Delivery Support</option>
                  <option value="Same-Day London Studio Dispatch">Same-Day London Studio Dispatch</option>
                  <option value="Compliance & Police / Location Clearance">
                    Compliance &amp; Location Clearance
                  </option>
                  <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
                  <option value="Trade PO & Bespoke Currency">Trade PO &amp; Bespoke Currency</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Hannah Vance"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                    Production Company / Role (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Prop Master, Northlight Films"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@production.co.uk"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-ref" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                    Order Reference (If Applicable)
                  </label>
                  <input
                    id="contact-ref"
                    type="text"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    placeholder="e.g. UPN-20481"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-[#0F172A] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share shoot dates, UK postcode, or order details..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-lg bg-[#F5C542] text-[#0F172A] text-sm font-bold hover:bg-[#FCD34D] transition-colors cursor-pointer shadow-xs"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Right: Direct UK Contact Cards */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#162238] text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="font-display font-bold text-xl">London Studio Desk Details</h2>

            <div className="space-y-4 text-sm text-slate-100">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#FCD34D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-200">Orders, Trade &amp; Compliance Desk</p>
                  <p className="font-mono text-white font-bold mt-0.5">orders@ukpropnotes.co.uk</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FCD34D] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-200">Warehouse &amp; Trade Collection</p>
                  <p className="text-white mt-0.5 leading-relaxed">
                    UK Prop Notes Ltd
                    <br />
                    Unit 14, Park Royal Studio Park
                    <br />
                    London NW10 7SU, United Kingdom
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#34D399] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-slate-200">WhatsApp Production &amp; Dispatch Line</p>
                    <p className="font-mono text-white font-bold mt-0.5">{WHATSAPP_DISPLAY_NUMBER}</p>
                  </div>
                  <a
                    href={getWhatsAppUrl("Hello UK Prop Notes, I would like help with a prop money order.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#34D399] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-200">Studio Hours &amp; Same-Day Cut-Off</p>
                  <p className="text-white font-medium mt-0.5">Mon–Fri: 08:30 – 18:00 GMT</p>
                  <p className="text-xs font-semibold text-[#34D399] mt-0.5">
                    Tracked 24 dispatch cut-off at 4:00 PM GMT
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-3 text-xs text-[#1E293B]">
            <p className="font-display font-bold text-sm text-[#0F172A]">Quick Self-Service</p>
            <div className="flex items-center gap-2 font-bold text-[#0F172A]">
              <Truck className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <a
                href="/shipping-returns"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/shipping-returns");
                }}
                className="hover:underline underline-offset-2 hover:text-[#047857]"
              >
                Check Shipping Rates &amp; 14-Day Returns Policy
              </a>
            </div>
            <div className="flex items-center gap-2 font-bold text-[#0F172A]">
              <ShieldCheck className="w-4 h-4 text-[#059669]" aria-hidden="true" />
              <a
                href="/compliance"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("/compliance");
                }}
                className="hover:underline underline-offset-2 hover:text-[#047857]"
              >
                Download Sample Section 18 Compliance Certificate
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
