import { useEffect } from "react";
import { CATS, PRODUCTS, SHOP } from "../data";
import { fa } from "../utils";
import Tile from "./Tile";

export function useModalBehavior(onClose) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (ev) => { if (ev.key === "Escape") onClose(); };
    addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; removeEventListener("keydown", key); };
  }, [onClose]);
}

export default function ProductModal({ id, cart, setQty, compared, toggleCompare, onOpen, onClose }) {
  useModalBehavior(onClose);
  const it = PRODUCTS.find((x) => x.id === id);
  if (!it) return null;
  const cat = CATS.find((c) => c.id === it.cat);
  const sub = cat.subs.find((s) => s[0] === it.sub);
  const qty = cart[it.id] || 0;
  const related = PRODUCTS.filter((x) => x.cat === it.cat && x.id !== it.id).slice(0, 4);
  return (
    <div className="modal-wrap">
      <div className="shade" onClick={onClose} />
      <div className="modal" role="dialog" aria-modal="true" aria-label={it.t}>
        <button type="button" className="x close" aria-label="بستن" onClick={onClose}>×</button>
        <div className="modal-grid">
          <Tile kind={it.kind} c={it.c} badge={it.badge} />
          <div className="modal-info">
            <span className="brandline">{SHOP.brand}</span>
            <h3>{it.t}</h3>
            <p className="crumb">{cat.name} › {sub ? sub[1] : ""}</p>
            <p>{it.d || "مشخصات و موجودی دقیق این مدل را قبل از خرید با مشاوران فروشگاه چک کنید."}</p>
            <h4>ویژگی‌ها</h4>
            <ul className="feat">{it.specs.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="price big">
              <b>{fa(it.p)}</b><small>تومان</small>
              {it.old ? <s>{fa(it.old)}</s> : null}
            </div>
            <div className="row">
              {qty ? (
                <div className="qty grow-qty">
                  <button type="button" aria-label="کم کردن" onClick={() => setQty(it.id, qty - 1)}>−</button>
                  <span>{fa(qty)}</span>
                  <button type="button" aria-label="زیاد کردن" onClick={() => setQty(it.id, qty + 1)}>+</button>
                </div>
              ) : (
                <button type="button" className="btn" onClick={() => setQty(it.id, 1)}>افزودن به سبد</button>
              )}
              <label className="cmp-check big"><input type="checkbox" checked={compared} onChange={() => toggleCompare(it.id)} /><span>مقایسه</span></label>
            </div>
            <p className="note">هزینه‌ی نصب جداست و از بخش رزرو قابل انتخاب.</p>
          </div>
        </div>
        {related.length ? (
          <div className="related">
            <h4>محصولات مشابه</h4>
            <div className="rel-grid">
              {related.map((r) => (
                <button key={r.id} type="button" className="rel" onClick={() => onOpen(r.id)}>
                  <Tile kind={r.kind} c={r.c} />
                  <span>{r.t}</span>
                  <b>{fa(r.p)}</b>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
