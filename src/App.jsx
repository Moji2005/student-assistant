import {lazy,Suspense,useCallback,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import Welcome from './layout/Welcome.jsx';
import Gate from './layout/Gate.jsx';
import {readJSON,read,write} from './domain/formats.js';
const Student=lazy(()=>import('./Student.jsx'));
const key='c403_gate_selection_v1';
const majors={computer:'مهندسی کامپیوتر',psychology:'روانشناسی'};
function restored(){const value=readJSON(key,{});return value.university==='shahregods'&&Object.hasOwn(majors,value.major)?value.major:''}
export default function App(){
 const [major,setMajor]=useState(restored),[step,setStep]=useState(()=>restored()?'app':'welcome'),[university,setUniversity]=useState(false),[choice,setChoice]=useState(''),[theme,setTheme]=useState(()=>read('c403uni_theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
 const [message,setMessage]=useState(''),timer=useRef(null);
 const notify=useCallback(text=>{clearTimeout(timer.current);setMessage(text);timer.current=setTimeout(()=>setMessage(''),2600)},[]);useEffect(()=>()=>clearTimeout(timer.current),[]);
 useLayoutEffect(()=>{document.documentElement.dataset.theme=theme;document.documentElement.classList.toggle('major-psychology',major==='psychology'&&step==='app')},[theme,major,step]);
 function reset(){try{localStorage.removeItem(key)}catch{}setChoice('');setUniversity(false);setStep('gate')}
 function option(id,label,active,click,sub){return <button key={id} className={'gate-option'+(active?' selected':'')} aria-pressed={active} onClick={click}><span className="gate-opt-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m4 12 5 5L20 6"/></svg></span><span>{label}{sub&&<small style={{display:'block'}}>{sub}</small>}</span></button>}
 return <>{step==='welcome'?<Welcome bind={{welcomeStartBtn:{onClick:()=>setStep('gate')}}} action={key=>key==='goto-start'?{onClick:()=>setStep('gate')}:{}}/>:step==='gate'?<Gate bind={{gateScreen:{style:{}},gateStepMajor:{className:'gate-step'+(university?'':' gate-step-locked')},gateContinueBtn:{className:'gate-continue'+(choice?' ready':''),disabled:!choice,onClick:()=>{write(key,JSON.stringify({university:'shahregods',major:choice}));setMajor(choice);setStep('app')}}}} content={{gateProgress:<><span className={university?'filled':''}/><span className={choice?'filled':''}/></>,gateUniOptions:option('shahregods','واحد شهر قدس',university,()=>{setUniversity(true);setChoice('')},'دانشگاه آزاد اسلامی'),gateMajorOptions:university?Object.entries(majors).map(([id,label])=>option(id,label,choice===id,()=>setChoice(id))):null}}/>:<Suspense fallback={<main role="status">در حال آماده‌سازی دروس…</main>}><Student key={major} {...{major,theme,reset,notify}} label={majors[major]} changeTheme={()=>{const next=theme==='dark'?'light':'dark';setTheme(next);write('c403uni_theme',next)}}/></Suspense>}{message&&<div className="student-toast" role="status">{message}</div>}</>
}
