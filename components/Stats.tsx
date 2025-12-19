
import React from 'react';

const Stats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm flex items-start justify-between">
        <div>
          <p className="text-[#617589] dark:text-[#93adc8] text-sm font-medium mb-1">พยาบาลขึ้นเวรวันนี้</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white">42 <span className="text-sm font-normal text-[#617589]">/ 45 คน</span></h3>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
          <span className="material-symbols-outlined text-primary text-[24px]">medical_services</span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm flex items-start justify-between">
        <div>
          <p className="text-[#617589] dark:text-[#93adc8] text-sm font-medium mb-1">คำขอแลกเวร</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold text-[#111418] dark:text-white">5 รายการ</h3>
            <span className="text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400 text-xs px-2 py-0.5 rounded-full font-medium">+2 ใหม่</span>
          </div>
        </div>
        <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg">
          <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-[24px]">swap_calls</span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm flex items-start justify-between">
        <div>
          <p className="text-[#617589] dark:text-[#93adc8] text-sm font-medium mb-1">ความครอบคลุมเวร</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white">100%</h3>
        </div>
        <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
          <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[24px]">check_circle</span>
        </div>
      </div>
    </div>
  );
};

export default Stats;
