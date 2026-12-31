import { fetchClinicOverview } from "@/lib/go-client";
import { PerspectiveHero } from "@/components/motion/PerspectiveHero";
import { TulsaPortalSequence } from "@/components/motion/TulsaPortalSequence";
import { TreatmentsLedger } from "@/components/sections/TreatmentsLedger";
import { DentalArtSpread } from "@/components/sections/DentalArtSpread";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { FaqLedger } from "@/components/sections/FaqLedger";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data } = await fetchClinicOverview();

  return (
    <>
      <PerspectiveHero metrics={data.metrics} />
      <TulsaPortalSequence />
      <TreatmentsLedger treatments={data.treatments} />
      <DentalArtSpread citations={data.citations} />
      <FounderSpotlight founder={data.founder} variant="home" />
      <FaqLedger faqs={data.faqs} />
    </>
  );
}