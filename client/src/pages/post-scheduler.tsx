import { useState, useEffect } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PostForm } from "@/components/scheduler/post-form";
import { ScheduleCalendar } from "@/components/scheduler/schedule-calendar";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Post } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";

export default function PostScheduler() {
  const { toast } = useToast();
  const [location] = useLocation();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Parse any edit parameter from URL
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1]);
    const editId = params.get('edit');
    
    if (editId) {
      const id = parseInt(editId, 10);
      fetchPost(id);
    }
  }, [location]);

  // Fetch a specific post by ID
  const fetchPost = async (id: number) => {
    try {
      const res = await fetch(`/api/posts/${id}`, {
        credentials: 'include',
      });
      if (res.ok) {
        const post = await res.json();
        setSelectedPost(post);
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch post details",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred while fetching the post",
        variant: "destructive",
      });
    }
  };

  // Fetch all posts for the user
  const {
    data: posts,
    isLoading
  } = useQuery<Post[]>({
    queryKey: ["/api/posts"],
  });

  // Create post mutation
  const createPostMutation = useMutation({
    mutationFn: async (postData: Omit<Post, 'id' | 'createdAt' | 'publishedAt'>) => {
      const res = await apiRequest("POST", "/api/posts", postData);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/scheduled"] });
      toast({
        title: "Success",
        description: "Post scheduled successfully",
      });
      setSelectedPost(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to schedule post",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update post mutation
  const updatePostMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<Post> }) => {
      const res = await apiRequest("PUT", `/api/posts/${id}`, data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/scheduled"] });
      toast({
        title: "Success",
        description: "Post updated successfully",
      });
      setSelectedPost(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to update post",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete post mutation
  const deletePostMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/posts/scheduled"] });
      toast({
        title: "Success",
        description: "Post deleted successfully",
      });
      setSelectedPost(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to delete post",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCreatePost = (formData: Omit<Post, 'id' | 'createdAt' | 'publishedAt'>) => {
    createPostMutation.mutate(formData);
  };

  const handleUpdatePost = (id: number, data: Partial<Post>) => {
    updatePostMutation.mutate({ id, data });
  };

  const handleDeletePost = (id: number) => {
    deletePostMutation.mutate(id);
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Post Scheduler</h1>
          <p className="text-gray-500">Create and schedule posts across multiple platforms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Post Creation Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{selectedPost ? "Edit Post" : "Create Post"}</CardTitle>
                <CardDescription>
                  {selectedPost 
                    ? "Make changes to your scheduled post" 
                    : "Compose your content and select platforms to post to"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PostForm 
                  onSubmit={handleCreatePost}
                  onUpdate={handleUpdatePost}
                  onDelete={handleDeletePost}
                  post={selectedPost}
                  isPending={createPostMutation.isPending || updatePostMutation.isPending}
                  isDeleting={deletePostMutation.isPending}
                />
              </CardContent>
            </Card>
          </div>

          {/* Calendar and Scheduled Posts */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Posts</CardTitle>
                <CardDescription>View and manage your upcoming posts</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex justify-center py-10">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  </div>
                ) : (
                  <Tabs defaultValue="calendar">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="calendar">Calendar</TabsTrigger>
                      <TabsTrigger value="list">List</TabsTrigger>
                    </TabsList>
                    <TabsContent value="calendar">
                      <ScheduleCalendar 
                        posts={posts || []}
                        onPostSelect={setSelectedPost}
                      />
                    </TabsContent>
                    <TabsContent value="list">
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {posts && posts.length > 0 ? (
                          posts
                            .filter(post => post.status === 'scheduled')
                            .sort((a, b) => {
                              const dateA = a.scheduledAt ? new Date(a.scheduledAt).getTime() : 0;
                              const dateB = b.scheduledAt ? new Date(b.scheduledAt).getTime() : 0;
                              return dateA - dateB;
                            })
                            .map(post => (
                              <div
                                key={post.id}
                                className="border rounded-lg p-3 cursor-pointer hover:bg-gray-50"
                                onClick={() => setSelectedPost(post)}
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <div className="flex items-center">
                                    {post.platforms.map((platform, i) => (
                                      <div key={i} className="mr-1">
                                        {getPlatformIcon(platform.toString())}
                                      </div>
                                    ))}
                                  </div>
                                  <span className="text-xs text-gray-500">
                                    {post.scheduledAt ? formatDate(post.scheduledAt) : 'Draft'}
                                  </span>
                                </div>
                                <p className="text-sm line-clamp-2">{post.content}</p>
                              </div>
                            ))
                        ) : (
                          <div className="text-center py-6 text-gray-500">
                            No scheduled posts found
                          </div>
                        )}
                      </div>
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

// Helper functions
function formatDate(dateString: string | Date) {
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
  switch (platform.toLowerCase()) {
    case 'twitter':
      return <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
        <i className="fab fa-twitter text-xs"></i>
      </div>;
    case 'facebook':
      return <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700">
        <i className="fab fa-facebook-f text-xs"></i>
      </div>;
    case 'instagram':
      return <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center text-pink-600">
        <i className="fab fa-instagram text-xs"></i>
      </div>;
    case 'linkedin':
      return <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-800">
        <i className="fab fa-linkedin-in text-xs"></i>
      </div>;
    default:
      return <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
        <i className="fas fa-globe text-xs"></i>
      </div>;
  }
}
