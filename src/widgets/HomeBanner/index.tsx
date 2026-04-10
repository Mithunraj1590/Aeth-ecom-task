import Image from "next/image";
import Link from "next/link";

const BANNER_STATS = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
] as const;

export default function HomeBanner() {
  return (
    <section
      className="h-full w-full lg:h-screen bg-[#F2F0F1]"
      data-aos="fade-up"
      data-aos-delay="40"
    >
       <div className="lg:absolute bottom-0 left-0 w-full pt-[100px] lg:pt-0">
       <div className="container">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div className="flex flex-col ">
            <h1 className="hero-h1 font-display text-balance text-foreground">
              Find clothes that match your style
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-base mt-4">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of
              style.
            </p>
            <div>
              <Link href="/products" className="btn btn-primary mt-7 w-full lg:w-auto">
                Shop now
              </Link>
            </div>

            <div
              className="mt-5 grid w-full max-w-xl grid-cols-2 gap-x-4 gap-y-5 sm:mt-7 md:gap-x-6 md:gap-y-6 lg:flex lg:max-w-none lg:gap-8"
              role="list"
              aria-label="Store highlights"
            >
              {BANNER_STATS.map((stat) => (
                <div
                  key={stat.label}
                  role="listitem"
                  className="flex min-w-0 flex-1 flex-col gap-1 [&:nth-child(1)]:border-r [&:nth-child(1)]:border-border [&:nth-child(1)]:pr-4 sm:[&:nth-child(1)]:pr-6 [&:nth-child(3)]:col-span-2 [&:nth-child(3)]:justify-self-center lg:min-w-22 lg:border-l lg:border-border lg:pl-6 lg:first:border-l-0 lg:first:pl-0 lg:[&:nth-child(1)]:border-r-0 lg:[&:nth-child(1)]:pr-0"
                  aria-label={`${stat.value} ${stat.label}`}
                >
                  <p className="m-0 font-sans text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl md:text-[2rem]">
                    {stat.value}
                  </p>
                  <p className="m-0 max-w-48 text-sm leading-snug text-muted-foreground sm:max-w-none sm:text-[14px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md overflow-visible aspect-676/663 lg:mx-0 lg:max-w-none lg:justify-self-end">
            <Image
              src="/Vector.png"
              alt=""
              width={80}
              height={80}
              className="pointer-events-none absolute right-2 top-5 z-10 h-auto w-16 sm:right-3 sm:top-9 sm:w-20 md:w-24 lg:w-[80px]"
              aria-hidden
            />
              <Image
              src="/Vector.png"
              alt=""
              width={54}
              height={54}
              className="pointer-events-none absolute left-5 bottom-2 z-10 h-auto w-10 sm:left-7 sm:bottom-[45%] sm:w-20 md:w-24 lg:w-[54px]"
              aria-hidden
            />
            <figure className="relative m-0 h-full w-full overflow-hidden">
              <Image
                src="/images/banner.png"
                alt="Models wearing seasonal collection"
                width={676}
                height={663}
                className="h-full w-full object-cover object-center"
                sizes="(min-width: 1024px) min(50vw, 640px), (min-width: 768px) 80vw, 100vw"
                priority
              />
            </figure>
          </div>
        </div>
      </div>
       </div>
    </section>
  );
}
