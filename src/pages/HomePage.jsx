import Banner from '../components/layout/Home/Banner'
import Brand from '../components/layout/Home/Brand'
import Hero from '../components/layout/Home/Hero'
import ProductSection from '../features/ProductSection'

function HomePage() {
  return (
    <>
      <Hero />
      <Brand />
      <ProductSection title="New Arrivals" type="latest" />
      <Banner
        src="/images/English-Banner.jpg"
        alt="Shop the new collection"
        to="/shop?new"
      />
      <ProductSection title="Best Sellers" type="bestSales" />
      <Banner
        src="/images/English-Sale-Banner.jpg"
        alt="ُShop the products on sale"
        to="/shop?sale"
      />
      <ProductSection title="Top Rated" type="topRated" />
    </>
  )
}

export default HomePage
