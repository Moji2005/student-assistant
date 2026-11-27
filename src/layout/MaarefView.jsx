export default function MaarefView(props) {
  return <><section id="view-maaref" className="view" {...props.bind?.["view-maaref"]}>
    <div className="planner-mode-switch" id="maarefModeSwitch" {...props.bind?.["maarefModeSwitch"]}>{props.content?.["maarefModeSwitch"] ?? <>
      <button className="mode-btn active" data-maaref-mode="rules" aria-pressed="true" {...props.action?.("maaref-mode","rules")}>📜 قوانین</button>
      <button className="mode-btn" data-maaref-mode="offers" aria-pressed="false" {...props.action?.("maaref-mode","offers")}>📚 دروس ارائه شده</button>
    </>}</div>
    <div id="maaref-panel-rules" className="planner-mode-panel active" {...props.bind?.["maaref-panel-rules"]}>{props.content?.["maaref-panel-rules"] ?? <>
      <div id="maarefRulesWrap" {...props.bind?.["maarefRulesWrap"]}>{props.content?.["maarefRulesWrap"] ?? <></>}</div>
    </>}</div>
    <div id="maaref-panel-offers" className="planner-mode-panel" {...props.bind?.["maaref-panel-offers"]}>{props.content?.["maaref-panel-offers"] ?? <>
      <div className="search-total-hint" id="maarefOffersHint" {...props.bind?.["maarefOffersHint"]}>{props.content?.["maarefOffersHint"] ?? <></>}</div>
      <div id="maarefOffersWrap" {...props.bind?.["maarefOffersWrap"]}>{props.content?.["maarefOffersWrap"] ?? <></>}</div>
    </>}</div>
  </section></>;
}
