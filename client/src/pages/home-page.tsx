import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  CalendarClock, 
  BarChart3, 
  Users, 
  Copy, 
  Send, 
  Sparkles,
  ChevronRight,
  CheckCircle,
  Star,
  AlertCircle,
  HelpCircle
} from "lucide-react";

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-purple-600 pt-16 pb-24 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">Streamline Your Social Media Presence</h1>
              <p className="text-xl mb-8 text-blue-100">Automate your posting schedule across multiple platforms with our powerful yet simple scheduling tool.</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/auth">
                  <Button className="bg-white text-primary hover:bg-gray-100 transition-colors text-base">
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-colors text-base">
                    Learn More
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
                  {/* Simplified dashboard preview */}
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

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Powerful Features for Social Media Success</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to plan, create, and schedule your content across all platforms.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg text-primary flex items-center justify-center mb-5">
                <CalendarClock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Scheduling</h3>
              <p className="text-gray-600">Automatically post at optimal times when your audience is most active to maximize engagement.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-green-100 rounded-lg text-green-600 flex items-center justify-center mb-5">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Performance Analytics</h3>
              <p className="text-gray-600">Detailed insights and metrics to understand your post performance and audience engagement.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-purple-100 rounded-lg text-purple-600 flex items-center justify-center mb-5">
                <Copy className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Content Library</h3>
              <p className="text-gray-600">Store and organize all your content assets in one place for quick access and reuse.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg text-primary flex items-center justify-center mb-5">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Team Collaboration</h3>
              <p className="text-gray-600">Work seamlessly with your team to create, review, and approve content before publishing.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-green-100 rounded-lg text-green-600 flex items-center justify-center mb-5">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Multi-Platform Support</h3>
              <p className="text-gray-600">Post to all your social accounts from one dashboard, saving time and ensuring consistency.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
              <div className="h-12 w-12 bg-purple-100 rounded-lg text-purple-600 flex items-center justify-center mb-5">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Content Suggestions</h3>
              <p className="text-gray-600">Get smart recommendations for content ideas based on your audience preferences and trends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How PostMaster Works</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Three simple steps to transform your social media strategy</p>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
            <div className="md:w-1/3">
              <div className="text-center p-6">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                <h3 className="text-xl font-semibold mb-3">Create Content</h3>
                <p className="text-gray-600">Draft posts, upload media, and prepare your content for multiple platforms in one place.</p>
              </div>
            </div>
            
            <div className="hidden md:block text-gray-300 text-4xl">
              <ChevronRight className="h-8 w-8" />
            </div>
            
            <div className="md:w-1/3">
              <div className="text-center p-6">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                <h3 className="text-xl font-semibold mb-3">Schedule Posts</h3>
                <p className="text-gray-600">Set up your publishing calendar or let our AI suggest the optimal posting times.</p>
              </div>
            </div>
            
            <div className="hidden md:block text-gray-300 text-4xl">
              <ChevronRight className="h-8 w-8" />
            </div>
            
            <div className="md:w-1/3">
              <div className="text-center p-6">
                <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                <h3 className="text-xl font-semibold mb-3">Analyze & Optimize</h3>
                <p className="text-gray-600">Track performance metrics and refine your strategy based on real data.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Choose the plan that fits your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 transition-transform duration-300 hover:transform hover:scale-105">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Starter</h3>
                <p className="text-gray-500 mb-4">Perfect for individuals</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$9<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>3 social media accounts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Up to 30 scheduled posts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Basic analytics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Content calendar</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <AlertCircle className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
                    <span>Team collaboration</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <AlertCircle className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
                    <span>Advanced analytics</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/auth">
                    <Button variant="outline" className="w-full">
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-primary transform scale-105 relative z-10">
              <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-sm font-medium">Popular</div>
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Professional</h3>
                <p className="text-gray-500 mb-4">Ideal for growing brands</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$29<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>10 social media accounts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Unlimited scheduled posts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Content calendar</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>2 team members</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <AlertCircle className="h-5 w-5 text-gray-400 mr-2 flex-shrink-0" />
                    <span>AI content suggestions</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/auth">
                    <Button className="w-full">
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 transition-transform duration-300 hover:transform hover:scale-105">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Business</h3>
                <p className="text-gray-500 mb-4">For teams and agencies</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$79<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually</p>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Unlimited social accounts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Unlimited scheduled posts</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>Content calendar</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>10 team members</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>AI content suggestions</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/auth">
                    <Button variant="outline" className="w-full">
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">What Our Customers Say</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Trusted by thousands of social media professionals</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="text-amber-400 flex mr-2">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <span className="text-gray-600 text-sm">5.0</span>
              </div>
              
              <p className="text-gray-700 mb-6">"PostMaster has transformed how we manage our social media. The scheduling features save us hours each week, and the analytics help us understand what content works best."</p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-gray-600">
                  SJ
                </div>
                <div>
                  <h4 className="font-semibold">Sarah Johnson</h4>
                  <p className="text-gray-600 text-sm">Marketing Director, TechCo</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="text-amber-400 flex mr-2">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <span className="text-gray-600 text-sm">5.0</span>
              </div>
              
              <p className="text-gray-700 mb-6">"As a solopreneur, I needed something simple yet powerful. PostMaster lets me plan my content calendar months in advance while the AI helps me optimize posting times."</p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-gray-600">
                  DC
                </div>
                <div>
                  <h4 className="font-semibold">David Chen</h4>
                  <p className="text-gray-600 text-sm">Fitness Coach</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="text-amber-400 flex mr-2">
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <span className="text-gray-600 text-sm">4.5</span>
              </div>
              
              <p className="text-gray-700 mb-6">"Our agency manages dozens of social accounts for clients. PostMaster's team collaboration features and detailed reports make it easy to show our clients the value we bring."</p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-gray-600">
                  ER
                </div>
                <div>
                  <h4 className="font-semibold">Emily Rodriguez</h4>
                  <p className="text-gray-600 text-sm">CEO, Social Spark Agency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Find answers to common questions about PostMaster</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <details className="group">
                <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                  <span>What social media platforms does PostMaster support?</span>
                  <HelpCircle className="h-5 w-5 text-gray-400 group-open:transform group-open:rotate-180 transition-transform" />
                </summary>
                <div className="bg-white px-5 pb-5">
                  <p className="text-gray-700">PostMaster supports all major social media platforms including Facebook, Instagram, Twitter, LinkedIn, Pinterest, TikTok, and YouTube. We regularly add support for new platforms based on user feedback.</p>
                </div>
              </details>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <details className="group">
                <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                  <span>How many social accounts can I connect?</span>
                  <HelpCircle className="h-5 w-5 text-gray-400 group-open:transform group-open:rotate-180 transition-transform" />
                </summary>
                <div className="bg-white px-5 pb-5">
                  <p className="text-gray-700">The number of social accounts you can connect depends on your plan. Starter allows 3 accounts, Professional allows 10 accounts, and Business offers unlimited social accounts.</p>
                </div>
              </details>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <details className="group">
                <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                  <span>Can I schedule the same post to multiple platforms?</span>
                  <HelpCircle className="h-5 w-5 text-gray-400 group-open:transform group-open:rotate-180 transition-transform" />
                </summary>
                <div className="bg-white px-5 pb-5">
                  <p className="text-gray-700">Yes! You can create a post once and schedule it to multiple platforms simultaneously. Our system also allows for platform-specific adjustments to optimize each post for the respective platform.</p>
                </div>
              </details>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <details className="group">
                <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                  <span>Do you offer a free trial?</span>
                  <HelpCircle className="h-5 w-5 text-gray-400 group-open:transform group-open:rotate-180 transition-transform" />
                </summary>
                <div className="bg-white px-5 pb-5">
                  <p className="text-gray-700">Yes, we offer a 14-day free trial for all our plans. No credit card required to start. You'll get access to all features of your selected plan during the trial period.</p>
                </div>
              </details>
            </div>
          </div>
          
          <div className="text-center mt-10">
            <Link href="/faq">
              <Button variant="outline">
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Social Media Strategy?</h2>
            <p className="text-xl mb-8 text-blue-100">Join thousands of marketers and content creators who are saving time and improving engagement with PostMaster.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth">
                <Button className="bg-white text-primary hover:bg-gray-100 transition-colors px-8 py-6 rounded-lg text-lg">
                  Start Your Free Trial
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-colors px-8 py-6 rounded-lg text-lg">
                  Request Demo
                </Button>
              </Link>
            </div>
            <p className="mt-6 text-blue-100">No credit card required. 14-day free trial.</p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
