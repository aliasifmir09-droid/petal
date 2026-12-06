import { blooms, colors, occasions, recipients, styles } from "@/lib/catalog";

/**
 * Shop-by groups modeled on major online florist category menus
 * (occasion / flower type / color / design / recipient), branded for
 * Petalswift New York City and Los Angeles — no third-party brand names.
 */

export type CategoryLink = {
  slug: string;
  name: string;
  href: string;
  blurb?: string;
};

export type CategoryGroup = {
  id: string;
  title: string;
  intro: string;
  links: CategoryLink[];
};

export const categoryGroups: CategoryGroup[] = [
  {
    id: "occasion",
    title: "Shop by occasion",
    intro:
      "Birthday, anniversary, romance, Mother’s Day, and more—same-day across New York City and Los Angeles.",
    links: occasions.map((o) => ({
      slug: o.slug,
      name: o.name,
      href: `/occasions/${o.slug}`,
      blurb: o.blurb,
    })),
  },
  {
    id: "flower-type",
    title: "Shop by flower type",
    intro:
      "Roses, tulips, lilies, sunflowers, orchids, peonies, and mixed bouquets composed to order.",
    links: blooms.map((b) => ({
      slug: b.slug,
      name: b.name,
      href: `/flowers/${b.slug}`,
      blurb: `${b.name} flower delivery in New York City and Los Angeles.`,
    })),
  },
  {
    id: "color",
    title: "Shop by color",
    intro: "Pink, red, yellow, white, orange, blue & purple, and soft pastels.",
    links: colors.map((c) => ({
      slug: c.slug,
      name: c.name,
      href: `/colors/${c.slug}`,
      blurb: `${c.name} flowers for NYC and LA delivery.`,
    })),
  },
  {
    id: "design",
    title: "Shop by design",
    intro:
      "Bouquets, vase arrangements, flowers in a box, hatboxes, stands, premium, and forever roses.",
    links: styles.map((s) => ({
      slug: s.slug,
      name: s.name,
      href: `/styles/${s.slug}`,
      blurb: s.blurb,
    })),
  },
  {
    id: "recipient",
    title: "Shop by recipient",
    intro:
      "For her, for him, partner, parents, friends, colleagues, and family—filters that match how people shop.",
    links: recipients.map((r) => ({
      slug: r.slug,
      name: r.name,
      href: `/for/${r.slug}`,
      blurb: `Flower delivery ${r.name.toLowerCase()} in New York City and Los Angeles.`,
    })),
  },
];

export function getCategoryGroup(id: string) {
  return categoryGroups.find((g) => g.id === id);
}
