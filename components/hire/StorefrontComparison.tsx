import Image from "next/image";

const views = [
  {
    label: "Existing website",
    src: "/images/mohini-live.jpg",
    alt: "Mohini Creations homepage with a search bar and a dining room rug beneath a Shop Now link",
    caption: "The shop opens with a room photograph and a single invitation to shop. If you know what you want, you can search right at the top.",
  },
  {
    label: "My redesign concept",
    src: "/images/mohini-concept.jpg",
    alt: "Redesigned homepage with a definition of dhurrie and separate Find your size and Shop all rugs buttons",
    caption: "I put the size question first. You can work out what fits your room or go straight to the full collection.",
  },
];

export default function StorefrontComparison() {
  return (
    <section className="storefront" aria-labelledby="storefront-title">
      <h2 id="storefront-title">Two ways into the same rug shop</h2>
      <p>Here’s the <a href="https://mohinicreations.com/">Mohini Creations website</a> alongside my independent redesign concept. Both screenshots show the same amount of screen space.</p>
      <div className="storefront-pair">
        {views.map(({ label, src, alt, caption }) => (
          <figure key={src}>
            <a href={src} target="_blank" rel="noopener" aria-label={label + " — open full-size screenshot in a new tab"}>
              <span>{label}<small>Full size ↗</small></span>
              <Image src={src} alt={alt} width={1440} height={900}
                sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1200px) 46vw, 536px" />
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
