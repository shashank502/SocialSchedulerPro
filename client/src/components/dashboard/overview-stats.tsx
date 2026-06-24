import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Users, EyeIcon, ThumbsUp, Loader2 } from "lucide-react";
import { SocialAccount, Post } from "@shared/schema";

interface StatsCardProps {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  value: React.ReactNode;
}

function StatsCard({ icon, iconBg, iconColor, title, value }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-row items-center py-6">
        <div className={`h-12 w-12 ${iconBg} rounded-full flex items-center justify-center ${iconColor} mr-4`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

interface OverviewStatsProps {
  socialAccounts: SocialAccount[] | undefined;
  scheduledPosts: Post[] | undefined;
  accountsLoading: boolean;
  postsLoading: boolean;
}

export function OverviewStats({ 
  socialAccounts, 
  scheduledPosts, 
  accountsLoading,
  postsLoading
}: OverviewStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        icon={<Calendar className="h-6 w-6" />}
        iconBg="bg-blue-100"
        iconColor="text-blue-600"
        title="Scheduled Posts"
        value={postsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : scheduledPosts?.length || 0}
      />

      <StatsCard
        icon={<Users className="h-6 w-6" />}
        iconBg="bg-green-100"
        iconColor="text-green-600"
        title="Social Accounts"
        value={accountsLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : socialAccounts?.length || 0}
      />

      <StatsCard
        icon={<EyeIcon className="h-6 w-6" />}
        iconBg="bg-purple-100"
        iconColor="text-purple-600"
        title="Total Views"
        value="5.2K"
      />

      <StatsCard
        icon={<ThumbsUp className="h-6 w-6" />}
        iconBg="bg-amber-100"
        iconColor="text-amber-600"
        title="Engagement Rate"
        value="4.7%"
      />
    </div>
  );
}
