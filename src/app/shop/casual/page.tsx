import type { Metadata } from "next";
import CategoryList from "@/widgets/CategoryList";
import { getProductListing } from "@/lib/products";

export const metadata: Metadata = {
  title: "Casual | Shop.co",
  description: "Browse casual styles.",
};

const PAGE_SIZE = 9;

export default async function CasualCategoryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const rawPage = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);

  const { total } = await getProductListing({ limit: 1, skip: 0 });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(rawPage, totalPages);

  const { products } = await getProductListing({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  });

  return (
    <CategoryList
      title="Casual"
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Casual" }]}
      products={products}
      total={total}
      page={page}
      pageSize={PAGE_SIZE}
      basePath="/shop/casual"
    />
  );
}
