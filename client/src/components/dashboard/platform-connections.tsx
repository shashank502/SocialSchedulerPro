import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { SocialAccount } from "@shared/schema";

interface PlatformConnectionsProps {
  accounts: SocialAccount[] | undefined;
  isLoading: boolean;
}

export function PlatformConnections({ accounts, isLoading }: PlatformConnectionsProps) {
  // Platform icon helper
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
        <CardTitle>Connected Accounts</CardTitle>
        <Button variant="ghost" size="sm" className="gap-1">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : accounts && accounts.length > 0 ? (
          <div className="space-y-4">
            {accounts.map((account) => (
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
  );
}
