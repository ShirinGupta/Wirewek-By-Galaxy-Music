import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandHighlights from "@/components/home/BrandHighlights";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BrandHighlights />
      <CategoriesSection />
      <FeaturedProducts />
      <CTASection />
    </Layout>
  );
};

export default Index;
