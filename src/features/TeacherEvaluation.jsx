import {useState} from 'react';
import {fa, keyOf, readJSON, record, write} from '../domain/formats.js';

const fields = [
 ['major','رشته تحصیلی'], ['attendance','حضور و غیاب'],
 ['activities','فعالیت کلاسی'], ['teaching','تدریس'], ['quizzes','کوئیز و پرسش'],
 ['resources','منبع تدریس و امتحان'], ['interaction','اخلاقیات و تعامل با دانشجو'],
 ['exam','امتحان پایان ترم'],
 ['grading','نمره‌دهی'], ['notes','توضیحات تکمیلی'],
];
const criteria = [['ethics','اخلاق و تعامل'],['teaching','کیفیت تدریس'],['exam','امتحان'],['grading','نمره‌دهی']];
const examples = {
 [keyOf('منا بنهری')]: {major:'مهندسی کامپیوتر',courses:'هوش مصنوعی',attendance:'براشون مهمه',activities:'من باهاشون کلاس آنلاین داشتم؛ باید گروهی پاور درست می‌کردیم و ارائه می‌دادیم.',teaching:'خوب',quizzes:'فقط میان‌ترم',resources:'جزوه خودشون',interaction:'عالی',time:'خوب',exam:'مطابق جزوه',grading:'عااااالییی',notes:'بشدت پیشنهاد میشه. خیلی استاد با درک و خوش برخوردی هستند و هوای دانشجو رو دارند و تمام تلاششون رو می‌کنند که با نمره خوبی پاس کنن. اگر باهاشون همگام باشی با نمره عالی پاس می‌شید.'},
};
const storageKey = 'c403_teacher_evaluations_v2';

export default function TeacherEvaluation({teacher, notify}) {
 const [saved,setSaved] = useState(() => record(readJSON(storageKey, {})));
 const entry = record(saved[teacher.key]);
 const [draft,setDraft] = useState(() => record(entry.review));
 const [scores,setScores] = useState(() => record(entry.scores));
 const example = examples[teacher.key];
 function save(event) {
  event.preventDefault();
  const stored = record(readJSON(storageKey, {}));
  const next = {...stored,[teacher.key]:{review:draft,scores}};
  setSaved(next);
  notify(write(storageKey,JSON.stringify(next))?'ارزشیابی شما ذخیره شد.':'ذخیره در مرورگر در دسترس نیست؛ اطلاعات فقط در این نشست باقی می‌ماند.');
 }
 function reviewDetails(review) {
  return <dl className="eval-details">{fields.filter(([key])=>review[key]?.trim()).map(([key,label])=><div key={key}><dt>{label}</dt><dd>{review[key]}</dd></div>)}</dl>;
 }
 return <div className="teacher-evaluation">
  {example&&<section className="eval-review"><h4>تجربهٔ ارسالی دانشجو</h4>{reviewDetails(example)}</section>}
  {fields.some(([key])=>typeof entry.review?.[key]==='string'&&entry.review[key].trim())&&<section className="eval-review"><h4>نظر ذخیره‌شدهٔ شما</h4>{reviewDetails(entry.review)}</section>}
  <form className="eval-form" onSubmit={save}>
   <h4>ارزشیابی شما</h4><p>برای هر معیار از یک تا ده امتیاز بدهید؛ موارد بدون انتخاب ثبت نمی‌شوند.</p>
   <div className="eval-score-grid">{criteria.map(([key,label])=>{const selected=scores[key]!==undefined&&scores[key]!=='';return <div className="eval-score" key={key}><div className="eval-score-heading"><span>{label}</span><span className="eval-score-value">{selected?fa(scores[key])+' از ۱۰':'انتخاب امتیاز'}</span></div><div className="eval-score-controls"><div className="eval-score-stars" role="group" aria-label={'امتیاز '+label}>{Array.from({length:10},(_,index)=>{const value=index+1;return <button type="button" key={value} className={'eval-score-star'+(selected&&value<=Number(scores[key])?' is-selected':'')} aria-label={fa(value)+' از ۱۰'} aria-pressed={selected&&Number(scores[key])===value} onClick={()=>setScores({...scores,[key]:String(value)})}>★</button>})}</div>{selected&&<button type="button" className="eval-score-clear" onClick={()=>setScores({...scores,[key]:''})} aria-label={'پاک کردن امتیاز '+label}>×</button>}</div></div>})}</div>
   <details className="eval-form-details"><summary>ثبت تجربه و نظر درباره استاد</summary><div className="eval-fields">{fields.map(([key,label])=><label key={key}>{label}<textarea rows={key==='notes'?3:2} value={draft[key]??''} onChange={event=>setDraft({...draft,[key]:event.target.value})}/></label>)}</div></details>
   <button className="eval-save" type="submit">ذخیره ارزشیابی</button>
  </form>
 </div>;
}
