import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  BarChart, 
  Calendar, 
  Clock, 
  ThumbsUp, 
  Loader2,
  EyeIcon,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SocialAccount, Post } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";

export default function Dashboard() {
  const { user } = useAuth();
  
  // Fetch social accounts
  const { 
    data: socialAccounts,
    isLoading: accountsLoading
  } = useQuery<SocialAccount[]>({
    queryKey: ["/api/social-accounts"],
  });
  
  // Fetch scheduled posts
  const { 
    data: scheduledPosts,
    isLoading: postsLoading 
  } = useQuery<Post[]>({
    queryKey: ["/api/posts/scheduled"],
  });

  return (
    <MainLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex flex-col space-y-2">
          <h2 className="text-2xl font-bold">Welcome back, {user?.fullName || user?.username}!</h2>
          <p className="text-gray-500">Here's what's happening with your social accounts today.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="flex flex-row items-center py-6">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Scheduled Posts</p>
                <p className="text-2xl font-bold">
                  {postsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : scheduledPosts?.length || 0}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-row items-center py-6">
              <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-4">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Social Accounts</p>
                <p className="text-2xl font-bold">
                  {accountsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : socialAccounts?.length || 0}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-row items-center py-6">
              <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mr-4">
                <EyeIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Total Views</p>
                <p className="text-2xl font-bold">5.2K</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-row items-center py-6">
              <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mr-4">
                <ThumbsUp className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Engagement Rate</p>
                <p className="text-2xl font-bold">4.7%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Posts */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Upcoming Posts</CardTitle>
              <Link href="/scheduler">
                <Button variant="ghost" size="sm" className="gap-1">
                  <Calendar className="h-4 w-4" />
                  Schedule Post
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {postsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : scheduledPosts && scheduledPosts.length > 0 ? (
                <div className="space-y-4">
                  {scheduledPosts.slice(0, 5).map((post) => (
                    <div key={post.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center">
                          <div className="mr-3">
                            {getPlatformIcon(post.platforms[0].toString())}
                          </div>
                          <div>
                            <Badge variant="outline">{post.status}</Badge>
                            <p className="text-sm text-gray-500 mt-1">
                              <Clock className="h-3 w-3 inline mr-1" />
                              {formatDate(post.scheduledAt)}
                            </p>
                          </div>
                        </div>
                        <Link href={`/scheduler?edit=${post.id}`}>
                          <Button variant="ghost" size="sm">Edit</Button>
                        </Link>
                      </div>
                      <p className="text-sm line-clamp-2">{post.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No scheduled posts yet</p>
                  <Link href="/scheduler">
                    <Button>Create Your First Post</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Connected Accounts */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Connected Accounts</CardTitle>
              <Button variant="ghost" size="sm" className="gap-1">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </CardHeader>
            <CardContent>
              {accountsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : socialAccounts && socialAccounts.length > 0 ? (
                <div className="space-y-4">
                  {socialAccounts.map((account) => (
                    <div key={account.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                      <div className="flex items-center">
                        {getPlatformIcon(account.platform)}
                        <div className="ml-3">
                          <p className="font-medium">{account.accountName}</p>
                          <p className="text-xs text-gray-500">{account.platform}</p>
                        </div>
                      </div>
                      <Badge variant={account.isConnected ? "outline" : "destructive"}>
                        {account.isConnected ? "Connected" : "Error"}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No accounts connected yet</p>
                  <Button variant="outline">Connect Account</Button>
                </div>
              )}
              
              <div className="mt-6">
                <Link href="/integrations">
                  <Button className="w-full" variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Manage Connections
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg border">
              <div className="text-center">
                <BarChart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium">Your Analytics</h3>
                <p className="text-gray-500 max-w-md mx-auto mt-2">
                  Detailed performance data will be available once you have published posts.
                </p>
                <Link href="/analytics">
                  <Button className="mt-4" variant="outline">Go to Analytics</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

// Helper functions
function formatDate(dateString: string | Date | null) {
  if (!dateString) return "Not scheduled";
  
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
}

function getPlatformIcon(platform: string) {
  const iconClassName = "h-6 w-6";
  
  switch (platform.toLowerCase()) {
    case 'twitter':
      return <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
        <i className="fab fa-twitter"></i>
      </div>;
    case 'facebook':
      return <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700">
        <i className="fab fa-facebook-f"></i>
      </div>;
    case 'instagram':
      return <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
        <i className="fab fa-instagram"></i>
      </div>;
    case 'linkedin':
      return <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-800">
        <i className="fab fa-linkedin-in"></i>
      </div>;
    default:
      return <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
        <Users className={iconClassName} />
      </div>;
  }
}
