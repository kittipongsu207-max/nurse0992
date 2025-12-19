
import React from 'react';
import { Department } from '../types';
// Fixed: DEPARTMENTS is exported from constants.ts, not types.ts
import { DEPARTMENTS } from '../constants';

interface ToolbarProps {
  view: 'day' | 'week' | 'month';
  setView: (v: 'day' | 'week' | 'month') => void;
  selectedDept: string;
  setSelectedDept: (d: string) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ view, setView, selectedDept, setSelectedDept }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-[#1a2632] p-4 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-lg bg-[#f0f2f4] dark:bg-[#233342] p-1">
          {(['day', 'week', 'month'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                view === v 
                ? 'bg-white dark:bg-[#1a2632] text-[#111418] dark:text-white shadow-sm' 
                : 'text-[#617589] dark:text-[#93adc8] hover:text-[#111418] dark:hover:text-white'
              }`}
            >
              {v === 'day' ? 'วัน' : v === 'week' ? 'สัปดาห์' : 'เดือน'}
            </button>
          ))}
        </div>
        <div className="h-8 w-px bg-[#dbe0e6] dark:bg-[#2a3b4d] mx-2 hidden sm:block"></div>
        <div className="flex items-center gap-1">
          <button className="size-8 flex items-center justify-center rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#233342] text-[#617589] dark:text-white">
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <span className="text-sm font-bold text-[#111418] dark:text-white whitespace-nowrap px-2">15 มีนาคม 2567</span>
          <button className="size-8 flex items-center justify-center rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#233342] text-[#617589] dark:text-white">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="relative w-full sm:w-auto">
          <select 
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="appearance-none bg-[#f0f2f4] dark:bg-[#233342] dark:text-white pl-3 pr-8 py-2 rounded-lg text-sm border-none focus:ring-2 focus:ring-primary/50 w-full cursor-pointer"
          >
            {/* Fixed: Use DEPARTMENTS constant from constants.ts for correct ordering */}
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[#617589] pointer-events-none text-[20px]">expand_more</span>
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors flex-shrink-0">
          <span className="material-symbols-outlined text-[20px]">download</span>
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
