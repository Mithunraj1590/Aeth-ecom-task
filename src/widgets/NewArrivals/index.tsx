"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ProductCard, type ProductCardProps } from "@/components/ProductCard";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

export default function NewArrivals({
  title,
  products,
}: {
  title: string;
  products: ProductCardProps[];
}) {
  const pathname = usePathname();
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (!swiper) return;
    // Recalculate layout when returning via client-side navigation.
    requestAnimationFrame(() => {
      swiper.update();
      swiper.slideTo(0, 0);
    });
  }, [swiper, pathname, products.length]);

  return (
    <section
      className=" bg-background py-12 sm:py-14 md:py-16 lg:py-20 h-full overflow-hidden"
      data-aos="fade-up"
      data-aos-delay="80"
    >
      <div className="container">
        <h2 className="hero-h2 m-0 text-center font-sans font-extrabold uppercase tracking-wide text-foreground">
          {title}
        </h2>

        <div className="mt-8 sm:mt-10 lg:mt-12">
          {products.length > 0 ? (
            <Swiper
              className="!overflow-visible"
              onSwiper={setSwiper}
              observer
              observeParents
              spaceBetween={16}
              slidesPerView={1.9}
              breakpoints={{
                576: { slidesPerView: 2.2, spaceBetween: 18 },
                768: { slidesPerView: 3, spaceBetween: 20 },
                992: { slidesPerView: 4, spaceBetween: 20 },
                1200: { slidesPerView: 4, spaceBetween: 24 },
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.href}>
                  <ProductCard {...product} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="rounded-2xl border border-black/10 bg-white px-6 py-12 text-center">
              <p className="m-0 text-base font-medium text-black/65">No products found.</p>
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-center sm:mt-12 lg:mt-14">
          <Link href="/products" className="btn btn-outline">
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
