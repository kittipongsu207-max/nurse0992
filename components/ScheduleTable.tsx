
import React from 'react';
import { Nurse, ShiftType, Shift } from '../types';
import { SHIFT_DETAILS } from '../constants';

interface ScheduleTableProps {
  nurses: Nurse[];
  dates: string[];
}

const ScheduleTable: React.FC<ScheduleTableProps> = ({ nurses, dates }) => {
  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('th-TH', { weekday: 'long' }).format(date);
  };

  const getDayNum = (dateStr: string) => dateStr.split('-')[2];

  const renderShiftCell = (shift: Shift | null) => {
    if (!shift) {
      return (
        <div className="flex items-center justify-center h-full">
          <span className="text-xs text-[#9aaeba] dark:text-[#4a5b6d] font-medium">หยุด</span>
        </div>
      );
    }

    const details = SHIFT_DETAILS[shift.type];
    
    return (
      <div className={`w-full p-2 rounded-md border-l-4 shadow-sm h-full ${details.color} ${shift.isPendingSwap ? 'border-dashed opacity-70' : 'shadow-sm'}`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-[#111418] dark:text-white">{details.label}</p>
            <p className="text-[10px] text-[#617589] dark:text-[#93adc8]">{shift.isPendingSwap ? 'รออนุมัติแลกเวร' : details.time}</p>
          </div>
          {shift.isConfirmed && (
            <span className="material-symbols-outlined text-[14px] text-green-600" title="Confirmed">check_circle</span>
          )}
          {shift.isPendingSwap && (
            <span className="material-symbols-outlined text-[14px] text-orange-600" title="Swap Requested">swap_horiz</span>
          )}
        </div>
        <p className={`text-[10px] font-medium mt-1 ${details.textColor}`}>{shift.department}</p>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm overflow-hidden flex flex-col flex-1 min-h-[500px]">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full min-w-[1000px] border-collapse">
          <thead>
            <tr className="bg-[#f8f9fa] dark:bg-[#233342] border-b border-[#dbe0e6] dark:border-[#2a3b4d]">
              <th className="p-4 text-left min-w-[200px] sticky left-0 bg-[#f8f9fa] dark:bg-[#233342] z-10 border-r border-[#dbe0e6] dark:border-[#2a3b4d]">
                <span className="text-xs font-bold text-[#617589] dark:text-[#93adc8] uppercase tracking-wider">พยาบาล</span>
              </th>
              {dates.map((date, idx) => {
                const isToday = date === '2024-03-15'; // Hardcoded mock today
                return (
                  <th 
                    key={date} 
                    className={`p-4 text-center min-w-[120px] ${isToday ? 'bg-primary/5 dark:bg-primary/10 border-x border-[#dbe0e6] dark:border-[#2a3b4d]' : ''}`}
                  >
                    <div className="flex flex-col">
                      <span className={`text-xs font-normal ${isToday ? 'text-primary font-bold' : 'text-[#617589] dark:text-[#93adc8]'}`}>
                        {getDayName(date)}
                        {isToday ? ' (วันนี้)' : ''}
                      </span>
                      <span className={`text-sm font-bold ${isToday ? 'text-primary' : 'text-[#111418] dark:text-white'}`}>
                        {getDayNum(date)}
                      </span>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dbe0e6] dark:divide-[#2a3b4d]">
            {nurses.map((nurse) => (
              <tr key={nurse.id} className="group hover:bg-[#fcfcfc] dark:hover:bg-[#1e2b38]">
                <td className="p-4 sticky left-0 bg-white dark:bg-[#1a2632] z-10 border-r border-[#dbe0e6] dark:border-[#2a3b4d] group-hover:bg-[#fcfcfc] dark:group-hover:bg-[#1e2b38]">
                  <div className="flex items-center gap-3">
                    <img 
                      src={nurse.avatar} 
                      alt={nurse.name} 
                      className="size-10 rounded-full border border-[#dbe0e6] object-cover" 
                    />
                    <div>
                      <p className="text-sm font-bold text-[#111418] dark:text-white">{nurse.name}</p>
                      <p className="text-xs text-[#617589] dark:text-[#93adc8]">{nurse.role}</p>
                    </div>
                  </div>
                </td>
                {dates.map((date) => (
                  <td key={date} className={`p-2 align-top h-32 border-r border-dashed border-[#dbe0e6] dark:border-[#2a3b4d] ${date === '2024-03-15' ? 'bg-primary/5 dark:bg-primary/10 border-solid' : ''}`}>
                    {renderShiftCell(nurse.schedule[date])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScheduleTable;
