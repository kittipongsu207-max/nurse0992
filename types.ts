
export enum ShiftType {
  MORNING = 'เช้า',
  AFTERNOON = 'บ่าย',
  NIGHT = 'ดึก',
  OFF = 'หยุด'
}

export enum Department {
  ALL = 'แผนกทั้งหมด',
  ICU = 'ICU',
  ER = 'ฉุกเฉิน (ER)',
  IPD = 'ผู้ป่วยใน (IPD)',
  OPD = 'ผู้ป่วยนอก (OPD)'
}

export interface Shift {
  type: ShiftType;
  startTime: string;
  endTime: string;
  department: string;
  isConfirmed?: boolean;
  isPendingSwap?: boolean;
}

export interface Nurse {
  id: string;
  name: string;
  role: string;
  department: Department;
  avatar: string;
  phone?: string;
  unavailableWeekdays?: number[]; // 0 for Sunday, 1 for Monday, etc.
  preferredDates?: number[]; // 1-31
  schedule: Record<string, Shift | null>; // ISO date string -> Shift
}

export interface Stats {
  activeToday: number;
  totalNurses: number;
  swapRequests: number;
  newSwapRequests: number;
  coverage: number;
}
