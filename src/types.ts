export type PageRoute =
  | "/"
  | "/shop"
  | "/denominations"
  | "/shop/5-pound-notes"
  | "/shop/10-pound-notes"
  | "/shop/20-pound-notes"
  | "/shop/50-pound-notes"
  | "/shop/50-pound-prop-money-stack"
  | "/compliance"
  | "/bulk-orders"
  | "/terms"
  | "/shipping-returns"
  | "/privacy-policy"
  | "/contact";

export type ProductCategory =
  | "All"
  | "£5 Notes"
  | "£10 Notes"
  | "£20 Notes"
  | "£50 Notes"
  | "Mixed Bundles";

export type SortOption = "best-selling" | "price-asc" | "price-desc";

export type DenominationKey = "10" | "20" | "50";

export interface ProductSpec {
  dimensions: string;
  genuineComparison: string;
  paperStock: string;
  cameraFinish: string;
  markings: string;
  contents: string;
}

export interface Product {
  id: string;
  slug: string;
  seoPrimaryKeyword: string;
  seoTitle: string;
  seoDescription: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "All">;
  denomination: "5" | DenominationKey | "mixed" | "bands";
  priceGbp: number;
  compareAtGbp?: number;
  faceValueLabel: string;
  noteCount: number;
  summary: string;
  badgeText?: string;
  imageUrl?: string;
  imageAlt: string;
  visualVariant:
    | "stack-5"
    | "stack-20"
    | "stack-50"
    | "stack-10"
    | "mixed-bundle"
    | "briefcase"
    | "money-rain"
    | "bank-bands";
  bestSellerRank: number;
  rating: number;
  reviewCount: number;
  specs: ProductSpec;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  priceGbp: number;
  quantity: number;
  imageUrl?: string;
  visualVariant: Product["visualVariant"];
  subtitle: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  city: string;
  productionType: string;
}

export interface FaqInternalLink {
  label: string;
  route: PageRoute;
  productSlug?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  internalLinks?: FaqInternalLink[];
}
