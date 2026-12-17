import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { PRODUCTS } from "./data/catalog";
import { usePageSeo } from "./utils/seo";
import { CartItem, PageRoute, Product, ProductCategory, SortOption } from "./types";
import { HomePage } from "./pages/HomePage";
import { ShopPage } from "./pages/ShopPage";
import { DenominationKeyRoute, DenominationsPage } from "./pages/DenominationsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CompliancePage } from "./pages/CompliancePage";
import { BulkOrdersPage } from "./pages/BulkOrdersPage";
import { TermsPage } from "./pages/TermsPage";
import { ShippingReturnsPage } from "./pages/ShippingReturnsPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { ContactPage } from "./pages/ContactPage";
import { CartDrawer } from "./components/CartDrawer";
import { getWhatsAppUrl } from "./utils/whatsapp";

const CART_STORAGE_KEY = "uk_prop_notes_cart_v1";

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function resolveRouteFromPath(pathname: string): { route: PageRoute; product?: Product } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/shop") return { route: "/shop" };
  if (clean === "/denominations" || clean === "/notes") return { route: "/denominations" };
  if (clean === "/shop/5-pound-notes") return { route: "/shop/5-pound-notes" };
  if (clean === "/shop/10-pound-notes") return { route: "/shop/10-pound-notes" };
  if (clean === "/shop/20-pound-notes") return { route: "/shop/20-pound-notes" };
  if (clean === "/shop/50-pound-notes") return { route: "/shop/50-pound-notes" };
  if (clean === "/compliance") return { route: "/compliance" };
  if (clean === "/bulk-orders") return { route: "/bulk-orders" };
  if (clean === "/terms" || clean === "/terms-and-conditions") return { route: "/terms" };
  if (
    clean === "/shipping-returns" ||
    clean === "/shipping" ||
    clean === "/returns"
  ) {
    return { route: "/shipping-returns" };
  }
  if (clean === "/privacy-policy" || clean === "/privacy") return { route: "/privacy-policy" };
  if (clean === "/contact") return { route: "/contact" };
  if (clean.startsWith("/shop/")) {
    const slug = clean.slice("/shop/".length);
    const aliasMap: Record<string, string> = {
      "50-pound-prop-stack": "50-pound-prop-money-stack",
      "20-pound-prop-stack": "20-pound-prop-money-stack",
      "10-pound-prop-stack": "10-pound-prop-money-stack",
      "5-pound-prop-stack": "5-pound-prop-money-stack",
      "mixed-production-bundle": "mixed-prop-money-bundle",
      "10-pound-prop-money-stack-100-notes": "10-pound-prop-money-stack",
      "heist-briefcase-vault-kit": "10-pound-prop-money-stack",
      "heist-prop-money-briefcase-kit": "10-pound-prop-money-stack",
      "money-rain-bulk-sack": "money-rain-prop-notes",
      "uk-prop-notes-bank-bands": "mixed-prop-money-bundle",
      "spare-bank-bands-100-pack": "mixed-prop-money-bundle",
      "albion-prop-bank-bands": "mixed-prop-money-bundle",
    };
    const resolvedSlug = aliasMap[slug] ?? slug;
    const match =
      PRODUCTS.find((p) => p.slug === resolvedSlug) ??
      PRODUCTS.find((p) => p.slug === "50-pound-prop-money-stack")!;
    return { route: "/shop/50-pound-prop-money-stack", product: match };
  }
  return { route: "/" };
}

export default function App() {
  const initial = resolveRouteFromPath(window.location.pathname);
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [activeProduct, setActiveProduct] = useState<Product>(
    initial.product ?? PRODUCTS.find((p) => p.slug === "50-pound-prop-money-stack")!
  );
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("All");
  const [sortBy, setSortBy] = useState<SortOption>("best-selling");

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [denomDropdownOpen, setDenomDropdownOpen] = useState(false);
  const [mobileDenomOpen, setMobileDenomOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  usePageSeo(route, route === "/shop/50-pound-prop-money-stack" ? activeProduct : undefined);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromPath(window.location.pathname);
      setRoute(next.route);
      if (next.product) setActiveProduct(next.product);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDenomDropdownOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDenomDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  function navigate(
    nextRoute: PageRoute,
    options?: { category?: ProductCategory; product?: Product }
  ) {
    if (options?.category) {
      setSelectedCategory(options.category);
    } else if (nextRoute === "/shop") {
      setSelectedCategory("All");
    }
    if (options?.product) {
      setActiveProduct(options.product);
    }
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    setDenomDropdownOpen(false);

    const urlPath =
      nextRoute === "/shop/50-pound-prop-money-stack"
        ? `/shop/${(options?.product ?? activeProduct).slug}`
        : nextRoute;
    try {
      window.history.pushState({}, "", urlPath);
    } catch {
      // Ignore history errors in restricted iframes
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product: Product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          slug: product.slug,
          priceGbp: product.priceGbp,
          quantity: qty,
          imageUrl: product.imageUrl,
          visualVariant: product.visualVariant,
          subtitle: product.faceValueLabel,
        },
      ];
    });
    setToastMessage(`Added ${qty}× ${product.shortName} to production bag`);
    setCartOpen(true);
  }

  function updateQty(productId: string, qty: number) {
    if (qty <= 0) {
      removeItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
    );
  }

  function removeItem(productId: string) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setCart([]);
  }

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const denominationLinks: Array<{
    label: string;
    subtitle: string;
    route: PageRoute;
    dotColor: string;
  }> = [
    {
      label: "£5 Prop Notes",
      subtitle: "Teal-blue · Retail & extras",
      route: "/shop/5-pound-notes",
      dotColor: "#0284C7",
    },
    {
      label: "£10 Prop Notes",
      subtitle: "Orange-brown · Till & stage",
      route: "/shop/10-pound-notes",
      dotColor: "#B45309",
    },
    {
      label: "£20 Prop Notes",
      subtitle: "Purple · 4K studio close-ups",
      route: "/shop/20-pound-notes",
      dotColor: "#6D28D9",
    },
    {
      label: "£50 Prop Notes",
      subtitle: "Burgundy-red · Vault & music drops",
      route: "/shop/50-pound-notes",
      dotColor: "#9F1239",
    },
  ];

  const isDenomRouteActive =
    route === "/denominations" ||
    route === "/shop/5-pound-notes" ||
    route === "/shop/10-pound-notes" ||
    route === "/shop/20-pound-notes" ||
    route === "/shop/50-pound-notes";

  const activeDenomKey: DenominationKeyRoute =
    route === "/shop/5-pound-notes"
      ? "5"
      : route === "/shop/10-pound-notes"
      ? "10"
      : route === "/shop/20-pound-notes"
      ? "20"
      : route === "/shop/50-pound-notes"
      ? "50"
      : "all";

  const navItems: Array<{ label: string; route: PageRoute }> = [
    { label: "Shop", route: "/shop" },
    { label: "Compliance", route: "/compliance" },
    { label: "Bulk Orders", route: "/bulk-orders" },
    { label: "Contact", route: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      {/* Slim Dismissible Announcement Bar (<= 36px, non-sticky for 15% mobile cap) */}
      {!bannerDismissed && (
        <div className="bg-[#065F46] text-white border-b border-[#047857] px-4 py-1.5 text-center text-xs font-medium flex items-center justify-center gap-4">
          <p className="truncate">
            UK Prop Notes — 100% Bank of England Compliant | Free Next-Day UK Courier on Orders Over £75
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="text-emerald-100 hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Top Bar Contract: 3 Zones (1-line Brand — 5 single-line nav links w/ Denominations dropdown — 1 Primary Action) */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="font-display font-extrabold text-lg tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            UK Prop Notes
          </a>

          {/* Zone 2: 5 concise single-line nav links (including Denominations hover/click dropdown) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#1E293B]"
          >
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigate("/shop");
              }}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#047857] ${
                route === "/shop"
                  ? "text-[#0F172A] font-bold underline underline-offset-8 decoration-[#059669] decoration-2"
                  : ""
              }`}
            >
              Shop
            </a>

            {/* Denominations Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDenomDropdownOpen(true)}
              onMouseLeave={() => setDenomDropdownOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={denomDropdownOpen}
                onClick={() => setDenomDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#047857] cursor-pointer ${
                  isDenomRouteActive
                    ? "text-[#0F172A] font-bold underline underline-offset-8 decoration-[#059669] decoration-2"
                    : ""
                }`}
              >
                <span>Denominations</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    denomDropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {denomDropdownOpen && (
                <div
                  role="menu"
                  aria-label="Shop by Prop Note Denomination"
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="rounded-xl bg-white border border-slate-200 shadow-lg py-2 overflow-hidden">
                    {denominationLinks.map((denomItem) => (
                      <a
                        key={denomItem.route}
                        role="menuitem"
                        href={denomItem.route}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(denomItem.route);
                        }}
                        className={`flex items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F8FAFC] ${
                          route === denomItem.route ? "bg-[#F8FAFC]" : ""
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: denomItem.dotColor }}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-bold text-[#0F172A]">
                            {denomItem.label}
                          </span>
                          <span className="block text-[11px] font-medium text-[#475569]">
                            {denomItem.subtitle}
                          </span>
                        </span>
                      </a>
                    ))}
                    <div className="border-t border-slate-200 mt-1 pt-1">
                      <a
                        role="menuitem"
                        href="/denominations"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate("/denominations");
                        }}
                        className="block px-4 py-2 text-xs font-bold text-[#047857] hover:bg-[#F8FAFC] transition-colors"
                      >
                        Compare All 4 Denominations
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.slice(1).map((item) => {
              const isActive = route === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route);
                  }}
                  className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#047857] ${
                    isActive
                      ? "text-[#0F172A] font-bold underline underline-offset-8 decoration-[#059669] decoration-2"
                      : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Bag Drawer Toggle + Mobile Menu button) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-bold hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <ShoppingBag className="w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
              <span className="tabular-nums">Bag ({totalBagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg border border-slate-300 text-[#0F172A] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer with Expandable Denominations Sub-Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-3"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="text-sm font-semibold text-[#0F172A]"
            >
              Home
            </a>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigate("/shop");
              }}
              className="text-sm font-semibold text-[#1E293B] hover:text-[#047857]"
            >
              Shop
            </a>

            {/* Mobile Expandable Denominations Toggle */}
            <div className="space-y-2">
              <button
                type="button"
                aria-expanded={mobileDenomOpen}
                onClick={() => setMobileDenomOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-sm font-semibold text-[#1E293B] hover:text-[#047857] cursor-pointer"
              >
                <span>Denominations</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileDenomOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileDenomOpen && (
                <div className="pl-4 flex flex-col gap-2.5 py-1">
                  {denominationLinks.map((denomItem) => (
                    <a
                      key={denomItem.route}
                      href={denomItem.route}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(denomItem.route);
                      }}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B] hover:text-[#047857]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: denomItem.dotColor }}
                      />
                      <span>{denomItem.label}</span>
                    </a>
                  ))}
                  <a
                    href="/denominations"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/denominations");
                    }}
                    className="text-xs font-bold text-[#047857]"
                  >
                    Compare All 4 Notes
                  </a>
                </div>
              )}
            </div>

            {navItems.slice(1).map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.route);
                }}
                className="text-sm font-semibold text-[#1E293B] hover:text-[#047857]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {route === "/" && <HomePage onNavigate={navigate} onAddToCart={addToCart} />}
        {route === "/shop" && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            sortBy={sortBy}
            onChangeSort={setSortBy}
            onNavigate={navigate}
            onAddToCart={addToCart}
          />
        )}
        {isDenomRouteActive && (
          <DenominationsPage
            activeDenom={activeDenomKey}
            onNavigate={navigate}
            onAddToCart={addToCart}
          />
        )}
        {route === "/shop/50-pound-prop-money-stack" && (
          <ProductDetailPage
            product={activeProduct}
            onNavigate={navigate}
            onAddToCart={addToCart}
          />
        )}
        {route === "/compliance" && <CompliancePage onNavigate={navigate} />}
        {route === "/bulk-orders" && <BulkOrdersPage onNavigate={navigate} />}
        {route === "/terms" && <TermsPage onNavigate={navigate} />}
        {route === "/shipping-returns" && <ShippingReturnsPage onNavigate={navigate} />}
        {route === "/privacy-policy" && <PrivacyPolicyPage onNavigate={navigate} />}
        {route === "/contact" && <ContactPage onNavigate={navigate} />}
      </main>

      {/* Semantic UK Storefront Footer */}
      <footer className="bg-[#162238] text-slate-100 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <p className="font-display font-extrabold text-base text-white">
              UK Prop Notes
            </p>
            <p className="text-xs text-slate-200 leading-relaxed">
              UK Prop Notes — Cinema-Grade, Bank of England Compliant Film &amp; TV Currency. Bulk
              prop money supplier UK serving film production prop currency London, theatre, and
              music video shoots.
            </p>
            <p className="text-xs font-mono font-semibold text-[#FCD34D]">ukpropnotes.co.uk</p>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-white text-sm">Shop Prop Pounds UK</p>
            <ul className="space-y-2 text-slate-200">
              <li>
                <a
                  href="/shop/5-pound-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find((p) => p.slug === "5-pound-prop-money-stack"),
                    });
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  £5 Prop Money Stack UK
                </a>
              </li>
              <li>
                <a
                  href="/shop/10-pound-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find((p) => p.slug === "10-pound-prop-money-stack"),
                    });
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  £10 Single Sided Prop Pounds
                </a>
              </li>
              <li>
                <a
                  href="/shop/20-pound-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find((p) => p.slug === "20-pound-prop-money-stack"),
                    });
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  £20 Prop Money Stack UK
                </a>
              </li>
              <li>
                <a
                  href="/shop/50-pound-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find((p) => p.slug === "50-pound-prop-money-stack"),
                    });
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  £50 Prop Money Stack 100 Notes
                </a>
              </li>
              <li>
                <a
                  href="/shop/mixed-5-10-20-50-prop-money-stack"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shop/50-pound-prop-money-stack", {
                      product: PRODUCTS.find(
                        (p) => p.slug === "mixed-5-10-20-50-prop-money-stack"
                      ),
                    });
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  Mixed £5, £10, £20 &amp; £50 Stack
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-white text-sm">Production Desk</p>
            <ul className="space-y-2 text-slate-200">
              <li>
                <a
                  href="/denominations"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/denominations");
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  All 4 Denominations (£5–£50)
                </a>
              </li>
              <li>
                <a
                  href="/compliance"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/compliance");
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  Bank of England Compliance Guide
                </a>
              </li>
              <li>
                <a
                  href="/bulk-orders"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/bulk-orders");
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  Bulk &amp; Aged Note Quotes
                </a>
              </li>
              <li>
                <a
                  href="/shipping-returns"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/shipping-returns");
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/contact");
                  }}
                  className="hover:text-[#FCD34D] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="font-display font-bold text-white text-sm">London Dispatch Hub</p>
            <p className="text-slate-200 leading-relaxed">
              Unit 14, Park Royal Studio Park
              <br />
              London NW10 7SU, United Kingdom
            </p>
            <p className="text-white font-mono font-semibold">orders@ukpropnotes.co.uk</p>
            <p>
              <a
                href={getWhatsAppUrl("Hello UK Prop Notes, I would like to enquire about UK prop banknotes.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#34D399] hover:text-[#FCD34D] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-2.99s.74-2.12 1.01-2.41c.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </p>
            <p className="text-[#34D399] font-semibold">
              UK prop cash next day delivery before 4:00 PM GMT
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 px-6 py-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-200">
            <p>© {new Date().getFullYear()} UK Prop Notes Ltd. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/terms");
                }}
                className="hover:text-[#FCD34D] transition-colors"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="/shipping-returns"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/shipping-returns");
                }}
                className="hover:text-[#FCD34D] transition-colors"
              >
                Shipping &amp; Returns
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/privacy-policy");
                }}
                className="hover:text-[#FCD34D] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/contact");
                }}
                className="hover:text-[#FCD34D] transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 left-5 z-40 rounded-lg bg-[#162238] text-white px-4 py-2.5 text-xs font-bold shadow-lg border border-[#F5C542]/40"
        >
          {toastMessage}
        </div>
      )}

      {/* Floating Icon-Only WhatsApp Button */}
      <a
        href={getWhatsAppUrl("Hello UK Prop Notes, I have an enquiry about prop money.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with UK Prop Notes on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center shadow-lg ring-1 ring-white/25 transition-all hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-2.99s.74-2.12 1.01-2.41c.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>

      {/* Slide-Over Shopping Cart Drawer & Checkout Mockup */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
    </div>
  );
}
