import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { useState } from "react";
import { 
  Search, 
  BookOpen, 
  Video, 
  FileText, 
  ExternalLink,
  ThumbsUp,
  ThumbsDown 
} from "lucide-react";

// Helper components
const ArticleCard = ({ 
  title, 
  description, 
  category,
  icon
}: { 
  title: string; 
  description: string; 
  category: string;
  icon: React.ReactNode;
}) => (
  <Card className="hover:shadow-md transition-shadow">
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="bg-blue-50 p-2 rounded-lg text-primary">
          {icon}
        </div>
        <div>
          <h3 className="font-medium mb-1">{title}</h3>
          <p className="text-sm text-gray-500 mb-2">{description}</p>
          <div className="flex items-center">
            <span className="text-xs text-gray-400">{category}</span>
            <span className="mx-2 text-gray-300">•</span>
            <Button variant="link" className="h-auto p-0 text-xs">Read More</Button>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock categories and articles
  const categories = [
    "Getting Started",
    "Account Management",
    "Post Scheduling",
    "Analytics",
    "Platform Integrations",
    "Billing & Payments"
  ];

  const articles = [
    {
      id: 1,
      title: "How to Schedule Your First Post",
      description: "Learn how to create and schedule posts across multiple social media platforms.",
      category: "Getting Started",
      type: "guide",
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 2,
      title: "Understanding Analytics Dashboard",
      description: "A detailed guide to interpreting your social media performance metrics.",
      category: "Analytics",
      type: "guide",
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 3,
      title: "Connecting Your Social Accounts",
      description: "Step-by-step instructions for linking your social media accounts to PostMaster.",
      category: "Getting Started",
      type: "guide",
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 4,
      title: "Platform-Specific Content Optimization",
      description: "Best practices for optimizing your content for different social platforms.",
      category: "Post Scheduling",
      type: "guide",
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 5,
      title: "Video Tutorial: The PostMaster Dashboard",
      description: "A walkthrough of all the features available in your dashboard.",
      category: "Getting Started",
      type: "video",
      icon: <Video className="h-5 w-5" />
    },
    {
      id: 6,
      title: "Troubleshooting Connection Issues",
      description: "Common solutions for platform integration problems.",
      category: "Platform Integrations",
      type: "guide",
      icon: <FileText className="h-5 w-5" />
    }
  ];

  // Filter articles based on search query
  const filteredArticles = articles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-purple-600 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">How can we help you?</h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Find answers to common questions and learn how to get the most out of PostMaster.
          </p>
          
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-3.5 text-gray-400" />
            <Input 
              type="text" 
              placeholder="Search for help articles, tutorials, and more..." 
              className="pl-12 py-6 text-lg bg-white text-gray-800"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="guides">
              <div className="flex justify-between items-center mb-8">
                <TabsList>
                  <TabsTrigger value="guides">Help Guides</TabsTrigger>
                  <TabsTrigger value="videos">Video Tutorials</TabsTrigger>
                  <TabsTrigger value="faq">FAQs</TabsTrigger>
                </TabsList>
                
                <Link href="/contact">
                  <Button variant="outline" size="sm">
                    Contact Support
                  </Button>
                </Link>
              </div>
              
              <div className="grid md:grid-cols-4 gap-8">
                {/* Categories Sidebar */}
                <div className="md:col-span-1">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Categories</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="flex flex-col">
                        <Button 
                          variant="ghost" 
                          className="justify-start rounded-none h-auto py-3 px-4 font-normal text-left border-l-2 border-transparent hover:border-gray-200"
                          onClick={() => setSearchQuery("")}
                        >
                          All Categories
                        </Button>
                        {categories.map((category, index) => (
                          <Button 
                            key={index}
                            variant="ghost" 
                            className="justify-start rounded-none h-auto py-3 px-4 font-normal text-left border-l-2 border-transparent hover:border-gray-200"
                            onClick={() => setSearchQuery(category)}
                          >
                            {category}
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Main Content Area */}
                <div className="md:col-span-3">
                  <TabsContent value="guides" className="mt-0">
                    <div className="grid md:grid-cols-2 gap-4">
                      {filteredArticles
                        .filter(article => article.type === 'guide')
                        .map(article => (
                          <ArticleCard 
                            key={article.id}
                            title={article.title}
                            description={article.description}
                            category={article.category}
                            icon={article.icon}
                          />
                        ))}
                    </div>
                    
                    {filteredArticles.filter(article => article.type === 'guide').length === 0 && (
                      <div className="text-center py-12">
                        <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium">No guides found</h3>
                        <p className="text-gray-500 mt-2">
                          Try adjusting your search terms or browse all categories.
                        </p>
                      </div>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="videos" className="mt-0">
                    <div className="grid md:grid-cols-2 gap-4">
                      {filteredArticles
                        .filter(article => article.type === 'video')
                        .map(article => (
                          <ArticleCard 
                            key={article.id}
                            title={article.title}
                            description={article.description}
                            category={article.category}
                            icon={article.icon}
                          />
                        ))}
                    </div>
                    
                    {filteredArticles.filter(article => article.type === 'video').length === 0 && (
                      <div className="text-center py-12">
                        <Video className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium">No video tutorials found</h3>
                        <p className="text-gray-500 mt-2">
                          Try adjusting your search terms or browse all categories.
                        </p>
                      </div>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="faq" className="mt-0">
                    <Card>
                      <CardHeader>
                        <CardTitle>Frequently Asked Questions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="border-b pb-4">
                          <h3 className="font-medium mb-2">How do I connect my social media accounts?</h3>
                          <p className="text-gray-600 mb-3">
                            Go to the Integrations page from your dashboard, then click on "Connect Account" for the platform you want to add. Follow the authentication process for each platform.
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Account Management</span>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsUp className="h-4 w-4 mr-1" />
                                Helpful
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsDown className="h-4 w-4 mr-1" />
                                Not Helpful
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="border-b pb-4">
                          <h3 className="font-medium mb-2">Can I schedule the same post to multiple platforms?</h3>
                          <p className="text-gray-600 mb-3">
                            Yes! When creating a post, simply select all the platforms you want to publish to. You can also make platform-specific adjustments to optimize the content for each network.
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Post Scheduling</span>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsUp className="h-4 w-4 mr-1" />
                                Helpful
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsDown className="h-4 w-4 mr-1" />
                                Not Helpful
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="border-b pb-4">
                          <h3 className="font-medium mb-2">How do I view analytics for my posts?</h3>
                          <p className="text-gray-600 mb-3">
                            Navigate to the Analytics page from your dashboard. There you can select specific posts to analyze or view aggregated data across all your content and platforms.
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Analytics</span>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsUp className="h-4 w-4 mr-1" />
                                Helpful
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 px-2">
                                <ThumbsDown className="h-4 w-4 mr-1" />
                                Not Helpful
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <Link href="/faq">
                            <Button variant="outline" className="w-full">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View All FAQs
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </div>
              </div>
            </Tabs>
          </div>
        </div>
      </section>
      
      {/* Additional Help Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-2">Need Additional Help?</h2>
              <p className="text-gray-600">Our support team is ready to assist you</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                    <i className="fas fa-envelope text-lg"></i>
                  </div>
                  <h3 className="font-medium mb-2">Email Support</h3>
                  <p className="text-gray-600 mb-4">Get help via email with a typical response time of 24 hours.</p>
                  <Link href="/contact">
                    <Button variant="outline" size="sm">
                      Send Email
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                    <i className="fas fa-comment-dots text-lg"></i>
                  </div>
                  <h3 className="font-medium mb-2">Live Chat</h3>
                  <p className="text-gray-600 mb-4">Chat with our support team during business hours (9AM-5PM EST).</p>
                  <Button size="sm">
                    Start Chat
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                    <i className="fas fa-calendar-check text-lg"></i>
                  </div>
                  <h3 className="font-medium mb-2">Book a Demo</h3>
                  <p className="text-gray-600 mb-4">Schedule a personalized walkthrough with one of our experts.</p>
                  <Link href="/contact">
                    <Button variant="outline" size="sm">
                      Schedule Demo
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
