import { HeroBanner } from "./components/HeroBanner";
import { DevelopmentCard } from "./components/DevelopmentCard";
import { SocialMediaPost } from "./components/SocialMediaPost";
import { StatsSection } from "./components/StatsSection";
import { MobileView } from "./components/MobileView";
import { 
  GraduationCap, 
  Sprout, 
  MapPin, 
  Users, 
  Smartphone,
  Heart,
  ArrowRight
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Separator } from "./components/ui/separator";

function App() {
  const heroImage = "https://images.unsplash.com/photo-1442544213729-6a15f1611937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBydXJhbCUyMGxlYWRlciUyMHZpbGxhZ2UlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3ODIyNzk4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
  
  const farmersImage = "https://images.unsplash.com/photo-1623211270083-5743da6c67ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB2aWxsYWdlJTIwZmFybWVycyUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc4MjI3OTgwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
  
  const educationImage = "https://images.unsplash.com/flagged/photo-1574097656146-0b43b7660cb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tJTIwSW5kaWF8ZW58MXx8fHwxNzgyMjc5ODA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
  
  const roadImage = "https://images.unsplash.com/photo-1647184223407-ef8273a6822c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjB2aWxsYWdlJTIwcm9hZCUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc4MjI3OTgwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
  
  const communityImage = "https://images.unsplash.com/photo-1634874706682-3468a6e421ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXRoZXJpbmclMjBJbmRpYSUyMHZpbGxhZ2V8ZW58MXx8fHwxNzgyMjc5ODA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";
  
  const digitalImage = "https://images.unsplash.com/photo-1609252509027-3928a66302fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBkaWdpdGFsJTIwdGVjaG5vbG9neSUyMHJ1cmFsfGVufDF8fHx8MTc4MjI3OTgwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50/30">
      {/* Hero Banner */}
      <HeroBanner
        title="सूर्यपुरा: विकास की एक नई सुबह"
        subtitle="जहां परंपरा मिलती है प्रौद्योगिकी से, और सपने बदलते हैं हकीकत में।"
        imageUrl={heroImage}
        ctaText="हमारी यात्रा देखें"
      />

      {/* Stats Section */}
      <StatsSection />

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              विकास का सफरनामा
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              सूर्यपुरा - एक ऐसा गांव जो न केवल अपने इतिहास पर गर्व करता है, बल्कि अपने भविष्य को भी 
              नई ऊंचाइयों पर ले जाने के लिए प्रतिबद्ध है। यह एक कहानी है साहस, नवाचार और सामूहिक प्रयास की।
            </p>
          </div>

          {/* Development Areas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <DevelopmentCard
              title="शिक्षा का विस्तार"
              description="हर बच्चे को गुणवत्तापूर्ण शिक्षा प्रदान करना हमारा मिशन है। डिजिटल कक्षाएं और नए स्मार्ट स्कूल।"
              imageUrl={educationImage}
              icon={GraduationCap}
              stats="3 नए स्कूल, 500+ विद्यार्थी"
            />
            
            <DevelopmentCard
              title="किसानों का सशक्तिकरण"
              description="आधुनिक कृषि तकनीक, जैविक खेती प्रशिक्षण, और बेहतर बाजार पहुंच से किसानों की आय दोगुनी।"
              imageUrl={farmersImage}
              icon={Sprout}
              stats="300+ किसान परिवार लाभान्वित"
            />
            
            <DevelopmentCard
              title="बुनियादी ढांचा"
              description="पक्की सड़कें, स्वच्छ पेयजल, और बिजली कनेक्शन - हर घर तक बुनियादी सुविधाओं की पहुंच।"
              imageUrl={roadImage}
              icon={MapPin}
              stats="25 किमी नई सड़कें निर्मित"
            />
            
            <DevelopmentCard
              title="पंचायत सशक्तिकरण"
              description="पारदर्शी शासन और जन भागीदारी से मजबूत लोकतंत्र। हर आवाज को मिले सुनवाई।"
              imageUrl={communityImage}
              icon={Users}
              stats="100% ग्राम सभा उपस्थिति"
            />
            
            <DevelopmentCard
              title="डिजिटल पहचान"
              description="डिजिटल इंडिया के तहत हर नागरिक को डिजिटल साक्षर बनाना और ऑनलाइन सेवाओं तक पहुंच।"
              imageUrl={digitalImage}
              icon={Smartphone}
              stats="98% डिजिटल साक्षरता दर"
            />
            
            <DevelopmentCard
              title="स्वास्थ्य सेवाएं"
              description="प्राथमिक स्वास्थ्य केंद्र का आधुनिकीकरण और मुफ्त स्वास्थ्य जांच शिविर हर महीने।"
              imageUrl={communityImage}
              icon={Heart}
              stats="5000+ नागरिकों की जांच"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Social Media Posts Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              सोशल मीडिया पर हमारी उपलब्धियां
            </h2>
            <p className="text-lg text-gray-600">
              हमारे विकास की कहानी, सोशल मीडिया के माध्यम से
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <SocialMediaPost
              imageUrl={farmersImage}
              caption="🌾 आज हमारे किसान भाइयों ने जैविक खेती का प्रशिक्षण पूरा किया! यह एक नई शुरुआत है स्वस्थ और समृद्ध सूर्यपुरा की ओर। #जैविकखेती #सूर्यपुरा"
              likes={1247}
              comments={89}
              timestamp="3 दिन पहले"
            />
            
            <SocialMediaPost
              imageUrl={educationImage}
              caption="📚 बच्चे हैं देश का भविष्य! हमारे नए स्मार्ट स्कूल में डिजिटल शिक्षा की शुरुआत हो गई है। हर बच्चे को मिलेगा बेहतर कल। #शिक्षा #डिजिटलइंडिया"
              likes={2134}
              comments={156}
              timestamp="1 सप्ताह पहले"
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Mobile View Demo Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              मोबाइल ऐप से जुड़े रहें
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              सूर्यपुरा ग्राम विकास ऐप के साथ अपने गांव की हर खबर और सेवा अपनी जेब में
            </p>
          </div>

          <div className="flex justify-center">
            <MobileView heroImage={roadImage} />
          </div>
        </div>
      </section>

      <Separator />

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            आइए, मिलकर बनाएं सूर्यपुरा को आदर्श गांव
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            आपका छोटा सा योगदान भी ला सकता है बड़ा बदलाव। हमारे साथ जुड़ें और बनें इस विकास यात्रा का हिस्सा।
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg">
              अभी जुड़ें
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg"
            >
              और जानें
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">सूर्यपुरा ग्राम पंचायत</h3>
              <p className="text-gray-400">
                विकास की नई दिशा में अग्रसर एक आदर्श गांव
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">त्वरित लिंक</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">हमारे बारे में</a></li>
                <li><a href="#" className="hover:text-white transition-colors">परियोजनाएं</a></li>
                <li><a href="#" className="hover:text-white transition-colors">संपर्क करें</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">संपर्क</h4>
              <ul className="space-y-2 text-gray-400">
                <li>सूर्यपुरा, जिला: आदर्श नगर</li>
                <li>फोन: +91 98765 43210</li>
                <li>ईमेल: info@suryapura.gov.in</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 सूर्यपुरा ग्राम पंचायत. सर्वाधिकार सुरक्षित.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
