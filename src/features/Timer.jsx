import {useEffect,useMemo,useState} from 'react';
import TimerView from '../layout/TimerView.jsx';
import {content} from '../domain/catalog.js';
import {jalaliToGregorian} from '../domain/catalogHelpers.js';
import {read,write,readJSON,fa} from '../domain/formats.js';
const time=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const date=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',weekday:'long',year:'numeric',month:'long',day:'numeric'});
export default function Timer({visible,notify}){
 const target=useMemo(()=>{const input=content('TIMER_TARGET_JALALI');const [y,m,d]=jalaliToGregorian(input.y,input.m,input.d);return {label:input.label,ms:Date.UTC(y,m-1,d,input.h,input.min)-12600000}},[]);
 const [now,setNow]=useState(Date.now),[enabled,setEnabled]=useState(()=>read('c403uni_notify_enabled','0')==='1'),[permission,setPermission]=useState(()=>window.Notification?.permission);
 useEffect(()=>{if(!visible&&!enabled)return;function tick(){const value=Date.now();if(visible)setNow(value);const left=target.ms-value;if(enabled&&permission==='granted'&&left>0&&left<=86400000){const kind=left<=3600000?'oneHour':'oneDay';const key=target.ms+':'+kind;const flags=readJSON('c403uni_notify_fired',{});if(!flags[key]){write('c403uni_notify_fired',JSON.stringify({...flags,[key]:true}));try{new Notification(kind==='oneHour'?'یک ساعت مانده به انتخاب واحد':'یک روز مانده به انتخاب واحد',{body:target.label});}catch{notify(target.label);}}}}tick();const id=setInterval(tick,visible?1000:30000);return ()=>clearInterval(id)},[visible,enabled,permission,target,notify]);
 async function toggle(){if(!enabled){try{const status=await Notification.requestPermission();setPermission(status);if(status!=='granted')return;}catch{notify('فعال‌سازی یادآوری امکان‌پذیر نیست');return;}}write('c403uni_notify_enabled',enabled?'0':'1');setEnabled(!enabled)}
 const seconds=Math.max(0,Math.floor((target.ms-now)/1000));const pad=value=>fa(String(value).padStart(2,'0'));
 if(!visible)return null;
 return <TimerView bind={{'view-timer':{className:'view active'},notifyBtn:{disabled:!window.Notification||permission==='denied',onClick:toggle}}} content={{timerClock:fa(time.format(now)),timerDate:date.format(now),tdDays:pad(Math.floor(seconds/86400)),tdHours:pad(Math.floor(seconds/3600)%24),tdMinutes:pad(Math.floor(seconds/60)%60),tdSeconds:pad(seconds%60),timerTargetInfo:(seconds?'تاریخ انتخاب واحد: ':'زمان انتخاب واحد سپری شده: ')+target.label,notifyBtn:!window.Notification?'مرورگر شما از یادآوری پشتیبانی نمی‌کند':permission==='denied'?'اجازه اعلان مسدود شده':enabled?'غیرفعال‌کردن یادآوری':'فعال‌سازی یادآوری'}}/>
}
