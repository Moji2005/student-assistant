export function normalizeSearch(value) {
  return String(value ?? '')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function normalizeCourseName(value) {
  return String(value ?? '')
    .replace(/[\u064b-\u065f\u0670\u06d6-\u06ed]/g, '')
    .replace(/[\u200c\u200d\u200e\u200f\ufeff]/g, ' ')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/[-–—_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function groupCourses(courses) {
  const groups = new Map();
  for (const course of courses) {
    const name = String(course.name ?? '').trim();
    const key = normalizeCourseName(name);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, { name, offers: [] });
    const group = groups.get(key);
    if (name === key && group.name !== key) group.name = name;
    group.offers.push(course);
  }
  return [...groups.values()];
}

export function searchCourseGroups(groups, query) {
  const term = normalizeSearch(query);
  return groups.flatMap((group) => {
    if (!term || normalizeSearch(group.name).includes(term)) return [group];
    const offers = group.offers.filter((offer) =>
      [offer.teacher, offer.offerCode, offer.code].some((value) => normalizeSearch(value).includes(term)),
    );
    return offers.length ? [{ ...group, offers }] : [];
  }).sort((first, second) => first.name.localeCompare(second.name, 'fa'));
}
