import { Leaf, Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { Separator } from './ui/separator';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-white">EverGreen Sweetheart</span>
            </div>
            <p className="text-sm">
              Bringing you the finest organic juices, smoothies, and healthy treats made with love and natural ingredients.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-green-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-green-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="text-white">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#products" className="hover:text-green-500 transition-colors">
                  All Products
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-500 transition-colors">
                  Juices
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-500 transition-colors">
                  Smoothies
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-500 transition-colors">
                  Bowls
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-500 transition-colors">
                  Treats
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-green-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-500 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-white">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>© 2025 EverGreen Sweetheart. All rights reserved.</p>
          <p>Made with ❤️ using organic ingredients</p>
        </div>
      </div>
    </footer>
  );
}
