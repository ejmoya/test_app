'use client';

import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { procedureSuggestions, locationSuggestions } from '../data/mockData';

const HeroSearch = ({ onSearch }) => {
  const [procedure, setProcedure] = useState('');
  const [location, setLocation] = useState('');
  const [showProcedureSuggestions, setShowProcedureSuggestions] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);

  const filteredProcedures = procedureSuggestions.filter(p =>
    p.toLowerCase().includes(procedure.toLowerCase())
  );

  const filteredLocations = locationSuggestions.filter(l =>
    l.toLowerCase().includes(location.toLowerCase())
  );

  const handleSearch = () => {
    if (procedure && location) {
      onSearch({ procedure, location });
    }
  };

  const handleProcedureSelect = (value) => {
    setProcedure(value);
    setShowProcedureSuggestions(false);
  };

  const handleLocationSelect = (value) => {
    setLocation(value);
    setShowLocationSuggestions(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-title mb-2 text-center">
          Find Healthcare Pricing
        </h2>
        <p className="text-gray-600 mb-8 text-center">
          Compare prices across hospitals and insurance plans
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {/* Procedure Input */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Procedure or Service
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={procedure}
                onChange={(e) => {
                  setProcedure(e.target.value);
                  setShowProcedureSuggestions(true);
                }}
                onFocus={() => setShowProcedureSuggestions(true)}
                onBlur={() => setTimeout(() => setShowProcedureSuggestions(false), 200)}
                placeholder="e.g., MRI Scan, Blood Test"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            
            {/* Procedure Suggestions Dropdown */}
            {showProcedureSuggestions && procedure && filteredProcedures.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredProcedures.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleProcedureSelect(suggestion)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Location Input */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setShowLocationSuggestions(true);
                }}
                onFocus={() => setShowLocationSuggestions(true)}
                onBlur={() => setTimeout(() => setShowLocationSuggestions(false), 200)}
                placeholder="City, State or ZIP"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>

            {/* Location Suggestions Dropdown */}
            {showLocationSuggestions && location && filteredLocations.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredLocations.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleLocationSelect(suggestion)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          disabled={!procedure || !location}
          className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-title transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Search Pricing
        </button>
      </div>
    </div>
  );
};

export default HeroSearch;
