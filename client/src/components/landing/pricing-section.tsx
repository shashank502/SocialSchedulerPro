import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "wouter";

interface PlanFeature {
  included: boolean;
  text: string;
}

interface PricingPlanProps {
  title: string;
  subtitle: string;
  price: number;
  period: string;
  annualNote: string;
  features: PlanFeature[];
  isPopular?: boolean;
}

function PricingPlan({ 
  title, 
  subtitle, 
  price, 
  period, 
  annualNote, 
  features, 
  isPopular = false 
}: PricingPlanProps) {
  return (
    <div className={`bg-white rounded-lg ${isPopular ? 'shadow-lg border-2 border-primary transform scale-105 relative z-10' : 'shadow-md border border-gray-200 transition-transform duration-300 hover:transform hover:scale-105'}`}>
      {isPopular && (
        <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-sm font-medium">Popular</div>
      )}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-gray-500 mb-4">{subtitle}</p>
        <div className="text-3xl font-bold text-gray-900 mb-1">${price}<span className="text-lg font-normal text-gray-600">{period}</span></div>
        <p className="text-gray-500 text-sm">{annualNote}</p>
      </div>
      <div className="p-6">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className={`flex items-start ${!feature.included ? 'text-gray-400' : ''}`}>
              {feature.included ? (
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
              ) : (
                <span className="h-5 w-5 mr-2 flex-shrink-0">✕</span>
              )}
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/auth">
            <Button 
              variant={isPopular ? "default" : "outline"} 
              className="w-full"
            >
              Start Free Trial
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  const plans = [
    {
      title: "Starter",
      subtitle: "Perfect for individuals",
      price: 9,
      period: "/month",
      annualNote: "Billed annually",
      features: [
        { included: true, text: "3 social media accounts" },
        { included: true, text: "Up to 30 scheduled posts" },
        { included: true, text: "Basic analytics" },
        { included: true, text: "Content calendar" },
        { included: false, text: "Team collaboration" },
        { included: false, text: "Advanced analytics" }
      ]
    },
    {
      title: "Professional",
      subtitle: "Ideal for growing brands",
      price: 29,
      period: "/month",
      annualNote: "Billed annually",
      features: [
        { included: true, text: "10 social media accounts" },
        { included: true, text: "Unlimited scheduled posts" },
        { included: true, text: "Advanced analytics" },
        { included: true, text: "Content calendar" },
        { included: true, text: "2 team members" },
        { included: false, text: "AI content suggestions" }
      ],
      isPopular: true
    },
    {
      title: "Business",
      subtitle: "For teams and agencies",
      price: 79,
      period: "/month",
      annualNote: "Billed annually",
      features: [
        { included: true, text: "Unlimited social accounts" },
        { included: true, text: "Unlimited scheduled posts" },
        { included: true, text: "Advanced analytics" },
        { included: true, text: "Content calendar" },
        { included: true, text: "10 team members" },
        { included: true, text: "AI content suggestions" }
      ]
    }
  ];

  return (
    <section id="pricing" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Choose the plan that fits your needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <PricingPlan 
              key={index}
              title={plan.title}
              subtitle={plan.subtitle}
              price={plan.price}
              period={plan.period}
              annualNote={plan.annualNote}
              features={plan.features}
              isPopular={plan.isPopular}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
