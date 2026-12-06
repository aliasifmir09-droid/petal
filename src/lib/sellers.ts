import { products, type Product } from "@/lib/catalog";
import { boroughs } from "@/lib/site";

export type SellerStatus = "pending" | "approved" | "live";

export type SellerShop = {
  slug: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  borough: string;
  neighborhood: string;
  addressLine: string;
  blurb: string;
  specialties: string[];
  sameDay: boolean;
  status: SellerStatus;
  commissionPercent: number;
  joined: string;
  image: string;
  imageAlt: string;
  /** White-glove founding partner (first 20 shops). */
  foundingPartner?: boolean;
  /** Pin to top of borough / neighborhood landing modules. */
  featured?: boolean;
  /** Remaining 0% commission marketplace orders. */
  freeOrderCredits?: number;
  deliveryZips?: string[];
  hours?: string;
  payoutMethod?: "paypal" | "bank" | "unset";
  payoutHandle?: string;
  inviteToken?: string;
};

export type SellerListingDraft = {
  id: string;
  name: string;
  blurb: string;
  price: number;
  size: "Classic" | "Signature" | "Grand";
  sameDay: boolean;
  createdAt: string;
};

export type SellerAccount = {
  shop: Omit<SellerShop, "status" | "commissionPercent" | "joined" | "image" | "imageAlt"> & {
    status: SellerStatus;
    commissionPercent: number;
    joined: string;
    image?: string;
    imageAlt?: string;
    foundingPartner?: boolean;
    featured?: boolean;
    freeOrderCredits?: number;
    deliveryZips?: string[];
    hours?: string;
    payoutMethod?: "paypal" | "bank" | "unset";
    payoutHandle?: string;
    inviteToken?: string;
  };
  listings: SellerListingDraft[];
};

export const SELLER_STORAGE_KEY = "petalswift-seller-account-v1";
/** Platform keeps ~20–25%; marketing copy: florists keep 75%–80%. */
export const PLATFORM_COMMISSION_PERCENT = 20;

/** Launch partner shops already selling on the marketplace. */
export const partnerShops: SellerShop[] = [
  {
    slug: "petalswift-atelier",
    name: "Petalswift Atelier",
    ownerName: "Petalswift",
    email: "hello@petalswift.com",
    phone: "+1-917-460-5550",
    borough: "queens",
    neighborhood: "Office",
    addressLine: "37-68 74th Street, Jackson Heights, NY 11372",
    blurb:
      "House atelier composing same-day Classic, Signature, and Grand bouquets for all five boroughs.",
    specialties: ["Same-day NYC", "Christmas", "Corporate", "Hatboxes"],
    sameDay: true,
    status: "live",
    commissionPercent: 0,
    joined: "2026-11-01",
    image:
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Petalswift atelier florist composing stems",
  },
  {
    slug: "greenpoint-stem-co",
    name: "Greenpoint Stem Co.",
    ownerName: "Maya Ortiz",
    email: "maya@greenpointstem.example",
    phone: "+1-718-555-0142",
    borough: "brooklyn",
    neighborhood: "Greenpoint",
    addressLine: "Greenpoint, Brooklyn, NY",
    blurb:
      "Garden-forward hand-ties and vase arrangements with wild texture—ideal for brownstones and host gifts.",
    specialties: ["Garden style", "Lily-free", "Weekend host gifts"],
    sameDay: true,
    status: "live",
    commissionPercent: 0,
    joined: "2026-11-18",
    image:
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Garden-style bouquet from Greenpoint Stem Co.",
    foundingPartner: true,
    featured: true,
    freeOrderCredits: 10,
    deliveryZips: ["11222", "11211", "11249", "11205"],
    hours: "Tue–Sun 9:00am–6:00pm ET",
    inviteToken: "ps-wg-greenpoint-stem",
  },
  {
    slug: "chelsea-cut-flowers",
    name: "Chelsea Cut Flowers",
    ownerName: "James Park",
    email: "james@chelseacut.example",
    phone: "+1-212-555-0198",
    borough: "manhattan",
    neighborhood: "Chelsea",
    addressLine: "Chelsea, Manhattan, NY",
    blurb:
      "Architectural whites and corporate lobby florals with timed Midtown and hotel handoffs.",
    specialties: ["Corporate", "Hotel arrivals", "White architectural"],
    sameDay: true,
    status: "live",
    commissionPercent: 0,
    joined: "2026-11-20",
    image:
      "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Architectural white arrangement from Chelsea Cut Flowers",
    foundingPartner: true,
    featured: true,
    freeOrderCredits: 10,
    deliveryZips: ["10001", "10011", "10018", "10036"],
    hours: "Mon–Sat 8:00am–7:00pm ET",
    inviteToken: "ps-wg-chelsea-cut",
  },
];

export function getSeller(slug: string) {
  return partnerShops.find((s) => s.slug === slug);
}

export function getLiveSellers() {
  return partnerShops.filter((s) => s.status === "live");
}

export function getFeaturedSellersForBorough(boroughSlug: string) {
  return getLiveSellers()
    .filter((s) => s.featured && s.borough === boroughSlug)
    .sort((a, b) => Number(Boolean(b.foundingPartner)) - Number(Boolean(a.foundingPartner)));
}

export function productsForSeller(sellerSlug: string): Product[] {
  return products.filter((p) => p.sellerSlug === sellerSlug);
}

export function sellerForProduct(product: Product) {
  if (!product.sellerSlug) return getSeller("petalswift-atelier");
  return getSeller(product.sellerSlug) ?? getSeller("petalswift-atelier");
}

export function boroughLabel(slug: string) {
  return boroughs.find((b) => b.slug === slug)?.name ?? slug;
}

export function slugifyShopName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}
