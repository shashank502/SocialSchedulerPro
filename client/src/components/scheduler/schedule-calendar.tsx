import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Post } from "@shared/schema";

interface ScheduleCalendarProps {
  posts: Post[];
  onPostSelect: (post: Post) => void;
}

export function ScheduleCalendar({ posts, onPostSelect }: ScheduleCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Group posts by date for the calendar
  const getPostsByDate = (date: Date) => {
    return posts.filter(post => {
      if (!post.scheduledAt) return false;
      
      const postDate = new Date(post.scheduledAt);
      return postDate.getDate() === date.getDate() && 
             postDate.getMonth() === date.getMonth() && 
             postDate.getFullYear() === date.getFullYear();
    });
  };

  // Helper function to format time
  const formatTime = (dateString: string | Date | null) => {
    if (!dateString) return "";
    
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  // Posts for the selected date
  const selectedDatePosts = selectedDate ? getPostsByDate(selectedDate) : [];

  // Helper for platform icon
  const getPlatformIcon = (platform: string) => {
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
  };

  // Function to render the calendar day cell
  const renderDay = (day: Date) => {
    const dayPosts = getPostsByDate(day);
    return dayPosts.length > 0 ? (
      <div className="relative">
        <time dateTime={day.toISOString()}>
          {day.getDate()}
        </time>
        <Badge className="absolute -bottom-1 -right-1 h-4 min-w-4 flex items-center justify-center p-0 text-[10px]">
          {dayPosts.length}
        </Badge>
      </div>
    ) : (
      day.getDate()
    );
  };

  return (
    <div className="space-y-4">
      <Calendar 
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
        className="border rounded-md"
        components={{
          Day: (props) => {
            // Skip rendering for outside days
            if (props.outside) {
              return <div className="text-muted-foreground">{props.day.getDate()}</div>;
            }
            
            return (
              <div 
                onClick={() => props.onClick?.(props.day)}
                className={`h-9 w-9 p-0 font-normal ${props.selected ? 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground' : ''}`}
              >
                {renderDay(props.day)}
              </div>
            );
          }
        }}
      />

      <div className="space-y-2 max-h-48 overflow-y-auto">
        <h3 className="text-sm font-medium">
          {selectedDatePosts.length > 0 
            ? `${selectedDatePosts.length} post${selectedDatePosts.length > 1 ? 's' : ''} scheduled for ${selectedDate?.toLocaleDateString()}`
            : `No posts scheduled for ${selectedDate?.toLocaleDateString()}`
          }
        </h3>

        {selectedDatePosts.map(post => (
          <Card 
            key={post.id}
            className="cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => onPostSelect(post)}
          >
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {post.platforms.map((platform, i) => (
                    <div key={i}>
                      {getPlatformIcon(platform.toString())}
                    </div>
                  ))}
                </div>
                <span className="text-xs font-medium">
                  {formatTime(post.scheduledAt)}
                </span>
              </div>
              <p className="text-sm mt-2 line-clamp-1">{post.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
