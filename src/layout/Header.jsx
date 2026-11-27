export default function Header(props) {
  return <><header className="top">
  <div className="brand-row">
    <div className="brand-id">
      <img id="headerRobot" alt="" width="46" height="46" decoding="async" draggable="false" src="./media/asset-0ffd29cbd922.png" {...props.bind?.["headerRobot"]} />
      <div className="titles">
        <h1>دستیار دانشجویی هوشمند دانشگاه آزاد</h1>
        <div className="subtitle">همراه دانشجو در مسیر دانشگاه</div>
      </div>
    </div>
    <div className="header-actions">
      <button className="header-icon-btn" id="installAppHeaderBtn" title="افزودن به صفحه اصلی" aria-label="افزودن به صفحه اصلی" {...props.bind?.["installAppHeaderBtn"]}>{props.content?.["installAppHeaderBtn"] ?? <><svg className="add-home-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.2v7.4M8.8 7.6l3.2 3.2 3.2-3.2"></path><path d="M3.2 13.2 4.7 18a2 2 0 0 0 1.9 1.4h10.8a2 2 0 0 0 1.9-1.4l1.5-4.8h-5.2l-1.2 2.1H9.6l-1.2-2.1z"></path></svg></>}</button>
      <button className="theme-toggle" id="themeToggle" title="تغییر پوسته" aria-label="تغییر پوسته روشن/تیره" {...props.bind?.["themeToggle"]}>{props.content?.["themeToggle"] ?? <></>}</button>
      <button className="header-icon-btn" id="headerMoreBtn" title="بیشتر" aria-label="بیشتر" type="button" {...props.bind?.["headerMoreBtn"]}>{props.content?.["headerMoreBtn"] ?? <><svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="19" cy="12" r="2"></circle></svg></>}</button>
    </div>
  </div>
  <div className="header-sel-row" id="headerSelRow" style={{"display": "none"}} {...props.bind?.["headerSelRow"]}>{props.content?.["headerSelRow"] ?? <>
    <div className="header-selection" id="headerSelection" {...props.bind?.["headerSelection"]}>{props.content?.["headerSelection"] ?? <><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg><span className="hs-text">{props.label}</span><button type="button" className="hs-change" id="resetGateHeaderBtn" title="تغییر دانشگاه / رشته" aria-label="تغییر دانشگاه / رشته" {...props.bind?.["resetGateHeaderBtn"]}>{props.content?.["resetGateHeaderBtn"] ?? <><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"></path><path d="M3 21v-5h5"></path><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"></path><path d="M21 3v5h-5"></path></svg><span>تغییر</span></>}</button></>}</div>
  </>}</div>
  <nav className="tabs">
    <span className="tab-indicator" id="tabIndicator" {...props.bind?.["tabIndicator"]}>{props.content?.["tabIndicator"] ?? <></>}</span>
    <button data-tab="enroll" className="active" {...props.action?.("tab","enroll")}>🎓 انتخاب واحد</button>
    <button data-tab="maaref" {...props.action?.("tab","maaref")}>🕌 دروس معارف</button>
    <button data-tab="classfinder" {...props.action?.("tab","classfinder")}>📍 کلاس‌یاب</button>
    <button data-tab="chart" {...props.action?.("tab","chart")}>📚 چارت رسمی</button>
    <button data-tab="evaluation" {...props.action?.("tab","evaluation")}>⭐ ارزشیابی اساتید</button>
    <button data-tab="timer" {...props.action?.("tab","timer")}>⏱️ تایمر انتخاب واحد</button>
    <button data-tab="about" hidden style={{"display": "none"}} tabIndex="-1" aria-hidden="true" {...props.action?.("tab","about")}>⋯ بیشتر</button>
  </nav>
  <div className="gradient-bar"></div>
</header></>;
}
