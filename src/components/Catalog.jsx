import { useEffect, useMemo, useState } from "react";
import { CATS, PRODUCTS, SHOP } from "../data";
import { fa } from "../utils";
import Tile from "./Tile";
import ProductModal from "./ProductModal";
import CompareModal from "./CompareModal";

const PAGE = 12;
const MAX_PRICE = Math.ceil(Math.max(...PRODUCTS.map((x) => x.p)) / 5000000) * 5000000;
const MAX_COMPARE = 3;

function ProductCard({ it, qty, setQty, onOpen, compared, toggleCompare }) {
  return (
    <article className="card">
      <button type="button" className="tile-btn" onClick={() => onOpen(it.id)} aria-label={"جزئیات " + it.t}>
        <Tile kind={it.kind} c={it.c} badge={it.badge} />
      </button>
      <span className="brandline">{SHOP.brand}</span>
      <h3><button type="button" className="link" onClick={() => onOpen(it.id)}>{it.t}</button></h3>
      <ul className="specs">{it.specs.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="price">
        <b>{fa(it.p)}</b><small>تومان</small>
        {it.old ? <s>{fa(it.old)}</s> : null}
      </div>
      <label className="cmp-check">
        <input type="checkbox" checked={compared} onChange={() => toggleCompare(it.id)} />
        <span>مقایسه</span>
      </label>
      <div className="buy">
        {qty ? (
          <div className="qty">
            <button type="button" aria-label="کم کردن" onClick={() => setQty(it.id, qty - 1)}>−</button>
            <span>{fa(qty)}</span>
            <button type="button" aria-label="زیاد کردن" onClick={() => setQty(it.id, qty + 1)}>+</button>
          </div>
        ) : (
          <button type="button" className="btn" style={{ width: "100%" }} onClick={() => setQty(it.id, 1)}>افزودن به سبد</button>
        )}
      </div>
    </article>
  );
}

export default function Catalog({ cat, setCat, sub, setSub, cart, setQty, toast }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("def");
  const [maxP, setMaxP] = useState(MAX_PRICE);
  const [sale, setSale] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [cmp, setCmp] = useState([]);
  const [modal, setModal] = useState(null);
  const [cmpOpen, setCmpOpen] = useState(false);

  useEffect(() => { setShown(PAGE); }, [cat, sub, q, sort, maxP, sale]);

  const catObj = CATS.find((c) => c.id === cat);
  const list = useMemo(() => {
    let l = PRODUCTS.filter((x) =>
      (cat === "all" || x.cat === cat) && (sub === "all" || x.sub === sub) && x.p <= maxP && (!sale || x.old) &&
      (!q.trim() || x.t.indexOf(q.trim()) >= 0));
    if (sort === "asc") l = l.slice().sort((a, b) => a.p - b.p);
    else if (sort === "desc") l = l.slice().sort((a, b) => b.p - a.p);
    return l;
  }, [cat, sub, q, sort, maxP, sale]);
  const count = (id) => (id === "all" ? PRODUCTS.length : PRODUCTS.filter((x) => x.cat === id).length);
  const subCount = (id) => PRODUCTS.filter((x) => x.cat === cat && x.sub === id).length;

  function toggleCompare(id) {
    setCmp((old) => {
      if (old.indexOf(id) >= 0) return old.filter((x) => x !== id);
      if (old.length >= MAX_COMPARE) { toast("حداکثر ۳ محصول را می‌شه مقایسه کرد"); return old; }
      return old.concat(id);
    });
  }
  function reset() { setCat("all"); setSub("all"); setQ(""); setMaxP(MAX_PRICE); setSale(false); setSort("def"); }
  const filtered = cat !== "all" || q || maxP < MAX_PRICE || sale;

  return (
    <section className="sec alt" id="products">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>فروشگاه</h2>
            <p>قیمت‌ها و مشخصات نمونه هستن و باید با اطلاعات واقعی جایگزین بشن.</p>
          </div>
        </div>
        <div className="tools">
          <label className="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            <input id="q" type="search" placeholder="جستجوی محصول، مثلاً یخچال یا لباسشویی" value={q} onChange={(e) => setQ(e.target.value)} aria-label="جستجوی محصول" />
          </label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="مرتب‌سازی">
            <option value="def">مرتب‌سازی پیش‌فرض</option>
            <option value="asc">ارزان‌ترین</option>
            <option value="desc">گران‌ترین</option>
          </select>
        </div>
        <div className="pills" role="group" aria-label="دسته‌بندی">
          {CATS.map((c) => (
            <button key={c.id} type="button" className="pill" aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setSub("all"); }}>
              {c.name}<small>{fa(count(c.id))}</small>
            </button>
          ))}
        </div>
        {catObj && catObj.subs ? (
          <div className="pills sub" role="group" aria-label="زیردسته">
            <button type="button" className="pill" aria-pressed={sub === "all"} onClick={() => setSub("all")}>همه‌ی {catObj.name}</button>
            {catObj.subs.map((s) => (
              <button key={s[0]} type="button" className="pill" aria-pressed={sub === s[0]} onClick={() => setSub(s[0])}>{s[1]}<small>{fa(subCount(s[0]))}</small></button>
            ))}
          </div>
        ) : null}
        <div className="filters">
          <div className="range">
            <label htmlFor="maxp">حداکثر قیمت: <b>{fa(maxP)}</b> تومان</label>
            <input id="maxp" type="range" min="5000000" max={MAX_PRICE} step="5000000" value={maxP} onChange={(e) => setMaxP(+e.target.value)} />
          </div>
          <label className="cmp-check big"><input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} /><span>فقط تخفیف‌دارها</span></label>
          <span className="result-count">{fa(list.length)} محصول</span>
          {filtered ? <button type="button" className="btn alt sm" onClick={reset}>پاک‌کردن فیلترها</button> : null}
        </div>
        <div className="grid">
          {list.length
            ? list.slice(0, shown).map((it) => (
              <ProductCard key={it.id} it={it} qty={cart[it.id] || 0} setQty={setQty} onOpen={setModal} compared={cmp.indexOf(it.id) >= 0} toggleCompare={toggleCompare} />
            ))
            : <p className="empty">محصولی با این مشخصات پیدا نشد. فیلترها را عوض کنید.</p>}
        </div>
        {list.length > shown ? (
          <div className="more"><button type="button" className="btn alt" onClick={() => setShown((n) => n + PAGE)}>نمایش بیشتر ({fa(list.length - shown)} محصول دیگر)</button></div>
        ) : null}
      </div>

      {cmp.length ? (
        <div className="cmpbar" role="region" aria-label="مقایسه‌ی محصولات">
          <span>{fa(cmp.length)} محصول برای مقایسه</span>
          <button type="button" className="btn sm" disabled={cmp.length < 2} onClick={() => setCmpOpen(true)}>{cmp.length < 2 ? "حداقل ۲ محصول انتخاب کنید" : "مقایسه"}</button>
          <button type="button" className="btn alt sm" onClick={() => setCmp([])}>پاک‌کردن</button>
        </div>
      ) : null}
      {modal ? <ProductModal id={modal} cart={cart} setQty={setQty} compared={cmp.indexOf(modal) >= 0} toggleCompare={toggleCompare} onOpen={setModal} onClose={() => setModal(null)} /> : null}
      {cmpOpen ? <CompareModal ids={cmp} cart={cart} setQty={setQty} onRemove={toggleCompare} onClose={() => setCmpOpen(false)} /> : null}
    </section>
  );
}
