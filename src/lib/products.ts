import type { ProductCardProps } from "@/components/ProductCard";

type DummyProduct = {
  id: number;
  title: string;
  price: number;
  rating: number;
  discountPercentage?: number;
  thumbnail?: string;
};

type DummyProductsResponse = {
  products: DummyProduct[];
  total?: number;
};

const HOME_PRODUCTS_LIMIT = 4;

function getProductsApiUrl(): string {
  const apiUrl = process.env.PRODUCTS_API_URL;
  if (!apiUrl) {
    throw new Error("Missing PRODUCTS_API_URL in environment.");
  }
  return apiUrl;
}

function mapToProductCard(product: DummyProduct): ProductCardProps {
  const discountPercent = product.discountPercentage ? Math.round(product.discountPercentage) : undefined;
  const originalPrice =
    discountPercent && discountPercent > 0
      ? Number((product.price / (1 - discountPercent / 100)).toFixed(2))
      : undefined;

  return {
    id: String(product.id),
    href: `/products/${product.id}`,
    title: product.title,
    rating: product.rating,
    price: product.price,
    originalPrice,
    discountPercent,
    imageSrc: product.thumbnail ?? "https://placehold.co/400x400/F0EEED/1a1a1a/png?text=Product",
    imageAlt: product.title,
  };
}

export async function getHomeProductSections(): Promise<{
  newArrivals: ProductCardProps[];
  topSelling: ProductCardProps[];
}> {
  try {
    const baseUrl = getProductsApiUrl();
    const response = await fetch(`${baseUrl}?limit=100`, { next: { revalidate: 300 } });

    if (!response.ok) {
      return { newArrivals: [], topSelling: [] };
    }

    const data = (await response.json()) as DummyProductsResponse;
    const products = data.products ?? [];

    const newArrivals = [...products]
      .sort((a, b) => b.id - a.id)
      .slice(0, HOME_PRODUCTS_LIMIT)
      .map(mapToProductCard);

    const topSelling = [...products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, HOME_PRODUCTS_LIMIT)
      .map(mapToProductCard);

    return { newArrivals, topSelling };
  } catch {
    return { newArrivals: [], topSelling: [] };
  }
}

export async function getProductListing(options: {
  limit?: number;
  skip?: number;
}): Promise<{ products: ProductCardProps[]; total: number }> {
  try {
    const limit = options.limit ?? 9;
    const skip = options.skip ?? 0;
    const baseUrl = getProductsApiUrl();
    const url = new URL(baseUrl);
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("skip", String(skip));

    const response = await fetch(url.toString(), { next: { revalidate: 300 } });

    if (!response.ok) {
      return { products: [], total: 0 };
    }

    const data = (await response.json()) as DummyProductsResponse;
    const products = (data.products ?? []).map(mapToProductCard);
    const total = typeof data.total === "number" ? data.total : products.length;

    return { products, total };
  } catch {
    return { products: [], total: 0 };
  }
}
