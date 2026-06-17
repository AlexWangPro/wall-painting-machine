import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calculator, TrendingUp, DollarSign, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function ROICalculator() {
  const { t } = useTranslation();
  
  // States
  const [chargePrice, setChargePrice] = useState<number>(50);
  const [monthlyArea, setMonthlyArea] = useState<number>(200);

  // Constants
  const inkCostPerSqm = 1.0; 
  const machineCostApprox = 8000;
  
  // Derivations
  const monthlyRevenue = chargePrice * monthlyArea;
  const monthlyInkCost = inkCostPerSqm * monthlyArea;
  const grossProfit = monthlyRevenue - monthlyInkCost;
  const roiTimeDays = monthlyArea > 0 ? Math.ceil((machineCostApprox / grossProfit) * 30) : 0;
  const isProfitable = grossProfit > 0;

  return (
    <section id="roi" className="py-24 bg-[#0F1115] border-t border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Calculator className="w-8 h-8 text-blue-500" />
            {t('roi.title', 'ROI & Profit Calculator')}
          </h2>
          <p className="text-xl text-gray-400">
            {t('roi.subtitle', 'Calculate how fast you can recover your investment.')}
          </p>
        </div>

        <div className="bg-blue-900/10 rounded-xl p-6 md:p-10 border border-blue-500/20 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2 flex justify-between">
                  {t('roi.charge_price', 'Your charge per sqm ($)')}
                </label>
                <div className="flex flex-col gap-2">
                  <input
                    type="range"
                    min="10"
                    max="150"
                    step="5"
                    value={chargePrice}
                    onChange={(e) => setChargePrice(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-[10px] font-mono mt-1 text-gray-500">
                    <span>$10</span><span className="text-blue-400 font-bold text-sm bg-white/5 px-2 py-1 rounded border border-white/10">${chargePrice}</span><span>$150</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-widest mb-2 flex justify-between">
                  {t('roi.monthly_area', 'Estimated monthly print area (sqm)')}
                </label>
                <div className="flex flex-col gap-2">
                  <input
                    type="range"
                    min="50"
                    max="1000"
                    step="50"
                    value={monthlyArea}
                    onChange={(e) => setMonthlyArea(Number(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-[10px] font-mono mt-1 text-gray-500">
                    <span>50m²</span><span className="text-blue-400 font-bold text-sm bg-white/5 px-2 py-1 rounded border border-white/10">{monthlyArea}m²</span><span>1000m²</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Outputs */}
            <div className="bg-[#0F1115] rounded-xl p-6 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              
              <div className="space-y-6 relative z-10 h-full flex flex-col justify-center">
                <div className="flex justify-between items-end pb-4 border-b border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-1">
                      <TrendingUp className="w-3 h-3 text-emerald-400" />
                      {t('roi.monthly_profit', 'Estimated Monthly Profit')}
                    </span>
                  </div>
                  <span className="text-3xl font-mono font-bold text-emerald-400">
                    ${grossProfit > 0 ? grossProfit.toLocaleString() : 0}
                  </span>
                </div>

                <div className="flex justify-between items-end pb-4 border-b border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-1">
                      <DollarSign className="w-3 h-3 text-rose-400" />
                      {t('roi.ink_cost', 'Monthly Ink Cost')}
                    </span>
                  </div>
                  <span className="text-xl font-mono text-gray-300">
                    ${monthlyInkCost.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-end pt-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-1">
                      <Clock className="w-3 h-3 text-blue-400" />
                      {t('roi.roi_time', 'Estimated ROI Time (Days)')}
                    </span>
                  </div>
                  <span className="text-3xl font-mono font-bold text-white">
                    {isProfitable ? (roiTimeDays > 0 ? `${roiTimeDays}` : '< 1') : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
            
          </div>
          
          <div className="mt-10 text-center">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded text-sm uppercase tracking-widest font-bold transition-all shadow-lg shadow-blue-600/20">
              {t('roi.cta_inquiry', 'Get Machine Configuration & Bottom Price')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
