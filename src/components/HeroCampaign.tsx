import { getImageProps } from "next/image";
import { person } from "@/content/person";

type HeroCampaignProps = {
  imageSrc: string;
  imageAlt: string;
  mobileImageSrc: string;
};

export function HeroCampaign({ imageSrc, imageAlt, mobileImageSrc }: HeroCampaignProps) {
  const common = { alt: imageAlt, priority: true, sizes: "(min-width: 1116px) 1116px, 100vw" };
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...common, src: mobileImageSrc, width: 1116, height: 1980 });
  const { props: desktopProps } = getImageProps({
    ...common,
    src: imageSrc,
    width: 2818,
    height: 1406,
    sizes: "100vw",
  });

  return (
    <section className="hero hero-poster" aria-labelledby="hero-name">
      <h1 id="hero-name" className="sr-only">{person.publicName}</h1>
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={mobileSrcSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt vem de getImageProps */}
        <img {...desktopProps} className="hero-poster-image" />
      </picture>
      <a className="hero-next" href="#agradecimento">
        <span>Feche com a Jaque também</span>
        <span className="hero-next-symbol" aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
