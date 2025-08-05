import heroImage from "@/assets/fashion-hero.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Fashion collection" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fashion-dark/80 via-fashion-purple/60 to-transparent"></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 text-fashion-gold" />
              AI-Powered Fashion Intelligence
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Your Personal
              <span className="block bg-gradient-accent bg-clip-text text-transparent">
                Style Assistant
              </span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
              Upload your clothing images and let our AI recommend the perfect outfit for any occasion - formal, casual, or sports.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Start Styling <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white/30 text-black hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-fashion-gold/20 rounded-full blur-xl animate-float"></div>
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-fashion-purple/20 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;