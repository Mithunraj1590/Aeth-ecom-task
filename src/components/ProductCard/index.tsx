"use client";

import Image from "next/image";
import Link from "next/link";
import { addToCart } from "@/store/cartSlice";
import { useAppDispatch } from "@/store/hooks";

const STAR_FILL = "#FFC107";
const STAR_EMPTY = "#D1D5DB";

function StarFull() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill={STAR_FILL}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function StarHalf() {
  return (
    <span className="relative inline-flex h-[18px] w-[18px] shrink-0" aria-hidden>
      <span className="pointer-events-none absolute inset-0 flex">
        <StarEmpty />
      </span>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden">
        <StarFull />
      </span>
    </span>
  );
}

function StarEmpty() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill={STAR_EMPTY}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function RatingStars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5 && full < 5;

  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const n = i + 1;
        if (n <= full) return <StarFull key={n} />;
        if (half && n === full + 1) return <StarHalf key={n} />;
        return <StarEmpty key={n} />;
      })}
    </span>
  );
}

export type ProductCardProps = {
  id?: string;
  href: string;
  title: string;
  rating: number;
  price: number;
  currency?: string;
  originalPrice?: number;
  discountPercent?: number;
  imageSrc: string;
  imageAlt: string;
};

function AddCartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 11.5h8M12 7.5v8M4 5.5h1.6a1 1 0 0 1 .96.73L8.8 14h7.72a1 1 0 0 0 .95-.68l2.03-6.1a1 1 0 0 0-.95-1.32H8.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="18.5" r="1.5" fill="currentColor" />
      <circle cx="16.5" cy="18.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ProductCard({
  id,
  href,
  title,
  rating,
  price,
  currency = "$",
  originalPrice,
  discountPercent,
  imageSrc,
  imageAlt,
}: ProductCardProps) {
  const dispatch = useAppDispatch();
  const cartId = id ?? href;

  const onAddToCart = () => {
    dispatch(
      addToCart({
        id: cartId,
        title,
        price,
        imageSrc,
      }),
    );
  };

  return (
    <article className="flex flex-col">
      <div className="group relative flex flex-col gap-3">
        <Link
          href={href}
          className="flex flex-col gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div
            className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-(--product-image-bg) p-4 sm:p-5"
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onAddToCart();
              }}
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black text-white opacity-0 shadow-sm transition-opacity duration-200 hover:bg-black/90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 group-hover:opacity-100"
              aria-label={`Add ${title} to cart`}
            >
              <AddCartIcon />
            </button>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain object-center transition-transform duration-200 group-hover:scale-[1.02]"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
          </div>
          <h3 className="m-0 text-base font-bold leading-snug text-foreground sm:text-lg">
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <RatingStars value={rating} />
            <span className="text-sm text-muted-foreground">
              {rating.toFixed(1)}/5
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-lg font-bold text-foreground sm:text-xl">
              {currency}
              {price}
            </span>
            {originalPrice != null ? (
              <span className="text-lg text-muted-foreground line-through">
                {currency}
                {originalPrice}
              </span>
            ) : null}
            {discountPercent != null ? (
              <span className="rounded-full bg-[#FFE4E6] px-2.5 py-0.5 text-xs font-medium text-[#DC2626]">
                -{discountPercent}%
              </span>
            ) : null}
          </div>
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
