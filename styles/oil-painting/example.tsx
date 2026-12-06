import { useEffect, useState, type ReactNode } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#works', label: '参展作品' },
  { href: '#tickets', label: '导览与门票' },
  { href: '#visit', label: '到访' },
]

export default function Example() {
  return (
    <article data-surface data-style="oil-painting">
      <SiteNav />
      <main>
        <Hero />
        <Works />
        <Tickets />
        <Visit />
        <Review />
        <Booking />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 三棱画廊 · 画比人先到</p>
    </article>
  )
}

/* 图标与小点缀 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 字标前的一粒颜料：群青色的一小坨，带一笔亮 */
function Dab() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4.4 13.2C3.9 9.8 6.9 5.6 11 5.1c3.3-.4 6.7 1.5 7.9 4.6 1 2.7-.3 5.9-2.9 7.5-2.9 1.8-7.1 1.4-9.5-1-.9-1-1.8-1.9-2.1-3z"
        fill="#2D4B9B"
      />
      <path d="M14.6 6.4c1.7.5 3.2 1.6 4 3.1" fill="none" stroke="#F8F2E3" strokeWidth="2" strokeLinecap="round" opacity=".65" />
    </svg>
  )
}

/* 边缘扰动滤镜：让硬边发「毛」，只用于静态内容；带动画的元素放在滤镜组外。
 * 每幅画各一份，id 不冲突；scale 3–4，噪声频率 0.03 左右。 */

/** Hero 主画：桌上的下午 */

/** 静物：赭黄墙前，白瓷瓶里插着朱红与铅白的花，群青衬布从桌沿垂下，旁边两只苹果 */
function StillLife() {
  return (
    <svg viewBox="0 0 720 560" role="img" aria-label="静物油画：赭黄墙前，白瓷瓶里插着朱红与铅白的花，群青衬布从桌沿垂下，旁边两只朱红的苹果">
      <defs>
        <radialGradient id="oil-painting-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FAF6EB" stopOpacity=".55" />
          <stop offset="1" stopColor="#FAF6EB" stopOpacity="0" />
        </radialGradient>
        <filter id="oil-painting-rough-wall" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="oil-painting-rough-still" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      {/* 赭黄墙面：先铺底色，两角罩染 */}
      <g filter="url(#oil-painting-rough-wall)">
        <rect x="-8" y="-8" width="736" height="576" fill="#E6C57C" />
        <path d="M0 0h250Q180 140 0 180Z" fill="#A06B32" opacity=".16" />
        <path d="M720 60Q600 180 720 300Z" fill="#A83B26" opacity=".1" />
      </g>

      {/* 画中的光：唯一带动画的元素，放在滤镜组外 */}
      <g className="hero-light">
        <ellipse cx="290" cy="200" rx="260" ry="200" fill="url(#oil-painting-halo)" />
      </g>

      <g filter="url(#oil-painting-rough-still)">
        {/* 墙上的笔道：宽窄不一，亮暗交替 */}
        <g fill="none" strokeLinecap="round">
          <path d="M40 92Q220 70 380 92T700 84" stroke="#F4EDDB" strokeWidth="18" opacity=".32" />
          <path d="M120 152Q300 132 470 152T720 146" stroke="#F4EDDB" strokeWidth="14" opacity=".22" />
          <path d="M60 252Q240 232 420 254T700 246" stroke="#F4EDDB" strokeWidth="16" opacity=".16" />
          <path d="M200 320q140-14 280-2" stroke="#F4EDDB" strokeWidth="22" opacity=".14" />
          <path d="M430 120Q560 108 700 124" stroke="#A06B32" strokeWidth="12" opacity=".2" />
          <path d="M470 204Q580 192 700 206" stroke="#A06B32" strokeWidth="10" opacity=".16" />
          <path d="M60 190q120-10 240 0" stroke="#A06B32" strokeWidth="14" opacity=".14" />
          <path d="M480 320q90-8 180 0" stroke="#D6DCEF" strokeWidth="12" opacity=".12" />
        </g>

        {/* 木桌：台面与立面，横向笔道顺着木纹走 */}
        <polygon points="0,388 720,372 720,410 0,432" fill="#A06B32" />
        <path d="M-8 410h736v158h-736z" fill="#6E4C2E" />
        <g fill="none" strokeLinecap="round">
          <path d="M0 400q180-10 360-6t360-4" stroke="#E6C57C" strokeWidth="10" opacity=".5" />
          <path d="M40 424q150 8 300 4t340-2" stroke="#6E4C2E" strokeWidth="8" opacity=".35" />
          <path d="M0 452q180 10 360 6t360-2" stroke="#A06B32" strokeWidth="12" opacity=".35" />
          <path d="M0 496q200 8 400 4t320 0" stroke="#4B3626" strokeWidth="14" opacity=".4" />
          <path d="M0 540q160-8 320-4t400 2" stroke="#A06B32" strokeWidth="10" opacity=".22" />
          <g stroke="#4B3626" strokeWidth="10" opacity=".3">
            <path d="M84 424V560" />
            <path d="M318 418V560" />
            <path d="M584 422V560" />
          </g>
          <path d="M0 374l720-16" stroke="#E6C57C" strokeWidth="4" opacity=".55" />
        </g>

        {/* 群青衬布：搭在桌沿垂下来，褶皱用宽窄笔道压出来 */}
        <path
          d="M96 376C130 360 172 358 202 374 222 384 248 386 270 377 302 364 332 362 358 374 386 387 414 385 436 371L436 544Q400 553 356 546 300 557 240 548 180 559 128 546 104 549 96 540Z"
          fill="#2D4B9B"
        />
        <g fill="none" strokeLinecap="round">
          <g stroke="#1E3A5C" strokeWidth="12" opacity=".55">
            <path d="M150 382Q146 462 152 538" />
            <path d="M232 386Q236 462 230 542" />
            <path d="M318 382Q314 458 322 540" />
            <path d="M352 396q36 62 22 138" />
          </g>
          <g stroke="#3A5CAC" strokeWidth="8" opacity=".5">
            <path d="M188 380Q192 452 186 538" />
            <path d="M276 384Q280 452 274 540" />
            <path d="M120 428q70 20 150 8" />
          </g>
          <path d="M210 400q60 30 90 120" stroke="#2D4B9B" strokeWidth="16" opacity=".5" />
          <path d="M110 536q80 10 160 4" stroke="#3A5CAC" strokeWidth="6" opacity=".45" />
        </g>

        {/* 白瓷瓶：弧形笔道跟着瓶身走 */}
        <ellipse cx="362" cy="386" rx="58" ry="9" fill="#4B3626" opacity=".3" />
        <path
          d="M352 246C340 246 334 254 336 264 318 286 308 306 308 330 308 360 326 378 350 380L372 380C396 378 412 358 412 330 412 306 402 286 384 264 386 254 380 246 368 246Z"
          fill="#FAF6EB"
        />
        <path d="M376 262C398 288 408 312 406 336 404 360 392 374 372 380L356 380C384 376 398 358 400 334 402 310 392 284 376 262Z" fill="#ECE2CC" opacity=".85" />
        <ellipse cx="360" cy="247" rx="15" ry="5" fill="#ECE2CC" />
        <g fill="none" strokeLinecap="round">
          <path d="M330 300q-12 30-6 62" stroke="#ECE2CC" strokeWidth="7" opacity=".8" />
          <path d="M392 298q14 30 8 64" stroke="#ECE2CC" strokeWidth="6" opacity=".5" />
          <path d="M352 260q10 4 18 0" stroke="#ECE2CC" strokeWidth="4" opacity=".7" />
          <path d="M336 286C326 306 322 330 328 352" stroke="#F8F2E3" strokeWidth="8" opacity=".9" />
        </g>

        {/* 花茎与叶 */}
        <g fill="none" stroke="#8A9779" strokeWidth="5" strokeLinecap="round">
          <path d="M356 250C344 220 322 200 312 176" />
          <path d="M360 250C360 210 364 172 368 140" />
          <path d="M364 250C382 226 402 210 416 196" />
          <path d="M358 250C350 234 338 226 330 214" />
        </g>
        <ellipse cx="296" cy="216" rx="17" ry="8" fill="#8A9779" transform="rotate(-38 296 216)" />
        <ellipse cx="428" cy="210" rx="15" ry="7" fill="#8A9779" transform="rotate(26 428 210)" />
        <ellipse cx="338" cy="234" rx="12" ry="6" fill="#8A9779" transform="rotate(-12 338 234)" />
        <ellipse cx="396" cy="240" rx="14" ry="6" fill="#5C6D2F" opacity=".85" transform="rotate(8 396 240)" />

        {/* 朱红大花：花瓣上一明一暗两层罩染 */}
        <g transform="translate(306 164)">
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#A83B26" opacity=".6" transform="rotate(30)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#A83B26" opacity=".6" transform="rotate(90)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" transform="rotate(60)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" transform="rotate(120)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" transform="rotate(180)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" transform="rotate(240)" />
          <ellipse cx="0" cy="-13" rx="10" ry="16" fill="#C14A26" transform="rotate(300)" />
          <path d="M-6 -24q6-4 12 0" fill="none" stroke="#F8F2E3" strokeWidth="3" strokeLinecap="round" opacity=".6" />
          <circle r="10" fill="#A06B32" />
          <circle r="4" fill="#6E4C2E" />
        </g>

        {/* 朱红小花 */}
        <g transform="translate(368 132) scale(.82)">
          <ellipse cx="0" cy="-11" rx="8" ry="14" fill="#C14A26" />
          <ellipse cx="0" cy="-11" rx="8" ry="14" fill="#C14A26" transform="rotate(72)" />
          <ellipse cx="0" cy="-11" rx="8" ry="14" fill="#C14A26" transform="rotate(144)" />
          <ellipse cx="0" cy="-11" rx="8" ry="14" fill="#C14A26" transform="rotate(216)" />
          <ellipse cx="0" cy="-11" rx="8" ry="14" fill="#C14A26" transform="rotate(288)" />
          <circle r="8" fill="#A06B32" />
        </g>

        {/* 铅白花 */}
        <g transform="translate(420 186)">
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" />
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" transform="rotate(60)" />
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" transform="rotate(120)" />
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" transform="rotate(180)" />
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" transform="rotate(240)" />
          <ellipse cx="0" cy="-12" rx="9" ry="15" fill="#F8F2E3" transform="rotate(300)" />
          <circle r="8" fill="#ECE2CC" />
          <circle r="3.5" fill="#A06B32" />
        </g>

        {/* 一枚花苞与散落的颜料点 */}
        <path d="M330 214l-10 8 12 4z" fill="#5C6D2F" />
        <circle cx="326" cy="206" r="8" fill="#C14A26" />
        <circle cx="282" cy="140" r="5" fill="#C14A26" opacity=".3" />
        <circle cx="432" cy="150" r="4" fill="#E6C57C" opacity=".55" />
        <circle cx="392" cy="110" r="3" fill="#F8F2E3" opacity=".5" />

        {/* 两只苹果：弧形笔道围着果身转 */}
        <ellipse cx="508" cy="392" rx="30" ry="7" fill="#4B3626" opacity=".35" />
        <circle cx="506" cy="364" r="25" fill="#C14A26" />
        <path d="M506 389A25 25 0 0 0 531 364L506 364Z" fill="#A83B26" opacity=".5" />
        <g fill="none" strokeLinecap="round">
          <path d="M488 374q16 12 34 0" stroke="#A83B26" strokeWidth="5" opacity=".6" />
          <path d="M492 350q12-8 24-6" stroke="#C14A26" strokeWidth="5" opacity=".85" />
        </g>
        <ellipse cx="497" cy="352" rx="8" ry="5" fill="#F8F2E3" opacity=".85" transform="rotate(-35 497 352)" />
        <path d="M506 340q2-8 8-10" fill="none" stroke="#6E4C2E" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="516" cy="336" rx="8" ry="4" fill="#5C6D2F" transform="rotate(20 516 336)" />
        <ellipse cx="554" cy="396" rx="22" ry="6" fill="#4B3626" opacity=".3" />
        <circle cx="552" cy="376" r="19" fill="#A83B26" />
        <g fill="none" strokeLinecap="round">
          <path d="M540 384q12 8 24 0" stroke="#6E4C2E" strokeWidth="4" opacity=".5" />
          <path d="M545 366q8-6 16-4" stroke="#C14A26" strokeWidth="4" opacity=".7" />
        </g>
        <ellipse cx="545" cy="368" rx="6" ry="4" fill="#F8F2E3" opacity=".7" transform="rotate(-30 545 368)" />
        <path d="M552 358q1-7 6-9" fill="none" stroke="#6E4C2E" strokeWidth="3" strokeLinecap="round" />

        {/* 落瓣与签名 */}
        <path d="M446 398q8-10 16 0-8 6-16 0Z" fill="#C14A26" opacity=".75" />
        <g fill="none" stroke="#F8F2E3" strokeWidth="2.5" strokeLinecap="round" opacity=".8">
          <path d="M596 508q10-10 18-1 7 8 16 0" />
          <path d="M638 502v8" />
        </g>
      </g>
    </svg>
  )
}

/* 参展作品：三幅墙上挂的画 */

/** 海上的下午：普鲁士蓝的海面上一条赭石色小船 */
function Seascape() {
  return (
    <svg viewBox="0 0 680 460" role="img" aria-label="海景油画：普鲁士蓝的海面上一条赭石色的小船，铅白的帆，黄昏天色">
      <defs>
        <linearGradient id="oil-painting-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EDDB" />
          <stop offset=".72" stopColor="#D6DCEF" />
          <stop offset="1" stopColor="#D6DCEF" />
        </linearGradient>
        <filter id="oil-painting-rough-sea" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="23" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#oil-painting-rough-sea)">
        {/* 天色：底色罩染，云是一宽一窄的笔道 */}
        <rect x="-8" y="-8" width="696" height="262" fill="url(#oil-painting-dusk)" />
        <circle cx="150" cy="96" r="60" fill="#F8F2E3" opacity=".3" />
        <circle cx="150" cy="96" r="34" fill="#F8F2E3" opacity=".7" />
        <g fill="none" strokeLinecap="round">
          <path d="M116 98q34-12 68 0" stroke="#F8F2E3" strokeWidth="6" opacity=".5" />
          <path d="M60 142Q200 128 340 142T640 134" stroke="#FAF6EB" strokeWidth="16" opacity=".5" />
          <path d="M100 60q120-8 240 2" stroke="#FAF6EB" strokeWidth="12" opacity=".35" />
          <path d="M460 212q90-6 180 2" stroke="#D6DCEF" strokeWidth="10" opacity=".6" />
          <path d="M240 84Q380 76 520 86" stroke="#1E3A5C" strokeWidth="8" opacity=".22" />
          <path d="M420 170Q520 162 640 172" stroke="#1E3A5C" strokeWidth="7" opacity=".18" />
        </g>

        {/* 海：一条一条铺出来的波，亮暗两层交替 */}
        <rect x="-8" y="246" width="696" height="222" fill="#1E3A5C" />
        <g fill="none" strokeLinecap="round">
          <path d="M0 262q170-8 340 0t340-6" stroke="#2D4B9B" strokeWidth="10" opacity=".55" />
          <path d="M30 286Q170 276 300 288T620 282" stroke="#2D4B9B" strokeWidth="14" opacity=".85" />
          <path d="M0 314q160 10 320 2t360-6" stroke="#1E3A5C" strokeWidth="12" opacity=".7" />
          <path d="M60 336Q210 324 350 338T650 330" stroke="#2D4B9B" strokeWidth="16" opacity=".7" />
          <path d="M0 368q180-10 360 0t360-6" stroke="#2D4B9B" strokeWidth="12" opacity=".5" />
          <path d="M20 396Q180 382 330 398T660 390" stroke="#2D4B9B" strokeWidth="18" opacity=".8" />
          <path d="M0 432q200 8 400 2t280-4" stroke="#1E3A5C" strokeWidth="16" opacity=".7" />
          {/* 浪尖的泡沫是一小笔一小笔点出来的 */}
          <path d="M110 302q30-8 60 0" stroke="#F8F2E3" strokeWidth="5" opacity=".6" />
          <path d="M420 354q26-6 52 0" stroke="#F8F2E3" strokeWidth="5" opacity=".55" />
          <path d="M180 404q30-8 60 0" stroke="#F8F2E3" strokeWidth="6" opacity=".6" />
          <path d="M300 260h44" stroke="#F8F2E3" strokeWidth="4" opacity=".4" />
          <path d="M520 300h36" stroke="#F8F2E3" strokeWidth="4" opacity=".45" />
          <path d="M90 348h40" stroke="#F8F2E3" strokeWidth="4" opacity=".4" />
          <path d="M560 420h44" stroke="#F8F2E3" strokeWidth="5" opacity=".45" />
          <path d="M240 442h40" stroke="#F8F2E3" strokeWidth="5" opacity=".4" />
          {/* 黄昏打在浪上的光 */}
          <path d="M244 252h86M356 250h64M180 252h52" stroke="#E6C57C" strokeWidth="4" opacity=".5" />
        </g>

        {/* 小船：船身、帆上都留有笔道 */}
        <path d="M392 326Q430 338 466 324" fill="none" stroke="#2D4B9B" strokeWidth="8" strokeLinecap="round" opacity=".7" />
        <path d="M388 302h86l-12 20q-32 8-62 0z" fill="#A06B32" />
        <path d="M388 302h86" stroke="#C14A26" strokeWidth="5" strokeLinecap="round" />
        <path d="M392 308q30 10 62 2" fill="none" stroke="#6E4C2E" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        <path d="M432 302v-70" stroke="#4B3626" strokeWidth="4" strokeLinecap="round" />
        <path d="M436 238l40 54h-40z" fill="#F8F2E3" />
        <path d="M436 238l40 54" fill="none" stroke="#ECE2CC" strokeWidth="3" />
        <path d="M438 244l34 44" fill="none" stroke="#ECE2CC" strokeWidth="4" strokeLinecap="round" opacity=".8" />
        <path d="M431 246l-27 46h27z" fill="#F4EDDB" opacity=".95" />
        <path d="M398 330q22 8 44 2" fill="none" stroke="#1E3A5C" strokeWidth="6" strokeLinecap="round" opacity=".7" />

        {/* 两只海鸟 */}
        <g fill="none" stroke="#2A2018" strokeWidth="2.5" strokeLinecap="round" opacity=".5">
          <path d="M204 192q8-10 16 0M220 192q8-10 16 0" />
          <path d="M252 176q6-8 12 0M264 176q6-8 12 0" />
        </g>
      </g>
    </svg>
  )
}

/** 面包与铜壶：案上的亚麻布、一块划了口的面包和一只铜色小锅 */
function BreadAndPot() {
  return (
    <svg viewBox="0 0 560 440" role="img" aria-label="静物油画：案上亚麻布、一块划了口的面包和一只铜色的小锅">
      <defs>
        <filter id="oil-painting-rough-bread" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="31" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#oil-painting-rough-bread)">
        {/* 墙：底色、角落罩染、一道斜光 */}
        <rect x="-8" y="-8" width="576" height="456" fill="#ECE2CC" />
        <path d="M0 0h200Q120 110 0 150Z" fill="#6E4C2E" opacity=".16" />
        <ellipse cx="170" cy="140" rx="190" ry="150" fill="#FAF6EB" opacity=".4" />
        <g fill="none" strokeLinecap="round">
          <path d="M50 92Q160 80 270 92T520 84" stroke="#FAF6EB" strokeWidth="14" opacity=".4" />
          <path d="M90 210q110-8 220 2" stroke="#FAF6EB" strokeWidth="12" opacity=".3" />
          <path d="M300 60q100-8 200 2" stroke="#D5C49E" strokeWidth="10" opacity=".4" />
          <path d="M20 172q80-10 160-2" stroke="#6E4C2E" strokeWidth="10" opacity=".18" />
        </g>

        {/* 木案：笔道一层亮一层暗，顺着木纹 */}
        <polygon points="0,296 560,284 560,318 0,336" fill="#A06B32" />
        <path d="M-8 318h576v130h-576z" fill="#6E4C2E" />
        <g fill="none" strokeLinecap="round">
          <path d="M0 300q140-8 280-4t280-6" stroke="#E6C57C" strokeWidth="8" opacity=".5" />
          <path d="M40 318q120 6 240 4t240-2" stroke="#6E4C2E" strokeWidth="6" opacity=".35" />
          <path d="M0 352q160 8 320 4t240-2" stroke="#A06B32" strokeWidth="12" opacity=".3" />
          <path d="M0 396q180 6 360 2t208-2" stroke="#4B3626" strokeWidth="14" opacity=".4" />
          <g stroke="#4B3626" strokeWidth="9" opacity=".35">
            <path d="M122 328V440" />
            <path d="M366 324V440" />
          </g>
          <path d="M0 286l560-12" stroke="#E6C57C" strokeWidth="3" opacity=".5" />
        </g>

        {/* 亚麻布：褶皱用笔道压出来，垂下的一角有暗面 */}
        <path d="M20 300C60 288 110 286 150 298L150 330Q100 342 40 334 24 332 20 326Z" fill="#F8F2E3" />
        <path d="M20 326Q24 332 40 334L40 372Q30 380 20 372Z" fill="#F8F2E3" />
        <g fill="none" strokeLinecap="round">
          <g stroke="#ECE2CC" strokeWidth="3" opacity=".85">
            <path d="M60 300v30" />
            <path d="M100 296v36" />
            <path d="M132 298v32" />
          </g>
          <path d="M24 330q60 8 116 2" stroke="#ECE2CC" strokeWidth="5" opacity=".7" />
          <path d="M28 344q8 20 4 30" stroke="#ECE2CC" strokeWidth="5" opacity=".6" />
        </g>

        {/* 面包：鼓起来的背上扫高光，划口是深的熟褐 */}
        <ellipse cx="248" cy="298" rx="64" ry="9" fill="#4B3626" opacity=".35" />
        <path d="M186 262C186 236 214 224 246 224 284 224 306 240 306 264 306 282 284 292 244 292 208 292 186 280 186 262Z" fill="#A06B32" />
        <ellipse cx="246" cy="246" rx="54" ry="18" fill="#E6C57C" opacity=".7" />
        <g fill="none" strokeLinecap="round">
          <path d="M200 246q46-16 94-4" stroke="#E6C57C" strokeWidth="8" opacity=".6" />
          <path d="M196 272q50 14 102 2" stroke="#6E4C2E" strokeWidth="6" opacity=".5" />
          <path d="M206 258q10 16 8 28" stroke="#A06B32" strokeWidth="5" opacity=".7" />
          <g stroke="#6E4C2E" strokeWidth="6" opacity=".9">
            <path d="M224 232q10 8 6 22" />
            <path d="M252 228q10 8 6 22" />
            <path d="M280 232q9 8 5 20" />
          </g>
        </g>
        <g fill="#F8F2E3" opacity=".5">
          <circle cx="210" cy="240" r="2.5" />
          <circle cx="262" cy="238" r="3" />
          <circle cx="290" cy="250" r="2.5" />
        </g>

        {/* 铜壶：弧形笔道扫出铜的暖光 */}
        <ellipse cx="410" cy="300" rx="48" ry="8" fill="#4B3626" opacity=".35" />
        <path d="M446 254q26 4 24 22-2 14-20 12" fill="none" stroke="#6E4C2E" strokeWidth="7" strokeLinecap="round" />
        <path d="M452 260q16 8 14 20" fill="none" stroke="#A83B26" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        <path d="M368 268C368 244 386 232 408 232 430 232 448 244 448 268 448 284 432 294 408 294 384 294 368 284 368 268Z" fill="#C14A26" />
        <path d="M420 236C436 244 444 256 444 268 444 280 434 288 420 291L408 294C430 292 442 282 442 266 442 252 434 242 420 236Z" fill="#A83B26" opacity=".8" />
        <ellipse cx="408" cy="234" rx="26" ry="6" fill="#E6C57C" opacity=".9" />
        <ellipse cx="408" cy="234" rx="17" ry="3.5" fill="#6E4C2E" opacity=".8" />
        <path d="M386 230q22-6 44 0" fill="none" stroke="#E6C57C" strokeWidth="4" strokeLinecap="round" opacity=".7" />
        <circle cx="408" cy="221" r="5" fill="#AE8C4B" />
        <g fill="none" strokeLinecap="round">
          <path d="M380 250C374 258 372 266 374 274" stroke="#E6C57C" strokeWidth="5" opacity=".6" />
          <path d="M428 248q10 16 8 30" stroke="#A83B26" strokeWidth="5" opacity=".7" />
        </g>

        {/* 面包屑 */}
        <g fill="#6E4C2E">
          <circle cx="330" cy="312" r="2.5" />
          <circle cx="345" cy="320" r="2" />
          <circle cx="300" cy="318" r="2" />
        </g>
      </g>
    </svg>
  )
}

/** 窗台上的陶罐：灰绿墙前一只赭红陶罐，插着干枯的花茎 */
function PotByWindow() {
  return (
    <svg viewBox="0 0 520 520" role="img" aria-label="油画：灰绿墙前窗台上的一只赭红陶罐，罐里插着干枯的花茎">
      <defs>
        <filter id="oil-painting-rough-pot" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="47" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#oil-painting-rough-pot)">
        {/* 灰绿墙：底色、右上一片天光、一道斜进来的光 */}
        <rect x="-8" y="-8" width="536" height="536" fill="#8A9779" />
        <ellipse cx="360" cy="180" rx="200" ry="170" fill="#FAF6EB" opacity=".22" />
        <path d="M330 0h190v230z" fill="#F8F2E3" opacity=".3" />
        <g fill="none" strokeLinecap="round">
          <path d="M60 122Q160 108 260 122" stroke="#5C6D2F" strokeWidth="12" opacity=".25" />
          <path d="M80 232Q180 218 280 232" stroke="#FAF6EB" strokeWidth="14" opacity=".3" />
          <path d="M40 60q100-10 200 0" stroke="#5C6D2F" strokeWidth="12" opacity=".18" />
          <path d="M280 300q90-8 180 0" stroke="#FAF6EB" strokeWidth="12" opacity=".22" />
          <path d="M334 8L516 224" stroke="#F8F2E3" strokeWidth="8" opacity=".18" />
        </g>

        {/* 石窗台：亮面一道横扫，立面压暗 */}
        <polygon points="0,360 520,352 520,378 0,388" fill="#ECE2CC" />
        <path d="M-8 378h536v150h-536z" fill="#D5C49E" />
        <g fill="none" strokeLinecap="round">
          <path d="M0 366q160-6 320-4t200-4" stroke="#FAF6EB" strokeWidth="5" opacity=".5" />
          <path d="M0 412q180 6 360 2t168-2" stroke="#6E4C2E" strokeWidth="8" opacity=".18" />
          <path d="M0 354l520-8" stroke="#FAF6EB" strokeWidth="3" opacity=".6" />
        </g>

        {/* 干花茎 */}
        <g fill="none" stroke="#6E4C2E" strokeWidth="3.5" strokeLinecap="round">
          <path d="M246 196C240 160 228 140 214 124" />
          <path d="M254 196C256 156 264 136 278 118" />
          <path d="M250 196C250 168 246 150 240 138" />
        </g>
        <circle cx="214" cy="124" r="5" fill="#5C6D2F" opacity=".9" />
        <circle cx="278" cy="118" r="5" fill="#5C6D2F" opacity=".9" />
        <circle cx="240" cy="138" r="4" fill="#6E4C2E" />

        {/* 陶罐：弧形笔道绕着罐身，哑光只留一点钝高光 */}
        <ellipse cx="252" cy="350" rx="62" ry="10" fill="#4B3626" opacity=".35" />
        <path
          d="M204 310C196 268 210 240 228 224L226 204C226 196 232 192 240 192L262 192C270 192 276 196 276 204L274 224C292 240 306 268 298 310 294 330 282 342 251 342 220 342 208 330 204 310Z"
          fill="#C14A26"
        />
        <path
          d="M212 308C206 272 218 246 234 230L240 200 262 200 268 230C284 246 296 272 290 308 286 326 274 336 251 336 228 336 216 326 212 308Z"
          fill="#A06B32"
          opacity=".5"
        />
        <path d="M272 232C286 250 294 274 290 302 287 320 278 331 262 336L251 340C276 338 288 324 291 304 295 276 287 250 272 232Z" fill="#6E4C2E" opacity=".5" />
        <ellipse cx="251" cy="196" rx="24" ry="6" fill="#6E4C2E" opacity=".85" />
        <ellipse cx="251" cy="196" rx="15" ry="3.5" fill="#4B3626" />
        <g fill="none" strokeLinecap="round">
          <path d="M216 250q-10 30-6 58" stroke="#A83B26" strokeWidth="6" opacity=".6" />
          <path d="M286 248q12 30 8 60" stroke="#6E4C2E" strokeWidth="6" opacity=".6" />
          <path d="M232 226q20-8 40 0" stroke="#E6C57C" strokeWidth="5" opacity=".5" />
          <path d="M226 240C218 258 216 280 220 300" stroke="#F8F2E3" strokeWidth="6" opacity=".25" />
        </g>

        {/* 罐下的布 */}
        <path d="M170 344C210 336 290 336 330 344L330 372Q250 382 170 372Z" fill="#F8F2E3" />
        <g fill="none" strokeLinecap="round">
          <g stroke="#ECE2CC" strokeWidth="4" opacity=".9">
            <path d="M210 348v22" />
            <path d="M262 346v26" />
            <path d="M300 348v22" />
          </g>
          <path d="M180 352q70-8 140-2" stroke="#ECE2CC" strokeWidth="5" opacity=".7" />
        </g>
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
          <Dab />
          三棱画廊
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#tickets" small className="nav-cta">
          购票
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#tickets" className="menu-cta">
            购票
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">具象油画群展 · 三棱画廊</p>
        <h1>凝视的速度</h1>
        <p className="lede">
          瓶花、衬布、两只还没吃的苹果——颜料没干透，颜色都站着。
          <br />
          看画不必快，凝视本来就需要时间。
        </p>
        <p className="hero-dates t-caption">
          <span>展期 2026.12.12 — 2027.3.28</span>
          <span>周二至周日 10:00–18:00</span>
        </p>
        <Button href="#tickets">购票</Button>
      </div>
      <figure className="hero-art">
        <div className="frame">
          <div className="mat">
            <StillLife />
          </div>
        </div>
        <figcaption className="plate">
          <strong>桌上的下午</strong>
          <span>三棱画廊 · 2026</span>
          <span>布面油画 · 116 × 91 cm</span>
        </figcaption>
      </figure>
    </section>
  )
}

/** 一幅装框的画加一张展签；className 决定它在画廊墙上的位置 */
function Artwork({ className, children, title, painter, year, meta }: {
  className?: string
  children: ReactNode
  title: string
  painter: string
  year: string
  meta: string
}) {
  return (
    <figure className={`artwork ${className ?? ''}`}>
      <div className="frame">
        <div className="mat">{children}</div>
      </div>
      <figcaption className="plate">
        <strong>{title}</strong>
        <span>
          {painter} · {year}
        </span>
        <span>{meta}</span>
      </figcaption>
    </figure>
  )
}

function Works() {
  return (
    <section className="works wrap" id="works">
      <div className="works-head">
        <p className="eyebrow">参展作品</p>
        <h2>把它们挂在同一面墙上。</h2>
        <p>海的冷、面包的暖、陶罐的哑光——三幅画，三种脾气。现场还有更多，这里先挂三幅。</p>
      </div>
      <div className="wall">
        <Artwork className="work-1" title="海上的下午" painter="陆之淮" year="2026" meta="布面油画 · 130 × 90 cm">
          <Seascape />
        </Artwork>
        <Artwork className="work-2" title="面包与铜壶" painter="葛以蔓" year="2025" meta="木板油画 · 50 × 40 cm">
          <BreadAndPot />
        </Artwork>
        <Artwork className="work-3" title="窗台上的陶罐" painter="唐望舒" year="2026" meta="布面油画 · 80 × 65 cm">
          <PotByWindow />
        </Artwork>
        <aside className="wall-note">
          <p>看原画和看印刷品，差的是颜料的厚度。</p>
          <p className="wall-note-small">凑近一点，再看一次。</p>
        </aside>
      </div>
    </section>
  )
}

/** 导览与门票：一张装在画框里的界面卡 */
function Tickets() {
  const [tab, setTab] = useState(0)
  return (
    <section className="tickets wrap" id="tickets">
      <div className="tickets-head">
        <p className="eyebrow">导览与门票</p>
        <h2>把一天交给画。</h2>
        <p>门票当日有效，进出不限次数。看累了，大厅有长椅和一壶茶。</p>
      </div>
      <Card className="hall-card frame">
        <div className="mat hall-mat">
          <div className="hall-top">
            <Tabs className="hall-tabs" items={['展品', '导览']} value={tab} onChange={setTab} />
            <Alert tone="info">周一例休，闭馆前半小时停止入场。</Alert>
          </div>
          {tab === 0 ? (
            <div className="hall-pane">
              <div className="hall-rooms">
                <Chip variant="highlight">一号厅 · 海与光</Chip>
                <Chip>二号厅 · 静物</Chip>
                <Chip>三号厅 · 习作与手稿</Chip>
              </div>
              <div className="hall-progress">
                <span className="t-label">观展进度</span>
                <Progress value={48} />
                <p className="t-caption">按自己的速度走，后面还有好的。</p>
              </div>
            </div>
          ) : (
            <div className="hall-pane">
              <ul className="hall-tours">
                <li>
                  <strong>午后场</strong>
                  <span>每天 14:00 · 一号厅门口集合</span>
                </li>
                <li>
                  <strong>暮场</strong>
                  <span>周五、周六 19:00 · 灯下看画</span>
                </li>
                <li>
                  <strong>亲子场</strong>
                  <span>周日 10:30 · 一起看静物</span>
                </li>
              </ul>
              <Button href="#book">预约导览</Button>
            </div>
          )}
          <p className="hall-fare t-caption">全票 80 · 学生与 65 岁以上 40 · 12 岁以下免票</p>
        </div>
      </Card>
    </section>
  )
}

function Visit() {
  return (
    <section className="visit wrap" id="visit">
      <div className="visit-head">
        <p className="eyebrow">到访</p>
        <h2>展期与场次。</h2>
        <p>
          展期 2026.12.12 — 2027.3.28。周二至周日 10:00–18:00，周五、周六延至 21:00。
          地址：三棱艺术园 E 座，沿江一侧。
        </p>
      </div>
      <div className="table-scroll">
        <Table
          head={['场次', '时间', '集合点', '内容']}
          body={[
            ['午后场', '每天 14:00', '一号厅门口', '公共导览'],
            ['暮场', '周五、周六 19:00', '二号厅门口', '灯下看画'],
            ['亲子场', '周日 10:30', '服务台', '一起看静物'],
          ]}
        />
      </div>
    </section>
  )
}

function Review() {
  return (
    <section className="review wrap">
      <figure className="review-card">
        <blockquote>
          「这些画不急着被看懂。它们站在墙上，像站在自己的时间里——你走得够近，颜色才慢慢热起来。」
        </blockquote>
        <figcaption>
          <Avatar>沈</Avatar>
          沈一苇 · 艺评人，写于布展日
        </figcaption>
      </figure>
    </section>
  )
}

/** 预约：一面深色的墙，左边说事，右边留联系方式 */
function Booking() {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setSent(false), 3400)
    return () => clearTimeout(timer)
  }, [sent])

  return (
    <section className="cta wrap" id="book">
      <div className="cta-wall">
        <div className="cta-head">
          <p className="eyebrow">预约</p>
          <h2>留个联系方式。</h2>
          <p>开幕前一天，请柬寄到你手上；撤展前一周，再提醒你来看最后一眼。</p>
        </div>
        <form
          className="cta-form"
          onSubmit={(event) => {
            event.preventDefault()
            setSent(true)
          }}
        >
          <Field label="手机号" type="tel" name="tel" placeholder="只用来寄请柬" helper="不发广告，也不打电话" />
          <Check type="checkbox" name="recall" defaultChecked>
            撤展前提醒我一次
          </Check>
          <Button type="submit">预约参观</Button>
        </form>
      </div>
      {sent && <Toast className="cta-toast">登记好了，见字如面。</Toast>}
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#">
          <Dab />
          三棱画廊
        </a>
        <p>画比人先到。布展比画更早。</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#book">预约</a>
        </li>
      </ul>
      <p className="footer-note t-caption">三棱艺术园 E 座 · 周二至周日 10:00–18:00 · 周一闭馆</p>
    </footer>
  )
}
