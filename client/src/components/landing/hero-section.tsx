import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary to-purple-600 pt-16 pb-24 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">Streamline Your Social Media Presence</h1>
            <p className="text-xl mb-8 text-blue-100">Automate your posting schedule across multiple platforms with our powerful yet simple scheduling tool.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/auth">
                <Button className="bg-white text-primary hover:bg-gray-100 transition-colors">
                  Get Started Free
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-colors">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 lg:pl-12">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              <div className="bg-gray-100 p-2 flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="w-full text-center text-sm text-gray-500">PostMaster Dashboard</div>
              </div>
              <div className="p-8 bg-white">
                {/* Simple dashboard preview */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500">Scheduled Posts</h4>
                    <p className="text-2xl font-bold text-gray-800">12</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500">Published</h4>
                    <p className="text-2xl font-bold text-gray-800">48</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-500">Engagement</h4>
                    <p className="text-2xl font-bold text-gray-800">+22%</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="p-3 border border-gray-200 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <i className="fab fa-twitter text-blue-500"></i>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Twitter post</p>
                        <p className="text-xs text-gray-500">Today, 2:30 PM</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">Scheduled</span>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                        <i className="fab fa-instagram text-pink-500"></i>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Instagram post</p>
                        <p className="text-xs text-gray-500">Tomorrow, 9:00 AM</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">Scheduled</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
