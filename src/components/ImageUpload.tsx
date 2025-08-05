import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UploadedImage {
  id: string;
  file: File;
  url: string;
  status: 'uploaded' | 'processing' | 'classified';
  classification?: {
    category: string;
    style: string;
    confidence: number;
  };
}

const ImageUpload = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (validFiles.length !== files.length) {
      toast({
        title: "Invalid files detected",
        description: "Only image files are allowed",
        variant: "destructive"
      });
    }

    validFiles.forEach(file => {
      const id = Math.random().toString(36).substr(2, 9);
      const url = URL.createObjectURL(file);
      
      const newImage: UploadedImage = {
        id,
        file,
        url,
        status: 'uploaded'
      };
      
      setImages(prev => [...prev, newImage]);
      
      // Simulate processing
      setTimeout(() => {
        processImage(id);
      }, 1000);
    });
  };

  const processImage = async (imageId: string) => {
    setImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, status: 'processing' } : img
    ));

    // Simulate API call to YOLO + ResNet50
    setTimeout(() => {
      // Mock classification results
      const mockClassifications = [
        { category: 'Shirt', style: 'Formal', confidence: 0.95 },
        { category: 'Pants', style: 'Casual', confidence: 0.87 },
        { category: 'Dress', style: 'Formal', confidence: 0.92 },
        { category: 'Sneakers', style: 'Sports', confidence: 0.89 },
        { category: 'Jacket', style: 'Casual', confidence: 0.84 }
      ];
      
      const randomClassification = mockClassifications[Math.floor(Math.random() * mockClassifications.length)];
      
      setImages(prev => prev.map(img => 
        img.id === imageId ? { 
          ...img, 
          status: 'classified',
          classification: randomClassification
        } : img
      ));

      toast({
        title: "Image classified!",
        description: `Detected: ${randomClassification.category} (${randomClassification.style})`,
      });
    }, 2000);
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const imageToRemove = prev.find(img => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.url);
      }
      return prev.filter(img => img.id !== id);
    });
  };

  const getStyleColor = (style: string) => {
    switch (style?.toLowerCase()) {
      case 'formal': return 'bg-fashion-purple text-white';
      case 'casual': return 'bg-fashion-gold text-fashion-dark';
      case 'sports': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-fashion-neutral to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-fashion-dark mb-4">
            Upload Your Clothing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Drag and drop your clothing images below, and our AI will identify and classify them for you.
          </p>
        </div>

        {/* Upload Area */}
        <Card className="mb-8 bg-gradient-card backdrop-blur-sm border-2 border-dashed border-fashion-purple/30 hover:border-fashion-purple/50 transition-all duration-300">
          <CardContent className="p-12">
            <div
              className={`relative rounded-lg border-2 border-dashed transition-all duration-300 ${
                isDragOver 
                  ? 'border-fashion-purple bg-fashion-purple/5 scale-105' 
                  : 'border-gray-300 hover:border-fashion-purple/50'
              }`}
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
            >
              <div className="p-12 text-center">
                <Upload className="w-16 h-16 text-fashion-purple mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-fashion-dark mb-2">
                  Drop your images here
                </h3>
                <p className="text-muted-foreground mb-6">
                  Support for JPG, PNG, WEBP up to 10MB
                </p>
                <Button 
                  variant="fashion" 
                  size="lg"
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <ImageIcon className="w-5 h-5 mr-2" />
                  Choose Images
                </Button>
                <input
                  id="file-input"
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFiles(Array.from(e.target.files || []))}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Uploaded Images Grid */}
        {images.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <Card key={image.id} className="group overflow-hidden bg-gradient-card backdrop-blur-sm shadow-card-fashion hover:shadow-fashion transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={image.url} 
                      alt="Uploaded clothing"
                      className="w-full h-64 object-cover"
                    />
                    
                    {/* Status Overlay */}
                    {image.status === 'processing' && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                          <p className="text-sm">Processing...</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Remove Button */}
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeImage(image.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {/* Classification Results */}
                  {image.classification && (
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-fashion-dark">
                          {image.classification.category}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStyleColor(image.classification.style)}`}>
                          {image.classification.style}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${image.classification.confidence * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {Math.round(image.classification.confidence * 100)}% confidence
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ImageUpload;