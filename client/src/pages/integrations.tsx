import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useQuery, useMutation } from "@tanstack/react-query";
import { SocialAccount } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useState } from "react";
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
import { Loader2, PlusCircle, Trash2 } from "lucide-react";

export default function Integrations() {
  const { toast } = useToast();
  const [accountToDelete, setAccountToDelete] = useState<number | null>(null);
  
  // Fetch social accounts
  const { 
    data: socialAccounts,
    isLoading
  } = useQuery<SocialAccount[]>({
    queryKey: ["/api/social-accounts"],
  });

  // Delete account mutation
  const deleteAccountMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/social-accounts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-accounts"] });
      toast({
        title: "Account removed",
        description: "The social media account has been disconnected",
      });
      setAccountToDelete(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to remove account",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Toggle account connection
  const toggleAccountMutation = useMutation({
    mutationFn: async ({ id, isConnected }: { id: number; isConnected: boolean }) => {
      const res = await apiRequest("PUT", `/api/social-accounts/${id}`, { isConnected });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/social-accounts"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to update connection",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDeleteAccount = (id: number) => {
    setAccountToDelete(id);
  };

  const confirmDeleteAccount = () => {
    if (accountToDelete !== null) {
      deleteAccountMutation.mutate(accountToDelete);
    }
  };

  const handleToggleConnection = (id: number, currentStatus: boolean) => {
    toggleAccountMutation.mutate({ id, isConnected: !currentStatus });
  };

  // Group accounts by platform
  const groupedAccounts: Record<string, SocialAccount[]> = {};
  
  if (socialAccounts) {
    socialAccounts.forEach(account => {
      if (!groupedAccounts[account.platform]) {
        groupedAccounts[account.platform] = [];
      }
      groupedAccounts[account.platform].push(account);
    });
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Platform Integrations</h1>
          <p className="text-gray-500">Connect and manage your social media accounts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Facebook Integration */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 mr-3">
                    <i className="fab fa-facebook-f text-lg"></i>
                  </div>
                  <div>
                    <CardTitle>Facebook</CardTitle>
                    <CardDescription>Pages & Profile</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">
                  {groupedAccounts['facebook']?.length || 0} Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {isLoading ? (
                <div className="py-4 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : groupedAccounts['facebook'] && groupedAccounts['facebook'].length > 0 ? (
                <div className="space-y-4">
                  {groupedAccounts['facebook'].map(account => (
                    <div key={account.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{account.accountName}</p>
                        <p className="text-sm text-gray-500">{account.accountId}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={account.isConnected} 
                          onCheckedChange={() => handleToggleConnection(account.id, account.isConnected)}
                          disabled={toggleAccountMutation.isPending}
                        />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteAccount(account.id)}
                          disabled={deleteAccountMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-2">No accounts connected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Connect Facebook Account
              </Button>
            </CardFooter>
          </Card>
          
          {/* Twitter Integration */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 mr-3">
                    <i className="fab fa-twitter text-lg"></i>
                  </div>
                  <div>
                    <CardTitle>Twitter</CardTitle>
                    <CardDescription>Profile</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">
                  {groupedAccounts['twitter']?.length || 0} Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {isLoading ? (
                <div className="py-4 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : groupedAccounts['twitter'] && groupedAccounts['twitter'].length > 0 ? (
                <div className="space-y-4">
                  {groupedAccounts['twitter'].map(account => (
                    <div key={account.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{account.accountName}</p>
                        <p className="text-sm text-gray-500">@{account.accountId}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={account.isConnected} 
                          onCheckedChange={() => handleToggleConnection(account.id, account.isConnected)}
                          disabled={toggleAccountMutation.isPending}
                        />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteAccount(account.id)}
                          disabled={deleteAccountMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-2">No accounts connected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Connect Twitter Account
              </Button>
            </CardFooter>
          </Card>
          
          {/* Instagram Integration */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 mr-3">
                    <i className="fab fa-instagram text-lg"></i>
                  </div>
                  <div>
                    <CardTitle>Instagram</CardTitle>
                    <CardDescription>Business Profile</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">
                  {groupedAccounts['instagram']?.length || 0} Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {isLoading ? (
                <div className="py-4 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : groupedAccounts['instagram'] && groupedAccounts['instagram'].length > 0 ? (
                <div className="space-y-4">
                  {groupedAccounts['instagram'].map(account => (
                    <div key={account.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{account.accountName}</p>
                        <p className="text-sm text-gray-500">@{account.accountId}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={account.isConnected} 
                          onCheckedChange={() => handleToggleConnection(account.id, account.isConnected)}
                          disabled={toggleAccountMutation.isPending}
                        />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteAccount(account.id)}
                          disabled={deleteAccountMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-2">No accounts connected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Connect Instagram Account
              </Button>
            </CardFooter>
          </Card>
          
          {/* LinkedIn Integration */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-800 mr-3">
                    <i className="fab fa-linkedin-in text-lg"></i>
                  </div>
                  <div>
                    <CardTitle>LinkedIn</CardTitle>
                    <CardDescription>Profile & Pages</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">
                  {groupedAccounts['linkedin']?.length || 0} Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {isLoading ? (
                <div className="py-4 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : groupedAccounts['linkedin'] && groupedAccounts['linkedin'].length > 0 ? (
                <div className="space-y-4">
                  {groupedAccounts['linkedin'].map(account => (
                    <div key={account.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{account.accountName}</p>
                        <p className="text-sm text-gray-500">{account.accountId}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={account.isConnected} 
                          onCheckedChange={() => handleToggleConnection(account.id, account.isConnected)}
                          disabled={toggleAccountMutation.isPending}
                        />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteAccount(account.id)}
                          disabled={deleteAccountMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-2">No accounts connected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Connect LinkedIn Account
              </Button>
            </CardFooter>
          </Card>
          
          {/* Pinterest Integration */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-3">
                    <i className="fab fa-pinterest-p text-lg"></i>
                  </div>
                  <div>
                    <CardTitle>Pinterest</CardTitle>
                    <CardDescription>Business Account</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="ml-2">
                  {groupedAccounts['pinterest']?.length || 0} Connected
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              {isLoading ? (
                <div className="py-4 flex justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                </div>
              ) : groupedAccounts['pinterest'] && groupedAccounts['pinterest'].length > 0 ? (
                <div className="space-y-4">
                  {groupedAccounts['pinterest'].map(account => (
                    <div key={account.id} className="flex justify-between items-center pb-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{account.accountName}</p>
                        <p className="text-sm text-gray-500">@{account.accountId}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={account.isConnected} 
                          onCheckedChange={() => handleToggleConnection(account.id, account.isConnected)}
                          disabled={toggleAccountMutation.isPending}
                        />
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleDeleteAccount(account.id)}
                          disabled={deleteAccountMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4 text-gray-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 py-2">No accounts connected</p>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                Connect Pinterest Account
              </Button>
            </CardFooter>
          </Card>
          
          {/* More Integrations Card */}
          <Card>
            <CardHeader>
              <CardTitle>More Integrations</CardTitle>
              <CardDescription>Coming soon</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center opacity-50">
                  <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center text-black mr-3">
                    <i className="fab fa-tiktok text-lg"></i>
                  </div>
                  <div>
                    <p className="font-medium">TikTok</p>
                    <p className="text-sm text-gray-500">Coming soon</p>
                  </div>
                </div>
                
                <div className="flex items-center opacity-50">
                  <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center text-red-600 mr-3">
                    <i className="fab fa-youtube text-lg"></i>
                  </div>
                  <div>
                    <p className="font-medium">YouTube</p>
                    <p className="text-sm text-gray-500">Coming soon</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline" disabled>
                <PlusCircle className="mr-2 h-4 w-4" />
                Request New Integration
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={accountToDelete !== null} onOpenChange={(open) => {
        if (!open) setAccountToDelete(null);
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Account</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to disconnect this social media account? Any scheduled posts for this account will not be published.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteAccount} className="bg-red-500 text-white hover:bg-red-600">
              {deleteAccountMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Removing...
                </>
              ) : (
                "Remove Account"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MainLayout>
  );
}
