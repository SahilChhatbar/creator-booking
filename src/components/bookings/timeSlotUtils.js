const START_HOUR = 8; // 8:00 AM
const END_HOUR = 22; // 10:00 PM

function buildHalfHourTimes() {
  const list = [];
  for (let mins = START_HOUR * 60; mins <= END_HOUR * 60; mins += 30) {
    const hour24 = Math.floor(mins / 60);
    const minute = mins % 60;
    const meridiem = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const label = `${hour12}:${minute === 0 ? '00' : '30'} ${meridiem}`;
    list.push({ label, minutes: mins });
  }
  return list;
}

export const HALF_HOUR_TIMES = buildHalfHourTimes();

export function parseTimeToMinutes(label) {
  const match = /^(\d{1,2}):(\d{2})\s?(AM|PM)$/i.exec(label.trim());
  if (!match) return 0;
  let hours = Number(match[1]) % 12;
  const minutes = Number(match[2]);
  if (match[3].toUpperCase() === 'PM') hours += 12;
  return hours * 60 + minutes;
}

export function suggestNextSlot(existingSlots) {
  if (!existingSlots || existingSlots.length === 0) {
    return { start: '10:00 AM', end: '12:00 PM' };
  }
  const maxEnd = Math.max(
    ...existingSlots.map((slot) => parseTimeToMinutes(slot.end)),
  );
  const candidateStart = Math.min(maxEnd + 60, END_HOUR * 60 - 60);
  const candidateEnd = Math.min(candidateStart + 120, END_HOUR * 60);
  const startObj =
    HALF_HOUR_TIMES.find((t) => t.minutes === candidateStart) ||
    HALF_HOUR_TIMES[HALF_HOUR_TIMES.length - 3];
  const endObj =
    HALF_HOUR_TIMES.find((t) => t.minutes === candidateEnd) ||
    HALF_HOUR_TIMES[HALF_HOUR_TIMES.length - 1];
  return { start: startObj.label, end: endObj.label };
}

/**
 * Extracts the start time from a range (e.g. "4:00 – 4:30 PM"), preserving AM/PM.
 */
export function extractStartTimeWithMeridiem(timeRange = '') {
  const parts = String(timeRange).split(/[–-]/);
  if (parts.length === 0) return '';
  const startPart = parts[0].trim();
  if (!startPart) return '';
  if (/\b(AM|PM)\b/i.test(startPart)) return startPart;
  const endPart = parts[parts.length - 1] || '';
  const meridiemMatch = /\b(AM|PM)\b/i.exec(endPart);
  return meridiemMatch
    ? `${startPart} ${meridiemMatch[1].toUpperCase()}`
    : startPart;
}
