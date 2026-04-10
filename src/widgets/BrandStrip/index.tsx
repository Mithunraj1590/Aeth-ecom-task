import Image from "next/image";

const BRANDS = [
  { name: "Versace", src: "/images/brands/versace.png", width: 167, height: 34 },
  { name: "Zara", src: "/images/brands/zara.png", width: 91, height: 38 },
  { name: "Gucci", src: "/images/brands/gucci.png", width: 156, height: 33 },
  { name: "Prada", src: "/images/brands/prada.png", width: 194, height: 32 },
  {
    name: "Calvin Klein",
    src: "/images/brands/calvinklein.png",
    width: 207,
    height: 34,
  },
] as const;

export default function BrandStrip() {
  return (
    <section
      className="w-full bg-black py-9 sm:py-10 md:py-11 lg:py-12"
      aria-label="Featured brands"
      data-aos="fade-up"
      data-aos-delay="60"
    >
      <div className="container">
        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-8 gap-y-6 p-0 sm:gap-x-10 md:gap-x-8 lg:flex-nowrap lg:justify-between lg:gap-x-6 xl:gap-x-12">
          {BRANDS.map((brand) => (
            <li key={brand.name} className="shrink-0">
              <Image
                src={brand.src}
                alt={brand.name}
                width={brand.width}
                height={brand.height}
                className="h-auto max-h-10 w-auto max-w-none object-contain sm:max-h-11"
              />
            </li>
          ))}
        </ul>
        <div className="sr-only">
          {BRANDS.map((brand) => (
            <span key={brand.name}>
              {brand.name}
              {" "}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
