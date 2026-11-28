import { CATS, FAQ, PRODUCTS, SHOP } from "../data";
import { copyText, fa } from "../utils";
import Tile from "./Tile";
import { TrustIcon } from "./Icons";

export function Categories({ goCat }) {
  return (
    <section className="sec" id="categories">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>دسته‌بندی محصولات</h2>
            <p>{fa(PRODUCTS.length)} محصول در {fa(CATS.length - 1)} دسته. از دسته‌ی مورد نظرتون شروع کنید.</p>
          </div>
        </div>
        <div className="cats">
          {CATS.filter((x) => x.id !== "all").map((x) => {
            const n = PRODUCTS.filter((y) => y.cat === x.id).length;
            return (
              <button key={x.id} type="button" className="cat" onClick={() => goCat(x.id)}>
                <Tile kind={x.kind} c={x.c} />
                <b>{x.name}</b>
                <span>{fa(n)} محصول</span>
                <span className="subs">{x.subs.map((z) => z[1]).join("، ")}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Trust() {
  const items = [
    ["ship", "ارسال و تحویل", "تحویل تا داخل واحد با خودروی مخصوص"],
    ["tool", "نصب توسط تکنسین", "نصب و تست کامل در روز تحویل"],
    ["shield", "ضمانت اصالت", "کالا با فاکتور و کارت گارانتی تحویل می‌شه"],
    ["chat", "مشاوره‌ی رایگان", "انتخاب مدل بر اساس نیاز، توی مغازه یا تلگرام"]
  ];
  return (
    <section className="sec alt">
      <div className="wrap">
        <div className="trust">
          {items.map((x) => (
            <div key={x[0]}>
              <TrustIcon n={x[0]} />
              <p style={{ margin: 0 }}><b>{x[1]}</b><span>{x[2]}</span></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sec">
      <div className="wrap" style={{ maxWidth: "820px" }}>
        <div className="sec-head"><div><h2>سوالات پرتکرار</h2></div></div>
        {FAQ.map((x) => (
          <details key={x[0]}><summary>{x[0]}</summary><p>{x[1]}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Footer({ toast }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="cols">
          <div>
            <h4>{SHOP.name}، {SHOP.kind}</h4>
            <p>فروش لوازم خانگی با مشاوره، نصب و خدمات بعد از فروش.</p>
          </div>
          <div>
            <h4>آدرس و ساعت کاری</h4>
            <ul><li>{SHOP.address}</li><li>{SHOP.hours}</li></ul>
          </div>
          <div>
            <h4>ارتباط با ما</h4>
            <ul><li>تلفن: {SHOP.phone}</li></ul>
            <div className="row" style={{ marginTop: "12px" }}>
              <button type="button" className="btn alt sm" onClick={() => copyText(SHOP.phone, () => toast("شماره کپی شد"), () => toast("شماره را انتخاب و کپی کنید"))}>کپی شماره</button>
              <a className="btn alt sm" href={SHOP.instagram} target="_blank" rel="noopener noreferrer">اینستاگرام</a>
              <a className="btn alt sm" href={SHOP.telegram} target="_blank" rel="noopener noreferrer">تلگرام</a>
            </div>
          </div>
        </div>
        <p className="copy">
          این صفحه سایت رسمی هایسنس نیست. نام «{SHOP.brand}» فقط به‌عنوان برند کالاها آمده است. اسم فروشگاه، قیمت‌ها، مشخصات، آدرس و شماره‌ها نمونه هستن و باید با اطلاعات واقعی جایگزین بشن.
        </p>
      </div>
    </footer>
  );
}
