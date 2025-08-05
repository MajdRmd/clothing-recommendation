import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Features from "@/components/Features";
import ImageUpload from "@/components/ImageUpload";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="features">
          <Features />
        </section>
        <section id="upload">
          <ImageUpload />
        </section>
      </main>
    </div>
  );
};

export default Index;
