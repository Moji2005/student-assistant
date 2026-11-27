export default function EnrollNav(props) {
  return <><div className="enroll-subnav show" id="enrollSubnav" {...props.bind?.["enrollSubnav"]}>{props.content?.["enrollSubnav"] ?? <>
    <button className="mode-btn active" data-subtab="search" {...props.action?.("subtab","search")}>🔍 جستجو</button>
    <button className="mode-btn" data-subtab="planner" {...props.action?.("subtab","planner")}>📝 برنامه‌ساز<span className="count" id="plannerNavCount" {...props.bind?.["plannerNavCount"]}>{props.content?.["plannerNavCount"] ?? <></>}</span></button>
  </>}</div></>;
}
