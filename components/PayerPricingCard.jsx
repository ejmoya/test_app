'use client';

import React, { useState, useMemo } from 'react';
import { Search, DollarSign } from 'lucide-react';

const PayerPricingCard = ({ pricingData }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Group pricing data by payer
  const groupedData = useMemo(() => {
    const grouped = {};
    
    pricingData.forEach(item => {
      const [payerName, planName] = item.group;
      const price = item.current.metrics.payer_negotiated.avg;

      if (!grouped[payerName]) {
        grouped[payerName] = {
          payer: payerName,
          plans: [],
          totalPrice: 0,
          count: 0
        };
      }

      grouped[payerName].plans.push({
        name: planName,
        price: price
      });
      grouped[payerName].totalPrice += price;
      grouped[payerName].count += 1;
    });

    // Calculate average for each payer
    Object.keys(grouped).forEach(payerName => {
      grouped[payerName].avgPrice = grouped[payerName].totalPrice / grouped[payerName].count;
    });

    return grouped;
  }, [pricingData]);

  // Filter based on search term
  const filteredPayers = useMemo(() => {
    if (!searchTerm) return Object.values(groupedData);

    return Object.values(groupedData).filter(payer => 
      payer.payer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payer.plans.some(plan => plan.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [groupedData, searchTerm]);

  return (
    <div className="space-y-4">
      {/* Search Filter */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search payers or plans..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
        />
      </div>

      {/* Payer Cards */}
      <div className="space-y-4">
        {filteredPayers.map((payer, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
            {/* Payer Header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">{payer.payer}</h3>
              <div className="text-right">
                <p className="text-sm text-gray-600">Average Price</p>
                <p className="text-2xl font-bold text-primary">
                  ${payer.avgPrice.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Plans List */}
            <div className="space-y-3">
              {payer.plans.map((plan, planIndex) => {
                const difference = plan.price - payer.avgPrice;
                const isBelow = difference < 0;

                return (
                  <div 
                    key={planIndex}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{plan.name}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          ${plan.price.toLocaleString()}
                        </p>
                        {difference !== 0 && (
                          <p className={`text-sm ${isBelow ? 'text-green-600' : 'text-red-600'}`}>
                            {isBelow ? '-' : '+'}${Math.abs(difference).toLocaleString()} 
                            {isBelow ? ' below' : ' above'} avg
                          </p>
                        )}
                      </div>
                      <DollarSign className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredPayers.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No payers or plans found matching &quot;{searchTerm}&quot;
        </div>
      )}
    </div>
  );
};

export default PayerPricingCard;
