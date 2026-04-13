'use client';

import { useState } from 'react';

const RATES = { USD: 1350, GBP: 1710, EUR: 1460 };

const SOLAR_DATA = {
  title: "Solar City Apo",
  location: "Burum West District, Abuja",
  image: "/solarcityapo.jpg", // Fallback image
  video: "/AI_Video_Refinement_Request.mp4", // Your MP4 file
  plots: [
    { size: "170SQM", type: "3 Bed Terrace", price: 4500000 },
    { size: "250SQM", type: "4 Bed Semi Detached", price: 6700000 },
    { size: "350SQM", type: "4 Bed Full Detached", price: 9500000 },
    { size: "450SQM", type: "5 Bed Full Detached + BQ", price: 12000000 },
    { size: "600SQM", type: "6 Bed Mansionate + BQ", price: 15900000 },
    { size: "1000SQM", type: "Block of Flats", price: 27000000 },
  ]
};

export default function SolarCityApp() {
  const [buildCost, setBuildCost] = useState(50000000);
  const [currency, setCurrency] = useState<'USD' | 'GBP' | 'EUR'>('USD');
  const [selectedPlot, setSelectedPlot] = useState(SOLAR_DATA.plots[0]);

  // Calculations
  const landPrice = selectedPlot.price;
  const facilitatorFee = landPrice * 0.05;
  const totalInvestment = landPrice + facilitatorFee + buildCost;
  
  const estResaleValue = (buildCost * 1.5) + 85000000; 
  const projectedProfit = estResaleValue - totalInvestment;

  const deposit = landPrice * 0.5;
  const balance = landPrice - deposit;
  const monthly = balance / 6;

  const formatN = (num: number) => "₦" + num.toLocaleString();
  const formatConv = (num: number) => {
    const symbol = currency === 'GBP' ? '£' : currency === 'EUR' ? '€' : '$';
    return symbol + (num / RATES[currency]).toLocaleString(undefined, { maximumFractionDigits: 0 });
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20 font-sans">
      <div className="max-w-md mx-auto bg-white shadow-2xl overflow-hidden rounded-b-[40px]">
        
        {/* Header Video Section */}
        <div className="relative h-64 bg-slate-900 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-90"
          >
            <source src={SOLAR_DATA.video} type="video/mp4" />
            {/* Fallback image if video fails to load */}
            <img src={SOLAR_DATA.image} className="w-full h-full object-cover" alt="Solar City Fallback" />
          </video>
          
          <div className="absolute top-4 left-4 bg-green-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider z-10">
            Estate Preview
          </div>

          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="p-6 space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-tight">{SOLAR_DATA.title}</h1>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{SOLAR_DATA.location}</p>
            <p className="mt-3 text-red-600 text-xs font-black uppercase animate-pulse">
              6 Months Payment Plan: Initial Deposit 50%
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="flex justify-center bg-gray-100 p-1 rounded-xl gap-1">
            {(['USD', 'GBP', 'EUR'] as const).map((cur) => (
              <button key={cur} onClick={() => setCurrency(cur)}
                className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${currency === cur ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-400'}`}>
                {cur}
              </button>
            ))}
          </div>

          {/* Land Selection */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Investment Plan</p>
            <div className="grid grid-cols-1 gap-2">
              {SOLAR_DATA.plots.map((plot) => (
                <button key={plot.size} onClick={() => setSelectedPlot(plot)}
                  className={`p-4 rounded-2xl border-2 transition-all flex justify-between items-center ${selectedPlot.size === plot.size ? 'border-green-600 bg-green-50 shadow-sm' : 'border-gray-50'}`}>
                  <div className="text-left">
                    <p className="font-bold text-sm text-gray-800">{plot.size}</p>
                    <p className="text-[10px] text-gray-500 font-medium uppercase">{plot.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900 text-base">{formatN(plot.price)}</p>
                    <p className="text-[10px] text-blue-600 font-bold">{formatConv(plot.price)} {currency}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* BOQ Slider */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Build Cost (BOQ)</label>
            <div className="flex justify-between items-center mb-4">
               <span className="text-2xl font-black text-emerald-700">{formatN(buildCost)}</span>
               <span className="text-xs font-bold text-gray-400">≈ {formatConv(buildCost)}</span>
            </div>
            <input type="range" min="30000000" max="150000000" step="5000000" value={buildCost} onChange={(e) => setBuildCost(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
          </div>

          {/* Investment Summary */}
          <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6 text-center">Investment Potential</p>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-slate-400">
                <span>Total Invest:</span>
                <span className="font-bold text-white">{formatN(totalInvestment)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Est. Resale:</span>
                <span className="font-black text-emerald-400">{formatN(estResaleValue)}</span>
              </div>
            </div>
            <hr className="border-slate-800 mb-6" />
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1 uppercase font-bold tracking-tighter">Projected Profit</p>
              <p className="text-4xl font-black text-emerald-400">{formatN(projectedProfit)}</p>
              <p className="text-lg font-bold text-blue-400 mt-1 uppercase">≈ {formatConv(projectedProfit)} {currency}</p>
            </div>
          </div>

          {/* Payment Card */}
          <div className="bg-red-50 rounded-2xl p-5 border border-red-100">
             <p className="text-[10px] font-black text-red-700 uppercase mb-3">50% Deposit Plan</p>
             <div className="grid grid-cols-2 gap-4">
                <div><p className="text-[9px] text-gray-500 font-bold uppercase">Initial</p><p className="text-sm font-black text-gray-900">{formatConv(deposit)}</p></div>
                <div><p className="text-[9px] text-gray-500 font-bold uppercase">Monthly x6</p><p className="text-sm font-black text-gray-900">{formatConv(monthly)}</p></div>
             </div>
          </div>

          <button onClick={() => window.open(`https://wa.me/2348105105757?text=I'm interested in Solar City Apo - ${selectedPlot.type}`, '_blank')}
            className="w-full bg-[#25D366] text-white font-black py-5 rounded-2xl shadow-xl flex items-center justify-center gap-3 uppercase active:scale-95 transition-all shadow-green-100"
          >
            DM for more info
          </button>
        </div>
      </div>
    </main>
  );
}