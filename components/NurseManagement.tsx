
import React, { useState } from 'react';
import { Nurse, Department, ShiftType } from '../types';
import { DEPARTMENTS } from '../constants';

interface NurseManagementProps {
  nurses: Nurse[];
  totalCount: number;
  onAddNurse: (nurse: Nurse) => void;
  onDeleteNurse: (id: string) => void;
}

const NurseManagement: React.FC<NurseManagementProps> = ({ nurses, totalCount, onAddNurse, onDeleteNurse }) => {
  const [showModal, setShowModal] = useState(false);
  const [newNurse, setNewNurse] = useState<Partial<Nurse>>({
    name: '',
    department: Department.OPD,
    phone: '',
    avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
    unavailableWeekdays: [],
    preferredDates: [],
    role: 'RN',
    schedule: {}
  });

  const weekdays = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleToggleWeekday = (day: number) => {
    const current = newNurse.unavailableWeekdays || [];
    if (current.includes(day)) {
      setNewNurse({ ...newNurse, unavailableWeekdays: current.filter(d => d !== day) });
    } else {
      setNewNurse({ ...newNurse, unavailableWeekdays: [...current, day] });
    }
  };

  const handleToggleDate = (date: number) => {
    const current = newNurse.preferredDates || [];
    if (current.includes(date)) {
      setNewNurse({ ...newNurse, preferredDates: current.filter(d => d !== date) });
    } else {
      setNewNurse({ ...newNurse, preferredDates: [...current, date] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNurse.name) {
      onAddNurse({
        ...newNurse,
        id: Math.random().toString(36).substr(2, 9),
      } as Nurse);
      setShowModal(false);
      setNewNurse({
        name: '',
        department: Department.OPD,
        phone: '',
        avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
        unavailableWeekdays: [],
        preferredDates: [],
        role: 'RN',
        schedule: {}
      });
    }
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#111418] dark:text-white">รายชื่อพยาบาลทั้งหมด</h2>
          <p className="text-sm text-[#617589] dark:text-[#93adc8]">
            แสดง {nurses.length} จาก {totalCount} รายชื่อ
          </p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">person_add</span>
          เพิ่มพยาบาลใหม่
        </button>
      </div>

      {nurses.length === 0 ? (
        <div className="bg-white dark:bg-[#1a2632] p-12 rounded-2xl border border-dashed border-[#dbe0e6] dark:border-[#2a3b4d] flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-[48px] text-[#617589] mb-4">search_off</span>
          <p className="text-[#111418] dark:text-white font-bold">ไม่พบรายชื่อพยาบาล</p>
          <p className="text-sm text-[#617589] dark:text-[#93adc8]">ลองเปลี่ยนคำค้นหาหรือเพิ่มรายชื่อพยาบาลใหม่</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {nurses.map((nurse) => (
            <div key={nurse.id} className="bg-white dark:bg-[#1a2632] p-5 rounded-xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm hover:shadow-md transition-shadow flex gap-4 items-start relative group">
              <img src={nurse.avatar} className="size-16 rounded-full border border-gray-100 dark:border-gray-700 object-cover bg-gray-50" alt={nurse.name} />
              <div className="flex-1 overflow-hidden">
                <h3 className="font-bold text-[#111418] dark:text-white truncate" title={nurse.name}>{nurse.name}</h3>
                <p className="text-xs text-primary font-medium mb-1">{nurse.department}</p>
                <div className="flex items-center gap-1.5 text-xs text-[#617589] dark:text-[#93adc8] mb-2">
                  <span className="material-symbols-outlined text-[14px]">call</span>
                  {nurse.phone || 'ไม่ระบุเบอร์โทร'}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {nurse.unavailableWeekdays && nurse.unavailableWeekdays.length > 0 && (
                     <div className="text-[10px] bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 px-1.5 py-0.5 rounded">
                       ไม่สะดวก: {nurse.unavailableWeekdays.map(d => weekdays[d]).join(', ')}
                     </div>
                  )}
                  {nurse.preferredDates && nurse.preferredDates.length > 0 && (
                     <div className="text-[10px] bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 px-1.5 py-0.5 rounded">
                       สะดวก: {nurse.preferredDates.join(', ')}
                     </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <button 
                  type="button"
                  className="text-[#617589] hover:text-primary p-1.5 rounded-lg hover:bg-primary/5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button 
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteNurse(nurse.id);
                  }}
                  className="text-[#617589] hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                  title="ลบข้อมูลพยาบาล"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#1a2632] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-[#f0f2f4] dark:border-[#2a3b4d] flex justify-between items-center">
              <h3 className="text-lg font-bold dark:text-white">เพิ่มพยาบาลใหม่</h3>
              <button onClick={() => setShowModal(false)} className="text-[#617589] hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold dark:text-white">ชื่อ-นามสกุล</label>
                  <input 
                    required
                    type="text" 
                    value={newNurse.name}
                    onChange={e => setNewNurse({...newNurse, name: e.target.value})}
                    placeholder="ระบุชื่อ-นามสกุล"
                    className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold dark:text-white">แผนก</label>
                  <select 
                    value={newNurse.department}
                    onChange={e => setNewNurse({...newNurse, department: e.target.value as Department})}
                    className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
                  >
                    {DEPARTMENTS.filter(d => d !== Department.ALL).map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold dark:text-white">เบอร์โทรศัพท์</label>
                  <input 
                    type="tel" 
                    value={newNurse.phone}
                    onChange={e => setNewNurse({...newNurse, phone: e.target.value})}
                    placeholder="08X-XXX-XXXX"
                    className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold dark:text-white">รูปภาพ (URL)</label>
                  <input 
                    type="url" 
                    value={newNurse.avatar}
                    onChange={e => setNewNurse({...newNurse, avatar: e.target.value})}
                    className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold dark:text-white">วันในสัปดาห์ที่ "ไม่สะดวก" เข้าเวร</label>
                <div className="flex flex-wrap gap-2">
                  {weekdays.map((day, idx) => (
                    <label key={day} className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all border ${
                      newNurse.unavailableWeekdays?.includes(idx) 
                      ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-900/30 dark:border-red-800' 
                      : 'bg-gray-50 border-gray-100 dark:bg-[#233342] dark:border-transparent text-gray-500 dark:text-gray-400'
                    }`}>
                      <input 
                        type="checkbox" 
                        checked={newNurse.unavailableWeekdays?.includes(idx)} 
                        onChange={() => handleToggleWeekday(idx)}
                        className="hidden"
                      />
                      <span className="text-xs font-medium">{day}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold dark:text-white">วันที่ในเดือนที่ "สะดวก" เข้าเวร (เลือกได้หลายวัน)</label>
                <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
                  {dates.map(date => (
                    <label key={date} className={`flex items-center justify-center aspect-square rounded-lg cursor-pointer transition-all border ${
                      newNurse.preferredDates?.includes(date) 
                      ? 'bg-green-50 border-green-200 text-green-600 dark:bg-green-900/30 dark:border-green-800' 
                      : 'bg-gray-50 border-gray-100 dark:bg-[#233342] dark:border-transparent text-gray-500 dark:text-gray-400'
                    }`}>
                      <input 
                        type="checkbox" 
                        checked={newNurse.preferredDates?.includes(date)} 
                        onChange={() => handleToggleDate(date)}
                        className="hidden"
                      />
                      <span className="text-xs font-bold">{date}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#f0f2f4] dark:border-[#2a3b4d]">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-[#2a3b4d] text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-[#233342] transition-colors"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary text-white px-4 py-2.5 rounded-lg font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
                >
                  บันทึกรายชื่อ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NurseManagement;
