
import React from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  toggleDarkMode: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ onSearch, toggleDarkMode, isDarkMode }) => {
  return (
    <header className="bg-white dark:bg-[#1a2632] border-b border-[#f0f2f4] dark:border-[#2a3b4d] h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4 lg:hidden">
        <button className="text-[#617589] dark:text-white">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <span className="text-lg font-bold text-[#111418] dark:text-white">Thepsatri</span>
      </div>

      <div className="hidden lg:flex flex-col">
        <h2 className="text-lg font-bold text-[#111418] dark:text-white leading-tight">ระบบจัดการเวรพยาบาล</h2>
        <p className="text-xs text-[#617589] dark:text-[#93adc8]">จัดการเวรประจำวัน วันศุกร์ที่ 15 มีนาคม 2567</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex relative mr-4">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#617589]">search</span>
          <input
            onChange={(e) => onSearch(e.target.value)}
            className="bg-[#f0f2f4] dark:bg-[#233342] dark:text-white pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 border-none"
            placeholder="ค้นหาชื่อพยาบาล..."
            type="text"
          />
        </div>

        <button 
          onClick={toggleDarkMode}
          className="size-10 flex items-center justify-center rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#233342] text-[#617589] dark:text-white transition-colors"
        >
          <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>

        <button className="relative size-10 flex items-center justify-center rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#233342] text-[#617589] dark:text-white transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a2632]"></span>
        </button>

        <button className="size-10 flex items-center justify-center rounded-lg hover:bg-[#f0f2f4] dark:hover:bg-[#233342] text-[#617589] dark:text-white transition-colors">
          <span className="material-symbols-outlined">help</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
