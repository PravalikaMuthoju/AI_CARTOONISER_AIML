
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import EducationCenter from './components/EducationCenter';
import Schemes from './components/Schemes';
import { Toaster, toast } from 'sonner';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [agroCoins, setAgroCoins] = useState(1250);
  const [sustainabilityScore, setSustainabilityScore] = useState(78);
  const [streak, setStreak] = useState(5);
  const [completedLessons, setCompletedLessons] = useState([]);

  const handleWatchVideo = (lessonId, url) => {
    window.open(url, "_blank", "noopener,noreferrer");
    
    if (!completedLessons.includes(lessonId)) {
      setAgroCoins(prev => prev + 50);
      setSustainabilityScore(prev => Math.min(100, prev + 2));
      setCompletedLessons(prev => [...prev, lessonId]);
      toast.success("Lesson Completed!", {
        description: "You earned 50 AgroCoins and +2 Sustainability Score!"
      });
    } else {
      toast.info("Video opened in new tab.");
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'education':
        return (
          <EducationCenter 
            onBack={() => setCurrentPage('dashboard')} 
            onWatchVideo={handleWatchVideo}
            completedLessons={completedLessons}
          />
        );
      case 'schemes':
        return <Schemes onBack={() => setCurrentPage('dashboard')} />;
      case 'dashboard':
      default:
        return (
          <Dashboard 
            agroCoins={agroCoins}
            sustainabilityScore={sustainabilityScore}
            streak={streak}
            navigateTo={setCurrentPage}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Toaster position="top-center" richColors />
      <header className="bg-green-700 text-white p-4 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold flex items-center gap-2">
            🌱 AgroLearn
          </h1>
          <nav className="flex gap-4 text-sm font-medium">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className={`hover:text-green-200 transition-colors ${currentPage === 'dashboard' ? 'underline underline-offset-4' : ''}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setCurrentPage('education')}
              className={`hover:text-green-200 transition-colors ${currentPage === 'education' ? 'underline underline-offset-4' : ''}`}
            >
              Education
            </button>
            <button 
              onClick={() => setCurrentPage('schemes')}
              className={`hover:text-green-200 transition-colors ${currentPage === 'schemes' ? 'underline underline-offset-4' : ''}`}
            >
              Schemes
            </button>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto py-8 px-4">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
