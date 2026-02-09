import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-industrial-900 text-white border-t border-gray-800 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter uppercase italic block mb-6">
              BOXO<span className="text-industrial-500">USA</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Professional grade tools built for the toughest industrial environments. Lifetime warranty on all hand tools.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-industrial-500 transition"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-industrial-500 transition"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-industrial-500 pl-3">Shop</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition">All Products</Link></li>
              <li><Link to="/" className="hover:text-white transition">New Arrivals</Link></li>
              <li><Link to="/" className="hover:text-white transition">Power Tools</Link></li>
              <li><Link to="/" className="hover:text-white transition">Hand Tools</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-industrial-500 pl-3">Support</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-white transition">Track Order</Link></li>
              <li><Link to="/" className="hover:text-white transition">Warranty Info</Link></li>
              <li><Link to="/" className="hover:text-white transition">Shipping Policy</Link></li>
              <li><Link to="/" className="hover:text-white transition">Returns</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-industrial-500 pl-3">Contact</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-industrial-500 mt-0.5" />
                <span>123 Industrial Pkwy<br/>Tool City, TX 75000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-industrial-500" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-industrial-500" />
                <span>support@boxousa.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} BOXO USA Tools. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}