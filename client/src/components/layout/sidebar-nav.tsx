import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  Home, 
  Calendar, 
  BarChart2, 
  Settings, 
  HelpCircle, 
  Users, 
  LogOut
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function SidebarNav() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();

  const isActive = (path: string) => location === path;

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="h-full flex flex-col bg-gray-900 text-white">
      {/* Logo */}
      <div className="px-6 py-6 flex items-center border-b border-gray-800">
        <Link href="/">
          <span className="text-2xl font-bold cursor-pointer">PostMaster</span>
        </Link>
      </div>

      {/* User info */}
      <div className="px-6 py-4 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
            {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="font-medium">{user?.fullName || user?.username}</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <Link href="/dashboard">
          <a className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors",
            isActive("/dashboard") 
              ? "bg-primary text-white" 
              : "text-gray-300 hover:bg-gray-800 hover:text-white"
          )}>
            <Home size={18} />
            Dashboard
          </a>
        </Link>
        
        <Link href="/scheduler">
          <a className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors",
            isActive("/scheduler") 
              ? "bg-primary text-white" 
              : "text-gray-300 hover:bg-gray-800 hover:text-white"
          )}>
            <Calendar size={18} />
            Post Scheduler
          </a>
        </Link>
        
        <Link href="/analytics">
          <a className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors",
            isActive("/analytics") 
              ? "bg-primary text-white" 
              : "text-gray-300 hover:bg-gray-800 hover:text-white"
          )}>
            <BarChart2 size={18} />
            Analytics
          </a>
        </Link>
      </nav>

      {/* Bottom links */}
      <div className="mt-auto px-6 py-4 border-t border-gray-800">
        <Link href="/help">
          <a className="flex items-center gap-2 text-gray-400 hover:text-white mb-3 text-sm">
            <HelpCircle size={16} />
            Help & Support
          </a>
        </Link>
        
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800"
          onClick={handleLogout}
        >
          <LogOut size={16} className="mr-2" />
          Log out
        </Button>
      </div>
    </div>
  );
}
