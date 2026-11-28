import { useEffect, useRef, useState } from "react";
import { SHOP } from "./data";
import { fa, reduce, scrollToId } from "./utils";
import { CartIcon, Logo } from "./components/Icons";
import Story from "./components/Story";
import Catalog from "./components/Catalog";
import Services from "./components/Services";
import Drawer from "./components/Drawer";
import { Categories, Faq, Footer, Trust } from "./components/Sections";

const NAV = [["categories", "دسته‌ها"], ["products", "فروشگاه"], ["services", "خدمات"], ["contact", "تماس"]];

function loadCart() {
  try { return JSON.parse(localStorage.getItem("store-cart") || "{}") || {}; } catch (e) { return {}; }
}

export default function App() {
  const [cart, setCart] = useState(loadCart);
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("all");
  const [sub, setSub] = useState("all");
  const [toastMsg, setToast] = useState("");
  const toastT = useRef(0);

  function toast(m) {
    setToast(m);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(""), 2200);
  }
  function setQty(id, q) {
    setCart((old) => {
      const n = { ...old };
      if (q <= 0) delete n[id]; else n[id] = Math.min(q, 20);
      try { localStorage.setItem("store-cart", JSON.stringify(n)); } catch (e) { /* storage unavailable */ }
      return n;
    });
    if (q === 1) toast("به سبد اضافه شد");
  }
  function clear() {
    setCart({});
    try { localStorage.removeItem("store-cart"); } catch (e) { /* storage unavailable */ }
  }
  function goCat(id, sb) {
    setCat(id);
    setSub(sb || "all");
    setTimeout(() => scrollToId("products"), 30);
  }
  const count = Object.keys(cart).reduce((s, k) => s + cart[k], 0);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (ev) => { if (ev.key === "Escape") setOpen(false); };
    addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div>
      <header className="hdr">
        <div className="wrap">
          <button type="button" className="logo" aria-label="بالای صفحه" onClick={() => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}>
            <Logo />
            <span><b>{SHOP.name}</b><small>{SHOP.kind}</small></span>
          </button>
          <nav className="nav" aria-label="بخش‌ها">
            {NAV.map((n) => <button key={n[0]} type="button" onClick={() => scrollToId(n[0])}>{n[1]}</button>)}
          </nav>
          <span className="grow" />
          <button type="button" className="cart-btn" aria-label="باز کردن سبد خرید" onClick={() => setOpen(true)}>
            <CartIcon /><span className="t">سبد خرید</span>
            {count ? <span className="n">{fa(count)}</span> : null}
          </button>
        </div>
      </header>

      <Story goCat={goCat} />
      <Categories goCat={goCat} />
      <Catalog cat={cat} setCat={setCat} sub={sub} setSub={setSub} cart={cart} setQty={setQty} toast={toast} />
      <Services toast={toast} />
      <Trust />
      <Faq />
      <Footer toast={toast} />

      {open ? <Drawer cart={cart} setQty={setQty} clear={clear} toast={toast} onClose={() => setOpen(false)} /> : null}
      {toastMsg ? <div className="toast" role="status">{toastMsg}</div> : null}
    </div>
  );
}
