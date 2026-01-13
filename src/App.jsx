import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import HospitalDetailsPage from './pages/HospitalDetailsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [searchParams, setSearchParams] = useState(null);

  const handleSearch = (params) => {
    setSearchParams(params);
    setCurrentPage('results');
  };

  const handleHospitalClick = (hospital) => {
    setSelectedHospital(hospital);
    setCurrentPage('hospital-details');
  };

  const handleBack = () => {
    setCurrentPage('results');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage onSearch={handleSearch} />
        )}
        
        {currentPage === 'results' && (
          <ResultsPage
            searchParams={searchParams}
            onSearch={handleSearch}
            onHospitalClick={handleHospitalClick}
          />
        )}
        
        {currentPage === 'hospital-details' && selectedHospital && (
          <HospitalDetailsPage
            hospital={selectedHospital}
            searchParams={searchParams}
            onBack={handleBack}
          />
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
