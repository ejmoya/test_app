'use client';

import React from 'react';
import { Star, Phone, ExternalLink, DollarSign, Bed } from 'lucide-react';

const HospitalCard = ({ hospital, onClick }) => {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }
    return stars;
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 cursor-pointer"
      onClick={() => onClick(hospital)}
    >
      {/* Hospital Name and Rating */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {hospital.hospital_name}
        </h3>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex">
            {renderStars(hospital.hospital_overall_rating)}
          </div>
          <span className="text-sm text-gray-600">
            {hospital.hospital_overall_rating.toFixed(1)}
          </span>
        </div>
        <p className="text-gray-600 text-sm">
          {hospital.hospital_address}
        </p>
        <p className="text-gray-600 text-sm">
          {hospital.hospital_city}, {hospital.hospital_state} {hospital.hospital_zip}
        </p>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
          <Bed className="w-3 h-3" />
          {hospital.hospital_beds} Beds
        </span>
        <span className="inline-flex items-center bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full">
          {hospital.hospital_trauma_level}
        </span>
      </div>

      {/* Price Boxes */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-primary bg-opacity-10 border border-primary rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="text-xs text-gray-600">Insured (Median)</span>
          </div>
          <p className="text-2xl font-bold text-primary">
            ${hospital.total_innet_median.toLocaleString()}
          </p>
        </div>
        <div className="bg-gray-100 border border-gray-300 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-4 h-4 text-gray-600" />
            <span className="text-xs text-gray-600">Cash Price</span>
          </div>
          <p className="text-2xl font-bold text-gray-700">
            ${hospital.total_dc_median.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap gap-4 text-sm">
        <a 
          href={`tel:${hospital.hospital_phone}`}
          className="flex items-center gap-1 text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          <Phone className="w-4 h-4" />
          {hospital.hospital_phone}
        </a>
        <a 
          href={hospital.hospital_website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-primary hover:underline"
          onClick={(e) => e.stopPropagation()}
        >
          <ExternalLink className="w-4 h-4" />
          Website
        </a>
      </div>
    </div>
  );
};

export default HospitalCard;
