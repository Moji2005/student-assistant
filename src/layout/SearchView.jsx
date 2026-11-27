export default function SearchView(props) {
  return <><section id="view-search" className="view active" {...props.bind?.["view-search"]}>
    <div className="search-total-hint" id="totalCount" {...props.bind?.["totalCount"]}>{props.content?.["totalCount"] ?? <></>}</div>

    <div className="planner-mode-switch" id="searchModeSwitch" {...props.bind?.["searchModeSwitch"]}>{props.content?.["searchModeSwitch"] ?? <>
      <button className="mode-btn active" data-searchmode="normal" {...props.action?.("searchmode","normal")}>🔍 جستجوی عادی</button>
      <button className="mode-btn" data-searchmode="byday" {...props.action?.("searchmode","byday")}>📅 جستجو بر اساس روز</button>
    </>}</div>

    <div id="searchPanelNormal" className="planner-mode-panel active" {...props.bind?.["searchPanelNormal"]}>{props.content?.["searchPanelNormal"] ?? <>
      <div className="search-box">
        <input type="text" id="searchInput" placeholder="نام درس، استاد یا کد را جستجو کنید..." {...props.bind?.["searchInput"]} />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>
      </div>
      <div className="search-meta">
        <span id="resultMeta" {...props.bind?.["resultMeta"]}>{props.content?.["resultMeta"] ?? <></>}</span>
        <button className="clear-btn" id="clearSearch" style={{"display": "none"}} {...props.bind?.["clearSearch"]}>{props.content?.["clearSearch"] ?? <>پاک‌کردن جستجو</>}</button>
      </div>
      <div id="searchResults" {...props.bind?.["searchResults"]}>{props.content?.["searchResults"] ?? <></>}</div>
    </>}</div>

    <div id="searchPanelByDay" className="planner-mode-panel" {...props.bind?.["searchPanelByDay"]}>{props.content?.["searchPanelByDay"] ?? <>
      <div className="day-pills" id="dayPills" {...props.bind?.["dayPills"]}>{props.content?.["dayPills"] ?? <></>}</div>
      <div id="weeklyResults" {...props.bind?.["weeklyResults"]}>{props.content?.["weeklyResults"] ?? <></>}</div>
    </>}</div>
  </section></>;
}
