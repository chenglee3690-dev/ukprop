import { useEffect } from "react";
import { COMPLIANCE_FAQS, PRODUCTS } from "../data/catalog";
import { PageRoute, Product } from "../types";

interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs: Array<{ name: string; item: string }>;
}

const BASE_URL = "https://ukpropnotes.co.uk";

export function getSeoForRoute(route: PageRoute, product?: Product): SeoMetadata {
  switch (route) {
    case "/shop":
      return {
        title: "Realistic British Prop Banknotes | Next-Day UK Delivery | UK Prop Notes",
        description:
          "UK Prop Notes — Cinema-Grade, Bank of England Compliant Film & TV Currency. Buy prop pounds UK, £5, £10, £20 & £50 stacks, briefcase kits, and matte finish prop notes.",
        canonicalPath: "/shop",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop Prop Pounds UK", item: `${BASE_URL}/shop` },
        ],
      };
    case "/denominations":
      return {
        title: "£5, £10, £20 & £50 Prop Notes UK | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Explore all four UK prop banknote denominations (£5, £10, £20, and £50 notes) in 25% reduced legal scale and 120gsm anti-glare matte finish from UK Prop Notes.",
        canonicalPath: "/denominations",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Denominations", item: `${BASE_URL}/denominations` },
        ],
      };
    case "/shop/5-pound-notes":
      return {
        title: "£5 Prop Notes UK | Five Pound Prop Money | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Buy £5 prop money stack UK (five pound prop notes) on teal-blue 120gsm anti-glare matte stock, 25% smaller and marked SPECIMEN / PROP USE ONLY for retail scenes and extras.",
        canonicalPath: "/shop/5-pound-notes",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop", item: `${BASE_URL}/shop` },
          { name: "£5 Prop Notes", item: `${BASE_URL}/shop/5-pound-notes` },
        ],
      };
    case "/shop/10-pound-notes":
      return {
        title: "£10 Prop Notes UK | Ten Pound Prop Money | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Order £10 prop notes UK on warm copper-brown 120gsm matte paper, 25% smaller than genuine sterling and marked SPECIMEN for retail, till, and stage production scenes.",
        canonicalPath: "/shop/10-pound-notes",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop", item: `${BASE_URL}/shop` },
          { name: "£10 Prop Notes", item: `${BASE_URL}/shop/10-pound-notes` },
        ],
      };
    case "/shop/20-pound-notes":
      return {
        title: "£20 Prop Notes UK | Twenty Pound Prop Money | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Shop £20 prop notes UK in crisp violet-purple 120gsm anti-glare finish, 25% smaller with SPECIMEN markings for 4K studio close-ups and drama scenes.",
        canonicalPath: "/shop/20-pound-notes",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop", item: `${BASE_URL}/shop` },
          { name: "£20 Prop Notes", item: `${BASE_URL}/shop/20-pound-notes` },
        ],
      };
    case "/shop/50-pound-notes":
      return {
        title: "£50 Prop Notes UK | Fifty Pound Prop Money | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Buy £50 prop notes UK in deep burgundy-red 120gsm matte paper, 25% smaller and marked SPECIMEN / PROP USE ONLY for heist scenes and music video drops.",
        canonicalPath: "/shop/50-pound-notes",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop", item: `${BASE_URL}/shop` },
          { name: "£50 Prop Notes", item: `${BASE_URL}/shop/50-pound-notes` },
        ],
      };
    case "/shop/50-pound-prop-money-stack": {
      const p = product ?? PRODUCTS.find((item) => item.slug === "50-pound-prop-money-stack")!;
      return {
        title: p.seoTitle,
        description: p.seoDescription,
        canonicalPath: `/shop/${p.slug}`,
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shop", item: `${BASE_URL}/shop` },
          { name: p.shortName, item: `${BASE_URL}/shop/${p.slug}` },
        ],
      };
    }
    case "/compliance":
      return {
        title: "Bank of England Compliant Prop Money | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Is prop money legal to own in the UK? Read UK Prop Notes Bank of England banknote reproduction rules film guides, real vs prop comparisons, and compliance certificate UK.",
        canonicalPath: "/compliance",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Legal Fake Money for Film UK & FAQ", item: `${BASE_URL}/compliance` },
        ],
      };
    case "/bulk-orders":
      return {
        title: "Bulk Prop Money Supplier UK | Next-Day UK Delivery | UK Prop Notes",
        description:
          "UK Prop Notes is a leading bulk prop money supplier UK for TV production currency props UK, bespoke fictional currency printing UK, and aged distressed prop notes.",
        canonicalPath: "/bulk-orders",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Bulk Prop Money Supplier UK", item: `${BASE_URL}/bulk-orders` },
        ],
      };
    case "/terms":
      return {
        title: "Terms & Conditions | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Read UK Prop Notes Ltd Terms & Conditions of Sale, Section 18 lawful prop use obligations, VAT pricing, and bespoke printing terms.",
        canonicalPath: "/terms",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Terms & Conditions", item: `${BASE_URL}/terms` },
        ],
      };
    case "/shipping-returns":
      return {
        title: "Shipping & Returns Policy | Next-Day UK Delivery | UK Prop Notes",
        description:
          "UK Tracked 24 next-day courier rates, 4:00 PM GMT same-day dispatch cut-off, discreet carton packaging, and 14-day returns policy at UK Prop Notes.",
        canonicalPath: "/shipping-returns",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Shipping & Returns", item: `${BASE_URL}/shipping-returns` },
        ],
      };
    case "/privacy-policy":
      return {
        title: "Privacy Policy | Next-Day UK Delivery | UK Prop Notes",
        description:
          "UK GDPR Privacy Policy for UK Prop Notes Ltd detailing order data handling, production NDA discretion, and browser storage controls.",
        canonicalPath: "/privacy-policy",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Privacy Policy", item: `${BASE_URL}/privacy-policy` },
        ],
      };
    case "/contact":
      return {
        title: "Contact UK Prop Notes | Next-Day UK Delivery | UK Prop Notes",
        description:
          "Contact the UK Prop Notes London NW10 production desk for courier tracking, same-day studio dispatch, compliance queries, or returns.",
        canonicalPath: "/contact",
        breadcrumbs: [
          { name: "Home", item: `${BASE_URL}/` },
          { name: "Contact", item: `${BASE_URL}/contact` },
        ],
      };
    case "/":
    default:
      return {
        title: "Buy Prop Pounds UK | Next-Day UK Delivery | UK Prop Notes",
        description:
          "UK Prop Notes — Cinema-Grade, Bank of England Compliant Film & TV Currency. Buy prop pounds UK with 4K matte finish, 25% reduced size, and compliance certificate.",
        canonicalPath: "/",
        breadcrumbs: [{ name: "Home", item: `${BASE_URL}/` }],
      };
  }
}

export function usePageSeo(route: PageRoute, activeProduct?: Product) {
  useEffect(() => {
    const meta = getSeoForRoute(route, activeProduct);
    document.title = meta.title;

    const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const canonicalUrl = `${BASE_URL}${meta.canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", "UK Prop Notes");
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);

    const organizationSchema = {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "UK Prop Notes",
      url: BASE_URL,
      description:
        "UK Prop Notes — Cinema-Grade, Bank of England Compliant Film & TV Currency. Bulk prop money supplier UK serving London, Manchester, and UK-wide sets.",
      areaServed: {
        "@type": "Country",
        name: "United Kingdom",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Production Sales & Compliance",
        telephone: "+44 7462 268683",
        email: "orders@ukpropnotes.co.uk",
        areaServed: "GB",
      },
    };

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    };

    const graph: Record<string, unknown>[] = [organizationSchema, breadcrumbSchema];

    if (route === "/shop/50-pound-prop-money-stack" || activeProduct) {
      const p = activeProduct ?? PRODUCTS.find((item) => item.slug === "50-pound-prop-money-stack")!;
      graph.push({
        "@type": "Product",
        name: p.name,
        description: p.seoDescription,
        sku: p.id.toUpperCase(),
        category: p.category,
        brand: {
          "@type": "Brand",
          name: "UK Prop Notes",
        },
        offers: {
          "@type": "Offer",
          url: `${BASE_URL}/shop/${p.slug}`,
          priceCurrency: "GBP",
          price: p.priceGbp.toFixed(2),
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: p.rating.toFixed(1),
          reviewCount: p.reviewCount,
        },
      });
    } else if (
      route === "/shop/5-pound-notes" ||
      route === "/shop/10-pound-notes" ||
      route === "/shop/20-pound-notes" ||
      route === "/shop/50-pound-notes"
    ) {
      const denomSlugMap: Record<string, string> = {
        "/shop/5-pound-notes": "5-pound-prop-money-stack",
        "/shop/10-pound-notes": "10-pound-prop-money-stack",
        "/shop/20-pound-notes": "20-pound-prop-money-stack",
        "/shop/50-pound-notes": "50-pound-prop-money-stack",
      };
      const matched = PRODUCTS.find((item) => item.slug === denomSlugMap[route]);
      if (matched) {
        graph.push({
          "@type": "Product",
          name: matched.name,
          description: matched.seoDescription,
          sku: matched.id.toUpperCase(),
          category: matched.category,
          brand: { "@type": "Brand", name: "UK Prop Notes" },
          offers: {
            "@type": "Offer",
            url: `${BASE_URL}${route}`,
            priceCurrency: "GBP",
            price: matched.priceGbp.toFixed(2),
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: matched.rating.toFixed(1),
            reviewCount: matched.reviewCount,
          },
        });
      }
    } else if (route === "/shop" || route === "/" || route === "/denominations") {
      const schemaProducts =
        route === "/denominations"
          ? PRODUCTS.filter((item) =>
              ["prop-5-stack", "prop-10-stack", "prop-20-stack", "prop-50-stack"].includes(item.id)
            )
          : PRODUCTS;
      schemaProducts.forEach((p) => {
        graph.push({
          "@type": "Product",
          name: p.name,
          description: p.seoDescription,
          sku: p.id.toUpperCase(),
          category: p.category,
          brand: { "@type": "Brand", name: "UK Prop Notes" },
          offers: {
            "@type": "Offer",
            url: `${BASE_URL}/shop/${p.slug}`,
            priceCurrency: "GBP",
            price: p.priceGbp.toFixed(2),
            availability: "https://schema.org/InStock",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: p.rating.toFixed(1),
            reviewCount: p.reviewCount,
          },
        });
      });
    }

    if (route === "/compliance" || route === "/") {
      graph.push({
        "@type": "FAQPage",
        mainEntity: COMPLIANCE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    const scriptId = "ukpropnotes-jsonld-schema";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });
  }, [route, activeProduct]);
}
