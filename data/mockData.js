// Mock data for HPTC application

export const hospitals = [
  {
    hospital_id: 1,
    hospital_name: "St. Mary's Medical Center",
    hospital_address: "1234 Healthcare Blvd",
    hospital_city: "Los Angeles",
    hospital_state: "CA",
    hospital_zip: "90001",
    hospital_phone: "(555) 123-4567",
    hospital_website: "https://stmarysmedical.example.com",
    hospital_beds: 350,
    hospital_trauma_level: "Level I",
    hospital_overall_rating: 4.5,
    total_innet_median: 12500,
    total_dc_median: 8900,
    quality_measures: {
      mortality_rate: 8.5,
      safety_score: 9.2,
      readmission_rate: 7.8,
      patient_experience: 8.9,
      timely_care: 8.4,
      effectiveness_care: 9.0,
    }
  },
  {
    hospital_id: 2,
    hospital_name: "Cedar-Sinai Regional Hospital",
    hospital_address: "5678 Medical Park Dr",
    hospital_city: "Los Angeles",
    hospital_state: "CA",
    hospital_zip: "90024",
    hospital_phone: "(555) 234-5678",
    hospital_website: "https://cedarsinai.example.com",
    hospital_beds: 450,
    hospital_trauma_level: "Level I",
    hospital_overall_rating: 4.8,
    total_innet_median: 14200,
    total_dc_median: 10200,
    quality_measures: {
      mortality_rate: 9.1,
      safety_score: 9.5,
      readmission_rate: 8.6,
      patient_experience: 9.3,
      timely_care: 9.0,
      effectiveness_care: 9.4,
    }
  },
  {
    hospital_id: 3,
    hospital_name: "Pacific Coast Medical Center",
    hospital_address: "9101 Ocean View Ave",
    hospital_city: "Los Angeles",
    hospital_state: "CA",
    hospital_zip: "90045",
    hospital_phone: "(555) 345-6789",
    hospital_website: "https://pacificcoastmed.example.com",
    hospital_beds: 280,
    hospital_trauma_level: "Level II",
    hospital_overall_rating: 4.2,
    total_innet_median: 11800,
    total_dc_median: 8500,
    quality_measures: {
      mortality_rate: 7.9,
      safety_score: 8.5,
      readmission_rate: 7.3,
      patient_experience: 8.2,
      timely_care: 7.8,
      effectiveness_care: 8.4,
    }
  },
  {
    hospital_id: 4,
    hospital_name: "University Medical Hospital",
    hospital_address: "2222 Campus Drive",
    hospital_city: "Los Angeles",
    hospital_state: "CA",
    hospital_zip: "90089",
    hospital_phone: "(555) 456-7890",
    hospital_website: "https://universitymed.example.com",
    hospital_beds: 520,
    hospital_trauma_level: "Level I",
    hospital_overall_rating: 4.7,
    total_innet_median: 13600,
    total_dc_median: 9800,
    quality_measures: {
      mortality_rate: 8.9,
      safety_score: 9.1,
      readmission_rate: 8.2,
      patient_experience: 8.8,
      timely_care: 8.7,
      effectiveness_care: 9.2,
    }
  },
];

export const pricingData = [
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 12800
        }
      }
    },
    group: ["Blue Cross Blue Shield", "PPO Premium", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 11500
        }
      }
    },
    group: ["Blue Cross Blue Shield", "PPO Standard", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 10200
        }
      }
    },
    group: ["Blue Cross Blue Shield", "HMO Basic", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 13500
        }
      }
    },
    group: ["Aetna", "Gold Plus", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 12100
        }
      }
    },
    group: ["Aetna", "Silver Select", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 14200
        }
      }
    },
    group: ["UnitedHealthcare", "Choice Plus", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 13000
        }
      }
    },
    group: ["UnitedHealthcare", "Options PPO", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 11800
        }
      }
    },
    group: ["UnitedHealthcare", "Core", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 11200
        }
      }
    },
    group: ["Cigna", "Open Access Plus", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 10500
        }
      }
    },
    group: ["Cigna", "Network", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 12600
        }
      }
    },
    group: ["Kaiser Permanente", "Platinum", "FACILITY", "OUTPATIENT"]
  },
  {
    current: {
      metrics: {
        payer_negotiated: {
          avg: 11400
        }
      }
    },
    group: ["Kaiser Permanente", "Gold", "FACILITY", "OUTPATIENT"]
  },
];

export const procedureSuggestions = [
  "MRI Scan",
  "CT Scan",
  "X-Ray",
  "Ultrasound",
  "Blood Test",
  "Colonoscopy",
  "Mammogram",
  "Echocardiogram",
  "Hip Replacement",
  "Knee Replacement",
  "Appendectomy",
  "Cesarean Section",
  "Cataract Surgery",
  "Cardiac Catheterization",
  "Physical Therapy Session",
];

export const locationSuggestions = [
  "Los Angeles, CA",
  "San Francisco, CA",
  "San Diego, CA",
  "Sacramento, CA",
  "Oakland, CA",
  "Fresno, CA",
  "Long Beach, CA",
  "Riverside, CA",
];
