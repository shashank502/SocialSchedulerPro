import { Link } from "wouter";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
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
              <li><Link href="#features"><a className="hover:text-white transition duration-300">Features</a></Link></li>
              <li><Link href="/pricing"><a className="hover:text-white transition duration-300">Pricing</a></Link></li>
              <li><Link href="/integrations"><a className="hover:text-white transition duration-300">Integrations</a></Link></li>
              <li><Link href="#"><a className="hover:text-white transition duration-300">Roadmap</a></Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/blog"><a className="hover:text-white transition duration-300">Blog</a></Link></li>
              <li><Link href="/help"><a className="hover:text-white transition duration-300">Guides</a></Link></li>
              <li><Link href="/help"><a className="hover:text-white transition duration-300">Help Center</a></Link></li>
              <li><Link href="/integrations"><a className="hover:text-white transition duration-300">API Documentation</a></Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/about"><a className="hover:text-white transition duration-300">About Us</a></Link></li>
              <li><Link href="/about"><a className="hover:text-white transition duration-300">Careers</a></Link></li>
              <li><Link href="/contact"><a className="hover:text-white transition duration-300">Contact</a></Link></li>
              <li><Link href="/terms"><a className="hover:text-white transition duration-300">Terms & Privacy</a></Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>© {currentYear} PostMaster. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/terms"><a className="hover:text-white transition duration-300">Terms</a></Link>
              <Link href="/terms"><a className="hover:text-white transition duration-300">Privacy</a></Link>
              <Link href="/terms"><a className="hover:text-white transition duration-300">Cookies</a></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
