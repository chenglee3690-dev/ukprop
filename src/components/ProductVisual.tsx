import { useState } from "react";
import { Product } from "../types";

interface ProductVisualProps {
  product: Pick<Product, "imageUrl" | "imageAlt" | "visualVariant" | "shortName" | "faceValueLabel">;
  className?: string;
}

export function ProductVisual({ product, className = "" }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    const isWhiteStudioPackshot =
      (product.imageUrl.startsWith("/assets/aistudio/") &&
        !product.imageUrl.includes("music_prop_money_")) ||
      product.imageUrl.includes("product_5_stack_teal") ||
      product.imageUrl.includes("product_5_multi_stacks") ||
      product.imageUrl.includes("product_4denom_mixed_stack");
    return (
      <div
        className={`w-full h-full ${isWhiteStudioPackshot ? "bg-white" : ""} ${className}`}
      >
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full ${isWhiteStudioPackshot ? "object-contain p-2" : "object-cover"}`}
        />
      </div>
    );
  }

  // Bespoke vector studio packshots for secondary products or fallback resilience
  if (product.visualVariant === "mixed-bundle") {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className={`w-full h-full bg-[#ECEFF3] flex items-center justify-center p-6 ${className}`}
      >
        <svg viewBox="0 0 360 270" className="w-full h-full max-w-[340px]" aria-hidden="true">
          <defs>
            <filter id="stackShadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0F172A" floodOpacity="0.14" />
            </filter>
          </defs>
          {/* £10 Copper Stack */}
          <g transform="translate(28, 36) rotate(-7)" filter="url(#stackShadow)">
            <rect x="0" y="12" width="190" height="86" rx="4" fill="#9A5B25" />
            <rect x="0" y="6" width="190" height="86" rx="4" fill="#B87333" />
            <rect x="0" y="0" width="190" height="86" rx="4" fill="#F4E3CE" stroke="#C27D38" strokeWidth="1.5" />
            <rect x="8" y="8" width="174" height="70" fill="none" stroke="#C27D38" strokeWidth="0.8" />
            <text x="16" y="29" fontSize="15" fontWeight="700" fill="#7C3F10" fontFamily="Montserrat, sans-serif">£10</text>
            <text x="16" y="45" fontSize="8" fontWeight="600" fill="#7C3F10">BANK OF ALBION</text>
            <rect x="74" y="-1" width="42" height="88" fill="#8C5828" />
            <text x="95" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F8FAFC">£1,000</text>
            <text x="95" y="54" textAnchor="middle" fontSize="6.5" fill="#FDE68A">SPECIMEN</text>
            <text x="150" y="68" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B91C1C" transform="rotate(-18 150 68)">PROP ONLY</text>
          </g>
          {/* £20 Purple Stack */}
          <g transform="translate(86, 86) rotate(2)" filter="url(#stackShadow)">
            <rect x="0" y="12" width="195" height="88" rx="4" fill="#4C3575" />
            <rect x="0" y="6" width="195" height="88" rx="4" fill="#634791" />
            <rect x="0" y="0" width="195" height="88" rx="4" fill="#F1ECF8" stroke="#6D4C9E" strokeWidth="1.5" />
            <rect x="8" y="8" width="179" height="72" fill="none" stroke="#6D4C9E" strokeWidth="0.8" />
            <text x="16" y="29" fontSize="15" fontWeight="700" fill="#4C1D95" fontFamily="Montserrat, sans-serif">£20</text>
            <text x="16" y="45" fontSize="8" fontWeight="600" fill="#4C1D95">BANK OF ALBION</text>
            <rect x="76" y="-1" width="44" height="90" fill="#E9DFD1" stroke="#C7BBA8" strokeWidth="0.8" />
            <text x="98" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#4C1D95">£2,000</text>
            <text x="98" y="54" textAnchor="middle" fontSize="6.5" fill="#334155">SPECIMEN</text>
            <text x="154" y="68" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B91C1C" transform="rotate(-16 154 68)">SPECIMEN</text>
          </g>
          {/* £50 Burgundy Stack */}
          <g transform="translate(132, 138) rotate(8)" filter="url(#stackShadow)">
            <rect x="0" y="12" width="200" height="90" rx="4" fill="#5E1D27" />
            <rect x="0" y="6" width="200" height="90" rx="4" fill="#7D2634" />
            <rect x="0" y="0" width="200" height="90" rx="4" fill="#F7EAEB" stroke="#882938" strokeWidth="1.5" />
            <rect x="8" y="8" width="184" height="74" fill="none" stroke="#882938" strokeWidth="0.8" />
            <text x="16" y="30" fontSize="16" fontWeight="700" fill="#7F1D1D" fontFamily="Montserrat, sans-serif">£50</text>
            <text x="16" y="46" fontSize="8" fontWeight="600" fill="#7F1D1D">BANK OF ALBION</text>
            <rect x="78" y="-1" width="46" height="92" fill="#8B5A2B" />
            <text x="101" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="#F8FAFC">£5,000</text>
            <text x="101" y="56" textAnchor="middle" fontSize="6.5" fill="#FDE68A">PROP USE</text>
            <text x="158" y="68" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B91C1C" transform="rotate(-15 158 68)">SPECIMEN</text>
          </g>
        </svg>
      </div>
    );
  }

  if (product.visualVariant === "money-rain") {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className={`w-full h-full bg-[#162238] flex items-center justify-center p-6 ${className}`}
      >
        <svg viewBox="0 0 360 270" className="w-full h-full max-w-[340px]" aria-hidden="true">
          <defs>
            <linearGradient id="studioSpot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5C542" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#162238" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="105,0 255,0 330,270 30,270" fill="url(#studioSpot)" />
          {[
            { x: 42, y: 38, r: -28, s: 0.72 },
            { x: 138, y: 24, r: 16, s: 0.78 },
            { x: 226, y: 44, r: -14, s: 0.74 },
            { x: 74, y: 102, r: 24, s: 0.84 },
            { x: 168, y: 92, r: -19, s: 0.88 },
            { x: 242, y: 118, r: 31, s: 0.8 },
            { x: 46, y: 174, r: -12, s: 0.86 },
            { x: 134, y: 168, r: 9, s: 0.94 },
            { x: 218, y: 186, r: -22, s: 0.84 },
          ].map((n, idx) => (
            <g
              key={idx}
              transform={`translate(${n.x}, ${n.y}) rotate(${n.r}) scale(${n.s})`}
            >
              <rect
                x="0"
                y="0"
                width="108"
                height="54"
                rx="3"
                fill="#F5E7E8"
                stroke="#7F1D1D"
                strokeWidth="1.2"
              />
              <rect x="6" y="6" width="96" height="42" fill="none" stroke="#991B1B" strokeWidth="0.6" />
              <text x="12" y="22" fontSize="11" fontWeight="700" fill="#7F1D1D" fontFamily="Montserrat, sans-serif">
                £50
              </text>
              <text x="12" y="34" fontSize="6" fontWeight="600" fill="#7F1D1D">
                BANK OF ALBION
              </text>
              <text
                x="72"
                y="37"
                textAnchor="middle"
                fontSize="7"
                fontWeight="800"
                fill="#B91C1C"
                transform="rotate(-18 72 37)"
              >
                SPECIMEN
              </text>
            </g>
          ))}
          <text
            x="180"
            y="252"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fill="#F8FAFC"
            letterSpacing="1.2"
          >
            2,000 LOOSE ANTI-STATIC £50 NOTES
          </text>
        </svg>
      </div>
    );
  }

  if (product.visualVariant === "bank-bands") {
    return (
      <div
        role="img"
        aria-label={product.imageAlt}
        className={`w-full h-full bg-[#ECEFF3] flex items-center justify-center p-6 ${className}`}
      >
        <svg viewBox="0 0 360 270" className="w-full h-full max-w-[340px]" aria-hidden="true">
          {[
            { y: 42, color: "#9A5B25", label: "£1,000 · TEN POUNDS PROP", rot: -4 },
            { y: 108, color: "#5B3E86", label: "£2,000 · TWENTY POUNDS PROP", rot: 2 },
            { y: 174, color: "#7D2634", label: "£5,000 · FIFTY POUNDS PROP", rot: -2 },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(45, ${b.y}) rotate(${b.rot})`}>
              <rect x="0" y="0" width="270" height="46" rx="4" fill="#E6D5B8" stroke="#C4AB84" strokeWidth="1" />
              <rect x="0" y="0" width="42" height="46" rx="2" fill={b.color} />
              <rect x="228" y="0" width="42" height="46" rx="2" fill={b.color} />
              <text
                x="135"
                y="21"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="Montserrat, sans-serif"
              >
                BANK OF ALBION
              </text>
              <text x="135" y="34" textAnchor="middle" fontSize="8" fontWeight="600" fill="#475569">
                {b.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={product.imageAlt}
      className={`w-full h-full bg-[#F8FAFC] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <p className="font-display font-bold text-[#0F172A] text-lg">{product.shortName}</p>
      <p className="text-xs font-medium text-[#334155] mt-1">{product.faceValueLabel}</p>
    </div>
  );
}
