import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#days', label: '在这里的日子' },
  { href: '#book', label: '挑一间房' },
  { href: '#visit', label: '怎么走' },
]

export default function Example() {
  return (
    <article data-surface data-style="ghibli">
      <SiteNav />
      <main>
        <Hero />
        <Days />
        <Book />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 稻香小院 · 稻子熟了再来</p>
    </article>
  )
}

/* 图标与徽记 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 圆徽里的一栋小屋：字标旁的小记号 */
function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#D9E9F2" />
      <path d="M6 24q10-6 20 0" fill="none" stroke="#94AF63" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 23v-5l6-5 6 5v5" fill="#FDFBF2" stroke="#2F4634" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 15.5L16 9l8 6.5" fill="none" stroke="#7F9D80" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

/* 大幅场景：Hero 的夏天 */

/** 全宽风景：积云的蓝天、雾蓝的远山、稻田、锈绿屋顶的小屋、晾着的床单、一只鸟 */
function HeroScene() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="夏天乡间的风景：大朵积云的天空下，淡蓝的远山连着稻田，一栋锈绿屋顶的小屋前晾着白床单，小路穿过田埂，一只鸟飞过"
    >
      <defs>
        <linearGradient id="ghibli-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CB4DB" />
          <stop offset="0.55" stopColor="#A8D2EB" />
          <stop offset="1" stopColor="#C6DCE9" />
        </linearGradient>
        <linearGradient id="ghibli-sky-soft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FDFBF2" stopOpacity="0" />
          <stop offset="1" stopColor="#FDFBF2" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id="ghibli-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C6DCE9" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C6DCE9" stopOpacity=".55" />
          <stop offset="1" stopColor="#C6DCE9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ghibli-rice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#94AF63" />
          <stop offset="1" stopColor="#70904A" />
        </linearGradient>
        <radialGradient id="ghibli-sun-glow">
          <stop offset="0" stopColor="#F6D87A" stopOpacity=".5" />
          <stop offset=".55" stopColor="#F6D87A" stopOpacity=".16" />
          <stop offset="1" stopColor="#F6D87A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 天空与太阳：地平线附近慢慢变浅，太阳只有柔光没有硬边 */}
      <rect x="0" y="0" width="1440" height="620" fill="url(#ghibli-sky)" />
      <rect x="0" y="320" width="1440" height="300" fill="url(#ghibli-sky-soft)" />
      <circle cx="1160" cy="152" r="122" fill="url(#ghibli-sun-glow)" />
      <circle cx="1160" cy="152" r="56" fill="#F6D87A" opacity=".95" />

      {/* 云：慢慢飘 */}
      <g className="gh-cloud gh-cloud-1" fill="#FDFBF2">
        <ellipse cx="880" cy="172" rx="118" ry="34" />
        <ellipse cx="812" cy="154" rx="64" ry="26" />
        <ellipse cx="946" cy="152" rx="70" ry="28" />
        <ellipse cx="880" cy="196" rx="128" ry="18" fill="#C6DCE9" opacity=".55" />
      </g>
      <g className="gh-cloud gh-cloud-2" fill="#FDFBF2">
        <ellipse cx="1268" cy="292" rx="86" ry="24" />
        <ellipse cx="1218" cy="277" rx="42" ry="18" />
        <ellipse cx="1312" cy="274" rx="46" ry="20" />
        <ellipse cx="1268" cy="306" rx="92" ry="13" fill="#C6DCE9" opacity=".55" />
      </g>
      <g className="gh-cloud gh-cloud-3" fill="#FDFBF2" opacity=".8">
        <ellipse cx="688" cy="104" rx="62" ry="17" />
        <ellipse cx="732" cy="93" rx="32" ry="13" />
      </g>

      {/* 飞鸟 */}
      <g className="gh-bird" fill="none" stroke="#2F4634" strokeWidth="4" strokeLinecap="round" opacity=".7">
        <path d="M702 240q11-13 22 0" />
        <path d="M724 240q11-13 22 0" />
      </g>

      {/* 远山：一层比一层近、一层比一层实，雾蓝的空气透视 */}
      <path d="M0 448Q240 378 480 432T960 426T1440 410V620H0Z" fill="#C6DCE9" opacity=".5" />
      <path d="M0 480Q260 414 520 468T1040 462T1440 468V620H0Z" fill="#C6DCE9" opacity=".85" />
      <rect x="0" y="452" width="1440" height="170" fill="url(#ghibli-haze)" />
      <path d="M0 512Q280 456 560 502T1120 496T1440 502V620H0Z" fill="#94AF63" opacity=".45" />

      {/* 屋后的树：深绿压底，亮绿提顶层 */}
      <g fill="#70904A">
        <ellipse cx="858" cy="484" rx="82" ry="46" opacity=".85" />
        <ellipse cx="1152" cy="472" rx="94" ry="52" opacity=".85" />
        <ellipse cx="1248" cy="498" rx="68" ry="40" opacity=".7" />
      </g>
      <g fill="#94AF63" opacity=".55">
        <ellipse cx="1128" cy="448" rx="56" ry="26" />
        <ellipse cx="838" cy="462" rx="42" ry="20" />
        <ellipse cx="1230" cy="478" rx="40" ry="18" />
      </g>

      {/* 稻田：整块随风轻摆，色块里叠半透明的笔触 */}
      <g className="gh-field">
        <path d="M0 560L1440 544V806H0Z" fill="url(#ghibli-rice)" />
        <g fill="none" strokeLinecap="round">
          <path d="M-30 578q160-14 320 0t320 0t320 0t320 0" stroke="#FDFBF2" strokeWidth="16" opacity=".1" />
          <path d="M-40 604q180-12 360 0t360 0t360 0" stroke="#70904A" strokeWidth="10" opacity=".3" />
          <path d="M20 630q160-14 320 0t320 0t320 0" stroke="#70904A" strokeWidth="14" opacity=".22" />
          <path d="M-60 648q200-12 400 0t400 0t400 0" stroke="#F6D87A" strokeWidth="8" opacity=".14" />
        </g>
        <g fill="none" stroke="#70904A" strokeWidth="3" strokeLinecap="round" opacity=".45">
          <path d="M30 592q70-12 140 0t140 0M420 600q70-12 140 0t140 0M810 592q70-12 140 0t140 0" />
          <path d="M-20 636q80-14 160 0t160 0M380 642q80-14 160 0t160 0M780 636q80-14 160 0t160 0" />
        </g>
        <path d="M0 664Q360 642 720 658T1440 650V806H0Z" fill="#70904A" />
        <g fill="none" strokeLinecap="round">
          <path d="M-20 696q180-16 360 0t360 0t360 0t360 0" stroke="#94AF63" strokeWidth="12" opacity=".35" />
          <path d="M-40 726q200-14 400 0t400 0t400 0" stroke="#94AF63" strokeWidth="16" opacity=".26" />
          <path d="M60 748q180-12 360 0t360 0t360 0" stroke="#E4CB86" strokeWidth="8" opacity=".16" />
        </g>
        <g fill="none" stroke="#94AF63" strokeWidth="3.5" strokeLinecap="round" opacity=".6">
          <path d="M60 700q50-16 100 0M240 706q50-16 100 0M430 700q50-16 100 0M620 708q50-16 100 0M810 700q50-16 100 0M1000 706q50-16 100 0M1190 700q50-16 100 0" />
        </g>
      </g>

      {/* 小路：从画面底下绕到屋门口 */}
      <path d="M598 760Q740 690 1004 570l26 12Q768 700 656 760Z" fill="#E4CB86" />
      <g fill="#CBBB97">
        <ellipse cx="704" cy="724" rx="12" ry="5" />
        <ellipse cx="806" cy="666" rx="10" ry="4" />
        <ellipse cx="906" cy="620" rx="9" ry="4" />
      </g>

      {/* 小屋：锈绿屋顶 */}
      <g className="gh-house">
        <rect x="922" y="430" width="248" height="132" rx="10" fill="#F4EFDC" />
        <polygon points="898,442 1046,326 1194,442" fill="#7F9D80" />
        <polygon points="898,442 1046,404 1194,442" fill="#70904A" opacity=".4" />
        <path d="M940 404l106-74M976 404l96-66" fill="none" stroke="#70904A" strokeWidth="3" opacity=".35" />
        <rect x="1108" y="344" width="24" height="48" rx="6" fill="#8B6B4F" />
        <rect x="1010" y="492" width="46" height="70" rx="8" fill="#8B6B4F" />
        <circle cx="1046" cy="528" r="3.5" fill="#E4CB86" />
        <g>
          <rect x="948" y="468" width="38" height="38" rx="7" fill="#7CB4DB" stroke="#8B6B4F" strokeWidth="5" />
          <path d="M950 487h34M967 470v34" stroke="#8B6B4F" strokeWidth="3" />
        </g>
        <g>
          <rect x="1096" y="468" width="38" height="38" rx="7" fill="#7CB4DB" stroke="#8B6B4F" strokeWidth="5" />
          <path d="M1098 487h34M1115 470v34" stroke="#8B6B4F" strokeWidth="3" />
        </g>
      </g>

      {/* 晾衣绳与床单：床单从绳上垂挂下来，底边被风吹出波浪，木夹扣在绳上 */}
      <rect x="672" y="466" width="12" height="106" rx="5" fill="#8B6B4F" />
      <path d="M678 480Q806 516 926 468" fill="none" stroke="#2F4634" strokeWidth="3" opacity=".5" />
      <g className="gh-sheet gh-sheet-1">
        <path d="M690 486Q738 502 786 494L794 570Q770 586 748 572Q724 586 702 564L690 486Z" fill="#FDFBF2" />
        <path d="M714 494q5 40 0 66" fill="none" stroke="#C6DCE9" strokeWidth="4" opacity=".6" />
        <path d="M756 500q6 34 2 62" fill="none" stroke="#C6DCE9" strokeWidth="3" opacity=".45" />
        <rect x="706" y="483" width="8" height="15" rx="3.5" fill="#8B6B4F" />
        <rect x="766" y="489" width="8" height="15" rx="3.5" fill="#8B6B4F" />
      </g>
      <g className="gh-sheet gh-sheet-2">
        <path d="M806 492Q848 496 890 484L898 556Q874 570 852 560Q832 572 816 554L806 492Z" fill="#FDFBF2" />
        <path d="M828 498q5 32 0 50" fill="none" stroke="#C6DCE9" strokeWidth="4" opacity=".6" />
        <rect x="820" y="490" width="8" height="15" rx="3.5" fill="#8B6B4F" />
        <rect x="872" y="480" width="8" height="15" rx="3.5" fill="#8B6B4F" />
      </g>

      {/* 前景草丛：完整的几丛，避开会被裁掉的边缘 */}
      <g fill="none" stroke="#70904A" strokeWidth="5" strokeLinecap="round">
        <path d="M148 760q-4-34-16-46M170 760q2-38 14-54M192 760q0-28-8-42M212 760q-4-22-14-30" />
        <path d="M1236 760q-4-34-16-46M1258 760q2-38 14-54M1280 760q0-28-8-42M1300 760q-4-22-14-30" />
      </g>
    </svg>
  )
}

/* 小场景：「在这里的日子」的三幅画 */

/** 早餐：木桌上一碗粥、一碟腌菜、一块西瓜和一把红色小茶壶 */
function BreakfastArt() {
  return (
    <svg className="scene" viewBox="0 0 640 460" role="img" aria-label="木桌上的早饭：一碗冒着热气的白粥、一碟腌菜、一块西瓜和一把红色的小茶壶">
      <rect width="640" height="460" fill="#F4EFDC" />
      <polygon points="70,0 300,0 180,460 0,460" fill="#F6D87A" opacity=".28" />
      <polygon points="340,0 640,0 640,290" fill="#F6D87A" opacity=".16" />

      {/* 桌子 */}
      <rect x="0" y="252" width="640" height="208" fill="#8B6B4F" />
      <path d="M0 252h640" stroke="#243628" strokeWidth="4" opacity=".35" />
      <g stroke="#243628" strokeWidth="2.5" opacity=".18" fill="none">
        <path d="M40 302H620M90 358H560M30 412H580" />
      </g>

      {/* 粥碗与热气 */}
      <g className="gh-steam" fill="none" stroke="#8F9C80" strokeWidth="5" strokeLinecap="round" opacity=".8">
        <path d="M240 210q-8-14 0-26t0-26" />
        <path d="M268 206q8-14 0-26t0-26" />
      </g>
      <path d="M198 236h114q-2 62-57 62t-57-62Z" fill="#7F9D80" />
      <path d="M206 262h98q-10 24-49 24t-49-24Z" fill="#70904A" opacity=".4" />
      <ellipse cx="255" cy="234" rx="54" ry="15" fill="#FDFBF2" />
      <circle cx="228" cy="226" r="10" fill="#FDFBF2" />
      <circle cx="258" cy="220" r="12" fill="#FDFBF2" />
      <circle cx="284" cy="228" r="9" fill="#FDFBF2" />

      {/* 腌菜碟 */}
      <ellipse cx="436" cy="302" rx="76" ry="20" fill="#FFFEF8" stroke="#CBBB97" strokeWidth="3" />
      <g fill="#E4CB86">
        <rect x="398" y="286" width="44" height="14" rx="7" transform="rotate(-8 420 293)" />
        <rect x="438" y="288" width="42" height="14" rx="7" transform="rotate(6 459 295)" />
      </g>
      <rect x="416" y="282" width="40" height="12" rx="6" fill="#70904A" transform="rotate(-3 436 288)" />

      {/* 西瓜 */}
      <path d="M104 344a62 62 0 0 1 124 0Z" fill="#B84B36" />
      <path d="M104 344q62 16 124 0" fill="none" stroke="#70904A" strokeWidth="12" strokeLinecap="round" />
      <g fill="#243628">
        <circle cx="146" cy="318" r="3.5" />
        <circle cx="172" cy="300" r="3.5" />
        <circle cx="192" cy="326" r="3.5" />
      </g>

      {/* 茶壶 */}
      <g>
        <ellipse cx="524" cy="348" rx="52" ry="40" fill="#B84B36" />
        <ellipse cx="524" cy="366" rx="38" ry="16" fill="#6E2B16" opacity=".35" />
        <ellipse cx="524" cy="312" rx="20" ry="8" fill="#B84B36" />
        <circle cx="524" cy="302" r="6" fill="#6E2B16" />
        <path d="M570 334q30-6 32-30" fill="none" stroke="#B84B36" strokeWidth="13" strokeLinecap="round" />
        <path d="M474 332q-28 8-22 36" fill="none" stroke="#B84B36" strokeWidth="9" strokeLinecap="round" />
      </g>

      {/* 筷子 */}
      <path d="M336 424l206-56" stroke="#8B6B4F" strokeWidth="7" strokeLinecap="round" />
      <path d="M344 440l210-60" stroke="#8B6B4F" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

/** 稻田散步：田埂小路、稻草人、一只红蜻蜓 */
function WalkArt() {
  return (
    <svg className="scene" viewBox="0 0 640 460" role="img" aria-label="稻田之间的小路，一个戴草帽的稻草人站在田里，一只红蜻蜓飞过">
      <rect width="640" height="210" fill="#A8D2EB" />
      <g fill="#FDFBF2">
        <ellipse cx="130" cy="66" rx="56" ry="16" />
        <ellipse cx="162" cy="55" rx="30" ry="12" />
        <ellipse cx="520" cy="92" rx="44" ry="13" opacity=".85" />
      </g>

      {/* 雾蓝的远树 */}
      <g fill="#C6DCE9">
        <ellipse cx="70" cy="196" rx="58" ry="24" />
        <ellipse cx="580" cy="192" rx="64" ry="26" />
        <ellipse cx="330" cy="200" rx="80" ry="18" />
      </g>

      {/* 田与路 */}
      <path d="M0 206h306c-10 104-14 178-38 254H0Z" fill="#94AF63" />
      <path d="M330 206h310v254H446c-46-80-96-150-116-254Z" fill="#94AF63" />
      <path d="M304 206h32c12 104 60 176 106 254H258c26-78 34-150 46-254Z" fill="#E4CB86" />
      <g fill="none" stroke="#70904A" strokeWidth="3" strokeLinecap="round" opacity=".5">
        <path d="M30 250q56-14 112 0M40 300q54-14 108 0M56 352q50-14 100 0" />
        <path d="M500 244q56-14 112 0M512 296q54-14 108 0M500 348q54-14 108 0" />
        <path d="M0 430q60-16 120 0M520 434q60-16 120 0" />
      </g>
      <path d="M304 206h32c12 104 60 176 106 254" fill="none" stroke="#CBBB97" strokeWidth="4" opacity=".6" />

      {/* 稻草人：草帽压着脸，露一对眼睛 */}
      <g>
        <rect x="118" y="282" width="12" height="102" rx="5" fill="#8B6B4F" />
        <rect x="76" y="296" width="96" height="10" rx="5" fill="#8B6B4F" />
        <path d="M92 306q30-10 60 0l-8 62q-22 8-44 0Z" fill="#F4EFDC" />
        <circle cx="122" cy="288" r="16" fill="#F4EFDC" />
        <path d="M102 276L142 276L122 252Z" fill="#E4CB86" />
        <rect x="92" y="271" width="60" height="9" rx="4.5" fill="#E4CB86" />
        <circle cx="116" cy="292" r="2.5" fill="#2F4634" />
        <circle cx="128" cy="292" r="2.5" fill="#2F4634" />
        <path d="M115 300q7 5 14 0" fill="none" stroke="#2F4634" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* 红蜻蜓：外层定角度，内层被风吹得上下浮动 */}
      <g transform="rotate(-8 470 140)">
        <g className="gh-bug">
          <path d="M442 168L482 140" fill="none" stroke="#B84B36" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="490" cy="136" rx="13" ry="8.5" transform="rotate(-34 490 136)" fill="#B84B36" />
          <circle cx="501" cy="128" r="6.5" fill="#B84B36" />
          <g fill="#FDFBF2" opacity=".92" stroke="#C6DCE9" strokeWidth="1.5">
            <ellipse cx="486" cy="112" rx="27" ry="8" transform="rotate(-30 486 112)" />
            <ellipse cx="496" cy="134" rx="27" ry="8" transform="rotate(-2 496 134)" />
          </g>
        </g>
      </g>

      {/* 前景草丛 */}
      <g fill="none" stroke="#70904A" strokeWidth="5" strokeLinecap="round">
        <path d="M96 460q-4-30-16-42M118 460q2-34 14-46M140 460q0-26-8-38" />
        <path d="M498 460q-4-30-16-42M520 460q2-34 14-46M542 460q0-26-8-38" />
      </g>
    </svg>
  )
}

/** 夜里的星空：星、月、灯笼与萤火虫 */
function NightArt() {
  return (
    <svg className="scene" viewBox="0 0 640 460" role="img" aria-label="夜晚的院子：深绿的天空缀满星星，屋檐的灯笼亮着，稻田上有萤火虫">
      <defs>
        <linearGradient id="ghibli-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#243628" />
          <stop offset="1" stopColor="#2F4634" />
        </linearGradient>
        <radialGradient id="ghibli-glow">
          <stop offset="0" stopColor="#F6D87A" stopOpacity=".45" />
          <stop offset="1" stopColor="#F6D87A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="460" fill="url(#ghibli-night)" />

      {/* 星与月 */}
      <g className="gh-stars" fill="#FBF8EF">
        <circle cx="60" cy="52" r="2.5" />
        <circle cx="128" cy="96" r="2" />
        <circle cx="196" cy="40" r="3" />
        <circle cx="264" cy="120" r="2" />
        <circle cx="316" cy="64" r="2.5" />
        <circle cx="392" cy="36" r="2" />
        <circle cx="428" cy="132" r="2.5" />
        <circle cx="560" cy="180" r="2" />
        <circle cx="86" cy="168" r="2" />
        <circle cx="238" cy="184" r="2.5" />
        <circle cx="356" cy="200" r="2" />
        <circle cx="472" cy="52" r="2" />
        <circle cx="608" cy="60" r="2.5" />
        <circle cx="160" cy="140" r="1.8" />
        <circle cx="536" cy="120" r="1.8" />
      </g>
      <g>
        <circle cx="496" cy="96" r="54" fill="url(#ghibli-glow)" />
        <circle cx="496" cy="96" r="34" fill="#F6D87A" opacity=".9" />
        <circle cx="510" cy="86" r="30" fill="#243628" />
      </g>

      {/* 田野与屋子的剪影 */}
      <path d="M0 352Q160 328 320 348T640 342V460H0Z" fill="#243628" />
      <g fill="none" stroke="#70904A" strokeWidth="2.5" strokeLinecap="round" opacity=".45">
        <path d="M60 392q54-14 108 0M260 400q54-14 108 0M460 392q54-14 108 0" />
      </g>
      <g fill="#243628">
        <polygon points="458,278 525,218 592,278" />
        <rect x="470" y="272" width="110" height="76" rx="6" />
        <rect x="452" y="284" width="10" height="64" rx="4" />
      </g>
      <rect x="506" y="298" width="26" height="24" rx="4" fill="#F6D87A" opacity=".95" />
      <circle cx="519" cy="310" r="48" fill="url(#ghibli-glow)" opacity=".5" />

      {/* 门口的灯笼 */}
      <g>
        <rect x="178" y="286" width="6" height="120" rx="3" fill="#243628" />
        <path d="M181 288v18" stroke="#8B6B4F" strokeWidth="3" />
        <circle cx="181" cy="330" r="52" fill="url(#ghibli-glow)" opacity=".6" />
        <rect x="173" y="304" width="16" height="7" rx="3" fill="#8B6B4F" />
        <ellipse cx="181" cy="328" rx="15" ry="19" fill="#F6D87A" opacity=".95" />
        <rect x="175" y="345" width="12" height="6" rx="3" fill="#8B6B4F" />
      </g>

      {/* 萤火虫：光晕是柔边的 */}
      <g className="gh-firefly gh-firefly-1">
        <circle cx="252" cy="386" r="14" fill="url(#ghibli-glow)" />
        <circle cx="252" cy="386" r="3" fill="#F6D87A" />
      </g>
      <g className="gh-firefly gh-firefly-2">
        <circle cx="338" cy="356" r="14" fill="url(#ghibli-glow)" />
        <circle cx="338" cy="356" r="3" fill="#F6D87A" />
      </g>
      <g className="gh-firefly gh-firefly-3">
        <circle cx="428" cy="404" r="14" fill="url(#ghibli-glow)" />
        <circle cx="428" cy="404" r="3" fill="#F6D87A" />
      </g>
      <g className="gh-firefly gh-firefly-4">
        <circle cx="130" cy="366" r="14" fill="url(#ghibli-glow)" />
        <circle cx="130" cy="366" r="3" fill="#F6D87A" />
      </g>

      {/* 前景草影 */}
      <g fill="none" stroke="#243628" strokeWidth="5" strokeLinecap="round">
        <path d="M118 460q-4-32-16-44M140 460q2-34 14-48M162 460q0-26-8-40" />
        <path d="M538 460q-4-32-16-44M560 460q2-34 14-48M582 460q0-26-8-40" />
      </g>
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <BrandMark />
          稻香小院
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#book" small className="nav-cta">
          预订
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#book" className="menu-cta">
            预订
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <HeroScene />
      <div className="hero-copy wrap">
        <p className="eyebrow">田中央的小民宿</p>
        <h1>来住进夏天里。</h1>
        <p className="lede">
          四间房，一桌饭。
          <br />
          稻子青着的时候来，能看着它黄。
        </p>
        <Button href="#book">看看空房</Button>
      </div>
    </section>
  )
}

const DAYS = [
  {
    eyebrow: '早餐',
    title: '七点半，饭桌自己开。',
    copy: '柴火煮的粥，黄瓜是院里刚摘的，腌萝卜留了整整一年。吃完把碗一推，坐在檐下看云。',
    Art: BreakfastArt,
  },
  {
    eyebrow: '稻田散步',
    title: '田埂走到哪儿算哪儿。',
    copy: '往东二十分钟到溪边，往西绕一圈是别人家的菜园。蜻蜓比人先出发。回来的时候，裤脚沾满草籽。',
    Art: WalkArt,
  },
  {
    eyebrow: '夜里的星空',
    title: '关灯之后，天上很忙。',
    copy: '院里不留路灯，一盏小灯笼照到门口就够。躺椅摆在稻子旁边，萤火虫从水田那边慢慢飘过来。',
    Art: NightArt,
  },
]

function Days() {
  return (
    <section className="days wrap" id="days">
      <header className="days-head">
        <p className="eyebrow">在这里的日子</p>
        <h2>不安排行程，一天自己就满了。</h2>
      </header>
      {DAYS.map(({ Art, ...day }) => (
        <section className="day" key={day.eyebrow}>
          <div className="day-copy">
            <p className="eyebrow">{day.eyebrow}</p>
            <h3>{day.title}</h3>
            <p>{day.copy}</p>
          </div>
          <figure className="day-art">
            <Art />
          </figure>
        </section>
      ))}
    </section>
  )
}

const ROOMS = ['稻田大床房', '山景双床房', '阁楼家庭房']

/** 预订卡：问房的界面。按钮只弹一张字条，不做真的提交 */
function BookCard() {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setSent(false), 2600)
    return () => clearTimeout(timer)
  }, [sent])

  return (
    <Card hover className="book-card">
      <p className="book-title">留言问房</p>
      <Tabs items={ROOMS} aria-label="选房型" className="book-tabs" />
      <div className="book-room">
        <Chip variant="highlight">推窗就是稻田</Chip>
        <Chip>带檐廊</Chip>
        <Chip>可加婴儿床</Chip>
      </div>
      <div className="book-fields">
        <Field label="入住日期" placeholder="例如 8 月 2 日" helper="星期五、星期六最抢手" />
        <Field label="人数" placeholder="两位大人一位小孩" />
      </div>
      <Check type="checkbox" defaultChecked className="book-check">
        含早餐，七点半开饭
      </Check>
      <Alert tone="info">夏天的周末很快满，想来的话提前一两周说一声。</Alert>
      <div className="book-actions">
        <Button onClick={() => setSent(true)}>寄出这张字条</Button>
        <p className="book-note">不收订金，到了再付。</p>
      </div>
      {sent && <Toast className="book-toast">问出去了，看到信就回。</Toast>}
    </Card>
  )
}

function Book() {
  return (
    <section className="book wrap" id="book">
      <div className="book-copy">
        <p className="eyebrow">挑一间房</p>
        <h2>四间房，都朝田。</h2>
        <p>房名有点土，住过的人都记得住。日子想好了就留言，我们看到就回。</p>
      </div>
      <BookCard />
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <blockquote>半夜下起雨，听见稻子喝水的声音。第二天的粥都好像更甜了一点。</blockquote>
        <figcaption>
          <Avatar>禾</Avatar>
          阿禾 · 八月住过四晚
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="visit">
      <div className="cta-card">
        <svg className="cta-sun" viewBox="0 0 56 56" aria-hidden="true">
          <defs>
            <radialGradient id="ghibli-cta-glow">
              <stop offset="0" stopColor="#F6D87A" stopOpacity=".6" />
              <stop offset="1" stopColor="#F6D87A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="28" cy="25" r="26" fill="url(#ghibli-cta-glow)" />
          <circle cx="28" cy="25" r="12" fill="#F6D87A" />
          <g fill="#FDFBF2">
            <ellipse cx="23" cy="40" rx="12" ry="5" />
            <ellipse cx="33" cy="37" rx="9" ry="4.5" />
          </g>
        </svg>
        <h2>夏天每年都来，院子一直在。</h2>
        <p>挑一个不赶时间的星期，来把蝉声、稻田和晚风都住一遍。</p>
        <Button href="#book">去挑一间房</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div>
        <a className="brand" href="#">
          <BrandMark />
          稻香小院
        </a>
        <p>跟着田埂走就能找到我们，闻到饭香就是到了。</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#">写信给我们</a>
        </li>
      </ul>
    </footer>
  )
}
