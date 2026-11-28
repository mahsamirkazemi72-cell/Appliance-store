import { useEffect, useRef, useState } from "react";
import { PRODUCTS, SHOP } from "../data";
import { fa } from "../utils";
import { scrollToId } from "../utils";
import { buildShowroom } from "../three/buildShowroom";

const DOTS = ["ورود", "یخچال", "شست‌وشو و آشپزخانه", "فریزر و سرمایش", "تلویزیون"];

/* The pinned 3D showroom. Scrolling through this section moves the camera. */
export default function Story({ goCat }) {
  const storyRef = useRef(null);
  const canvasRef = useRef(null);
  const api = useRef(null);
  const actRef = useRef(0);
  const ch0 = useRef(null), ch1 = useRef(null), ch2 = useRef(null), ch3 = useRef(null), ch4 = useRef(null);
  const [active, setActive] = useState(0);
  const [glOk, setGlOk] = useState(true);

  useEffect(() => {
    const chs = [ch0, ch1, ch2, ch3, ch4];
    function onProgress(s) {
      for (let i = 0; i < 5; i++) {
        const el = chs[i].current;
        if (!el) continue;
        const v = Math.min(1, Math.max(0, 1 - (Math.abs(s - i) - 0.16) * 3.2));
        el.style.opacity = v;
        el.style.transform = `translateY(${(1 - v) * 22}px)`;
        el.style.visibility = v < 0.02 ? "hidden" : "visible";
        el.style.pointerEvents = v > 0.6 ? "auto" : "none";
      }
      const near = Math.round(Math.min(4, Math.max(0, s)));
      if (near !== actRef.current) { actRef.current = near; setActive(near); }
    }
    const inst = buildShowroom(canvasRef.current, storyRef.current, onProgress);
    if (!inst) { setGlOk(false); return; }
    api.current = inst;
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load("120px Lalezar", SHOP.name), document.fonts.load("800 40px Vazirmatn", "لوازم")])
        .then(() => inst.redraw()).catch(() => {});
    }
    return () => inst.dispose();
  }, []);

  return (
    <section className="story" ref={storyRef} aria-label="گشت در شوروم">
      <div className="stage">
        <canvas ref={canvasRef} aria-label="نمای سه‌بعدی شوروم لوازم خانگی" />
        {!glOk ? <div className="nogl">برای دیدن شوروم سه‌بعدی، مرورگر باید WebGL را پشتیبانی کند. بخش‌های پایین صفحه کامل کار می‌کنن.</div> : null}

        <div className="chapter" ref={ch0}><div className="wrap"><div className="panel glass">
          <span className="eyebrow">{SHOP.kind}، تهران</span>
          <h1>لوازم خانگی برای خونه‌ی امروزی، با نصب و خدمات بعد از فروش</h1>
          <p>یخچال و فریزر، لباسشویی و خشک‌کن، ظرفشویی، تلویزیون و سینمای خانگی، کولر گازی و لوازم پخت‌وپز برند {SHOP.brand} را در شوروم بگردید یا آنلاین سفارش بدید. اسکرول کنید.</p>
          <ul className="chips"><li>مشاوره‌ی انتخاب ظرفیت</li><li>تحویل و نصب</li><li>ارسال به سراسر کشور</li><li>{fa(PRODUCTS.length)} محصول در ۶ دسته</li></ul>
          <div className="row">
            <button type="button" className="btn" onClick={() => scrollToId("products")}>خرید آنلاین</button>
            <button type="button" className="btn alt" onClick={() => scrollToId("services")}>رزرو نصب و سرویس</button>
          </div>
        </div></div></div>

        <div className="chapter" ref={ch1}><div className="wrap"><div className="panel glass">
          <span className="eyebrow">یخچال و فریزر</span>
          <h2>ساید بای ساید و فرانسوی برای آشپزخانه‌های بزرگ</h2>
          <p>ظرفیت، مصرف انرژی و ابعاد را با هم مقایسه می‌کنیم تا یخچال دقیقاً توی فضای آشپزخانه‌ی شما جا بشه.</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => goCat("fridge")}>دیدن یخچال‌ها</button>
            <button type="button" className="btn alt" onClick={() => scrollToId("services")}>مشاوره‌ی خرید</button>
          </div>
        </div></div></div>

        <div className="chapter" ref={ch2}><div className="wrap"><div className="panel glass">
          <span className="eyebrow">شست‌وشو و آشپزخانه</span>
          <h2>لباسشویی، خشک‌کن، ظرفشویی و لوازم پخت‌وپز</h2>
          <p>از دستگاه‌های روزمره تا ماشین خشک‌کن پمپ حرارتی. ظرفیت مناسب را بر اساس تعداد افراد خانواده انتخاب می‌کنیم.</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => goCat("laundry")}>لباسشویی و خشک‌کن</button>
            <button type="button" className="btn alt" onClick={() => goCat("kitchen")}>آشپزخانه</button>
            </div>
        </div></div></div>

        <div className="chapter" ref={ch3}><div className="wrap"><div className="panel glass">
          <span className="eyebrow">فریزر و سرمایش</span>
          <h2>فریزر صندوقی، یخچال نوشیدنی، کولر گازی و رطوبت‌گیر</h2>
          <p>برای خونه، مغازه یا دفتر. توان سرمایش را با متراژ و جهت اتاق می‌سنجیم.</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => goCat("fridge", "chest")}>فریزرها</button>
            <button type="button" className="btn alt" onClick={() => goCat("ac")}>کولر گازی و رطوبت‌گیر</button>
          </div>
        </div></div></div>

        <div className="chapter" ref={ch4}><div className="wrap"><div className="panel glass">
          <span className="eyebrow">تلویزیون و صوتی</span>
          <h2>تصویر 4K و صدای سینمایی برای پذیرایی</h2>
          <p>{SHOP.address}<br />{SHOP.hours}</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => goCat("tv")}>دیدن تلویزیون‌ها</button>
            <button type="button" className="btn alt" onClick={() => goCat("audio")}>صوتی و سینمای خانگی</button>
          </div>
        </div></div></div>

        <ul className="dots" aria-label="مراحل گشت">
          {DOTS.map((n, i) => (
            <li key={n}>
              <button type="button" aria-label={n} aria-current={active === i ? "true" : "false"} onClick={() => api.current && api.current.goto(i)}><i /></button>
            </li>
          ))}
        </ul>
        {active === 0 ? <div className="hint">برای گشت در شوروم اسکرول کنید</div> : null}
      </div>
    </section>
  );
}
