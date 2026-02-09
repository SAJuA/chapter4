import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart } = useCart();
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-70" onClick={() => setIsCartOpen(false)}></div>
      
      {/* Drawer */}
      <div className={`relative w-full max-w-md bg-white h-full shadow-2xl transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-[#2A3547]">Shopping Cart</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-[#5A6A85] hover:text-[#2A3547]"><X /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? <p className="text-[#5A6A85]">Cart is empty.</p> : cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-20 h-20 bg-[#F4F7FE] rounded-md flex items-center justify-center overflow-hidden">
                  <img src={item.image_url} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#2A3547] line-clamp-1">{item.name}</h3>
                  <p className="text-[#5D87FF] font-bold">${item.price}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-[#5A6A85]">Qty: {item.quantity}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-[#FA896B] hover:text-red-600"><Trash2 size={18} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t border-gray-100 bg-[#F4F7FE]">
            <div className="flex justify-between text-xl font-bold text-[#2A3547] mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" onClick={() => setIsCartOpen(false)} className="block w-full bg-[#5D87FF] text-white text-center py-3 rounded-md font-bold hover:bg-[#4570EA] transition">Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}