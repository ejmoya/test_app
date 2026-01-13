'use client';

import React from 'react';
import HeroSearch from '../components/HeroSearch';

const HomePage = ({ onSearch }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="w-full px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-title mb-4">
            Healthcare Price Transparency
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Empowering patients with transparent pricing information across hospitals and insurance plans
          </p>
        </div>
        <HeroSearch onSearch={onSearch} />
      </div>
    </div>
  );
};

export default HomePage;
