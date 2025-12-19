
import React from 'react';
import { Nurse, Department, ShiftType } from '../types';
import { DEPARTMENTS } from '../constants';

interface DashboardProps {
  nurses: Nurse[];
}

const Dashboard: React.FC<DashboardProps> = ({ nurses }) => {
  // 1. Data Aggregation for Bar Chart (Nurses by Department)
  const deptCounts = DEPARTMENTS.filter(d => d !== Department.ALL).map(dept => ({
    label: dept,
    count: nurses.filter(n => n.department === dept).length
  }));

  const maxCount = Math.max(...deptCounts.map(d => d.count), 5);

  // 2. Data Aggregation for Donut Chart (Today's Shifts - March 15, 2024 as mock today)
  const today = '2024-03-15';
  const shiftCounts = {
    [ShiftType.MORNING]: 0,
    [ShiftType.AFTERNOON]: 0,
    [ShiftType.NIGHT]: 0,
    [ShiftType.OFF]: 0,
  };

  nurses.forEach(n => {
    const shift = n.schedule[today];
    if (shift) {
      shiftCounts[shift.type]++;
    } else {
      shiftCounts[ShiftType.OFF]++;
    }
  });

  const totalShifts = nurses.length;
  
  // Calculate segments for simple SVG donut (if we were doing complex math, but let's keep it CSS/SVG clean)
  // Simplified: Using a grid-based progress visualization instead of complex SVG paths for robustness
  
  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2">
        <div>
          <h2 className="text-xl font-bold text-[#111418] dark:text-white">แดชบอร์ดภาพรวม</h2>
          <p className="text-sm text-[#617589] dark:text-[#93adc8]">สรุปสถิติทรัพยากรและการจัดการเวรพยาบาล</p>
        </div>
        <div className="bg-white dark:bg-[#1a2632] px-3 py-1.5 rounded-lg border border-[#dbe0e6] dark:border-[#2a3b4d] text-xs font-bold text-[#111418] dark:text-white shadow-sm flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-primary">calendar_today</span>
          ข้อมูลล่าสุด: 15 มีนาคม 2567
        </div>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">+3 เดือนนี้</span>
          </div>
          <p className="text-[#617589] dark:text-[#93adc8] text-xs font-medium uppercase tracking-wider">พยาบาลทั้งหมด</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white mt-1">{nurses.length} <span className="text-sm font-normal text-[#617589]">คน</span></h3>
        </div>
        
        <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg text-orange-600">
              <span className="material-symbols-outlined">assignment_ind</span>
            </div>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded-full">เน้นหนัก ICU</span>
          </div>
          <p className="text-[#617589] dark:text-[#93adc8] text-xs font-medium uppercase tracking-wider">ขึ้นเวรวันนี้</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white mt-1">
            {shiftCounts[ShiftType.MORNING] + shiftCounts[ShiftType.AFTERNOON] + shiftCounts[ShiftType.NIGHT]}
            <span className="text-sm font-normal text-[#617589]"> คน</span>
          </h3>
        </div>

        <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600">
              <span className="material-symbols-outlined">history</span>
            </div>
            <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full">รออนุมัติ</span>
          </div>
          <p className="text-[#617589] dark:text-[#93adc8] text-xs font-medium uppercase tracking-wider">คำขอแลกเวร</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white mt-1">5 <span className="text-sm font-normal text-[#617589]">รายการ</span></h3>
        </div>

        <div className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg text-green-600">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">มาตรฐาน</span>
          </div>
          <p className="text-[#617589] dark:text-[#93adc8] text-xs font-medium uppercase tracking-wider">ความครอบคลุม</p>
          <h3 className="text-2xl font-bold text-[#111418] dark:text-white mt-1">100%</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart: Nurses by Department */}
        <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-bold text-[#111418] dark:text-white">จำนวนพยาบาลแยกตามแผนก</h4>
            <button className="text-[#617589] hover:text-primary"><span className="material-symbols-outlined">more_horiz</span></button>
          </div>
          <div className="flex items-end gap-6 h-64 px-2">
            {deptCounts.map((item) => {
              const heightPercent = (item.count / maxCount) * 100;
              return (
                <div key={item.label} className="flex-1 flex flex-col items-center group relative">
                  {/* Tooltip */}
                  <div className="absolute -top-10 bg-gray-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    {item.count} คน
                  </div>
                  <div 
                    className="w-full bg-primary/20 dark:bg-primary/10 rounded-t-lg relative overflow-hidden flex items-end justify-center group-hover:bg-primary/30 transition-colors"
                    style={{ height: '100%' }}
                  >
                    <div 
                      className="w-full bg-primary rounded-t-lg transition-all duration-1000 ease-out"
                      style={{ height: `${heightPercent}%` }}
                    >
                      <div className="absolute top-2 w-full text-center text-[10px] font-bold text-primary dark:text-primary-light drop-shadow-sm">
                        {item.count}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-[#617589] dark:text-[#93adc8] mt-3 transform rotate-[-30deg] origin-top-left whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Donut Chart: Shift Allocation Today */}
        <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-[#111418] dark:text-white">สัดส่วนเวรวันนี้</h4>
            <div className="text-[10px] text-[#617589]">15 มี.ค. 2567</div>
          </div>
          
          <div className="flex flex-1 items-center justify-center gap-8 px-4">
            <div className="relative size-40 flex items-center justify-center">
              {/* Complex SVG for Ring Chart */}
              <svg className="size-full transform -rotate-90">
                <circle
                  cx="80" cy="80" r="70"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="16"
                  className="text-gray-100 dark:text-gray-800"
                />
                {/* Simplified: We'll use a CSS-based approach or just layered circles for clarity */}
                <circle
                  cx="80" cy="80" r="70"
                  fill="transparent"
                  stroke="#2b8cee"
                  strokeWidth="16"
                  strokeDasharray={`${(shiftCounts[ShiftType.MORNING] / totalShifts) * 440} 440`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-[#111418] dark:text-white">{totalShifts}</span>
                <span className="text-[10px] text-[#617589] dark:text-[#93adc8] uppercase">พยาบาล</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="size-3 bg-primary rounded-full"></div>
                <div>
                  <p className="text-[10px] text-[#617589] dark:text-[#93adc8]">เวรเช้า</p>
                  <p className="text-sm font-bold dark:text-white">{shiftCounts[ShiftType.MORNING]} คน</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-orange-500 rounded-full"></div>
                <div>
                  <p className="text-[10px] text-[#617589] dark:text-[#93adc8]">เวรบ่าย</p>
                  <p className="text-sm font-bold dark:text-white">{shiftCounts[ShiftType.AFTERNOON]} คน</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-[10px] text-[#617589] dark:text-[#93adc8]">เวรดึก</p>
                  <p className="text-sm font-bold dark:text-white">{shiftCounts[ShiftType.NIGHT]} คน</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div>
                  <p className="text-[10px] text-[#617589] dark:text-[#93adc8]">วันหยุด</p>
                  <p className="text-sm font-bold dark:text-white">{shiftCounts[ShiftType.OFF]} คน</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 dark:bg-primary/10 rounded-xl flex items-center gap-3">
             <span className="material-symbols-outlined text-primary text-[20px]">info</span>
             <p className="text-[10px] text-[#1e40af] dark:text-primary-light">
               สัปดาห์นี้มีการขอแลกเวรมากกว่าปกติ 15% กรุณาตรวจสอบแผนอัตรากำลังเสริม
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
