export default function PlannerView(props) {
  return <><section id="view-planner" className="view" {...props.bind?.["view-planner"]}>
    <div className="planner-mode-switch">
      <button className="mode-btn" data-mode="manual" {...props.action?.("mode","manual")}>📝 دستی<span className="count" id="plannerCount" {...props.bind?.["plannerCount"]}>{props.content?.["plannerCount"] ?? <></>}</span></button>
      <button className="mode-btn active" data-mode="auto" {...props.action?.("mode","auto")}>✨ خودکار<span className="count" id="suggestCount" {...props.bind?.["suggestCount"]}>{props.content?.["suggestCount"] ?? <></>}</span></button>
    </div>

    <div id="panel-manual" className="planner-mode-panel" {...props.bind?.["panel-manual"]}>{props.content?.["panel-manual"] ?? <>
      <div className="planner-summary">
        <h2>برنامه شخصی من</h2>
        <p id="plannerSummaryText" {...props.bind?.["plannerSummaryText"]}>{props.content?.["plannerSummaryText"] ?? <>هنوز درسی به برنامه شخصی خود اضافه نکرده‌اید.</>}</p>
      </div>
      <div className="export-bar">
        <button type="button" className="export-btn" id="exportImageBtn" {...props.bind?.["exportImageBtn"]}>{props.content?.["exportImageBtn"] ?? <>🗂️ دانلود جدول برنامه</>}</button>
        <button type="button" className="export-btn" id="exportPdfBtn" {...props.bind?.["exportPdfBtn"]}>{props.content?.["exportPdfBtn"] ?? <>📄 دانلود PDF</>}</button>
      </div>
      <div className="friends-card" id="friendsCard" {...props.bind?.["friendsCard"]}>{props.content?.["friendsCard"] ?? <>
        <div className="friends-head">
          <h3>برنامهٔ دوستان</h3>
          <p>کد برنامه‌ات را برای دوستانت بفرست؛ کد دوستت را وارد کن تا کلاس‌هایش با اسمش کنار برنامهٔ تو دیده شود.</p>
        </div>
        <div className="friends-actions">
          <button type="button" className="export-btn" id="shareMyPlanBtn" {...props.bind?.["shareMyPlanBtn"]}>{props.content?.["shareMyPlanBtn"] ?? <>🔗 کد برنامهٔ من</>}</button>
          <button type="button" className="export-btn" id="addFriendBtn" {...props.bind?.["addFriendBtn"]}>{props.content?.["addFriendBtn"] ?? <>👥 افزودن کد دوست</>}</button>
        </div>
        <div id="friendsList" {...props.bind?.["friendsList"]}>{props.content?.["friendsList"] ?? <></>}</div>
        <div className="friends-week" id="friendsWeek" hidden {...props.bind?.["friendsWeek"]}>{props.content?.["friendsWeek"] ?? <>
          <div className="fw-head"><h4>جدول هفتگی</h4><span className="fw-sub" id="fwSub" {...props.bind?.["fwSub"]}>{props.content?.["fwSub"] ?? <></>}</span></div>
          <canvas id="fwCanvas" className="fw-canvas" aria-label="جدول هفتگی مشترک؛ برای بزرگ‌نمایی لمس کن" {...props.bind?.["fwCanvas"]}>{props.content?.["fwCanvas"] ?? <></>}</canvas>
          <div className="fw-empty" id="fwEmpty" hidden {...props.bind?.["fwEmpty"]}>{props.content?.["fwEmpty"] ?? <>همهٔ برنامه‌ها مخفی‌اند یا کلاسِ دارای ساعت ندارند. با دکمهٔ چشم یکی را نمایش بده.</>}</div>
          <div className="friends-actions fw-actions">
            <button type="button" className="export-btn" id="fwImgBtn" {...props.bind?.["fwImgBtn"]}>{props.content?.["fwImgBtn"] ?? <>🗂️ دانلود تصویر جدول</>}</button>
            <button type="button" className="export-btn" id="fwPdfBtn" {...props.bind?.["fwPdfBtn"]}>{props.content?.["fwPdfBtn"] ?? <>📄 دانلود PDF</>}</button>
          </div>
          <button type="button" className="fw-zoom-btn" id="fwZoomBtn" {...props.bind?.["fwZoomBtn"]}>{props.content?.["fwZoomBtn"] ?? <>🔍 نمایش بزرگ‌تر</>}</button>
        </>}</div>
      </>}</div>
      <div id="plannerConflicts" {...props.bind?.["plannerConflicts"]}>{props.content?.["plannerConflicts"] ?? <></>}</div>
      <div id="plannerExamList" {...props.bind?.["plannerExamList"]}>{props.content?.["plannerExamList"] ?? <></>}</div>
      <div id="plannerResults" {...props.bind?.["plannerResults"]}>{props.content?.["plannerResults"] ?? <></>}</div>
    </>}</div>

    <div id="panel-auto" className="planner-mode-panel" {...props.bind?.["panel-auto"]}>{props.content?.["panel-auto"] ?? <>
      <div className="optimizer-shell">
        <div className="suggest-card">
          <div className="suggest-card-head" id="passedToggle" {...props.bind?.["passedToggle"]}>{props.content?.["passedToggle"] ?? <>
            <h3>۱) انتخاب دروس گذرانده <span className="sub" id="passedCountLabel" {...props.bind?.["passedCountLabel"]}>{props.content?.["passedCountLabel"] ?? <>۰ درس انتخاب شده</>}</span></h3>
            <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m6 9 6 6 6-6"></path></svg>
          </>}</div>
          <div className="suggest-card-body" id="passedListWrap" {...props.bind?.["passedListWrap"]}>{props.content?.["passedListWrap"] ?? <>
            <input type="text" id="passedFilter" placeholder="جستجوی نام درس برای علامت زدن..." className="suggest-filter" {...props.bind?.["passedFilter"]} />
            <div id="passedList" className="passed-grid" {...props.bind?.["passedList"]}>{props.content?.["passedList"] ?? <></>}</div>
          </>}</div>
        </div>

        <div id="autoStage2" className="auto-stage" {...props.bind?.["autoStage2"]}>{props.content?.["autoStage2"] ?? <>
          <div className="suggest-section-title">۲) دروس قابل اخذ این ترم <span id="eligibleCount" style={{"fontSize": "11px", "color": "var(--muted)", "fontWeight": "600", "marginInlineStart": "auto"}} {...props.bind?.["eligibleCount"]}>{props.content?.["eligibleCount"] ?? <></>}</span></div>
          <div id="eligibleResults" {...props.bind?.["eligibleResults"]}>{props.content?.["eligibleResults"] ?? <></>}</div>

          <div className="suggest-card locked-wrap" id="lockedWrap" style={{"display": "none"}} {...props.bind?.["lockedWrap"]}>{props.content?.["lockedWrap"] ?? <>
            <div className="suggest-card-head" id="lockedToggle" {...props.bind?.["lockedToggle"]}>{props.content?.["lockedToggle"] ?? <>
              <h3>دروس دارای پیش‌نیاز نگذرانده <span className="sub" id="lockedCountLabel" {...props.bind?.["lockedCountLabel"]}>{props.content?.["lockedCountLabel"] ?? <></>}</span></h3>
              <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m6 9 6 6 6-6"></path></svg>
            </>}</div>
            <div className="suggest-card-body" id="lockedResults" {...props.bind?.["lockedResults"]}>{props.content?.["lockedResults"] ?? <></>}</div>
          </>}</div>

          <button type="button" className="planner-next-btn" id="passedNextManual" {...props.bind?.["passedNextManual"]}>{props.content?.["passedNextManual"] ?? <>۳) رفتن به موتور جستجوی هوشمند و بهینه‌ساز ↓</>}</button>
        </>}</div>

        <div id="autoStage3" className="auto-stage" {...props.bind?.["autoStage3"]}>{props.content?.["autoStage3"] ?? <>
          <div className="optimizer-hero">
            <span className="optimizer-kicker">✨ موتور جستجوی هوشمند</span>
            <h2>۳) موتور جستجوی هوشمند و بهینه‌ساز</h2>
            <p>بر اساس دروسی که بالا مشخص کردید، موتور هوشمند <span className="hl">دروس قابل اخذ این ترم</span> را بررسی کرده و طبق معیارهای زیر، بهترین ترکیب‌های ممکن را برایتان می‌سازد.</p>
            <div className="optimizer-steps">
              <span className="optimizer-step"><b>۱</b> بدون تداخل کلاس و امتحان</span>
              <span className="optimizer-step"><b>۲</b> واحد بیشتر</span>
              <span className="optimizer-step"><b>۳</b> روز حضور کمتر</span>
              <span className="optimizer-step"><b>۴</b> روز آزاد بیشتر</span>
            </div>
          </div>

          <div className="optimizer-panel" id="optimizerPanel" {...props.bind?.["optimizerPanel"]}>{props.content?.["optimizerPanel"] ?? <>
            <div className="optimizer-panel-title">
              <h3>تنظیمات بهینه‌سازی</h3>
              <span>سیستم از این معیارها برای رتبه‌بندی استفاده می‌کند</span>
            </div>
            <div className="optimizer-grid">
              <div className="optimizer-field"><label htmlFor="optMinUnits">حداقل واحد</label><input id="optMinUnits" type="number" min="1" max="30" step="0.5" defaultValue="14" {...props.bind?.["optMinUnits"]} /></div>
              <div className="optimizer-field"><label htmlFor="optMaxUnits">حداکثر واحد</label><input id="optMaxUnits" type="number" min="1" max="30" step="0.5" defaultValue="20" {...props.bind?.["optMaxUnits"]} /></div>
              <div className="optimizer-field"><label htmlFor="optMaxDays">حداکثر روز کلاس</label><input id="optMaxDays" type="number" min="1" max="6" step="1" defaultValue="5" {...props.bind?.["optMaxDays"]} /></div>
            </div>
            <div className="optimizer-actions">
              <button className="optimizer-btn" id="runOptimizer" {...props.bind?.["runOptimizer"]}>{props.content?.["runOptimizer"] ?? <>✨ ساخت بهترین برنامه‌ها</>}</button>
              <span className="optimizer-hint">اولویت: بدون تداخل کلاس و امتحان → واحد بیشتر → روز حضور کمتر → روز آزاد بیشتر</span>
            </div>
          </>}</div>

          <div className="optimizer-toolbar">
            <div id="optimizerStatus" className="optimizer-status" {...props.bind?.["optimizerStatus"]}>{props.content?.["optimizerStatus"] ?? <></>}</div>
            <div className="optimizer-sort-note" id="optimizerSortNote" {...props.bind?.["optimizerSortNote"]}>{props.content?.["optimizerSortNote"] ?? <>همه پیشنهادهای معتبر نمایش داده می‌شود</>}</div>
          </div>
          <div id="optimizerResults" {...props.bind?.["optimizerResults"]}>{props.content?.["optimizerResults"] ?? <></>}</div>
        </>}</div>
      </div>
    </>}</div>
  </section></>;
}
