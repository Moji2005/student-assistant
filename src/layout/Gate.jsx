export default function Gate(props) {
  return <><div id="gateScreen" className="gate-screen" style={{"display": "none"}} {...props.bind?.["gateScreen"]}>{props.content?.["gateScreen"] ?? <>
  <div className="gate-card">
    <img className="gate-logo" width="72" height="72" decoding="async" draggable="false" alt="دستیار دانشجویی" src="./media/asset-0ffd29cbd922.png" />
    <h1 className="gate-title"><span className="gate-line gate-line-1">دستیار دانشجویی هوشمند</span><span className="gate-line gate-line-2">دانــشــگـاه آزاد اسلامــی</span></h1>
    <p className="gate-sub"><span className="gate-line">برای مشاهده برنامه</span><span className="gate-line">ابتدا <span className="hl">دانشگاه و رشته</span> خود را انتخاب کنید</span></p>

    <div className="gate-progress" id="gateProgress" {...props.bind?.["gateProgress"]}>{props.content?.["gateProgress"] ?? <><span></span><span></span></>}</div>

    <div className="gate-step" id="gateStepUni" {...props.bind?.["gateStepUni"]}>{props.content?.["gateStepUni"] ?? <>
      <div className="gate-step-label"><span className="gate-step-num">۱</span> انتخاب دانشگاه</div>
      <div className="gate-options" id="gateUniOptions" {...props.bind?.["gateUniOptions"]}>{props.content?.["gateUniOptions"] ?? <></>}</div>
    </>}</div>

    <div className="gate-step gate-step-locked" id="gateStepMajor" {...props.bind?.["gateStepMajor"]}>{props.content?.["gateStepMajor"] ?? <>
      <div className="gate-step-label"><span className="gate-step-num">۲</span> انتخاب رشته</div>
      <div className="gate-options" id="gateMajorOptions" {...props.bind?.["gateMajorOptions"]}>{props.content?.["gateMajorOptions"] ?? <></>}</div>
    </>}</div>

    <button className="gate-continue" id="gateContinueBtn" disabled {...props.bind?.["gateContinueBtn"]}>{props.content?.["gateContinueBtn"] ?? <>ورود به برنامه</>}</button>
    <p className="gate-note">همراه دانشجو در مسیر دانشگاه</p>
  </div>
</>}</div></>;
}
