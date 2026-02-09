import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart, setIsCartOpen } = useCart();
  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-[#5A6A85] hover:text-[#5D87FF]"><Menu /></button>
            <Link to="/" className="text-2xl font-bold tracking-tight text-[#2A3547]">
              Modernize<span className="text-[#5D87FF]">Store</span>
            </Link>
          </div>
          
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full text-[#5A6A85] focus-within:text-[#2A3547]">
              <input type="text" placeholder="Search products..." className="w-full bg-gray-50 border border-gray-200 rounded-md py-2 pl-4 pr-10 focus:outline-none focus:border-[#5D87FF] focus:ring-1 focus:ring-[#5D87FF] text-sm transition-colors" />
              <Search className="absolute right-3 top-2.5 w-4 h-4" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/login" className="text-[#5A6A85] hover:text-[#5D87FF] transition"><User size={24} /></Link>
            <button onClick={() => setIsCartOpen(true)} className="relative text-[#5A6A85] hover:text-[#5D87FF] transition group">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#5D87FF] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}