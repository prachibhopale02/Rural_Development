import { Button } from "./ui/button";
import { ImageWithFallback } from "./image/ImageWithFallback";

interface HeroBannerProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
}

export function HeroBanner({ title, subtitle, imageUrl, ctaText }: HeroBannerProps) {
  return (
    <div className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={imageUrl}
          alt="Rural Development Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-8 leading-relaxed">
            {subtitle}
          </p>
          <Button size="lg" className="text-lg px-8 py-6 bg-orange-600 hover:bg-orange-700">
            {ctaText}
          </Button>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
