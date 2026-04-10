import Link from "next/link";
import CategoryFilterSidebar from "@/components/CategoryFilterSidebar";
import { ProductCard, type ProductCardProps } from "@/components/ProductCard";
import MobileFilterDrawer from "./MobileFilterDrawer";

export type CategoryListProps = {
  title: string;
  breadcrumb: { label: string; href?: string }[];
  products: ProductCardProps[];
  total: number;
  page: number;
  pageSize: number;
  basePath: string;
};

function getPaginationItems(page: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 1) return [1];
  const delta = 2;
  const range: number[] = [];
  const out: (number | "ellipsis")[] = [];
  let last: number | undefined;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - delta && i <= page + delta)) {
      range.push(i);
    }
  }

  for (const i of range) {
    if (last !== undefined) {
      if (i - last === 2) {
        out.push(last + 1);
      } else if (i - last !== 1) {
        out.push("ellipsis");
      }
    }
    out.push(i);
    last = i;
  }

  return out;
}

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M15 6 9 12l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CategoryList({
  title,
  breadcrumb,
  products,
  total,
  page,
  pageSize,
  basePath,
}: CategoryListProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, total);
  const paginationItems = getPaginationItems(safePage, totalPages);

  const pageHref = (p: number) => (p <= 1 ? basePath : `${basePath}?page=${p}`);

  return (
    <section
      className="overflow-hidden bg-background pb-12 pt-[calc(var(--header-height)+1.25rem)] sm:pb-14 sm:pt-[calc(var(--header-height)+1.5rem)] lg:pb-16 lg:pt-[calc(var(--header-height)+2rem)]"
      data-aos="fade-up"
    >
      <div className="container">
        <nav className="text-sm text-black/55" aria-label="Breadcrumb">
          <ol className="m-0 flex flex-wrap items-center gap-1.5 p-0 list-none">
            {breadcrumb.map((item, idx) => (
              <li key={`${idx}-${item.label}`} className="flex items-center gap-1.5">
                {idx > 0 ? <span aria-hidden className="text-black/35">/</span> : null}
                {item.href ? (
                  <Link href={item.href} className="text-black/55 transition-colors hover:text-black">
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-medium text-black">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,17.5rem)_1fr] lg:items-start lg:gap-10 xl:gap-12">
          <div className="hidden lg:block">
            <CategoryFilterSidebar />
          </div>

          <div className="min-w-0">
            <div className="flex items-start justify-between gap-3 lg:items-end">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h1 className="hero-h2 m-0 font-sans font-extrabold capitalize tracking-tight text-black">{title}</h1>
                  <p className="m-0 text-sm text-black/55 lg:hidden">
                    Showing {start}-{end} of {total} Products
                  </p>
                </div>
              </div>
              <div className="hidden items-center gap-3 lg:flex">
                <p className="m-0 text-sm text-black/55">
                  Showing {start}-{end} of {total} Products
                </p>
                <label className="flex items-center gap-1 text-sm text-black">
                  <span className="shrink-0 text-black/55">Sort by:</span>
                  <select
                    name="sort"
                    defaultValue="popular"
                    className="h-10 w-auto cursor-pointer rounded-md border border-transparent bg-white pr-6 text-sm font-medium text-black outline-none focus:border-transparent focus:outline-none focus:ring-0"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </label>
              </div>
              <MobileFilterDrawer iconOnly />
            </div>

            {products.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-x-6 sm:gap-y-10 lg:mt-10 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-10 xl:gap-x-6">
                {products.map((p) => (
                  <ProductCard key={p.href} {...p} />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-black/10 bg-white px-6 py-12 text-center lg:mt-10">
                <p className="m-0 text-base font-medium text-black/65">No products found.</p>
              </div>
            )}

            {totalPages > 1 ? (
              <nav
                className="mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:mt-12"
                aria-label="Pagination"
              >
                {safePage > 1 ? (
                  <Link
                    href={pageHref(safePage - 1)}
                    className="inline-flex h-10 w-fit items-center gap-1 justify-self-start rounded-md border border-black/10 bg-white px-3 text-sm font-medium text-black transition-colors hover:bg-black/5"
                  >
                    <ChevronLeftIcon />
                    <span className="hidden sm:inline">Previous</span>
                  </Link>
                ) : (
                  <span className="inline-flex h-10 w-fit cursor-not-allowed items-center gap-1 justify-self-start rounded-md border border-black/10 bg-black/[0.03] px-3 text-sm font-medium text-black/35">
                    <ChevronLeftIcon />
                    <span className="hidden sm:inline">Previous</span>
                  </span>
                )}

                <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-1 p-0 sm:gap-2">
                  {paginationItems.map((item, i) =>
                    item === "ellipsis" ? (
                      <li key={`e-${i}`} className="px-1 text-sm text-black/45" aria-hidden>
                        …
                      </li>
                    ) : (
                      <li key={item}>
                        <Link
                          href={pageHref(item)}
                          className={`inline-flex h-10 min-w-10 items-center justify-center rounded-md border px-2.5 text-sm font-medium transition-colors sm:min-w-11 ${
                            item === safePage
                              ? "border-black/10 bg-black/[0.06] text-black"
                              : "border-black/10 bg-white text-black hover:bg-black/5"
                          }`}
                          aria-current={item === safePage ? "page" : undefined}
                        >
                          {item}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>

                {safePage < totalPages ? (
                  <Link
                    href={pageHref(safePage + 1)}
                    className="inline-flex h-10 w-fit items-center gap-1 justify-self-end rounded-md border border-black/10 bg-white px-3 text-sm font-medium text-black transition-colors hover:bg-black/5"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRightIcon />
                  </Link>
                ) : (
                  <span className="inline-flex h-10 w-fit cursor-not-allowed items-center gap-1 justify-self-end rounded-md border border-black/10 bg-black/[0.03] px-3 text-sm font-medium text-black/35">
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRightIcon />
                  </span>
                )}
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
