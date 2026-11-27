import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {shMakeCode,shParse,shMakeIndex} from './share.js';
import {optimize,uniqueOfferGroups} from './optimizer.js';
import {jalaliToGregorian,formatClassLocation} from './catalogHelpers.js';
import {buildPlanExportGroups} from './exportPlan.js';
const courses=JSON.parse(readFileSync(new URL('../data/computer-courses.json',import.meta.url),'utf8'));
test('shared selections round-trip on the original catalog; reordered or corrupted codes are refused',()=>{
 const catalog=shMakeIndex(courses.map(row=>row.offerCode)), reversed=shMakeIndex(courses.map(row=>row.offerCode).reverse());
 const code=shMakeCode('تست',[0,5,12],catalog);assert.equal(shParse(code,reversed).reason,'version');const decoded=shParse(code,catalog);assert.deepEqual(decoded.indices,[0,5,12]);assert.equal(decoded.name,'تست');
 assert.equal(shParse(code.slice(0,-1)+(code.endsWith('A')?'B':'A'),catalog).ok,false);
});
test('optimizer ranks the best retained schedules, respects boundaries and forbids exam conflicts',()=>{
 const offer=(code,count,start,end,exam)=>({offerCode:code,unitsTheory:count,schedule:[{day:'شنبه',start,end}],exam});
 const exam={date:'1405/01/01',start:'09:00',end:'10:00'};
 const groups=[{offers:[offer('a',2,'08:00','09:00',exam)]},{offers:[offer('b',3,'09:00','10:00',exam),offer('c',3,'09:00','10:00')]},{offers:[offer('d',4,'08:30','10:00')]}];
 const result=optimize(groups,{min:1,max:6,days:1},1000,1);assert.deepEqual(result.ranked[0].codes,['a','c']);assert.equal(result.ranked[0].units,5);
});
test('ambiguous offer codes cannot expand into additional courses after applying a suggestion',()=>{
 const groups=uniqueOfferGroups([{name:'درس',offers:courses}],courses);const codes=groups[0].offers.map(row=>row.offerCode);assert.ok(codes.length>0);assert.ok(!codes.includes('sb-300'));assert.equal(courses.filter(row=>codes.includes(row.offerCode)).length,codes.length);
});
test('exports include all meetings and keep courses without a timetable',()=>{
 const result=buildPlanExportGroups([{name:'آزمون',schedule:[{day:'شنبه',start:'08:00'},{day:'دوشنبه',start:'10:00'}]},{name:'پروژه'}]);assert.deepEqual(result.groups.map(group=>group.day),['شنبه','دوشنبه']);assert.equal(result.noSchedule[0].name,'پروژه');
});
test('Tehran registration calendar and room numbering match reference conventions',()=>{
 assert.deepEqual(jalaliToGregorian(1403,1,1),[2024,3,20]);assert.deepEqual(formatClassLocation('252 - شهرقدس - فنی / کلاس 3205').at(-1),[{k:'طبقه',v:'2'},{k:'شماره کلاس',v:'3205'}]);
});
