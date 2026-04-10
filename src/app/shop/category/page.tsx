import type { Metadata } from "next";
import CategoryList from "@/widgets/CategoryList";
import { getProductListing } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop Category | Shop.co",
  description: "Browse products by category.",
};

const PAGE_SIZE = 9;

function getCategoryTitle(style?: string): string {
  const value = (style ?? "").trim().toLowerCase();
  if (value === "formal") return "Formal";
  if (value === "party") return "Party";
  if (value === "gym") return "Gym";
  return "Casual";
}

export default async function CategoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; style?: string }>;
}) {
  const sp = await searchParams;
  const rawPage = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const title = getCategoryTitle(sp.style);

  const { total } = await getProductListing({ limit: 1, skip: 0 });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(rawPage, totalPages);

  const { products } = await getProductListing({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });

  const basePath = sp.style ? `/shop/category?style=${encodeURIComponent(sp.style)}` : "/shop/category";

  return (
    <CategoryList
      title={title}
      breadcrumb={[{ label: "Home", href: "/" }, { label: title }]}
      products={products}
      total={total}
      page={page}
      pageSize={PAGE_SIZE}
      basePath={basePath}
    />
  );
}
