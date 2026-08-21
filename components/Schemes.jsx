import React from 'react';
import { ArrowLeft, Landmark, Users } from 'lucide-react';

const Schemes = ({ onBack }) => {
  const schemes = [
    {
      id: "pm-kisan",
      title: "PM-KISAN",
      description: "Financial support of ₹6,000 per year to small and marginal farmers.",
      eligibility: "All small and marginal farmers having cultivable land holding in their names."
    },
    {
      id: "soil-health-card",
      title: "Soil Health Card",
      description: "Provides farmers with soil health cards carrying crop-wise recommendations of nutrients.",
      eligibility: "All farmers in the country."
    },
    {
      id: "pmfby",
      title: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
      description: "Crop insurance scheme to provide financial support to farmers suffering from crop loss.",
      eligibility: "Farmers growing notified crops in notified areas."
    },
    {
      id: "kcc",
      title: "Kisan Credit Card (KCC)",
      description: "Provides farmers with timely access to credit for their cultivation and other needs.",
      eligibility: "All farmers, including tenant farmers and sharecroppers."
    },
    {
      id: "pkvy",
      title: "PKVY (Paramparagat Krishi Vikas Yojana)",
      description: "Promotes organic farming through a cluster approach and PGS certification.",
      eligibility: "Groups of farmers interested in organic farming."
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
        <h2 className="text-3xl font-bold text-stone-800">Government Schemes</h2>
        <p className="text-stone-500">Explore financial support and resources provided by the government</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {schemes.map((scheme) => (
          <div key={scheme.id} className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200 hover:shadow-lg transition-all flex flex-col md:flex-row gap-6 items-start">
            <div className="p-4 bg-green-100 rounded-2xl text-green-700">
              <Landmark className="w-8 h-8" />
            </div>
            <div className="space-y-4 flex-1">
              <h3 className="text-2xl font-bold text-stone-800">{scheme.title}</h3>
              <p className="text-stone-600 leading-relaxed">
                {scheme.description}
              </p>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                <div className="flex items-center gap-2 text-stone-800 font-bold mb-1 text-sm">
                  <Users className="w-4 h-4 text-green-600" />
                  Eligibility
                </div>
                <p className="text-stone-500 text-sm">
                  {scheme.eligibility}
                </p>
              </div>
            </div>
            <button className="bg-green-50 text-green-700 px-6 py-3 rounded-xl font-bold hover:bg-green-100 transition-colors self-end md:self-start">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schemes;
