/* ================= helpers ================= */
  var FA = "۰۱۲۳۴۵۶۷۸۹";
  export function fa(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬").replace(/\d/g, function (d) { return FA[d]; }); }
  export function toEn(s) { return String(s).replace(/[۰-۹]/g, function (d) { return FA.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }); }
  export function shade(h, f) { var n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function t(v) { return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); } return "#" + ((1 << 24) + (t(r) << 16) + (t(g) << 8) + t(b)).toString(16).slice(1); }
  export function smooth(x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }
  export function hexRgb(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  export function mixHex(a, b, f) { var A = hexRgb(a), B = hexRgb(b); return "rgb(" + A.map(function (v, k) { return Math.round(v + (B[k] - v) * f); }).join(",") + ")"; }
  export function copyText(txt, ok, fail) { try { navigator.clipboard.writeText(txt).then(ok, fail); } catch (e) { fail(); } }
  export function scrollToId(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }
  export var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  