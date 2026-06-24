import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";

interface FAQProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

function FAQ({ question, answer, defaultOpen = false }: FAQProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <details className="group" open={isOpen} onToggle={() => setIsOpen(!isOpen)}>
        <summary className="flex justify-between items-center w-full bg-white p-5 text-left font-semibold cursor-pointer">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-primary" />
            <span>{question}</span>
          </div>
          <svg className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
               fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </summary>
        <div className="bg-white px-5 pb-5">
          <p className="text-gray-700">{answer}</p>
        </div>
      </details>
    </div>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: "What social media platforms does PostMaster support?",
      answer: "PostMaster supports all major social media platforms including Facebook, Instagram, Twitter, LinkedIn, Pinterest, TikTok, and YouTube. We regularly add support for new platforms based on user feedback."
    },
    {
      question: "How many social accounts can I connect?",
      answer: "The number of social accounts you can connect depends on your plan. Starter allows 3 accounts, Professional allows 10 accounts, and Business offers unlimited social accounts."
    },
    {
      question: "Can I schedule the same post to multiple platforms?",
      answer: "Yes! You can create a post once and schedule it to multiple platforms simultaneously. Our system also allows for platform-specific adjustments to optimize each post for the respective platform."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes, we offer a 14-day free trial for all our plans. No credit card required to start. You'll get access to all features of your selected plan during the trial period."
    },
    {
      question: "How does the AI content suggestion feature work?",
      answer: "Our AI analyzes your past content performance, audience engagement patterns, and current trends to suggest content ideas that are likely to perform well. It can also recommend optimal posting times based on when your audience is most active."
    }
  ];

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Find answers to common questions about PostMaster</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, index) => (
            <FAQ 
              key={index}
              question={faq.question}
              answer={faq.answer}
              defaultOpen={index === 0}
            />
          ))}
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
  );
}
