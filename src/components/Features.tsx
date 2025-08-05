import { Card, CardContent } from "@/components/ui/card";
import { Brain, Zap, Target, Sparkles } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description: "Advanced YOLO object detection identifies clothing items with precision",
      gradient: "from-fashion-purple to-fashion-purple-light"
    },
    {
      icon: Zap,
      title: "Smart Classification",
      description: "ResNet50 model classifies your clothes into formal, casual, or sports categories",
      gradient: "from-fashion-gold to-fashion-gold-light"
    },
    {
      icon: Target,
      title: "Personalized Recommendations",
      description: "Get outfit suggestions tailored to your style and occasion needs",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Sparkles,
      title: "Instant Results",
      description: "Real-time processing with confidence scores for each classification",
      gradient: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-fashion-dark mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our advanced AI system combines computer vision and deep learning to understand your wardrobe and style preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group bg-gradient-card backdrop-blur-sm border-0 shadow-card-fashion hover:shadow-fashion transition-all duration-500 hover:scale-105"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.gradient} flex items-center justify-center shadow-glow`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-fashion-dark mb-3 group-hover:text-fashion-purple transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;