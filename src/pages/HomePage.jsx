import Banner from '../components/layout/Home/Banner'
import Brand from '../components/layout/Home/Brand'
import Hero from '../components/layout/Home/Hero'
import NewArrivals from '../features/NewArrivals'

function HomePage() {
  return (
    <>
      <Hero />
      <Brand />
      <NewArrivals />
      <Banner
        src="/images/English-Banner.jpg"
        alt="Shop the new collection"
        to="/shop?new"
      />
      <Banner
        src="/images/English-Sale-Banner.jpg"
        alt="ُShop the products on sale"
        to="/shop?sale"
      />
    </>
  )
}

export default HomePage
