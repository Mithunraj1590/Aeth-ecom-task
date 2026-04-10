import BrandStrip from "@/widgets/BrandStrip";
import BrowseByStyle from "@/widgets/BrowseByStyle";
import HappyCustomers from "@/widgets/HappyCustomers";
import HomeBanner from "@/widgets/HomeBanner";
import NewArrivals from "@/widgets/NewArrivals";
import { getHomeProductSections } from "@/lib/products";

export default async function Home() {
  const { newArrivals, topSelling } = await getHomeProductSections();

  return (
    <>
      <HomeBanner />
      <BrandStrip />
      <NewArrivals title="NEW ARRIVALS" products={newArrivals} />
      <div className="container">
        <div className="border-b border-border" aria-hidden />
      </div>
      <NewArrivals title="TOP SELLING" products={topSelling} />
      <BrowseByStyle />
      <HappyCustomers />
    
    </>
  );
}
