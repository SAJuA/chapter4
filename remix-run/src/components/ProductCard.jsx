import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden pt-[100%]">
        <img src={product.image_url} alt={product.name} className="absolute top-0 left-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" />
        {product.stock < 5 && <span className="absolute top-2 left-2 bg-[#FA896B] text-white text-xs font-bold px-2 py-1 rounded">Low Stock</span>}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-[#5A6A85] font-medium uppercase tracking-wider mb-1">{product.category}</p>
        <Link to={`/product/${product.id}`} className="text-base font-semibold text-[#2A3547] hover:text-[#5D87FF] transition mb-2 line-clamp-2 flex-1">{product.name}</Link>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-lg font-bold text-[#2A3547]">${product.price}</p>
          <button onClick={() => addToCart(product)} className="bg-[#5D87FF] text-white px-4 py-2 rounded text-sm font-medium hover:bg-[#4570EA] transition">Add</button>
        </div>
      </div>
    </div>
  );
}