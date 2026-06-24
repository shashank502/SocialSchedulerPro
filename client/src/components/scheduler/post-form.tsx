import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Post } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Form schema
const postFormSchema = z.object({
  content: z.string().min(1, "Content is required"),
  mediaUrls: z.array(z.string()).optional(),
  scheduledAt: z.date().optional(),
  status: z.string().default("draft"),
  platforms: z.array(z.string()).min(1, "Select at least one platform"),
});

type PostFormValues = z.infer<typeof postFormSchema>;

interface PostFormProps {
  onSubmit: (data: Omit<Post, 'id' | 'createdAt' | 'publishedAt'>) => void;
  onUpdate: (id: number, data: Partial<Post>) => void;
  onDelete: (id: number) => void;
  post: Post | null;
  isPending: boolean;
  isDeleting: boolean;
}

export function PostForm({ onSubmit, onUpdate, onDelete, post, isPending, isDeleting }: PostFormProps) {
  const { user } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState<boolean>(false);
  const [time, setTime] = useState<string>("");

  // Initialize form
  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      content: "",
      mediaUrls: [],
      scheduledAt: undefined,
      status: "draft",
      platforms: []
    }
  });

  // Set form values when post changes
  useEffect(() => {
    if (post) {
      // Extract time from scheduledAt if it exists
      if (post.scheduledAt) {
        const date = new Date(post.scheduledAt);
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        setTime(`${hours}:${minutes}`);
      }

      form.reset({
        content: post.content,
        mediaUrls: post.mediaUrls || [],
        scheduledAt: post.scheduledAt ? new Date(post.scheduledAt) : undefined,
        status: post.status,
        platforms: Array.isArray(post.platforms) 
          ? post.platforms.map(p => p.toString()) 
          : []
      });
    } else {
      form.reset({
        content: "",
        mediaUrls: [],
        scheduledAt: undefined,
        status: "draft",
        platforms: []
      });
      setTime("");
    }
  }, [post, form]);

  // Handle form submission
  const handleSubmit = (values: PostFormValues) => {
    // Combine date and time
    let finalScheduledAt = values.scheduledAt;
    if (values.scheduledAt && time) {
      const [hours, minutes] = time.split(':').map(Number);
      finalScheduledAt = new Date(values.scheduledAt);
      finalScheduledAt.setHours(hours, minutes);
    }

    // If editing, update the post
    if (post) {
      onUpdate(post.id, {
        ...values,
        scheduledAt: finalScheduledAt,
        userId: user?.id
      });
    } else {
      // Otherwise create a new post
      onSubmit({
        ...values,
        scheduledAt: finalScheduledAt,
        userId: user?.id as number
      });
    }
  };

  // Available platforms
  const platforms = [
    { id: "facebook", name: "Facebook" },
    { id: "twitter", name: "Twitter" },
    { id: "instagram", name: "Instagram" },
    { id: "linkedin", name: "LinkedIn" },
    { id: "pinterest", name: "Pinterest" }
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What would you like to share?"
                  className="min-h-32"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Write the content for your social media post.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="platforms"
          render={() => (
            <FormItem>
              <FormLabel>Platforms</FormLabel>
              <div className="flex flex-wrap gap-4">
                {platforms.map((platform) => (
                  <FormField
                    key={platform.id}
                    control={form.control}
                    name="platforms"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(platform.id)}
                            onCheckedChange={(checked) => {
                              const values = field.value || [];
                              return checked
                                ? field.onChange([...values, platform.id])
                                : field.onChange(values.filter((value) => value !== platform.id));
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-normal cursor-pointer">
                          {platform.name}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col md:flex-row gap-4">
          <FormField
            control={form.control}
            name="scheduledAt"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className="w-full pl-3 text-left font-normal"
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span className="text-muted-foreground">Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormItem className="flex-1">
            <FormLabel>Time</FormLabel>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              disabled={!form.watch("scheduledAt")}
            />
          </FormItem>

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormLabel>Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-between pt-4">
          {post ? (
            <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
              <AlertDialogTrigger asChild>
                <Button variant="outline" type="button" size="sm" className="text-red-500 border-red-200">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete this post.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    className="bg-red-500 hover:bg-red-600 text-white"
                    onClick={() => onDelete(post.id)}
                    disabled={isDeleting}
                  >
                    {isDeleting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      "Delete Post"
                    )}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          ) : (
            <div></div>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {post ? "Updating..." : "Creating..."}
              </>
            ) : (
              post ? "Update Post" : "Create Post"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
