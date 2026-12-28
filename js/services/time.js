/* The time in Ibadan. Hours are decimal: 13.5 is half past one. */
const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Africa/Lagos' });

export function ibadanHour() {
  const [h, m] = format.format(new Date()).split(':');
  return +h + m / 60;
}

/* 13.5 becomes "1:30 pm in Ibadan". `step` rounds the minutes down, for a clock that is moving. */
export function clockText(hour, step = 1) {
  const all = Math.floor(hour * 60 + 1e-6), h = all / 60 | 0, m = all % 60;
  return `${h % 12 || 12}:${String(m - m % step).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'} in Ibadan`;
}
