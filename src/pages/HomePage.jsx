import Banner from '../components/layout/Home/Banner'
import Brands from '../components/layout/Home/Brands'
import BrandStory from '../components/layout/Home/BrandStory'
import Hero from '../components/layout/Home/Hero'
import ProductSection from '../features/ProductSection'

function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <ProductSection title="JUST DROPPED" type="latest" to="/shop?sort=new" />
      <Banner
        src="https://gqycwsjrllcvhklbjwaf.supabase.co/storage/v1/object/public/banners/English-Banner.jpg"
        alt="Shop the new collection"
        to="/shop?new"
      />
      <BrandStory />
      <ProductSection
        title="BEST SELLERS"
        type="bestSales"
        to="/shop?sort=sales"
      />
      <Banner
        src="https://gqycwsjrllcvhklbjwaf.supabase.co/storage/v1/object/public/banners/English-Sale-Banner.jpg"
        alt="ُShop the products on sale"
        to="/shop?sale"
      />
      <ProductSection
        title="TOP RATED"
        type="topRated"
        to="/shop?sort=rating"
      />
    </>
  )
}

export default HomePage
