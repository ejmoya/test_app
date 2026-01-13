'use client';

import React, { useMemo } from 'react';
import SearchBarResults from '../components/SearchBarResults';
import HospitalCard from '../components/HospitalCard';
import { TrendingUp, DollarSign } from 'lucide-react';
import { hospitals } from '../data/mockData';

const ResultsPage = ({ searchParams, onSearch, onHospitalClick }) => {
  // Calculate statistics
  const stats = useMemo(() => {
    const insuredPrices = hospitals.map(h => h.total_innet_median);
    const avgPrice = insuredPrices.reduce((a, b) => a + b, 0) / insuredPrices.length;
    
    // Mock trend data (in real app, would compare with historical data)
    const priceTrend = -3.2; // -3.2% decrease

    return {
      avgPrice,
      priceTrend
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Bar */}
      <SearchBarResults
        initialProcedure={searchParams?.procedure}
        initialLocation={searchParams?.location}
        onSearch={onSearch}
        searchesRemaining={25}
        maxSearches={50}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Stats and Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Results for &quot;{searchParams?.procedure}&quot; in {searchParams?.location}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Average Price Card */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
                    <DollarSign className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Average Price (Insured)</p>
                    <p className="text-3xl font-bold text-gray-900">
                      ${stats.avgPrice.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Across {hospitals.length} facilities
                    </p>
                  </div>
                </div>

                {/* Price Trend Card */}
                <div className="flex items-start gap-4">
                  <div className={`p-3 ${stats.priceTrend < 0 ? 'bg-green-100' : 'bg-red-100'} rounded-lg`}>
                    <TrendingUp className={`w-8 h-8 ${stats.priceTrend < 0 ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Price Trend</p>
                    <p className={`text-3xl font-bold ${stats.priceTrend < 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stats.priceTrend > 0 ? '+' : ''}{stats.priceTrend}%
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      vs. last quarter
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hospital List */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {hospitals.length} Hospitals Found
              </h3>
              <div className="space-y-4">
                {hospitals.map(hospital => (
                  <HospitalCard
                    key={hospital.hospital_id}
                    hospital={hospital}
                    onClick={onHospitalClick}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Map (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Map View</h3>
                <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <p className="font-medium">Map Placeholder</p>
                    <p className="text-sm">Interactive map would appear here</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
