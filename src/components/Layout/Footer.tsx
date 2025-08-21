import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Crown className="h-8 w-8 text-yellow-600" />
              <span className="text-2xl font-bold">ShopATGinger</span>
            </div>
            <p className="text-gray-300 mb-4">
              Crafting exquisite handmade jewelry with passion and precision. Each piece tells a unique story of artistry and elegance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-yellow-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-yellow-600 transition-colors">All Products</Link></li>
              <li><Link to="/products?category=earrings" className="text-gray-300 hover:text-yellow-600 transition-colors">Earrings</Link></li>
              <li><Link to="/products?category=necklaces" className="text-gray-300 hover:text-yellow-600 transition-colors">Necklaces</Link></li>
              <li><Link to="/products?category=bracelets" className="text-gray-300 hover:text-yellow-600 transition-colors">Bracelets</Link></li>
              <li><Link to="/products?category=rings" className="text-gray-300 hover:text-yellow-600 transition-colors">Rings</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-yellow-600 transition-colors">Contact Us</Link></li>
              <li><Link to="/shipping" className="text-gray-300 hover:text-yellow-600 transition-colors">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-gray-300 hover:text-yellow-600 transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/size-guide" className="text-gray-300 hover:text-yellow-600 transition-colors">Size Guide</Link></li>
              <li><Link to="/care" className="text-gray-300 hover:text-yellow-600 transition-colors">Jewelry Care</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">123 Jewelry Lane, Craft City, CC 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-300">hello@shopatginger.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 ShopATGinger. All rights reserved. Handcrafted with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}