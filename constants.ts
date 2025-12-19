
import { Nurse, Department, ShiftType } from './types';

export const DEPARTMENTS = [
  Department.ALL,
  Department.ER,
  Department.ICU,
  Department.IPD,
  Department.OPD
];

export const SHIFT_DETAILS = {
  [ShiftType.MORNING]: {
    label: 'เช้า',
    time: '08:00 - 16:00',
    color: 'bg-blue-100 dark:bg-primary/20 border-primary',
    textColor: 'text-primary'
  },
  [ShiftType.AFTERNOON]: {
    label: 'บ่าย',
    time: '16:00 - 00:00',
    color: 'bg-orange-100 dark:bg-orange-500/20 border-orange-500',
    textColor: 'text-orange-600 dark:text-orange-400'
  },
  [ShiftType.NIGHT]: {
    label: 'ดึก',
    time: '00:00 - 08:00',
    color: 'bg-purple-100 dark:bg-purple-500/20 border-purple-500',
    textColor: 'text-purple-600 dark:text-purple-400'
  },
  [ShiftType.OFF]: {
    label: 'หยุด',
    time: '',
    color: '',
    textColor: 'text-[#9aaeba] dark:text-[#4a5b6d]'
  }
};

// Helper to get relative dates for current week mock
const getMockDates = () => {
  const dates = [];
  const start = new Date(2024, 2, 11); // March 11, 2024 (Monday)
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

const DATES = getMockDates();

export const MOCK_NURSES: Nurse[] = [
  {
    id: '1',
    name: 'กาญจนา ใจดี',
    role: 'RN (ICU)',
    department: Department.ICU,
    avatar: 'https://picsum.photos/seed/nurse1/100/100',
    schedule: {
      [DATES[0]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'ICU' },
      [DATES[1]]: null,
      [DATES[2]]: { type: ShiftType.AFTERNOON, startTime: '16:00', endTime: '00:00', department: 'ICU' },
      [DATES[3]]: { type: ShiftType.NIGHT, startTime: '00:00', endTime: '08:00', department: 'ICU' },
      [DATES[4]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'ICU', isConfirmed: true },
      [DATES[5]]: null,
      [DATES[6]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'ICU' },
    }
  },
  {
    id: '2',
    name: 'สมศักดิ์ รักไทย',
    role: 'RN (ER)',
    department: Department.ER,
    avatar: 'https://picsum.photos/seed/nurse2/100/100',
    schedule: {
      [DATES[0]]: { type: ShiftType.NIGHT, startTime: '00:00', endTime: '08:00', department: 'ER' },
      [DATES[1]]: { type: ShiftType.NIGHT, startTime: '00:00', endTime: '08:00', department: 'ER' },
      [DATES[2]]: null,
      [DATES[3]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'ER' },
      [DATES[4]]: { type: ShiftType.AFTERNOON, startTime: '16:00', endTime: '00:00', department: 'ER', isPendingSwap: true },
      [DATES[5]]: { type: ShiftType.AFTERNOON, startTime: '16:00', endTime: '00:00', department: 'ER' },
      [DATES[6]]: { type: ShiftType.NIGHT, startTime: '00:00', endTime: '08:00', department: 'ER' },
    }
  },
  {
    id: '3',
    name: 'พิมพ์ชนก สุขใจ',
    role: 'PN (OPD)',
    department: Department.OPD,
    avatar: 'https://picsum.photos/seed/nurse3/100/100',
    schedule: {
      [DATES[0]]: null,
      [DATES[1]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'OPD' },
      [DATES[2]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'OPD' },
      [DATES[3]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'OPD' },
      [DATES[4]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'OPD' },
      [DATES[5]]: { type: ShiftType.MORNING, startTime: '08:00', endTime: '16:00', department: 'OPD' },
      [DATES[6]]: null,
    }
  }
];
