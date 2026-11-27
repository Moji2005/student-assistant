import {coursesOverlap,examConflict} from './schedule.js';
import {units} from './formats.js';
export function optimize(groups,{min,max,days},budget=180000,capacity=500){
 const ranked=[],seen=new Set();let nodes=0,truncated=false;
 const compare=(first,second)=>second.units-first.units||first.days-second.days||first.codes.length-second.codes.length;
 const suffix=Array(groups.length+1).fill(0);
 for(let index=groups.length-1;index>=0;index--)suffix[index]=suffix[index+1]+Math.max(0,...groups[index].offers.map(units));
 function visit(index,list,total,attendance){
  if(++nodes>budget){truncated=true;return}
  if(index===groups.length||total>=max){if(total<min||!list.length)return;const codes=list.map(row=>String(row.offerCode)),key=[...codes].sort().join('|');if(seen.has(key))return;const result={codes,units:total,days:attendance.size};if(ranked.length===capacity){truncated=true;if(compare(result,ranked.at(-1))>=0)return;seen.delete(ranked.pop().key);}result.key=key;seen.add(key);let low=0,high=ranked.length;while(low<high){const middle=(low+high)>>1;if(compare(result,ranked[middle])<0)high=middle;else low=middle+1;}ranked.splice(low,0,result);return;}
  if(total+suffix[index]<min)return;
  for(const row of groups[index].offers){const count=units(row);if(!count||!row.offerCode||total+count>max||list.some(other=>other.offerCode===row.offerCode||coursesOverlap(other,row)||examConflict(other,row)))continue;const next=new Set(attendance);for(const slot of row.schedule||[])if(slot.day)next.add(slot.day);if(next.size<=days)visit(index+1,[...list,row],total+count,next);if(nodes>budget)return;}
  visit(index+1,list,total,attendance);
 }
 visit(0,[],0,new Set());return {ranked,truncated};
}
export function uniqueOfferGroups(groups,courses){
 const occurrences=new Map();
 for(const course of courses){const code=String(course.offerCode??'');occurrences.set(code,(occurrences.get(code)||0)+1);}
 return groups.map(({name,offers})=>({name,offers:offers.filter(course=>course.offerCode&&occurrences.get(String(course.offerCode))===1)})).filter(group=>group.offers.length).sort((first,second)=>first.offers.length-second.offers.length);
}
