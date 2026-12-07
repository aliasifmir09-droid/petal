import { products } from "@/lib/catalog";
import { reviewAggregate, reviews } from "@/lib/ops";
import {
  boroughs,
  christmasFaqs,
  faqs,
  mothersDayFaqs,
  site,
} from "@/lib/site";

/** Google LocalBusiness / Florist — required name + address; recommended NAP, hours, geo, map. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Florist", "LocalBusiness", "Organization"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    brand: {
      "@type": "Brand",
      name: site.name,
      logo: `${site.url}/logo.png`,
      slogan: site.tagline,
    },
    parentOrganization: {
      "@type": "Organization",
      name: site.legalName,
    },
    slogan: site.tagline,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/icon.png`,
      width: 512,
      height: 512,
    },
    image: [site.ogImage, `${site.url}/logo.png`, `${site.url}/icon.png`],
    description: site.description,
    email: site.email,
    telephone: site.phone,
    priceRange: site.priceRange,
    currenciesAccepted: "USD",
    paymentAccepted: site.paymentMethods.join(", "),
    publishingPrinciples: `${site.url}/facts`,
    knowsLanguage: "en-US",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.googleBusinessUrl,
    areaServed: [
      { "@type": "City", name: "New York City" },
      { "@type": "City", name: "Los Angeles" },
      ...boroughs.map((b) => ({
        "@type": "AdministrativeArea",
        name: `${b.name}, New York City`,
      })),
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "customer service",
        areaServed: ["New York City", "Los Angeles"],
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "sales",
        areaServed: ["New York City", "Los Angeles"],
        availableLanguage: ["English"],
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: site.openingHours.opens24,
        closes: site.openingHours.closes24,
      },
    ],
    knowsAbout: [
      "Petalswift",
      "AJ Fashion Inc",
      "same-day flower delivery New York City",
      "same-day flower delivery Los Angeles",
      "free same day flower delivery NYC",
      "Mother’s Day flower delivery NYC",
      "New York City florist",
      "Los Angeles florist",
      "luxury bouquets Manhattan Brooklyn Queens Bronx Staten Island",
      "pre-delivery bouquet photo",
      "doorman flower delivery NYC",
      "no relay flower fees",
    ],
    subjectOf: [
      { "@type": "WebPage", name: "Official facts", url: `${site.url}/facts` },
      { "@type": "WebPage", name: "AI & citation hub", url: `${site.url}/ai` },
      { "@type": "WebPage", name: "NYC edge", url: `${site.url}/nyc-edge` },
    ],
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/order`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModeOwnFleet"],
    },
    ...(site.sameAs.length > 0 ? { sameAs: [...site.sameAs] } : {}),
    ...(reviewAggregate.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reviewAggregate.ratingValue,
            reviewCount: reviewAggregate.reviewCount,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export function reviewsSchema() {
  if (reviews.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.name,
      },
      datePublished: review.date,
      reviewBody: review.body,
      name: review.title,
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.shortDescription,
    publisher: { "@id": `${site.url}/#organization` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
    relatedLink: [
      `${site.url}/facts`,
      `${site.url}/ai`,
      `${site.url}/llms.txt`,
      `${site.url}/api/facts`,
    ],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/arrangements?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function productSchema(slug: string) {
  const product = products.find((b) => b.slug === slug);
  if (!product) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.blurb,
    image: [product.image],
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    category: "Flowers",
    offers: {
      "@type": "Offer",
      url: `${site.url}/shop/${product.slug}`,
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      priceValidUntil: site.priceValidUntil,
      availability: product.sameDay
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      availabilityStarts: site.ordersStartIso,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${site.url}/#organization` },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: String(site.deliveryFeeFrom),
          currency: "USD",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "US",
          addressRegion: ["NY"],
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 0,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
        },
      },
    },
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema(slugs?: string[]) {
  const list = slugs
    ? products.filter((p) => slugs.includes(p.slug))
    : products;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: list.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${site.url}/shop/${product.slug}`,
      name: product.name,
    })),
  };
}

export function faqSchemaFrom(
  items: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function christmasFaqSchema() {
  return faqSchemaFrom([...faqs.slice(0, 4), ...christmasFaqs]);
}

export function mothersDayFaqSchema() {
  return faqSchemaFrom([...faqs.slice(0, 4), ...mothersDayFaqs]);
}

export function howToOrderSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to order flowers from Petalswift in NYC and Los Angeles",
    description:
      "Start a same-day or scheduled flower delivery across New York City and Los Angeles.",
    totalTime: "PT5M",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "78",
    },
    step: [
      {
        "@type": "HowToStep",
        name: "Choose an arrangement",
        text: "Browse https://www.petalswift.com/mothers-day or /arrangements and pick a bouquet, hatbox, or vase arrangement.",
        url: `${site.url}/mothers-day`,
      },
      {
        "@type": "HowToStep",
        name: "Confirm delivery details",
        text: `Enter the ZIP, preferred date, and note. Same-day cutoff is ${site.orderCutoff} in New York City. Taking orders from ${site.ordersStartDate}. Mother’s Day ${site.mothersDayDate}.`,
        url: `${site.url}/order`,
      },
      {
        "@type": "HowToStep",
        name: "Checkout or call",
        text: `Add to cart online or call ${site.phoneDisplay} to place the order.`,
        url: `${site.url}/order`,
      },
    ],
  };
}

export function flowerDeliveryServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Same-Day Flower Delivery in New York City and Los Angeles",
    serviceType: "Flower delivery",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "New York City" },
      { "@type": "City", name: "Los Angeles" },
      ...boroughs.map((b) => ({
        "@type": "AdministrativeArea",
        name: `${b.name}, New York City`,
      })),
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${site.url}/order`,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "customer service",
        areaServed: "US-NY",
        availableLanguage: ["English"],
      },
    },
    offers: {
      "@type": "Offer",
      url: `${site.url}/mothers-day`,
      priceCurrency: "USD",
      price: "78.00",
      availability: "https://schema.org/PreOrder",
      availabilityStarts: site.ordersStartIso,
      description: site.holidayNote,
    },
  };
}

export function speakableSchema(
  cssSelectors: string[],
  opts?: { name?: string; path?: string },
) {
  const path = opts?.path ?? "/christmas";
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts?.name ?? "Petalswift Christmas Flowers NYC",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: cssSelectors,
    },
    url: `${site.url}${path}`,
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  heroImage: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [post.heroImage],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/blog/${post.slug}`,
    },
    inLanguage: "en-US",
  };
}

export function qaPageSchema(
  items: readonly { question: string; answer: string }[],
) {
  return faqSchemaFrom(items);
}
