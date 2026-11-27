export default function BottomNav(props) {
  return <><nav className="bottom-nav" id="bottomNav" {...props.bind?.["bottomNav"]}>
  <button data-tab="enroll" className="active" {...props.action?.("tab","enroll")}><span className="bn-icon">🎓</span>واحد<span className="count" id="plannerBnCount" {...props.bind?.["plannerBnCount"]}>{props.content?.["plannerBnCount"] ?? <></>}</span></button>
  <button data-tab="maaref" {...props.action?.("tab","maaref")}><span className="bn-icon">🕌</span>معارف</button>
  <button data-tab="classfinder" {...props.action?.("tab","classfinder")}><span className="bn-icon">📍</span>کلاس‌یاب</button>
  <button data-tab="chart" {...props.action?.("tab","chart")}><span className="bn-icon">📚</span>چارت</button>
  <button data-tab="evaluation" {...props.action?.("tab","evaluation")}><span className="bn-icon">⭐</span>اساتید</button>
  <button data-tab="timer" {...props.action?.("tab","timer")}><span className="bn-icon">⏱️</span>تایمر</button>
</nav></>;
}
