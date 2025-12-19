
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Stats from './components/Stats';
import Toolbar from './components/Toolbar';
import ScheduleTable from './components/ScheduleTable';
import NurseManagement from './components/NurseManagement';
import Dashboard from './components/Dashboard';
import AutoScheduler from './components/AutoScheduler';
import AssistantChat from './components/AssistantChat';
import Settings from './components/Settings';
import { MOCK_NURSES } from './constants';
import { Department, Nurse } from './types';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  const [currentView, setCurrentView] = useState<'dashboard' | 'schedule' | 'nurses' | 'scheduler' | 'settings'>('dashboard');
  const [selectedDept, setSelectedDept] = useState<string>(Department.ALL);
  const [nurses, setNurses] = useState<Nurse[]>(MOCK_NURSES);
  const [adminPassword, setAdminPassword] = useState('admin123');

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const filteredNurses = useMemo(() => {
    return nurses.filter((nurse) => {
      const matchesSearch = nurse.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === Department.ALL || nurse.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, selectedDept, nurses]);

  // Mock dates for the table (Match constants.ts)
  const mockDates = useMemo(() => [
    '2024-03-11', '2024-03-12', '2024-03-13', '2024-03-14', '2024-03-15', '2024-03-16', '2024-03-17'
  ], []);

  const handleAddNurse = (newNurse: Nurse) => {
    setNurses(prev => [...prev, newNurse]);
  };

  const handleUpdateNurses = (updatedNurses: Nurse[]) => {
    setNurses(updatedNurses);
  };

  const handleDeleteNurse = (id: string) => {
    if (window.confirm('คุณต้องการลบข้อมูลพยาบาลท่านนี้ออกจากระบบใช่หรือไม่?')) {
      setNurses(prevNurses => prevNurses.filter(n => n.id !== id));
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden font-display">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark">
        <Header 
          onSearch={setSearchQuery} 
          toggleDarkMode={toggleDarkMode}
          isDarkMode={isDarkMode}
        />

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-[1400px] mx-auto flex flex-col gap-6 h-full">
            
            {currentView === 'dashboard' && <Dashboard nurses={nurses} />}

            {currentView === 'schedule' && (
              <>
                <Stats />
                
                <Toolbar 
                  view={view} 
                  setView={setView} 
                  selectedDept={selectedDept} 
                  setSelectedDept={setSelectedDept} 
                />

                <ScheduleTable nurses={filteredNurses} dates={mockDates} />

                <div className="flex items-center justify-between text-sm text-[#617589] dark:text-[#93adc8] px-2 pb-10">
                  <p>แสดง {filteredNurses.length} จาก {nurses.length} รายชื่อ</p>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1.5"><div className="size-3 bg-blue-100 dark:bg-blue-900/50 border border-primary rounded-sm"></div> เช้า</span>
                    <span className="flex items-center gap-1.5"><div className="size-3 bg-orange-100 dark:bg-orange-900/50 border border-orange-500 rounded-sm"></div> บ่าย</span>
                    <span className="flex items-center gap-1.5"><div className="size-3 bg-purple-100 dark:bg-purple-900/50 border border-purple-500 rounded-sm"></div> ดึก</span>
                    <span className="flex items-center gap-1.5"><div className="size-3 bg-transparent border border-dashed border-gray-400 rounded-sm"></div> หยุด</span>
                  </div>
                </div>
              </>
            )}

            {currentView === 'nurses' && (
              <NurseManagement 
                nurses={filteredNurses} 
                totalCount={nurses.length}
                onAddNurse={handleAddNurse} 
                onDeleteNurse={handleDeleteNurse} 
              />
            )}

            {currentView === 'scheduler' && (
              <AutoScheduler nurses={nurses} onUpdateNurses={handleUpdateNurses} />
            )}

            {currentView === 'settings' && (
              <Settings 
                adminPassword={adminPassword} 
                onUpdatePassword={setAdminPassword} 
              />
            )}
            
          </div>
        </div>
      </main>

      <AssistantChat context={filteredNurses} />
    </div>
  );
};

export default App;
