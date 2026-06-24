import { 
  CalendarClock, 
  BarChart3, 
  Users, 
  Copy, 
  Send, 
  Sparkles 
} from "lucide-react";

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

function Feature({ icon, title, description, iconBg, iconColor }: FeatureProps) {
  return (
    <div className="bg-gray-50 rounded-xl p-8 hover:shadow-md transition duration-300 border border-gray-100">
      <div className={`h-12 w-12 ${iconBg} rounded-lg ${iconColor} flex items-center justify-center mb-5`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

export function FeaturesSection() {
  const features = [
    {
      icon: <CalendarClock className="h-6 w-6" />,
      title: "Smart Scheduling",
      description: "Automatically post at optimal times when your audience is most active to maximize engagement.",
      iconBg: "bg-blue-100",
      iconColor: "text-primary"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Performance Analytics",
      description: "Detailed insights and metrics to understand your post performance and audience engagement.",
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: <Copy className="h-6 w-6" />,
      title: "Content Library",
      description: "Store and organize all your content assets in one place for quick access and reuse.",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Collaboration",
      description: "Work seamlessly with your team to create, review, and approve content before publishing.",
      iconBg: "bg-blue-100",
      iconColor: "text-primary"
    },
    {
      icon: <Send className="h-6 w-6" />,
      title: "Multi-Platform Support",
      description: "Post to all your social accounts from one dashboard, saving time and ensuring consistency.",
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "AI Content Suggestions",
      description: "Get smart recommendations for content ideas based on your audience preferences and trends.",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600"
    }
  ];

  return (
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Powerful Features for Social Media Success</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Everything you need to plan, create, and schedule your content across all platforms.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Feature 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              iconBg={feature.iconBg}
              iconColor={feature.iconColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
