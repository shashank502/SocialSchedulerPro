import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { SidebarNav } from './sidebar-nav';
import { useMediaQuery } from '@/hooks/use-mobile';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface MainLayoutProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function MainLayout({ children, hideNav = false }: MainLayoutProps) {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isHomePage = location === '/';
  const isDashboard = location.startsWith('/dashboard') || 
                      location.startsWith('/scheduler') || 
                      location.startsWith('/analytics');

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // If we're on a dashboard page, use a dashboard layout with sidebar
  if (isDashboard) {
    return (
      <div className="flex h-screen bg-gray-50">
        {/* Mobile sidebar toggle */}
        {isMobile && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-4 left-4 z-50"
            onClick={toggleSidebar}
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        )}

        {/* Sidebar */}
        <div className={`
          ${isMobile ? 
            `fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-200 ease-in-out 
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}` 
            : 'w-64'
          } bg-gray-900`}
        >
          <SidebarNav />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white shadow-sm z-10">
            <div className="px-4 py-4 flex justify-between items-center">
              <h1 className="text-xl font-semibold text-gray-800">
                {location === '/dashboard' && 'Dashboard'}
                {location === '/scheduler' && 'Post Scheduler'}
                {location === '/analytics' && 'Analytics'}
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                  {user?.fullName || user?.username}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 bg-gray-50">
            {children}
          </main>
        </div>
      </div>
    );
  }

  // Otherwise use a standard layout with top navigation
  return (
    <div className="min-h-screen flex flex-col">
      {!hideNav && (
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center">
                  <Link href="/">
                    <span className="text-2xl font-bold text-primary cursor-pointer">PostMaster</span>
                  </Link>
                </div>
                {!isMobile && (
                  <nav className="ml-6 flex space-x-8">
                    <Link href="/">
                      <a className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${location === '/' ? 'border-primary text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}>
                        Home
                      </a>
                    </Link>
                    <Link href="/pricing">
                      <a className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${location === '/pricing' ? 'border-primary text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}>
                        Pricing
                      </a>
                    </Link>
                    <Link href="/blog">
                      <a className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${location === '/blog' ? 'border-primary text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}>
                        Blog
                      </a>
                    </Link>
                    <Link href="/about">
                      <a className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${location === '/about' ? 'border-primary text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'}`}>
                        About
                      </a>
                    </Link>
                  </nav>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <Link href="/dashboard">
                      <Button variant="outline" size="sm">Dashboard</Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={handleLogout}>
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/auth">
                      <a className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                        Log in
                      </a>
                    </Link>
                    <Link href="/auth">
                      <Button size="sm">Sign up</Button>
                    </Link>
                  </>
                )}
                {isMobile && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={toggleSidebar}
                  >
                    <Menu size={24} />
                  </Button>
                )}
              </div>
            </div>
          </div>
          
          {/* Mobile menu */}
          {isMobile && sidebarOpen && (
            <div className="bg-white border-b border-gray-200 py-2">
              <nav className="px-4 space-y-1">
                <Link href="/">
                  <a className={`block px-3 py-2 rounded-md text-base font-medium ${location === '/' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                    Home
                  </a>
                </Link>
                <Link href="/pricing">
                  <a className={`block px-3 py-2 rounded-md text-base font-medium ${location === '/pricing' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                    Pricing
                  </a>
                </Link>
                <Link href="/blog">
                  <a className={`block px-3 py-2 rounded-md text-base font-medium ${location === '/blog' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                    Blog
                  </a>
                </Link>
                <Link href="/about">
                  <a className={`block px-3 py-2 rounded-md text-base font-medium ${location === '/about' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                    About
                  </a>
                </Link>
              </nav>
            </div>
          )}
        </header>
      )}

      <main className="flex-1">
        {children}
      </main>

      {!hideNav && !isDashboard && (
        <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
              <div className="lg:col-span-2">
                <div className="text-2xl font-bold text-white mb-4">PostMaster</div>
                <p className="mb-4">Automate your social media presence and save time while increasing engagement across all platforms.</p>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-4">Product</h3>
                <ul className="space-y-2">
                  <li><Link href="/#features"><a className="hover:text-white transition duration-300">Features</a></Link></li>
                  <li><Link href="/pricing"><a className="hover:text-white transition duration-300">Pricing</a></Link></li>
                  <li><Link href="/integrations"><a className="hover:text-white transition duration-300">Integrations</a></Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-4">Resources</h3>
                <ul className="space-y-2">
                  <li><Link href="/blog"><a className="hover:text-white transition duration-300">Blog</a></Link></li>
                  <li><Link href="/help"><a className="hover:text-white transition duration-300">Help Center</a></Link></li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-semibold mb-4">Company</h3>
                <ul className="space-y-2">
                  <li><Link href="/about"><a className="hover:text-white transition duration-300">About Us</a></Link></li>
                  <li><Link href="/contact"><a className="hover:text-white transition duration-300">Contact</a></Link></li>
                  <li><Link href="/terms"><a className="hover:text-white transition duration-300">Terms & Privacy</a></Link></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <p>© {new Date().getFullYear()} PostMaster. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <Link href="/terms"><a className="hover:text-white transition duration-300">Terms</a></Link>
                  <Link href="/terms"><a className="hover:text-white transition duration-300">Privacy</a></Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
