import type { Metadata } from "next";
import { Collection } from "@/components/Collection";
import { Craft } from "@/components/Craft";
import { DeliveryChecker } from "@/components/DeliveryChecker";
import { FinalCta } from "@/components/FinalCta";
import { FloristsStrip } from "@/components/FloristsStrip";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { MarketSeoCopy } from "@/components/MarketSeoCopy";
import { MotionReveal } from "@/components/MotionReveal";
import { NycPromise } from "@/components/NycPromise";
import { OccasionsStrip } from "@/components/OccasionsStrip";
import { OpsTruthBar } from "@/components/OpsTruthBar";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Reviews } from "@/components/Reviews";
import { SizeGuide } from "@/components/SizeGuide";
import { TrustBar } from "@/components/TrustBar";
import { atelierPhotos, deliveryPhotos } from "@/lib/ops";
import {
  breadcrumbSchema,
  faqSchema,
  flowerDeliveryServiceSchema,
  howToOrderSchema,
  reviewsSchema,
} from "@/lib/structured-data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Petalswift — Same-Day NYC Flowers, Free Delivery $100+",
  },
  description: site.description,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
  },
};

export default function Home() {
  const reviewLd = reviewsSchema();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          howToOrderSchema(),
          flowerDeliveryServiceSchema(),
          faqSchema(),
          ...(reviewLd ? [reviewLd] : []),
        ]}
      />
      <Hero />
      <OpsTruthBar />
      <MotionReveal>
        <TrustBar />
      </MotionReveal>
      <MotionReveal delay={1} variant="soft">
        <HowItWorks />
      </MotionReveal>
      <MotionReveal delay={1}>
        <OccasionsStrip />
      </MotionReveal>
      <MotionReveal variant="soft">
        <Craft />
      </MotionReveal>
      <MotionReveal delay={1}>
        <Collection />
      </MotionReveal>
      <MotionReveal>
        <SizeGuide />
      </MotionReveal>
      <MotionReveal delay={1} variant="soft">
        <FloristsStrip />
      </MotionReveal>
      <MotionReveal>
        <PhotoStrip
          title="Atelier craft and delivery photography."
          intro="Florist work and delivery handoffs—operational proof, not decoration."
          photos={[...atelierPhotos.slice(0, 2), ...deliveryPhotos.slice(0, 2)]}
        />
      </MotionReveal>
      <MotionReveal delay={1}>
        <Reviews />
      </MotionReveal>
      <MotionReveal variant="soft">
        <NycPromise />
      </MotionReveal>
      <MotionReveal>
        <MarketSeoCopy />
      </MotionReveal>
      <MotionReveal delay={1}>
        <section className="site-shell pb-24 md:pb-28">
          <DeliveryChecker />
        </section>
      </MotionReveal>
      <MotionReveal variant="soft">
        <FinalCta />
      </MotionReveal>
    </>
  );
}
