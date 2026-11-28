import { useState } from "react";
import { PRODUCTS, SHOP } from "../data";
import { copyText, fa, toEn } from "../utils";
import Tile from "./Tile";

export default function Drawer({ cart, setQty, clear, toast, onClose }) {
  const items = Object.keys(cart)
    .map((id) => { const it = PRODUCTS.find((x) => x.id === +id); return it ? { it, q: cart[id] } : null; })
    .filter(Boolean);
  const sub = items.reduce((a, x) => a + x.it.p * x.q, 0);
  const ship = sub === 0 ? 0 : sub >= SHOP.freeShipFrom ? 0 : SHOP.shipFee;
  const total = sub + ship;
  const left = Math.max(0, SHOP.freeShipFrom - sub);

  const [co, setCo] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [addr, setAddr] = useState("");
  const [errs, setErrs] = useState({});
  const [order, setOrder] = useState(null);

  function submit(ev) {
    ev.preventDefault();
    const er = {};
    if (name.trim().length < 2) er.name = "نام را وارد کنید.";
    if (!/^(09\d{9}|0\d{10})$/.test(toEn(phone).replace(/\D/g, ""))) er.phone = "شماره‌ی تماس معتبر نیست.";
    if (addr.trim().length < 8) er.addr = "آدرس را کامل‌تر بنویسید.";
    setErrs(er);
    if (Object.keys(er).length) return;
    const code = "P-" + fa(Math.floor(10000 + Math.random() * 89999));
    const lines = items.map((x) => `• ${x.it.t} × ${fa(x.q)} = ${fa(x.it.p * x.q)}`).join("\n");
    setOrder({ code, text: `سفارش ${code}\n${lines}\nجمع کالاها: ${fa(sub)} تومان\nهزینه‌ی ارسال: ${ship ? fa(ship) + " تومان" : "رایگان"}\nمبلغ نهایی: ${fa(total)} تومان\nنام: ${name.trim()}\nتلفن: ${phone}\nآدرس: ${addr.trim()}` });
  }

  return (
    <div>
      <div className="shade" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="سبد خرید">
        <header>
          <h3>سبد خرید</h3>
          <button type="button" className="x" aria-label="بستن" onClick={onClose}>×</button>
        </header>
        <div className="body">
          {order ? (
            <div className="ok" role="status">
              <b>سفارش {order.code} آماده شد.</b>
              <span>این پروژه سرور ندارد و سفارش جایی ارسال نمی‌شه. برای نهایی‌کردن، متن زیر را در تلگرام یا واتساپ فروشگاه بفرستید.</span>
              <pre>{order.text}</pre>
              <div className="row">
                <button type="button" className="btn sm" onClick={() => copyText(order.text, () => toast("متن سفارش کپی شد"), () => toast("متن را انتخاب و کپی کنید"))}>کپی متن سفارش</button>
                <a className="btn alt sm" href={SHOP.telegram} target="_blank" rel="noopener noreferrer">تلگرام فروشگاه</a>
              </div>
            </div>
          ) : !items.length ? (
            <p className="empty" style={{ gridColumn: "auto" }}>سبد خرید خالیه. از فروشگاه محصولی اضافه کنید.</p>
          ) : (
            <div style={{ display: "grid", gap: "14px" }}>
              {items.map((x) => (
                <div className="line" key={x.it.id}>
                  <Tile kind={x.it.kind} c={x.it.c} />
                  <div>
                    <h4>{x.it.t}</h4>
                    <div className="r">
                      <div className="qty">
                        <button type="button" aria-label="کم کردن" onClick={() => setQty(x.it.id, x.q - 1)}>−</button>
                        <span>{fa(x.q)}</span>
                        <button type="button" aria-label="زیاد کردن" onClick={() => setQty(x.it.id, x.q + 1)}>+</button>
                      </div>
                      <b>{fa(x.it.p * x.q)}</b>
                    </div>
                  </div>
                </div>
              ))}
              <div className="ship">
                {left ? `با ${fa(left)} تومان خرید بیشتر، ارسال رایگان می‌شه.` : "ارسال سفارش شما رایگانه."}
                <div className="bar"><i style={{ width: Math.min(100, (sub / SHOP.freeShipFrom) * 100) + "%" }} /></div>
              </div>
              {co ? (
                <form onSubmit={submit} noValidate style={{ display: "grid", gap: "12px" }}>
                  <div className="field"><label htmlFor="ck-name">نام و نام خانوادگی</label><input id="ck-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /><span className="err">{errs.name || ""}</span></div>
                  <div className="field"><label htmlFor="ck-phone">شماره‌ی تماس</label><input id="ck-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /><span className="err">{errs.phone || ""}</span></div>
                  <div className="field"><label htmlFor="ck-addr">آدرس تحویل</label><textarea id="ck-addr" rows="3" value={addr} onChange={(e) => setAddr(e.target.value)} autoComplete="street-address" /><span className="err">{errs.addr || ""}</span></div>
                  <button type="submit" className="btn">ثبت سفارش</button>
                </form>
              ) : null}
            </div>
          )}
        </div>
        {!order && items.length ? (
          <div className="sum">
            <div><span>جمع کالاها</span><span>{fa(sub)} تومان</span></div>
            <div><span>هزینه‌ی ارسال</span><span>{ship ? fa(ship) + " تومان" : "رایگان"}</span></div>
            <div className="tot"><span>مبلغ نهایی</span><span>{fa(total)} تومان</span></div>
            <div className="note">هزینه‌ی نصب جداست و از بخش رزرو قابل انتخاب.</div>
            {!co ? <button type="button" className="btn" onClick={() => setCo(true)}>ادامه و ثبت سفارش</button> : null}
          </div>
        ) : null}
        {order ? (
          <div className="sum">
            <button type="button" className="btn alt" onClick={() => { clear(); setOrder(null); setCo(false); onClose(); }}>تمام شد، پاک‌کردن سبد</button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
