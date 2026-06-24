import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./image/ImageWithFallback";
import { Menu, Bell, User, Home, BookOpen, Users, Settings } from "lucide-react";

interface MobileViewProps {
  heroImage: string;
}

export function MobileView({ heroImage }: MobileViewProps) {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-800">
      {/* Mobile Status Bar */}
      <div className="bg-gray-900 px-6 py-2 flex items-center justify-between text-white text-xs">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 bg-white rounded-sm"></div>
          <div className="w-4 h-3 bg-white rounded-sm"></div>
          <div className="w-4 h-3 bg-white rounded-sm"></div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <Menu className="w-6 h-6 text-white" />
          <h1 className="text-white font-bold text-lg">सूर्यपुरा ग्राम</h1>
          <Bell className="w-6 h-6 text-white" />
        </div>
        
        {/* Search Bar */}
        <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
          <input
            type="text"
            placeholder="खोजें..."
            className="bg-transparent text-white placeholder-white/70 w-full outline-none text-sm"
          />
        </div>
      </div>

      {/* Mobile Hero Section */}
      <div className="relative h-48">
        <ImageWithFallback
          src={heroImage}
          alt="Mobile Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-white font-bold text-xl mb-1">
            विकास की नई दिशा
          </h2>
          <p className="text-white/90 text-sm">
            हमारे गांव का डिजिटल सफर
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 grid grid-cols-3 gap-3">
        {[
          { icon: BookOpen, label: "शिक्षा", color: "bg-blue-100 text-blue-600" },
          { icon: Users, label: "किसान", color: "bg-green-100 text-green-600" },
          { icon: Settings, label: "सेवाएं", color: "bg-purple-100 text-purple-600" },
        ].map((action, idx) => (
          <Card key={idx} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex flex-col items-center gap-2">
              <div className={`${action.color} p-3 rounded-full`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-700">{action.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Updates */}
      <div className="px-4 pb-4">
        <h3 className="font-bold text-gray-900 mb-3">ताजा अपडेट</h3>
        <div className="space-y-3">
          {[
            { title: "नई सड़क का उद्घाटन", time: "2 घंटे पहले" },
            { title: "डिजिटल साक्षरता कार्यक्रम", time: "5 घंटे पहले" },
          ].map((update, idx) => (
            <div key={idx} className="bg-orange-50 rounded-lg p-3 border-l-4 border-orange-500">
              <p className="text-sm font-medium text-gray-900">{update.title}</p>
              <p className="text-xs text-gray-500 mt-1">{update.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-around bg-white">
        {[Home, BookOpen, Users, User].map((Icon, idx) => (
          <button
            key={idx}
            className={`p-2 rounded-lg ${
              idx === 0 ? "text-orange-600 bg-orange-50" : "text-gray-400"
            }`}
          >
            <Icon className="w-6 h-6" />
          </button>
        ))}
      </div>
    </div>
  );
}
