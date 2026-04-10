import Image from "next/image";
import Link from "next/link";

const DRESS_STYLES = [
  {
    label: "Casual",
    href: "/products?style=casual",
    imageSrc: "/images/casual.png",
    imageAlt: "Casual dress style",
    cardClassName: "md:col-span-5",
  },
  {
    label: "Formal",
    href: "/products?style=formal",
    imageSrc: "/images/formal.png",
    imageAlt: "Formal dress style",
    cardClassName: "md:col-span-7",
  },
  {
    label: "Party",
    href: "/products?style=party",
    imageSrc: "/images/party.png",
    imageAlt: "Party dress style",
    cardClassName: "md:col-span-7",
  },
  {
    label: "Gym",
    href: "/products?style=gym",
    imageSrc: "/images/gym.png",
    imageAlt: "Gym dress style",
    cardClassName: "md:col-span-5",
  },
] as const;

export default function BrowseByStyle() {
  return (
    <section
      className="bg-background py-12 sm:py-14 md:py-16 lg:py-20"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <div className="container">
        <div className="rounded-[24px] bg-[#f0f0f0] px-4 py-10 sm:px-6 sm:py-12 md:px-8 lg:px-16 lg:py-14">
          <h2 className="hero-h2 m-0 text-center font-sans font-extrabold uppercase tracking-tight text-black">
            Browse by Dress Style
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:mt-10 md:grid-cols-12 md:gap-5 lg:mt-12 lg:gap-6">
            {DRESS_STYLES.map((style) => (
              <Link
                key={style.label}
                href={style.href}
                className={`group relative h-48 overflow-hidden rounded-[20px] bg-white sm:h-56 md:h-64 ${style.cardClassName}`}
              >
                <Image
                  src={style.imageSrc}
                  alt={style.imageAlt}
                  fill
                  className="object-cover object-right transition-transform duration-300 group-hover:scale-105"
                  sizes="(min-width: 1200px) 45vw, (min-width: 768px) 50vw, 100vw"
                />
                <span className="absolute left-6 top-5 z-10 text-3xl font-bold tracking-tight text-black">
                  {style.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
