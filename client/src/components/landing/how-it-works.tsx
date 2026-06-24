import { ChevronRight } from "lucide-react";

interface StepProps {
  number: number;
  title: string;
  description: string;
}

function Step({ number, title, description }: StepProps) {
  return (
    <div className="md:w-1/3">
      <div className="text-center p-6">
        <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">{number}</div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Create Content",
      description: "Draft posts, upload media, and prepare your content for multiple platforms in one place."
    },
    {
      number: 2,
      title: "Schedule Posts",
      description: "Set up your publishing calendar or let our AI suggest the optimal posting times."
    },
    {
      number: 3,
      title: "Analyze & Optimize",
      description: "Track performance metrics and refine your strategy based on real data."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">How PostMaster Works</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Three simple steps to transform your social media strategy</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          {steps.map((step, index) => (
            <>
              <Step 
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
              {index < steps.length - 1 && (
                <div className="hidden md:block text-gray-300 text-4xl">
                  <ChevronRight className="h-8 w-8" />
                </div>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
}
