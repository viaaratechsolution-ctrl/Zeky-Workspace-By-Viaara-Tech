import { Language } from '../i18n/translations';

const AR_WEEKDAYS = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const EN_WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const EN_WEEKDAYS_FULL = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const EN_MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const EN_MONTHS_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function addDays(base: Date, offsetDays: number): Date {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offsetDays);
  return d;
}

export function formatRelativeDue(
  offsetDays: number,
  lang: Language,
  baseDate: Date = new Date()
): { short: string; full: string; dayNumber: number; isToday: boolean; isOverdue: boolean } {
  const target = addDays(baseDate, offsetDays);
  const weekdayIdx = target.getDay();
  const day = target.getDate();
  const monthIdx = target.getMonth();
  const year = target.getFullYear();

  if (lang === 'ar') {
    const weekday = AR_WEEKDAYS[weekdayIdx];
    const month = AR_MONTHS[monthIdx];
    const dateStr = `${weekday} ${day} ${month}`;

    if (offsetDays === 0) {
      return {
        short: `اليوم · ${weekday}`,
        full: `اليوم · ${dateStr} ${year}`,
        dayNumber: day,
        isToday: true,
        isOverdue: false,
      };
    }
    if (offsetDays === 1) {
      return {
        short: `غداً · ${weekday}`,
        full: `غداً · ${dateStr} ${year}`,
        dayNumber: day,
        isToday: false,
        isOverdue: false,
      };
    }
    if (offsetDays === -1) {
      return {
        short: `أمس · متأخر يوم`,
        full: `أمس · ${dateStr} (متأخر يوم)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    if (offsetDays < -1) {
      const abs = Math.abs(offsetDays);
      return {
        short: `متأخر ${abs} أيام`,
        full: `${dateStr} (متأخر ${abs} أيام)`,
        dayNumber: day,
        isToday: false,
        isOverdue: true,
      };
    }
    return {
      short: `بعد ${offsetDays} أيام · ${weekday}`,
      full: `بعد ${offsetDays} أيام · ${dateStr} ${year}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }

  const weekdayShort = EN_WEEKDAYS_SHORT[weekdayIdx];
  const weekdayFull = EN_WEEKDAYS_FULL[weekdayIdx];
  const monthShort = EN_MONTHS_SHORT[monthIdx];

  if (offsetDays === 0) {
    return {
      short: `Today · ${weekdayShort}`,
      full: `Today · ${weekdayFull}, ${day} ${monthShort} ${year}`,
      dayNumber: day,
      isToday: true,
      isOverdue: false,
    };
  }
  if (offsetDays === 1) {
    return {
      short: `Tomorrow · ${weekdayShort}`,
      full: `Tomorrow · ${weekdayFull}, ${day} ${monthShort} ${year}`,
      dayNumber: day,
      isToday: false,
      isOverdue: false,
    };
  }
  if (offsetDays === -1) {
    return {
      short: `Yesterday · 1d overdue`,
      full: `Yesterday · ${weekdayShort}, ${day} ${monthShort} (1 day overdue)`,
      dayNumber: day,
      isToday: false,
      isOverdue: true,
    };
  }
  if (offsetDays < -1) {
    const abs = Math.abs(offsetDays);
    return {
      short: `${abs}d overdue`,
      full: `${weekdayShort}, ${day} ${monthShort} (${abs} days overdue)`,
      dayNumber: day,
      isToday: false,
      isOverdue: true,
    };
  }
  return {
    short: `In ${offsetDays} days · ${weekdayShort}`,
    full: `In ${offsetDays} days · ${weekdayFull}, ${day} ${monthShort} ${year}`,
    dayNumber: day,
    isToday: false,
    isOverdue: false,
  };
}

export function formatAbsoluteCalendarDate(
  offsetDays: number,
  lang: Language,
  baseDate: Date = new Date()
): string {
  const target = addDays(baseDate, offsetDays);
  const day = target.getDate();
  const monthIdx = target.getMonth();
  const year = target.getFullYear();

  if (lang === 'ar') {
    return `${day} ${AR_MONTHS[monthIdx]} ${year}`;
  }
  return `${day} ${EN_MONTHS_SHORT[monthIdx]} ${year}`;
}

export function getCalendarMonthGrid(
  lang: Language,
  baseDate: Date = new Date()
): {
  monthTitle: string;
  weekdayHeaders: string[];
  cells: Array<{ day: number | null; isToday: boolean; offsetFromToday: number | null }>;
} {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const todayDate = baseDate.getDate();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthTitle =
    lang === 'ar'
      ? `${AR_MONTHS[month]} ${year}`
      : `${EN_MONTHS_FULL[month]} ${year}`;

  const weekdayHeaders =
    lang === 'ar'
      ? ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const cells: Array<{ day: number | null; isToday: boolean; offsetFromToday: number | null }> = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: null, isToday: false, offsetFromToday: null });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      isToday: d === todayDate,
      offsetFromToday: d - todayDate,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, isToday: false, offsetFromToday: null });
  }

  return { monthTitle, weekdayHeaders, cells };
}

export function formatCurrentClockTime(lang: Language): string {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const h12 = hours % 12 || 12;
  if (lang === 'ar') {
    return `${h12}:${minutes} ${hours >= 12 ? 'م' : 'ص'}`;
  }
  return `${h12}:${minutes} ${hours >= 12 ? 'PM' : 'AM'}`;
}
