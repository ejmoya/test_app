'use client';

import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { procedureSuggestions, locationSuggestions } from '../data/mockData';

const SearchBarResults = ({ initialProcedure, initialLocation, onSearch, searchesRemaining = 25, maxSearches = 50 }) => {
  const [procedure, setProcedure] = useState(initialProcedure || '');
  const [location, setLocation] = useState(initialLocation || '');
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
    <div className="bg-white border-b border-gray-200 py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Procedure Input */}
          <div className="relative flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={procedure}
                onChange={(e) => {
                  setProcedure(e.target.value);
                  setShowProcedureSuggestions(true);
                }}
                onFocus={() => setShowProcedureSuggestions(true)}
                onBlur={() => setTimeout(() => setShowProcedureSuggestions(false), 200)}
                placeholder="Procedure or Service"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-sm"
              />
            </div>
            
            {showProcedureSuggestions && procedure && filteredProcedures.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredProcedures.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleProcedureSelect(suggestion)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Location Input */}
          <div className="relative flex-1">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setShowLocationSuggestions(true);
                }}
                onFocus={() => setShowLocationSuggestions(true)}
                onBlur={() => setTimeout(() => setShowLocationSuggestions(false), 200)}
                placeholder="Location"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-sm"
              />
            </div>

            {showLocationSuggestions && location && filteredLocations.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {filteredLocations.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleLocationSelect(suggestion)}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            disabled={!procedure || !location}
            className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-title transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed text-sm whitespace-nowrap"
          >
            Search
          </button>

          {/* Searches Remaining Counter */}
          <div className="text-sm text-gray-600 whitespace-nowrap">
            {searchesRemaining}/{maxSearches} searches remaining
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBarResults;
