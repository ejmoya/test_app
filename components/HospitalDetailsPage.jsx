'use client';

import React from 'react';
import { ArrowLeft, Star, Phone, ExternalLink, Bed, DollarSign } from 'lucide-react';
import { Heart, Shield, Users, Activity, Clock } from 'lucide-react';
import QualityMeasureCard from '../components/QualityMeasureCard';
import PayerPricingCard from '../components/PayerPricingCard';
import { pricingData } from '../data/mockData';

const HospitalDetailsPage = ({ hospital, searchParams, onBack }) => {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-5 h-5 fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />
      );
    }
    return stars;
  };

  const qualityMeasures = [
    { 
      icon: Heart, 
      name: 'Mortality Rate', 
      score: hospital.quality_measures.mortality_rate 
    },
    { 
      icon: Shield, 
      name: 'Safety Score', 
      score: hospital.quality_measures.safety_score 
    },
    { 
      icon: Activity, 
      name: 'Readmission Rate', 
      score: hospital.quality_measures.readmission_rate 
    },
    { 
      icon: Users, 
      name: 'Patient Experience', 
      score: hospital.quality_measures.patient_experience 
    },
    { 
      icon: Clock, 
      name: 'Timely Care', 
      score: hospital.quality_measures.timely_care 
    },
    { 
      icon: Activity, 
      name: 'Effectiveness of Care', 
      score: hospital.quality_measures.effectiveness_care 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-title font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Results
        </button>

        {/* Hospital Header Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left - Hospital Details */}
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {hospital.hospital_name}
              </h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {renderStars(hospital.hospital_overall_rating)}
                </div>
                <span className="text-lg text-gray-600">
                  {hospital.hospital_overall_rating.toFixed(1)} Overall Rating
                </span>
              </div>

              <div className="space-y-2 text-gray-700 mb-6">
                <p>{hospital.hospital_address}</p>
                <p>{hospital.hospital_city}, {hospital.hospital_state} {hospital.hospital_zip}</p>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
                  <Bed className="w-4 h-4" />
                  {hospital.hospital_beds} Beds
                </span>
                <span className="inline-flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full">
                  {hospital.hospital_trauma_level}
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <a 
                  href={`tel:${hospital.hospital_phone}`}
                  className="flex items-center gap-2 text-primary hover:underline"
                >
                  <Phone className="w-5 h-5" />
                  {hospital.hospital_phone}
                </a>
                <a 
                  href={hospital.hospital_website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:underline"
                >
                  <ExternalLink className="w-5 h-5" />
                  Visit Website
                </a>
              </div>
            </div>

            {/* Right - Large Price Display */}
            <div className="lg:col-span-1 flex flex-col gap-4">
              <div className="bg-primary bg-opacity-10 border-2 border-primary rounded-lg p-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DollarSign className="w-6 h-6 text-primary" />
                  <span className="text-sm text-gray-600 font-medium">Insured Price (Median)</span>
                </div>
                <p className="text-5xl font-bold text-primary mb-2">
                  ${hospital.total_innet_median.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">
                  For {searchParams?.procedure || 'Selected Procedure'}
                </p>
              </div>

              <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DollarSign className="w-6 h-6 text-gray-600" />
                  <span className="text-sm text-gray-600 font-medium">Cash Price</span>
                </div>
                <p className="text-5xl font-bold text-gray-700 mb-2">
                  ${hospital.total_dc_median.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">
                  For {searchParams?.procedure || 'Selected Procedure'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Measures Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quality Measures</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityMeasures.map((measure, index) => (
              <QualityMeasureCard
                key={index}
                icon={measure.icon}
                name={measure.name}
                score={measure.score}
              />
            ))}
          </div>
        </div>

        {/* Pricing by Payer Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Pricing by Insurance Plan
          </h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-600 mb-6">
              Compare negotiated rates across different insurance payers and plans for {searchParams?.procedure || 'this procedure'}.
            </p>
            <PayerPricingCard pricingData={pricingData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalDetailsPage;
