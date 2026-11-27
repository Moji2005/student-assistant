export default function TimerView(props) {
  return <><section id="view-timer" className="view" {...props.bind?.["view-timer"]}>
    <div className="timer-hero-title">
      <span className="timer-hero-icon">⏳</span>
      <div>
        <h2>تایمر انتخاب واحد</h2>
        <p>ساعت لحظه‌ای ایران و شمارش معکوس تا شروع ثبت‌نام</p>
      </div>
    </div>

    <div className="timer-clock-card">
      <div className="timer-clock-glow"></div>
      <div className="timer-clock-label">ساعت به وقت ایران (تهران)</div>
      <div className="timer-clock" id="timerClock" {...props.bind?.["timerClock"]}>{props.content?.["timerClock"] ?? <>--:--:--</>}</div>
      <div className="timer-date" id="timerDate" {...props.bind?.["timerDate"]}>{props.content?.["timerDate"] ?? <>—</>}</div>
    </div>

    <div className="timer-count-card">
      <div className="timer-count-label">⏱️ زمان باقی‌مانده تا انتخاب واحد</div>
      <div className="timer-count-grid" id="timerCountdown" {...props.bind?.["timerCountdown"]}>{props.content?.["timerCountdown"] ?? <>
        <div className="timer-count-box"><span className="timer-count-num" id="tdDays" {...props.bind?.["tdDays"]}>{props.content?.["tdDays"] ?? <>۰۰</>}</span><span className="timer-count-unit">روز</span></div>
        <div className="timer-count-sep">:</div>
        <div className="timer-count-box"><span className="timer-count-num" id="tdHours" {...props.bind?.["tdHours"]}>{props.content?.["tdHours"] ?? <>۰۰</>}</span><span className="timer-count-unit">ساعت</span></div>
        <div className="timer-count-sep">:</div>
        <div className="timer-count-box"><span className="timer-count-num" id="tdMinutes" {...props.bind?.["tdMinutes"]}>{props.content?.["tdMinutes"] ?? <>۰۰</>}</span><span className="timer-count-unit">دقیقه</span></div>
        <div className="timer-count-sep">:</div>
        <div className="timer-count-box pulse"><span className="timer-count-num" id="tdSeconds" {...props.bind?.["tdSeconds"]}>{props.content?.["tdSeconds"] ?? <>۰۰</>}</span><span className="timer-count-unit">ثانیه</span></div>
      </>}</div>
      <div className="timer-target-info" id="timerTargetInfo" {...props.bind?.["timerTargetInfo"]}>{props.content?.["timerTargetInfo"] ?? <>تاریخ انتخاب واحد: —</>}</div>
    </div>

    <div className="timer-info-card">
      <div className="timer-info-title">ساعت انتخاب واحد به تفکیک ورودی</div>
      <table className="timer-entry-table">
        <thead>
          <tr><th>ورودی</th><th>بازه زمانی</th></tr>
        </thead>
        <tbody>
          <tr><td>۱۴۰۲ و ماقبل</td><td className="ltr-cell">۰۸:۰۰ – ۱۱:۳۰</td></tr>
          <tr><td>۱۴۰۳</td><td className="ltr-cell">۱۲:۰۰ – ۱۵:۳۰</td></tr>
          <tr><td>۱۴۰۴</td><td className="ltr-cell">۱۶:۰۰ – ۲۰:۰۰</td></tr>
        </tbody>
      </table>
      <div className="timer-info-hint">این بازه‌ها بر اساس اطلاعیه‌های قبلی دانشگاه است؛ حتماً با اطلاعیه رسمی ترم جاری تطبیق بده.</div>
    </div>

    <div className="timer-roadmap-card">
      <div className="timer-info-title">نقشه راه ترم بهمن</div>
      <div className="timer-roadmap">
        <div className="rm-item">
          <div className="rm-dot"></div>
          <div className="rm-body"><b>شروع کلاس‌ها</b><span>۹ اسفند</span></div>
        </div>
        <div className="rm-item">
          <div className="rm-dot"></div>
          <div className="rm-body"><b>حذف و اضافه</b><span>۹ تا ۱۴ اسفند</span></div>
        </div>
        <div className="rm-item">
          <div className="rm-dot"></div>
          <div className="rm-body"><b>میان‌ترم</b><span>۵ تا ۱۰ اردیبهشت</span></div>
        </div>
        <div className="rm-item">
          <div className="rm-dot"></div>
          <div className="rm-body"><b>امتحانات نهایی</b><span>۶ تا ۱۸ تیر</span></div>
        </div>
      </div>
    </div>

    <div className="notify-card">
      <p>🔔 با فعال‌کردن یادآوری، <span className="hl">یک روز مانده</span> و <span className="hl">یک ساعت مانده</span> به شروع انتخاب واحد در همین مرورگر بهت اطلاع می‌دیم.<br />(لازمه این صفحه باز یا در پس‌زمینه باشه)</p>
      <button type="button" className="notify-btn" id="notifyBtn" {...props.bind?.["notifyBtn"]}>{props.content?.["notifyBtn"] ?? <>فعال‌سازی یادآوری</>}</button>
    </div>

    <div className="timer-note">
      این زمان‌سنج بر اساس ساعت رسمی ایران (تهران) محاسبه می‌شود. تاریخ‌ها و بازه‌های این صفحه را از اطلاعیه رسمی دانشگاه پیگیری کنید؛ در صورت تغییر، در نسخه‌های بعدی به‌روزرسانی خواهد شد.
    </div>
  </section></>;
}
