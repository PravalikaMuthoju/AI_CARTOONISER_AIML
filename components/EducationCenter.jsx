
import React from 'react';
import { ArrowLeft, Sprout, Droplets, Bug, CheckCircle } from 'lucide-react';

const EducationCenter = ({ onBack, onWatchVideo, completedLessons }) => {
  const modules = [
    {
      id: "soil-health",
      title: "Soil Health Management",
      description: "Explain soil fertility, nutrient cycles, and sustainable farming practices.",
      link: "https://www.youtube.com/watch?v=W6HyGx-pqkI",
      icon: <Sprout className="w-8 h-8" />,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      id: "water-conservation",
      title: "Water Conservation & Drip Irrigation",
      description: "Explain efficient water usage and the benefits of drip irrigation systems.",
      link: "https://www.youtube.com/watch?v=melP6QGp3lk",
      icon: <Droplets className="w-8 h-8" />,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      id: "pest-control",
      title: "Organic Pest Control Techniques",
      description: "Describe eco-friendly pest control methods using natural pesticides and biological control.",
      link: "https://www.youtube.com/watch?v=yHQWs6uqnNE",
      icon: <Bug className="w-8 h-8" />,
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-stone-500 hover:text-green-700 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-stone-800">Education Center</h2>
        <p className="text-stone-500">Master sustainable farming through expert video lessons</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {modules.map((module) => {
          const isCompleted = completedLessons.includes(module.id);
          return (
            <div key={module.id} className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className={`p-8 ${module.bg} flex justify-center`}>
                <div className={`${module.color} p-4 bg-white rounded-2xl shadow-sm`}>
                  {module.icon}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-stone-800 leading-tight">{module.title}</h3>
                  {isCompleted && <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed flex-1">
                  {module.description}
                </p>
                <div className="pt-4">
                  <button 
                    onClick={() => onWatchVideo(module.id, module.link)}
                    className={`w-full py-4 rounded-2xl font-bold transition-all shadow-sm flex items-center justify-center gap-2 ${
                      isCompleted 
                      ? 'bg-stone-100 text-stone-500 hover:bg-stone-200' 
                      : 'bg-green-600 text-white hover:bg-green-700 hover:shadow-lg active:scale-95'
                    }`}
                  >
                    {isCompleted ? 'Watch Again' : '▶ Watch Video'}
                  </button>
                  {isCompleted && (
                    <p className="text-center text-xs text-green-600 font-bold mt-3">
                      ✓ Completed (+50 AgroCoins)
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EducationCenter;
