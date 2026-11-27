import {lazy,Suspense,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react';
import Header from './layout/Header.jsx';
import Footer from './layout/Footer.jsx';
import BottomNav from './layout/BottomNav.jsx';
import EnrollNav from './layout/EnrollNav.jsx';
import AboutView from './layout/AboutView.jsx';
import Enrollment from './features/Enrollment.jsx';
import {ClassFinder,Maaref,Evaluation} from './features/Directory.jsx';
import Timer from './features/Timer.jsx';
import {Dialog} from './features/Friends.jsx';
import {loadCatalog,loadChart} from './domain/catalog.js';
import {read,write,record,readJSON} from './domain/formats.js';
const Planner=lazy(()=>import('./features/PersonalPlanner.jsx')),Chart=lazy(()=>import('./features/Chart.jsx'));
export default function Student({major,label,theme,changeTheme,notify,reset}){
 const [tab,setTab]=useState('search'),[lastEnroll,setLastEnroll]=useState('search'),[visited,setVisited]=useState({search:true}),[modal,setModal]=useState(''),[version,setChartVersion]=useState(()=>read('c403_psy_chart_v1','1404'));
 const prompt=useRef(null),indicator=useRef(null);const catalog=useMemo(()=>loadCatalog(major),[major]),chart=useMemo(()=>loadChart(major,version),[major,version]);
 const storageKey='c403uni_planner_v1'+(major==='psychology'?'_psychology':'');const [saved,setSaved]=useState(()=>record(readJSON(storageKey,{})));const plan=useMemo(()=>record(saved.plan),[saved.plan]),passed=useMemo(()=>record(saved.passed),[saved.passed]);
 const enroll=tab==='search'||tab==='planner',top=enroll?'enroll':tab;
 function update(field,value){const next={...saved,[field]:value};setSaved(next);if(!write(storageKey,JSON.stringify(next)))notify('تغییر در این نشست اعمال شد؛ ذخیرهٔ مرورگر در دسترس نیست.');}
 function toggle(row){const code=row.offerCode;if(!code)return;const next={...plan};if(next[code])delete next[code];else next[code]=true;update('plan',next);notify(row.name+(next[code]?' به برنامه اضافه شد':' از برنامه حذف شد'))}
 function go(value){const next=value==='enroll'?lastEnroll:value;if(next==='planner'||next==='search')setLastEnroll(next);setTab(next);setVisited(prev=>({...prev,[next]:true}));window.scrollTo(0,0)}
 function action(key,value){if(key==='tab'||key==='subtab'){const active=value===(key==='tab'?top:tab);return {className:(key==='subtab'?'mode-btn ':'')+(active?'active':''),'aria-current':active?'page':undefined,onClick:()=>go(value)}}return {}}
 useEffect(()=>{const handler=event=>{event.preventDefault();prompt.current=event};window.addEventListener('beforeinstallprompt',handler);return ()=>window.removeEventListener('beforeinstallprompt',handler)},[]);
 useLayoutEffect(()=>{const el=indicator.current,nav=el?.parentElement;if(!nav)return;function position(){const active=nav.querySelector('button.active');if(!active||!active.offsetWidth){el.style.opacity=0;return}el.style.width=Math.max(0,active.offsetWidth-28)+'px';el.style.transform='translateX('+(active.getBoundingClientRect().left-nav.getBoundingClientRect().left+nav.scrollLeft+14)+'px)';el.style.opacity=1}position();const observer=new ResizeObserver(position);observer.observe(nav);nav.addEventListener('scroll',position);return ()=>{observer.disconnect();nav.removeEventListener('scroll',position)}},[tab]);
 const count=Object.keys(plan).filter(code=>plan[code]).length||'';
 const bind={headerSelRow:{style:{display:'flex'}},headerSelection:{style:{display:'inline-flex'}},resetGateHeaderBtn:{onClick:()=>setModal('reset')},headerMoreBtn:{onClick:()=>go('about')},themeToggle:{onClick:changeTheme},tabIndicator:{ref:indicator},installAppHeaderBtn:{onClick:async()=>{if(prompt.current){const event=prompt.current;prompt.current=null;await event.prompt()}else setModal('install')}},'view-about':{className:'view active'}};
 const content={themeToggle:theme==='dark'?'☀':'☾',plannerNavCount:count,plannerBnCount:count};
 const props={catalog,chart,major,version,setVersion:value=>{setChartVersion(value);write('c403_psy_chart_v1',value)},plan,passed,setPassed:value=>update('passed',value),setPlan:value=>update('plan',value),toggle,storageKey,notify};
 const views={search:Enrollment,planner:Planner,classfinder:ClassFinder,chart:Chart,maaref:Maaref,evaluation:Evaluation};
 return <div id="appRoot"><Header {...{action,bind,content}} label={'واحد شهر قدس · '+label}/><main>{enroll&&<EnrollNav {...{action,content}}/>}{major==='psychology'&&!catalog.courses.length&&['search','planner','classfinder'].includes(tab)&&<div className="pending-card">ارائه‌های رشتهٔ روانشناسی هنوز ثبت نشده‌اند. چارت رسمی و دروس معارف در دسترس‌اند.</div>}
 {Object.entries(views).map(([name,View])=>visited[name]&&<div key={name} hidden={tab!==name}><Suspense fallback={<p role="status">در حال بارگذاری…</p>}><View {...props}/></Suspense></div>)}<Timer visible={tab==='timer'} notify={notify}/>{tab==='about'&&<AboutView bind={bind}/>}</main><BottomNav {...{action,content}}/><Footer/>{modal&&<Dialog title={modal==='reset'?'تغییر دانشگاه یا رشته':'افزودن به صفحه اصلی'} close={()=>setModal('')}>{modal==='reset'?<><p>برای انتخاب دوبارهٔ دانشگاه و رشته ادامه می‌دهید؟</p><button className="confirm-btn danger" onClick={reset}>بله، ادامه</button></>:<p>در منوی مرورگر «نصب برنامه» یا «افزودن به صفحه اصلی» را انتخاب کنید. در Safari این گزینه در منوی اشتراک‌گذاری قرار دارد.</p>}</Dialog>}</div>
}
