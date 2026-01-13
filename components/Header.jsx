'use client';

import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">HPTC</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#analytics" className="text-gray-700 hover:text-primary transition-colors">
              Analytics
            </a>
            <a href="#compliance" className="text-gray-700 hover:text-primary transition-colors">
              Compliance
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#login" className="text-gray-700 hover:text-primary transition-colors">
              Log in
            </a>
            <a 
              href="#signup" 
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-title transition-colors"
            >
              Sign up
            </a>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
