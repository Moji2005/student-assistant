export default function Footer(props) {
  return <><footer className="bottom" id="mainFooter" {...props.bind?.["mainFooter"]}>
  <img src="./media/asset-c59272b5b59d.png" alt="لوگو" />
  <span className="fname">ساخته شده توسط جمعی از گروه مهندسی کامپیوتر · واحد شهرقدس</span>
  <div className="fsocial">
    <a className="fsocial-btn" href="https://t.me/computer403uni" target="_blank" rel="noopener" aria-label="تلگرام">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 4 3 11l6 2.4M21 4 15 20l-6-6.6M21 4 9 13.4"></path></svg>
      تلگرام
    </a>
    <a className="fsocial-btn" rel="noopener" aria-label="اینستاگرام" aria-disabled="true" title="نشانی اینستاگرام هنوز ثبت نشده است">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"></circle></svg>
      اینستاگرام
    </a>
  </div>
  <div className="fdivider"></div>
  <div className="fmeta">آخرین بروزرسانی داده‌ها: بامداد ۳۰ مرداد‌ماه</div>
  <div className="fcopyright">تمام داده‌ها آفلاین است</div>
</footer></>;
}
