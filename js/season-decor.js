// season-decor.js — small drawn scene along the bottom of the hero, chosen by the current festival (see seasons.js).
// Christmas: tree + Santa's reindeer sleigh. Pongal: sugarcane, kolam, pongal pot. Tamil New Year: kolam. Deepavali: kolam + diyas.
// The mango-leaf thoranam that replaces the string lights at Pongal / Tamil New Year is in css/festive.css.
(function () {
  var S = window.VANNAI_SEASON, hero = document.getElementById('top');
  if (!S || !S.festival || !hero) return;
  var svg = function (cls, w, h, body) { return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" fill="none">' + body + '</svg>'; };
  var spin = function (n, shape, cx, cy) { var o = ''; for (var i = 0; i < n; i++) o += '<g transform="rotate(' + (360 / n * i) + ' ' + cx + ' ' + cy + ')">' + shape + '</g>'; return o; };

  // ---- Christmas ----
  var tree = svg('sc-tree', 100, 120,
    '<path d="M44 96h12v16H44z" fill="#7a4a21"/>' +
    '<path d="M50 14 28 44h10L20 70h12L10 99h80L68 70h12L62 44h10z" fill="#2f9e5b" stroke="#1d6b3c" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M35 47c10 6 22 5 31-1M27 73c14 8 32 7 47-1" stroke="#F2D77E" stroke-width="2"/>' +
    '<path d="m50 2 3.6 7.6 8.4 1-6.200 5.700 1.700 8.200L50 20.500l-7.500 4 1.700-8.200L38 10.600l8.400-1z" fill="#ffd54a"/>' +
    '<g class="sc-twinkle"><circle cx="48" cy="38" r="3.200" fill="#ff5a5f"/><circle cx="58" cy="62" r="3.500" fill="#ffd54a"/><circle cx="38" cy="65" r="3.200" fill="#7fd6ff"/><circle cx="28" cy="91" r="3.500" fill="#ff5a5f"/><circle cx="52" cy="88" r="3.500" fill="#fff"/><circle cx="73" cy="91" r="3.500" fill="#7fd6ff"/></g>' +
    '<path d="M64 98h18v15H64z" fill="#d62839"/><path d="M71 98h4v15h-4z" fill="#ffd54a"/><path d="M20 101h15v12H20z" fill="#3a7bd5"/><path d="M26 101h3v12h-3z" fill="#fff"/>');
  var deer = function (x, nose) {
    return '<g transform="translate(' + x + ' 22)" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M20 50 9 62l-7-3M27 53l-8 14 4 5M45 53l12 9 8-4M39 54l9 14 7 1" stroke="#8a5528" stroke-width="4"/>' +
      '<ellipse cx="33" cy="46" rx="20" ry="10.500" fill="#b8743a"/><path d="M42 42 53 21l11 5-9 25z" fill="#b8743a"/>' +
      '<ellipse cx="64" cy="24" rx="10" ry="6" transform="rotate(16 64 24)" fill="#c98549"/><path d="m54 19-8-3 5 8z" fill="#b8743a"/>' +
      '<path d="M57 17C55 9 48 8 46 0M54 9l1-8M61 17c1-8 8-9 9-16M64 9l-2-7" stroke="#f0d9b0" stroke-width="2.400"/>' +
      '<circle cx="64" cy="22" r="1.500" fill="#2b1708"/><circle cx="73.500" cy="27" r="3" fill="' + nose + '"/>' +
      '<path d="M14 42 7 37" stroke="#fff" stroke-width="4"/><path d="M34 36v21M47 32l11 8" stroke="#d62839" stroke-width="3"/></g>';
  };
  var santa = svg('sc-santa', 330, 112,
    '<path d="M100 54C140 62 150 60 182 62M100 54c60-2 110 10 162 6" stroke="#F2D77E" stroke-width="1.500"/>' + deer(148, '#3b2010') + deer(236, '#ff3b30') +
    '<path d="M22 101h88c13 0 17-9 11-15M40 86v15M96 86v15" stroke="#F2D77E" stroke-width="3.500" stroke-linecap="round"/>' +
    '<path d="M28 58c-4-16 0-32 16-33 4-6 12-5 13 1 13 5 14 20 10 34z" fill="#a8703a" stroke="#7a4a21" stroke-width="1.500"/><path d="M43 27c4 3 9 3 14 0" stroke="#F2D77E" stroke-width="2.500"/>' +
    '<path d="M64 66c-1-18 5-28 16-28s17 10 17 28z" fill="#d62839"/><path d="M78 39h5v27h-5z" fill="#fff"/><path d="M85 47c6 6 11 7 17 7" stroke="#d62839" stroke-width="7" stroke-linecap="round"/><circle cx="103" cy="54" r="4" fill="#fff"/>' +
    '<circle cx="81" cy="27" r="9.500" fill="#f6c9a0"/><path d="M71 28c0 14 5 18 11 18s10-6 9-17c-3 3-6 3-9 2-4 2-8 1-11-3z" fill="#fff"/><circle cx="85" cy="25" r="1.300" fill="#2b1708"/><circle cx="90" cy="28" r="2" fill="#ef8a80"/>' +
    '<path d="M71 21C72 8 82 5 90 20z" fill="#d62839"/><path d="M76 11C70 7 64 10 62 17" stroke="#d62839" stroke-width="5" stroke-linecap="round"/><circle cx="61" cy="19" r="3.800" fill="#fff"/><path d="M70 21h21" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M16 52c-1 24 8 36 28 36h58c18 0 23-14 18-29-6 5-13 6-22 6H58C44 65 40 46 28 42c-7-2-12 3-12 10z" fill="#b3172b" stroke="#F2D77E" stroke-width="2.500"/><path d="M38 76c18 4 45 4 66 0" stroke="#F2D77E" stroke-width="2" stroke-linecap="round"/>');

  // ---- Kolam (drawn flat, then tilted so it lies on the ground) ----
  var kolam = svg('sc-kolam', 200, 80, '<g transform="translate(0 2) scale(1 .38)">' +
    spin(8, '<path d="M100 100C78 70 82 36 100 8c18 28 22 62 0 92z" fill="#e8457c" fill-opacity=".85" stroke="#fff" stroke-width="3"/><circle cx="100" cy="48" r="7" fill="#ffd54a"/>', 100, 100) +
    spin(8, '<path d="M100 100C88 80 90 62 100 48c10 14 12 32 0 52z" fill="#ff9f1c" stroke="#fff" stroke-width="2.500" transform="rotate(22.500 100 100)"/><circle cx="100" cy="16" r="5" fill="#fff" transform="rotate(22.500 100 100)"/>', 100, 100) +
    '<circle cx="100" cy="100" r="14" fill="#ffd54a" stroke="#fff" stroke-width="3"/></g>');

  // ---- Pongal ----
  var stalk = function (rot) {
    var n = ''; for (var y = 48; y < 140; y += 17) n += '<path d="M44 ' + y + 'h12" stroke="#e9d7a0" stroke-width="2.500"/>';
    return '<g transform="rotate(' + rot + ' 50 146)"><path d="M50 44C30 34 16 38 6 54M50 42C40 18 26 12 12 16M50 42C52 20 48 10 44 2M50 42c8-22 22-28 36-24M50 44c20-10 34-4 43 12" stroke="#63b33b" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M45 40h10v106H45z" fill="#7b2d52"/><path d="M47 40h2.500v106H47z" fill="#b0587f"/>' + n + '</g>';
  };
  var cane = svg('sc-cane', 100, 150, stalk(-11) + stalk(11) + '<path d="M36 104h28" stroke="#ffd54a" stroke-width="5" stroke-linecap="round"/>');
  var pot = svg('sc-pot', 120, 130,
    '<path d="M18 116h20v12H18zM50 118h20v10H50zM82 116h20v12H82z" fill="#9c4a2c"/><g class="sc-fire"><path d="M44 120c-6-8 0-12 1-19 6 5 9 12 5 19zM70 120c-5-8 1-13 3-20 6 6 8 13 4 20z" fill="#ff7a1a"/><path d="M57 121c-6-8 1-12 3-19 6 6 8 12 4 19z" fill="#ffd54a"/></g>' +
    '<path d="M34 46C6 58 6 104 40 110h40c34-6 34-52 6-64z" fill="#c4622d" stroke="#8a3c17" stroke-width="2"/><path d="M30 34h60l-5 14H35z" fill="#d97a3f" stroke="#8a3c17" stroke-width="2"/>' +
    '<path d="M26 36c-4-10 6-14 11-11 2-9 14-11 19-5 6-7 17-4 18 4 9-3 18 3 16 11-1 5-5 5-6 11-1 7-8 7-8 0 0-5-4-6-8-6-10 1-18 0-26 1-4 0-4 6-5 13-1 6-8 6-8-1 0-8-2-12-3-17z" fill="#fffaf0"/>' +
    '<path d="M22 66c22 8 54 8 76 0" stroke="#fff" stroke-width="2.500"/><path d="M46 84h28M46 90h28M46 78h28" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><circle cx="60" cy="84" r="5" fill="#d62839"/>' +
    '<path d="M24 44c-10 2-16 10-18 20M96 44c10 2 16 10 18 20" stroke="#63b33b" stroke-width="5" stroke-linecap="round"/>');

  // ---- Deepavali ----
  var diya = svg('sc-diya', 64, 50, '<path class="sc-fire" d="M32 2c7 9 8 14 4 20-2 3-6 3-8 0-4-6-3-11 4-20z" fill="#ffb347"/><path d="M4 26h56c0 13-12 21-28 21S4 39 4 26z" fill="#c4622d" stroke="#F2D77E" stroke-width="2"/>');

  var scenes = {
    christmas: tree + '<div class="sc-fly">' + santa + '</div>' + tree,
    pongal: cane + kolam + '<div class="sc-center">' + kolam + pot + '</div>' + kolam + cane,
    puthandu: kolam + kolam + kolam,
    deepavali: diya + kolam + diya + kolam + diya
  };
  if (!scenes[S.id]) return;
  var el = document.createElement('div');
  el.className = 'season-scene scene-' + S.id;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = scenes[S.id];
  hero.appendChild(el);
})();
