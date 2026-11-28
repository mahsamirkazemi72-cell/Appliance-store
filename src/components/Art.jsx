import { shade } from "../utils";

/* Simple flat illustrations used as product images. */
export default function Art({ kind, c }) {
  const d = shade(c, -0.28), l = shade(c, 0.4);
  let g;
  switch (kind) {
    case "fridge":
      g = (
        <g>
          <rect x="34" y="10" width="52" height="100" rx="6" fill={c} />
          <rect x="34" y="44" width="52" height="3" fill={d} />
          <rect x="41" y="20" width="4" height="18" rx="2" fill="#fff" opacity=".85" />
          <rect x="41" y="56" width="4" height="32" rx="2" fill="#fff" opacity=".85" />
          <rect x="39" y="14" width="42" height="4" rx="2" fill={l} opacity=".55" />
        </g>
      );
      break;
    case "fridge2":
      g = (
        <g>
          <rect x="24" y="10" width="72" height="100" rx="6" fill={c} />
          <rect x="59" y="14" width="2" height="92" fill={d} />
          <rect x="52" y="34" width="4" height="30" rx="2" fill="#fff" opacity=".85" />
          <rect x="64" y="34" width="4" height="30" rx="2" fill="#fff" opacity=".85" />
          <rect x="30" y="26" width="16" height="22" rx="3" fill="#0e1620" />
          <rect x="33" y="31" width="10" height="3" rx="1.5" fill="#6ad4ff" />
          <rect x="72" y="40" width="18" height="26" rx="3" fill={d} opacity=".7" />
        </g>
      );
      break;
    case "washer":
      g = (
        <g>
          <rect x="26" y="12" width="68" height="96" rx="8" fill={c} />
          <rect x="26" y="12" width="68" height="20" rx="8" fill={d} />
          <circle cx="40" cy="22" r="4.5" fill={l} />
          <rect x="56" y="19" width="28" height="6" rx="3" fill="#8fd8ff" />
          <circle cx="60" cy="70" r="28" fill={d} />
          <circle cx="60" cy="70" r="22" fill="#d6e9f4" opacity=".9" />
          <circle cx="60" cy="70" r="14" fill="#7fa6c0" />
          <circle cx="54" cy="64" r="4" fill="#fff" opacity=".6" />
        </g>
      );
      break;
    case "dish":
      g = (
        <g>
          <rect x="24" y="16" width="72" height="90" rx="7" fill={c} />
          <rect x="24" y="16" width="72" height="16" rx="7" fill="#1a2230" />
          <rect x="68" y="22" width="20" height="4" rx="2" fill="#6ad4ff" />
          <rect x="34" y="44" width="52" height="5" rx="2.5" fill="#fff" opacity=".85" />
          <rect x="32" y="56" width="56" height="42" rx="4" fill={d} opacity=".45" />
        </g>
      );
      break;
    case "tv":
      g = (
        <g>
          <rect x="10" y="22" width="100" height="62" rx="4" fill="#12161c" />
          <rect x="14" y="26" width="92" height="54" rx="2" fill={c} />
          <path d="M14 80V62l22-14 18 12 20-18 32 24v14z" fill={d} opacity=".85" />
          <circle cx="84" cy="42" r="6" fill="#ffd27a" />
          <rect x="52" y="84" width="16" height="12" fill="#12161c" />
          <rect x="38" y="96" width="44" height="5" rx="2.5" fill="#12161c" />
        </g>
      );
      break;
    case "bar":
      g = (
        <g>
          <rect x="10" y="48" width="100" height="22" rx="11" fill={d} />
          <rect x="16" y="54" width="88" height="10" rx="5" fill={c} />
          <circle cx="24" cy="59" r="2.2" fill="#fff" opacity=".7" />
          <circle cx="96" cy="59" r="2.2" fill="#6ad4ff" />
        </g>
      );
      break;
    case "ac":
      g = (
        <g>
          <rect x="8" y="26" width="104" height="40" rx="14" fill="#f4f6f8" stroke={c} strokeWidth="2.5" />
          <rect x="16" y="52" width="88" height="6" rx="3" fill={d} />
          <circle cx="98" cy="36" r="3" fill="#5fd0ff" />
          <path d="M26 76c8 10 16 10 24 0s16-10 24 0 16 10 22 2M26 90c8 10 16 10 24 0s16-10 24 0 16 10 22 2" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
        </g>
      );
      break;
    case "micro":
      g = (
        <g>
          <rect x="12" y="32" width="96" height="62" rx="7" fill={c} />
          <rect x="20" y="40" width="56" height="46" rx="4" fill="#10151b" />
          <rect x="24" y="44" width="20" height="38" rx="2" fill="#fff" opacity=".12" />
          <circle cx="92" cy="50" r="6" fill={l} />
          <rect x="84" y="64" width="16" height="4" rx="2" fill="#fff" opacity=".8" />
          <rect x="84" y="72" width="16" height="4" rx="2" fill="#fff" opacity=".8" />
        </g>
      );
      break;
    case "hood":
      g = (
        <g>
          <rect x="48" y="8" width="24" height="48" rx="3" fill={c} />
          <path d="M14 78L38 52h44l24 26z" fill={d} />
          <rect x="30" y="78" width="60" height="6" rx="3" fill="#fff2cf" opacity=".9" />
        </g>
      );
      break;
    case "cook":
      g = (
        <g>
          <rect x="14" y="30" width="92" height="60" rx="8" fill={c} />
          {[[38, 50], [82, 50], [38, 72], [82, 72]].map((p, i) => (
            <g key={i}><circle cx={p[0]} cy={p[1]} r="12" fill="none" stroke={l} strokeWidth="3" /><circle cx={p[0]} cy={p[1]} r="4" fill={l} /></g>
          ))}
          <circle cx="60" cy="61" r="7" fill={d} />
        </g>
      );
      break;
    case "freezer":
      g = (
        <g>
          <rect x="34" y="10" width="52" height="100" rx="6" fill={c} />
          {[18, 36, 54, 72, 90].map((y) => <g key={y}><rect x="38" y={y} width="44" height="14" rx="3" fill={d} opacity=".35" /><rect x="52" y={y + 4} width="16" height="3.5" rx="1.7" fill="#fff" opacity=".9" /></g>)}
        </g>
      );
      break;
    case "chest":
      g = (
        <g>
          <rect x="10" y="50" width="100" height="46" rx="6" fill={c} />
          <rect x="8" y="40" width="104" height="16" rx="6" fill={d} />
          <rect x="48" y="45" width="24" height="5" rx="2.5" fill="#fff" opacity=".85" />
          <circle cx="26" cy="102" r="5" fill="#2a2f35" /><circle cx="94" cy="102" r="5" fill="#2a2f35" />
          <rect x="18" y="64" width="84" height="3" rx="1.5" fill={l} opacity=".5" />
        </g>
      );
      break;
    case "mini":
      g = (
        <g>
          <rect x="36" y="30" width="48" height="76" rx="6" fill={c} />
          <rect x="36" y="48" width="48" height="2.5" fill={d} />
          <rect x="42" y="36" width="3.5" height="8" rx="1.7" fill="#fff" opacity=".85" />
          <rect x="42" y="58" width="3.5" height="24" rx="1.7" fill="#fff" opacity=".85" />
          <rect x="40" y="106" width="8" height="4" fill={d} /><rect x="72" y="106" width="8" height="4" fill={d} />
        </g>
      );
      break;
    case "glassfridge":
      g = (
        <g>
          <rect x="32" y="10" width="56" height="100" rx="6" fill={d} />
          <rect x="37" y="15" width="46" height="90" rx="3" fill="#cfe8f3" opacity=".9" />
          {[40, 66, 92].map((y) => <rect key={y} x="37" y={y} width="46" height="2.5" fill={d} opacity=".6" />)}
          {[44, 54, 64, 74].map((x) => <rect key={x} x={x} y="48" width="5" height="16" rx="2" fill="#2f9aa8" />)}
          {[44, 54, 64, 74].map((x) => <rect key={x + "b"} x={x} y="74" width="5" height="16" rx="2" fill="#f2b134" />)}
        </g>
      );
      break;
    case "topload":
      g = (
        <g>
          <rect x="26" y="34" width="68" height="74" rx="7" fill={c} />
          <rect x="22" y="14" width="76" height="26" rx="6" fill={d} />
          <rect x="30" y="20" width="60" height="14" rx="3" fill="#cfe6f2" opacity=".85" />
          <circle cx="42" cy="52" r="4.5" fill={l} />
          <rect x="56" y="49" width="28" height="6" rx="3" fill="#8fd8ff" />
          <circle cx="60" cy="86" r="14" fill={d} opacity=".5" />
        </g>
      );
      break;
    case "dryer":
      g = (
        <g>
          <rect x="26" y="12" width="68" height="96" rx="8" fill={c} />
          <rect x="26" y="12" width="68" height="20" rx="8" fill={d} />
          <circle cx="40" cy="22" r="4.5" fill={l} />
          <rect x="56" y="19" width="28" height="6" rx="3" fill="#ffb27a" />
          <circle cx="60" cy="70" r="28" fill={d} />
          <circle cx="60" cy="70" r="22" fill="#e9d8c6" opacity=".9" />
          <path d="M46 66c4-6 8 6 12 0s8 6 12 0M46 78c4-6 8 6 12 0s8 6 12 0" stroke="#e07a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
      break;
    case "combo":
      g = (
        <g>
          <rect x="26" y="12" width="68" height="96" rx="8" fill={c} />
          <rect x="26" y="12" width="68" height="20" rx="8" fill={d} />
          <rect x="56" y="19" width="28" height="6" rx="3" fill="#8fd8ff" />
          <circle cx="60" cy="70" r="28" fill={d} />
          <path d="M60 48a22 22 0 0 1 0 44z" fill="#d6e9f4" />
          <path d="M60 48a22 22 0 0 0 0 44z" fill="#e9d8c6" />
          <circle cx="60" cy="70" r="12" fill="#7fa6c0" opacity=".7" />
        </g>
      );
      break;
    case "portable":
      g = (
        <g>
          <rect x="38" y="10" width="44" height="98" rx="14" fill="#f4f6f8" stroke={c} strokeWidth="2.5" />
          {[20, 28, 36, 44].map((y) => <rect key={y} x="46" y={y} width="28" height="3" rx="1.5" fill={c} opacity=".7" />)}
          <rect x="48" y="58" width="24" height="10" rx="3" fill="#10151b" />
          <rect x="52" y="62" width="10" height="2.5" rx="1.2" fill="#6ad4ff" />
          <rect x="52" y="78" width="16" height="12" rx="3" fill={d} opacity=".5" />
          <circle cx="48" cy="112" r="4" fill="#2a2f35" /><circle cx="72" cy="112" r="4" fill="#2a2f35" />
        </g>
      );
      break;
    case "dehum":
      g = (
        <g>
          <rect x="32" y="16" width="56" height="88" rx="10" fill={c} />
          {[26, 33, 40, 47].map((y) => <rect key={y} x="40" y={y} width="40" height="3" rx="1.5" fill="#fff" opacity=".6" />)}
          <rect x="40" y="58" width="22" height="9" rx="3" fill="#10151b" />
          <path d="M60 78c-8 9-8 15 0 15s8-6 0-15z" fill="#8fd8ff" />
          <circle cx="44" cy="108" r="4" fill="#2a2f35" /><circle cx="76" cy="108" r="4" fill="#2a2f35" />
        </g>
      );
      break;
    case "laser":
      g = (
        <g>
          <rect x="8" y="14" width="104" height="62" rx="4" fill="#12161c" />
          <rect x="12" y="18" width="96" height="54" rx="2" fill={c} />
          <path d="M12 72V54l24-14 18 12 20-18 34 26v14z" fill={d} opacity=".9" />
          <circle cx="86" cy="32" r="6" fill="#ffd27a" />
          <rect x="22" y="88" width="76" height="14" rx="6" fill="#e9edf0" stroke={d} strokeWidth="2" />
          <path d="M60 88L46 76h28z" fill="#ffe7a8" opacity=".7" />
        </g>
      );
      break;
    case "projector":
      g = (
        <g>
          <rect x="18" y="50" width="76" height="34" rx="10" fill="#e9edf0" stroke={d} strokeWidth="2.5" />
          <circle cx="40" cy="67" r="11" fill="#12161c" />
          <circle cx="40" cy="67" r="6" fill={c} />
          <rect x="62" y="60" width="22" height="3" rx="1.5" fill={d} opacity=".6" /><rect x="62" y="68" width="22" height="3" rx="1.5" fill={d} opacity=".6" />
          <path d="M96 62l16-14v38z" fill="#ffe7a8" opacity=".6" />
        </g>
      );
      break;
    case "theater":
      g = (
        <g>
          <rect x="8" y="26" width="22" height="70" rx="5" fill={c} /><circle cx="19" cy="42" r="6" fill={d} /><circle cx="19" cy="70" r="9" fill={d} />
          <rect x="90" y="26" width="22" height="70" rx="5" fill={c} /><circle cx="101" cy="42" r="6" fill={d} /><circle cx="101" cy="70" r="9" fill={d} />
          <rect x="38" y="62" width="44" height="22" rx="5" fill={c} /><circle cx="50" cy="73" r="6" fill={d} /><circle cx="70" cy="73" r="6" fill={d} />
        </g>
      );
      break;
    case "oven":
      g = (
        <g>
          <rect x="18" y="18" width="84" height="88" rx="6" fill={c} />
          <rect x="18" y="18" width="84" height="16" rx="6" fill={d} />
          {[34, 50, 66, 82].map((x) => <circle key={x} cx={x} cy="26" r="3.6" fill={l} />)}
          <rect x="30" y="46" width="60" height="50" rx="4" fill="#10151b" />
          <rect x="34" y="50" width="22" height="42" rx="2" fill="#fff" opacity=".1" />
          <rect x="30" y="40" width="60" height="4" rx="2" fill="#e9edf0" />
        </g>
      );
      break;
    case "range":
      g = (
        <g>
          <rect x="22" y="10" width="76" height="14" rx="4" fill={d} />
          {[40, 80].map((x) => <circle key={x} cx={x} cy="17" r="4" fill={l} />)}
          <rect x="22" y="26" width="76" height="82" rx="6" fill={c} />
          {[36, 52, 68, 84].map((x) => <circle key={x} cx={x} cy="34" r="3.2" fill={l} />)}
          <rect x="30" y="46" width="60" height="54" rx="4" fill="#10151b" />
          <rect x="34" y="50" width="20" height="46" rx="2" fill="#fff" opacity=".1" />
          <rect x="32" y="42" width="56" height="4" rx="2" fill="#e9edf0" />
        </g>
      );
      break;
    case "french":
      g = (
        <g>
          <rect x="28" y="8" width="64" height="104" rx="6" fill={c} />
          <rect x="59" y="12" width="2" height="54" fill="#0a0c0f" />
          <rect x="30" y="68" width="60" height="2.5" fill="#0a0c0f" />
          <rect x="54" y="22" width="3.5" height="30" rx="1.7" fill="#fff" opacity=".8" />
          <rect x="62.5" y="22" width="3.5" height="30" rx="1.7" fill="#fff" opacity=".8" />
          <rect x="44" y="84" width="32" height="3.5" rx="1.7" fill="#fff" opacity=".8" />
        </g>
      );
      break;
    case "mini":
      g = (
        <g>
          <rect x="34" y="42" width="52" height="64" rx="6" fill={c} />
          <rect x="34" y="62" width="52" height="2.5" fill={d} />
          <rect x="40" y="48" width="3.5" height="10" rx="1.7" fill="#fff" opacity=".85" />
          <rect x="40" y="70" width="3.5" height="18" rx="1.7" fill="#fff" opacity=".85" />
        </g>
      );
      break;
    case "chest":
      g = (
        <g>
          <rect x="14" y="44" width="92" height="52" rx="6" fill={c} />
          <rect x="12" y="38" width="96" height="12" rx="5" fill={l} />
          <rect x="46" y="66" width="28" height="4" rx="2" fill="#fff" opacity=".85" />
          <rect x="22" y="96" width="8" height="6" fill={d} />
          <rect x="90" y="96" width="8" height="6" fill={d} />
        </g>
      );
      break;
    case "upright":
      g = (
        <g>
          <rect x="34" y="12" width="52" height="98" rx="6" fill={c} />
          {[34, 52, 70, 88].map((y) => <rect key={y} x="38" y={y} width="44" height="2.5" fill={d} />)}
          {[22, 40, 58, 76, 94].map((y) => <rect key={y} x="52" y={y} width="16" height="3" rx="1.5" fill="#fff" opacity=".8" />)}
        </g>
      );
      break;
    case "wine":
      g = (
        <g>
          <rect x="32" y="10" width="56" height="100" rx="6" fill="#1b2430" />
          <rect x="37" y="16" width="46" height="88" rx="3" fill="#0b1118" />
          {[28, 52, 76].map((y) => [0, 1, 2].map((k) => <rect key={y + "-" + k} x={42 + k * 13} y={y} width="8" height="18" rx="3" fill={k % 2 ? "#3f7a4a" : "#6a4a2e"} />))}
          <rect x="37" y="46" width="46" height="2" fill="#6ad4ff" opacity=".9" />
          <rect x="37" y="70" width="46" height="2" fill="#6ad4ff" opacity=".9" />
        </g>
      );
      break;
    case "washtop":
      g = (
        <g>
          <rect x="26" y="22" width="68" height="88" rx="8" fill={c} />
          <rect x="26" y="14" width="68" height="16" rx="6" fill={d} />
          <ellipse cx="60" cy="40" rx="24" ry="8" fill="#d6e9f4" />
          <ellipse cx="60" cy="40" rx="18" ry="5" fill="#7fa6c0" />
          <rect x="36" y="18" width="20" height="5" rx="2.5" fill="#8fd8ff" />
          <circle cx="78" cy="21" r="3" fill={l} />
        </g>
      );
      break;
    case "dryer":
      g = (
        <g>
          <rect x="26" y="12" width="68" height="96" rx="8" fill={c} />
          <rect x="26" y="12" width="68" height="20" rx="8" fill={d} />
          <rect x="56" y="19" width="28" height="6" rx="3" fill="#ffd27a" />
          <circle cx="60" cy="70" r="28" fill={d} />
          <circle cx="60" cy="70" r="22" fill="#e6efe9" opacity=".85" />
          <path d="M48 70c4-10 20-10 24 0" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
      break;
    case "laser":
      g = (
        <g>
          <rect x="8" y="14" width="104" height="58" rx="3" fill="#12161c" />
          <rect x="12" y="18" width="96" height="50" rx="2" fill={c} />
          <path d="M12 68V50l24-14 20 12 22-18 30 22v16z" fill="#6a7384" opacity=".8" />
          <rect x="24" y="82" width="72" height="16" rx="6" fill="#12161c" />
          <circle cx="40" cy="90" r="4" fill="#ff8a3d" />
          <rect x="52" y="87" width="36" height="6" rx="3" fill="#2f3540" />
        </g>
      );
      break;
    case "proj":
      g = (
        <g>
          <rect x="22" y="40" width="76" height="40" rx="10" fill={c} />
          <circle cx="44" cy="60" r="12" fill="#12161c" />
          <circle cx="44" cy="60" r="6" fill="#6a7384" />
          <rect x="66" y="52" width="22" height="3" rx="1.5" fill="#fff" opacity=".6" />
          <rect x="66" y="60" width="22" height="3" rx="1.5" fill="#fff" opacity=".6" />
          <path d="M18 56L4 42M18 64L4 78" stroke="#ff8a3d" strokeWidth="3" strokeLinecap="round" opacity=".7" />
        </g>
      );
      break;
    case "sbar":
      g = (
        <g>
          <rect x="8" y="46" width="104" height="20" rx="10" fill={d} />
          <rect x="14" y="52" width="92" height="8" rx="4" fill={c} />
          <circle cx="26" cy="56" r="2" fill="#fff" opacity=".7" />
          <rect x="82" y="78" width="26" height="30" rx="5" fill={d} />
          <circle cx="95" cy="93" r="8" fill={c} />
        </g>
      );
      break;
    case "theatre":
      g = (
        <g>
          <rect x="8" y="50" width="52" height="14" rx="7" fill={d} />
          {[[70, 28], [96, 28], [70, 70], [96, 70]].map((p, i) => <g key={i}><rect x={p[0]} y={p[1]} width="16" height="30" rx="4" fill={c} /><circle cx={p[0] + 8} cy={p[1] + 20} r="5" fill={d} /></g>)}
        </g>
      );
      break;
    case "acfloor":
      g = (
        <g>
          <rect x="38" y="8" width="44" height="104" rx="10" fill="#f4f6f8" stroke={c} strokeWidth="2.5" />
          <rect x="44" y="16" width="32" height="6" rx="3" fill={d} />
          <circle cx="60" cy="52" r="14" fill="none" stroke={c} strokeWidth="2.5" />
          <path d="M60 40v24M48 52h24M51 43l18 18M69 43L51 61" stroke={c} strokeWidth="1.8" />
          {[78, 86, 94].map((y) => <rect key={y} x="46" y={y} width="28" height="3" rx="1.5" fill={d} opacity=".6" />)}
        </g>
      );
      break;
    case "acport":
      g = (
        <g>
          <rect x="38" y="16" width="44" height="86" rx="10" fill="#f4f6f8" stroke={c} strokeWidth="2.5" />
          <rect x="46" y="24" width="28" height="8" rx="3" fill="#10151b" />
          <circle cx="68" cy="28" r="1.8" fill="#5fd0ff" />
          {[44, 52, 60, 68].map((y) => <rect key={y} x="46" y={y} width="28" height="3" rx="1.5" fill={d} opacity=".5" />)}
          <circle cx="46" cy="106" r="4" fill="#2a2f35" />
          <circle cx="74" cy="106" r="4" fill="#2a2f35" />
          <path d="M82 40c14 0 22 6 26 14" stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      );
      break;
    case "dehum":
      g = (
        <g>
          <rect x="34" y="22" width="52" height="86" rx="10" fill="#f4f6f8" stroke={c} strokeWidth="2.5" />
          <rect x="42" y="30" width="36" height="8" rx="3" fill="#10151b" />
          <rect x="42" y="60" width="36" height="34" rx="5" fill={c} opacity=".35" />
          <path d="M60 66c-6 8-8 12-4 17a8 8 0 0 0 8 0c4-5 2-9-4-17z" fill={c} />
        </g>
      );
      break;
    case "oven":
      g = (
        <g>
          <rect x="14" y="20" width="92" height="84" rx="7" fill={c} />
          <rect x="22" y="28" width="76" height="10" rx="3" fill="#10151b" />
          <rect x="22" y="46" width="76" height="46" rx="4" fill="#10151b" />
          <rect x="26" y="50" width="26" height="38" rx="2" fill="#fff" opacity=".1" />
          <rect x="30" y="40" width="60" height="3.5" rx="1.7" fill="#cfd6d3" />
        </g>
      );
      break;
    case "range":
      g = (
        <g>
          <rect x="22" y="12" width="76" height="96" rx="6" fill={c} />
          <rect x="22" y="12" width="76" height="34" rx="6" fill="#23272d" />
          {[[40, 29], [60, 29], [80, 29]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="7" fill="none" stroke="#9aa3ad" strokeWidth="2.5" />)}
          <rect x="30" y="56" width="60" height="42" rx="3" fill="#10151b" />
          <rect x="34" y="50" width="52" height="3" rx="1.5" fill="#cfd6d3" />
        </g>
      );
      break;
    default:
      g = (
        <g>
          <rect x="52" y="10" width="8" height="64" rx="4" fill={d} />
          <path d="M56 70c-14 0-26 10-26 24h50c0-8-4-16-10-20z" fill={c} />
          <rect x="30" y="92" width="52" height="8" rx="4" fill={d} />
          <circle cx="40" cy="104" r="5" fill="#2a2f35" />
          <circle cx="74" cy="104" r="5" fill="#2a2f35" />
        </g>
      );
  }
  return <svg viewBox="0 0 120 120" aria-hidden="true">{g}</svg>;
}
