'use client';

import React from 'react';

const QualityMeasureCard = ({ icon: Icon, name, score }) => {
  // Color coding based on score
  const getColorClasses = (score) => {
    if (score >= 8) {
      return {
        bg: 'bg-green-100',
        text: 'text-green-800',
        progress: 'bg-green-500',
        border: 'border-green-300'
      };
    } else if (score >= 6) {
      return {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        progress: 'bg-yellow-500',
        border: 'border-yellow-300'
      };
    } else if (score >= 4) {
      return {
        bg: 'bg-orange-100',
        text: 'text-orange-800',
        progress: 'bg-orange-500',
        border: 'border-orange-300'
      };
    } else {
      return {
        bg: 'bg-red-100',
        text: 'text-red-800',
        progress: 'bg-red-500',
        border: 'border-red-300'
      };
    }
  };

  const colors = getColorClasses(score);
  const percentage = (score / 10) * 100;

  return (
    <div className={`${colors.bg} border ${colors.border} rounded-lg p-6`}>
      <div className="flex items-start gap-4">
        <div className={`${colors.text} p-3 rounded-lg bg-white`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h4 className={`font-semibold ${colors.text} mb-2`}>{name}</h4>
          <div className="flex items-center gap-3">
            <span className={`text-2xl font-bold ${colors.text}`}>
              {score.toFixed(1)}
            </span>
            <span className="text-sm text-gray-600">/10</span>
          </div>
          {/* Progress Bar */}
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className={`${colors.progress} h-2 rounded-full transition-all`}
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityMeasureCard;
