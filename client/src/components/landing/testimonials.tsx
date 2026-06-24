import { Star } from "lucide-react";

interface TestimonialProps {
  rating: number;
  quote: string;
  avatarInitials: string;
  name: string;
  title: string;
}

function Testimonial({ rating, quote, avatarInitials, name, title }: TestimonialProps) {
  return (
    <div className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm">
      <div className="flex items-center mb-4">
        <div className="text-amber-400 flex mr-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-5 w-5 ${i < rating ? 'fill-current' : ''}`} />
          ))}
        </div>
        <span className="text-gray-600 text-sm">{rating}.0</span>
      </div>
      
      <p className="text-gray-700 mb-6">{quote}</p>
      
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex items-center justify-center text-gray-600">
          {avatarInitials}
        </div>
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-gray-600 text-sm">{title}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      rating: 5,
      quote: "PostMaster has transformed how we manage our social media. The scheduling features save us hours each week, and the analytics help us understand what content works best.",
      avatarInitials: "SJ",
      name: "Sarah Johnson",
      title: "Marketing Director, TechCo"
    },
    {
      rating: 5,
      quote: "As a solopreneur, I needed something simple yet powerful. PostMaster lets me plan my content calendar months in advance while the AI helps me optimize posting times.",
      avatarInitials: "DC",
      name: "David Chen",
      title: "Fitness Coach"
    },
    {
      rating: 5,
      quote: "Our agency manages dozens of social accounts for clients. PostMaster's team collaboration features and detailed reports make it easy to show our clients the value we bring.",
      avatarInitials: "ER",
      name: "Emily Rodriguez",
      title: "CEO, Social Spark Agency"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">What Our Customers Say</h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">Trusted by thousands of social media professionals</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial
              key={index}
              rating={testimonial.rating}
              quote={testimonial.quote}
              avatarInitials={testimonial.avatarInitials}
              name={testimonial.name}
              title={testimonial.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
