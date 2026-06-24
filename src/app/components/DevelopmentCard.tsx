import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./image/ImageWithFallback";
import { LucideIcon } from "lucide-react";

interface DevelopmentCardProps {
  title: string;
  description: string;
  imageUrl: string;
  icon: LucideIcon;
  stats?: string;
}

export function DevelopmentCard({ title, description, imageUrl, icon: Icon, stats }: DevelopmentCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/95 p-3 rounded-full shadow-lg">
          <Icon className="w-6 h-6 text-orange-600" />
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
        {stats && (
          <div className="pt-4 border-t border-gray-100">
            <p className="text-sm font-semibold text-orange-600">{stats}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
