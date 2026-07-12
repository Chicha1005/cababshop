import Banner from "../components/Banner";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FlashDeals from "../components/FlashDeals";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gray-100">
        <Hero />
        <Banner />
        <Categories />
        <FlashDeals />
        <FeaturedProducts />
      </main>

      <Footer />
    </>
  );
}