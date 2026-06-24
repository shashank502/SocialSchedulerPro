import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PerformanceChart } from "@/components/analytics/performance-chart";
import { useQuery } from "@tanstack/react-query";
import { Post, Analytics } from "@shared/schema";
import { Loader2, BarChart3, ThumbsUp, MessageSquare, Share2, Eye, MousePointer } from "lucide-react";

export default function AnalyticsPage() {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [timeRange, setTimeRange] = useState("7days");
  
  // Fetch user's posts
  const { 
    data: posts,
    isLoading: postsLoading
  } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });
  
  // Fetch analytics for selected post
  const {
    data: analytics,
    isLoading: analyticsLoading
  } = useQuery<Analytics>({
    queryKey: ["/api/analytics", selectedPost],
    enabled: !!selectedPost,
  });
  
  // Calculate total stats across all metrics
  const totalViews = analytics?.views || 0;
  const totalLikes = analytics?.likes || 0;
  const totalComments = analytics?.comments || 0;
  const totalShares = analytics?.shares || 0;
  const totalClicks = analytics?.clicks || 0;
  
  // For demonstration, we'll generate some mock data for charts
  // In a real application, this would come from the API
  const getEngagementRate = () => {
    if (!totalViews) return 0;
    return (((totalLikes + totalComments + totalShares) / totalViews) * 100).toFixed(2);
  };
  
  const getClickThroughRate = () => {
    if (!totalViews) return 0;
    return ((totalClicks / totalViews) * 100).toFixed(2);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-gray-500">Track performance and engagement across all your social platforms</p>
        </div>
        
        <div className="flex flex-col space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Post</label>
                <Select 
                  value={selectedPost?.toString()} 
                  onValueChange={(value) => setSelectedPost(parseInt(value, 10))}
                  disabled={postsLoading || !posts?.length}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a post to analyze" />
                  </SelectTrigger>
                  <SelectContent>
                    {posts?.map((post) => (
                      <SelectItem key={post.id} value={post.id.toString()}>
                        {post.content.substring(0, 30)}...
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-full md:w-48">
                <label className="block text-sm font-medium text-gray-700 mb-1">Time Range</label>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="90days">Last 90 days</SelectItem>
                    <SelectItem value="alltime">All time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card>
              <CardContent className="flex flex-row items-center py-6">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Views</p>
                  <p className="text-2xl font-bold">
                    {analyticsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : totalViews}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex flex-row items-center py-6">
                <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-4">
                  <ThumbsUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Likes</p>
                  <p className="text-2xl font-bold">
                    {analyticsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : totalLikes}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex flex-row items-center py-6">
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Comments</p>
                  <p className="text-2xl font-bold">
                    {analyticsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : totalComments}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex flex-row items-center py-6">
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mr-4">
                  <Share2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Shares</p>
                  <p className="text-2xl font-bold">
                    {analyticsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : totalShares}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="flex flex-row items-center py-6">
                <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mr-4">
                  <MousePointer className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Clicks</p>
                  <p className="text-2xl font-bold">
                    {analyticsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : totalClicks}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Engagement Overview</CardTitle>
                <CardDescription>Likes, comments, and shares over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                {selectedPost ? (
                  <PerformanceChart 
                    isLoading={analyticsLoading}
                    timeRange={timeRange}
                    type="engagement"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium">Select a Post</h3>
                      <p className="text-gray-500 max-w-xs mt-2">
                        Choose a post from the dropdown above to view its performance analytics.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>Reach & Impressions</CardTitle>
                <CardDescription>Views and audience reach over time</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                {selectedPost ? (
                  <PerformanceChart 
                    isLoading={analyticsLoading}
                    timeRange={timeRange}
                    type="reach"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium">Select a Post</h3>
                      <p className="text-gray-500 max-w-xs mt-2">
                        Choose a post from the dropdown above to view its performance analytics.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card className="col-span-1 lg:col-span-2">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators for your posts</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="engagement">
                  <TabsList className="grid w-full grid-cols-3 mb-4">
                    <TabsTrigger value="engagement">Engagement Rate</TabsTrigger>
                    <TabsTrigger value="clickthrough">Click-through Rate</TabsTrigger>
                    <TabsTrigger value="growth">Audience Growth</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="engagement">
                    <div className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">Engagement Rate</h3>
                        <div className="text-2xl font-bold text-blue-600">{getEngagementRate()}%</div>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">
                        Engagement rate measures how actively involved your audience is with your content.
                        It's calculated by dividing total engagements (likes, comments, shares) by total views.
                      </p>
                      <div className="h-10 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${Math.min(parseFloat(getEngagementRate()) * 5, 100)}%` }}
                        ></div>
                      </div>
                      <div className="mt-1 flex justify-between text-xs text-gray-500">
                        <span>0%</span>
                        <span>5%</span>
                        <span>10%</span>
                        <span>15%</span>
                        <span>20%+</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="clickthrough">
                    <div className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">Click-through Rate</h3>
                        <div className="text-2xl font-bold text-green-600">{getClickThroughRate()}%</div>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">
                        Click-through rate measures the percentage of viewers who clicked on links in your post.
                        It indicates how compelling your call-to-action is.
                      </p>
                      <div className="h-10 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-600 rounded-full"
                          style={{ width: `${Math.min(parseFloat(getClickThroughRate()) * 10, 100)}%` }}
                        ></div>
                      </div>
                      <div className="mt-1 flex justify-between text-xs text-gray-500">
                        <span>0%</span>
                        <span>2.5%</span>
                        <span>5%</span>
                        <span>7.5%</span>
                        <span>10%+</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="growth">
                    <div className="flex h-40 items-center justify-center">
                      <div className="text-center">
                        <p className="text-gray-500">
                          Audience growth metrics will be available in a future update.
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
