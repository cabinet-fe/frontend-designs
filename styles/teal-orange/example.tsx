import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Switch, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#logline', label: '梗概' },
  { href: '#stills', label: '剧照' },
  { href: '#roles', label: '人物' },
  { href: '#credits', label: '演职员' },
]

export default function Example() {
  return (
    <article data-surface data-style="teal-orange">
      <SiteNav />
      <main>
        <Hero />
        <Logline />
        <Stills />
        <Characters />
        <Ticketing />
        <Quote />
        <Billing />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 潮汐影业 · 《夜潮》12.18 全线开画</p>
    </article>
  )
}

/* 图标 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Hero 插画：雨夜的江城。上部天空刻意均匀，留给片名 */

function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 1200 502"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="雨夜的江城：对岸楼群亮着零星灯火，江面上一艘轮渡正驶过，码头路灯连成一排橙光，一个撑伞的人站在堤上"
    >
      <defs>
        <linearGradient id="teal-orange-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D1B22" />
          <stop offset="0.62" stopColor="#0D1B22" />
          <stop offset="1" stopColor="#142931" />
        </linearGradient>
        <linearGradient id="teal-orange-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#142931" />
          <stop offset="0.4" stopColor="#101F25" />
          <stop offset="1" stopColor="#0A1418" />
        </linearGradient>
        <radialGradient id="teal-orange-halo">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.85" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="teal-orange-neon">
          <stop offset="0" stopColor="#45CFC9" stopOpacity="0.5" />
          <stop offset="1" stopColor="#45CFC9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="teal-orange-flare" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7FD9D3" stopOpacity="0" />
          <stop offset="0.5" stopColor="#7FD9D3" stopOpacity="0.8" />
          <stop offset="1" stopColor="#7FD9D3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="teal-orange-streak-o" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.5" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="teal-orange-streak-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#45CFC9" stopOpacity="0.45" />
          <stop offset="1" stopColor="#45CFC9" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* 天空：占画面上 68%，给片名留干净的底 */}
      <rect width="1200" height="340" fill="url(#teal-orange-sky)" />

      {/* 远景楼群：一条天际线剪影 */}
      <g fill="#0F2129">
        <path d="M0 340V214h48v-18h36v-16h34v26h50v-36h26v22h58v-14h30v22h64v-36h36v24h38v-16h46v18h70v-32h40v24h40v-16h40v26h50v-14h38v-10h62v18h46v-28h40v18h68v22h42v-28h64v24h46v14h88V340Z" />
        <rect x="458" y="124" width="3" height="48" />
        <rect x="672" y="132" width="3" height="34" />
      </g>

      {/* 中景楼面 */}
      <g fill="#142931">
        <rect x="40" y="240" width="90" height="100" />
        <rect x="150" y="252" width="70" height="88" />
        <rect x="250" y="236" width="110" height="104" />
        <rect x="390" y="246" width="80" height="94" />
        <rect x="500" y="232" width="120" height="108" />
        <rect x="650" y="244" width="90" height="96" />
        <rect x="770" y="238" width="100" height="102" />
        <rect x="900" y="250" width="80" height="90" />
        <rect x="1010" y="236" width="90" height="104" />
        <rect x="1120" y="246" width="80" height="94" />
      </g>

      {/* 灯火：暖窗为主，点缀青窗与几扇最亮的白窗 */}
      {[[262, 244], [276, 244], [288, 254], [402, 256], [416, 256], [518, 242], [530, 252], [666, 254], [680, 254], [788, 248], [800, 258], [918, 260], [1028, 246], [1042, 256]].map(
        ([x, y]) => (
          <rect key={x} x={x} y={y} width="5" height="7" fill="#C97F42" opacity="0.85" />
        ),
      )}
      {[[542, 244], [702, 252], [932, 256]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="5" height="7" fill="#7FD9D3" opacity="0.6" />
      ))}
      {[[430, 180], [438, 190], [664, 174]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="4" height="6" fill="#E9F2F2" opacity="0.9" />
      ))}

      {/* 霓虹招牌与吊机 */}
      <g className="neon">
        <ellipse cx="601" cy="260" rx="30" ry="44" fill="url(#teal-orange-neon)" />
        <rect x="596" y="236" width="10" height="48" rx="2" fill="#45CFC9" />
      </g>
      <g fill="#060D11" stroke="#060D11">
        <rect x="1116" y="212" width="7" height="130" stroke="none" />
        <rect x="1052" y="208" width="132" height="5" stroke="none" />
        <rect x="1148" y="213" width="26" height="10" stroke="none" />
        <path d="M1056 213l63 30M1178 213l-59 30" fill="none" strokeWidth="1.5" />
        <path d="M1098 213v42" fill="none" strokeWidth="2" />
        <circle cx="1098" cy="258" r="2.5" stroke="none" fill="#F7A85C" />
      </g>

      {/* 堤岸 */}
      <rect y="338" width="1200" height="2" fill="#16333D" />
      <rect y="340" width="1200" height="18" fill="#0A1418" />

      {/* 路灯，一排橙光，每盏带一道横向 flare */}
      {[660, 800, 940, 1080].map((x) => (
        <g key={x}>
          <ellipse cx={x + 12} cy={252} rx={40} ry={18} fill="url(#teal-orange-halo)" />
          <ellipse cx={x + 12} cy={251} rx={95} ry={3.5} fill="url(#teal-orange-flare)" opacity="0.5" />
          <rect x={x - 1.5} y={246} width={3} height={98} fill="#060D11" />
          <rect x={x - 1.5} y={246} width={14} height={3} fill="#060D11" />
          <circle cx={x + 12} cy={251} r={4} fill="#F7A85C" />
        </g>
      ))}

      {/* 江面 */}
      <rect y="358" width="1200" height="144" fill="url(#teal-orange-river)" />

      {/* 倒影与波光 */}
      {[[40, 366, 300], [420, 380, 380], [880, 372, 280], [120, 396, 420], [700, 414, 360], [300, 452, 520], [40, 478, 300]].map(
        ([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={y > 380 ? 3 : 2.5} fill="#16333D" opacity={y > 380 ? 0.45 : 0.6} />
        ),
      )}
      {[660, 800, 940, 1080].map((x) => (
        <rect key={x} x={x + 8.5} y={362} width={7} height={100} fill="url(#teal-orange-streak-o)" opacity="0.6" />
      ))}
      <rect x="597" y="362" width="8" height="90" fill="url(#teal-orange-streak-t)" opacity="0.7" />

      {/* 轮渡 */}
      <g className="ferry">
        <rect x="560" y="378" width="2" height="20" fill="#060D11" />
        <circle cx="561" cy="376" r="2" fill="#F7A85C" />
        <rect x="524" y="396" width="108" height="16" rx="2" fill="#060D11" />
        <path d="M512 412h132l-16 18H528z" fill="#060D11" />
        {[532, 548, 564, 580, 596, 612].map((x) => (
          <rect key={x} x={x} y="400" width="7" height="5" fill="#F7A85C" />
        ))}
        <rect x="430" y="434" width="96" height="2.5" fill="#16333D" opacity="0.5" />
        <rect x="452" y="440" width="70" height="2.5" fill="#16333D" opacity="0.35" />
        <rect x="526" y="438" width="110" height="60" fill="url(#teal-orange-streak-o)" opacity="0.3" />
      </g>

      {/* 撑伞的人 */}
      <g>
        <ellipse cx="720" cy="341" rx="13" ry="2" fill="#16333D" opacity="0.6" />
        <circle cx="720" cy="294" r="6.5" fill="#060D11" />
        <path d="M713 340l2-31q1-13 5-15 4 2 5 15l2 31z" fill="#060D11" />
        <path d="M694 285q26-24 52 0-13-5-26-3-13-2-26 3z" fill="#060D11" />
        <path d="M712 274q20-6 31 9" fill="none" stroke="#F7A85C" strokeWidth="1.6" opacity="0.65" strokeLinecap="round" />
        <path d="M723 286l-4 32" fill="none" stroke="#060D11" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 雨 */}
      <path
        d="M90 62l-6 26M170 118l-6 26M250 84l-6 26M330 148l-6 26M410 66l-6 26M480 128l-6 26M560 92l-6 26M640 150l-6 26M720 74l-6 26M790 122l-6 26M870 88l-6 26M950 142l-6 26M1030 70l-6 26M1100 116l-6 26M60 180l-6 26M210 214l-6 26M390 196l-6 26M540 232l-6 26M700 206l-6 26M850 224l-6 26M1010 198l-6 26M1150 236l-6 26"
        stroke="#A7C9CF"
        strokeWidth="1.3"
        opacity="0.16"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* 剧照：四帧，两种画幅 */

/** 剧照一：轮渡靠岸 */
function FerryStill() {
  return (
    <svg className="still-art" viewBox="0 0 1200 502" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="teal-orange-f1-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#142931" />
          <stop offset="1" stopColor="#0A1418" />
        </linearGradient>
        <radialGradient id="teal-orange-f1-halo">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.8" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="teal-orange-f1-streak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.45" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="140" fill="#0D1B22" />
      <rect y="140" width="1200" height="34" fill="#0F2129" />
      <g fill="#C97F42" opacity="0.8">
        <rect x="120" y="148" width="5" height="7" />
        <rect x="340" y="150" width="5" height="7" />
        <rect x="520" y="147" width="5" height="7" />
        <rect x="1060" y="149" width="5" height="7" />
      </g>
      <rect y="174" width="1200" height="146" fill="url(#teal-orange-f1-water)" />
      {/* 靠岸的轮渡 */}
      <g>
        <rect x="760" y="216" width="2" height="26" fill="#060D11" />
        <circle cx="761" cy="213" r="2.5" fill="#F7A85C" />
        <rect x="700" y="240" width="150" height="22" rx="2" fill="#060D11" />
        <path d="M688 262h174l-22 30H710z" fill="#060D11" />
        {[712, 732, 752, 772, 792, 812].map((x) => (
          <rect key={x} x={x} y="246" width="9" height="7" fill="#F7A85C" />
        ))}
        <rect x="700" y="300" width="160" height="70" fill="url(#teal-orange-f1-streak)" opacity="0.55" />
      </g>
      {/* 缆绳与浮筒 */}
      <path d="M560 330q80 22 150 6" fill="none" stroke="#16333D" strokeWidth="2.5" />
      <rect x="548" y="322" width="12" height="10" fill="#060D11" />
      {/* 码头 */}
      <rect y="320" width="1200" height="4" fill="#16333D" />
      <rect y="324" width="1200" height="178" fill="#0A1418" />
      {/* 码头灯与两个提行李的剪影 */}
      <ellipse cx="180" cy="258" rx="42" ry="20" fill="url(#teal-orange-f1-halo)" />
      <rect x="168" y="250" width="3" height="74" fill="#060D11" />
      <rect x="168" y="250" width="16" height="3" fill="#060D11" />
      <circle cx="184" cy="256" r="4.5" fill="#F7A85C" />
      <g fill="#060D11">
        <circle cx="420" cy="290" r="6" />
        <path d="M413 324l1.5-24q1-8 5.5-9 4.5 1 5.5 9l1.5 24z" />
        <rect x="428" y="306" width="12" height="10" rx="1.5" />
        <circle cx="480" cy="292" r="6" />
        <path d="M473 324l1.5-22q1-8 5.5-9 4.5 1 5.5 9l1.5 22z" />
        <path d="M486 268q10-9 20 0-5-2-10-1-5-1-10 1z" />
      </g>
      <path d="M90 210l-5 22M300 240l-5 22M640 200l-5 22M900 216l-5 22M1120 244l-5 22" stroke="#A7C9CF" strokeWidth="1.3" opacity="0.14" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** 剧照二：雨后的仓库巷 */
function AlleyStill() {
  return (
    <svg className="still-art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="teal-orange-f2-neon">
          <stop offset="0" stopColor="#45CFC9" stopOpacity="0.5" />
          <stop offset="1" stopColor="#45CFC9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="teal-orange-f2-lamp">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.75" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="teal-orange-f2-streak-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#45CFC9" stopOpacity="0.4" />
          <stop offset="1" stopColor="#45CFC9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="teal-orange-f2-streak-o" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.35" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#0D1B22" />
      {/* 两壁夹出的巷子 */}
      <polygon points="0,0 250,72 250,430 0,500" fill="#0F2129" />
      <polygon points="800,0 550,72 550,430 800,500" fill="#142931" />
      <rect x="250" y="72" width="300" height="358" fill="#101F25" />
      {/* 巷底的窗 */}
      <rect x="368" y="180" width="26" height="34" fill="#C97F42" opacity="0.7" />
      <rect x="404" y="180" width="26" height="34" fill="#123037" />
      {/* 霓虹招牌，熄了半边 */}
      <g className="neon">
        <ellipse cx="564" cy="168" rx="34" ry="64" fill="url(#teal-orange-f2-neon)" />
        <rect x="556" y="104" width="16" height="76" rx="2" fill="#45CFC9" />
        <rect x="556" y="186" width="16" height="30" rx="2" fill="#123037" />
      </g>
      {/* 巷口的灯 */}
      <ellipse cx="402" cy="84" rx="46" ry="22" fill="url(#teal-orange-f2-lamp)" />
      <rect x="392" y="44" width="4" height="26" fill="#060D11" />
      <circle cx="400" cy="76" r="5" fill="#F7A85C" />
      {/* 湿地面与倒影 */}
      <rect y="430" width="800" height="70" fill="#0A1418" />
      <rect x="556" y="430" width="14" height="58" fill="url(#teal-orange-f2-streak-t)" />
      <rect x="394" y="430" width="12" height="46" fill="url(#teal-orange-f2-streak-o)" />
      <ellipse cx="420" cy="466" rx="96" ry="8" fill="#142931" opacity="0.8" />
      <rect x="356" y="464" width="70" height="2" fill="#7FD9D3" opacity="0.35" />
      {/* 墙沿接住的余光 */}
      <polygon points="250,72 250,78 60,120 60,112" fill="#16333D" opacity="0.8" />
      <polygon points="550,72 550,78 740,120 740,112" fill="#16333D" opacity="0.8" />
    </svg>
  )
}

/** 剧照三：凌晨的调度室 */
function ControlRoomStill() {
  return (
    <svg className="still-art" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="teal-orange-f3-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D1B22" />
          <stop offset="1" stopColor="#0A1418" />
        </linearGradient>
        <linearGradient id="teal-orange-f3-streak" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EC8F3F" stopOpacity="0.4" />
          <stop offset="1" stopColor="#EC8F3F" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="#060D11" />
      {/* 望着江面的窗 */}
      <rect x="70" y="80" width="400" height="220" fill="url(#teal-orange-f3-window)" />
      <rect x="70" y="128" width="400" height="16" fill="#0F2129" />
      <g fill="#C97F42" opacity="0.8">
        <rect x="140" y="132" width="4" height="6" />
        <rect x="240" y="133" width="4" height="6" />
        <rect x="360" y="132" width="4" height="6" />
      </g>
      <rect x="70" y="230" width="400" height="4" fill="#16333D" opacity="0.9" />
      <rect x="288" y="234" width="6" height="60" fill="url(#teal-orange-f3-streak)" />
      <g fill="#101F25">
        <rect x="70" y="80" width="400" height="10" />
        <rect x="70" y="80" width="10" height="220" />
        <rect x="460" y="80" width="10" height="220" />
        <rect x="262" y="80" width="10" height="220" />
        <rect x="70" y="290" width="400" height="10" />
      </g>
      {/* 操作台与屏幕 */}
      <rect x="120" y="356" width="560" height="24" rx="2" fill="#101F25" />
      <rect x="140" y="380" width="14" height="60" fill="#101F25" />
      <rect x="646" y="380" width="14" height="60" fill="#101F25" />
      <g className="neon">
        <rect x="180" y="296" width="96" height="60" rx="2" fill="#123037" />
        <rect x="188" y="304" width="80" height="44" fill="#45CFC9" opacity="0.55" />
        <rect x="316" y="288" width="112" height="68" rx="2" fill="#123037" />
        <rect x="324" y="296" width="96" height="52" fill="#7FD9D3" opacity="0.75" />
        <rect x="200" y="380" width="220" height="4" fill="#45CFC9" opacity="0.3" />
      </g>
      {/* 台灯与光锥 */}
      <polygon points="600,262 540,356 668,356" fill="#F7A85C" opacity="0.14" />
      <rect x="596" y="256" width="4" height="42" fill="#060D11" />
      <circle cx="598" cy="254" r="6" fill="#F7A85C" />
      {/* 背对银幕的人 */}
      <g fill="#060D11">
        <circle cx="472" cy="300" r="17" />
        <path d="M448 356q2-34 24-36 22 2 24 36z" />
        <rect x="452" y="356" width="40" height="10" rx="3" />
      </g>
      <path d="M459 292a17 17 0 0 1 26-2" fill="none" stroke="#7FD9D3" strokeWidth="1.6" opacity="0.5" />
    </svg>
  )
}

/** 剧照四：黎明前的防波堤 */
function BreakwaterStill() {
  return (
    <svg className="still-art" viewBox="0 0 1200 502" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="teal-orange-f4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D1B22" />
          <stop offset="0.7" stopColor="#142931" />
          <stop offset="1" stopColor="#16333D" />
        </linearGradient>
        <linearGradient id="teal-orange-f4-dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7A85C" stopOpacity="0" />
          <stop offset="1" stopColor="#F7A85C" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="teal-orange-f4-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7FD9D3" stopOpacity="0.22" />
          <stop offset="1" stopColor="#7FD9D3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="302" fill="url(#teal-orange-f4-sky)" />
      <rect y="286" width="1200" height="16" fill="url(#teal-orange-f4-dawn)" />
      <rect y="299" width="1200" height="3" fill="#F7A85C" opacity="0.85" />
      <g fill="#7FD9D3" opacity="0.35">
        <circle cx="360" cy="90" r="1.5" />
        <circle cx="620" cy="150" r="1.5" />
        <circle cx="880" cy="70" r="1.5" />
        <circle cx="1060" cy="170" r="1.5" />
      </g>
      {/* 灯塔与扫向海面的光 */}
      <polygon points="132,182 168,182 180,300 120,300" fill="#060D11" />
      <rect x="136" y="168" width="28" height="16" fill="#060D11" />
      <circle cx="150" cy="176" r="5.5" fill="#F7A85C" />
      <polygon points="152,170 1200,132 1200,208" fill="url(#teal-orange-f4-beam)" />
      {/* 海面 */}
      <rect y="302" width="1200" height="200" fill="#0A1418" />
      <rect x="142" y="306" width="10" height="120" fill="url(#teal-orange-f4-dawn)" opacity="0.7" />
      <g fill="#16333D">
        <rect x="320" y="330" width="380" height="2.5" opacity="0.6" />
        <rect x="760" y="352" width="330" height="2.5" opacity="0.5" />
        <rect x="180" y="398" width="460" height="3" opacity="0.4" />
        <rect x="700" y="446" width="380" height="3" opacity="0.35" />
      </g>
      {/* 防波堤的石堆 */}
      <path d="M0 502v-64l70-20 60 14 66-26 88 22 74-8 42 18v64z" fill="#060D11" />
      <path d="M204 432l30-10 12 12z" fill="#101F25" opacity="0.7" />
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="站点导航">
        <a className="brand" href="#">
          夜潮 <span className="brand-en">NIGHT TIDE</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#ticket" small className="nav-cta">
          购票
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#ticket" className="menu-cta">
            购票
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-label="夜潮 定档">
      <div className="screen">
        <HeroArt />
        <div className="flare" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">潮汐国际电影节 · 开幕影片</p>
          <h1 className="hero-title">夜潮</h1>
          <p className="hero-en">NIGHT TIDE</p>
          <p className="hero-tagline">潮起之前，江城无眠。</p>
          <p className="hero-date">
            <span className="hero-date-num">12.18</span> 全线开画
          </p>
          <Button href="#ticket" className="hero-cta">
            预订票
          </Button>
        </div>
      </div>
    </section>
  )
}

function Logline() {
  return (
    <section className="wrap section" id="logline">
      <header className="section-head">
        <p className="eyebrow">梗概 SYNOPSIS</p>
        <h2>台风登陆前七十二小时。</h2>
      </header>
      <div className="logline-grid">
        <p className="logline-body">
          轮渡调度员林晚在夜班监控里，看见了一个三天前就该离港的人。她报了警，调了录像，江面上始终没有船。
        </p>
        <p className="logline-body is-more">周五夜里，潮位涨到全年最高。有些事，要赶在潮水前面问清楚。</p>
      </div>
    </section>
  )
}

const STILLS = [
  { place: '轮渡码头', time: '23:47', note: '林晚在这里看见那个人。', wide: true, Art: FerryStill },
  { place: '仓库巷', time: '雨停后', note: '霓虹熄了半边。', wide: false, Art: AlleyStill },
  { place: '调度室', time: '02:12', note: '同一段录像，看了三遍。', wide: false, Art: ControlRoomStill },
  { place: '防波堤', time: '黎明前', note: '潮位表整夜在涨。', wide: true, Art: BreakwaterStill },
]

function Stills() {
  return (
    <section className="wrap section" id="stills">
      <header className="section-head">
        <p className="eyebrow">剧照 STILLS</p>
        <h2>先看几帧。</h2>
      </header>
      <div className="stills-grid">
        {STILLS.map(({ place, time, note, wide, Art }) => (
          <figure key={place} className={wide ? 'still is-wide' : 'still'}>
            <Art />
            <figcaption className="still-cap">
              <div className="still-cap-row">
                <span className="still-place">{place}</span>
                <span className="still-time">{time}</span>
              </div>
              <p className="still-note">{note}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const ROLES = [
  {
    name: '林晚',
    title: '轮渡调度员 · 值夜班',
    tags: ['目击者', '夜班', '档案干净'],
    bio: '调度室里最年轻的一双手。三天前，她按规程放行了一班空船；现在那班船的编号，出现在一份不该出现的名单上。',
  },
  {
    name: '陈国栋',
    title: '港务局老调度 · 退休返聘',
    tags: ['老江城', '守夜人'],
    bio: '在江边看了四十年潮水。他知道哪段堤岸从来淹不了，也知道哪一年的水位记录被人换过纸。',
  },
  {
    name: '小满',
    title: '实习记者 · 外来者',
    tags: ['外来者', '一支录音笔'],
    bio: '本来是来采访台风预报的，却在失物招领处认出一把不该在这里的伞。从那天起，她的问题比雨点还密。',
  },
  {
    name: '阿洪',
    title: '夜班船员 · 名单第一行',
    tags: ['失踪者', '名单第一行'],
    bio: '档案里写着「已离港南下」。可码头尽头的宵夜摊记得，前晚他还来问过今晚的潮讯。',
  },
]

function Characters() {
  const [role, setRole] = useState(0)
  const current = ROLES[role]
  return (
    <section className="wrap section" id="roles">
      <header className="section-head">
        <p className="eyebrow">人物 CAST</p>
        <h2>潮水边上的人。</h2>
      </header>
      <Card className="roles-card">
        <Tabs items={ROLES.map(({ name }) => name)} value={role} onChange={setRole} className="roles-tabs" />
        <div className="roles-body">
          <Avatar className="roles-avatar">{current.name[0]}</Avatar>
          <div className="roles-info">
            <h3 className="roles-name">{current.name}</h3>
            <p className="roles-title">{current.title}</p>
            <div className="roles-tags">
              {current.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
            <p className="roles-bio">{current.bio}</p>
          </div>
        </div>
      </Card>
    </section>
  )
}

const SESSIONS = [
  { short: '周五 20:30', full: '12.18 周五 20:30 · 三号厅' },
  { short: '周五 22:40', full: '12.18 周五 22:40 · 五号厅' },
  { short: '周六 19:10', full: '12.19 周六 19:10 · 三号厅' },
]

const ZONES = ['A 区', 'B 区', 'C 区']

const BARS = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 3, 1, 1, 2]

/** 票根：随左侧选场与选区联动 */
function StubCard({ session, zone }: { session: string; zone: string }) {
  let cursor = 0
  const bars = BARS.map((width) => {
    const x = cursor
    cursor += width + 2.2
    return { x, width }
  })
  return (
    <Card className="stub">
      <div className="stub-top">
        <p className="stub-name">
          夜潮 <span>NIGHT TIDE</span>
        </p>
        <Chip variant="highlight">首映场</Chip>
      </div>
      <dl className="stub-rows">
        <div>
          <dt>场次</dt>
          <dd>{session}</dd>
        </div>
        <div>
          <dt>座区</dt>
          <dd>{zone}</dd>
        </div>
        <div>
          <dt>座位</dt>
          <dd>7 排 13 座</dd>
        </div>
        <div>
          <dt>票号</dt>
          <dd className="stub-code">NC 1218 047</dd>
        </div>
      </dl>
      <svg className="stub-barcode" viewBox="0 0 168 44" aria-hidden="true">
        <g fill="#E9F2F2" opacity="0.8">
          {bars.map(({ x, width }) => (
            <rect key={x} x={x} width={width} height="44" />
          ))}
        </g>
      </svg>
      <p className="stub-foot">ADMIT ONE · 散场作废</p>
    </Card>
  )
}

function Ticketing() {
  const [session, setSession] = useState(0)
  const [zone, setZone] = useState(1)
  const [agreed, setAgreed] = useState(true)
  const [remind, setRemind] = useState(true)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(false), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <section className="wrap section" id="ticket">
      <header className="section-head">
        <p className="eyebrow">场次 SHOWTIMES</p>
        <h2>选一场，坐进黑暗里。</h2>
      </header>
      <div className="ticket-grid">
        <Card className="buy-card">
          <div className="buy-head">
            <p className="buy-hall">临江影城 · 开画周</p>
            <Alert tone="info">一人限购四张，开场前 30 分钟可改签。</Alert>
          </div>
          <Tabs items={SESSIONS.map(({ short }) => short)} value={session} onChange={setSession} className="buy-tabs" />
          <div className="zone-row" role="group" aria-label="选择座区">
            <span className="zone-label">座区</span>
            {ZONES.map((name, index) => (
              <Chip
                key={name}
                variant={index === zone ? 'selected' : 'default'}
                className="zone-chip"
                onClick={() => setZone(index)}
              >
                {name}
              </Chip>
            ))}
          </div>
          <Field label="手机号" type="tel" placeholder="用于接收取票码" helper="仅用于出票与退改通知" maxLength={11} />
          <div className="agree-row">
            <Check type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)}>
              已阅读选座须知
            </Check>
            <span className="remind">
              <Switch checked={remind} onChange={(event) => setRemind(event.target.checked)} aria-label="开场前提醒" />
              开场前提醒我
            </span>
          </div>
          <Button disabled={!agreed} onClick={() => setToast(true)}>
            锁座
          </Button>
          {toast && (
            <Toast className="buy-toast">
              已锁定 {SESSIONS[session].short} {ZONES[zone]}座位，请尽快支付
            </Toast>
          )}
        </Card>
        <StubCard session={SESSIONS[session].full} zone={ZONES[zone]} />
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="wrap section">
      <figure className="quote">
        <blockquote className="quote-text">这不是一部关于水的电影。水只是替人记住了每个人说的话。</blockquote>
        <figcaption className="quote-cite">《江声影评》 · 首映场后</figcaption>
      </figure>
    </section>
  )
}

function Billing() {
  return (
    <section className="wrap section" id="credits">
      <p className="eyebrow billing-eyebrow">演职员表 CREDITS</p>
      <div className="billing">
        <p className="billing-line">
          <b>潮汐影业</b> · <b>临江文化</b> · 联合出品
        </p>
        <p className="billing-line">
          <i>导演</i>
          <b>陈临水</b>
          <i>编剧</i>
          <b>沈渔</b>
          <i>摄影</i>
          <b>高远</b>
          <i>剪辑</i>
          <b>何朗</b>
        </p>
        <p className="billing-line">
          <i>音乐</i>
          <b>穆青</b>
          <i>美术</i>
          <b>白樨</b>
          <i>声音</i>
          <b>程一苇</b>
          <i>灯光</i>
          <b>韩江</b>
        </p>
        <p className="billing-line">
          <i>主演</i>
          <b>周野</b>
          <b>宋见秋</b>
          <b>陆岸</b>
          <b>顾星然</b>
          <b>唐临</b>
        </p>
        <p className="billing-fest">潮汐国际电影节 · 开幕影片</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brandcol">
          <a className="brand" href="#">
            夜潮 <span className="brand-en">NIGHT TIDE</span>
          </a>
          <p className="footer-meta">潮汐影业 · 临江文化 联合出品</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#ticket">购票</a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
