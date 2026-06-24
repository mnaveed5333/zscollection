import Hero from "@/components/home/Hero";
import ShopByCategory from "@/components/home/ShopByCategory";
import NewArrivals from "@/components/home/NewArrivals";
import Bestsellers from "@/components/home/Bestsellers";
import TrustBadges from "@/components/home/TrustBadges";
import Testimonials from "@/components/home/Testimonials";
import InstagramFeed from "@/components/home/InstagramFeed";
import NewsletterSignup from "@/components/home/NewsletterSignup";

export default function Home() {
  return (
    <>
      <Hero />
      <ShopByCategory />
      <NewArrivals />
      <Bestsellers />
      <TrustBadges />
      <Testimonials />
      <InstagramFeed />
      <NewsletterSignup />
    </>
  );
}