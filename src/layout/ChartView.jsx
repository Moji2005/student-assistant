export default function ChartView(props) {
  return <><section id="view-chart" className="view" {...props.bind?.["view-chart"]}>
    <div className="planner-summary">
      <h2>چارت رسمی آموزشی</h2>
      <p id="chartIntroText" {...props.bind?.["chartIntroText"]}>{props.content?.["chartIntroText"] ?? <>مهندسی کامپیوتر (کارشناسی پیوسته - نرم‌افزار)، واحد شهرقدس، ورودی‌های ۴۰۳ و بعد از آن.</>}</p>
      <div className="chart-version-picker" id="chartVersionPicker" role="tablist" style={{"display": "none"}} {...props.bind?.["chartVersionPicker"]}>{props.content?.["chartVersionPicker"] ?? <></>}</div>
    </div>

    <div className="chart-note">
      منبع این بخش، <span className="hl">چارت رسمی PDF دانشگاه</span> است.<br />
      برنامهٔ ترمی «پیشنهادی» است و طبق قوانین پیش‌نیاز/هم‌نیاز قابل جابجایی است.<br />
      برای اطمینان کامل، با نسخهٔ اصلی PDF یا مشاور آموزشی خودتان تطبیق دهید.
    </div>

    <div className="chart-mode-switch">
      <button className="chart-mode-btn active" data-chart-mode="summary" {...props.action?.("chart-mode","summary")}><span className="cmb-icon">📊</span>خلاصه</button>
      <button className="chart-mode-btn" data-chart-mode="terms" {...props.action?.("chart-mode","terms")}><span className="cmb-icon">🗓️</span>برنامه ترمی</button>
      <button className="chart-mode-btn" data-chart-mode="tables" {...props.action?.("chart-mode","tables")}><span className="cmb-icon">📖</span>جداول دروس</button>
      <button className="chart-mode-btn" data-chart-mode="graph" {...props.action?.("chart-mode","graph")}><span className="cmb-icon">🕸️</span>نقشه پیش‌نیاز</button>
      <button className="chart-mode-btn" data-chart-mode="rules" {...props.action?.("chart-mode","rules")}><span className="cmb-icon">⚖️</span>قوانین</button>
    </div>

    <div id="chart-panel-summary" className="chart-mode-panel active" {...props.bind?.["chart-panel-summary"]}>{props.content?.["chart-panel-summary"] ?? <>
      <div className="suggest-card open">
        <div className="suggest-card-head" data-chart-toggle="summary" {...props.action?.("chart-toggle","summary")}>
          <h3>خلاصهٔ واحدهای دوره</h3>
          <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m6 9 6 6 6-6"></path></svg>
        </div>
        <div className="suggest-card-body">
          <table className="timer-entry-table chart-summary-table">
            <thead><tr><th>دسته</th><th>واحد</th></tr></thead>
            <tbody id="chartSummaryBody" {...props.bind?.["chartSummaryBody"]}>{props.content?.["chartSummaryBody"] ?? <></>}</tbody>
          </table>
        </div>
      </div>
    </>}</div>

    <div id="chart-panel-terms" className="chart-mode-panel" {...props.bind?.["chart-panel-terms"]}>{props.content?.["chart-panel-terms"] ?? <>
      <div id="chartTermsWrap" {...props.bind?.["chartTermsWrap"]}>{props.content?.["chartTermsWrap"] ?? <></>}</div>
    </>}</div>

    <div id="chart-panel-tables" className="chart-mode-panel" {...props.bind?.["chart-panel-tables"]}>{props.content?.["chart-panel-tables"] ?? <>
      <div id="chartTablesWrap" {...props.bind?.["chartTablesWrap"]}>{props.content?.["chartTablesWrap"] ?? <></>}</div>
    </>}</div>

    <div id="chart-panel-graph" className="chart-mode-panel" {...props.bind?.["chart-panel-graph"]}>{props.content?.["chart-panel-graph"] ?? <>
      <div className="graph-picker-card">
        <label htmlFor="graphCourseSelect">درس را انتخاب کن:</label>
        <select id="graphCourseSelect" className="suggest-filter" {...props.bind?.["graphCourseSelect"]}>{props.content?.["graphCourseSelect"] ?? <></>}</select>
      </div>
      <div id="graphWrap" {...props.bind?.["graphWrap"]}>{props.content?.["graphWrap"] ?? <></>}</div>
    </>}</div>

    <div id="chart-panel-rules" className="chart-mode-panel" {...props.bind?.["chart-panel-rules"]}>{props.content?.["chart-panel-rules"] ?? <>
      <div id="chartRulesWrap" {...props.bind?.["chartRulesWrap"]}>{props.content?.["chartRulesWrap"] ?? <></>}</div>
    </>}</div>
  </section></>;
}
