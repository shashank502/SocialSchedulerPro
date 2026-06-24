import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">About PostMaster</h1>
            <p className="text-xl mb-8 text-blue-100">
              We're on a mission to empower businesses and creators to make a bigger impact on social media,
              without the stress and time commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Our Story</h2>
            
            <div className="prose lg:prose-lg mx-auto">
              <p>
                PostMaster began in 2020 when our founders, social media marketers themselves, 
                were frustrated with the available tools for managing multiple social accounts. 
                They were either too complex, too limited, or too expensive.
              </p>
              
              <p>
                What started as a simple scheduling tool built for personal use quickly evolved 
                into something bigger as friends and colleagues began asking to use it too. We 
                realized there was a significant need for an intuitive, powerful, and affordable 
                social media management platform.
              </p>
              
              <p>
                Since our official launch in 2021, we've grown to serve thousands of marketers, 
                small businesses, and content creators worldwide. Our team has expanded from the 
                original three founders to a diverse group of passionate individuals working remotely 
                across the globe.
              </p>
              
              <p>
                Today, PostMaster is more than just a scheduling tool - it's a comprehensive 
                platform designed to make social media management efficient, effective, and even enjoyable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl">
              To simplify social media management and empower everyone to build a meaningful online presence 
              without sacrificing hours of their day.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
              <div className="h-12 w-12 bg-blue-100 rounded-lg text-primary flex items-center justify-center mb-5">
                <i className="fas fa-lightbulb text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Simplicity</h3>
              <p className="text-gray-600">
                We believe powerful technology should be easy to use. We obsess over creating intuitive 
                experiences that anyone can master, regardless of technical skill.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
              <div className="h-12 w-12 bg-green-100 rounded-lg text-green-600 flex items-center justify-center mb-5">
                <i className="fas fa-clock text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Efficiency</h3>
              <p className="text-gray-600">
                We respect our users' time. Every feature we develop aims to help you work smarter, 
                not harder, so you can focus on creating great content.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
              <div className="h-12 w-12 bg-purple-100 rounded-lg text-purple-600 flex items-center justify-center mb-5">
                <i className="fas fa-users text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
              <p className="text-gray-600">
                We believe everyone deserves access to effective tools, regardless of budget or company size. 
                We strive to make our product affordable and valuable for all users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Leadership Team</h2>
          
          <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center text-gray-600">
                <span className="text-2xl font-bold">MJ</span>
              </div>
              <h3 className="text-xl font-semibold">Michael Johnson</h3>
              <p className="text-gray-600">CEO & Co-founder</p>
              <p className="mt-4 text-sm text-gray-600">
                Former social media director with 15+ years of experience working with major brands.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center text-gray-600">
                <span className="text-2xl font-bold">SR</span>
              </div>
              <h3 className="text-xl font-semibold">Sarah Rodriguez</h3>
              <p className="text-gray-600">CTO & Co-founder</p>
              <p className="mt-4 text-sm text-gray-600">
                Tech leader and software engineer with a passion for creating user-friendly products.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-4 flex items-center justify-center text-gray-600">
                <span className="text-2xl font-bold">DK</span>
              </div>
              <h3 className="text-xl font-semibold">David Kim</h3>
              <p className="text-gray-600">CPO & Co-founder</p>
              <p className="mt-4 text-sm text-gray-600">
                Product visionary with extensive experience in UX design and digital marketing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
            <p className="text-gray-600 mb-8">
              We're always looking for talented, passionate people to join our remote-first team. 
              Check out our open positions to see if there's a good fit for you.
            </p>
            <Button>View Open Positions</Button>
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
                <Button className="bg-white text-primary hover:bg-gray-100 transition-colors">
                  Start Your Free Trial
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 transition-colors">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
