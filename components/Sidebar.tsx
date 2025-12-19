
import React from 'react';

interface SidebarProps {
  currentView: 'dashboard' | 'schedule' | 'nurses' | 'scheduler' | 'settings';
  onViewChange: (view: 'dashboard' | 'schedule' | 'nurses' | 'scheduler' | 'settings') => void;
}

interface MenuItem {
  id: 'dashboard' | 'schedule' | 'nurses' | 'scheduler' | 'settings';
  icon: string;
  label: string;
  active: boolean;
  badge?: string | number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuItems: MenuItem[] = [
    { id: 'dashboard', icon: 'dashboard', label: 'แดชบอร์ด', active: currentView === 'dashboard' },
    { id: 'schedule', icon: 'calendar_month', label: 'ตารางเวร', active: currentView === 'schedule' },
    { id: 'nurses', icon: 'groups', label: 'รายชื่อพยาบาล', active: currentView === 'nurses' },
    { id: 'scheduler', icon: 'event_note', label: 'จัดตารางเวร', active: currentView === 'scheduler' },
    { id: 'settings', icon: 'settings', label: 'ตั้งค่า', active: currentView === 'settings' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#1a2632] border-r border-[#f0f2f4] dark:border-[#2a3b4d] flex-shrink-0 flex flex-col hidden md:flex no-print">
      <div className="p-5 flex items-center gap-3 border-b border-[#f0f2f4] dark:border-[#2a3b4d]">
        <div className="bg-primary size-10 rounded-full flex items-center justify-center text-white shadow-sm">
           <span className="material-symbols-outlined">local_hospital</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <h1 className="text-[#111418] dark:text-white text-base font-bold truncate">โรงพยาบาลเทพสตรี</h1>
          <p className="text-[#617589] dark:text-[#93adc8] text-xs font-normal">ระบบจัดการเวร</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group text-left w-full ${
              item.active 
              ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light' 
              : 'text-[#617589] hover:bg-primary-light hover:text-primary dark:text-[#93adc8] dark:hover:bg-[#233342]'
            }`}
          >
            <span className={`material-symbols-outlined text-[24px] ${item.active ? 'fill-1' : ''}`}>
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.label}</span>
            {item.badge && (
              <span className="ml-auto bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-[#f0f2f4] dark:border-[#2a3b4d]">
        <div className="flex items-center gap-3">
          <img 
            src="https://picsum.photos/seed/headnurse/64/64" 
            className="size-9 rounded-full object-cover" 
            alt="Head Nurse" 
          />
          <div className="flex flex-col">
            <p className="text-sm font-medium text-[#111418] dark:text-white">สมศรี มีทรัพย์</p>
            <p className="text-xs text-[#617589] dark:text-[#93adc8]">หัวหน้าพยาบาล</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
