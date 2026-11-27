export default function ClassfinderView(props) {
  return <><section id="view-classfinder" className="view" {...props.bind?.["view-classfinder"]}>
    <div className="search-total-hint">جستجو بر اساس کد ارائه، نام درس یا نام استاد</div>
    <div className="search-box">
      <input type="text" id="classFinderInput" placeholder="کد ارائه، نام درس یا استاد را وارد کنید..." {...props.bind?.["classFinderInput"]} />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>
    </div>
    <div id="classFinderResults" {...props.bind?.["classFinderResults"]}>{props.content?.["classFinderResults"] ?? <></>}</div>
  </section></>;
}
