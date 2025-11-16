import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import advancedUAV from "@/assets/advanceuavdrone.jpg";
import surveillanceDrone from "@/assets/surveillancedrone.jpg";
import reconnaissanceDrone from "@/assets/reconnaissanceunit.jpg";
import missionCriticalUAV from "@/assets/missioncriticaluav.jpg";
import defensePlatform from "@/assets/defenseplatform.jpg";
import autonomousFlightSystem from "@/assets/autonomousflightsystem.jpg";

// Placeholder for multiple drone images - you can add more images here
const droneImages = [
  {
    id: 1,
    src: advancedUAV,
    title: "Advanced UAV System",
    description: "Military-grade precision engineering"
  },
  {
    id: 2,
    src: surveillanceDrone,
    title: "Surveillance Drone",
    description: "High-resolution imaging capabilities"
  },
  {
    id: 3,
    src: defensePlatform,
    title: "Defense Platform",
    description: "Tactical defense operations ready"
  },
  {
    id: 4,
    src: autonomousFlightSystem,
    title: "Autonomous Flight System",
    description: "AI-powered navigation technology"
  },
  {
    id: 5,
    src: reconnaissanceDrone,
    title: "Reconnaissance Unit",
    description: "Intelligence gathering platform"
  },
  {
    id: 6,
    src: missionCriticalUAV,
    title: "Mission-Critical UAV",
    description: "Reliable operational excellence"
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openModal = (id: number) => {
    setSelectedImage(id);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    const currentIndex = droneImages.findIndex(img => img.id === selectedImage);
    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % droneImages.length;
      setSelectedImage(droneImages[nextIndex].id);
    } else {
      const prevIndex = (currentIndex - 1 + droneImages.length) % droneImages.length;
      setSelectedImage(droneImages[prevIndex].id);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = droneImages.findIndex(img => img.id === selectedImage);
        const prevIndex = (currentIndex - 1 + droneImages.length) % droneImages.length;
        setSelectedImage(droneImages[prevIndex].id);
      } else if (e.key === 'ArrowRight') {
        const currentIndex = droneImages.findIndex(img => img.id === selectedImage);
        const nextIndex = (currentIndex + 1) % droneImages.length;
        setSelectedImage(droneImages[nextIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  return (
    <>
      <section id="gallery" className="py-32 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/10 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.03),transparent_70%)]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our <span className="text-primary drop-shadow-[0_0_20px_rgba(255,107,53,0.4)]">Fleet</span>
              </h2>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore our cutting-edge UAV systems designed for excellence
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {droneImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl cursor-pointer animate-slide-up hover:-translate-y-2 transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => openModal(image.id)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Glow Effect */}
                  <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-all duration-500 rounded-xl shadow-glow opacity-0 group-hover:opacity-100"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {image.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {image.description}
                    </p>
                  </div>

                  {/* Hover Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in"
          onClick={closeModal}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-primary/10 group"
            >
              <X className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
              className="absolute left-4 z-10 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-primary/10 group"
            >
              <ChevronLeft className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
              className="absolute right-4 z-10 w-12 h-12 rounded-full bg-card/90 backdrop-blur-sm border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-primary/10 group"
            >
              <ChevronRight className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            </button>

            {/* Image */}
            <div className="relative w-full h-full flex flex-col items-center">
              <img
                src={droneImages.find(img => img.id === selectedImage)?.src}
                alt={droneImages.find(img => img.id === selectedImage)?.title}
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="mt-6 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {droneImages.find(img => img.id === selectedImage)?.title}
                </h3>
                <p className="text-muted-foreground">
                  {droneImages.find(img => img.id === selectedImage)?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;

