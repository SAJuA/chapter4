import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Check, Star } from 'lucide-react';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-500">Loading...</div>;

  return (
    <div className="bg-[#F4F7FE] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 bg-white flex items-center justify-center border-r border-gray-100">
            <img src={product.image_url} alt={product.name} className="max-h-[500px] w-auto object-contain" />
          </div>
          <div className="p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
               <span className="bg-[#ECF2FF] text-[#5D87FF] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">{product.category}</span>
               <div className="flex text-[#FFAE1F]">
                 {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
               </div>
            </div>
            
            <h1 className="text-3xl font-bold text-[#2A3547] mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-[#5D87FF] mb-6">${product.price}</p>
            <p className="text-[#5A6A85] mb-8 leading-relaxed text-base">{product.description}</p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center text-[#13DEB9] gap-3">
                <div className="bg-[#E6FFFA] p-1 rounded-full"><Check size={16} /></div>
                <span className="font-medium text-sm">In Stock & Ready to Ship</span>
              </div>
              <div className="flex items-center text-[#5A6A85] gap-3">
                <div className="bg-[#F4F7FE] p-1 rounded-full"><Check size={16} /></div>
                <span className="font-medium text-sm">Free Shipping & Returns</span>
              </div>
            </div>

            <button onClick={() => addToCart(product)} className="w-full bg-[#5D87FF] text-white py-3 px-8 rounded-md font-bold text-lg hover:bg-[#4570EA] transition shadow-lg shadow-blue-200">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}