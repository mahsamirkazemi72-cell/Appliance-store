import * as THREE from 'three';
import { shade, smooth, mixHex, reduce } from '../utils';

/* ================= 3D shop ================= */
  export function buildShowroom(canvas, storyEl, onProgress) {
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return null; }
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100), root = new THREE.Group(); scene.add(root);

    function C(h) { return new THREE.Color(h).convertSRGBToLinear(); }
    var mats = {};
    function M(h, r, m) { var k = h + "|" + r + "|" + m; return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: C(h), roughness: r == null ? 0.7 : r, metalness: m || 0, envMapIntensity: 0.55 })); }
    var seed = 5; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var texList = [];
    function CT(w, h, fn) {
      var c = document.createElement("canvas"); c.width = w; c.height = h; var g = c.getContext("2d");
      var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
      var o = { tex: t, g: g, w: w, h: h, draw: function () { fn(g, w, h); t.needsUpdate = true; } }; o.draw(); texList.push(o); return o;
    }
    function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function add(m, x, y, z) { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; root.add(m); return m; }
    function mt(m) { return typeof m === "string" ? M(m) : m; }
    function box(w, h, d, m, x, y, z) { return add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt(m)), x, y, z); }
    var rbc = {};
    function rbox(w, h, d, b, m, x, y, z) {
      var k = [w, h, d, b].join(), g = rbc[k];
      if (!g) { var s = new THREE.Shape(), hw = w / 2 - b, hh = h / 2 - b; s.moveTo(-hw, -hh); s.lineTo(hw, -hh); s.lineTo(hw, hh); s.lineTo(-hw, hh); s.closePath(); g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 1 }); g.center(); rbc[k] = g; }
      return add(new THREE.Mesh(g, mt(m)), x, y, z);
    }
    function cyl(rt, rb, h, m, x, y, z, seg) { return add(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 28), mt(m)), x, y, z); }
    function sph(r, m, x, y, z, sx, sy, sz) { var o = add(new THREE.Mesh(new THREE.SphereGeometry(r, 22, 16), mt(m)), x, y, z); o.scale.set(sx || 1, sy || 1, sz || 1); return o; }
    var blobT = CT(128, 128, function (g, w, h) { var r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, "rgba(25,15,5,.6)"); r.addColorStop(1, "rgba(25,15,5,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    function blob(x, z, w, d, o) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobT.tex, transparent: true, opacity: o == null ? 1 : o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.007, z); root.add(m); }

    /* ---- environment reflections ---- */
    try {
      var pm = new THREE.PMREMGenerator(renderer), es = new THREE.Scene();
      es.add(new THREE.Mesh(new THREE.BoxGeometry(24, 24, 24), new THREE.MeshBasicMaterial({ color: C("#bcc9c2"), side: THREE.BackSide })));
      var pan = function (w, h, x, y, z, col, k, ry, rx) { var c = C(col).multiplyScalar(k); var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0); es.add(m); };
      pan(12, 12, 0, 11, 0, "#fff4e0", 7, 0, Math.PI / 2); pan(8, 6, 11, 4, 3, "#ffffff", 5, Math.PI / 2, 0); pan(6, 4, -11, 3, -2, "#ffe7bf", 3, Math.PI / 2, 0);
      scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose();
    } catch (e) {}

    /* ---- lights ---- */
    scene.add(new THREE.HemisphereLight(0xfff6e6, 0xcdb08a, 0.4));
    var sun = new THREE.DirectionalLight(0xfff0d8, 1.05); sun.position.set(6, 10, 5); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -7; sc.right = 7; sc.top = 7; sc.bottom = -7; sc.near = 1; sc.far = 28; sun.shadow.bias = -0.0004; sun.shadow.radius = 5;
    scene.add(sun);
    var fill = new THREE.DirectionalLight(0xdfeaff, 0.22); fill.position.set(-6, 5, 7); scene.add(fill);
    function plight(col, k, d, x, y, z) { var l = new THREE.PointLight(col, k, d, 2); l.position.set(x, y, z); scene.add(l); return l; }

        /* ---- showroom materials ---- */
    var STEEL = new THREE.MeshStandardMaterial({ color: C("#c4cad0"), roughness: 0.3, metalness: 0.85, envMapIntensity: 1.1 });
    var WHITE = new THREE.MeshStandardMaterial({ color: C("#f3f5f6"), roughness: 0.32, metalness: 0.05, envMapIntensity: 0.8 });
    var GRAPH = M("#23272d", 0.35, 0.4), BLACK = M("#0c0e11", 0.25, 0.2), SLATE = M("#2a3340", 0.6, 0.1);
    var glassM = new THREE.MeshStandardMaterial({ color: C("#bcd9ea"), transparent: true, opacity: 0.28, roughness: 0.05, envMapIntensity: 1.5, depthWrite: false });
    function lettering(txt, w, h, color, glow, size) {
      return CT(w, h, function (g, W, H) { g.clearRect(0, 0, W, H); g.direction = "rtl"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "400 " + size + "px Lalezar, Vazirmatn, Tahoma, sans-serif"; g.shadowColor = glow; g.shadowBlur = 30; g.fillStyle = color; g.fillText(txt, W / 2, H / 2); g.shadowBlur = 0; g.fillText(txt, W / 2, H / 2); });
    }
    function glow(color) { return new THREE.MeshBasicMaterial({ color: C(color) }); }

    /* ---- textures ---- */
    var floorT = CT(1024, 1024, function (g, w, h) {
      seed = 3; var n = 4, s = w / n, i, j, k;
      g.fillStyle = "#c9cdd1"; g.fillRect(0, 0, w, h);
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
        g.fillStyle = mixHex("#d3d7db", "#e6e9eb", rnd()); g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (k = 0; k < 6; k++) { g.strokeStyle = "rgba(120,130,140," + (0.04 + rnd() * 0.07) + ")"; g.lineWidth = 1 + rnd() * 2; g.beginPath(); var x0 = i * s + rnd() * s, y0 = j * s + rnd() * s; g.moveTo(x0, y0); g.bezierCurveTo(x0 + 60, y0 + 30, x0 + 120, y0 - 40, x0 + 200, y0 + 50); g.stroke(); }
      }
    });
    var tvT = CT(640, 360, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0f1f4a"); gr.addColorStop(0.55, "#e2684a"); gr.addColorStop(1, "#ffcf7a"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "#ffe9b0"; g.beginPath(); g.arc(w * 0.68, h * 0.52, 36, 0, 6.3); g.fill();
      g.fillStyle = "#1a1f33"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.74); g.lineTo(w * 0.2, h * 0.6); g.lineTo(w * 0.34, h * 0.7); g.lineTo(w * 0.52, h * 0.52); g.lineTo(w * 0.74, h * 0.72); g.lineTo(w * 0.9, h * 0.62); g.lineTo(w, h * 0.74); g.lineTo(w, h); g.fill();
      g.fillStyle = "rgba(255,255,255,.9)"; g.font = "800 26px Vazirmatn, Tahoma, sans-serif"; g.direction = "rtl"; g.textAlign = "right"; g.fillText("تماشا کنید", w - 28, 44);
    });
    var lcdT = CT(128, 200, function (g, w, h) {
      g.fillStyle = "#071019"; g.fillRect(0, 0, w, h); g.fillStyle = "#6ad4ff"; g.font = "800 54px Vazirmatn, Tahoma, sans-serif"; g.textAlign = "center"; g.direction = "rtl"; g.fillText("۴°", w / 2, 78);
      g.font = "600 22px Vazirmatn, Tahoma, sans-serif"; g.fillStyle = "#b7e6ff"; g.fillText("یخچال", w / 2, 116); g.fillStyle = "#ffd27a"; g.fillText("فریزر ۱۸-", w / 2, 150);
    });

    /* ---- shell ---- */
    var sideM = M("#e4e6e8", 0.8);
    box(6.4, 0.3, 6.4, [sideM, sideM, new THREE.MeshStandardMaterial({ map: floorT.tex, roughness: 0.28, envMapIntensity: 0.9 }), sideM, sideM, sideM], 0, -0.15, 0);
    box(6.4, 3.6, 0.2, "#f3f4f6", 0, 1.8, -3.1); box(0.2, 3.6, 6.4, "#e9ecef", -3.1, 1.8, 0);
    box(6.5, 0.26, 0.34, "#ffffff", 0, 3.62, -3.05); box(0.34, 0.26, 6.5, "#ffffff", -3.05, 3.62, 0);
    box(6.4, 0.1, 0.05, "#ffffff", 0, 0.05, -2.975); box(0.05, 0.1, 6.4, "#ffffff", -2.975, 0.05, 0);
    box(2.9, 2.9, 0.03, "#e1e7ee", -1.55, 1.5, -2.975);
    box(0.03, 2.4, 3.0, SLATE, -2.975, 1.4, 0.3);
    var signT = lettering("لوازم خانگی", 1024, 256, "#ffffff", "#ff8a3d", 150);
    box(2.4, 0.46, 0.04, "#1a2230", -1.55, 3.12, -2.95);
    var sign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.42), new THREE.MeshBasicMaterial({ map: signT.tex, transparent: true })); sign.position.set(-1.55, 3.12, -2.925); root.add(sign);

    function plinth(x, z, w, d) { rbox(w, 0.08, d, 0.012, "#ffffff", x, 0.04, z); }
    function tag(x, z, text) {
      var t = CT(320, 120, function (g, w, h) { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#ff8a3d"; g.fillRect(0, 0, w, 12); g.fillStyle = "#121a26"; g.font = "800 30px Vazirmatn, Tahoma, sans-serif"; g.direction = "rtl"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h * 0.58); });
      var m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.127), new THREE.MeshBasicMaterial({ map: t.tex })); m.position.set(x, 0.135, z); m.rotation.x = -0.95; root.add(m);
    }

    /* ---- appliances ---- */
    function fridgeSBS(x, z) {
      var w = 0.95, h = 1.9, d = 0.75, y0 = 0.08;
      plinth(x, z, w + 0.14, d + 0.14); rbox(w, h, d, 0.03, STEEL, x, y0 + h / 2, z);
      box(0.012, h - 0.08, 0.01, "#1b1e22", x - 0.1, y0 + h / 2, z + d / 2 + 0.004);
      box(0.025, 0.7, 0.03, GRAPH, x - 0.17, y0 + h * 0.58, z + d / 2 + 0.03); box(0.025, 0.7, 0.03, GRAPH, x - 0.03, y0 + h * 0.58, z + d / 2 + 0.03);
      var lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.25), new THREE.MeshBasicMaterial({ map: lcdT.tex })); lcd.position.set(x - 0.3, y0 + h * 0.68, z + d / 2 + 0.006); root.add(lcd);
      box(0.2, 0.34, 0.012, BLACK, x + 0.26, y0 + h * 0.6, z + d / 2 + 0.004); box(0.14, 0.03, 0.014, glow("#6ad4ff"), x + 0.26, y0 + h * 0.6 + 0.12, z + d / 2 + 0.008);
      blob(x, z + 0.1, 1.5, 1.2, 0.7); tag(x, z + d / 2 + 0.2, "ساید بای ساید ۶۰۰ لیتری");
    }
    function fridgeFrench(x, z) {
      var w = 0.9, h = 1.85, d = 0.72, y0 = 0.08, BG = new THREE.MeshStandardMaterial({ color: C("#14171b"), roughness: 0.15, metalness: 0.35, envMapIntensity: 1.3 });
      plinth(x, z, w + 0.14, d + 0.14); rbox(w, h, d, 0.03, BG, x, y0 + h / 2, z);
      box(0.012, h * 0.55, 0.01, "#050607", x, y0 + h * 0.72, z + d / 2 + 0.004); box(w - 0.04, 0.012, 0.01, "#050607", x, y0 + h * 0.44, z + d / 2 + 0.004);
      box(0.022, 0.55, 0.03, STEEL, x - 0.04, y0 + h * 0.72, z + d / 2 + 0.03); box(0.022, 0.55, 0.03, STEEL, x + 0.04, y0 + h * 0.72, z + d / 2 + 0.03); box(0.5, 0.022, 0.03, STEEL, x, y0 + h * 0.4, z + d / 2 + 0.03);
      blob(x, z + 0.1, 1.4, 1.2, 0.7); tag(x, z + d / 2 + 0.2, "یخچال فرانسوی ۵۵۰ لیتری");
    }
    function dish(x, z) {
      var w = 0.6, h = 0.85, d = 0.6, y0 = 0.08; plinth(x, z, w + 0.12, d + 0.12);
      rbox(w, h, d, 0.025, STEEL, x, y0 + h / 2, z); box(w - 0.04, 0.12, 0.012, BLACK, x, y0 + h - 0.09, z + d / 2 + 0.006);
      box(0.5, 0.025, 0.03, GRAPH, x, y0 + h - 0.2, z + d / 2 + 0.03);
      [-0.18, -0.12, -0.06].forEach(function (dx) { box(0.025, 0.015, 0.012, glow("#6ad4ff"), x + dx + 0.2, y0 + h - 0.09, z + d / 2 + 0.014); });
      blob(x, z + 0.1, 1.0, 1.0, 0.7); tag(x, z + d / 2 + 0.2, "ظرفشویی ۱۴ نفره");
    }
    var washers = [];
    function washer(x, z, label) {
      var w = 0.6, h = 0.85, d = 0.62, y0 = 0.08; plinth(x, z, w + 0.12, d + 0.12);
      rbox(w, h, d, 0.025, WHITE, x, y0 + h / 2, z); box(w - 0.04, 0.13, 0.012, BLACK, x, y0 + h - 0.1, z + d / 2 + 0.006);
      var dial = cyl(0.035, 0.035, 0.02, STEEL, x - 0.18, y0 + h - 0.1, z + d / 2 + 0.02, 20); dial.rotation.x = Math.PI / 2;
      box(0.12, 0.04, 0.012, glow("#68d0ff"), x + 0.1, y0 + h - 0.1, z + d / 2 + 0.014);
      var cy = y0 + h * 0.47, ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 12, 36), STEEL); ring.position.set(x, cy, z + d / 2); ring.castShadow = true; root.add(ring);
      var drum = new THREE.Group(); drum.position.set(x, cy, z + d / 2 - 0.02); root.add(drum);
      var dk = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), new THREE.MeshBasicMaterial({ color: C("#10151b") })); drum.add(dk);
      for (var i = 0; i < 10; i++) { var a = i / 10 * 6.28, dt = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: C("#9fb2c4") })); dt.position.set(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0.003); drum.add(dt); }
      var cloth = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), new THREE.MeshBasicMaterial({ color: C("#e0568a") })); cloth.position.set(0.07, 0.02, 0.004); drum.add(cloth);
      var gl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 32), glassM); gl.rotation.x = Math.PI / 2; gl.position.set(x, cy, z + d / 2 + 0.006); root.add(gl);
      washers.push({ drum: drum }); blob(x, z + 0.1, 1.0, 1.0, 0.7); tag(x, z + d / 2 + 0.2, label);
    }
    function ac(x, y, z) {
      rbox(1.1, 0.3, 0.22, 0.06, "#f7f8f9", x, y, z); box(0.98, 0.025, 0.01, "#cfd5db", x, y - 0.07, z + 0.115);
      box(0.96, 0.045, 0.012, "#1c2026", x, y - 0.115, z + 0.1); box(0.025, 0.025, 0.012, glow("#5fd0ff"), x + 0.46, y + 0.06, z + 0.115);
    }
    function kitchen(x, z) {
      plinth(x, z, 1.12, 0.74); rbox(1.0, 0.9, 0.62, 0.02, SLATE, x, 0.53, z); rbox(1.04, 0.04, 0.66, 0.01, "#eceff1", x, 1.0, z);
      box(0.5, 0.012, 0.42, BLACK, x - 0.18, 1.026, z);
      [[-0.1, -0.08], [0.1, -0.08], [-0.1, 0.1], [0.1, 0.1]].forEach(function (b) { var t = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 20), M("#4a4f56", 0.4, 0.6)); t.rotation.x = Math.PI / 2; t.position.set(x - 0.18 + b[0], 1.034, z + b[1]); root.add(t); });
      rbox(0.42, 0.28, 0.36, 0.02, STEEL, x + 0.28, 1.16, z); box(0.26, 0.2, 0.012, "#10151b", x + 0.22, 1.16, z + 0.184); box(0.1, 0.2, 0.012, GRAPH, x + 0.4, 1.16, z + 0.184);
      rbox(0.7, 0.1, 0.5, 0.02, STEEL, x - 0.18, 1.8, z - 0.08); rbox(0.26, 1.1, 0.22, 0.02, STEEL, x - 0.18, 2.4, z - 0.2);
      box(0.5, 0.01, 0.3, glow("#fff2cf"), x - 0.18, 1.745, z - 0.08);
      blob(x, z + 0.1, 1.6, 1.3, 0.7); tag(x, z + 0.55, "آشپزخانه: اجاق، هود و مایکروفر");
    }
    fridgeSBS(-2.2, -2.62); fridgeFrench(-1.15, -2.62); dish(-0.2, -2.64); washer(0.46, -2.63, "لباسشویی ۸ کیلویی"); washer(1.14, -2.63, "لباسشویی ۹ کیلویی"); ac(0.7, 2.75, -2.87); kitchen(2.3, -2.55);


    /* ---- cooling zone: freezers, drink cooler, floor / portable AC, dehumidifier ---- */
    function chestFreezer(x, z) {
      plinth(x, z, 1.2, 0.74); rbox(1.06, 0.78, 0.62, 0.03, "#f2f4f6", x, 0.47, z); rbox(1.08, 0.06, 0.64, 0.02, "#dfe4e8", x, 0.88, z);
      box(0.3, 0.025, 0.03, GRAPH, x, 0.9, z + 0.31); box(0.12, 0.05, 0.012, glow("#6ad4ff"), x + 0.36, 0.7, z + 0.316);
      blob(x, z + 0.1, 1.6, 1.1, 0.7); tag(x, z + 0.5, "فریزر صندوقی ۳۰۰ لیتری");
    }
    function drinkCooler(x, z) {
      var w = 0.6, h = 1.2, d = 0.58; plinth(x, z, w + 0.12, d + 0.12); rbox(w, h, d, 0.025, "#1b2027", x, 0.08 + h / 2, z);
      box(w - 0.08, h - 0.14, 0.012, glow("#cfeaff"), x, 0.08 + h / 2, z + d / 2 + 0.004); box(w - 0.1, h - 0.18, 0.014, glassM, x, 0.08 + h / 2, z + d / 2 + 0.012);
      for (var i = 0; i < 4; i++) { box(w - 0.12, 0.012, 0.3, "#8d99a6", x, 0.3 + i * 0.26, z + d / 2 - 0.12);
        for (var j = 0; j < 4; j++) cyl(0.028, 0.028, 0.2, j % 2 ? "#2e7d4f" : "#7a3b1d", x - 0.18 + j * 0.12, 0.42 + i * 0.26, z + d / 2 - 0.14, 10); }
      box(0.015, h - 0.2, 0.03, STEEL, x + w / 2 - 0.04, 0.08 + h / 2, z + d / 2 + 0.03);
      blob(x, z + 0.1, 1.0, 1.0, 0.7); tag(x, z + d / 2 + 0.2, "یخچال نوشیدنی");
    }
    function floorAC(x, z) {
      plinth(x, z, 0.6, 0.44); rbox(0.38, 1.7, 0.28, 0.06, "#f6f7f8", x, 0.93, z);
      box(0.3, 0.2, 0.012, "#cfd5db", x, 1.5, z + 0.146); box(0.3, 0.05, 0.014, "#1c2026", x, 1.2, z + 0.146); box(0.03, 0.03, 0.014, glow("#5fd0ff"), x + 0.12, 1.2, z + 0.152);
      for (var i = 0; i < 6; i++) box(0.3, 0.008, 0.012, "#c9d0d7", x, 0.6 + i * 0.05, z + 0.146);
      blob(x, z + 0.05, 0.9, 0.8, 0.7); tag(x, z + 0.4, "کولر گازی ایستاده");
    }
    function portAC(x, z) {
      rbox(0.4, 0.78, 0.36, 0.05, "#eef1f3", x, 0.47, z); box(0.3, 0.1, 0.012, BLACK, x, 0.72, z + 0.186); box(0.3, 0.2, 0.012, "#cfd5db", x, 0.46, z + 0.186);
      [-0.14, 0.14].forEach(function (dx) { var wh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 14), M("#2a2f36", 0.6)); wh.rotation.z = Math.PI / 2; wh.position.set(x + dx, 0.05, z + 0.13); root.add(wh); });
      blob(x, z + 0.05, 0.8, 0.8, 0.7); tag(x, z + 0.44, "کولر پرتابل");
    }
    function dehum(x, z) {
      rbox(0.34, 0.62, 0.24, 0.05, "#e8edf2", x, 0.39, z); box(0.22, 0.05, 0.012, glow("#68d0ff"), x, 0.58, z + 0.126); box(0.22, 0.2, 0.012, "#cfd9e2", x, 0.34, z + 0.126);
      blob(x, z + 0.05, 0.6, 0.6, 0.7); tag(x, z + 0.34, "رطوبت‌گیر");
    }
    chestFreezer(2.15, -0.95); drinkCooler(2.85, 0.15); floorAC(2.78, 1.15); portAC(1.85, 0.35); dehum(1.95, 1.15);

    /* ---- living zone: TV wall ---- */
    rbox(0.05, 0.86, 1.5, 0.01, "#0b0d10", -2.95, 1.62, 0.3);
    var tvScr = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 0.81), new THREE.MeshBasicMaterial({ map: tvT.tex })); tvScr.rotation.y = Math.PI / 2; tvScr.position.set(-2.918, 1.62, 0.3); root.add(tvScr);
    rbox(0.07, 0.07, 1.1, 0.02, "#171a1f", -2.88, 1.03, 0.3); rbox(0.46, 0.5, 2.0, 0.02, "#b98350", -2.74, 0.25, 0.3); box(0.01, 0.34, 0.9, "#9a6a3c", -2.505, 0.25, -0.1); box(0.01, 0.34, 0.9, "#9a6a3c", -2.505, 0.25, 0.7);
    var tvGlow = plight(0xbfd8ff, 0.45, 4.2, -2.2, 1.6, 0.3);
    rbox(1.9, 0.02, 2.5, 0.005, "#aeb6bd", -1.5, 0.02, 0.3);
    rbox(0.9, 0.35, 2.1, 0.06, "#4d5f73", -1.2, 0.2, 0.3); rbox(0.24, 0.55, 2.1, 0.06, "#4d5f73", -0.82, 0.45, 0.3);
    rbox(0.7, 0.14, 0.95, 0.05, "#5d7087", -1.28, 0.44, -0.2); rbox(0.7, 0.14, 0.95, 0.05, "#5d7087", -1.28, 0.44, 0.8);
    rbox(0.9, 0.3, 0.2, 0.06, "#41526a", -1.2, 0.5, -0.82); rbox(0.9, 0.3, 0.2, 0.06, "#41526a", -1.2, 0.5, 1.42);
    rbox(0.2, 0.3, 0.7, 0.05, "#d6894b", -0.95, 0.62, 0.0);
    cyl(0.36, 0.36, 0.04, "#b98350", -2.0, 0.34, 0.3, 36); cyl(0.04, 0.04, 0.3, "#23272d", -2.0, 0.17, 0.3, 12); cyl(0.2, 0.2, 0.02, "#23272d", -2.0, 0.01, 0.3, 24);
    blob(-1.2, 0.3, 2.4, 3.0, 0.8);
    function plant(x, z, s) {
      var gp = new THREE.Group(); gp.position.set(x, 0, z); gp.scale.set(s, s, s); root.add(gp);
      var pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.34, 24), M("#e9e4da", 0.8)); pot.position.y = 0.17; pot.castShadow = true; gp.add(pot);
      for (var i = 0; i < 9; i++) { var a = i / 9 * 6.28, st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.4 + (i % 3) * 0.1, 5), M("#3a7d44", 0.8)); st.position.set(Math.cos(a) * 0.05, 0.5, Math.sin(a) * 0.05); st.rotation.z = Math.cos(a) * 0.5; st.rotation.x = Math.sin(a) * 0.5; gp.add(st);
        var lf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), M(i % 2 ? "#3f9a56" : "#2e8a4a", 0.6)); lf.scale.set(1, 0.08, 0.75); lf.position.set(Math.cos(a) * 0.17, 0.72 + (i % 3) * 0.1, Math.sin(a) * 0.17); lf.rotation.set(Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5); lf.castShadow = true; gp.add(lf); }
      blob(x, z, 0.8 * s, 0.8 * s, 0.7);
    }
    plant(-2.55, 2.1, 1.4); plant(2.9, 2.2, 1.3);
    function pendant(x, y, z) {
      cyl(0.008, 0.008, 3.6 - y, "#222", x, (y + 3.6) / 2, z, 6);
      var dome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 14, 0, 6.3, 0, 1.57), new THREE.MeshStandardMaterial({ color: C("#1e2228"), roughness: 0.4, metalness: 0.5, side: THREE.DoubleSide })); add(dome, x, y, z);
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshBasicMaterial({ color: C("#fff0cf") })); bulb.position.set(x, y - 0.06, z); root.add(bulb);
      plight(0xffe0b0, 0.5, 3.6, x, y - 0.25, z);
    }
    pendant(-1.4, 2.3, -0.3); pendant(-1.4, 2.3, 0.9);
    plight(0xeaf2ff, 0.55, 4.8, -1.6, 2.8, -1.4); plight(0xeaf2ff, 0.5, 4.8, 1.2, 2.8, -1.4);

    /* ---- camera ---- */
    var K = [
      { p: [8.8, 7.2, 10.0], t: [0, 1.3, 0] },
      { p: [-0.5, 1.9, 2.5], t: [-1.65, 1.2, -2.65] },
      { p: [3.2, 2.4, 2.4], t: [1.1, 1.2, -2.65] },
      { p: [0.9, 2.2, 3.8], t: [2.3, 0.8, 0.2] },
      { p: [1.4, 2.3, 3.4], t: [-2.7, 1.3, 0.3] }
    ];
    var NS = K.length - 1;
    var zoomK = 1, tp = new THREE.Vector3(), tt = new THREE.Vector3();
    function pose(s) {
      s = Math.min(NS, Math.max(0, s)); var i = Math.min(NS - 1, Math.floor(s)), f = smooth((s - i - 0.2) / 0.6), a = K[i], b = K[i + 1];
      tt.set(a.t[0] + (b.t[0] - a.t[0]) * f, a.t[1] + (b.t[1] - a.t[1]) * f, a.t[2] + (b.t[2] - a.t[2]) * f);
      tp.set(a.p[0] + (b.p[0] - a.p[0]) * f, a.p[1] + (b.p[1] - a.p[1]) * f, a.p[2] + (b.p[2] - a.p[2]) * f);
      tp.sub(tt).multiplyScalar(zoomK).add(tt);
    }
    var STOPS = [["#e3e8ee", "#c4cfdb"], ["#e6edf5", "#b9c9dc"], ["#fbe9d9", "#f2c9a6"], ["#dff1ee", "#a6d3cb"], ["#dfe5f2", "#a9b8d9"]];
    function bgAt(s) {
      s = Math.min(NS, Math.max(0, s)); var i = Math.min(NS - 1, Math.floor(s)), f = smooth((s - i - 0.2) / 0.6), st = storyEl.style;
      st.setProperty("--stage-a", mixHex(STOPS[i][0], STOPS[i + 1][0], f)); st.setProperty("--stage-b", mixHex(STOPS[i][1], STOPS[i + 1][1], f));
    }
    var W = 1, H = 1, asp = 1;
    function resize() { W = innerWidth; H = innerHeight; asp = W / H; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.setSize(W, H, false); camera.aspect = asp; camera.fov = asp < 0.8 ? 52 : asp < 1.2 ? 40 : 30; zoomK = asp < 0.8 ? 1.12 : 1; camera.updateProjectionMatrix(); }
    addEventListener("resize", resize); resize();
    var mx = 0, my = 0, smx = 0, smy = 0;
    function onMove(e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }
    addEventListener("pointermove", onMove, { passive: true });
    var target = 0, ps = 0;
    function readS() { var r = storyEl.getBoundingClientRect(), tot = Math.max(1, r.height - innerHeight); target = Math.min(NS, Math.max(0, -r.top / tot * NS)); return r; }
    readS(); ps = target;
    var raf = 0, alive = true;
    function loop(t) {
      if (!alive) return;
      var r = readS(), vis = r.bottom > -50 && r.top < innerHeight + 50;
      if (vis) {
        ps = reduce ? target : ps + (target - ps) * 0.09; if (Math.abs(target - ps) < 0.0005) ps = target;
        smx += (mx - smx) * 0.05; smy += (my - smy) * 0.05;
        pose(ps);
        camera.position.set(tp.x + smx * 0.2, tp.y - smy * 0.12, tp.z); camera.lookAt(tt);
        var amt = smooth(Math.min(1, ps * 2.2));
        if (asp < 0.8) camera.setViewOffset(W, H, 0, H * 0.16 * amt, W, H); else camera.setViewOffset(W, H, W * 0.13 * (0.35 + 0.65 * amt), 0, W, H);
        var s = reduce ? 0 : t * 0.001;
        washers.forEach(function (w, i) { w.drum.rotation.z = s * (1.4 + i * 0.3); });
        bgAt(ps); onProgress(ps);
        renderer.render(scene, camera);
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return {
      redraw: function () { texList.forEach(function (o) { o.draw(); }); },
      goto: function (i) { var r = storyEl.getBoundingClientRect(), tot = Math.max(1, r.height - innerHeight); scrollTo({ top: scrollY + r.top + tot * i / NS + 1, behavior: reduce ? "auto" : "smooth" }); },
      dispose: function () { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", onMove); renderer.dispose(); }
    };
  }
