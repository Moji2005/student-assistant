export const DAYS = ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه'];
export const fa = value => String(value ?? '').replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[digit]);
export const units = course => (Number(course.unitsTheory)||0)+(Number(course.unitsPractical)||0);
export const keyOf = value => String(value ?? '').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,n=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(n)).replace(/[٠-٩]/g,n=>'٠١٢٣٤٥٦٧٨٩'.indexOf(n)).replace(/[\u064b-\u065f\s\u200c-\u200fـ]/g,'').toLowerCase();
export function read(key,fallback){try{return localStorage.getItem(key) ?? fallback;}catch{return fallback;}}
export function readJSON(key,fallback){try{return JSON.parse(read(key,'null')) ?? fallback;}catch{return fallback;}}
export function write(key,value){try{localStorage.setItem(key,value);return true;}catch{return false;}}
export function record(value){return value && typeof value==='object' && !Array.isArray(value)?value:{};}

