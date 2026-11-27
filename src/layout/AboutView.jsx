export default function AboutView(props) {
  return <><section id="view-about" className="view" {...props.bind?.["view-about"]}>
    <div className="about-hero">
      <img src="./media/asset-c59272b5b59d.png" alt="لوگوی Computer403Uni" />
      <div>
        <h2>Computer403Uni</h2>
        <p>گروه مهندسی کامپیوتر و فناوری اطلاعات · واحد شهرقدس</p>
      </div>
    </div>

    <div className="about-card">
      <h3><span className="about-card-icon">📘</span>درباره این سامانه</h3>
      <p>این سامانه توسط جمعی از دانشجویان گروه مهندسی کامپیوتر واحد شهرقدس طراحی و توسعه داده شده است.<br />هدف اصلی، کمک به دانشجویان برای <span className="hl">انتخاب واحدی آگاهانه‌تر و بدون تداخل</span> است.</p>
      <p>تمام اطلاعات دروس، اساتید و زمان‌بندی کلاس‌ها و امتحانات <span className="hl">به‌صورت کامل آفلاین</span> درون همین فایل ذخیره شده است.<br />بدون نیاز به اتصال اینترنت در دسترس شماست.</p>
    </div>

    <div className="about-card">
      <h3><span className="about-card-icon">✨</span>امکانات</h3>
      <ul>
        <li><span className="hl">جستجوی هوشمند</span> در نام درس، استاد و کد ارائه</li>
        <li>مشاهده برنامه هفتگی به تفکیک روز</li>
        <li>برنامه‌ساز شخصی با <span className="hl">تشخیص خودکار تداخل</span> کلاس‌ها</li>
        <li>هشدار تداخل زمان امتحانات بین دروس انتخابی</li>
      </ul>
    </div>

    <div className="about-card">
      <h3><span className="about-card-icon">⚠️</span>نکته مهم</h3>
      <p>این ابزار به‌صورت مستقل و غیررسمی توسعه داده شده و <span className="hl">جایگزین سامانه آموزشیار دانشگاه نیست</span>.<br />پیش از ثبت‌نام نهایی، حتماً اطلاعات را با سامانه رسمی دانشگاه مطابقت دهید.</p>
    </div>

    <div className="about-card">
      <h3><span className="about-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8.2" r="3.2"></circle><path d="M2.8 19.5c.7-3.2 3.2-5 6.2-5s5.5 1.8 6.2 5"></path><path d="M16 5.3a3.2 3.2 0 0 1 0 5.8M18.2 14.8c1.7.7 2.8 2.2 3.2 4.7"></path></svg></span>تیم ما</h3>
      <p>این پروژه با همکاری دانشجویان زیر طراحی و توسعه یافته است:</p>

      <div className="team-lead-card">
        <span className="team-lead-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span>
        <div className="team-lead-info">
          <span className="team-lead-name">محراب جعفری و مجتبی جعفری</span>
          <span className="team-lead-role"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"></path></svg> توسعه‌دهنده ارشد و مدیر پروژه</span>
        </div>
      </div>

      <div className="team-grid">
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">امیرعباس برزویی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">مهدیس حضرتی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">ابولفضل بهروز خندان</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">محمد امین خمامی‌زاده</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">ابولفضل خالقی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">سارا عباسی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">محدثه مولایی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">پارسا رنجبر</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">حنانه میعادی</span></div>
        <div className="team-card"><span className="team-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.6"></circle><path d="M4.8 20.2c.9-3.7 3.9-5.7 7.2-5.7s6.3 2 7.2 5.7"></path></svg></span><span className="team-name">بیتا چهری</span></div>
      </div>
    </div>

    <div className="about-card">
      <h3><span className="about-card-icon">📢</span>کانال ما</h3>
      <p>برای اطلاع از بروزرسانی‌های بعدی و سایر ابزارهای آموزشی،<br />به <span className="hl">کانال تلگرام ما</span> بپیوندید.</p>
      <a className="channel-btn" href="https://t.me/computer403uni" target="_blank" rel="noopener">
        عضویت در کانال @computer403uni
      </a>
      <div className="about-meta" style={{"marginTop": "14px"}}>
        <span>نسخه: 2.8.0</span>
        <span>آخرین بروزرسانی داده‌ها: بامداد ۳۰ مرداد‌ماه</span>
      </div>
    </div>
  </section></>;
}
