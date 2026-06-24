import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";

export default function Pricing() {
  return (
    <MainLayout>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Choose the plan that fits your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 transition-transform duration-300 hover:transform hover:scale-105">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Starter</h3>
                <p className="text-gray-500 mb-4">Perfect for individuals</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$9<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually or $12 monthly</p>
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
                    <span className="h-5 w-5 mr-2 flex-shrink-0">✕</span>
                    <span>Team collaboration</span>
                  </li>
                  <li className="flex items-start text-gray-400">
                    <span className="h-5 w-5 mr-2 flex-shrink-0">✕</span>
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

            {/* Professional Plan */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-primary transform scale-105 relative z-10">
              <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-sm font-medium">Popular</div>
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Professional</h3>
                <p className="text-gray-500 mb-4">Ideal for growing brands</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$29<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually or $39 monthly</p>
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
                    <span className="h-5 w-5 mr-2 flex-shrink-0">✕</span>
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

            {/* Business Plan */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 transition-transform duration-300 hover:transform hover:scale-105">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Business</h3>
                <p className="text-gray-500 mb-4">For teams and agencies</p>
                <div className="text-3xl font-bold text-gray-900 mb-1">$79<span className="text-lg font-normal text-gray-600">/month</span></div>
                <p className="text-gray-500 text-sm">Billed annually or $99 monthly</p>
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
          
          {/* Enterprise */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise</h3>
                  <p className="text-gray-600 mb-4 md:mb-0 max-w-xl">
                    Need a custom solution for your organization? Get in touch with our sales team
                    for a tailored plan designed for your specific requirements.
                  </p>
                </div>
                <Link href="/contact">
                  <Button variant="outline">
                    Contact Sales
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          
          {/* FAQs */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <details className="group">
                  <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                    <span>Do you offer a free trial?</span>
                    <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="bg-white px-5 pb-5">
                    <p className="text-gray-700">
                      Yes, we offer a 14-day free trial for all our plans. No credit card required to start.
                      You'll get access to all features of your selected plan during the trial period.
                    </p>
                  </div>
                </details>
              </div>
              
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <details className="group">
                  <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                    <span>Can I switch plans later?</span>
                    <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="bg-white px-5 pb-5">
                    <p className="text-gray-700">
                      Absolutely! You can upgrade or downgrade your plan at any time. When upgrading, 
                      you'll be prorated for the remainder of your billing cycle. When downgrading,
                      changes will take effect at the start of your next billing cycle.
                    </p>
                  </div>
                </details>
              </div>
              
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <details className="group">
                  <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                    <span>What payment methods do you accept?</span>
                    <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="bg-white px-5 pb-5">
                    <p className="text-gray-700">
                      We accept all major credit and debit cards including Visa, Mastercard, American Express, 
                      and Discover. For Business and Enterprise plans, we also support payment via bank transfer.
                    </p>
                  </div>
                </details>
              </div>
              
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <details className="group">
                  <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
                    <span>What happens when I reach my account limits?</span>
                    <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="bg-white px-5 pb-5">
                    <p className="text-gray-700">
                      When you reach your plan's limits, you'll be notified via email and in your dashboard.
                      You can continue using your current features, but won't be able to add more accounts 
                      or schedule additional posts until you upgrade your plan or your next billing cycle begins.
                    </p>
                  </div>
                </details>
              </div>
            </div>
            
            <div className="text-center mt-10">
              <Link href="/faq">
                <Button variant="link">
                  View All FAQs
                </Button>
              </Link>
            </div>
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
