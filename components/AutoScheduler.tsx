
import React, { useState, useMemo } from 'react';
import { Nurse, Department, ShiftType, Shift } from '../types';
import { SHIFT_DETAILS } from '../constants';

interface AutoSchedulerProps {
  nurses: Nurse[];
  onUpdateNurses: (nurses: Nurse[]) => void;
}

const AutoScheduler: React.FC<AutoSchedulerProps> = ({ nurses, onUpdateNurses }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const months = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const years = [2024, 2025, 2026];

  const daysInMonth = useMemo(() => {
    return new Date(selectedYear, selectedMonth + 1, 0).getDate();
  }, [selectedMonth, selectedYear]);

  const datesArray = useMemo(() => {
    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(selectedYear, selectedMonth, i + 1);
      return {
        day: i + 1,
        weekday: date.getDay(),
        iso: date.toISOString().split('T')[0]
      };
    });
  }, [daysInMonth, selectedMonth, selectedYear]);

  const generateSchedule = () => {
    setIsGenerating(true);
    setHasGenerated(false);
    
    // Simulate smart processing
    setTimeout(() => {
      const updatedNurses = nurses.map(nurse => ({
        ...nurse,
        schedule: { ...nurse.schedule }
      }));

      // Basic distribution algorithm
      datesArray.forEach((dateObj) => {
        const dateIso = dateObj.iso;
        const weekday = dateObj.weekday;
        const dayOfMonth = dateObj.day;

        // Reset day's schedule for this month first to avoid stacking
        updatedNurses.forEach(n => { n.schedule[dateIso] = null; });

        // Filter nurses available for this day
        const availableNurses = updatedNurses.filter(n => 
          !(n.unavailableWeekdays || []).includes(weekday)
        );

        // Sort available nurses: prioritize those who "preferred" this specific date
        const sortedAvailable = [...availableNurses].sort((a, b) => {
          const aPref = (a.preferredDates || []).includes(dayOfMonth) ? 1 : 0;
          const bPref = (b.preferredDates || []).includes(dayOfMonth) ? 1 : 0;
          return bPref - aPref;
        });

        // Minimum requirement: 1 M, 1 A, 1 N per day (simple model)
        const shiftsToAssign = [ShiftType.MORNING, ShiftType.AFTERNOON, ShiftType.NIGHT];
        
        shiftsToAssign.forEach((type, idx) => {
          if (sortedAvailable[idx]) {
            sortedAvailable[idx].schedule[dateIso] = {
              type,
              startTime: SHIFT_DETAILS[type].time.split(' - ')[0],
              endTime: SHIFT_DETAILS[type].time.split(' - ')[1],
              department: sortedAvailable[idx].department,
              isConfirmed: true
            };
          }
        });
      });

      onUpdateNurses(updatedNurses);
      setIsGenerating(false);
      setHasGenerated(true);
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-[#1a2632] p-6 rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm no-print">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#111418] dark:text-white">จัดตารางเวรอัตโนมัติ</h2>
          <p className="text-sm text-[#617589] dark:text-[#93adc8]">ระบบจะคำนวณเวรที่เหมาะสมโดยอิงจากเงื่อนไขของพยาบาลแต่ละคน</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary"
          >
            {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
          </select>

          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary"
          >
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>

          {hasGenerated && (
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-primary-light text-primary hover:bg-primary/10 px-4 py-2 rounded-lg font-bold transition-all border border-primary/20"
            >
              <span className="material-symbols-outlined text-[20px]">print</span>
              พิมพ์ตารางเวร
            </button>
          )}

          <button 
            onClick={generateSchedule}
            disabled={isGenerating}
            className={`flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold transition-all shadow-lg shadow-primary/20 ${isGenerating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isGenerating ? (
              <>
                <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                กำลังประมวลผล...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">magic_button</span>
                เริ่มจัดเวรอัตโนมัติ
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2632] rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm overflow-hidden flex flex-col print:shadow-none print:border-none">
        <div className="p-4 border-b border-[#f0f2f4] dark:border-[#2a3b4d] hidden print:block">
           <h1 className="text-xl font-bold">ตารางเวรพยาบาลประจำเดือน {months[selectedMonth]} {selectedYear + 543}</h1>
           <p className="text-sm">โรงพยาบาลเทพสตรี</p>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[1200px] border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] dark:bg-[#233342] border-b border-[#dbe0e6] dark:border-[#2a3b4d]">
                <th className="p-4 text-left min-w-[200px] sticky left-0 bg-[#f8f9fa] dark:bg-[#233342] z-10 border-r border-[#dbe0e6] dark:border-[#2a3b4d] print:static print:bg-white print:border">
                  <span className="text-xs font-bold text-[#617589] dark:text-[#93adc8] print:text-black uppercase">พยาบาล / เงื่อนไข</span>
                </th>
                {datesArray.map((d) => (
                  <th key={d.day} className="p-2 text-center min-w-[60px] border-r border-[#dbe0e6] dark:border-[#2a3b4d] print:border">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#617589] print:text-black">{['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][d.weekday]}</span>
                      <span className="text-xs font-bold dark:text-white print:text-black">{d.day}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dbe0e6] dark:divide-[#2a3b4d]">
              {nurses.map(nurse => (
                <tr key={nurse.id} className="hover:bg-[#fcfcfc] dark:hover:bg-[#1e2b38] print:bg-white">
                  <td className="p-4 sticky left-0 bg-white dark:bg-[#1a2632] z-10 border-r border-[#dbe0e6] dark:border-[#2a3b4d] print:static print:bg-white print:border">
                    <div className="flex items-center gap-3">
                      <div className="relative print:hidden">
                        <img src={nurse.avatar} className="size-8 rounded-full object-cover" alt="" />
                        <div className="absolute -bottom-1 -right-1 size-3 bg-green-500 border-2 border-white dark:border-[#1a2632] rounded-full"></div>
                      </div>
                      <div>
                        <p className="text-xs font-bold dark:text-white print:text-black truncate max-w-[120px]">{nurse.name}</p>
                        <p className="text-[10px] text-primary print:text-black font-medium">{nurse.department}</p>
                      </div>
                    </div>
                  </td>
                  {datesArray.map(dateObj => {
                    const shift = nurse.schedule[dateObj.iso];
                    const isUnavailable = (nurse.unavailableWeekdays || []).includes(dateObj.weekday);
                    const isPreferred = (nurse.preferredDates || []).includes(dateObj.day);

                    return (
                      <td key={dateObj.day} className={`p-1 text-center border-r border-dashed border-[#dbe0e6] dark:border-[#2a3b4d] print:border print:border-solid relative ${isUnavailable ? 'bg-red-50/30 dark:bg-red-900/10 print:bg-gray-50' : ''}`}>
                        {shift ? (
                          <div className={`size-full py-1.5 rounded text-[10px] font-bold ${
                            shift.type === ShiftType.MORNING ? 'bg-blue-500 text-white print:text-black' : 
                            shift.type === ShiftType.AFTERNOON ? 'bg-orange-500 text-white print:text-black' : 
                            'bg-purple-600 text-white print:text-black'
                          }`}>
                            {shift.type === ShiftType.MORNING ? 'ช' : shift.type === ShiftType.AFTERNOON ? 'บ' : 'ด'}
                          </div>
                        ) : (
                          <div className="size-full flex items-center justify-center min-h-[32px]">
                            {isPreferred && <div className="size-1.5 bg-green-500 rounded-full print:border print:border-green-600" title="Preferred Date"></div>}
                            {isUnavailable && <span className="material-symbols-outlined text-[14px] text-red-400 print:text-gray-400">block</span>}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-[#233342] flex flex-wrap gap-4 text-[11px] font-medium text-[#617589] print:bg-white print:text-black">
          <div className="flex items-center gap-1.5"><div className="size-3 bg-blue-500 rounded"></div> เวรเช้า (ช)</div>
          <div className="flex items-center gap-1.5"><div className="size-3 bg-orange-500 rounded"></div> เวรบ่าย (บ)</div>
          <div className="flex items-center gap-1.5"><div className="size-3 bg-purple-600 rounded"></div> เวรดึก (ด)</div>
          <div className="flex items-center gap-1.5 print:hidden"><span className="material-symbols-outlined text-[14px] text-red-400">block</span> วันที่ไม่สะดวก</div>
          <div className="flex items-center gap-1.5 print:hidden"><div className="size-1.5 bg-green-500 rounded-full"></div> วันที่ต้องการ</div>
        </div>
      </div>
    </div>
  );
};

export default AutoScheduler;
