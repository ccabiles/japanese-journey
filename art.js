// Drawings: T-san, his friends and the scenes behind them. Everything returns SVG text.
// Light always comes from the upper left. Shading is done with the shared gradients in DEFS.
const INK = '#33231b';
const src = c => `img/${c}${/^[12]/.test(c) ? '.webp' : '.svg'}`; // 3D pictures are webp, our own drawings svg

const ball = (id, a, b, c, at = 'cx=".36" cy=".28" r=".8"') => `<radialGradient id="${id}" ${at}><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const down = (id, ...s) => `<linearGradient id="${id}" x2="0" y2="1">${s.map((c, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const DEFS = `<defs>${ball('skin', '#ffe9cf', '#fbcb9f', '#dd925f')}${ball('face', '#ffeeda', '#fcd1a8', '#e39c6a', 'cx=".42" cy=".42" r=".66"')}${ball('hair', '#8a6a50', '#46321f', '#1d120b', 'cx=".36" cy=".16" r=".85"')}
  ${ball('puff', '#ff9377', '#e2452b', '#96200f', 'cx=".36" cy=".2" r=".85"')}${ball('pant', '#7c849a', '#343846', '#14161d', 'cx=".34" cy=".25" r=".85"')}${ball('shoe', '#fff0a0', '#ffc91a', '#c98600')}
  ${ball('yel', '#fff3a3', '#ffd62b', '#d99a00')}${ball('pink', '#ffecef', '#ffccd5', '#ea9dae', 'cx=".42" cy=".3" r=".85"')}${ball('fur', '#ffffff', '#f6f1ea', '#bfb2a3')}${ball('ear', '#fbeedd', '#dcc6a6', '#a58a68')}
  ${ball('cubeF', '#ff7359', '#ec3a22', '#c42512', 'cx=".3" cy=".22" r="1"')}${down('cubeS', '#c22a17', '#7d1609')}${down('cubeT', '#ffa58d', '#ff7358')}${ball('limb', '#e5587a', '#b32343', '#6d0f26')}
  ${ball('eye', '#ffffff', '#ffffff', '#c3ccd8', 'cx=".45" cy=".45" r=".6"')}${ball('iris', '#5d6b82', '#1b1a20', '#000000', 'cx=".5" cy=".85" r=".8"')}${ball('mouth', '#4a0f0d', '#8a2620', '#b8443a', 'cx=".5" cy="0" r="1"')}
  ${down('wood', '#f6c78d', '#d6934f')}${down('woodD', '#c88a4c', '#8d5626')}${down('card', '#ecb878', '#c98646')}${down('cardS', '#b87a3e', '#85521f')}${down('cardT', '#fbd9a6', '#efb873')}${down('dark', '#4a2a10', '#8a5629')}
  ${down('steel', '#f4f9fb', '#9fb1b9')}${down('blue', '#7cc6ea', '#2f7fae')}${ball('marb', '#d8f4ff', '#3fa9dd', '#0f5583')}${ball('rice', '#ffffff', '#fbfaf6', '#c9cdd2')}${down('nori', '#3d5a48', '#12211a')}
  <radialGradient id="gloss" cx=".32" cy=".25" r=".9"><stop stop-color="#fff" stop-opacity=".62"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-opacity="0"/><stop offset="1" stop-opacity=".3"/></radialGradient>
  <linearGradient id="land" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-opacity=".26"/></linearGradient>
  <radialGradient id="ground"><stop stop-opacity=".34"/><stop offset=".55" stop-opacity=".18"/><stop offset="1" stop-opacity="0"/></radialGradient>
  <radialGradient id="glow"><stop stop-color="#fffbe0"/><stop offset=".26" stop-color="#fff3b0"/><stop offset=".32" stop-color="#fff0a8" stop-opacity=".5"/><stop offset="1" stop-color="#fff0a8" stop-opacity="0"/></radialGradient>
  <radialGradient id="blush"><stop stop-color="#ff7d63" stop-opacity=".6"/><stop offset="1" stop-color="#ff7d63" stop-opacity="0"/></radialGradient>
  ${down('day', '#3fa9e0', '#a5def3', '#eefaf8')}${down('sea', '#0f6f98', '#2ba3bd', '#8fe3df')}${down('dusk', '#0d1a3d', '#25437c', '#5c86bd')}${down('cloudy', '#ffffff', '#ffffff', '#c5dff0')}</defs>`;
if (typeof document !== 'undefined') document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${DEFS}</svg>`);
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.25}" ry="${rx * .2}" fill="url(#ground)"/>`;

function hero(pose = 'down', move = '', extra = '') {
  // A sleeve is a tube: dark edge, body color, then two offset highlights, with seams across it.
  const arm = (d, hx, hy, extra = '') => `<path d="${d}" stroke="#7f1a0c" stroke-width="41"/><path d="${d}" stroke="#c93721" stroke-width="37"/><path d="${d}" stroke="#e9553b" stroke-width="24" transform="translate(-3 -4)"/><path d="${d}" stroke="#ff9e85" stroke-width="8" opacity=".75" transform="translate(-8 -8)"/>
    <path d="${d}" stroke="#8d2010" stroke-width="37" stroke-dasharray="2.500 17" stroke-dashoffset="-14" stroke-linecap="butt" opacity=".75"/>
    ${extra}<circle cx="${hx}" cy="${hy}" r="14.500" fill="url(#skin)" stroke="#a9673c" stroke-width="1.500"/>`;
  const fingers = (x, y) => { const d = `M${x - 5} ${y - 8}l-9-30M${x + 5} ${y - 8}l8-30`; return `<path d="${d}" stroke="#a9673c" stroke-width="13"/><path d="${d}" stroke="#f7c294" stroke-width="10.500"/><path d="${d}" stroke="#ffe6cc" stroke-width="3.500" transform="translate(-2 0)"/>`; };
  const L = { down: ['M80 226Q56 250 56 282', 55, 304], up: ['M80 228Q44 240 32 206', 28, 184], high: ['M80 228Q38 226 16 192', 8, 172] };
  const R = { down: ['M160 226Q184 250 184 282', 185, 304], high: ['M160 228Q202 226 224 192', 232, 172], out: ['M160 230Q196 238 220 226', 242, 220] };
  const [l, r] = { down: [L.down, R.down], peace: [L.up, R.down], wave: [L.down, R.high], cheer: [L.high, R.high], point: [L.down, R.out] }[pose];
  const leg = (x, c) => `<g class="leg ${c}"><path d="M${x - 19} 340Q${x - 28} 356 ${x - 18} 372H${x + 18}Q${x + 28} 356 ${x + 19} 340Z" fill="url(#pant)" stroke="#0c0d12" stroke-width="1.500"/><path d="M${x - 21} 308Q${x - 31} 332 ${x - 21} 348Q${x} 357 ${x + 21} 348Q${x + 31} 332 ${x + 21} 308Z" fill="url(#pant)" stroke="#0c0d12" stroke-width="1.500"/>
    <path d="M${x - 17} 370Q${x - 29} 390 ${x - 25} 396H${x + 25}Q${x + 29} 390 ${x + 17} 370Z" fill="url(#shoe)" stroke="#9a6500" stroke-width="1.500"/><rect x="${x - 27}" y="392" width="54" height="8" rx="4" fill="url(#steel)"/><path d="M${x - 9} 378h16M${x - 11} 385h20" stroke="#fff" stroke-width="3"/></g>`;
  const roll = (y, h, w) => `<rect x="${120 - w}" y="${y}" width="${w * 2}" height="${h}" rx="${h * .46}" fill="url(#puff)" stroke="#7f1a0c" stroke-width="1.500"/>`;
  return `<g class="hero ${move}" fill="none" stroke-linecap="round" stroke-linejoin="round">${shadow(120, 400, 74)}
    ${leg(97, 'a')}${leg(143, 'b')}
    <g class="upper">
    ${roll(280, 40, 57)}${roll(243, 45, 60)}${roll(203, 48, 56)}
    <path d="M78 247Q120 256 162 247M76 284Q120 293 164 284" stroke="#6d1408" stroke-width="5" opacity=".35"/>
    <rect x="112" y="206" width="16" height="113" rx="6" fill="#a32915"/><rect x="113" y="206" width="12" height="112" rx="6" fill="#ee6046"/><path d="M116 212V312" stroke="#ffab95" stroke-width="2.500"/>
    <circle cx="137.500" cy="236" r="8" fill="url(#eye)" stroke="#33506b" stroke-width="1.500"/><path d="M132 237q5 5 11 0q-5 3-11 0" fill="#3f78a8" stroke="#3f78a8" stroke-width="2"/>
    ${arm(...r)}${pose === 'peace' ? '' : arm(...l)}
    <path d="M74 208Q72 184 92 184H148Q168 184 166 208Q144 226 120 224Q96 226 74 208Z" fill="url(#puff)" stroke="#7f1a0c" stroke-width="1.500"/><path d="M84 196Q120 214 156 196V186H84Z" fill="#5c0f05" opacity=".4"/>
    <g class="head"><g transform="matrix(.2 0 0 .2 -18.6 -28)">
      <g fill="url(#skin)" stroke="#8a5230" stroke-width="8"><path d="M412 830C390 752 340 728 314 766C290 815 312 950 420 960Z"/><path d="M968 862C988 788 1042 762 1067 802C1090 868 1040 992 936 986Z"/></g>
      <path d="M328 800C345 780 372 800 378 838C382 865 380 880 392 896M1048 818C1028 806 1002 830 996 868C992 892 986 905 972 916" stroke="#b56e42" stroke-width="12"/>
      <path d="M402 600C394 760 402 890 422 960C446 1040 560 1120 690 1122C804 1120 908 1060 940 985C966 920 988 770 990 600C970 250 430 250 402 600Z" fill="url(#face)" stroke="#8a5230" stroke-width="8"/>
      <path d="M404 640C406 690 410 720 418 740C430 690 465 620 505 570C505 610 512 645 526 672C545 625 585 575 618 540C612 590 618 640 632 672C668 615 712 560 752 520C748 570 750 615 762 646C800 610 840 550 868 500C890 580 915 640 948 688L986 700V600C960 380 440 380 404 600Z" fill="#a25a2b" opacity=".3"/>
      <g class="eyes"><ellipse cx="530" cy="777" rx="69" ry="78" fill="url(#eye)"/><ellipse cx="854" cy="782" rx="69" ry="78" fill="url(#eye)"/>
        <ellipse cx="543" cy="784" rx="46" ry="62" fill="#17151a"/><ellipse cx="841" cy="789" rx="46" ry="62" fill="#17151a"/>
        <path d="M506 808Q524 796 543 812Q562 796 580 808Q572 842 543 843Q514 842 506 808ZM804 813Q822 801 841 817Q860 801 878 813Q870 847 841 848Q812 847 804 813Z" fill="#7d94b8"/><path d="M520 828Q543 842 566 828M818 833Q841 847 864 833" stroke="#c3d5ee" stroke-width="7"/>
        <ellipse cx="560" cy="756" rx="15" ry="21" fill="#fff"/><ellipse cx="858" cy="761" rx="15" ry="21" fill="#fff"/><circle cx="524" cy="800" r="7" fill="#fff" opacity=".85"/><circle cx="822" cy="805" r="7" fill="#fff" opacity=".85"/>
        <path d="M460 790C458 728 494 690 536 691C578 693 602 730 600 772C590 736 568 714 534 714C500 714 474 740 460 790ZM924 795C926 733 890 695 848 696C806 698 782 735 784 777C794 741 816 719 850 719C884 719 910 745 924 795Z" fill="#241610" stroke="#241610" stroke-width="5"/></g>
      <path d="M443 656C470 588 560 574 606 636C560 610 492 612 443 656ZM780 641C822 578 912 588 950 670C908 620 838 612 780 641Z" fill="#33211a" stroke="#33211a" stroke-width="5"/>
      <path d="M572 676Q594 682 602 702M788 706Q798 686 822 681" stroke="#b56e42" stroke-width="8"/>
      <ellipse cx="478" cy="896" rx="66" ry="44" fill="url(#blush)"/><ellipse cx="898" cy="902" rx="66" ry="44" fill="url(#blush)"/><path d="M462 888l18-20M482 890l18-20M868 896l18-20M888 898l18-20" stroke="#d9714f" stroke-width="7" opacity=".8"/>
      <path d="M674 862Q660 880 671 886M694 888Q704 880 712 890" stroke="#9c5a35" stroke-width="10"/><ellipse cx="686" cy="862" rx="9" ry="7" fill="#fff" opacity=".6"/>
      <g class="mouth"><path d="M564 964C566 950 584 955 602 957C660 963 730 961 784 959C802 959 804 970 798 986C778 1036 734 1066 688 1066C628 1064 578 1018 564 964Z" fill="#7a2a22" stroke="#4d1a14" stroke-width="9"/><path d="M596 1016C622 974 738 968 762 1010C742 1042 716 1060 688 1060C650 1059 618 1044 596 1016Z" fill="#f08f82"/><path d="M632 1002Q670 984 712 992" stroke="#ffc4ba" stroke-width="10"/></g>
      ${extra === 'hige' ? '<path d="M690 916C650 876 590 890 560 926C540 950 510 950 498 924C486 976 540 1006 590 990C640 976 672 960 690 944C708 960 740 976 790 990C840 1006 894 976 882 924C870 950 840 950 820 926C790 890 730 876 690 916Z" fill="url(#nori)" stroke="#0b1510" stroke-width="6"/>' : ''}
      ${extra === 'paint' ? '<g opacity=".92"><path d="M440 900C430 860 480 850 500 870C540 860 550 900 530 920C520 950 460 950 440 900Z" fill="#2f8fd8"/><path d="M830 880C850 850 900 860 905 890C930 920 880 950 860 930C830 935 815 905 830 880Z" fill="#ffcb1f"/><path d="M652 850C670 825 715 835 716 862C716 890 665 895 652 850Z" fill="#e2432c"/><path d="M640 1078C660 1068 730 1070 740 1084C735 1108 660 1108 640 1078Z" fill="#4fb06a"/></g>' : ''}
      <path d="M945 275C900 190 800 140 690 145C600 148 540 175 500 188C460 196 425 190 400 177C415 200 440 210 465 212C370 250 290 330 262 400C255 415 245 430 233 442C243 440 250 434 255 427C235 500 228 580 245 657C250 630 256 605 265 590C266 650 280 700 300 737C303 712 308 690 316 672C322 705 350 750 382 788L406 826C392 760 386 700 392 620C398 650 404 668 412 682C420 640 450 570 515 500C505 545 505 590 515 630C535 580 575 515 628 470C612 525 610 590 621 636C660 565 710 500 770 445C750 500 742 555 750 604C800 550 850 480 878 400C895 500 918 580 950 641C956 610 956 580 952 550C985 640 995 750 971 862C1010 812 1040 760 1055 700C1062 730 1075 755 1088 773C1100 720 1098 660 1085 610C1100 640 1118 670 1134 697C1142 620 1135 550 1118 480C1130 530 1150 570 1171 603C1180 480 1130 350 1030 300C1047 300 1064 308 1078 321C1060 285 1010 265 968 285C978 235 960 185 925 150C940 195 945 235 945 275Z" fill="url(#hair)" stroke="#1d120b" stroke-width="7"/>
      <path d="M330 470C380 340 500 250 660 232M1000 380C1050 420 1080 470 1090 530" stroke="#c39a76" stroke-width="42" opacity=".4"/><path d="M400 398C450 330 530 284 620 268" stroke="#fff1dc" stroke-width="18" opacity=".6"/>
      <path d="M930 300C880 370 780 450 700 490M915 310C870 330 720 390 600 470M900 270C780 290 600 350 480 500M955 310C950 380 940 450 955 540M975 305C1040 350 1080 450 1085 580M320 450C290 520 300 600 316 660" stroke="#150c06" stroke-width="9" opacity=".45"/>
    </g></g>
    ${pose === 'peace' ? arm(...l, fingers(28, 184)) : ''}
    </g></g>`;
}
const heroSvg = (pose, move) => `<svg viewBox="-14 -12 270 426" role="img" aria-label="Tさん">${hero(pose, move)}</svg>`;

const dog = (x, y, m) => `<g transform="translate(${x} ${y})"><g class="${m === 'hop' ? '' : m}">${shadow(108, 168, 90)}<g class="${m === 'hop' ? m : ''}" fill="url(#fur)" stroke="#a39584" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">
  <path d="M28 84Q-8 60 6 24Q32 34 48 70Z"/><path d="M62 118l-2 46q14 8 24 0l4-46M130 118l2 46q14 8 24 0l0-46" fill="#cfc3b4"/><path d="M40 112l-6 54q14 8 26 0l8-46M150 112l4 54q14 8 26 0l-4-58"/><path d="M26 92Q28 56 90 58H150Q190 62 184 108Q176 144 120 142H70Q22 136 26 92Z"/>
  <path d="M134 42Q138 2 186 4Q234 6 238 44Q254 50 250 66Q240 90 198 92Q136 90 134 42Z"/><path d="M148 16Q114 20 120 68Q142 80 158 42Z" fill="url(#ear)"/>
  <ellipse cx="197" cy="42" rx="7" ry="8.500" fill="url(#iris)" stroke="none"/><circle cx="199.500" cy="38.500" r="2.500" fill="#fff" stroke="none"/><ellipse cx="243" cy="51" rx="9" ry="7.500" fill="url(#iris)" stroke="none"/><ellipse cx="240" cy="48" rx="3" ry="2" fill="#fff" opacity=".8" stroke="none"/><path d="M206 69q15 9 28-2" fill="none" stroke="#5a4636" stroke-width="3.500"/>
  <path d="M146 86q20 15 48 6" stroke="#8f2012" stroke-width="13" fill="none"/><path d="M146 85q20 15 48 6" stroke="#ea553b" stroke-width="8" fill="none"/><circle cx="180" cy="102" r="8" fill="url(#yel)"/></g></g></g>`;

// Ichigo-san: a turtle, yellow with a pink strawberry melon-pan shell made of soft pads.
const pads = [[50, 20, 60, 46], [102, 19, 58, 46], [24, 50, 58, 50], [74, 51, 66, 52], [132, 50, 58, 50], [14, 92, 54, 44], [60, 95, 64, 47], [116, 95, 62, 45], [168, 90, 30, 40]];
const shell = `<path d="M20 120Q10 104 24 86Q26 54 56 44Q74 18 108 22Q146 18 162 44Q192 58 194 92Q200 112 186 128Q110 150 20 120Z" fill="#c96a80" stroke="none"/>${pads.map(([a, b, c, d]) => `<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="19" fill="url(#pink)" stroke="#d98398"/>`).join('')}`;
const ichigo = (x, y, z = 1, m = '', extra = '') => `<g transform="translate(${x} ${y}) scale(${z})">${shadow(135, 164, 112)}<g class="${m}" stroke="#a87400" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">
  <path d="M30 112Q4 104 4 122Q6 138 34 134Z" fill="url(#yel)"/><ellipse cx="66" cy="148" rx="24" ry="17" fill="url(#yel)"/><ellipse cx="158" cy="148" rx="24" ry="17" fill="url(#yel)"/>
  <path d="M26 118Q36 154 112 154T198 120Z" fill="#dfa510"/>
  <path d="M166 104Q178 64 218 68Q264 74 264 116Q262 152 216 152Q174 150 166 104Z" fill="url(#yel)"/><path d="M262 114Q250 127 233 126" fill="none" stroke="#8f6200" stroke-width="3"/>
  <ellipse cx="222" cy="104" rx="8" ry="9" fill="url(#iris)" stroke="none"/><circle cx="225" cy="100" r="3" fill="#fff" stroke="none"/><ellipse cx="205" cy="124" rx="15" ry="9" fill="url(#blush)" stroke="none"/>
  ${shell}${extra === 'hige' ? '<path d="M246 116Q232 104 218 116Q208 124 202 114Q200 134 222 132Q238 130 246 122Q252 130 264 130Q278 130 276 114Q268 122 262 114Q254 106 246 116Z" fill="url(#nori)" stroke="#0b1510"/>' : ''}</g></g>`;

// One: a red one-eyed cube. Cubes are the plain blocks used for sums.
const tube = d => `<path d="${d}" stroke="#650d22" stroke-width="24"/><path d="${d}" stroke="#a81f3f" stroke-width="21"/><path d="${d}" stroke="#d6456a" stroke-width="11" transform="translate(-3 -2)"/><path d="${d}" stroke="#f59ab0" stroke-width="3.500" opacity=".8" transform="translate(-6 -3)"/>`;
const oneArt = `<g stroke-linejoin="round" stroke-linecap="round" fill="none">${tube('M58 146v30M108 146v30')}${tube('M20 96L4 128M146 96l20-28')}
  <path d="M134 22L148 8Q158 8 158 20V126L140 148Z" fill="url(#cubeS)"/><path d="M26 22L44 7H146Q154 7 156 12L138 24Z" fill="url(#cubeT)"/><rect x="18" y="20" width="123" height="133" rx="15" fill="url(#cubeF)"/>
  <path d="M24 136V36Q24 26 34 26H124" stroke="#ffc1b0" stroke-width="4" opacity=".75"/><path d="M135 40V136Q135 147 124 147H38" stroke="#7d1609" stroke-width="5" opacity=".35"/>
  <circle cx="79" cy="71" r="38" fill="#8f1322"/><circle cx="79" cy="70" r="35" fill="#c22336"/><circle cx="79" cy="70" r="29" fill="url(#eye)"/><circle cx="82" cy="71" r="17.500" fill="url(#iris)"/><circle cx="89" cy="63" r="5.500" fill="#fff"/><circle cx="76" cy="79" r="2.500" fill="#fff" opacity=".7"/><path d="M56 58Q64 44 80 43" stroke="#fff" stroke-width="4" opacity=".7"/>
  <path d="M50 116Q79 126 108 116Q102 143 79 143Q56 143 50 116Z" fill="url(#mouth)" stroke="#8f1322" stroke-width="5"/><path d="M57 119Q79 127 101 119L98 127Q79 133 60 127Z" fill="#fff"/></g>`;
const one = (x, y, z = 1, m = '') => `<g transform="translate(${x} ${y}) scale(${z})">${shadow(84, 188, 74)}<g class="${m}">${oneArt}</g></g>`;
const cubeArt = `<g stroke="#7d1609" stroke-width="1.500" stroke-linejoin="round"><path d="M78 22L94 6V80L78 96Z" fill="url(#cubeS)"/><path d="M4 22L20 6H94L78 22Z" fill="url(#cubeT)"/><rect x="4" y="22" width="74" height="74" rx="3" fill="url(#cubeF)"/><path d="M9 88V28H70" stroke="#ffc1b0" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/></g>`;
const cubes = (x, y, cols, rows = 1, s = 74) => [...Array(rows)].map((_, r) => [...Array(cols)].map((_, c) => `<g transform="translate(${x + (cols - 1 - c) * s} ${y - r * s})">${cubeArt}</g>`).join('')).join('');
const SHAPE = { 'まる': '<circle cx="50" cy="50" r="42"/>', 'さんかく': '<path d="M50 8L94 88H6Z"/>', 'しかく': '<rect x="10" y="10" width="80" height="80"/>', 'ながしかく': '<rect x="3" y="26" width="94" height="48"/>', 'だえん': '<ellipse cx="50" cy="50" rx="47" ry="29"/>', 'ハート': '<path d="M50 90C-24 40 20-10 50 24C80-10 124 40 50 90Z"/>' };
const shapeArt = (n, f) => `<g stroke-linejoin="round"><g fill="${f}" stroke="${f}" stroke-width="6">${SHAPE[n]}</g><g fill="url(#gloss)" stroke="#00000026" stroke-width="2">${SHAPE[n]}</g></g>`;
const shape = (n, f) => `<svg viewBox="-3 -3 106 106" width="110" height="110" aria-hidden="true">${shapeArt(n, f)}</svg>`;

// Ichigo-san in, on, under, behind, in front of or beside something. Drawn on a 360 x 260 stage.
function place(obj, rel = '') {
  const near = rel === 'となり', b = near ? 24 : 100, w = near ? 170 : 230, tx = near ? 8 : 62, open = rel === 'なか' || rel === 'しっぽ', st = 'stroke="#6b3f18" stroke-width="1.500" stroke-linejoin="round"';
  const front = `<g ${st}><path d="M${b + 150} 142L${b + 172} 112V202L${b + 150} 232Z" fill="url(#cardS)"/><path d="M${b} 142H${b + 150}V232H${b}Z" fill="url(#card)"/><path d="M${b + 4} 228V146H${b + 146}" fill="none" stroke="#ffe6c2" stroke-width="3" opacity=".7"/><rect x="${b + 50}" y="168" width="50" height="30" rx="4" fill="#fff3dc"/></g>`;
  const top = `<path d="M${b} 142L${b + 22} 112H${b + 172}L${b + 150} 142Z" fill="url(#${open ? 'dark' : 'cardT'})" ${st}/>`;
  const table = `${shadow(tx + w / 2, 234, w / 2)}<g ${st} fill="url(#woodD)"><path d="M${tx + 14} 122h18v112h-18ZM${tx + w - 32} 122h18v112h-18Z"/><path d="M${tx + 10} 126h${w - 20}v10h-${w - 20}Z" fill="#7a4a22"/><rect x="${tx}" y="104" width="${w}" height="24" rx="8" fill="url(#wood)"/></g><path d="M${tx + 8} 110h${w - 16}" stroke="#ffe9c8" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
  const chair = `${shadow(173, 234, 66)}<g ${st}><path d="M118 140h15v94h-15ZM213 140h15v94h-15Z" fill="url(#woodD)"/><rect x="116" y="38" width="114" height="106" rx="16" fill="url(#blue)"/><path d="M128 52Q132 48 146 48H200" fill="none" stroke="#d9f1fb" stroke-width="5" stroke-linecap="round" opacity=".8"/><rect x="104" y="132" width="138" height="24" rx="9" fill="url(#wood)"/></g>`;
  const t = (x, y, z = .55) => ichigo(x, y, z), base = shadow(b + 84, 232, 92);
  if (obj === 'いす') return chair;
  if (obj === 'つくえ') return table + ({ 'うえ': t(104, 18), 'した': t(104, 146), 'となり': t(196, 146) }[rel] || '');
  if (rel === 'うしろ') return t(182, 88) + base + top + front;
  if (rel === 'なか') return base + top + t(114, 84, .5) + front;
  if (rel === 'しっぽ') return base + top + `<path class="float" d="M158 150Q140 92 164 90Q188 92 178 150Z" fill="url(#yel)" stroke="#a87400" stroke-width="1.500"/>` + front;
  return base + top + front + ({ 'うえ': t(110, 40), 'まえ': t(112, 166), 'となり': t(204, 146) }[rel] || '');
}
// Paint drops: the color characters. Saved as img/c-*.svg by make-pictures.js.
const DROP = { aka: '#e2432c', ao: '#2f8fd8', kiiro: '#ffcb1f', midori: '#4fb06a', orange: '#f58a1f', murasaki: '#9a5cc6', pink: '#f08bb0', chairo: '#9b6236', shiro: '#ffffff', kuro: '#3a3a40' };
const dropArt = f => { const d = 'M50 3C54 18 68 26 78 40C90 56 88 80 70 90Q50 99 30 90C12 80 10 56 22 40C32 26 46 18 50 3Z'; return `<path d="${d}" fill="${f}" stroke="#00000040" stroke-width="1.500"/><path d="${d}" fill="url(#gloss)"/><ellipse cx="38" cy="57" rx="7" ry="9" fill="#fff"/><ellipse cx="62" cy="57" rx="7" ry="9" fill="#fff"/><ellipse cx="39.500" cy="58" rx="4" ry="6" fill="#17151a"/><ellipse cx="60.500" cy="58" rx="4" ry="6" fill="#17151a"/><circle cx="41" cy="55.500" r="1.600" fill="#fff"/><circle cx="62" cy="55.500" r="1.600" fill="#fff"/><path d="M41 72Q50 75 59 72Q57 83 50 83T41 72Z" fill="#7a2a22"/><path d="M45 79Q50 76 55 79Q50 84 45 79Z" fill="#f08f82"/>`; };
// Moving set pieces, named by a page's "extra".
const onigiri = 'M770 250Q800 250 822 292L872 384Q890 424 850 424H690Q650 424 668 384L718 292Q740 250 770 250Z';
const plate = `${shadow(770, 476, 130)}<path d="M620 440H920L886 474Q770 482 654 474Z" fill="url(#blue)"/><ellipse cx="770" cy="440" rx="150" ry="13" fill="#a9dcf2"/><ellipse cx="770" cy="441" rx="122" ry="8" fill="#4d9cc4"/>`;
const EXTRA = {
  santa: `<path d="M700 540Q690 384 830 384T960 540Z" fill="url(#puff)"/><path d="M812 390h36v150h-36Z" fill="url(#rice)"/><rect x="694" y="520" width="272" height="30" rx="15" fill="url(#rice)"/><image class="bob" href="${src('1f385-1f3fb')}" x="703" y="196" width="254" height="254"/>`,
  melon: `<g transform="translate(650 402) scale(.26)">${shadow(108, 146, 100)}<g stroke-width="1.500">${shell}</g></g>`,
  ramp: `<g stroke-linejoin="round"><path d="M560 285v210h26V292ZM1000 426v70h26v-62Z" fill="url(#woodD)"/><path d="M520 250L1080 430V454L520 274Z" fill="url(#woodD)"/><path d="M520 250L540 240L1100 420L1080 430Z" fill="url(#wood)"/><circle class="marble" cx="560" cy="222" r="31" fill="url(#marb)"/></g>`,
  domino: ['#e2432c', '#ffcb1f', '#4fb06a', '#2f8fd8', '#f08bb0', '#e2432c', '#ffcb1f'].map((f, i) => `<g class="domino" style="animation-delay:${i * .16}s"><rect x="${540 + i * 78}" y="370" width="28" height="126" rx="7" fill="${f}"/><rect x="${540 + i * 78}" y="370" width="28" height="126" rx="7" fill="url(#gloss)"/></g>`).join(''),
  flag: `${shadow(770, 500, 50)}<g stroke-linejoin="round"><rect x="761" y="196" width="18" height="306" rx="9" fill="url(#steel)"/><path d="M766 206V494" stroke="#fff" stroke-width="4"/><circle cx="770" cy="194" r="14" fill="url(#yel)"/><path class="rise" d="M779 214Q830 200 860 232T936 258Q880 262 856 286T779 304Z" fill="url(#puff)"/></g>`,
  rice: `${plate}<path class="hop" d="${onigiri}" fill="url(#rice)"/>`,
  nori: `${plate}<path d="${onigiri}" fill="url(#rice)"/><rect class="float" x="726" y="346" width="88" height="80" rx="5" fill="url(#nori)"/>`,
  ladder: `<g stroke-linecap="round" fill="none"><path d="M700 310h80M700 360h80M700 410h80M700 460h80" stroke="#b56d10" stroke-width="15"/><path d="M700 307h80M700 357h80M700 407h80M700 457h80" stroke="#ffd06a" stroke-width="7"/><path d="M700 262V506M780 262V506" stroke="#b56d10" stroke-width="18"/><path d="M697 262V506M777 262V506" stroke="#ffd98a" stroke-width="7"/><rect x="640" y="222" width="370" height="46" rx="12" fill="#c96f1d"/><rect x="640" y="216" width="370" height="38" rx="12" fill="#ffad4d"/><path d="M654 226H996" stroke="#ffe2b8" stroke-width="5"/></g>`,
  tap: `<path d="M880 400V290Q880 240 830 240Q786 240 786 290V310H812V292Q812 268 830 268Q850 268 850 292V400Z" fill="url(#steel)" stroke="#8a9ca4" stroke-width="1.500"/><path class="float" d="M799 322v64" stroke="#4db4e6" stroke-width="16" stroke-linecap="round"/><path class="float" d="M796 324v58" stroke="#d2f1ff" stroke-width="5" stroke-linecap="round"/><path d="M640 402H940L908 476Q790 488 672 476Z" fill="url(#steel)"/><ellipse cx="790" cy="402" rx="150" ry="13" fill="#fff"/><ellipse cx="790" cy="403" rx="128" ry="8" fill="#9ccfe2"/>`
};
// Things standing on the ground cast a shadow; floating and flying things do not.
const pic = (c, x, y, s, m = '') => {
  const img = k => `<image class="${k}" href="${src(c)}" width="${s}" height="${s}"/>`, sh = shadow(s / 2, s * .95, s * .42);
  if (/float|fly|throw|swing|bob|drop/.test(m) || s > 300) return `<g transform="translate(${x} ${y})">${img(m)}</g>`;
  return `<g transform="translate(${x} ${y})">${m === 'hop' ? sh + img(m) : `<g class="${m}">${sh}${img('')}</g>`}</g>`; // a hop leaves its shadow behind; a slide takes it along
};
const cloud = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path fill="url(#cloudy)" d="M22 64Q-2 62 2 44Q6 28 28 30Q36 0 72 8Q100-14 124 16Q158 10 162 38Q172 62 146 64Z"/></g>`;
const hill = (d, f) => `<path d="${d}" fill="${f}"/><path d="${d}" fill="url(#land)"/>`;
const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="190" fill="url(#glow)"/>`;
const stars = [[90, 80], [210, 190], [330, 60], [450, 150], [600, 60], [700, 210], [1080, 230], [1150, 90], [60, 290], [880, 340], [520, 280]].map(([x, y], i) => `<circle class="twinkle" style="animation-delay:-${i * .4}s" cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff3b8"/>`).join('');
const snow = [...Array(26)].map((_, i) => `<circle class="snow" style="animation-delay:-${(i * 1.7) % 9}s" cx="${(i * 173) % 1200}" cy="-10" r="${5 + i % 5}" fill="#fff"/>`).join('');
const flat = f => `<rect width="1200" height="600" fill="${f}"/>`, tint = '<rect width="1200" height="600" fill="url(#land)"/>';
const mounts = `<path d="M560 460L820 120Q850 90 880 120L1160 460Z" fill="#88adc2"/><path d="M880 120L1160 460H900Q920 300 850 104Q866 104 880 120Z" fill="#456a82"/><path d="M820 120Q700 300 660 460H900Q920 300 850 104Q836 104 820 120Z" fill="url(#land)"/><path d="M744 219L820 120Q850 90 880 120L958 215L910 200L880 236L842 204L800 240Z" fill="#fff"/><path d="M862 106Q872 108 880 120L958 215L910 200L884 230Q884 160 862 106Z" fill="#c3d8e6"/>`;

const BG = {
  beach: () => flat('url(#day)') + sun(1010, 130) + cloud(120, 60, 1) + cloud(930, 20, 1.1, .95) + hill('M0 230Q120 160 260 214Q380 170 500 236V260H0Z', '#5f8f7c') + hill('M760 240Q900 150 1040 210Q1130 180 1200 214V260H760Z', '#4d7f74')
    + '<rect y="236" width="1200" height="260" fill="url(#sea)"/><g class="waves" stroke="#e8fbff" stroke-width="8" stroke-linecap="round" fill="none"><path d="M60 290q60-14 130 0M420 316q90-16 180 0M820 286q70-14 150 0M1010 350q60-14 130 0M180 362q70-14 160 0M660 372q60-12 120 0"/></g>'
    + '<path class="waves" d="M-40 430Q140 398 330 428T720 424T1240 420V600H-40Z" fill="#fff"/>' + hill('M0 446Q160 416 340 444T740 440T1200 436V600H0Z', '#f6dca8') + hill('M0 540Q300 500 640 540T1200 530V600H0Z', '#edca90'),
  station: () => flat('url(#day)') + '<rect y="0" width="1200" height="86" fill="#3d6f8e"/><rect y="86" width="1200" height="14" fill="#2b526b"/><path d="M130 100V480M1070 100V480" stroke="#6b8c9f" stroke-width="32"/><path d="M122 100V480M1062 100V480" stroke="#c9dbe5" stroke-width="9"/><path d="M0 470H1200V600H0Z" fill="#cfc7b8"/><path d="M0 470H1200V600H0Z" fill="url(#land)"/><rect y="470" width="1200" height="26" fill="#ffcb1f"/><path d="M0 483H1200" stroke="#d99e00" stroke-width="8" stroke-dasharray="8 16"/>',
  rail: () => flat('url(#day)') + cloud(180, 60, 1) + cloud(860, 90, 1) + hill('M0 420Q200 280 460 400T900 380T1200 350V520H0Z', '#8dc36d') + hill('M0 480Q300 420 700 474T1200 450V600H0Z', '#5fa352') + '<path d="M0 506H1200" stroke="#6b5a4c" stroke-width="12"/><path d="M0 522H1200" stroke="#6b5a4c" stroke-width="18" stroke-dasharray="26 34"/>',
  window: () => flat('#f0d9a8') + '<rect x="470" y="50" width="680" height="400" rx="44" fill="url(#day)" stroke="#8a9aa5" stroke-width="18"/><g transform="translate(130 76) scale(.8)">' + mounts + '</g><path d="M480 430Q700 380 1140 420V410Q1140 440 1106 441H514Q480 441 480 410Z" fill="#6fb05e"/><path d="M0 500H1200V600H0Z" fill="#3f8a7b"/>',
  park: () => flat('url(#day)') + sun(600, 110) + cloud(90, 50, 1.1) + cloud(700, 70, .9) + hill('M0 400Q240 270 520 380T1200 330V600H0Z', '#94cb74') + pic('1f333', 30, 190, 240) + pic('1f333', 980, 170, 230) + hill('M0 460Q300 410 640 450T1200 430V600H0Z', '#64ad55') + hill('M0 560Q500 500 1200 560V600H0Z', '#4d9545'),
  shop: () => flat('#ffe2b0') + tint + '<path d="M0 0H1200V70H0Z" fill="#d2452f"/>' + [...Array(10)].map((_, i) => `<path d="M${i * 120} 60h120v30a60 46 0 0 1-120 0Z" fill="${i % 2 ? '#fff6e6' : '#d2452f'}"/>`).join('') + '<rect x="600" y="222" width="540" height="18" rx="6" fill="url(#wood)"/><path d="M0 500H1200V600H0Z" fill="url(#wood)"/><path d="M590 450H1150V540H590Z" fill="url(#woodD)"/><path d="M590 462H1150V474H590Z" fill="#5d3512" opacity=".45"/><rect x="570" y="434" width="600" height="30" rx="8" fill="url(#cardT)"/>',
  mountain: () => flat('url(#day)') + sun(420, 130) + cloud(120, 70, 1.1) + mounts + hill('M0 430Q300 330 620 430T1200 400V600H0Z', '#7fbd67') + hill('M0 510Q400 440 1200 510V600H0Z', '#559a4c'),
  peak: f => flat('url(#day)') + `<g transform="translate(-40 20)">${mounts}${f ? `<g fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"><path d="M806 292v14M896 292v14"/><ellipse class="mouthy" cx="851" cy="344" rx="24" ry="20" fill="#7d2620"/></g>` : ''}</g>` + cloud(60, 330, 1.5) + cloud(830, 380, 1.8) + cloud(420, 400, 1.6) + hill('M80 600Q180 470 420 492H760Q960 480 1080 600Z', '#7fbd67'),
  room: () => flat('#ffefbd') + tint + '<g fill="#ffe19a"><circle cx="160" cy="230" r="46"/><path d="M1010 190l54 92h-108Z"/><rect x="560" y="150" width="80" height="80"/></g><rect y="455" width="1200" height="145" fill="url(#wood)"/><path d="M0 455H1200" stroke="#fffdf8" stroke-width="16"/><path d="M126 512H1074L1166 610H34Z" opacity=".22"/><path d="M130 505H1070L1160 600H40Z" fill="#5cc6cf"/><path d="M130 505H1070L1160 600H40Z" fill="url(#land)"/>',
  kitchen: () => flat('#cdebdd') + tint + '<path d="M0 200H1200M0 290H1200M0 380H1200M150 110V470M350 110V470M550 110V470M750 110V470M950 110V470M1120 110V470" stroke="#fff" stroke-width="7"/><path d="M0 520H560V600H0Z" fill="url(#wood)"/><path d="M560 474H1200V600H560Z" fill="url(#woodD)"/><path d="M560 490H1200V504H560Z" fill="#4d2a0c" opacity=".4"/><rect x="540" y="460" width="680" height="32" rx="8" fill="url(#steel)"/><path d="M700 530h60M980 530h60" stroke="#7a4a22" stroke-width="10" stroke-linecap="round"/>',
  jump: () => flat('url(#day)') + sun(600, 110) + cloud(90, 150, 1) + cloud(820, 130, 1.1) + hill('M0 500Q120 330 270 500Z', '#a6dba0') + hill('M820 500Q990 300 1160 500Z', '#a6dba0') + '<path d="M0 500H1200V600H0Z" fill="url(#woodD)"/><path d="M0 526H1200V536H0Z" opacity=".25"/><path d="M0 496H1200V528H0Z" fill="#4fa843"/><path d="M0 501H1200" stroke="#a6e58f" stroke-width="8"/><path d="M0 562H1200M100 526V562M300 526V562M500 526V562M700 526V562M900 526V562M1100 526V562M200 562V600M400 562V600M600 562V600M800 562V600M1000 562V600" stroke="#6d3a15" stroke-width="5" opacity=".7"/>',
  night: () => flat('url(#dusk)') + stars + hill('M0 460Q280 380 620 456T1200 430V600H0Z', '#25455f') + hill('M0 520Q500 470 1200 520V600H0Z', '#1b3449'),
  moon: () => flat('url(#dusk)') + stars + '<circle cx="960" cy="140" r="70" fill="#4aa3d6"/><path d="M915 110q40-30 70 0t30 40q-40 20-60 0t-40-40" fill="#7fc06b"/><circle cx="960" cy="140" r="70" fill="url(#gloss)"/>' + hill('M0 470Q600 370 1200 470V600H0Z', '#f4e3a1') + '<g fill="#cdb25f"><ellipse cx="180" cy="520" rx="70" ry="18"/><ellipse cx="620" cy="560" rx="90" ry="18"/><ellipse cx="1050" cy="520" rx="60" ry="14"/></g>',
  savanna: () => flat('url(#day)') + sun(980, 130) + cloud(120, 70, 1) + hill('M0 420Q260 330 560 410T1200 370V600H0Z', '#e6b964') + hill('M0 490Q400 440 1200 490V600H0Z', '#d9a04a'),
  ice: () => flat('#a9cfe4') + hill('M40 440L160 270L260 330L380 440Z', '#cfe8f4') + hill('M820 440L960 240L1060 320L1180 440Z', '#cfe8f4') + hill('M0 440Q600 400 1200 440V600H0Z', '#fff') + snow,
  snow: () => flat('#a9cfe4') + hill('M0 400Q260 300 560 390T1200 350V600H0Z', '#dceef6') + pic('1f332', 40, 230, 210) + '<path d="M145 232l-44 76q22-10 30 4q14-12 28 0q12-14 32-4Z" fill="#fff"/>' + hill('M0 480Q400 420 1200 480V600H0Z', '#fff') + snow
};

function scene(p, bg) {
  const [pose, x = 400, move = '', extra] = p.who || [];
  const bread = `<g transform="translate(260 230)">${shadow(120, 234, 105)}<circle cx="120" cy="120" r="112" fill="#d8843a"/><circle cx="120" cy="120" r="112" fill="url(#gloss)"/><path d="M70 110q50-36 104 0M64 150q56-34 116 0" stroke="#8a4a19" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/><path d="M70 104q50-36 104 0M64 144q56-34 116 0" stroke="#ffd7a3" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  const mochi = `<g transform="translate(570 420)">${shadow(90, 110, 80)}<path d="M8 40H172Q160 112 90 112T8 40Z" fill="url(#woodD)"/><ellipse cx="90" cy="40" rx="83" ry="25" fill="url(#wood)"/><ellipse class="mouthy" cx="90" cy="38" rx="70" ry="20" fill="url(#rice)"/></g>`;
  const balls = `${shadow(820, 542, 95)}${shadow(620, 550, 58)}<circle cx="820" cy="440" r="105" fill="url(#rice)"/><circle class="side" cx="620" cy="490" r="62" fill="url(#rice)"/>`;
  const sign = `<g transform="translate(700 225)"><rect x="4" y="10" width="380" height="150" rx="18" opacity=".25"/><rect width="380" height="150" rx="18" fill="#ffd21f"/><rect width="380" height="150" rx="18" fill="url(#land)"/><rect x="8" y="8" width="364" height="134" rx="12" fill="none" stroke="${INK}" stroke-width="5"/><text x="40" y="108" font-size="92" font-weight="800" fill="${INK}" font-family="Klee One,sans-serif">${p.sign}</text><path d="M260 75h70m-28-30l30 30l-30 30" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const clerk = '<path d="M786 440Q786 346 875 346T964 440Z" fill="url(#rice)"/><path d="M828 440V358Q875 392 922 358V440Z" fill="url(#puff)"/>';
  const box = p.place ? `<g transform="translate(${p.place[0]} ${p.place[1]}) scale(${p.place[2]})">${place(...p.place.slice(3))}</g>` : '';
  const b = p.bg || bg;
  // True sizes beside T-san: One is knee-high and Ichigo-san is a small turtle. Pages marked "close" are close-ups without him.
  const friend = (draw, a, z, h) => p.close ? draw(...a) : draw(a[0], (a[2] || 556) - h * (a[3] || z), a[3] || z, a[1]);
  const zoom = (cx, z) => `translate(600 600) scale(${z}) translate(${-cx} -600)`;
  return `<svg class="scene" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g transform="${p.cam ? zoom(...p.cam) : ''}">
    <g transform="${p.close ? zoom(600, 1.7) : ''}">${BG[b](p.face)}</g>${p.sign ? sign : ''}${p.balls ? balls : ''}${p.bread ? bread : ''}${p.mochi ? mochi : ''}${p.clerk ? clerk : ''}${p.extra ? EXTRA[p.extra] : ''}${p.over ? '' : box}${(p.cubes || []).map(c => cubes(...c)).join('')}${p.op ? p.op.map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="110" font-weight="800" fill="${INK}" font-family="M PLUS Rounded 1c,sans-serif">${t}</text>`).join('') : ''}${(p.props || []).map(a => pic(...a)).join('')}${p.dog ? dog(...p.dog) : ''}
    ${pose ? `<g transform="translate(${p.flip ? x + 93 : x - 106} 226) scale(${p.flip ? -.83 : .83} .83)">${hero(pose, move, extra)}</g>` : ''}${p.over ? box : ''}${p.zzz ? `<g transform="translate(${p.zzz})" fill="#2b6f97" font-weight="800" font-family="M PLUS Rounded 1c,sans-serif"><g class="float"><text font-size="60">z</text><text x="44" y="-40" font-size="84">z</text><text x="104" y="-96" font-size="110">Z</text></g></g>` : ''}${p.one ? friend(one, p.one, .3, 178) : ''}${p.ichigo ? friend(ichigo, p.ichigo, .26, 164) : ''}${(p.top || []).map(t => pic(...t)).join('')}</g></svg>`;
}
