import React, { useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { CreditCard, MapPin, Mail } from 'lucide-react';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ email: '', address: '', card: '' });
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleOrder = async () => {
    // Mock login for demo purposes to get a token
    try {
      const loginRes = await axios.post('http://localhost:8000/api/login', {
         email: 'sanjaythermosharma@gmail.com', // Using seeded user
        password: '12341234'
      });
      
      const token = loginRes.data.token;
      
      await axios.post('http://localhost:8000/api/orders', {
        items: cart,
        total: total
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert('Order placed successfully!');
      clearCart();
      window.location.href = '/';
    } catch (err) {
      alert('Checkout failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-[#2A3547] mb-8 text-center">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps Indicator & Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Bar */}
            <div className="flex items-center justify-between mb-8 relative">
               <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
               {[1, 2, 3].map(i => (
                 <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors duration-300 ${step >= i ? 'bg-[#5D87FF] text-white' : 'bg-white text-[#5A6A85] border border-gray-200'}`}>
                   {i}
                 </div>
               ))}
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#2A3547] flex items-center gap-2">
                    <Mail className="text-[#5D87FF]" /> Contact Information
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-[#2A3547] mb-2">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="you@example.com" 
                      className="w-full bg-white border border-gray-200 rounded-md p-3 text-[#2A3547] focus:ring-2 focus:ring-[#5D87FF] focus:border-transparent outline-none transition"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-[#5D87FF] text-white px-6 py-3 rounded-md font-bold hover:bg-[#4570EA] transition">Continue to Shipping</button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#2A3547] flex items-center gap-2">
                    <MapPin className="text-[#5D87FF]" /> Shipping Address
                  </h2>
                  <div>
                    <label className="block text-sm font-medium text-[#2A3547] mb-2">Full Address</label>
                    <input 
                      type="text" 
                      placeholder="123 Main St, City, Country" 
                      className="w-full bg-white border border-gray-200 rounded-md p-3 text-[#2A3547] focus:ring-2 focus:ring-[#5D87FF] focus:border-transparent outline-none transition"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="flex-1 text-[#5A6A85] font-semibold hover:text-[#2A3547]">Back</button>
                    <button onClick={() => setStep(3)} className="flex-1 bg-[#5D87FF] text-white px-6 py-3 rounded-md font-bold hover:bg-[#4570EA] transition">Continue to Payment</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#2A3547] flex items-center gap-2">
                    <CreditCard className="text-[#5D87FF]" /> Payment Details
                  </h2>
                  <div className="bg-[#F4F7FE] p-6 rounded-md border border-gray-200 text-center text-[#5A6A85]">
                    Secure Credit Card Form Placeholder
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setStep(2)} className="flex-1 text-[#5A6A85] font-semibold hover:text-[#2A3547]">Back</button>
                    <button onClick={handleOrder} className="flex-1 bg-[#5D87FF] text-white px-6 py-3 rounded-md font-bold hover:bg-[#4570EA] transition shadow-lg shadow-blue-200">
                      Pay ${total.toFixed(2)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-8">
              <h3 className="text-xl font-bold text-[#2A3547] mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6 max-h-96 overflow-auto custom-scrollbar">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#F4F7FE] rounded-md flex items-center justify-center overflow-hidden">
                         {item.image_url && <img src={item.image_url} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#2A3547] line-clamp-1">{item.name}</p>
                        <p className="text-xs text-[#5A6A85]">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-medium text-[#2A3547]">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <div className="flex justify-between text-[#5A6A85]">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#5A6A85]">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[#2A3547] pt-2">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}