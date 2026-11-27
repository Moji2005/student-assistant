export function parseTime(value) {
  if (typeof value !== 'string' || !/^\d{1,2}:\d{2}$/.test(value)) return null;
  const [hour, minute] = value.split(':').map(Number);
  if (hour > 23 || minute > 59) return null;
  return hour * 60 + minute;
}

export function intervalsOverlap(first, second) {
  const firstStart = parseTime(first?.start);
  const firstEnd = parseTime(first?.end);
  const secondStart = parseTime(second?.start);
  const secondEnd = parseTime(second?.end);
  if ([firstStart, firstEnd, secondStart, secondEnd].includes(null)) return false;
  if (firstEnd <= firstStart || secondEnd <= secondStart) return false;
  return firstStart < secondEnd && secondStart < firstEnd;
}

export function coursesOverlap(first, second) {
  return (first.schedule ?? []).some((firstSlot) =>
    (second.schedule ?? []).some((secondSlot) =>
      firstSlot.day === secondSlot.day && intervalsOverlap(firstSlot, secondSlot),
    ),
  );
}

export function examConflict(first, second) {
  const firstExam = first.exam;
  const secondExam = second.exam;
  if (!firstExam?.date || firstExam.date !== secondExam?.date) return null;
  const times = [firstExam.start, firstExam.end, secondExam.start, secondExam.end].map(parseTime);
  if (times.includes(null) || times[1] <= times[0] || times[3] <= times[2]) return 'same-day';
  return intervalsOverlap(firstExam, secondExam) ? 'overlap' : null;
}
