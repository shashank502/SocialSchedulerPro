import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Search, Calendar, User, Clock, ArrowRight } from "lucide-react";

// Blog post data structure
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  slug: string;
}

// Categories
const categories = [
  "All",
  "Social Media Tips",
  "Marketing Strategy",
  "Platform Updates",
  "Case Studies",
  "Product News"
];

// Blog posts
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Social Media Trends to Watch in 2023",
    excerpt: "Stay ahead of the curve with these emerging social media trends that will shape marketing strategies in 2023.",
    category: "Social Media Tips",
    author: "Michael Johnson",
    date: "June 15, 2023",
    readTime: "5 min read",
    slug: "social-media-trends-2023"
  },
  {
    id: 2,
    title: "How to Create a Consistent Posting Schedule That Works",
    excerpt: "Learn how to develop and maintain a consistent social media posting schedule that drives engagement without burnout.",
    category: "Marketing Strategy",
    author: "Sarah Rodriguez",
    date: "May 28, 2023",
    readTime: "7 min read",
    slug: "consistent-posting-schedule"
  },
  {
    id: 3,
    title: "Case Study: How Brand X Increased Engagement by 300%",
    excerpt: "An in-depth look at how Brand X transformed their social media strategy and saw dramatic results in just three months.",
    category: "Case Studies",
    author: "David Kim",
    date: "May 12, 2023",
    readTime: "10 min read",
    slug: "case-study-brand-x"
  },
  {
    id: 4,
    title: "Instagram Algorithm Changes: What You Need to Know",
    excerpt: "Recent updates to Instagram's algorithm and how to adjust your content strategy to maintain visibility and engagement.",
    category: "Platform Updates",
    author: "Emily Chen",
    date: "April 30, 2023",
    readTime: "6 min read",
    slug: "instagram-algorithm-changes"
  },
  {
    id: 5,
    title: "Introducing Advanced Analytics: Get Deeper Insights",
    excerpt: "We're excited to announce our new advanced analytics features that provide more detailed performance metrics for your posts.",
    category: "Product News",
    author: "Alex Thompson",
    date: "April 15, 2023",
    readTime: "4 min read",
    slug: "introducing-advanced-analytics"
  },
  {
    id: 6,
    title: "How to Repurpose Content Across Multiple Platforms",
    excerpt: "Maximize your content creation efforts by strategically repurposing content for different social media platforms.",
    category: "Social Media Tips",
    author: "Michael Johnson",
    date: "April 8, 2023",
    readTime: "8 min read",
    slug: "repurpose-content-multiple-platforms"
  },
  {
    id: 7,
    title: "Building a Social Media Content Calendar from Scratch",
    excerpt: "A step-by-step guide to creating an effective content calendar that aligns with your marketing goals.",
    category: "Marketing Strategy",
    author: "Sarah Rodriguez",
    date: "March 22, 2023",
    readTime: "9 min read",
    slug: "content-calendar-guide"
  },
  {
    id: 8,
    title: "The Psychology Behind Shareable Social Media Content",
    excerpt: "Understanding the psychological triggers that make content more likely to be shared and how to apply them to your strategy.",
    category: "Social Media Tips",
    author: "David Kim",
    date: "March 10, 2023",
    readTime: "7 min read",
    slug: "psychology-shareable-content"
  },
  {
    id: 9,
    title: "PostMaster Now Integrates with TikTok and YouTube Shorts",
    excerpt: "New integration features allow you to schedule and manage short-form video content alongside your other social posts.",
    category: "Product News",
    author: "Alex Thompson",
    date: "February 28, 2023",
    readTime: "3 min read",
    slug: "tiktok-youtube-shorts-integration"
  }
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Filter blog posts based on search and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <MainLayout>
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">PostMaster Blog</h1>
            <p className="text-xl text-blue-100">
              Tips, strategies, and updates to help you excel at social media marketing
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-auto md:flex-1 max-w-sm">
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {categories.map(category => (
                  <Badge
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {filteredPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map(post => (
                  <Card key={post.id} className="flex flex-col h-full">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge variant="outline">{post.category}</Badge>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      <CardTitle className="leading-tight hover:text-primary transition-colors">
                        <a href={`/blog/${post.slug}`}>{post.title}</a>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-gray-600">{post.excerpt}</p>
                    </CardContent>
                    <CardFooter className="border-t pt-4">
                      <div className="flex justify-between items-center w-full">
                        <div className="flex items-center text-sm text-gray-600">
                          <User className="h-3 w-3 mr-1" />
                          {post.author}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-3 w-3 mr-1" />
                          {post.date}
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium">No matching articles found</h3>
                <p className="text-gray-500 mt-2 mb-6">
                  Try adjusting your search terms or filter criteria.
                </p>
                <Button variant="outline" onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-6">
              Get the latest social media tips, trends, and updates delivered directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email" className="flex-grow" />
              <Button>
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
