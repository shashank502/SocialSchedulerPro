import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function CTASection() {
  return (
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
  );
}
