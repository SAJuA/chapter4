import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-[#F4F7FE] min-h-screen">
      {/* Hero Section */}
      <div className="bg-[#ECF2FF] py-24 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-[#2A3547] tracking-tight mb-6">
            Modernize Your <span className="text-[#5D87FF]">Lifestyle</span>
          </h1>
          <p className="text-[#5A6A85] text-lg max-w-2xl mx-auto mb-8">
            Discover the latest trends with our curated collection. Quality meets modern design.
          </p>
          <button className="bg-[#5D87FF] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4570EA] transition shadow-lg shadow-blue-200">
            Shop Now
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 pb-4">
          <h2 className="text-2xl font-bold text-[#2A3547]">Featured Products</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}