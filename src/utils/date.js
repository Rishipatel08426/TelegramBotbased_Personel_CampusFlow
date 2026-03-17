import { format, formatDistanceToNowStrict, isSameMonth, parseISO, startOfMonth, subDays } from 'date-fns';

export function formatDateTime(value) {
  if (!value) return 'No date';
  const date = typeof value === 'string' ? parseISO(value) : new Date(value);
  return format(date, 'dd MMM yyyy, hh:mm a');
}

export function formatRelative(value) {
  const date = typeof value === 'string' ? parseISO(value) : new Date(value);
  return formatDistanceToNowStrict(date, { addSuffix: true });
}

export function getMonthMatrix(date = new Date()) {
  const firstDay = startOfMonth(date);
  const startDay = firstDay.getDay();
  const start = subDays(firstDay, startDay);
  const matrix = [];

  for (let week = 0; week < 6; week += 1) {
    const currentWeek = [];
    for (let day = 0; day < 7; day += 1) {
      const current = new Date(start);
      current.setDate(start.getDate() + week * 7 + day);
      currentWeek.push({
        date: current,
        currentMonth: isSameMonth(current, date),
      });
    }
    matrix.push(currentWeek);
  }

  return matrix;
}
