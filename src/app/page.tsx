import { AboutPreview } from "@/components/AboutPreview";
import { DataCenterHighlight } from "@/components/DataCenterHighlight";
import { HeroCampaign } from "@/components/HeroCampaign";
import { HomeCta } from "@/components/HomeCta";
import { PrioritiesSection } from "@/components/PrioritiesSection";
import { VoteThanksSection } from "@/components/VoteThanksSection";
import { heroPhoto, heroPhotoMobile, introPhoto, photos } from "@/lib/photos";

export default function HomePage() {
  return (
    <>
      <HeroCampaign
        imageSrc={heroPhoto}
        mobileImageSrc={heroPhotoMobile}
        imageAlt={photos.fechadoComJaque.alt}
      />
      <DataCenterHighlight />
      <VoteThanksSection />
      <AboutPreview imageSrc={introPhoto} imageAlt={photos.retratoBracos.alt} />
      <PrioritiesSection />
      <HomeCta />
    </>
  );
}
