export default function EvaluationView(props) {
  return <><section id="view-evaluation" className="view" {...props.bind?.["view-evaluation"]}>
    <div className="search-box">
      <input type="text" id="evalSearch" placeholder="نام استاد یا درس را جستجو کنید..." autoComplete="off" {...props.bind?.["evalSearch"]} />
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>
    </div>
    <div className="search-meta"><span id="evalMeta" {...props.bind?.["evalMeta"]}>{props.content?.["evalMeta"] ?? <></>}</span><button className="clear-btn" id="evalClear" style={{"display": "none"}} {...props.bind?.["evalClear"]}>{props.content?.["evalClear"] ?? <>پاک‌کردن جستجو</>}</button></div>
    <div id="evalList" {...props.bind?.["evalList"]}>{props.content?.["evalList"] ?? <></>}</div>
    <p className="eval-note">فهرست اساتید از ارائه‌های همین واحد ساخته شده است. نظر و امتیاز شما فقط در مرورگر همین دستگاه ذخیره می‌شود و برای دیگران ارسال نمی‌شود.</p>
  </section></>;
}
