
import React, { useState } from 'react';

interface SettingsProps {
  adminPassword: string;
  onUpdatePassword: (pass: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ adminPassword, onUpdatePassword }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === adminPassword) {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Username หรือ Password ไม่ถูกต้อง');
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      setSuccess('');
      return;
    }
    if (newPassword === confirmPassword) {
      onUpdatePassword(newPassword);
      setSuccess('เปลี่ยนรหัสผ่านสำเร็จแล้ว');
      setError('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setError('รหัสผ่านใหม่และการยืนยันไม่ตรงกัน');
      setSuccess('');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
        <div className="bg-white dark:bg-[#1a2632] p-8 rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-primary/10 size-16 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
              <span className="material-symbols-outlined text-[32px]">admin_panel_settings</span>
            </div>
            <h2 className="text-xl font-bold dark:text-white">เข้าสู่ระบบผู้ดูแลระบบ</h2>
            <p className="text-sm text-[#617589] dark:text-[#93adc8]">กรุณาเข้าสู่ระบบเพื่อตั้งค่าระบบ</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#617589] dark:text-[#93adc8] uppercase">User</label>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
                placeholder="ระบุชื่อผู้ใช้"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#617589] dark:text-[#93adc8] uppercase">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
                placeholder="ระบุรหัสผ่าน"
                required
              />
            </div>
            {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[20px]">login</span>
              เข้าสู่ระบบ
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-[#1a2632] p-6 rounded-2xl border border-[#dbe0e6] dark:border-[#2a3b4d] shadow-sm">
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-primary/10 p-3 rounded-xl text-primary">
            <span className="material-symbols-outlined text-[28px]">lock_reset</span>
          </div>
          <div>
            <h2 className="text-xl font-bold dark:text-white">เปลี่ยนรหัสผ่านผู้ดูแลระบบ</h2>
            <p className="text-sm text-[#617589] dark:text-[#93adc8]">ตั้งค่ารหัสผ่านใหม่เพื่อความปลอดภัยของระบบ</p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="max-w-md space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold dark:text-white">รหัสผ่านใหม่</label>
            <input 
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
              placeholder="กำหนดรหัสผ่านใหม่"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold dark:text-white">ยืนยันรหัสผ่านใหม่</label>
            <input 
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-[#f0f2f4] dark:bg-[#233342] dark:text-white border-none rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary"
              placeholder="ระบุรหัสผ่านใหม่อีกครั้ง"
              required
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/10 p-3 rounded-lg">
              <span className="material-symbols-outlined text-[20px]">error</span>
              {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 text-green-600 text-sm bg-green-50 dark:bg-green-900/10 p-3 rounded-lg">
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              {success}
            </div>
          )}

          <div className="flex gap-4">
            <button 
              type="submit"
              className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-lg shadow-lg shadow-primary/20 transition-all"
            >
              บันทึกการเปลี่ยนแปลง
            </button>
            <button 
              type="button"
              onClick={() => setIsLoggedIn(false)}
              className="px-6 py-2.5 rounded-lg border border-gray-200 dark:border-[#2a3b4d] text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-[#233342]"
            >
              ออกจากระบบ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
