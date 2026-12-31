/* RDR Client Hub game: the 🎮 button on the hub. Loaded only when that button is pressed, after game/art.js (the
 * staff game's characters, rooms, decorations and houses; see dev/build-client-game.js).
 *
 * Make a character first. Then: the therapist's office (as they decorated it in the staff game, with their character
 * at the desk) → its bottom door → the client's own yard (the painted plot, the neighborhood house top right, the
 * mailbox in front of it) → the house's door → the client's own room. From the yard: the path on the left to the
 * week's story (a cutscene, game/scenes), and the path at the bottom to town (the staff game's painted plaza, Market
 * Street with the clothing and pet shops, the lower town with the arcade and the pond). Other clients walk about the
 * town as characters only: no names, nothing to read, nothing to tap. Rewards (gold from the hub, first visits, a
 * new kind of fish, Stress Street and the story once a week) wait in the mailbox until claimed there.
 * Saved per code by the check-in script (ciGame, ciGameSave). Plain ES5 for older phones. */
(function () {
  'use strict';
  var G = null, O = null, S = null;
  var DEFAULT_OFFICE = { wall: 'wall-plaster', floor: 'floor-wood', wallColor: '#e9dccb', floorColor: '#9b6b4a', window: 'window-basic', desk: 'desk-basic' };
  // The client's yard (256×192): the house's lot (8×7 tiles) top right, its door and mailbox; the paths: up to the
  // therapist's office, left to the week's story, down to town.
  var LOT = { x: 124, y: 6 }, DOOR = { x: 180, y: 102 }, PATH = { x: 86, y: 6 }, MAILBOX = { x: 170, y: 104 };
  var STORY = { x: 4, y: 96 }, TOWN_PATH = { x: 128, y: 190 }, QUEST = { x: 250, y: 121 };   // QUEST: the path out the right side, to Theraquest

  // ── Places ──
  // w × h: the picture in map units. walk: where people can stand ([x1, y1, x2, y2]); solids: in the way. avs: how big
  // people are; depth: [far y, size there, near y, size there]; zoom: the camera sits that much closer and follows the
  // character. marks: what can be tapped: walk to `at`, then go `to` a place (or do `act`). Town data from the staff
  // game (AppCommunity: hubCfg, marketCfg, lowerCfg, shopCfg, arcadeCfg).
  var ROOMWALK = [[10, 94, 182, 142]];      // the floor (as the staff game's offices)
  var CELL = 8;                              // the collision grid, as the staff game's
  var PLACES = {
    office: { w: 192, h: 144, walk: ROOMWALK, light: 'lamp' },
    room: { w: 192, h: 144, walk: ROOMWALK, light: 'lamp' },
    yard: { w: 256, h: 192, walk: [[8, 18, 248, 186]], light: 'none' },
    plaza: { art: 'plaza', w: 588, h: 252, avs: 0.85, zoom: 1.4, depth: [114, 0.72, 250, 1.4], speed: 95, folk: 7, title: 'Town plaza',
      walk: [[0, 114, 588, 196], [520, 100, 588, 140], [258, 160, 342, 252]],
      solids: [[0, 100, 40, 172], [40, 100, 70, 156], [70, 100, 100, 146], [100, 100, 130, 136], [130, 100, 152, 126], [150, 134, 210, 156], [238, 158, 258, 252], [342, 158, 362, 252], [338, 100, 528, 140], [422, 138, 480, 150]],
      marks: [{ x: 552, y: 104, ch: '🛍️', label: 'Market Street: clothes and pets', at: [572, 122], to: 'market' },
        { x: 300, y: 222, ch: '⬇', label: 'Down the stairs: the arcade and the pond', at: [300, 250], to: 'lower' },
        { x: 22, y: 168, ch: '🏡', label: 'Back home to your yard', at: [2, 186], to: 'yard' },
        { x: 180, y: 128, ch: '🎣', label: 'Fish in the fountain', at: [180, 162], act: 'fish', water: 'fountain' }],
      arrive: function (from) { return from === 'market' ? { x: 584, y: 122, tx: 548, ty: 126 } : from === 'lower' ? { x: 300, y: 246, tx: 300, ty: 188 } : { x: 2, y: 186, tx: 40, ty: 184 }; } },
    market: { art: 'market', w: 588, h: 252, avs: 1, zoom: 1.3, depth: [142, 0.8, 248, 1.12], speed: 95, folk: 5, title: 'Market Street',
      walk: [[0, 182, 352, 248], [80, 170, 250, 183], [160, 158, 336, 171], [240, 142, 336, 159], [336, 150, 372, 200], [350, 198, 388, 248]],
      solids: [[92, 186, 172, 212], [90, 160, 118, 172]],
      marks: [{ x: 132, y: 112, ch: '👕', label: 'The clothing shop', at: [128, 172], to: 'clothing' },
        { x: 200, y: 112, ch: '🐾', label: 'The pet shop: pets, hats and glasses', at: [192, 160], to: 'pets' },
        { x: 45, y: 112, ch: '🛋️', label: 'The furniture shop', at: [36, 184], act: 'furniture' },
        { x: 24, y: 200, ch: '⬅', label: 'Back to the plaza', at: [2, 214], to: 'plaza' }],
      arrive: function (from) { return from === 'clothing' ? { x: 128, y: 172, tx: 128, ty: 181 } : from === 'pets' ? { x: 192, y: 160, tx: 192, ty: 168 } : { x: 2, y: 214, tx: 34, ty: 214 }; } },
    lower: { art: 'lower', w: 588, h: 252, avs: 1.15, zoom: 1.3, depth: [138, 0.82, 248, 1.12], speed: 95, folk: 4, title: 'The lower town',
      walk: [[92, 150, 250, 248], [250, 138, 336, 186], [300, 170, 452, 194], [440, 178, 578, 214]],
      solids: [[142, 140, 234, 172], [212, 142, 252, 168], [318, 150, 402, 174]],
      marks: [{ x: 118, y: 140, ch: '🕹️', label: 'The arcade', at: [118, 160], to: 'arcade' },
        { x: 292, y: 126, ch: '⬆', label: 'Up the stairs to the plaza', at: [292, 140], to: 'plaza' },
        { x: 524, y: 186, ch: '🎣', label: 'Fish off the dock', at: [524, 208], act: 'fish', water: 'pond' }],
      arrive: function (from) { return from === 'arcade' ? { x: 118, y: 160, tx: 118, ty: 190 } : { x: 292, y: 140, tx: 292, ty: 180 }; } },
    clothing: { art: 'shop', w: 480, h: 320, avs: 2, speed: 120, folk: 1, title: 'The clothing shop', keeper: 'clothing',
      walk: [[100, 247, 352, 318], [180, 312, 300, 334]],
      marks: [{ x: 256, y: 104, ch: '👕', label: 'Shop for clothes', at: [256, 256], act: 'shop' }, { x: 240, y: 306, ch: '⬇', label: 'Back out to Market Street', at: [240, 334], to: 'market' }],
      arrive: function () { return { x: 240, y: 334, tx: 240, ty: 292 }; } },
    pets: { art: 'shop', w: 480, h: 320, avs: 2, speed: 120, folk: 1, title: 'The pet shop', keeper: 'pets',
      walk: [[100, 247, 352, 318], [180, 312, 300, 334]],
      marks: [{ x: 256, y: 104, ch: '🐾', label: 'Shop for pets, hats and glasses', at: [256, 256], act: 'shop' }, { x: 240, y: 306, ch: '⬇', label: 'Back out to Market Street', at: [240, 334], to: 'market' }],
      arrive: function () { return { x: 240, y: 334, tx: 240, ty: 292 }; } },
    arcade: { art: 'arcade', w: 480, h: 320, avs: 2, speed: 120, folk: 2, title: 'The arcade',
      walk: [[150, 206, 322, 232], [118, 232, 356, 262], [78, 262, 402, 290], [28, 290, 452, 318], [180, 312, 300, 334]],
      marks: [{ x: 60, y: 150, ch: '🕹️', label: 'Play Stress Street', at: [92, 298], act: 'brawl' },
        { x: 240, y: 306, ch: '⬇', label: 'Back out to the lower town', at: [240, 334], to: 'lower' }],
      arrive: function () { return { x: 240, y: 334, tx: 240, ty: 296 }; } }
  };
  var KEEPERS = {
    clothing: { name: 'Fern', avatar: { animal: 'fox', skin: '#e07a2e', top: 'blazer', topColor: '#2f6b4f', bottom: 'skirt', bottomColor: '#2b2b2b', acc: 'scarf', accColor: '#f2c94c' },
      say: 'Oh, that colour suits you. Have a look around!', slots: [['top', 'Tops'], ['outer', 'Jackets'], ['bottom', 'Bottoms'], ['shoes', 'Shoes']] },
    pets: { name: 'Hazel', avatar: { animal: 'rabbit', skin: '#d8cfc4', top: 'overalls', topColor: '#f4f1ea', bottom: 'pants', bottomColor: '#4a6fa5' },
      say: 'A little friend to follow you around, or something for your head. Try anything on.', slots: [['pet', 'Pets'], ['hat', 'Hats'], ['glasses', 'Glasses']] }
  };
  // Fish: what bites where (weights), and their colours for the staff game's fish picture.
  var FISH = {
    bluegill: ['Bluegill', '#4a7fc1'], perch: ['Perch', '#d9b54a'], crappie: ['Crappie', '#9aa8b8'], bass: ['Bass', '#5a8a3a'], carp: ['Carp', '#b8863a'],
    trout: ['Trout', '#d98aa0'], catfish: ['Catfish', '#6a6a72'], goldfish: ['Goldfish', '#f28a24'], koi: ['Koi', '#e8622a'], boot: ['Old boot', '']
  };
  var BITES = { pond: { bluegill: 30, perch: 24, crappie: 15, bass: 12, carp: 8, catfish: 6, trout: 4, boot: 3 }, fountain: { goldfish: 60, koi: 30, boot: 10 } };
  var PLACE_NAMES = { office: 'your therapist\'s office', room: 'your room', plaza: 'the town plaza', market: 'Market Street', lower: 'the lower town',
    clothing: 'the clothing shop', pets: 'the pet shop', arcade: 'the arcade', story: 'the story path' };

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || O.root).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || O.root).querySelectorAll(s)); }
  function copy(o) { return JSON.parse(JSON.stringify(o || {})); }
  function toast(m) { if (O.toast) O.toast(m); }
  function cat() { return G.catalog; }
  function item(id) { return cat().items.filter(function (i) { return i.id === id; })[0] || null; }
  function owns(id) { var it = item(id); return !it || !it.price || S.game.owned.indexOf(id) !== -1; }
  function shows(it) { return !it.season || G.inSeason(it.id) || S.game.owned.indexOf(it.id) !== -1; }
  function price(id) { var it = item(id); return it && it.price && !owns(id) ? ' · 🪙' + it.price : ''; }
  function url(cv) { return cv ? (cv.toDataURL ? cv.toDataURL() : cv) : ''; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function getJson(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('Couldn\'t load ' + u.split('/').pop()); return r.json(); }); }

  var CSS = '.g-wrap{position:fixed;inset:0;z-index:50;background:#1d2a33;color:#fff;display:flex;flex-direction:column;font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;overflow:auto}' +
    '.g-top{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#14202a;position:sticky;top:0;z-index:5}' +
    '.g-top .t{flex:1;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g-gold{background:#ffd54a;color:#4a3500;font-weight:800;border-radius:14px;padding:3px 10px;white-space:nowrap}.g-mailn{background:#e2574c;color:#fff;font-weight:800;border-radius:14px;padding:3px 8px;white-space:nowrap}' +
    '.g-b{font:inherit;font-weight:600;border:0;border-radius:10px;padding:9px 12px;background:#2f4757;color:#fff;cursor:pointer}.g-b.p{background:#3a8f5c}.g-b.y{background:#ffd54a;color:#4a3500}.g-b:disabled{opacity:.5}' +
    '.g-main{width:100%;max-width:640px;margin:0 auto;padding:10px 10px 40px}' +
    '.g-stage{position:relative;width:100%;overflow:hidden;border-radius:10px;background:#0d151b;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '.g-in{position:absolute;left:0;top:0;will-change:transform}.g-in img{position:absolute;image-rendering:pixelated;pointer-events:none}.g-in .bg{left:0;top:0;width:100%;height:100%}.g-intro{text-align:center;max-width:460px;margin:8px auto;padding:18px}.g-intro h2{margin:2px 0 8px;font-size:22px}.g-intro p{margin:6px 0;line-height:1.4}.g-intro-ic{font-size:40px}.g-intro-k{font-size:12px;text-transform:uppercase;letter-spacing:.08em;opacity:.7}.g-intro-gold{font-weight:700}.g-intro .g-row{justify-content:center;margin-top:12px}.g-stage.town .g-in img.bg,.g-stage.town .g-in img.fr{image-rendering:auto}' +
    '.g-arrow{position:absolute;transform:translate(-50%,-50%);font-size:22px;line-height:1;background:rgba(58,143,92,.92);border:2px solid #fff;color:#fff;border-radius:50%;width:42px;height:42px;padding:0;cursor:pointer;animation:gbob 1.2s ease-in-out infinite;z-index:9999}' +
    '.g-arrow i{position:absolute;right:-6px;top:-6px;background:#e2574c;color:#fff;font:800 12px/18px sans-serif;font-style:normal;border-radius:9px;min-width:18px;padding:0 4px}' +
    '@keyframes gbob{50%{margin-top:5px}}.g-hint{color:#b9c7d1;font-size:14px;margin:8px 2px}.g-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}' +
    '.g-card{background:#26363f;border-radius:12px;padding:12px;margin:10px 0}.g-load{text-align:center;padding:60px 20px}.g-bar{height:10px;background:#2f4757;border-radius:6px;overflow:hidden;margin:16px auto;max-width:320px}' +
    '.g-bar i{display:block;height:100%;width:30%;background:#ffd54a;animation:gload 1.4s ease-in-out infinite}@keyframes gload{0%{margin-left:-30%}100%{margin-left:100%}}' +
    '.g-em{position:absolute;transform:translate(-50%,-100%);font-size:22px;line-height:1;background:rgba(255,255,255,.92);border-radius:12px;padding:3px 6px;pointer-events:none}' +
    '.g-av{display:flex;justify-content:center;align-items:flex-end;min-height:190px;background:radial-gradient(#3b5566,#26363f);border-radius:12px}.g-av img{image-rendering:pixelated;height:180px}' +
    '.g-tabs{display:flex;gap:6px;margin:10px 0;overflow:auto}.g-tabs .g-b{flex:none}.g-tabs .on{background:#ffd54a;color:#4a3500}' +
    '.g-set{display:flex;align-items:center;gap:8px;margin:8px 0}.g-set .n{width:92px;flex:none;font-size:14px;color:#b9c7d1}.g-set .v{flex:1;text-align:center;font-weight:600}' +
    '.g-sw{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.g-sw span{width:28px;height:28px;border-radius:50%;border:2px solid #26363f;cursor:pointer}.g-sw span.on{border-color:#ffd54a;box-shadow:0 0 0 2px #ffd54a}' +
    '.g-sw label{display:flex;align-items:center;gap:4px;font-size:13px;color:#b9c7d1}.g-sw input{width:34px;height:28px;border:0;padding:0;background:none}' +
    '.g-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.g-it{background:#2f4757;border-radius:10px;padding:8px 4px;text-align:center;cursor:pointer;font-size:13px;border:2px solid transparent;color:#fff;font-family:inherit}' +
    '.g-it.on{border-color:#ffd54a}.g-it img{height:44px;max-width:80px;image-rendering:pixelated;display:block;margin:0 auto 4px;object-fit:contain}.g-it .pr{color:#ffd54a;font-weight:700}.g-it .ok{color:#8fe3a8;font-weight:700}' +
    '.g-mail{display:flex;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid #34474f}.g-mail b{color:#ffd54a;white-space:nowrap}' +
    '.g-fish{text-align:center;padding:6px}.g-fish .big{font-size:40px}.g-bite{animation:gbite .25s ease-in-out infinite alternate}@keyframes gbite{to{transform:scale(1.12)}}' +
    '.g-advfs .g-adv{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:2147483000}.g-advfs body{overflow:hidden}' +
    '.g-story{width:100%;height:calc(100vh - 64px);height:calc(100dvh - 64px);border:0;display:block;background:#000}.g-wrap.story .g-main{max-width:none;padding:0}' +
    '.cutscene{position:fixed;inset:0;z-index:95;background:rgba(10,14,20,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}' +
    '.cutscene .btn{font:inherit;font-weight:600;border:0;border-radius:10px;padding:9px 14px;background:#e9eef2;color:#1d2430;cursor:pointer}.cutscene .btn.primary{background:#3a8f5c;color:#fff}.cutscene .row{display:flex}.cutscene .small{font-size:13px}' +
    // Sideways phone: the scene fits the screen's height on the left; buttons and panels scroll beside it on the right.
    '@media (orientation:landscape) and (max-height:600px){.g-top{padding:4px 10px}.g-top .g-b{padding:6px 10px}.g-main{max-width:none;padding:6px 10px 8px}' +
    '.g-scene{display:flex;gap:12px;align-items:flex-start}.g-left{flex:none;width:min(62vw,calc((100vh - 88px) * var(--ar)));width:min(62vw,calc((100dvh - 88px) * var(--ar)))}' +
    '.g-right{flex:1;min-width:0;max-height:calc(100vh - 60px);max-height:calc(100dvh - 60px);overflow:auto;-webkit-overflow-scrolling:touch}.g-left .g-hint{font-size:12px;margin:4px 2px}' +
    '.g-scene.ed .g-left{width:min(34vw,calc(100vh - 80px))}.g-av{min-height:0;height:calc(100vh - 80px);height:calc(100dvh - 80px);max-height:300px}.g-av img{height:85%}' +
    '.g-story{height:calc(100vh - 44px);height:calc(100dvh - 44px)}}' +
    '.g-try{background:#ffd54a;color:#4a3500;border-radius:10px;padding:10px;margin:10px 0;font-weight:600}.g-err{background:#5a2626;border-radius:8px;padding:10px;margin:10px 0}';

  function start(opts) {
    O = opts; G = window.RDGameArt;
    S = { game: null, scene: '', raf: 0, frames: null, tab: 'look', draft: null, edit: null, mode: '', sel: '', town: {}, folkFrames: {}, scenes: null, shopTab: '', shopSel: '', folk: [] };
    if (!document.getElementById('g-css')) { var st = document.createElement('style'); st.id = 'g-css'; st.textContent = CSS; document.head.appendChild(st); }
    O.root.className = 'g-wrap';
    window.RDApp.route = route;
    loading('Opening your game…');
    return O.call('ciGame', O.site, O.code).then(function (g) {
      S.game = g; S.gameAt = Date.now(); g.mail = g.mail || []; g.visited = g.visited || []; g.stats = g.stats || { fish: {}, best: 0 }; g.week = g.week || {};
      gold(g.gold);
      return G.dollReady();
    }).then(function () {
      if (O.direct === 'adventure') return playAdventure();      // staff, straight from their chart
      if (!S.game.avatar) { S.draft = copy(G.defaultAvatar); editor(true); }
      else go('office', 'start');
      var ib = S.game.advInbox; if (ib && ib.asks && ib.asks.length) setTimeout(function () { toast('⚔️ A keeper asked to call on your Emberfall character. Open Emberfall to answer.'); }, 2500);
    }).catch(function (e) { fail(e.message); });
  }
  function stop() {
    fsOff(); cancelAnimationFrame(S && S.raf); window.removeEventListener('message', onStoryMsg); window.removeEventListener('message', onAdvMsg);
    var cs = document.querySelector('.cutscene.brawl'); if (cs) cs.remove();
    if (O && O.root) { O.root.innerHTML = ''; O.root.className = ''; }
  }
  function gold(n) {
    if (typeof n === 'number') { S.game.gold = n; if (O.onGold) O.onGold(n); }
    var g = O.root.querySelector('.g-gold'); if (g) g.textContent = '🪙 ' + S.game.gold;
    var m = O.root.querySelector('.g-mailn'), k = S.game.mail.length; if (m) { m.textContent = '📬 ' + k; m.style.display = k ? '' : 'none'; }
    var b = O.root.querySelector('[data-mark="mail"] i'); if (b) { b.textContent = k; b.style.display = k ? '' : 'none'; }
  }
  function top(title, extra) {
    var k = S.game ? S.game.mail.length : 0;
    return '<div class="g-top"><span class="t">' + esc(title) + '</span><span class="g-mailn" title="Rewards in your mailbox"' + (k ? '' : ' style="display:none"') + '>📬 ' + k + '</span>' +
      '<span class="g-gold">🪙 ' + (S.game ? S.game.gold : 0) + '</span>' + (extra || '') + '<button class="g-b" data-g="close" aria-label="Close the game">✕</button></div>';
  }
  function page(title, body, extra) {
    cancelAnimationFrame(S.raf); window.removeEventListener('message', onStoryMsg); window.removeEventListener('message', onAdvMsg);
    S.folk = []; S.busy = false; if (S.fish) { S.fish.timers.forEach(clearTimeout); S.fish = null; }
    O.root.className = 'g-wrap'; fsOff();
    O.root.innerHTML = top(title, extra) + '<div class="g-main">' + body + '</div>';
    $$('[data-g="close"]').forEach(function (b) { b.onclick = function () { stop(); if (O.onClose) O.onClose(); }; });
  }
  function loading(msg) { page('🎮 Game', '<div class="g-load"><div style="font-size:42px">🏡</div><div>' + esc(msg) + '</div><div class="g-bar"><i></i></div></div>'); }
  function fail(msg) { page('🎮 Game', '<div class="g-err">' + esc(msg) + '</div><button class="g-b" data-g="close">Back to the hub</button>'); }
  /** Saves (ciGameSave) and keeps the game in step with what the script says. */
  function save(p, then) {
    p.site = O.site; p.code = O.code;
    return O.call('ciGameSave', p).then(function (r) {
      var g = S.game;
      g.owned = r.owned; g.avatar = r.avatar || g.avatar; g.room = r.room || g.room; g.yard = r.yard || g.yard;
      if (r.mail) g.mail = r.mail; if (r.stats) g.stats = r.stats; if (r.week) g.week = r.week;
      if (p.avatar || p.buy) S.frames = null;
      gold(r.gold);
      if (then) then(r);
      return r;
    }).catch(function (e) { toast('⚠️ ' + e.message); throw e; });
  }
  /** The first time in a place: a reward, waiting in the mailbox. */
  function visit(place) {
    var g = S.game;
    if (!PLACE_NAMES[place] || g.visited.indexOf(place) !== -1) return;
    g.visited.push(place);
    save({ visit: place }).then(function (r) { if (r.earned) toast('📬 First visit to ' + PLACE_NAMES[place] + '! ' + r.earned + ' gold is waiting in your mailbox at home.'); }, function () { /* told */ });
  }

  // ── The character maker: the free looks and what the client owns (more in the town's shops) ──
  var TABS = [['look', 'Face & body'], ['hair', 'Hair'], ['clothes', 'Clothes'], ['extras', 'Hat, glasses & pet']];
  function choices(key) {
    var B = cat().base, base = (B[key] || []).slice();
    if ((key === 'hat' || key === 'pet') && base.indexOf('none') === -1) base.unshift('none');
    return base.concat(cat().items.filter(function (i) { return i.slot === key && i.price && S.game.owned.indexOf(i.id) !== -1; }).map(function (i) { return i.id; }));
  }
  function editor(first) {
    S.screen = first ? 'create' : 'editor';
    var a = S.draft, B = cat().base, tab = S.tab;
    function stepper(key, title) {
      var vals = choices(key), cur = a[key] || 'none', at = Math.max(0, vals.indexOf(cur));
      return '<div class="g-set"><span class="n">' + esc(title) + '</span><button class="g-b" data-step="' + key + '" data-d="-1" aria-label="Previous ' + esc(title) + '">‹</button>' +
        '<span class="v">' + esc(G.ppName(key, vals[at])) + '</span>' +
        '<button class="g-b" data-step="' + key + '" data-d="1" aria-label="Next ' + esc(title) + '">›</button></div>';
    }
    function swatch(key, list, blank) {
      var v = a[key] || '';
      return '<div class="g-sw">' + (blank ? '<button class="g-b" data-col="' + key + '" data-v="">' + esc(blank) + '</button>' : '') +
        (list || []).map(function (c) { return '<span class="' + (v.toLowerCase() === c.toLowerCase() ? 'on' : '') + '" style="background:' + esc(c) + '" data-col="' + key + '" data-v="' + esc(c) + '" role="button" aria-label="Colour ' + esc(c) + '"></span>'; }).join('') +
        '<label><input type="color" data-any="' + key + '" value="' + (/^#[0-9a-f]{6}$/i.test(v) ? v : '#888888') + '"> Any</label></div>';
    }
    var body = tab === 'look' ? stepper('body', 'Build') + '<div class="g-hint">Skin tone</div>' + swatch('skin', B.skin) + stepper('eyes', 'Eyes') + swatch('eyeColor', B.eyeColor) +
        stepper('brows', 'Brows') + stepper('mouth', 'Mouth') + stepper('cheeks', 'Cheeks') + stepper('facial', 'Beard') + swatch('facialColor', B.facialColor || B.hairColor, 'Same as hair')
      : tab === 'hair' ? stepper('hair', 'Hair') + swatch('hairColor', B.hairColor)
      : tab === 'clothes' ? stepper('top', 'Top') + swatch('topColor', B.color) + stepper('outer', 'Over the top') + swatch('outerColor', B.color, 'Usual') +
        stepper('bottom', 'Bottoms') + swatch('bottomColor', B.color) + stepper('shoes', 'Shoes') + swatch('shoeColor', B.color)
      : stepper('hat', 'Hat') + swatch('hatColor', B.color, 'Usual') + stepper('glasses', 'Glasses') + swatch('glassesColor', B.color, 'Usual') + stepper('pet', 'Pet');
    var shopHint = tab === 'clothes' ? 'More clothes at the clothing shop in town (the path at the bottom of your yard).' : tab === 'extras' ? 'Pets, hats and glasses at the pet shop in town.' : '';
    page(first ? 'Make your character' : 'My character',
      '<div class="g-scene ed"><div class="g-left" style="--ar:1"><div class="g-av"><img id="gAv" alt="Your character"></div></div><div class="g-right">' +
      (first ? '<div class="g-card">Welcome, ' + esc(S.game.first) + '! Make your character — every look here is free. More clothes, pets and hats are in the shops in town, for gold you earn on the hub.</div>' : '') +
      '<div class="g-tabs">' + TABS.map(function (t) { return '<button class="g-b' + (t[0] === tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="g-card">' + body + (shopHint ? '<div class="g-hint">🛍️ ' + esc(shopHint) + '</div>' : '') + '</div>' +
      '<div class="g-row"><button class="g-b p" id="gSave">' + (first ? 'Create my character' : 'Save') + '</button>' +
      (first ? '' : '<button class="g-b" id="gBack">Back</button>') + '</div></div></div>');
    G.avatarCanvas(a, 'big', { light: 'none', view: 'front' }).then(function (cv) { var im = $('#gAv'); if (im) im.src = url(cv); });
    $$('[data-tab]').forEach(function (b) { b.onclick = function () { S.tab = b.dataset.tab; editor(first); }; });
    $$('[data-step]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.step, vals = choices(k), cur = S.draft[k] || 'none', i = (Math.max(0, vals.indexOf(cur)) + Number(b.dataset.d) + vals.length) % vals.length, v = vals[i];
        S.draft[k] = v === 'none' && (k === 'hat' || k === 'pet') ? '' : v;
        editor(first);
      };
    });
    $$('[data-col]').forEach(function (b) { b.onclick = function () { S.draft[b.dataset.col] = b.dataset.v; editor(first); }; });
    $$('[data-any]').forEach(function (inp) { inp.onchange = function () { S.draft[inp.dataset.any] = inp.value; editor(first); }; });
    $('#gSave').onclick = function () {
      this.disabled = true; this.textContent = 'Saving…';
      save({ avatar: S.draft }).then(function () {
        if (first) toast('🎉 Your character is ready! Earn gold by checking in and out, doing your screenings, and using the hub.');
        go(first ? 'office' : S.back || 'office', first ? 'start' : 'stay');
      }, function () { editor(first); });
    };
    if ($('#gBack')) $('#gBack').onclick = function () { go(S.back || 'office', 'stay'); };
  }

  // ── Walking about ──
  /** A character's frames as image URLs: standing, and walking (side, and front if asked). */
  function framesFor(a, light, front) {
    var jobs = [G.avatarCanvas(a, 'scene', { light: light, view: 'front' }), a.pet ? G.petCanvas(a) : null];
    for (var i = 1; i <= 8; i++) { jobs.push(G.avatarCanvas(a, 'scene', { light: light, view: 'side', frame: i })); jobs.push(front ? G.avatarCanvas(a, 'scene', { light: light, view: 'front', frame: i }) : null); }
    return Promise.all(jobs).then(function (c) {
      var f = { stand: url(c[0]), pet: url(c[1]), side: [], front: [] };
      for (var j = 0; j < 8; j++) { f.side.push(url(c[2 + j * 2])); f.front.push(url(c[3 + j * 2]) || url(c[2 + j * 2])); }
      return f;
    });
  }
  function frames(light) {
    var key = light + '|' + JSON.stringify(S.game.avatar);
    if (S.frames && S.frames.key === key) return Promise.resolve(S.frames);
    return framesFor(S.game.avatar, light, true).then(function (f) { f.key = key; return (S.frames = f); });
  }
  function pct(v, of) { return (v / of * 100).toFixed(3) + '%'; }
  /** A picture on the stage: x, y its top-left in map units, w × h its size; z its depth (its base). */
  function layer(src, x, y, w, h, z, W, H) {
    return '<img src="' + src + '" alt="" style="left:' + pct(x, W) + ';top:' + pct(y, H) + ';width:' + pct(w, W) + ';height:' + pct(h, H) + ';z-index:' + Math.round(z) + '">';
  }
  function markHtml(m, i, W, H) {
    var badge = m.mail ? '<i' + (S.game.mail.length ? '' : ' style="display:none"') + '>' + S.game.mail.length + '</i>' : '';
    return '<button class="g-arrow" data-mark="' + (m.mail ? 'mail' : i) + '" style="left:' + pct(m.x, W) + ';top:' + pct(m.y, H) + '" aria-label="' + esc(m.label) + '" title="' + esc(m.label) + '">' + m.ch + badge + '</button>';
  }
  function inRects(rs, x, y) { return (rs || []).some(function (r) { return x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]; }); }
  function depthAt(cfg, y) {
    var d = cfg.depth; if (!d) return 1;
    var t = Math.max(0, Math.min(1, (y - d[0]) / (d[2] - d[0])));
    return d[1] + (d[3] - d[1]) * t;
  }
  /** A place's setup: PLACES, plus for the client's own places what's tapped there. */
  function placeCfg(scene) {
    var c = PLACES[scene], cfg = {}; Object.keys(c).forEach(function (k) { cfg[k] = c[k]; });
    if (scene === 'office') cfg.marks = [{ x: 96, y: 136, ch: '⬇', label: 'Out the door: to your house', at: [96, 143], to: 'yard' }];
    if (scene === 'room') cfg.marks = [{ x: 96, y: 136, ch: '⬇', label: 'Out to your yard', at: [96, 143], to: 'yard' }];
    if (scene === 'yard') cfg.marks = [
      { x: PATH.x, y: 13, ch: '⬆', label: 'Up the path: ' + therapistOffice(), at: [PATH.x, 2], to: 'office' },
      { x: DOOR.x, y: DOOR.y - 40, ch: '🚪', label: 'Into your house', at: [DOOR.x, DOOR.y + 2], to: 'room' },      // on the roof, above the door
      { x: MAILBOX.x - 22, y: MAILBOX.y + 4, ch: '📬', label: 'Your mailbox: rewards to collect', at: [MAILBOX.x, MAILBOX.y + 14], act: 'mail', mail: true },
      { x: 16, y: STORY.y - 14, ch: '🎬', label: 'The story path: this week\'s story', at: [STORY.x - 6, STORY.y], to: 'story' },
      { x: TOWN_PATH.x, y: 176, ch: '⬇', label: 'Down the path to town', at: [TOWN_PATH.x, 196], to: 'plaza' },
      { x: QUEST.x - 12, y: QUEST.y + 16, ch: '⚔️', label: 'Emberfall: the adventure, out the right side', at: [QUEST.x + 6, QUEST.y], act: 'adventure' }];
    if (!cfg.speed) cfg.speed = 70;
    // Town and indoor-town places: people a quarter bigger than the staff game draws them (on a phone they looked tiny
    // beside Stress Street's), and the camera in closer, following you (the staff game's townFit, closer still upright).
    if (cfg.art) cfg.avs = (cfg.avs || 1) * (cfg.zoom ? 1.25 : 1.3);     // indoors (the shops, the arcade): the whole room shows
    var z = cfg.zoom || 1, upright = window.innerWidth < window.innerHeight; cfg.vw = Math.round(cfg.w / z); cfg.vh = Math.round(cfg.h / z);
    if (cfg.art && cfg.zoom) { cfg.vh = Math.round(cfg.vh / 1.3); cfg.vw = Math.min(cfg.vw, Math.round(cfg.vh * (upright ? 1.2 : 1.9))); }
    cfg.solids = (cfg.solids || []).concat(placeSolids(scene));
    return cfg;
  }
  /** What's in the way in the client's own places (as the staff game's officeCfg and lotSolids). */
  function placeSolids(scene) {
    var s = [], T = G.TILE, g = S.game;
    function furniture(o, pos) {
      ['floorLeft', 'floorRight', 'seat'].forEach(function (slot) {
        if (!o[slot] || !pos[slot]) return;
        var wh = G.decorSize(o[slot]), q = pos[slot];
        s.push([q[0] + 2, q[1] + wh[1] - 14, q[0] + wh[0] - 2, q[1] + wh[1]]);
      });
    }
    if (scene === 'office') {
      var o = g.office || DEFAULT_OFFICE, pos = G.officePositions(o), dp = pos.desk;
      if (dp) s.push([dp[0] + 2, dp[1] + 10, dp[0] + 30, dp[1] + 24]);
      furniture(o, pos);
    }
    if (scene === 'room') furniture(g.room || {}, G.roomPositions(g.room || {}));
    if (scene === 'yard') {
      var x = LOT.x, y = LOT.y, yd = g.yard || {};
      s.push([x + 2 * T, y + 1 * T + 6, x + 3 * T, y + 6 * T - 3], [x + 4 * T, y + 1 * T + 6, x + 6 * T, y + 6 * T - 3], [x + 3 * T, y + 1 * T + 6, x + 4 * T, y + 5.3 * T]);   // the house, with a doorway
      s.push([x + 2.1 * T, y + 5.6 * T, x + 2.7 * T, y + 6 * T]);   // the mailbox
      if (yd.fence) s.push([x, y + 6.55 * T, x + 3 * T, y + 6.9 * T], [x + 4 * T, y + 6.55 * T, x + 8 * T, y + 6.9 * T], [x, y, x + 8 * T, y + 0.6 * T]);
      (yd.items || []).forEach(function (it) {
        if (!G.YARD_SOLID[it.id]) return;
        var sz = G.yardSize(it.id), h = Math.min(7, sz[0] / 2);
        s.push([it.x - h, it.y - 6, it.x + h, it.y]);
      });
    }
    return s;
  }

  // ── Collision and routes: the staff game's (AppCommunity: gridFor, nearestFree, lineFree, findPath) ──
  function gridFor(cfg) {
    if (cfg.grid) return cfg.grid;
    var cols = Math.ceil(cfg.w / CELL), rows = Math.ceil(cfg.h / CELL), g = new Uint8Array(cols * rows), Sd = cfg.solids || [], W = cfg.walk;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = c * CELL + CELL / 2, y = r * CELL + CELL / 2, bad = !inRects(W, x, y);
      for (var i = 0; !bad && i < Sd.length; i++) { var b = Sd[i]; if (x > b[0] - 3 && x < b[2] + 3 && y > b[1] - 2 && y < b[3] + 2) bad = true; }
      g[r * cols + c] = bad ? 1 : 0;
    }
    return (cfg.grid = { cols: cols, rows: rows, g: g });
  }
  function cellFree(Gr, c, r) { return c >= 0 && r >= 0 && c < Gr.cols && r < Gr.rows && !Gr.g[r * Gr.cols + c]; }
  function canStand(cfg, x, y) { return cellFree(gridFor(cfg), Math.floor(x / CELL), Math.floor(y / CELL)); }
  function nearestFree(cfg, x, y) {
    var Gr = gridFor(cfg), c0 = Math.floor(x / CELL), r0 = Math.floor(y / CELL);
    if (cellFree(Gr, c0, r0)) return { x: x, y: y };
    for (var d = 1; d < 40; d++) for (var dr = -d; dr <= d; dr++) for (var dc = -d; dc <= d; dc++) {
      if (Math.max(Math.abs(dr), Math.abs(dc)) === d && cellFree(Gr, c0 + dc, r0 + dr)) return { x: (c0 + dc) * CELL + CELL / 2, y: (r0 + dr) * CELL + CELL / 2 };
    }
    return null;
  }
  function lineFree(cfg, a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, n = Math.ceil(Math.sqrt(dx * dx + dy * dy) / 3);
    for (var i = 1; i <= n; i++) if (!canStand(cfg, a.x + dx * i / n, a.y + dy * i / n)) return false;
    return true;
  }
  /** A route from a to b around anything solid (A* on the grid, then straightened), or null. */
  function findPath(cfg, a, b) {
    var Gr = gridFor(cfg), W = Gr.cols, N = W * Gr.rows;
    if (!canStand(cfg, b.x, b.y)) return null;
    if (lineFree(cfg, a, b)) return [b];
    var st = canStand(cfg, a.x, a.y) ? a : nearestFree(cfg, a.x, a.y);
    if (!st) return null;
    var start = Math.floor(st.y / CELL) * W + Math.floor(st.x / CELL), goal = Math.floor(b.y / CELL) * W + Math.floor(b.x / CELL);
    var gs = new Float32Array(N), from = new Int32Array(N), closed = new Uint8Array(N), heap = [];
    for (var z = 0; z < N; z++) { gs[z] = 1e9; from[z] = -1; }
    function push(f, i) { heap.push([f, i]); var k = heap.length - 1; while (k > 0) { var q = (k - 1) >> 1; if (heap[q][0] <= heap[k][0]) break; var t = heap[q]; heap[q] = heap[k]; heap[k] = t; k = q; } }
    function pop() {
      var topv = heap[0], last = heap.pop();
      if (heap.length) { heap[0] = last; for (var k = 0; ;) { var l = 2 * k + 1, r = l + 1, m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; var t = heap[m]; heap[m] = heap[k]; heap[k] = t; k = m; } }
      return topv;
    }
    var gc = goal % W, gr = Math.floor(goal / W);
    gs[start] = 0; push(0, start);
    for (var n = 0; heap.length && n < 40000; n++) {
      var cur = pop()[1];
      if (cur === goal) break;
      if (closed[cur]) continue;
      closed[cur] = 1;
      var cr = Math.floor(cur / W), cc = cur % W;
      for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        var nr = cr + dr, nc = cc + dc;
        if (!cellFree(Gr, nc, nr) || (dr && dc && (!cellFree(Gr, cc + dc, cr) || !cellFree(Gr, cc, cr + dr)))) continue;   // no cutting corners
        var ni = nr * W + nc, ng = gs[cur] + (dr && dc ? 1.414 : 1);
        if (ng < gs[ni]) { gs[ni] = ng; from[ni] = cur; push(ng + Math.sqrt((gc - nc) * (gc - nc) + (gr - nr) * (gr - nr)), ni); }
      }
    }
    if (goal !== start && from[goal] === -1) return null;
    var pts = [b];
    for (var i = from[goal]; i !== -1 && i !== start; i = from[i]) pts.unshift({ x: (i % W) * CELL + CELL / 2, y: Math.floor(i / W) * CELL + CELL / 2 });
    var out = [], here = a;    // straighten: skip points that can be seen past
    for (var k = 0; k < pts.length; k++) {
      if (k + 1 < pts.length && lineFree(cfg, here, pts[k + 1])) continue;
      out.push(pts[k]); here = pts[k];
    }
    return out;
  }
  /** A route to x, y: to the nearest place someone can stand there, and for a door or an edge (`edge`) on through it. */
  function routeTo(cfg, from, x, y, edge) {
    var n = nearestFree(cfg, x, y); if (!n) return null;
    var path = findPath(cfg, from, n); if (!path) return null;
    if (edge && (Math.abs(n.x - x) > 0.5 || Math.abs(n.y - y) > 0.5)) path.push({ x: x, y: y });
    return path;
  }

  function therapistOffice() { return S.game.therapist ? S.game.therapist + '\'s office' : 'Your therapist\'s office'; }
  function townArt(key) {
    if (S.town[key]) return Promise.resolve(S.town[key]);
    return getJson(O.base + 'town/' + key + '.json').then(function (j) { j.url = O.base + 'town/' + key + '.webp'; return (S.town[key] = j); });
  }
  function arrive(scene, from) {
    if (PLACES[scene].arrive) return PLACES[scene].arrive(from);
    if (scene === 'office') return from === 'yard' ? { x: 96, y: 138, tx: 96, ty: 118 } : from === 'stay' ? { x: 96, y: 110 } : { x: 70, y: 118 };
    if (scene === 'room') return from === 'stay' ? { x: 96, y: 112 } : { x: 96, y: 138, tx: 96, ty: 116 };
    if (from === 'room') return { x: DOOR.x, y: DOOR.y + 2, tx: DOOR.x, ty: DOOR.y + 22 };
    if (from === 'story') return { x: 6, y: STORY.y, tx: 40, ty: STORY.y + 6 };
    if (from === 'adventure') return { x: QUEST.x, y: QUEST.y, tx: QUEST.x - 30, ty: QUEST.y + 4 };
    if (from === 'plaza') return { x: TOWN_PATH.x, y: 186, tx: TOWN_PATH.x, ty: 160 };
    return from === 'stay' ? { x: 110, y: 140 } : { x: PATH.x, y: 8, tx: PATH.x, ty: 40 };
  }

  /** Opens a place: the client's 'office' (the therapist's), 'yard', 'room'; the town's places; or 'story'. */
  function go(scene, from) {
    if (scene === 'story') return story();
    var shopAgain = from === 'stay-shop';
    S.scene = scene; S.mode = ''; S.back = scene; S.sel = ''; S.screen = '';
    var cfg = placeCfg(scene), g = S.game;
    loading(scene === 'office' ? 'Walking to the office…' : scene === 'yard' ? 'Heading outside…' : scene === 'room' ? 'Going inside…' : 'Walking into town…');
    var art = cfg.art ? townArt(cfg.art) : null;
    var bg = scene === 'office' ? G.officeUrl(g.office || DEFAULT_OFFICE, g.therapistAvatar || null)
      : scene === 'room' ? G.roomCanvas(g.room || {}, 'room').then(url)
      : scene === 'yard' ? Promise.resolve(O.base + 'yard.webp')
      : art.then(function (a) { return a.url; });
    var keeper = cfg.keeper ? G.avatarCanvas(KEEPERS[cfg.keeper].avatar, 'scene', { light: 'none' }).then(url, function () { return ''; }) : null;
    Promise.all([bg, frames(cfg.light || 'none'), scene === 'yard' ? yardLayers() : null, art, keeper]).then(function (r) {
      var W = cfg.w, H = cfg.h, start = shopAgain ? { x: 256, y: 262 } : arrive(scene, from), fr = '';
      if (scene === 'yard') fr = r[2];
      else (cfg.art ? r[3].fronts : G.fronts(scene)).forEach(function (f) {
        fr += '<img class="fr" src="' + f.src + '" alt="" style="left:' + pct(f.x, W) + ';top:' + pct(f.y, H) + ';width:' + pct(f.w, W) + ';height:auto;z-index:' + Math.round(f.y + f.h - 1) + '">';
      });
      if (r[4]) { var ks = (PLACES[scene].avs || 1) * 1.35, kw = G.AV.scene[0] * ks, kh = G.AV.scene[1] * ks; fr += layer(r[4], 256 - kw / 2, 214 - kh, kw, kh, 214, W, H); }
      var title = scene === 'office' ? therapistOffice() : scene === 'yard' ? g.first + '\'s yard' : scene === 'room' ? g.first + '\'s room' : cfg.title;
      var hint = scene === 'office' ? 'Tap the floor to walk. The green arrow by the door goes out to your house and yard.'
        : scene === 'yard' ? 'Tap to walk. 📬 Collect rewards at your mailbox. Paths: 🎬 left to this week\'s story, ⚔️ right to Emberfall, ⬇ down to town, ⬆ up to ' + therapistOffice().replace(/^Your/, 'your') + '.'
        : scene === 'room' ? 'Your own room. Tap ✏️ Decorate to change it; the arrow goes back outside.'
        : cfg.keeper ? 'Tap the ' + (cfg.keeper === 'pets' ? '🐾' : '👕') + ' sign by ' + KEEPERS[cfg.keeper].name + ' at the counter to shop.'
        : scene === 'arcade' ? 'Tap the 🕹️ cabinet to play Stress Street. Clear it once a week for gold.'
        : 'Tap to walk. Tap the green signs to go places' + (cfg.marks.some(function (m) { return m.act === 'fish'; }) ? ' or fish 🎣' : '') + '.';
      page(title, '<div class="g-scene"><div class="g-left" style="--ar:' + (cfg.vw / cfg.vh).toFixed(4) + '"><div class="g-stage' + (cfg.art ? ' town' : '') + '" id="gStage" style="aspect-ratio:' + cfg.vw + '/' + cfg.vh + '">' +
        '<div class="g-in" id="gIn" style="width:' + pct(W, cfg.vw) + ';height:' + pct(H, cfg.vh) + '"><img class="bg" src="' + r[0] + '" alt="">' + fr +
        '<img class="g-actor" id="gPet" alt="" style="display:none"><img class="g-actor" id="gMe" alt=""><span class="g-em" id="gMeEm" style="display:none"></span>' + cfg.marks.map(function (m, i) { return markHtml(m, i, W, H); }).join('') + '</div></div>' +
        '<div class="g-hint">' + esc(hint) + '</div></div><div class="g-right">' +
        '<div class="g-row"><button class="g-b" data-g="me">👤 My character</button>' + (scene === 'room' || scene === 'yard' ? '<button class="g-b y" data-g="deco">✏️ Decorate</button>' : '') +
        (scene === 'yard' ? '<button class="g-b" data-g="mail">📬 Mailbox</button>' : '') +
        (cfg.marks.some(function (m) { return m.act === 'fish'; }) ? '<button class="g-b" data-g="journal">🐟 My fish</button>' : '') +
        (cfg.folk ? '<button class="g-b" data-g="emote">😊 Emote</button>' : '') +
        '<button class="g-b" data-g="earn">🪙 How to earn gold</button></div><div id="gPanel"></div></div></div>');
      $$('[data-g="me"]').forEach(function (b) { b.onclick = function () { S.draft = copy(S.game.avatar); editor(false); }; });
      $$('[data-g="earn"]').forEach(function (b) { b.onclick = earnInfo; });
      $$('[data-g="emote"]').forEach(function (b) { b.onclick = emotePanel; });
      $$('[data-g="mail"]').forEach(function (b) { b.onclick = mailPanel; });
      $$('[data-g="journal"]').forEach(function (b) { b.onclick = journal; });
      $$('[data-g="deco"]').forEach(function (b) { b.onclick = function () { if (scene === 'room') roomDeco(); else yardDeco(); }; });
      walker(scene, cfg, start, r[1]);
      if (cfg.folk) townsfolk(cfg);
      if (shopAgain) shopPanel(cfg.keeper);
      visit(scene);
    }).catch(function (e) { fail(e.message || String(e)); });
  }

  /** The client's character walks where the stage is tapped (round what's in the way); marks lead on. */
  function walker(scene, cfg, start, f) {
    var me = $('#gMe'), pet = $('#gPet'), stage = $('#gStage'), inner = $('#gIn'), W = cfg.w, H = cfg.h;
    var P = { x: start.x, y: start.y, path: [], then: null, t: 0, px: start.x - 14, py: start.y };
    S.me = P; S.folk = [];
    if (f.pet) { pet.src = f.pet; pet.style.display = ''; }
    S.walkable = function (x, y) { return canStand(cfg, x, y); };
    S.cfg = cfg;
    if (start.tx !== undefined) P.path = routeTo(cfg, nearestFree(cfg, start.x, start.y) || start, start.tx, start.ty) || [{ x: start.tx, y: start.ty }];
    function place() {
      var k = (cfg.avs || 1) * depthAt(cfg, P.y), aw = G.AV.scene[0] * k, ah = G.AV.scene[1] * k;
      me.style.left = pct(P.x - aw / 2, W); me.style.top = pct(P.y - ah + 2 * k, H); me.style.width = pct(aw, W); me.style.height = pct(ah, H); me.style.zIndex = Math.round(P.y);
      if (f.pet) { var ps = 13 * (cfg.avs || 1) * depthAt(cfg, P.py); pet.style.left = pct(P.px - ps / 2, W); pet.style.top = pct(P.py - ps, H); pet.style.width = pct(ps, W); pet.style.height = pct(ps, H); pet.style.zIndex = Math.round(P.py); }
      if (cfg.zoom) {      // the camera follows
        var cx = Math.max(0, Math.min(W - cfg.vw, P.x - cfg.vw / 2)), cy = Math.max(0, Math.min(H - cfg.vh, P.y - cfg.vh * 0.6));
        inner.style.transform = 'translate(' + (-cx / W * 100).toFixed(3) + '%,' + (-cy / H * 100).toFixed(3) + '%)';
      }
    }
    function target(x, y, then) {
      if (scene === 'yard' && !then && x > LOT.x + 30 && x < LOT.x + 98 && y > LOT.y + 10 && y < DOOR.y) { x = DOOR.x; y = DOOR.y + 4; then = { to: 'room' }; }   // the house: to its door
      var path = routeTo(cfg, P, x, y, !!(then && then.to));
      if (!path && then) path = [{ x: x, y: y }];      // a sign that can't be reached round things: straight there
      if (!path) return;
      P.path = path; P.then = then || null;
    }
    stage.onclick = function (e) {
      if (S.mode || S.busy) return;
      var b = inner.getBoundingClientRect();
      target((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H);
    };
    $$('[data-mark]', stage).forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        if (S.busy || S.mode) return;
        var m = btn.dataset.mark === 'mail' ? cfg.marks.filter(function (x) { return x.mail; })[0] : cfg.marks[+btn.dataset.mark];
        target(m.at[0], m.at[1], m);
      };
    });
    var last = 0;
    function tick(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      var wp = P.path[0], dx = wp ? wp.x - P.x : 0, dy = wp ? wp.y - P.y : 0, d = Math.sqrt(dx * dx + dy * dy);
      if (wp && d <= 0.5) { P.path.shift(); wp = P.path[0]; if (wp) { dx = wp.x - P.x; dy = wp.y - P.y; d = Math.sqrt(dx * dx + dy * dy); } }
      if (wp && d > 0.5) {
        var s = Math.min(d, cfg.speed * dt), nx = P.x + dx / d * s, ny = P.y + dy / d * s;
        var mx = nx - P.x, my = ny - P.y;
        P.x = nx; P.y = ny; P.t += dt;
        var side = Math.abs(mx) > Math.abs(my), n = Math.floor(P.t * 10) % 8;
        me.src = side ? f.side[n] : f.front[n];
        me.style.transform = side && mx < 0 ? 'scaleX(-1)' : '';
        var bx = P.x - (side ? (mx > 0 ? 16 : -16) : 12), by = P.y + (side ? 0 : my < 0 ? 8 : -4);   // the pet trots behind
        P.px += (bx - P.px) * Math.min(1, dt * 4); P.py += (by - P.py) * Math.min(1, dt * 4);
        me.dataset.s = '';
      } else {
        if (me.dataset.s !== '1') { me.src = f.stand; me.style.transform = ''; me.dataset.s = '1'; }
        if (P.then) {
          var m = P.then; P.then = null;
          if (m.to) { cancelAnimationFrame(S.raf); return go(m.to, scene); }
          act(m, cfg);
        }
      }
      S.folk.forEach(function (w) { folkStep(w, cfg, dt); });
      if ($('#gMeEm') && $('#gMeEm').style.display !== 'none') emoteAt($('#gMeEm'), cfg, P.x, P.y);
      place();
      S.raf = requestAnimationFrame(tick);
    }
    me.src = f.stand; place();
    S.raf = requestAnimationFrame(tick);
  }
  function act(m, cfg) {
    if (m.act === 'mail') return mailPanel();
    if (m.act === 'fish') return fishing(m.water);
    if (m.act === 'shop') return shopPanel(cfg.keeper);
    if (m.act === 'brawl') return arcadePanel();
    if (m.act === 'adventure') return adventurePanel();
    if (m.act === 'furniture') return toast('🛋️ Bruno\'s furniture shop: decorate your room and yard from home. Tap ✏️ Decorate there.');
  }
  function panel(html) {
    var p = $('#gPanel'); if (!p) return null;
    p.innerHTML = html;
    if (html && p.scrollIntoView && window.innerWidth < window.innerHeight) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return p;
  }

  // ── Everyone else in town: other clients' characters (no names, nothing to tap), walking about ──
  // A fixed set of emotes, no words. The one a client picks shows over their character here, and now and then over it in
  // other clients' towns.
  var EMOTES = { wave: '👋', cheer: '🙌', thumbs: '👍', heart: '💛', laugh: '😄', strong: '💪', star: '⭐', clap: '👏' };
  function emotePanel() {
    var on = (S.game.stats || {}).emote;
    panel('<div class="g-card"><b>😊 Emotes</b><div class="g-row">' + Object.keys(EMOTES).map(function (k) { return '<button class="g-b' + (on === k ? ' y' : '') + '" data-em="' + k + '" aria-label="' + k + '" style="font-size:22px">' + EMOTES[k] + '</button>'; }).join('') +
      '</div><div class="g-hint">It shows over your character. Other clients may see your last one over your character in their town, with no name.</div></div>');
    $$('[data-em]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.em, el = $('#gMeEm'), was = (S.game.stats || {}).emote; if (!el) return;
        el.textContent = EMOTES[k]; el.style.display = ''; clearTimeout(S.emT); S.emT = setTimeout(function () { el.style.display = 'none'; }, 4000);
        $$('[data-em]').forEach(function (x) { x.classList.toggle('y', x === b); });
        if (k !== was) { (S.game.stats = S.game.stats || {}).emote = k; save({ emote: k }).catch(function () { /* it still showed here */ }); }
      };
    });
  }
  function emoteAt(el, cfg, x, y) {
    var k = (cfg.avs || 1) * depthAt(cfg, y), st = el.style;
    st.left = pct(x, cfg.w); st.top = pct(y - G.AV.scene[1] * k + 6 * k, cfg.h); st.zIndex = Math.round(y) + 1;
  }
  function randomAvatar() {
    var B = cat().base, a = copy(G.defaultAvatar);
    ['body', 'eyes', 'hair', 'top', 'bottom', 'shoes'].forEach(function (k) { if (B[k] && B[k].length) a[k] = pick(B[k]); });
    a.skin = pick(B.skin || [a.skin]); a.hairColor = pick(B.hairColor || [a.hairColor]);
    ['topColor', 'bottomColor', 'shoeColor'].forEach(function (k) { a[k] = pick(B.color || [a[k]]); });
    a.hat = ''; a.pet = '';
    return a;
  }
  function townsfolk(cfg) {
    var scene = S.scene, people = (S.game.town || []).slice();
    if (!S.fillers) { S.fillers = []; for (var i = 0; i < 6; i++) S.fillers.push(randomAvatar()); }
    for (var j = 0; people.length < cfg.folk; j++) people.push(S.fillers[j % S.fillers.length]);
    var off = Math.floor(Math.random() * people.length);
    people = people.map(function (a, n) { return people[(n + off) % people.length]; }).slice(0, cfg.folk);
    people.forEach(function (a) {
      var k = JSON.stringify(a);
      (S.folkFrames[k] = S.folkFrames[k] || framesFor(a, 'none', false)).then(function (f) {
        if (S.scene !== scene || !$('#gIn') || !S.walkable) return;
        var p = spot(cfg); if (!p) return;
        var im = document.createElement('img'); im.className = 'g-folk'; im.alt = ''; im.src = f.stand; $('#gIn').appendChild(im);
        var pi = null; if (f.pet) { pi = document.createElement('img'); pi.className = 'g-folk'; pi.alt = ''; pi.src = f.pet; $('#gIn').appendChild(pi); }
        var w = { el: im, petEl: pi, f: f, x: p[0], y: p[1], path: [], wait: Math.random() * 3, t: 0, px: p[0] - 12, py: p[1] };
        if (EMOTES[a.emote]) { w.em = document.createElement('span'); w.em.className = 'g-em'; w.em.textContent = EMOTES[a.emote]; w.em.style.display = 'none'; $('#gIn').appendChild(w.em); w.emT = 2 + Math.random() * 8; }
        S.folk.push(w); folkPlace(w, cfg);
      });
    });
  }
  function spot(cfg) {
    for (var i = 0; i < 60; i++) {
      var r = pick(cfg.walk), x = r[0] + Math.random() * (r[2] - r[0]), y = r[1] + Math.random() * (r[3] - r[1]);
      if (S.walkable(x, y) && Math.abs(x - S.me.x) + Math.abs(y - S.me.y) > 30) return [x, y];
    }
    return null;
  }
  function folkStep(w, cfg, dt) {
    if (w.em) { w.emT -= dt; if (w.emT < -3.5) w.emT = 8 + Math.random() * 14; w.em.style.display = w.emT < 0 ? '' : 'none'; if (w.emT < 0) emoteAt(w.em, cfg, w.x, w.y); }
    if (w.wait > 0) {
      w.wait -= dt;
      if (w.wait <= 0) { var p = spot(cfg), path = p && Math.abs(p[0] - w.x) < 220 && findPath(cfg, w, { x: p[0], y: p[1] }); if (path) w.path = path; else w.wait = 1; }
      folkPlace(w, cfg); return;
    }
    var wp = w.path && w.path[0];
    if (!wp) { w.wait = 1.5 + Math.random() * 4; w.el.src = w.f.stand; w.el.style.transform = ''; folkPlace(w, cfg); return; }
    var dx = wp.x - w.x, dy = wp.y - w.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.6) { w.path.shift(); return; }
    var s = Math.min(d, cfg.speed * 0.45 * dt), nx = w.x + dx / d * s, ny = w.y + dy / d * s;
    w.x = nx; w.y = ny; w.t += dt;
    w.el.src = w.f.side[Math.floor(w.t * 8) % 8]; w.el.style.transform = dx < 0 ? 'scaleX(-1)' : '';
    var bx = w.x - (dx > 0 ? 14 : -14); w.px += (bx - w.px) * Math.min(1, dt * 3); w.py += (w.y - w.py) * Math.min(1, dt * 3);
    folkPlace(w, cfg);
  }
  function folkPlace(w, cfg) {
    var W = cfg.w, H = cfg.h, k = (cfg.avs || 1) * depthAt(cfg, w.y), aw = G.AV.scene[0] * k, ah = G.AV.scene[1] * k;
    var st = w.el.style; st.left = pct(w.x - aw / 2, W); st.top = pct(w.y - ah + 2 * k, H); st.width = pct(aw, W); st.height = pct(ah, H); st.zIndex = Math.round(w.y);
    if (w.petEl) { var ps = 13 * (cfg.avs || 1) * depthAt(cfg, w.py), q = w.petEl.style; q.left = pct(w.px - ps / 2, W); q.top = pct(w.py - ps, H); q.width = pct(ps, W); q.height = pct(ps, H); q.zIndex = Math.round(w.py); }
  }

  // ── The mailbox ──
  function mailPanel() {
    var mail = S.game.mail, total = mail.reduce(function (s, m) { return s + m.gold; }, 0);
    if (S.scene !== 'yard') return toast('📬 Your mailbox is in front of your house, in your yard.');
    panel('<div class="g-card"><b>📬 Your mailbox</b>' + (mail.length
      ? mail.map(function (m) { return '<div class="g-mail"><span>' + esc(m.label) + '</span><b>🪙 ' + m.gold + '</b></div>'; }).join('') +
        '<div class="g-row"><button class="g-b y" id="gClaim">Collect 🪙 ' + total + '</button></div>'
      : '<div class="g-hint">Nothing here right now. Gold from checking in and out, your screenings and the hub comes here, and so do rewards for exploring, fishing, Stress Street and the week\'s story.</div>') + '</div>');
    if ($('#gClaim')) $('#gClaim').onclick = function () {
      this.disabled = true;
      save({ claim: true }).then(function (r) { toast('🪙 You collected ' + (r.claimedGold || 0) + ' gold!'); mailPanel(); }, function () { mailPanel(); });
    };
  }
  function earnInfo() {
    var G2 = S.game.game || { visit: 10, fish: 5, brawl: 25, scene: 20 };
    panel('<div class="g-card"><b>Earn gold</b><br>' + (S.game.earn || []).map(function (e) {
      return '🪙 ' + e.gold + ' for ' + esc(e.label) + (e.note ? ' (' + esc(e.note) + ')' : e.per === 'half' ? ' (each group, once a day)' : e.per === 'week' ? ' (once a week)' : ' (once a day)');
    }).join('<br>') + '<br>🪙 ' + G2.scene + ' for playing the week\'s story (the 🎬 path on the left of your yard)<br>🪙 ' + G2.brawl + ' for clearing Stress Street at the arcade (once a week)' +
      '<br>🪙 ' + G2.visit + ' the first time you visit each place<br>🪙 ' + G2.fish + ' for each new kind of fish you catch' +
      '<div class="g-hint">It all waits in your 📬 mailbox in front of your house: collect it there. Spend it on clothes and pets in town, and things for your room and yard.</div></div>');
  }

  // ── Fishing: cast, wait for a bite, tap in time ──
  function fishIcon(id) {
    S.fishIcons = S.fishIcons || {};
    if (S.fishIcons[id] !== undefined) return S.fishIcons[id];
    var cv = null; try { cv = id === 'boot' ? G.drawn('boot') : G.drawn('fish', FISH[id][1]); } catch (e) { cv = null; }
    return (S.fishIcons[id] = cv && cv.toDataURL ? cv.toDataURL() : '');
  }
  function fishImg(id, h) { var u = fishIcon(id); return u ? '<img src="' + u + '" alt="" style="height:' + h + 'px;image-rendering:pixelated">' : '🐟'; }
  function bite(water) {
    var w = BITES[water], tot = 0, k; for (k in w) tot += w[k];
    var r = Math.random() * tot; for (k in w) { r -= w[k]; if (r <= 0) return k; }
    return 'bluegill';
  }
  function fishing(water) {
    if (S.fish) { S.fish.timers.forEach(clearTimeout); }
    var F = S.fish = { water: water, timers: [] }, scene = S.scene;
    function later(fn, ms) { F.timers.push(setTimeout(function () { if (S.fish === F && S.scene === scene && $('#gPanel')) fn(); }, ms)); }
    function done() { F.timers.forEach(clearTimeout); if (S.fish === F) S.fish = null; S.busy = false; }
    function show(h) { panel('<div class="g-card g-fish">' + h + '</div>'); }
    function again() { var b = $('#gAgain'); if (b) b.onclick = function () { fishing(water); }; var j = $('#gJ'); if (j) j.onclick = journal; }
    function gotAway() { show('<div class="big">🌊</div><div>It got away! Tap faster when you see ❗</div><div class="g-row" style="justify-content:center"><button class="g-b p" id="gAgain">Cast again</button></div>'); again(); }
    S.busy = true;
    show('<div class="big">🎣</div><div>Casting…</div><div class="g-row" style="justify-content:center"><button class="g-b" id="gStop">Stop</button></div>');
    $('#gStop').onclick = function () { done(); panel(''); };
    later(function () {
      show('<div class="big">〰️</div><div>Waiting for a bite… get ready.</div><div class="g-row" style="justify-content:center"><button class="g-b p" id="gReel">Reel in</button><button class="g-b" id="gStop">Stop</button></div>');
      $('#gStop').onclick = function () { done(); panel(''); };
      $('#gReel').onclick = function () { done(); show('<div class="big">💨</div><div>Too soon! Nothing on the line.</div><div class="g-row" style="justify-content:center"><button class="g-b p" id="gAgain">Cast again</button></div>'); again(); };
      later(function () {
        var kind = bite(water), t0 = Date.now(), caught = kind === 'boot' ? 'an old boot!' : 'a <b>' + esc(FISH[kind][0]) + '</b>!';
        show('<div class="big g-bite">❗</div><div><b>A bite! Reel it in!</b></div><div class="g-row" style="justify-content:center"><button class="g-b y" id="gReel" style="font-size:20px;padding:14px 26px">🎣 Reel in!</button></div>');
        $('#gReel').onclick = function () {
          done();
          if (Date.now() - t0 > 1500) return gotAway();
          S.busy = true;
          show('<div class="big">' + fishImg(kind, 48) + '</div><div>You caught ' + caught + '</div><div class="g-hint">Saving…</div>');
          save({ fish: kind }).then(function (r) {
            S.busy = false;
            var n = (r.stats && r.stats.fish[kind]) || 1;
            show('<div class="big">' + fishImg(kind, 48) + '</div><div>You caught ' + caught + '</div>' +
              '<div class="g-hint">' + (r.earned ? '🆕 Your first one! 🪙 ' + r.earned + ' is waiting in your mailbox.' : 'You\'ve caught ' + n + ' of these.') + '</div>' +
              '<div class="g-row" style="justify-content:center"><button class="g-b p" id="gAgain">Cast again</button><button class="g-b" id="gJ">🐟 My fish</button></div>');
            again();
          }, function () { S.busy = false; });
        };
        later(function () { done(); gotAway(); }, 1600);
      }, 1500 + Math.random() * 3500);
    }, 900);
  }
  function journal() {
    var got = S.game.stats.fish || {};
    panel('<div class="g-card"><b>🐟 My fish</b><div class="g-grid" style="margin-top:8px">' + Object.keys(FISH).map(function (k) {
      return '<div class="g-it">' + (got[k] ? fishImg(k, 36) + '<div>' + esc(FISH[k][0]) + '</div><div class="ok">× ' + got[k] + '</div>' : '<div style="font-size:30px;height:44px">❔</div>???') + '</div>';
    }).join('') + '</div><div class="g-hint">Goldfish and koi live in the plaza fountain; the rest in the pond by the dock, in the lower town.</div></div>');
  }

  // ── The shops in town: clothes (Fern) and pets, hats and glasses (Hazel). Try on, buy, wear. ──
  function shopPanel(store) {
    var K = KEEPERS[store], tab = S.shopTab && K.slots.some(function (s) { return s[0] === S.shopTab; }) ? S.shopTab : K.slots[0][0];
    S.shopTab = tab;
    var list = cat().items.filter(function (i) { return i.slot === tab && i.price && shows(i); });
    var sel = item(S.shopSel) && item(S.shopSel).slot === tab ? S.shopSel : '';
    var me = S.game.avatar, wearing = me[tab] || '';
    var p = panel('<div class="g-card"><b>' + esc(K.name) + '</b>: “' + esc(K.say) + '”' +
      '<div class="g-tabs">' + K.slots.map(function (s) { return '<button class="g-b' + (s[0] === tab ? ' on' : '') + '" data-stab="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
      (sel ? '<div class="g-av" style="min-height:150px"><img id="gTry" alt="Trying it on" style="height:140px"></div>' : '') +
      (sel ? '<div class="g-row"><b style="flex:1;align-self:center">' + esc(item(sel).name) + '</b>' +
        (owns(sel) ? (wearing === sel ? '<button class="g-b" id="gOff">Take it off</button>' : '<button class="g-b p" id="gWear">' + (tab === 'pet' ? 'Take it home' : 'Wear it') + '</button>')
          : '<button class="g-b y" id="gBuy">Buy · 🪙 ' + item(sel).price + '</button>') + '</div>' : '<div class="g-hint">Tap something to try it on.</div>') +
      '<div class="g-grid">' + list.map(function (i) {
        return '<button class="g-it' + (i.id === sel ? ' on' : '') + '" data-sitem="' + esc(i.id) + '">' + (tab === 'pet' ? '<img data-pet="' + esc(i.id) + '" alt="">' : '') + esc(i.name) +
          (owns(i.id) ? '<div class="ok">' + (wearing === i.id ? 'Wearing' : 'Yours') + '</div>' : '<div class="pr">🪙' + i.price + '</div>') + '</button>';
      }).join('') + '</div><div class="g-hint">Change the colours of what you own in 👤 My character.</div></div>');
    if (!p) return;
    $$('img[data-pet]', p).forEach(function (im) { var a = copy(me); a.pet = im.dataset.pet; G.petCanvas(a).then(function (cv) { if (cv) im.src = url(cv); }); });
    $$('[data-stab]', p).forEach(function (b) { b.onclick = function () { S.shopTab = b.dataset.stab; S.shopSel = ''; shopPanel(store); }; });
    $$('[data-sitem]', p).forEach(function (b) { b.onclick = function () { S.shopSel = b.dataset.sitem; shopPanel(store); }; });
    if (sel) {
      var a = copy(me); a[tab] = sel;
      (tab === 'pet' ? G.petCanvas(a) : G.avatarCanvas(a, 'big', { light: 'none', view: 'front' })).then(function (cv) { var im = $('#gTry'); if (im && cv) im.src = url(cv); });
    }
    function wear(v, msg) { var a2 = copy(me); a2[tab] = v; return save({ avatar: a2 }).then(function () { if (msg) toast(msg); go(S.scene, 'stay-shop'); }, function () { shopPanel(store); }); }
    if ($('#gWear')) $('#gWear').onclick = function () { this.disabled = true; wear(sel, tab === 'pet' ? '🐾 ' + item(sel).name + ' is coming with you!' : '👕 Looking good!'); };
    if ($('#gOff')) $('#gOff').onclick = function () { this.disabled = true; var base = cat().base[tab]; wear(tab === 'hat' || tab === 'pet' ? '' : tab === 'glasses' ? 'none' : (base && base[0]) || ''); };
    if ($('#gBuy')) $('#gBuy').onclick = function () {
      var it = item(sel);
      if (S.game.gold < it.price) return toast('You need ' + (it.price - S.game.gold) + ' more gold for ' + it.name + '. Collect your 📬 mailbox at home, or earn more on the hub!');
      if (!window.confirm('Buy ' + it.name + ' for ' + it.price + ' gold?')) return;
      this.disabled = true;
      var a2 = copy(me); a2[tab] = sel;
      save({ buy: sel, avatar: a2 }).then(function () { toast('🛍️ You bought ' + it.name + '!'); go(S.scene, 'stay-shop'); }, function () { shopPanel(store); });
    };
  }

  // ── The arcade: Stress Street (the staff game's AppArcade, fetched only when someone plays) ──
  /** Calls the art and the arcade make (A.api in the staff game), answered here. */
  function route(fn, p) {
    if (fn === 'appTownArt') {
      var key = p && p.key;
      if (key === 'sprites') return (S.brSprites = S.brSprites || getJson(O.base + 'town/brsprites.json')).then(function (all) {
        var out = {}; (p.names || []).forEach(function (n) { if (all[n]) out[n] = all[n]; }); return { sprites: out };
      }).catch(function () { return { sprites: {} }; });
      if (key === 'brmain' || key === 'bralley') return Promise.resolve({ url: O.base + 'town/' + key + '.webp' });
      return Promise.resolve({ url: '', fronts: [], sprites: {} });
    }
    if (fn === 'appSocialBrawlDone') {
      return save({ brawl: { score: p.score, cleared: !!p.cleared } }).then(function (r) {
        if (r.brawlGold) toast('🕹️ Stress Street cleared! 🪙 ' + r.brawlGold + ' is waiting in your mailbox.');
        return { best: r.best, newBest: r.newBest, gold: r.brawlGold || 0, board: [{ name: 'Your best', best: r.best }] };
      });
    }
    return Promise.resolve({});
  }
  function arcadeCode() {
    if (window.RDArcadeInstall) return Promise.resolve();
    return S.arcadeAsked || (S.arcadeAsked = fetch(O.base + 'arcade.js', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('The arcade didn\'t load.'); return r.text(); }).then(function (t) {
      var sc = document.createElement('script'); sc.textContent = t; document.body.appendChild(sc);
      if (!window.RDArcadeInstall) throw new Error('The arcade didn\'t load.');
    }).catch(function (e) { S.arcadeAsked = null; throw e; }));
  }
  function arcadePanel() {
    var wk = S.game.week || {}, G2 = S.game.game || { brawl: 25 };
    panel('<div class="g-card"><b>🕹️ Stress Street</b><div class="g-hint">The day\'s stressors are loose: sticky notes, paperwork piles, burnout clouds and, at the end of the block, The Inbox. ' +
      'Punch, jump, and take a deep breath when your calm meter is full. On a phone, use the buttons on the screen.</div>' +
      '<div>Your best: <b>' + (S.game.stats.best || 0).toLocaleString() + '</b> · ' + (wk.brawl ? 'this week\'s 🪙 earned' : 'clear it this week for 🪙 ' + G2.brawl) + '</div>' +
      '<div class="g-row"><button class="g-b p" id="gPlay">▶ Play</button></div><div class="g-hint" id="gArc"></div>' +
      '<div class="g-hint" style="font-size:12px">The Old Works backdrop: "Industrial Parallax Background" by Luis Zuno (@ansimuz), CC0.</div></div>');
    $('#gPlay').onclick = function () {
      var b = this; b.disabled = true; $('#gArc').textContent = 'Plugging in the cabinet…';
      arcadeCode().then(function () {
        var K = { A: { api: route, modal: function () { return document.createElement('div'); }, closeModal: function () {}, toast: toast },
          $: function (s, r) { return (r || document).querySelector(s); }, $$: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
          esc: esc, store: G.store, avatarPix: G.avatarPix, avatarCanvas: G.avatarCanvas, posesFor: G.posesFor, drawn: G.drawn, canvas: G.canvas, shade: G.shade, Snd: G.Snd };
        S.arcade = S.arcade || window.RDArcadeInstall(K);
        b.disabled = false; $('#gArc').textContent = '';
        S.arcade.brawlStart({ name: S.game.first, avatar: S.game.avatar }, null);
      }).catch(function (e) { b.disabled = false; $('#gArc').textContent = '⚠️ ' + e.message; });
    };
  }

  // ── Theraquest: the adventure (game/adventure.html, in a frame). During program hours it opens only once the client has checked in. ──
  /** During program hours it needs a check-in first; the clock runs on from when the game loaded. */
  function advOpen() {
    var a = S.game.advDay; if (!a) return !!S.game.adventure;
    var t = a.now + (Date.now() - S.gameAt) / 60000;
    return a.checked || !a.group || t < a.from || t >= a.to;
  }
  function adventurePanel() {
    if (!advOpen()) {
      return panel('<div class="g-card"><b>⚔️ Emberfall</b><div class="g-hint">🔒 From 8:00 am to 3:30 pm on group days, this opens after you check in. ' +
        'Check in from the hub, then come back and head out the right side of your yard. After 3:30 it\'s open to everyone.</div><div class="g-row"><button class="g-b" id="gAdvX">OK</button></div></div>'), $('#gAdvX').onclick = function () { panel(''); };
    }
    panel('<div class="g-card"><b>⚔️ Emberfall</b><div class="g-hint">Make your own character, like a tabletop character sheet, and set out with a lantern. ' +
      'East of the bridge, a whole town has gone dark. Find companions on the way, and learn to call on other keepers so their characters can fight beside you. Save anywhere with 💾.</div>' +
      '<div class="g-row"><button class="g-b p" id="gAdv">▶ Play</button></div></div>');
    $('#gAdv').onclick = playAdventure;
  }
  function onAdvMsg(e) {
    var fr = $('#gAdvF'); if (!fr || e.source !== fr.contentWindow || !e.data) return;
    var to = function (m) { if (fr.contentWindow) fr.contentWindow.postMessage(m, '*'); };
    if (e.data.rdAdv === 'ready') return advLoad(String(e.data.dev || ''), function (cloud) { to({ rdAdv: 'start', name: S.game.guide ? '' : S.game.first, guide: S.game.guide ? { avatar: S.game.avatar || null } : null, staff: S.game.staff ? { avatar: S.game.avatar || null } : null, direct: !!O.direct, code: O.code, inbox: S.game.advInbox || null, cloud: cloud }); });
    if (e.data.rdAdv === 'save' && typeof e.data.save === 'string') return advKeep(e.data);
    if (e.data.rdAdv === 'close') { advPush(); outOfAdventure(); }
    // Their character sheet (for friends who have their party code), and a friend's character joining them.
    if (e.data.rdAdv === 'hero' && e.data.hero) O.call('ciGameSave', { site: O.site, code: O.code, hero: e.data.hero }).then(function () { to({ rdAdv: 'heroSaved' }); }, function () { /* next save */ });
    // Calling on other keepers: the adventure asks, the script answers (other characters only, never a code or a name)
    if (e.data.rdAdv === 'api' && e.data.adv) O.call('ciGameSave', { site: O.site, code: O.code, adv: e.data.adv })
      .then(function (r) { if (r.adv && r.adv.inbox) S.game.advInbox = r.adv.inbox; to({ rdAdv: 'apiR', id: e.data.id, r: r.adv || {} }); }, function (er) { to({ rdAdv: 'apiR', id: e.data.id, error: er.message }); });
  }
  // Theraquest fills the phone: the frame covers the whole screen, and full screen is asked for (Play is a tap, so the
  // browser allows it; where it can't, like an iPhone, the frame still covers everything). The game's menu has Quit.
  function fsOff() {
    var d = document; try { if (d.fullscreenElement) d.exitFullscreen(); else if (d.webkitFullscreenElement) d.webkitExitFullscreen(); } catch (e) { /* fine */ }
    d.documentElement.classList.remove('g-advfs');
  }
  function fsOn(el) {
    document.documentElement.classList.add('g-advfs');
    if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) return;      // a computer: it fills the window already
    try { var f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) { var r = f.call(el, { navigationUI: 'hide' }); if (r && r.catch) r.catch(function () { /* covered anyway */ }); } } catch (e) { /* covered anyway */ }
  }
  // Theraquest's save: each one the adventure makes comes here and goes up to our side, at most every 45 seconds (right
  // away for 💾 Save, on leaving, and when the phone is put away). Kept here rather than in the adventure's frame, so the
  // last one still goes up after it closes.
  var ADV = { rev: 0, code: '', dev: '', next: null, busy: false, at: 0, timer: 0, due: 0, soon: false }, ADV_EVERY = 45000;
  function advTell(m) { var fr = $('#gAdvF'); if (fr && fr.contentWindow) fr.contentWindow.postMessage(m, '*'); }
  function advLoad(dev, then) {
    ADV.dev = dev;
    if (ADV.busy || ADV.next) { advPush(); return setTimeout(function () { if (!ADV.busy) ADV.next = null; advLoad(dev, then); }, 700); }     // the last one is still going up
    O.call('ciAdvLoad', { site: O.site, code: O.code, dev: dev }).then(function (r) { ADV.rev = r.rev; ADV.code = O.code; then(r); }, function () { ADV.code = O.code; then(null); });
  }
  /** Send in this long, or sooner if a send is already due sooner. */
  function advIn(ms) {
    var due = Date.now() + ms; if (ADV.timer && ADV.due <= due) return;
    clearTimeout(ADV.timer); ADV.due = due; ADV.timer = setTimeout(advPush, ms);
  }
  function advKeep(m) {
    if (m.rev !== undefined) ADV.rev = m.rev;
    ADV.next = { save: m.save, site: O.site, code: O.code, keep: !!m.keep || !!(ADV.next && ADV.next.keep) };
    advIn(m.now ? 0 : Math.max(0, ADV.at + ADV_EVERY - Date.now()));
  }
  function advPush(bg) {
    clearTimeout(ADV.timer); ADV.timer = 0; if (ADV.busy) { ADV.soon = !!ADV.next; return; } if (!ADV.next) return;
    var n = ADV.next; ADV.next = null; ADV.busy = true; ADV.at = Date.now();
    O.call('ciAdvSave', { site: n.site, code: n.code, dev: ADV.dev, rev: ADV.rev, save: n.save, keep: n.keep }, undefined, bg === true).then(function (r) {
      ADV.busy = false;
      if (r.newer) { ADV.next = null; return advTell({ rdAdv: 'newer' }); }
      if (r.conflict) { ADV.next = null; return advTell({ rdAdv: 'conflict', save: r.save, rev: r.rev }); }
      ADV.rev = r.rev; if (r.inbox) S.game.advInbox = r.inbox; advTell({ rdAdv: 'synced', save: n.save, rev: r.rev, inbox: r.inbox || null });
      if (ADV.next) advIn(ADV.soon || !$('#gAdvF') ? 0 : ADV_EVERY); ADV.soon = false;
    }, function () {
      ADV.busy = false; if (!ADV.next) ADV.next = n; else ADV.next.keep = ADV.next.keep || n.keep;
      advTell({ rdAdv: 'offline' }); ADV.soon = false; advIn(ADV_EVERY);
    });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) setTimeout(function () { advPush(true); }, 50); });      // (the adventure saves first)
  window.addEventListener('pagehide', function () { advPush(true); });
  function outOfAdventure() { if (!O.direct) return go('yard', 'adventure'); stop(); if (O.onClose) O.onClose(); }
  function leaveAdventure() { advTell({ rdAdv: 'leave' }); setTimeout(function () { advPush(); outOfAdventure(); }, 80); }
  function playAdventure() {
    page('⚔️ Emberfall', '<iframe class="g-story g-adv" id="gAdvF" title="Emberfall" allow="fullscreen" src="' + O.base + 'adventure.html"></iframe>', O.direct ? '<button class="g-b" id="gHome">✕ Close</button>' : '<button class="g-b" id="gHome" aria-label="Back to my yard">⬅ Yard</button>');
    S.screen = 'adventure';
    O.root.className = 'g-wrap story';
    $('#gHome').onclick = leaveAdventure; $('#gAdvF').onload = function () { try { this.contentWindow.focus(); } catch (e) { /* fine */ } };      // so the keyboard works straight away
    window.addEventListener('message', onAdvMsg);
    fsOn(O.root);
  }

  // ── The week's story: the path on the left of the yard. A cutscene (game/scenes) played in a frame. ──
  function sceneList() { return S.scenes ? Promise.resolve(S.scenes) : getJson(O.base + 'scenes/scenes.json').then(function (l) { return (S.scenes = l); }); }
  function onStoryMsg(e) {
    var fr = $('#gStory'); if (!fr || e.source !== fr.contentWindow || !e.data) return;
    if (e.data.rdScene === 'close') return go('yard', 'story');
    if (e.data.rdScene === 'complete' && !S.storyDone) {
      S.storyDone = true;
      save({ scene: S.story.id }).then(function (r) {
        var msg = r.sceneGold ? '🎬 Story complete! 🪙 ' + r.sceneGold + ' is waiting in your mailbox.' : '🎬 Story complete! (This week\'s story gold is already yours.)';
        if (r.gift && item(r.gift)) msg += ' 🎁 ' + item(r.gift).name + ' is yours: put it up in your room with ✏️ Decorate.';
        toast(msg);
      }, function () { S.storyDone = false; });
    }
  }
  function story() {
    S.scene = 'story'; S.back = 'yard'; S.storyDone = false; S.screen = 'intro';
    loading('Walking down the story path…');
    sceneList().then(function (list) {
      var t = today(), sc = list.filter(function (s) { return s.from <= t; })[0];
      if (!sc) {
        page('The story path', '<div class="g-card">No story yet this week. Come back soon!</div><button class="g-b" id="gHome">⬅ Back to my yard</button>');
        $('#gHome').onclick = function () { go('yard', 'story'); };
        return;
      }
      S.story = sc;
      var done = S.game.week && S.game.week.scene, gold = (S.game.game || {}).scene || 20;
      page('🎬 The story path', '<div class="g-card g-intro"><div class="g-intro-ic">🎬</div><div class="g-intro-k">This week\'s story</div><h2>' + esc(sc.title) + '</h2>' +
        (sc.blurb ? '<p>📍 ' + esc(sc.blurb) + '</p>' : '') +
        '<p>A short story you play through by choosing what happens next. It takes a few minutes, and you can leave any time with the ⬅ Yard button.</p>' +
        '<p class="g-intro-gold">' + (done ? '✅ You\'ve already earned this week\'s 🪙 ' + gold + '. You can play it again just for fun.' : '🪙 Finish it to earn ' + gold + ' gold. It goes to your 📬 mailbox.') + '</p>' +
        '<div class="g-row"><button class="g-b y" id="gStart">▶ Start the story</button><button class="g-b" id="gHome">⬅ Back to my yard</button></div></div>');
      $('#gHome').onclick = function () { go('yard', 'story'); };
      $('#gStart').onclick = function () { playStory(sc); };
      visit('story');
    }).catch(function (e) { fail(e.message); });
  }
  function playStory(sc) {
    S.screen = 'story';
    {
      page('🎬 ' + sc.title, '<iframe class="g-story" id="gStory" title="' + esc(sc.title) + '" src="' + O.base + 'scenes/' + encodeURI(sc.file) + '"></iframe>', '<button class="g-b" id="gHome" aria-label="Back to my yard">⬅ Yard</button>');
      O.root.className = 'g-wrap story';
      $('#gHome').onclick = function () { go('yard', 'story'); };
      window.addEventListener('message', onStoryMsg);
    }
  }

  // ── The yard: the painted plot, the house on its lot, and the client's yard decorations ──
  function yardLayers() {
    var y = S.game.yard || {}, items = (y.items || []).slice();
    return Promise.all([G.houseCanvas({ style: y.style, roofColor: y.roofColor, fence: y.fence })].concat(items.map(function (it) { return G.yardCanvas(it.id); }))).then(function (c) {
      var W = PLACES.yard.w, H = PLACES.yard.h, T = G.TILE;
      var h = layer(url(c[0]), LOT.x, LOT.y, 8 * T, 7 * T, DOOR.y - 2, W, H);
      items.forEach(function (it, i) { var cv = c[i + 1]; if (cv) h += layer(url(cv), it.x - cv.width / 2, it.y - cv.height, cv.width, cv.height, it.y, W, H); });
      return h;
    });
  }
  function thumbs(list, sel) {
    return '<div class="g-grid">' + list.map(function (x) {
      return '<button class="g-it' + (x.id === sel ? ' on' : '') + '" data-pick="' + esc(x.id) + '"><img data-th="' + esc(x.id) + '" data-kind="' + (x.kind || '') + '" alt="">' +
        esc(x.name) + (x.id !== 'none' && !owns(x.id) ? '<div class="pr">🪙' + item(x.id).price + '</div>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function fillThumbs(root) {
    $$('img[data-th]', root).forEach(function (im) {
      var id = im.dataset.th; if (id === 'none') { im.style.visibility = 'hidden'; return; }
      (im.dataset.kind === 'yard' ? G.yardCanvas(id) : G.decorCanvas(id)).then(function (cv) { if (cv) im.src = url(cv); else im.style.visibility = 'hidden'; });
    });
  }
  /** Buys (asking first) if it isn't owned, then runs then(). */
  function getIt(id, then) {
    if (id === 'none' || owns(id)) return then();
    var it = item(id);
    if (S.game.gold < it.price) return toast('You need ' + (it.price - S.game.gold) + ' more gold for ' + it.name + '. Collect your 📬 mailbox, or earn more on the hub!');
    if (!window.confirm('Buy ' + it.name + ' for ' + it.price + ' gold?')) return;
    save({ buy: id }).then(function () { toast('🛍️ You bought ' + it.name + '!'); then(); }, function () { /* told */ });
  }
  function stageXY(e, W, H) { var b = $('#gIn').getBoundingClientRect(); return [(e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H]; }
  function yardDeco() {
    var y = S.edit = copy(S.game.yard || {}); y.items = y.items || [];
    S.mode = 'yard'; S.sel = S.sel || '';
    var stage = $('#gStage'), inner = $('#gIn'), W = PLACES.yard.w, H = PLACES.yard.h;
    function draw() {
      var list = cat().items.filter(function (i) { return i.slot === 'yard' && shows(i); }).map(function (i) { return { id: i.id, name: i.name, kind: 'yard' }; });
      var fences = [{ id: 'none', name: 'No fence' }].concat(cat().items.filter(function (i) { return i.slot === 'fence'; }).map(function (i) { return { id: i.id, name: i.name }; }));
      panel('<div class="g-card"><b>Decorate your yard</b><div class="g-hint">' + (S.sel === '-' ? 'Tap something in the yard to take it away.' : S.sel ? 'Tap the yard to put ' + esc(item(S.sel).name) + ' there. Tap again for another.' : 'Pick something, then tap the yard where it goes.') + '</div>' +
        thumbs(list, S.sel) + '<div class="g-row"><button class="g-b' + (S.sel === '-' ? ' y' : '') + '" id="gDel">🧹 Take things away</button></div>' +
        '<div class="g-hint">House</div><div class="g-row">' + ['red', 'orange'].map(function (s) { return '<button class="g-b' + ((y.style || 'red') === s ? ' y' : '') + '" data-style="' + s + '">' + (s === 'red' ? 'Red roof' : 'Orange roof') + '</button>'; }).join('') + '</div>' +
        '<div class="g-hint">Fence</div><div class="g-row">' + fences.map(function (f) { return '<button class="g-b' + ((y.fence || 'none') === f.id ? ' y' : '') + '" data-fence="' + f.id + '">' + esc(f.name) + price(f.id) + '</button>'; }).join('') + '</div>' +
        '<div class="g-row"><button class="g-b p" id="gDone">Save</button><button class="g-b" id="gCancel">Cancel</button></div></div>');
      fillThumbs($('#gPanel'));
      $$('[data-pick]', $('#gPanel')).forEach(function (b) { b.onclick = function () { var id = b.dataset.pick; getIt(id, function () { S.sel = id; draw(); }); }; });
      $('#gDel').onclick = function () { S.sel = S.sel === '-' ? '' : '-'; draw(); };
      $$('[data-style]').forEach(function (b) { b.onclick = function () { y.style = b.dataset.style; redraw(); }; });
      $$('[data-fence]').forEach(function (b) { b.onclick = function () { var id = b.dataset.fence; getIt(id, function () { y.fence = id === 'none' ? '' : id; redraw(); }); }; });
      $('#gDone').onclick = function () { this.disabled = true; save({ yard: y }).then(function () { S.sel = ''; toast('🏡 Yard saved!'); go('yard', 'stay'); }, function () { draw(); }); };
      $('#gCancel').onclick = function () { S.sel = ''; go('yard', 'stay'); };
    }
    function redraw() {
      var keep = S.game.yard; S.game.yard = y;
      yardLayers().then(function (h) {
        S.game.yard = keep;
        $$('img:not(.bg):not(.g-actor)', inner).forEach(function (im) { im.remove(); });
        inner.insertAdjacentHTML('beforeend', h);
        draw();
      });
    }
    stage.onclick = function (e) {
      var q = stageXY(e, W, H), x = Math.round(q[0]), yy = Math.round(q[1]);
      if (!S.sel) return;
      if (S.sel === '-') {
        var best = -1, bd = 1e9;
        y.items.forEach(function (it, i) { var s = G.yardSize(it.id), d = Math.abs(it.x - x) + Math.abs(it.y - s[1] / 2 - yy); if (d < bd && d < Math.max(20, s[0])) { bd = d; best = i; } });
        if (best !== -1) { y.items.splice(best, 1); redraw(); }
        return;
      }
      if (y.items.length >= 24) return toast('Your yard is full (24 things). Take something away first.');
      if (x > LOT.x && x < LOT.x + 128 && yy > LOT.y && yy < LOT.y + 112 && !(yy > DOOR.y + 8)) return toast('That spot is your house. Try somewhere on the grass.');
      y.items.push({ id: S.sel, x: x, y: Math.max(16, yy) });
      redraw();
    };
    draw();
  }

  // ── The room: walls, floor, two windows, and the staff game's decorations in their slots ──
  var ROOM_SLOTS = [['window', 'Left window'], ['window2', 'Right window'], ['wallLeft', 'Wall (left)'], ['wallRight', 'Wall (right)'],
    ['floorLeft', 'Floor (left)'], ['floorRight', 'Floor (right)'], ['seat', 'Seat'], ['rug', 'Rug']];
  function roomDeco() {
    var r = S.edit = copy(S.game.room || {}); r.pos = r.pos || {};
    S.mode = 'room'; S.sel = S.sel || 'floorLeft';
    var stage = $('#gStage'), inner = $('#gIn'), B = cat().base;
    function forSlot(slot) {
      var place = slot === 'window2' ? 'window' : slot;
      return [{ id: 'none', name: slot.indexOf('window') === 0 ? 'No window' : 'Nothing' }].concat(cat().items.filter(function (i) {
        return i.slot === 'decor' && shows(i) && (i.place || []).indexOf(place) !== -1;
      }).map(function (i) { return { id: i.id, name: i.name }; }));
    }
    function cur(slot) { var v = r[slot]; return slot.indexOf('window') === 0 ? (v === undefined ? 'window-basic' : v || 'none') : v || 'none'; }
    function sw(key, list) {
      return '<div class="g-sw">' + list.map(function (c) { return '<span class="' + ((r[key] || '').toLowerCase() === c.toLowerCase() ? 'on' : '') + '" style="background:' + esc(c) + '" data-rc="' + key + '" data-v="' + esc(c) + '" role="button" aria-label="Colour ' + esc(c) + '"></span>'; }).join('') +
        '<label><input type="color" data-rany="' + key + '" value="' + (/^#[0-9a-f]{6}$/i.test(r[key] || '') ? r[key] : '#888888') + '"> Any</label></div>';
    }
    function draw() {
      var walls = cat().items.filter(function (i) { return i.slot === 'wall'; }), floors = cat().items.filter(function (i) { return i.slot === 'floor'; });
      var sel = S.sel, extra = sel === 'rug' && r.rug ? '<div class="g-hint">Rug colour</div>' + sw('rugColor', B.color) : sel === 'seat' && r.seat ? '<div class="g-hint">Seat colour</div>' + sw('seatColor', B.color) : '';
      panel('<div class="g-card"><b>Decorate your room</b>' +
        '<div class="g-tabs">' + ROOM_SLOTS.map(function (s) { return '<button class="g-b' + (s[0] === sel ? ' on' : '') + '" data-slot="' + s[0] + '">' + s[1] + '</button>'; }).join('') +
        '<button class="g-b' + (sel === 'walls' ? ' on' : '') + '" data-slot="walls">Walls & floor</button></div>' +
        (sel === 'walls'
          ? '<div class="g-hint">Walls</div><div class="g-row">' + walls.map(function (i) { return '<button class="g-b' + ((r.wall || 'wall-plaster') === i.id ? ' y' : '') + '" data-wall="' + i.id + '">' + esc(i.name) + '</button>'; }).join('') + '</div>' +
            sw('wallColor', B.color) + '<div class="g-hint">Floor</div><div class="g-row">' + floors.map(function (i) { return '<button class="g-b' + ((r.floor || 'floor-wood') === i.id ? ' y' : '') + '" data-floor="' + i.id + '">' + esc(i.name) + '</button>'; }).join('') + '</div>' + sw('floorColor', B.color)
          : '<div class="g-hint">' + (cur(sel) !== 'none' ? 'Tap the room to move it. ' : '') + 'Pick what goes here:</div>' + thumbs(forSlot(sel), cur(sel)) + extra) +
        '<div class="g-row"><button class="g-b p" id="gDone">Save</button><button class="g-b" id="gCancel">Cancel</button></div></div>');
      fillThumbs($('#gPanel'));
      var on = $('#gPanel .g-tabs .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 30;
      $$('[data-slot]').forEach(function (b) { b.onclick = function () { S.sel = b.dataset.slot; draw(); }; });
      $$('[data-pick]', $('#gPanel')).forEach(function (b) {
        b.onclick = function () { var id = b.dataset.pick; getIt(id, function () { r[sel] = id === 'none' ? (sel.indexOf('window') === 0 ? 'none' : '') : id; delete r.pos[sel]; redraw(); }); };
      });
      $$('[data-wall]').forEach(function (b) { b.onclick = function () { r.wall = b.dataset.wall; redraw(); }; });
      $$('[data-floor]').forEach(function (b) { b.onclick = function () { r.floor = b.dataset.floor; redraw(); }; });
      $$('[data-rc]').forEach(function (b) { b.onclick = function () { r[b.dataset.rc] = b.dataset.v; redraw(); }; });
      $$('[data-rany]').forEach(function (inp) { inp.onchange = function () { r[inp.dataset.rany] = inp.value; redraw(); }; });
      $('#gDone').onclick = function () { this.disabled = true; save({ room: r }).then(function () { toast('🛋️ Room saved!'); go('room', 'stay'); }, function () { draw(); }); };
      $('#gCancel').onclick = function () { go('room', 'stay'); };
    }
    function redraw() {
      G.roomCanvas(r, 'roomdraft').then(function (cv) {
        $('.bg', inner).src = url(cv);
        $$('img:not(.bg):not(.g-actor)', inner).forEach(function (im) { im.remove(); });
        draw();
      });
    }
    stage.onclick = function (e) {
      var sel = S.sel, id = sel === 'walls' ? '' : cur(sel);
      if (!id || id === 'none') return;
      var q = stageXY(e, 192, 144), x = q[0], y = q[1];
      var s = sel.indexOf('window') === 0 ? [32, 32] : G.decorSize(id), p = G.clampOfficePos(id, sel === 'window2' ? 'window' : sel, x - s[0] / 2, y - s[1] / 2);
      if (p) { r.pos[sel] = p; redraw(); }
    };
    redraw();
  }

  // ── The phone's back button (the hub calls this): one step back; false at the start (the hub closes the game) ──
  var UP = { clothing: 'market', pets: 'market', market: 'plaza', arcade: 'lower', lower: 'plaza', plaza: 'yard', room: 'yard', yard: 'office' };
  function back() {
    if (!S || !S.game) return false;
    var cs = document.querySelector('.cutscene.brawl');
    if (cs) { var x = cs.querySelector('.br-x'); if (x) x.click(); else cs.remove(); return true; }   // Stress Street: its own quit
    if (S.screen === 'create') return false;                       // making a character the first time: back to the hub
    if (S.screen === 'editor') { go(S.back || 'office', 'stay'); return true; }
    if (S.screen === 'story') { story(); return true; }            // the story: back to its intro
    if (S.screen === 'adventure') { leaveAdventure(); return true; }
    if (S.scene === 'story') { go('yard', 'story'); return true; }
    if (S.mode) { var m = S.mode; S.sel = ''; go(m, 'stay'); return true; }   // decorating: as Cancel
    var p = document.getElementById('gPanel');
    if (p && p.innerHTML) {                                         // a panel (the mailbox, a shop, fishing…): closed
      if (S.fish) { S.fish.timers.forEach(clearTimeout); S.fish = null; S.busy = false; }
      p.innerHTML = ''; return true;
    }
    if (UP[S.scene]) { go(UP[S.scene], S.scene); return true; }
    return false;                                                   // the office: back to the hub
  }

  window.RDGame = { start: start, stop: stop, back: back, peek: function () { return S; } };   // peek: for the browser tests
})();
