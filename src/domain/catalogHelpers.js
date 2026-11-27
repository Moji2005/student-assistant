export function inferCourses(COURSES){
  function baseOf(offerCode){
    const oc = String(offerCode || '');
    let m = oc.match(/^(sb-\d+)-\d+$/);
    if(m) return m[1];
    m = oc.match(/^(\d+)-\d+$/);
    if(m) return m[1];
    return oc;
  }
  function fillFromGroups(groups){
    Object.keys(groups).forEach(function(key){
      const group = groups[key];
      const namedTeacher = group.find(function(c){ return c.teacher && c.teacher.trim(); });
      const namedLocation = group.find(function(c){ return c.location && c.location.trim(); });
      group.forEach(function(c){
        if((!c.teacher || !c.teacher.trim()) && namedTeacher){
          c.teacher = namedTeacher.teacher;
          c.teacherInferred = true;
        }
        if((!c.location || !c.location.trim()) && namedLocation){
          c.location = namedLocation.location;
          c.locationInferred = true;
        }
      });
    });
  }

  // پاس اول: مرجع دقیق‌تر — بر اساس کد داخلی درس + پایه‌ی کد ارائه
  const groupsByCode = {};
  COURSES.forEach(function(c){
    const key = c.code + '||' + baseOf(c.offerCode);
    (groupsByCode[key] = groupsByCode[key] || []).push(c);
  });
  fillFromGroups(groupsByCode);

  // پاس دوم: بعضی ارائه‌ها با کد داخلی متفاوت ولی همان کد ارائه‌ی پایه و
  // همان نام درس ثبت شده‌اند (مثلاً "401" و "401-1")؛ این‌ها هم پوشش داده می‌شوند
  const groupsByNameBase = {};
  COURSES.forEach(function(c){
    const key = c.name + '||' + baseOf(c.offerCode);
    (groupsByNameBase[key] = groupsByNameBase[key] || []).push(c);
  });
  fillFromGroups(groupsByNameBase);

  // پاس سوم (ریشه‌ای): طبق قانون اصلی، مرجع صرفاً «کد ارائه‌ی پایه» است —
  // حتی اگر کد داخلی درس یا متن نام درس بین دو ردیف کمی فرق داشته باشد
  // (که در داده‌ی خام این دانشگاه زیاد پیش می‌آید، مثل sb-215 در برابر
  // sb-215-1 با دو نام کمی متفاوت). چون همان کد ارائه تکرار شده، همان
  // کلاس فیزیکی است، پس همان استاد/محل معتبر است.
  const groupsByBaseOnly = {};
  COURSES.forEach(function(c){
    const key = baseOf(c.offerCode);
    (groupsByBaseOnly[key] = groupsByBaseOnly[key] || []).push(c);
  });
  fillFromGroups(groupsByBaseOnly);

  // پاس چهارم: هر ارائه‌ای که همچنان بدون استاد مانده با کد خودش پر می‌شود
  COURSES.forEach(function(c){
    if(!c.teacher || !c.teacher.trim()){
      c.teacher = 'استاد ' + baseOf(c.offerCode);
      c.teacherInferred = true;
    }
  });
}
export function formatClassLocation(raw){
  var loc = String(raw || '').replace(/^\s*\d+\s*-\s*/, '').trim();      /* حذف کد واحد مثل «252 - » */
  var campus = '', rest = loc, dash = loc.indexOf('-');
  if(dash !== -1){ campus = loc.slice(0, dash).trim(); rest = loc.slice(dash + 1).trim(); }
  if(campus.replace(/[\s\u200c]/g, '') === 'شهرقدس') campus = 'واحد شهرقدس';

  var parts = rest.split('/').map(function(x){ return x.trim(); }).filter(Boolean);
  var roomNo = '', floorNo = '';
  if(parts.length){
    var last = parts[parts.length - 1], m = last.match(/(\d{4})\s*$/);
    if(m){
      roomNo = m[1];
      floorNo = roomNo.charAt(1);                                          /* رقم دوم = طبقه */
      var name = last.slice(0, m.index).replace(/\s+(?:ش\.|شماره)\s*$/, '').trim();
      if(name) parts[parts.length - 1] = name; else parts.pop();
    }
  }
  if(parts.length && parts[0] === 'فنی') parts[0] = 'دانشکده فنی مهندسی';

  var lines = [], first = [];
  if(campus) first.push({ v: campus });
  if(parts.length) first.push({ v: parts[0] });
  if(first.length) lines.push(first);
  if(parts.length > 1) lines.push([{ v: parts.slice(1).join(' / ') }]);
  if(roomNo){
    lines.push([
      { k: 'طبقه', v: floorNo === '0' ? 'همکف' : floorNo },
      { k: 'شماره کلاس', v: roomNo }
    ]);
  }
  if(!lines.length && loc) lines.push([{ v: loc }]);
  return lines;
}
export function jalaliToGregorian(jy, jm, jd){
  jy += 1595;
  var days = -355668 + (365 * jy) + (Math.floor(jy / 33) * 8) + Math.floor(((jy % 33) + 3) / 4) + jd +
    ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);
  var gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    days--; gy += 100 * Math.floor(days / 36524); days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  var gd = days + 1;
  var isLeap = (gy % 4 === 0 && gy % 100 !== 0) || (gy % 400 === 0);
  var monthDays = [0,31, isLeap?29:28, 31,30,31,30,31,31,30,31,30,31];
  var gm = 0;
  for (gm = 1; gm <= 12; gm++) {
    if (gd <= monthDays[gm]) break;
    gd -= monthDays[gm];
  }
  return [gy, gm, gd];
}
