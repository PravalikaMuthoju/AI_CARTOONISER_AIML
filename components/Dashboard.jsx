
import React from 'react';
import { Leaf, Coins, Zap, BookOpen, FileText } from 'lucide-react';

const Dashboard = ({ agroCoins, sustainabilityScore, streak, navigateTo }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sustainability Score */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-xl text-green-700">
            <Leaf className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-stone-500 font-medium">Sustainability Score</p>
            <p className="text-3xl font-bold text-stone-800">{sustainabilityScore}%</p>
          </div>
        </div>

        {/* AgroCoins */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center gap-4">
          <div className="p-3 bg-yellow-100 rounded-xl text-yellow-700">
            <Coins className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-stone-500 font-medium">AgroCoins</p>
            <p className="text-3xl font-bold text-stone-800">{agroCoins}</p>
          </div>
        </div>

        {/* Daily Streak */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200 flex items-center gap-4">
          <div className="p-3 bg-orange-100 rounded-xl text-orange-700">
            <Zap className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-stone-500 font-medium">Daily Streak</p>
            <p className="text-3xl font-bold text-stone-800">{streak} Days</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
        <h2 className="text-2xl font-bold text-green-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            onClick={() => navigateTo('education')}
            className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-green-200 hover:border-green-400 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-600 text-white rounded-xl group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-bold text-stone-800">Education Center</p>
                <p className="text-sm text-stone-500">Learn sustainable techniques</p>
              </div>
            </div>
            <span className="text-green-600 font-bold">→</span>
          </button>

          <button 
            onClick={() => navigateTo('schemes')}
            className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-green-200 hover:border-green-400 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-600 text-white rounded-xl group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-bold text-stone-800">Govt. Schemes</p>
                <p className="text-sm text-stone-500">Explore financial support</p>
              </div>
            </div>
            <span className="text-green-600 font-bold">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
