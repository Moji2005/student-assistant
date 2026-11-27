import {HeroArt,WelcomeSky} from '../features/WelcomeArt.jsx';
export default function Welcome(props) {
  return <><div id="welcomeScreen" className="welcome-screen" {...props.bind?.["welcomeScreen"]}>{props.content?.["welcomeScreen"] ?? <><WelcomeSky />
  <div className="welcome-bottom-glow" aria-hidden="true"></div>

  <div className="welcome-topbar">
    <div className="welcome-brand">
      <span>دستیار هوشمند دانشجویی</span>
      <span className="welcome-brand-ico" aria-hidden="true"><span></span><span></span><span></span></span>
    </div>
  </div>

  <div className="welcome-card" id="welcomeCard" {...props.bind?.["welcomeCard"]}>{props.content?.["welcomeCard"] ?? <>
    <div className="welcome-hero-visual welcome-reveal" aria-hidden="true"><HeroArt>
      <img className="wa-hero-img" alt="" decoding="async" draggable="false" src="./media/asset-0e3e576c73f2.webp" />
    </HeroArt></div>

    <div className="welcome-hero welcome-reveal">
      <span className="welcome-badge">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"></path></svg>
        همراه دانشجویان دانشگاه آزاد
      </span>
      <h1>دستیار<b>هوشمند</b> دانشجویی</h1>
      <p>همه‌چیز برای مسیر دانشگاه، در یک انتخاب ساده.</p>

      <button type="button" className="welcome-start-btn" id="welcomeStartBtn" {...props.bind?.["welcomeStartBtn"]}>{props.content?.["welcomeStartBtn"] ?? <>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"></path></svg>
        <span>شروع کنید</span>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>
      </>}</button>
    </div>

    <div className="welcome-stats welcome-reveal">
      <div className="welcome-stat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z"></path><path d="m9 12 2 2 4-4"></path></svg>
        <span>رایگان</span>
      </div>
      <div className="welcome-stat-sep"></div>
      <div className="welcome-stat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 9a16 16 0 0 1 7.5-4M15.5 5A16 16 0 0 1 23 9"></path><path d="M5 12.6a10 10 0 0 1 5-2.6M14 10a10 10 0 0 1 5 2.6"></path><path d="M8.5 16.2a5 5 0 0 1 7 0"></path><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"></circle><path d="M2.5 2.5l19 19"></path></svg>
        <span>بدون نیاز به اینترنت</span>
      </div>
      <div className="welcome-stat-sep"></div>
      <div className="welcome-stat">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="2"></rect><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"></rect><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"></rect><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"></rect></svg>
        <span>ابزارهای کاربردی</span>
      </div>
    </div>

    <div className="welcome-section-head welcome-reveal"><h2>از کجا شروع کنیم؟</h2></div>

    <div className="welcome-entry-list welcome-reveal">
      <button type="button" className="welcome-entry" data-goto-start="1" {...props.action?.("goto-start","1")}>
        <span className="welcome-entry-ico"><img alt="" decoding="async" draggable="false" src="./media/asset-34ecccb29b51.webp" /></span>
        <span className="welcome-entry-body"><b>جستجوی هوشمند دروس</b><p>نام درس، استاد یا کد ارائه را سریع پیدا کن.</p></span>
        <span className="welcome-entry-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg></span>
      </button>
      <button type="button" className="welcome-entry" data-goto-start="1" {...props.action?.("goto-start","1")}>
        <span className="welcome-entry-ico"><img alt="" decoding="async" draggable="false" src="./media/asset-d7934ee3afb6.webp" /></span>
        <span className="welcome-entry-body"><b>برنامه‌ریزی و راهنمای دانشگاه</b><p>اطلاعیه‌ها و مسیر دانشگاه را ساده‌تر دنبال کن.</p></span>
        <span className="welcome-entry-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg></span>
      </button>
    </div>
  </>}</div>

  <footer className="welcome-footer welcome-reveal">
    <p>ساخته‌شده برای تجربه بهتر دانشجویی</p>
    <div className="welcome-footer-links">
      <a className="welcome-social-btn" href="https://t.me/computer403uni" target="_blank" rel="noopener" aria-label="تلگرام">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 4 3 11l6 2.4M21 4 15 20l-6-6.6M21 4 9 13.4"></path></svg>
      </a>
      <a className="welcome-social-btn" rel="noopener" aria-label="اینستاگرام" aria-disabled="true" title="نشانی اینستاگرام هنوز ثبت نشده است">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"></circle></svg>
      </a>
    </div>
  </footer>

</>}</div></>;
}
