import { CATS, PRODUCTS } from "../data";
import { fa } from "../utils";
import Tile from "./Tile";
import { useModalBehavior } from "./ProductModal";

export default function CompareModal({ ids, cart, setQty, onRemove, onClose }) {
  useModalBehavior(onClose);
  const items = ids.map((id) => PRODUCTS.find((x) => x.id === id)).filter(Boolean);
  const rows = Math.max(...items.map((x) => x.specs.length));
  const cheapest = Math.min(...items.map((x) => x.p));
  return (
    <div className="modal-wrap">
      <div className="shade" onClick={onClose} />
      <div className="modal wide" role="dialog" aria-modal="true" aria-label="مقایسه‌ی محصولات">
        <button type="button" className="x close" aria-label="بستن" onClick={onClose}>×</button>
        <h3 style={{ margin: "0 0 14px", font: "800 19px var(--body)" }}>مقایسه‌ی محصولات</h3>
        <div className="cmp-scroll">
          <table className="cmp">
            <tbody>
              <tr>
                <th scope="row" />
                {items.map((it) => (
                  <td key={it.id}>
                    <div className="cmp-tile"><Tile kind={it.kind} c={it.c} /></div>
                    <b>{it.t}</b>
                    <button type="button" className="link small" onClick={() => onRemove(it.id)}>حذف از مقایسه</button>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">دسته</th>
                {items.map((it) => <td key={it.id}>{CATS.find((c) => c.id === it.cat).name}</td>)}
              </tr>
              <tr>
                <th scope="row">قیمت</th>
                {items.map((it) => (
                  <td key={it.id} className={it.p === cheapest ? "best" : ""}>
                    <b>{fa(it.p)}</b> تومان{it.old ? <s> {fa(it.old)}</s> : null}
                    {it.p === cheapest ? <span className="tagbest">ارزان‌ترین</span> : null}
                  </td>
                ))}
              </tr>
              {Array.from({ length: rows }).map((_, i) => (
                <tr key={i}>
                  <th scope="row">{i === 0 ? "ویژگی‌ها" : ""}</th>
                  {items.map((it) => <td key={it.id}>{it.specs[i] || "—"}</td>)}
                </tr>
              ))}
              <tr>
                <th scope="row" />
                {items.map((it) => {
                  const q = cart[it.id] || 0;
                  return (
                    <td key={it.id}>
                      {q ? <span className="in-cart">{fa(q)} عدد در سبد</span> : <button type="button" className="btn sm" onClick={() => setQty(it.id, 1)}>افزودن به سبد</button>}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
