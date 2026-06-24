import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./image/ImageWithFallback";
import { Heart, MessageCircle, Share2 } from "lucide-react";

interface SocialMediaPostProps {
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export function SocialMediaPost({ imageUrl, caption, likes, comments, timestamp }: SocialMediaPostProps) {
  return (
    <Card className="overflow-hidden max-w-sm mx-auto shadow-lg">
      {/* Post Header */}
      <div className="p-4 flex items-center gap-3 bg-gradient-to-r from-orange-50 to-white">
        <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center">
          <span className="text-white font-bold text-lg">सू</span>
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900">सूर्यपुरा ग्राम पंचायत</h4>
          <p className="text-sm text-gray-500">{timestamp}</p>
        </div>
      </div>

      {/* Post Image */}
      <div className="relative aspect-square">
        <ImageWithFallback
          src={imageUrl}
          alt="Social Media Post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Post Actions */}
      <CardContent className="p-4">
        <div className="flex items-center gap-4 mb-3">
          <button className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition-colors">
            <Heart className="w-6 h-6" />
            <span className="font-semibold">{likes}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors">
            <MessageCircle className="w-6 h-6" />
            <span className="font-semibold">{comments}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors ml-auto">
            <Share2 className="w-6 h-6" />
          </button>
        </div>

        {/* Post Caption */}
        <p className="text-gray-800 leading-relaxed">{caption}</p>
      </CardContent>
    </Card>
  );
}
