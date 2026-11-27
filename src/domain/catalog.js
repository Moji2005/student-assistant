import defaults from '../data/academics.json';
import computer from '../data/computer-courses.json';
import {inferCourses} from './catalogHelpers.js';
import {groupCourses} from './courseSearch.js';
import {readJSON,keyOf} from './formats.js';
export function content(key){const fallback=defaults[key], value=readJSON('c403_content_v1_'+key,null);return value && typeof value===typeof fallback && Array.isArray(value)===Array.isArray(fallback)?value:fallback;}
export function loadCatalog(major){
 const custom=readJSON('c403_admin_courses_v1_shahregods_'+major,null);
 const rows=Array.isArray(custom)&&custom.length?custom:major==='computer'?computer:[];
 const courses=rows.filter(row=>row && typeof row.name==='string').map(row=>({...row}));
 inferCourses(courses);
 const maaref=content('CS_MAAREF_COURSES');
 const classes=courses.concat(maaref.flatMap(course=>course.offers.map(offer=>({...offer,code:course.code,name:course.name,isMaaref:true,schedule:offer.day?[offer]:[]}))));
 return {courses,classes,maaref,groups:groupCourses(courses).sort((a,b)=>a.name.localeCompare(b.name,'fa'))};
}
export function loadChart(major,version){
 const psy=major==='psychology', newer=version!=='1402-1403', prefix=psy?(newer?'PSY1404':'PSY1402'):'CS_CHART';
 const [summary,terms,tables,rules]=['SUMMARY','TERMS','TABLES','RULES'].map(key=>content(prefix+'_'+key));
 const extras=psy&&!newer?content('PSY1402_EXTRAS'):[];
 const raw=psy?Object.fromEntries([...terms.flatMap(term=>term.courses),...extras].map(row=>[row.name,row])):content('CS_REQS_RAW');
 const requirements=new Map(Object.entries(raw).map(([name,row])=>[keyOf(name),{name,prereq:row.prereq||[],coreq:row.coreq||[]}]));
 const reverse=new Map();
 for(const row of requirements.values()) for(const type of ['prereq','coreq']) for(const name of row[type]){const key=keyOf(name);reverse.set(key,[...(reverse.get(key)||[]),{name:row.name,type}]);}
 return {summary,terms,tables,rules,requirements,reverse,total:psy?(newer?'۱۴۸ واحد (به‌غیر از دروس پیش‌دانشگاهی)':'۱۴۴ واحد'):'ورودی ۴۰۳: ۱۴۶ واحد — ورودی ۴۰۴ و بعد از آن: ۱۴۸ واحد'};
}
