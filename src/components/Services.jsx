import { useMemo, useState } from "react";
import { DEVICES, SERVICES, SLOTS } from "../data";
import { copyText, fa, toEn } from "../utils";

export default function Services({ toast }) {
  const [svc, setSvc] = useState("install");
  const [dev, setDev] = useState(DEVICES[0]);
  const days = useMemo(() => {
    const f = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long", day: "numeric", month: "long" });
    const out = [];
    for (let i = 1; out.length < 6; i++) {
      const d = new Date(Date.now() + i * 864e5);
      if (d.getDay() !== 5) out.push(f.format(d));
    }
    return out;
  }, []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errs, setErrs] = useState({});
  const [done, setDone] = useState(null);
  const s = SERVICES.find((x) => x.id === svc);

  function submit(ev) {
    ev.preventDefault();
    const er = {};
    if (name.trim().length < 2) er.name = "نام را وارد کنید.";
    if (!/^(09\d{9}|0\d{10})$/.test(toEn(phone).replace(/\D/g, ""))) er.phone = "شماره‌ی تماس معتبر نیست. مثال: ۰۹۱۲۱۲۳۴۵۶۷";
    setErrs(er);
    if (Object.keys(er).length) return;
    const code = "R-" + fa(Math.floor(10000 + Math.random() * 89999));
    setDone({ code, text: `رزرو ${code}\nخدمت: ${s.t}\nدستگاه: ${dev}\nزمان: ${days[day]}، ساعت ${SLOTS[slot]}\nنام: ${name.trim()}\nتلفن: ${phone}` });
  }

  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>نصب، سرویس و رزرو نوبت</h2>
            <p>بعد از خرید هم کنارتون هستیم. زمان مناسب رو انتخاب کنید.</p>
          </div>
        </div>
        <div className="svc-wrap">
          <div className="svc-list">
            {SERVICES.map((x) => (
              <button key={x.id} type="button" className="svc" aria-pressed={svc === x.id} onClick={() => { setSvc(x.id); setDone(null); }}>
                <b>{x.t}</b>
                <em>{x.p ? "از " + fa(x.p) + " تومان" : "رایگان"}</em>
                <span>{x.d}</span>
              </button>
            ))}
          </div>
          <form className="book" onSubmit={submit} noValidate>
            <h3>رزرو: {s.t}</h3>
            <div className="field"><span className="lbl">نوع دستگاه</span>
              <div className="opts">{DEVICES.map((x) => <button key={x} type="button" className="opt" aria-pressed={dev === x} onClick={() => setDev(x)}>{x}</button>)}</div>
            </div>
            <div className="field"><span className="lbl">روز</span>
              <div className="opts">{days.map((x, i) => <button key={x} type="button" className="opt" aria-pressed={day === i} onClick={() => setDay(i)}>{x}</button>)}</div>
            </div>
            <div className="field"><span className="lbl">ساعت</span>
              <div className="opts">{SLOTS.map((x, i) => <button key={x} type="button" className="opt" aria-pressed={slot === i} onClick={() => setSlot(i)}>{x}</button>)}</div>
            </div>
            <div className="two">
              <div className="field">
                <label htmlFor="bk-name">نام و نام خانوادگی</label>
                <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                <span className="err">{errs.name || ""}</span>
              </div>
              <div className="field">
                <label htmlFor="bk-phone">شماره‌ی تماس</label>
                <input id="bk-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" />
                <span className="err">{errs.phone || ""}</span>
              </div>
            </div>
            <button type="submit" className="btn">ثبت درخواست رزرو</button>
            {done ? (
              <div className="ok" role="status">
                <b>درخواست {done.code} آماده شد.</b>
                <span>این پروژه سرور ندارد و درخواست جایی ارسال نمی‌شه. متن زیر را برای تایید در تلگرام یا با تلفن به فروشگاه بدید.</span>
                <pre>{done.text}</pre>
                <div className="row">
                  <button type="button" className="btn alt sm" onClick={() => copyText(done.text, () => toast("متن رزرو کپی شد"), () => toast("متن را انتخاب و کپی کنید"))}>کپی متن رزرو</button>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
