import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Calendar, Clock } from "lucide-react";
import { Link } from "wouter";
import { Post } from "@shared/schema";

interface UpcomingPostsProps {
  posts: Post[] | undefined;
  isLoading: boolean;
}

export function UpcomingPosts({ posts, isLoading }: UpcomingPostsProps) {
  // Format date for display
  const formatDate = (dateString: string | Date | null) => {
    if (!dateString) return "Not scheduled";
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  // Helper for platform icon
  const getPlatformIcon = (platform: string) => {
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
          <i className="fas fa-globe"></i>
        </div>;
    }
  };

  return (
    <Card>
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
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="space-y-4">
            {posts.slice(0, 5).map((post) => (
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
  );
}
