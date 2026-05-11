/**
 * Returns day objects padded to start on Monday (ISO week).
 * Each: { day, isCurrentMonth, isToday, date: 'YYYY-MM-DD' }
 */
export function generateMonthDays(year, month) {
  const today       = new Date()
  const firstDow    = new Date(year, month, 1).getDay()  // 0=Sun
  const startPad    = (firstDow + 6) % 7                 // Mon=0…Sun=6
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevDays    = new Date(year, month, 0).getDate()
  const cells       = []

  for (let i = startPad - 1; i >= 0; i--)
    cells.push({ day: prevDays - i, isCurrentMonth: false, isToday: false, date: fmt(year, month - 1, prevDays - i) })

  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear()
    cells.push({ day: d, isCurrentMonth: true, isToday, date: fmt(year, month, d) })
  }

  let next = 1
  while (cells.length % 7 !== 0)
    cells.push({ day: next, isCurrentMonth: false, isToday: false, date: fmt(year, month + 1, next++) })

  return cells
}

/** Format hour number → "1 AM", "12 PM", "3 PM" etc. */
export function formatHour(h) {
  if (h === 0 || h === 24) return '12 AM'
  if (h < 12)  return `${h} AM`
  if (h === 12) return '12 PM'
  return `${h - 12} PM`
}

/** Get all events matching a 'YYYY-MM-DD' date string. */
export function getEventsForDate(events, dateStr) {
  return events.filter(e => e.date === dateStr)
}

/** Get 7 days of the week containing `date`, starting Sunday. */
export function getWeekDays(date) {
  const start = new Date(date)
  start.setDate(date.getDate() - date.getDay())
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

/** Format date → "November, 2021" */
export function formatMonthYear(date) {
  return date.toLocaleString('default', { month: 'long', year: 'numeric' })
}

function fmt(year, month, day) {
  const d = new Date(year, month, day)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
