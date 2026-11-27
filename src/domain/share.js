var SH_ALPHA = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
var SH_MAX_COURSES = 31;
var SH_NAME_MAX = 16;

function shHash(list){
  var h = 0x811c9dc5, s = list.join('\u0001');
  for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return (h ^ (h >>> 8) ^ (h >>> 16) ^ (h >>> 24)) & 0xFF;
}

/* لیست یکتای کدهای ارائه به ترتیب داده + امضا */
function shMakeIndex(offerCodes){
  var map = {}, list = [];
  for(var i = 0; i < offerCodes.length; i++){
    var c = String(offerCodes[i]);
    if(!Object.prototype.hasOwnProperty.call(map, c)){ map[c] = list.length; list.push(c); }
  }
  return { list: list, map: map, sig: shHash(list) };
}

/* پارامتر Rice: بزرگ‌ترین k با 2^k * (n+1) <= N */
function shRiceK(N, n){ var k = 0; while((2 << k) * (n + 1) <= N) k++; return k; }

function shLuhn(vals){
  var f = 2, sum = 0;
  for(var i = vals.length - 1; i >= 0; i--){
    var a = f * vals[i]; f = (f === 2) ? 1 : 2;
    sum += Math.floor(a / 32) + (a % 32);
  }
  return (32 - (sum % 32)) % 32;
}
function shLuhnValid(vals){
  var f = 1, sum = 0;
  for(var i = vals.length - 1; i >= 0; i--){
    var a = f * vals[i]; f = (f === 2) ? 1 : 2;
    sum += Math.floor(a / 32) + (a % 32);
  }
  return sum % 32 === 0;
}

/* indices: آرایهٔ اندیس‌ها (بدون ترتیب/تکرار هم قابل قبول است) → PAYLOAD یا null */
function shEncodePayload(indices, index){
  var seen = {}, idx = [];
  indices.forEach(function(v){ if(!seen[v]){ seen[v] = 1; idx.push(v); } });
  idx.sort(function(a, b){ return a - b; });
  var n = idx.length, N = index.list.length;
  if(n < 1 || n > SH_MAX_COURSES || N < 1) return null;
  var bits = [];
  function put(v, c){ for(var i = c - 1; i >= 0; i--) bits.push((v >>> i) & 1); }
  put(index.sig, 8); put(n, 5);
  var k = shRiceK(N, n), prev = -1;
  idx.forEach(function(v){
    var d = v - prev - 1; prev = v;
    var q = d >>> k;
    for(var j = 0; j < q; j++) bits.push(1);
    bits.push(0);
    put(d & ((1 << k) - 1), k);
  });
  while(bits.length % 5) bits.push(0);
  var vals = [];
  for(var p = 0; p < bits.length; p += 5){
    var x = 0; for(var b = 0; b < 5; b++) x = (x << 1) | bits[p + b];
    vals.push(x);
  }
  vals.push(shLuhn(vals));
  return vals.map(function(v){ return SH_ALPHA.charAt(v); }).join('');
}

/* → {ok:true, indices:[...]} یا {ok:false, reason:'format'|'check'|'version'} */
function shDecodePayload(str, index){
  var vals = [];
  for(var i = 0; i < str.length; i++){
    var v = SH_ALPHA.indexOf(str.charAt(i));
    if(v < 0) return { ok:false, reason:'format' };
    vals.push(v);
  }
  if(vals.length < 3) return { ok:false, reason:'format' };
  if(!shLuhnValid(vals)) return { ok:false, reason:'check' };
  vals.pop();
  var bits = [];
  vals.forEach(function(x){ for(var b = 4; b >= 0; b--) bits.push((x >>> b) & 1); });
  var pos = 0;
  function get(c){
    if(pos + c > bits.length) return -1;
    var x = 0; for(var i = 0; i < c; i++) x = (x << 1) | bits[pos++];
    return x;
  }
  var sig = get(8), n = get(5);
  if(sig < 0 || n < 0) return { ok:false, reason:'format' };
  if(sig !== index.sig) return { ok:false, reason:'version' };
  var N = index.list.length;
  if(n < 1 || N < 1) return { ok:false, reason:'format' };
  var k = shRiceK(N, n), prev = -1, out = [];
  for(var j = 0; j < n; j++){
    var q = 0;
    while(true){
      if(pos >= bits.length) return { ok:false, reason:'format' };
      if(bits[pos++] === 0) break;
      if(++q > N) return { ok:false, reason:'format' };
    }
    var r = k ? get(k) : 0;
    if(r < 0) return { ok:false, reason:'format' };
    var at = prev + 1 + ((q << k) | r);
    if(at >= N) return { ok:false, reason:'format' };
    out.push(at); prev = at;
  }
  if(bits.length - pos >= 5) return { ok:false, reason:'format' };
  while(pos < bits.length){ if(bits[pos++] !== 0) return { ok:false, reason:'format' }; }
  return { ok:true, indices: out };
}

/* ---------- متن ---------- */
function shStripMarks(s){
  return String(s == null ? '' : s).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF\u200B\u200D]/g, '');
}
function shCleanName(s){
  var t = shStripMarks(s).replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  var arr = Array.from(t);
  if(arr.length > SH_NAME_MAX) arr = arr.slice(0, SH_NAME_MAX);
  return arr.join('').trim();
}
function shNormToken(t){
  return String(t)
    .replace(/[\u06F0-\u06F9]/g, function(d){ return String(d.charCodeAt(0) - 0x06F0); })
    .replace(/[\u0660-\u0669]/g, function(d){ return String(d.charCodeAt(0) - 0x0660); })
    .toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/-/g, '');
}

function shMakeCode(name, indices, index){
  var p = shEncodePayload(indices, index);
  if(!p) return null;
  var nm = shCleanName(name);
  return nm ? (nm + ' ' + p) : p;
}

/* هر متنی (حتی پیام کامل دوست) → {ok, name, payload, indices} | {ok:false, reason} */
function shParse(text, index){
  var raw = shStripMarks(text);
  var re = /[0-9A-Za-z\u06F0-\u06F9\u0660-\u0669-]{6,}/g, m, cands = [];
  while((m = re.exec(raw))){ cands.push({ tok: m[0], at: m.index }); }
  if(!cands.length) return { ok:false, reason: raw.trim() ? 'format' : 'empty' };
  var worst = 'format';
  for(var i = cands.length - 1; i >= 0; i--){
    var c = cands[i], payload = shNormToken(c.tok);
    var res = shDecodePayload(payload, index);
    if(res.ok){
      var lines = raw.slice(0, c.at).split(/\r?\n/);
      while(lines.length > 1 && !lines[lines.length - 1].trim()) lines.pop();
      var before = lines.pop();
      before = before.replace(/^[\s\S]*[:：]/, '').replace(/[\s:：\-–—|/،,.]+$/g, '').trim();
      return { ok:true, name: shCleanName(before), payload: payload, indices: res.indices };
    }
    if(res.reason === 'version') worst = 'version';
    else if(res.reason === 'check' && worst !== 'version') worst = 'check';
  }
  return { ok:false, reason: worst };
}
export {shMakeIndex,shParse,shMakeCode,shCleanName,shDecodePayload};
