import { MainLayout } from "@/components/layout/main-layout";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { HelpCircle, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

// FAQ data structure
interface FAQ {
  question: string;
  answer: string;
  category: string;
}

// FAQ categories
const categories = [
  "General",
  "Pricing & Plans",
  "Features",
  "Account Management",
  "Technical Support"
];

// FAQ items
const faqs: FAQ[] = [
  {
    question: "What is PostMaster?",
    answer: "PostMaster is a comprehensive social media scheduling platform that helps individuals and businesses efficiently manage their social media presence across multiple platforms. With features like post scheduling, analytics, and team collaboration, PostMaster streamlines your social media workflow.",
    category: "General"
  },
  {
    question: "Which social media platforms does PostMaster support?",
    answer: "PostMaster supports all major social media platforms including Facebook, Instagram, Twitter, LinkedIn, Pinterest, TikTok, and YouTube. We regularly add support for new platforms based on user feedback and platform availability.",
    category: "General"
  },
  {
    question: "How do I get started with PostMaster?",
    answer: "Getting started is easy! Simply sign up for a free trial, connect your social media accounts, and you can immediately start scheduling posts. We offer an intuitive onboarding process to help you get familiar with all features quickly.",
    category: "General"
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes, we offer a 14-day free trial for all our plans. No credit card required to start. You'll get access to all features of your selected plan during the trial period.",
    category: "Pricing & Plans"
  },
  {
    question: "What happens when my free trial ends?",
    answer: "When your trial ends, you'll need to choose a subscription plan to continue using PostMaster. If you don't select a plan, your account will be downgraded to a limited free version with basic functionality.",
    category: "Pricing & Plans"
  },
  {
    question: "How much does PostMaster cost?",
    answer: "PostMaster offers several pricing tiers to fit different needs: Starter ($9/month), Professional ($29/month), and Business ($79/month) when billed annually. Monthly billing is also available at slightly higher rates. Please check our Pricing page for the most current information.",
    category: "Pricing & Plans"
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, you can cancel your subscription at any time. When you cancel, you'll continue to have access to your paid features until the end of your current billing period.",
    category: "Pricing & Plans"
  },
  {
    question: "Can I schedule the same post to multiple platforms?",
    answer: "Yes! You can create a post once and schedule it to multiple platforms simultaneously. Our system also allows for platform-specific adjustments to optimize each post for the respective platform.",
    category: "Features"
  },
  {
    question: "How far in advance can I schedule posts?",
    answer: "You can schedule posts up to one year in advance on all paid plans. This allows for extensive content planning and campaign management.",
    category: "Features"
  },
  {
    question: "Does PostMaster recommend optimal posting times?",
    answer: "Yes, our AI-powered system analyzes your audience's engagement patterns and suggests the best times to post for maximum reach and engagement. This feature is available on Professional and Business plans.",
    category: "Features"
  },
  {
    question: "How detailed are the analytics?",
    answer: "Our analytics provide comprehensive insights including engagement rates, best-performing content, audience demographics, and growth trends. The level of detail depends on your subscription plan, with more advanced analytics available in higher tiers.",
    category: "Features"
  },
  {
    question: "How many social accounts can I connect?",
    answer: "The number of social accounts you can connect depends on your plan. Starter allows 3 accounts, Professional allows 10 accounts, and Business offers unlimited social accounts.",
    category: "Account Management"
  },
  {
    question: "How do I add team members to my account?",
    answer: "On Professional and Business plans, you can add team members by going to Settings > Team, where you can send invitations via email and set appropriate permission levels for each team member.",
    category: "Account Management"
  },
  {
    question: "How secure is my data with PostMaster?",
    answer: "We take data security very seriously. PostMaster uses industry-standard encryption protocols, secure authentication methods, and regular security audits to ensure your data and connected accounts remain safe.",
    category: "Technical Support"
  },
  {
    question: "What happens if one of my social media platforms disconnects?",
    answer: "If a platform disconnects, you'll receive a notification immediately. You can easily reconnect by going to your Integrations page and following the reconnection steps. Any scheduled posts will resume once the connection is restored.",
    category: "Technical Support"
  }
];

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter FAQs based on search and category
  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <MainLayout>
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
              <p className="text-xl text-gray-600">Find answers to common questions about PostMaster</p>
            </div>

            {/* Search */}
            <div className="relative mb-8">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for answers..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Button
                variant={activeCategory === "All" ? "default" : "outline"}
                onClick={() => setActiveCategory("All")}
                className="rounded-full"
              >
                All
              </Button>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-6">
              {filteredFAQs.length > 0 ? (
                filteredFAQs.map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                    <details className="group">
                      <summary className="flex justify-between items-center w-full p-5 text-left font-semibold cursor-pointer">
                        <div className="flex items-center gap-3">
                          <HelpCircle className="h-5 w-5 text-primary" />
                          <span>{faq.question}</span>
                        </div>
                        <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-5 pb-5">
                        <div className="border-t pt-4">
                          <p className="text-gray-700">{faq.answer}</p>
                        </div>
                      </div>
                    </details>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No results found</h3>
                  <p className="text-gray-500 mt-2">
                    We couldn't find any FAQs matching your search. Try adjusting your search terms or browse by category.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Still have questions section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
            <p className="text-gray-600 mb-8">
              Can't find the answer you're looking for? Please reach out to our friendly support team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/help">
                <Button variant="outline" className="w-full sm:w-auto">
                  Browse Help Center
                </Button>
              </Link>
              <Link href="/contact">
                <Button className="w-full sm:w-auto">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
