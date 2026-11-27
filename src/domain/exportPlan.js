import { parseTime as toMinutes } from './schedule.js';
import {DAYS,fa as toFaDigits} from './formats.js';
const orDefault=(value,fallback)=>value??fallback;
const EXPORT_DAY_COLORS = ['#0f9d8f','#3b82f6','#f59e0b','#ef4444','#8b5cf6','#14b8a6'];
/* Groups each enrolled course by the day(s) it actually meets, one row per
   session, sorted by day-of-week then start time — a multi-session course
   (e.g. Sat + Mon) legitimately gets a row on each day it meets. Courses
   with no registered schedule go in a trailing "بدون زمان‌بندی" group. */
function buildPlanExportGroups(selectedRecs){
  const groups = DAYS.map(function(day, i){ return { day: day, color: EXPORT_DAY_COLORS[i % EXPORT_DAY_COLORS.length], items: [] }; });
  const noSchedule = [];
  selectedRecs.forEach(function(c){
    const sched = (c.schedule||[]).slice().sort(function(a,b){ return orDefault(toMinutes(a.start),9999) - orDefault(toMinutes(b.start),9999); });
    const units = (Number(c.unitsTheory)||0) + (Number(c.unitsPractical)||0);
    if(!sched.length){ noSchedule.push({ name:c.name, teacher:c.teacher||'—', location:(c.location&&c.location.trim())||'—', units:units }); return; }
    sched.forEach(function(s){
      const di = DAYS.indexOf(s.day);
      if(di < 0) return;
      groups[di].items.push({
        name: c.name, teacher: c.teacher || '—',
        start: s.start, end: s.end,
        location: (c.location && c.location.trim()) ? c.location.trim() : '—',
        units: units
      });
    });
  });
  return { groups: groups.filter(function(g){ return g.items.length; }), noSchedule: noSchedule };
}
function roundRectPath(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,maxLines){
  const words = String(text).split(' ');
  let line = '', curY = y, lines = 0;
  for(let n=0;n<words.length;n++){
    const testLine = line + words[n] + ' ';
    if(ctx.measureText(testLine).width > maxWidth && n>0){
      ctx.fillText(line, x, curY);
      line = words[n] + ' ';
      curY += lineHeight;
      lines++;
      if(maxLines && lines>=maxLines) return;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, curY);
}
export async function exportPlanAsImage(planned){
  // Make sure the custom Persian font is actually ready before we draw text
  // on the canvas — otherwise the browser silently falls back to a system
  // font and the exported table doesn't match the app's typography.
  try{
    if(document.fonts && document.fonts.load){
      await Promise.all([
        document.fonts.load("700 18px Peyda"),
        document.fonts.load("400 12px Peyda")
      ]);
    }
    if(document.fonts && document.fonts.ready){ await document.fonts.ready; }
  }catch(e){ /* fall through and draw anyway */ }

  const groupsData = buildPlanExportGroups(planned);
  const totalUnits = planned.reduce(function(s,c){ return s + (Number(c.unitsTheory)||0) + (Number(c.unitsPractical)||0); }, 0);

  // ---- layout constants ----
  const PAD = 36, HEAD_H = 70, GROUP_H = 34, HDR_ROW_H = 32, ROW_H = 46, FOOT_H = 38;
  const COLS = [
    { key:'idx',      label:'#',                w:28  },
    { key:'name',     label:'نام درس',           w:238 },
    { key:'teacher',  label:'استاد',             w:120 },
    { key:'location', label:'محل برگزاری',       w:130 },
    { key:'time',     label:'ساعت',              w:104 },
    { key:'units',    label:'واحد',              w:48  }
  ];
  const tableW = COLS.reduce(function(s,c){ return s+c.w; }, 0);
  const width = PAD*2 + tableW;

  const groupCount = groupsData.groups.length + (groupsData.noSchedule.length ? 1 : 0);
  const sessionRowCount = groupsData.groups.reduce(function(s,g){ return s+g.items.length; }, 0) + groupsData.noSchedule.length;
  const height = PAD*2 + HEAD_H + HDR_ROW_H + groupCount*GROUP_H + sessionRowCount*ROW_H + FOOT_H;
  const scale = 2;

  const canvas = document.createElement('canvas');
  canvas.width = width*scale; canvas.height = height*scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  const FONT = "'Peyda','Vazirmatn',Tahoma,Arial,sans-serif";
  const ink = '#111827', muted = '#6b7280', faint = '#9aa3af';
  const border = '#e8eaee', lineBorder = '#eef0f3';
  const accent = '#0f9d8f', accent2 = '#3b82f6';
  const pageBg = '#f4f5f7', cardBg = '#ffffff';

  // page background
  ctx.fillStyle = pageBg;
  ctx.fillRect(0,0,width,height);

  // card with soft shadow
  ctx.save();
  ctx.shadowColor = 'rgba(15,23,42,0.10)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 8;
  roundRectPath(ctx, PAD/2, PAD/2, width-PAD, height-PAD, 18);
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.restore();

  const left = PAD/2, right = width-PAD/2;

  // ---- colored header band (gradient) instead of plain white ----
  ctx.save();
  roundRectPath(ctx, PAD/2, PAD/2, width-PAD, HEAD_H, 18);
  ctx.clip();
  const grad = ctx.createLinearGradient(left, 0, right, 0);
  grad.addColorStop(0, accent);
  grad.addColorStop(1, accent2);
  ctx.fillStyle = grad;
  ctx.fillRect(left, PAD/2, right-left, HEAD_H);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = "800 19px " + FONT;
  ctx.fillText('برنامه هفتگی من', width/2, PAD/2 + 32);
  ctx.font = "700 12px " + FONT;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillText(toFaDigits(planned.length) + ' درس   ·   ' + toFaDigits(totalUnits) + ' واحد', width/2, PAD/2 + 53);

  roundRectPath(ctx, PAD/2, PAD/2, width-PAD, height-PAD, 18);
  ctx.strokeStyle = border; ctx.lineWidth = 1; ctx.stroke();

  let y = PAD/2 + HEAD_H;

  // ---- table header row ----
  ctx.font = "700 11px " + FONT;
  ctx.fillStyle = faint;
  let x = right;
  COLS.forEach(function(col){
    x -= col.w;
    ctx.textAlign = 'center';
    ctx.fillText(col.label, x + col.w/2, y + HDR_ROW_H/2 + 4);
  });
  y += HDR_ROW_H;
  ctx.strokeStyle = border; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();

  let idx = 0;
  function drawGroupHeader(label, color){
    ctx.fillStyle = color + '1a'; // ~10% opacity tint
    ctx.fillRect(left, y, right-left, GROUP_H);
    ctx.fillStyle = color;
    roundRectPath(ctx, right-8-6, y+GROUP_H/2-4, 8, 8, 2);
    ctx.fill();
    ctx.textAlign = 'right';
    ctx.font = "800 12.5px " + FONT;
    ctx.fillStyle = ink;
    ctx.fillText(label, right-24, y+GROUP_H/2+4);
    y += GROUP_H;
  }
  function drawSessionRow(r, color){
    // thin colored tag on the trailing edge of the row
    ctx.fillStyle = color;
    ctx.fillRect(left, y+6, 3, ROW_H-12);

    idx++;
    let cx = right;
    const cellVals = {
      idx: toFaDigits(idx), name: r.name, teacher: r.teacher, location: r.location,
      time: '\u202A' + toFaDigits(r.start||'—') + (r.end ? '–'+toFaDigits(r.end) : '') + '\u202C',
      units: toFaDigits(r.units)
    };
    COLS.forEach(function(col){
      cx -= col.w;
      ctx.textAlign = 'center';
      if(col.key === 'name'){ ctx.font = "700 12.5px " + FONT; ctx.fillStyle = ink; }
      else if(col.key === 'idx'){ ctx.font = "400 11px " + FONT; ctx.fillStyle = faint; }
      else if(col.key === 'units'){ ctx.font = "700 12.5px " + FONT; ctx.fillStyle = ink; }
      else { ctx.font = "400 11px " + FONT; ctx.fillStyle = muted; }
      wrapCanvasText(ctx, cellVals[col.key], cx + col.w/2, y + ROW_H/2 - 3, col.w-14, 13, 2);
    });
    ctx.strokeStyle = lineBorder; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(left, y+ROW_H); ctx.lineTo(right, y+ROW_H); ctx.stroke();
    y += ROW_H;
  }

  groupsData.groups.forEach(function(g){
    drawGroupHeader(g.day, g.color);
    g.items.forEach(function(r){ drawSessionRow(r, g.color); });
  });
  if(groupsData.noSchedule.length){
    drawGroupHeader('بدون زمان‌بندی مشخص', faint);
    groupsData.noSchedule.forEach(function(r){ drawSessionRow(r, faint); });
  }

  // ---- footer ----
  ctx.strokeStyle = border; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.font = "400 10.5px " + FONT;
  ctx.fillStyle = faint;
  const now = new Date();
  ctx.fillText(
    'Computer403Uni   ·   تولید شده در ' + toFaDigits(now.getFullYear()) + '/' + toFaDigits(now.getMonth()+1) + '/' + toFaDigits(now.getDate()),
    width/2, y + FOOT_H/2 + 4
  );

  const link = document.createElement('a');
  link.download = 'برنامه-هفتگی.png';
  link.href = canvas.toDataURL('image/png');
  link.click();

}
function shTextOn(hex){
  var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 165 ? '#1f2937' : '#ffffff';
}
function shFit(ctx, text, maxW){
  if(ctx.measureText(text).width <= maxW) return text;
  var t = String(text);
  while(t.length > 1 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1);
  return t + '…';
}
function shTimeFa(t){ return '\u202A' + toFaDigits(t) + '\u202C'; }

/* جدول را روی canvas می‌کشد؛ اگر کلاسِ دارای ساعت نبود false برمی‌گرداند */
export function shDrawWeek(canvas, persons){
  var W = 960, H = 540, S = 2;
  var items = [], minT = 1e9, maxT = -1;
  persons.forEach(function(p, pi){
    p.recs.forEach(function(r){
      (r.schedule || []).forEach(function(s){
        var di = DAYS.indexOf(s.day), a = toMinutes(s.start), b = toMinutes(s.end);
        if(di < 0 || a == null || b == null || b <= a) return;
        items.push({ di: di, pi: pi, a: a, b: b, s: s, name: r.name });
        if(a < minT) minT = a; if(b > maxT) maxT = b;
      });
    });
  });
  if(!items.length) return false;

  canvas.width = W * S; canvas.height = H * S;
  var ctx = canvas.getContext('2d');
  ctx.setTransform(S, 0, 0, S, 0, 0);
  ctx.direction = 'rtl';
  var FONT = "'Peyda','Vazirmatn',Tahoma,Arial,sans-serif";
  var ink = '#111827', muted = '#6b7280', faint = '#9aa3af', line = '#e5e7eb', soft = '#f1f3f5';

  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
  var g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, '#0f9d8f'); g.addColorStop(1, '#3b82f6');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 4);

  var PAD = 14, left = PAD, right = W - PAD, TCOL = 32;

  /* عنوان */
  ctx.textAlign = 'right'; ctx.fillStyle = ink; ctx.font = '800 14px ' + FONT;
  var title = persons.length > 1 ? 'جدول هفتگی مشترک'
    : (persons[0].me ? 'برنامه هفتگی من' : 'برنامه هفتگی ' + persons[0].name);
  ctx.fillText(title, right, PAD + 12);
  ctx.textAlign = 'left'; ctx.fillStyle = faint; ctx.font = '400 8px ' + FONT;
  ctx.fillText('Computer403Uni', left, PAD + 11);

  /* راهنمای رنگ‌ها (چند ردیف در صورت نیاز) */
  ctx.font = '700 8.5px ' + FONT;
  var legendTop = PAD + 20, rowH = 13, lx = right, ly = legendTop, rows = 1;
  persons.forEach(function(p){
    var cnt = {}, n = 0;
    p.recs.forEach(function(r){ if(!cnt[r.offerCode]){ cnt[r.offerCode] = 1; n++; } });
    p._label = shFit(ctx, p.name, 110) + '  ·  ' + toFaDigits(n) + ' درس';
    p._w = 12 + ctx.measureText(p._label).width + 16;
    if(lx - p._w < left && lx !== right){ lx = right; ly += rowH; rows++; }
    p._lx = lx; p._ly = ly; lx -= p._w;
  });
  persons.forEach(function(p){
    ctx.fillStyle = p.color; roundRectPath(ctx, p._lx - 8, p._ly + 1, 8, 8, 2); ctx.fill();
    ctx.textAlign = 'right'; ctx.fillStyle = ink; ctx.font = '700 8.5px ' + FONT;
    ctx.fillText(p._label, p._lx - 12, p._ly + 8.5);
  });

  /* بازهٔ زمانی */
  var startH = Math.max(6, Math.floor(minT / 60)), endH = Math.min(23, Math.ceil(maxT / 60));
  if(endH - startH < 5) endH = Math.min(23, startH + 5);
  var span = (endH - startH) * 60;

  var dayHdrH = 18, gridTop = legendTop + rows * rowH + 6 + dayHdrH, gridBottom = H - 20;
  var gH = gridBottom - gridTop;
  var dayW = (right - TCOL - left) / DAYS.length;
  function yOf(t){ return gridTop + (t - startH * 60) / span * gH; }

  /* ستون‌های روز + سرتیتر */
  for(var d = 0; d < DAYS.length; d++){
    var cr = right - TCOL - d * dayW, cl = cr - dayW;
    if(d % 2 === 1){ ctx.fillStyle = '#f9fafb'; ctx.fillRect(cl, gridTop, dayW, gH); }
    ctx.fillStyle = '#f3f5f7'; ctx.fillRect(cl + 1, gridTop - dayHdrH, dayW - 2, dayHdrH - 2);
    var has = items.some(function(it){ return it.di === d; });
    ctx.textAlign = 'center'; ctx.font = '800 9px ' + FONT; ctx.fillStyle = has ? ink : faint;
    ctx.fillText(DAYS[d], (cl + cr) / 2, gridTop - 6);
  }
  /* خطوط ساعت + برچسب */
  ctx.strokeStyle = soft; ctx.lineWidth = 1;
  ctx.font = '400 7px ' + FONT; ctx.fillStyle = faint; ctx.textAlign = 'center';
  for(var h = startH; h <= endH; h++){
    var y = Math.round(yOf(h * 60)) + 0.5;
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right - TCOL, y); ctx.stroke();
    ctx.fillText(shTimeFa((h < 10 ? '0' : '') + h + ':00'), right - TCOL / 2, y + 2.5);
  }
  /* خطوط جداکنندهٔ روزها */
  ctx.strokeStyle = line;
  for(var d2 = 0; d2 <= DAYS.length; d2++){
    var x = Math.round(right - TCOL - d2 * dayW) + 0.5;
    ctx.beginPath(); ctx.moveTo(x, gridTop - dayHdrH); ctx.lineTo(x, gridBottom); ctx.stroke();
  }

  /* کلاس‌ها: هر نفر یک لاین ثابت داخل هر روز */
  var P = persons.length, laneW = (dayW - 6) / P;
  items.forEach(function(it){
    var colRight = right - TCOL - it.di * dayW;
    var x = colRight - 3 - (it.pi + 1) * laneW + 1, w = laneW - 2;
    var y1 = yOf(it.a), y2 = yOf(it.b), bh = y2 - y1 - 1;
    var color = persons[it.pi].color, fg = shTextOn(color);
    ctx.fillStyle = color; roundRectPath(ctx, x, y1 + 0.5, w, bh, 3); ctx.fill();
    ctx.fillStyle = fg; ctx.textAlign = 'center';
    if(w >= 46){
      ctx.font = '700 7.4px ' + FONT;
      var lines = Math.max(1, Math.floor((bh - (bh >= 30 ? 16 : 6)) / 9));
      wrapCanvasText(ctx, it.name, x + w / 2, y1 + 10, w - 6, 9, lines);
      if(bh >= 30){
        ctx.font = '400 6.6px ' + FONT; ctx.globalAlpha = 0.9;
        ctx.fillText(shTimeFa(it.s.start) + '–' + shTimeFa(it.s.end), x + w / 2, y2 - 5);
        ctx.globalAlpha = 1;
      }
    } else if(w >= 16 && bh >= 30){
      ctx.save();
      ctx.translate(x + w / 2, y1 + bh / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.font = '700 6.8px ' + FONT;
      ctx.fillText(shFit(ctx, it.name, bh - 8), 0, 2.4);
      ctx.restore();
    }
  });

  /* قاب بیرونی + پانویس */
  ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
  var now = new Date();
  ctx.textAlign = 'center'; ctx.fillStyle = faint; ctx.font = '400 7.5px ' + FONT;
  ctx.fillText('تولید شده در ' + toFaDigits(now.getFullYear()) + '/' + toFaDigits(now.getMonth() + 1) + '/' + toFaDigits(now.getDate()), W / 2, H - 8);
  return true;
}
export {buildPlanExportGroups};
