/* RDR Client Hub game: the 🎮 button on the hub. Loaded only when that button is pressed, after game/art.js (the
 * staff game's characters, rooms, decorations and houses; see dev/build-client-game.js).
 *
 * Make a character first. Then: the therapist's office (as they decorated it in the staff game, with their character
 * at the desk) → its bottom door → the client's own yard (the painted plot, the neighborhood house top right) → the
 * house's door → the client's own room (an office without a desk, two windows on the back wall). Gold from the hub buys
 * clothes, pets, room and yard decorations. Saved per code by the check-in script (ciGame, ciGameSave).
 *
 * Shows nothing about anyone but the client and their own therapist's office. Plain ES5 for older phones. */
(function () {
  'use strict';
  var G = null, O = null, S = null;
  var SIZE = { office: [192, 144], room: [192, 144], yard: [256, 192] };
  var DEFAULT_OFFICE = { wall: 'wall-plaster', floor: 'floor-wood', wallColor: '#e9dccb', floorColor: '#9b6b4a', window: 'window-basic', desk: 'desk-basic' };
  // The client's yard: the house's lot (8×7 tiles) top right; its door; the path at the top to the therapist's office.
  var LOT = { x: 124, y: 6 }, DOOR = { x: 180, y: 102 }, PATH = { x: 86, y: 6 };
  var SPEED = 70;   // room pixels a second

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

  var CSS = '.g-wrap{position:fixed;inset:0;z-index:50;background:#1d2a33;color:#fff;display:flex;flex-direction:column;font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;overflow:auto}' +
    '.g-top{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#14202a;position:sticky;top:0;z-index:5}' +
    '.g-top .t{flex:1;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.g-gold{background:#ffd54a;color:#4a3500;font-weight:800;border-radius:14px;padding:3px 10px}' +
    '.g-b{font:inherit;font-weight:600;border:0;border-radius:10px;padding:9px 12px;background:#2f4757;color:#fff;cursor:pointer}.g-b.p{background:#3a8f5c}.g-b.y{background:#ffd54a;color:#4a3500}.g-b:disabled{opacity:.5}' +
    '.g-main{width:100%;max-width:640px;margin:0 auto;padding:10px 10px 40px}' +
    '.g-stage{position:relative;width:100%;overflow:hidden;border-radius:10px;background:#0d151b;touch-action:manipulation;user-select:none;-webkit-user-select:none}' +
    '.g-stage img{position:absolute;image-rendering:pixelated;pointer-events:none}.g-stage .bg{left:0;top:0;width:100%;height:100%}' +
    '.g-actor{transition:none}.g-arrow{position:absolute;transform:translate(-50%,-50%);font-size:26px;background:rgba(58,143,92,.9);border:2px solid #fff;color:#fff;border-radius:50%;width:44px;height:44px;cursor:pointer;animation:gbob 1.2s ease-in-out infinite;z-index:999}' +
    '@keyframes gbob{50%{margin-top:5px}}.g-hint{color:#b9c7d1;font-size:14px;margin:8px 2px}.g-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}' +
    '.g-card{background:#26363f;border-radius:12px;padding:12px;margin:10px 0}.g-load{text-align:center;padding:60px 20px}.g-bar{height:10px;background:#2f4757;border-radius:6px;overflow:hidden;margin:16px auto;max-width:320px}' +
    '.g-bar i{display:block;height:100%;width:30%;background:#ffd54a;animation:gload 1.4s ease-in-out infinite}@keyframes gload{0%{margin-left:-30%}100%{margin-left:100%}}' +
    '.g-av{display:flex;justify-content:center;align-items:flex-end;min-height:190px;background:radial-gradient(#3b5566,#26363f);border-radius:12px}.g-av img{image-rendering:pixelated;height:180px}' +
    '.g-tabs{display:flex;gap:6px;margin:10px 0;overflow:auto}.g-tabs .g-b{flex:none}.g-tabs .on{background:#ffd54a;color:#4a3500}' +
    '.g-set{display:flex;align-items:center;gap:8px;margin:8px 0}.g-set .n{width:92px;flex:none;font-size:14px;color:#b9c7d1}.g-set .v{flex:1;text-align:center;font-weight:600}' +
    '.g-sw{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.g-sw span{width:28px;height:28px;border-radius:50%;border:2px solid #26363f;cursor:pointer}.g-sw span.on{border-color:#ffd54a;box-shadow:0 0 0 2px #ffd54a}' +
    '.g-sw label{display:flex;align-items:center;gap:4px;font-size:13px;color:#b9c7d1}.g-sw input{width:34px;height:28px;border:0;padding:0;background:none}' +
    '.g-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.g-it{background:#2f4757;border-radius:10px;padding:8px 4px;text-align:center;cursor:pointer;font-size:13px;border:2px solid transparent;color:#fff;font-family:inherit}' +
    '.g-it.on{border-color:#ffd54a}.g-it img{height:44px;max-width:80px;image-rendering:pixelated;display:block;margin:0 auto 4px;object-fit:contain}.g-it .pr{color:#ffd54a;font-weight:700}' +
    // Sideways phone: the scene fits the screen's height on the left; buttons and panels scroll beside it on the right.
    '@media (orientation:landscape) and (max-height:600px){.g-top{padding:4px 10px}.g-top .g-b{padding:6px 10px}.g-main{max-width:none;padding:6px 10px 8px}' +
    '.g-scene{display:flex;gap:12px;align-items:flex-start}.g-left{flex:none;width:min(62vw,calc((100vh - 88px) * var(--ar)));width:min(62vw,calc((100dvh - 88px) * var(--ar)))}' +
    '.g-right{flex:1;min-width:0;max-height:calc(100vh - 60px);max-height:calc(100dvh - 60px);overflow:auto;-webkit-overflow-scrolling:touch}.g-left .g-hint{font-size:12px;margin:4px 2px}' +
    '.g-scene.ed .g-left{width:min(34vw,calc(100vh - 80px))}.g-av{min-height:0;height:calc(100vh - 80px);height:calc(100dvh - 80px);max-height:300px}.g-av img{height:85%}}' +
    '.g-try{background:#ffd54a;color:#4a3500;border-radius:10px;padding:10px;margin:10px 0;font-weight:600}.g-err{background:#5a2626;border-radius:8px;padding:10px;margin:10px 0}';

  function start(opts) {
    O = opts; G = window.RDGameArt;
    S = { game: null, scene: '', raf: 0, frames: null, tab: 'look', draft: null, tryOn: {}, edit: null, mode: '', sel: '' };
    if (!document.getElementById('g-css')) { var st = document.createElement('style'); st.id = 'g-css'; st.textContent = CSS; document.head.appendChild(st); }
    O.root.className = 'g-wrap';
    loading('Opening your game…');
    return O.call('ciGame', O.site, O.code).then(function (g) {
      S.game = g; gold(g.gold);
      return G.dollReady();
    }).then(function () {
      if (!S.game.avatar) { S.draft = copy(G.defaultAvatar); editor(true); }
      else go('office', 'start');
    }).catch(function (e) { fail(e.message); });
  }
  function stop() { cancelAnimationFrame(S && S.raf); if (O && O.root) { O.root.innerHTML = ''; O.root.className = ''; } }
  function gold(n) { if (typeof n === 'number') { S.game.gold = n; if (O.onGold) O.onGold(n); } var g = O.root.querySelector('.g-gold'); if (g) g.textContent = '🪙 ' + S.game.gold; }
  function top(title, extra) {
    return '<div class="g-top"><span class="t">' + esc(title) + '</span><span class="g-gold">🪙 ' + (S.game ? S.game.gold : 0) + '</span>' + (extra || '') +
      '<button class="g-b" data-g="close" aria-label="Close the game">✕</button></div>';
  }
  function page(title, body, extra) {
    cancelAnimationFrame(S.raf);
    O.root.innerHTML = top(title, extra) + '<div class="g-main">' + body + '</div>';
    $$('[data-g="close"]').forEach(function (b) { b.onclick = function () { stop(); if (O.onClose) O.onClose(); }; });
  }
  function loading(msg) { page('🎮 Game', '<div class="g-load"><div style="font-size:42px">🏡</div><div>' + esc(msg) + '</div><div class="g-bar"><i></i></div></div>'); }
  function fail(msg) { page('🎮 Game', '<div class="g-err">' + esc(msg) + '</div><button class="g-b" data-g="close">Back to the hub</button>'); }
  function save(p, then) {
    p.site = O.site; p.code = O.code;
    return O.call('ciGameSave', p).then(function (r) {
      S.game.owned = r.owned; S.game.avatar = r.avatar || S.game.avatar; S.game.room = r.room || S.game.room; S.game.yard = r.yard || S.game.yard;
      S.frames = null; gold(r.gold);
      if (then) then(r);
      return r;
    }).catch(function (e) { toast('⚠️ ' + e.message); throw e; });
  }

  // ── The character maker (the staff game's options; the shop's pieces cost gold) ──
  var TABS = [['look', 'Face & body'], ['hair', 'Hair'], ['clothes', 'Clothes'], ['extras', 'Hat, glasses & pet']];
  function shown() { var a = copy(S.draft); Object.keys(S.tryOn).forEach(function (k) { a[k] = S.tryOn[k]; }); return a; }
  function choices(key) {
    var B = cat().base, base = (B[key] || []).slice();
    if ((key === 'hat' || key === 'pet') && base.indexOf('none') === -1) base.unshift('none');
    return base.concat(cat().items.filter(function (i) { return i.slot === key && shows(i); }).map(function (i) { return i.id; }));
  }
  function editor(first) {
    var a = shown(), B = cat().base, tab = S.tab;
    function stepper(key, title) {
      var vals = choices(key), cur = a[key] || 'none', at = Math.max(0, vals.indexOf(cur));
      return '<div class="g-set"><span class="n">' + esc(title) + '</span><button class="g-b" data-step="' + key + '" data-d="-1" aria-label="Previous ' + esc(title) + '">‹</button>' +
        '<span class="v">' + esc(G.ppName(key, vals[at])) + '<span style="color:#ffd54a">' + price(vals[at]) + '</span></span>' +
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
    var trying = Object.keys(S.tryOn).filter(function (k) { return !owns(S.tryOn[k]); });
    page(first ? 'Make your character' : 'My character',
      '<div class="g-scene ed"><div class="g-left" style="--ar:1"><div class="g-av"><img id="gAv" alt="Your character"></div></div><div class="g-right">' +
      (first ? '<div class="g-card">Welcome, ' + esc(S.game.first) + '! Make your character — every look here is free. Shop pieces (with a 🪙 price) can be bought with gold you earn on the hub.</div>' : '') +
      (trying.length ? '<div class="g-try">👀 Trying on ' + trying.map(function (k) { var it = item(S.tryOn[k]); return '<b>' + esc(it.name) + '</b> <button class="g-b y" data-buy="' + esc(it.id) + '">Buy · 🪙' + it.price + '</button>'; }).join(' ') +
        ' <button class="g-b" data-tryoff="1">Take off</button></div>' : '') +
      '<div class="g-tabs">' + TABS.map(function (t) { return '<button class="g-b' + (t[0] === tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="g-card">' + body + '</div>' +
      '<div class="g-row"><button class="g-b p" id="gSave"' + (trying.length ? ' disabled' : '') + '>' + (first ? 'Create my character' : 'Save') + '</button>' +
      (first ? '' : '<button class="g-b" id="gBack">Back</button>') + '</div>' + (trying.length ? '<div class="g-hint">Buy or take off what you\'re trying on to save.</div>' : '') + '</div></div>');
    G.avatarCanvas(a, 'big', { light: 'none', view: 'front' }).then(function (cv) { var im = $('#gAv'); if (im) im.src = url(cv); });
    $$('[data-tab]').forEach(function (b) { b.onclick = function () { S.tab = b.dataset.tab; editor(first); }; });
    $$('[data-step]').forEach(function (b) {
      b.onclick = function () {
        var k = b.dataset.step, vals = choices(k), cur = shown()[k] || 'none', i = (Math.max(0, vals.indexOf(cur)) + Number(b.dataset.d) + vals.length) % vals.length, v = vals[i];
        if (owns(v) || v === 'none') { S.draft[k] = v === 'none' && (k === 'hat' || k === 'pet') ? '' : v; delete S.tryOn[k]; } else S.tryOn[k] = v;
        editor(first);
      };
    });
    $$('[data-col]').forEach(function (b) { b.onclick = function () { S.draft[b.dataset.col] = b.dataset.v; editor(first); }; });
    $$('[data-any]').forEach(function (inp) { inp.onchange = function () { S.draft[inp.dataset.any] = inp.value; editor(first); }; });
    $$('[data-tryoff]').forEach(function (b) { b.onclick = function () { S.tryOn = {}; editor(first); }; });
    $$('[data-buy]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.buy, it = item(id); b.disabled = true;
        save({ buy: id }).then(function () {
          toast('🛍️ You bought ' + it.name + '!');
          Object.keys(S.tryOn).forEach(function (k) { if (S.tryOn[k] === id) { S.draft[k] = id; delete S.tryOn[k]; } });
          editor(first);
        }, function () { b.disabled = false; });
      };
    });
    $('#gSave').onclick = function () {
      this.disabled = true; this.textContent = 'Saving…';
      save({ avatar: S.draft }).then(function () {
        if (first) toast('🎉 Your character is ready! Earn gold by checking in and out, doing your screenings, and using the hub.');
        go('office', 'start');
      }, function () { editor(first); });
    };
    if ($('#gBack')) $('#gBack').onclick = function () { S.tryOn = {}; go(S.back || 'office', 'back'); };
  }

  // ── Walking about ──
  /** The client's character frames: standing, and walking (side and front), as image URLs. */
  function frames(light) {
    var key = light + '|' + JSON.stringify(S.game.avatar);
    if (S.frames && S.frames.key === key) return Promise.resolve(S.frames);
    var a = S.game.avatar, jobs = [G.avatarCanvas(a, 'scene', { light: light, view: 'front' }), a.pet ? G.petCanvas(a) : null];
    for (var i = 1; i <= 8; i++) { jobs.push(G.avatarCanvas(a, 'scene', { light: light, view: 'side', frame: i })); jobs.push(G.avatarCanvas(a, 'scene', { light: light, view: 'front', frame: i })); }
    return Promise.all(jobs).then(function (c) {
      var f = { key: key, stand: url(c[0]), pet: url(c[1]), side: [], front: [] };
      for (var j = 0; j < 8; j++) { f.side.push(url(c[2 + j * 2])); f.front.push(url(c[3 + j * 2])); }
      return (S.frames = f);
    });
  }
  function pct(v, of) { return (v / of * 100).toFixed(3) + '%'; }
  /** A picture on the stage: x, y its top-left in room pixels, w its width; z its depth (its base). */
  function layer(src, x, y, w, h, z, W, H) {
    return '<img src="' + src + '" alt="" style="left:' + pct(x, W) + ';top:' + pct(y, H) + ';width:' + pct(w, W) + ';height:' + pct(h, H) + ';z-index:' + Math.round(z) + '">';
  }
  function arrow(x, y, go, label, W, H, ch) { return '<button class="g-arrow" data-go="' + go + '" style="left:' + pct(x, W) + ';top:' + pct(y, H) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + (ch || '⬇') + '</button>'; }

  /** Opens a place: 'office' (the therapist's), 'yard', 'room'. from: where the client came from. */
  function go(scene, from) {
    S.scene = scene; S.mode = ''; S.back = scene;
    loading(scene === 'office' ? 'Walking to the office…' : scene === 'yard' ? 'Heading outside…' : 'Going inside…');
    var light = scene === 'yard' ? 'none' : 'lamp', g = S.game;
    var bg = scene === 'office' ? G.officeUrl(g.office || DEFAULT_OFFICE, g.therapistAvatar || null)
      : scene === 'room' ? G.roomCanvas(g.room || {}, 'room').then(url)
      : Promise.resolve(O.base + 'yard.webp');
    Promise.all([bg, frames(light), scene === 'yard' ? yardLayers() : null]).then(function (r) {
      var W = SIZE[scene][0], H = SIZE[scene][1], start = arrive(scene, from);
      var fr = scene === 'yard' ? r[2] : G.fronts(scene).map(function (f) { return layer(f.src, f.x, f.y, f.w, f.h, f.y + f.h, W, H); }).join('');
      var arrows = scene === 'office' ? arrow(96, 136, 'yard', 'Out the door: to your house', W, H)
        : scene === 'room' ? arrow(96, 136, 'yard', 'Out to your yard', W, H)
        : arrow(PATH.x, 13, 'office', 'Up the path: ' + therapistOffice(), W, H, '⬆') + arrow(DOOR.x, DOOR.y - 22, 'room', 'Into your house', W, H, '🚪');
      var title = scene === 'office' ? therapistOffice() : scene === 'yard' ? S.game.first + '\'s yard' : S.game.first + '\'s room';
      var hint = scene === 'office' ? 'Tap the floor to walk. The green arrow by the door goes out to your house and yard.'
        : scene === 'yard' ? 'Tap to walk. The door goes into your house; the path at the top goes back to ' + (S.game.therapist ? S.game.therapist + '\'s office.' : 'your therapist\'s office.')
        : 'Your own room. Tap ✏️ Decorate to change it; the arrow goes back outside.';
      page(title, '<div class="g-scene"><div class="g-left" style="--ar:' + (W / H).toFixed(4) + '"><div class="g-stage" id="gStage" style="aspect-ratio:' + W + '/' + H + '"><img class="bg" src="' + r[0] + '" alt="">' + fr +
        '<img class="g-actor" id="gPet" alt="" style="display:none"><img class="g-actor" id="gMe" alt="">' + arrows + '</div>' +
        '<div class="g-hint">' + esc(hint) + '</div></div><div class="g-right">' +
        '<div class="g-row"><button class="g-b" data-g="me">👤 My character</button>' + (scene === 'office' ? '' : '<button class="g-b y" data-g="deco">✏️ Decorate</button>') +
        '<button class="g-b" data-g="earn">🪙 How to earn gold</button></div><div id="gPanel"></div></div></div>');
      $$('[data-g="close"]').forEach(function (b) { b.onclick = function () { stop(); if (O.onClose) O.onClose(); }; });
      $$('[data-g="me"]').forEach(function (b) { b.onclick = function () { S.draft = copy(S.game.avatar); S.tryOn = {}; editor(false); }; });
      $$('[data-g="earn"]').forEach(function (b) { b.onclick = earnInfo; });
      $$('[data-g="deco"]').forEach(function (b) { b.onclick = function () { if (scene === 'room') roomDeco(); else yardDeco(); }; });
      walker(scene, start, r[1], W, H);
    }).catch(function (e) { fail(e.message || String(e)); });
  }
  function therapistOffice() { return S.game.therapist ? S.game.therapist + '\'s office' : 'Your therapist\'s office'; }
  function arrive(scene, from) {
    if (scene === 'office') return from === 'yard' ? { x: 96, y: 138, tx: 96, ty: 118 } : { x: 70, y: 118 };
    if (scene === 'room') return { x: 96, y: 138, tx: 96, ty: 116 };
    if (from === 'room') return { x: DOOR.x, y: DOOR.y + 2, tx: DOOR.x, ty: DOOR.y + 22 };
    return from === 'stay' ? { x: 110, y: 140 } : { x: PATH.x, y: 8, tx: PATH.x, ty: 40 };
  }
  function walkArea(scene) { return scene === 'yard' ? [8, 18, 248, 186] : [12, 62, 180, 140]; }
  /** The client's character walks where the stage is tapped; arrows lead on. */
  function walker(scene, start, f, W, H) {
    var me = $('#gMe'), pet = $('#gPet'), stage = $('#gStage'), A = walkArea(scene);
    var P = { x: start.x, y: start.y, tx: start.tx === undefined ? start.x : start.tx, ty: start.ty === undefined ? start.y : start.ty, then: null, t: 0, px: start.x - 14, py: start.y };
    var aw = G.AV.scene[0], ah = G.AV.scene[1];
    if (f.pet) { pet.src = f.pet; pet.style.display = ''; }
    function place() {
      me.style.left = pct(P.x - aw / 2, W); me.style.top = pct(P.y - ah + 2, H); me.style.width = pct(aw, W); me.style.height = pct(ah, H); me.style.zIndex = Math.round(P.y);
      if (f.pet) { pet.style.left = pct(P.px - 7, W); pet.style.top = pct(P.py - 12, H); pet.style.width = pct(13, W); pet.style.height = pct(13, H); pet.style.zIndex = Math.round(P.py); }
    }
    function target(x, y, then) {
      if (scene === 'yard' && x > LOT.x + 30 && x < LOT.x + 98 && y > LOT.y + 10 && y < DOOR.y) { x = DOOR.x; y = DOOR.y + 4; then = then || 'room'; }   // the house: to its door
      P.tx = Math.max(A[0], Math.min(A[2], x)); P.ty = Math.max(then ? 0 : A[1], Math.min(then ? H : A[3], y)); P.then = then || null;
    }
    stage.onclick = function (e) {
      if (S.mode) return;
      var b = stage.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * H;
      target(x, y);
    };
    $$('[data-go]', stage).forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        var to = btn.dataset.go;
        if (scene === 'yard' && to === 'office') target(PATH.x, 2, 'office');
        else if (scene === 'yard' && to === 'room') target(DOOR.x, DOOR.y + 2, 'room');
        else target(96, 143, 'yard');
      };
    });
    var last = 0;
    function tick(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      var dx = P.tx - P.x, dy = P.ty - P.y, d = Math.sqrt(dx * dx + dy * dy);
      if (d > 0.5) {
        var s = Math.min(d, SPEED * dt); P.x += dx / d * s; P.y += dy / d * s; P.t += dt;
        var side = Math.abs(dx) > Math.abs(dy), n = Math.floor(P.t * 10) % 8;
        me.src = side ? f.side[n] : f.front[n];
        me.style.transform = side && dx < 0 ? 'scaleX(-1)' : '';
        var bx = P.x - (side ? (dx > 0 ? 16 : -16) : 12), by = P.y + (side ? 0 : dy < 0 ? 8 : -4);   // the pet trots behind
        P.px += (bx - P.px) * Math.min(1, dt * 4); P.py += (by - P.py) * Math.min(1, dt * 4);
      } else {
        if (me.dataset.s !== '1') { me.src = f.stand; me.style.transform = ''; me.dataset.s = '1'; }
        if (P.then) { var to = P.then; P.then = null; cancelAnimationFrame(S.raf); return go(to, scene); }
      }
      if (d > 0.5) me.dataset.s = '';
      place();
      S.raf = requestAnimationFrame(tick);
    }
    me.src = f.stand; place();
    S.raf = requestAnimationFrame(tick);
  }
  function earnInfo() {
    var p = $('#gPanel');
    p.innerHTML = '<div class="g-card"><b>Earn gold on the hub</b><br>' + (S.game.earn || []).map(function (e) {
      return '🪙 ' + e.gold + ' for ' + esc(e.label) + (e.per === 'half' ? ' (each group, once a day)' : e.per === 'week' ? ' (once a week)' : ' (once a day)');
    }).join('<br>') + '<div class="g-hint">Spend it on clothes, pets, and things for your room and yard.</div></div>';
  }

  // ── The yard: the painted plot, the house on its lot, and the client's yard decorations ──
  function yardLayers() {
    var y = S.game.yard || {}, items = (y.items || []).slice();
    return Promise.all([G.houseCanvas({ style: y.style, roofColor: y.roofColor, fence: y.fence })].concat(items.map(function (it) { return G.yardCanvas(it.id); }))).then(function (c) {
      var W = SIZE.yard[0], H = SIZE.yard[1], T = G.TILE;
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
    if (S.game.gold < it.price) return toast('You need ' + (it.price - S.game.gold) + ' more gold for ' + it.name + '. Earn it on the hub!');
    if (!window.confirm('Buy ' + it.name + ' for ' + it.price + ' gold?')) return;
    save({ buy: id }).then(function () { toast('🛍️ You bought ' + it.name + '!'); then(); }, function () { /* told */ });
  }
  function yardDeco() {
    var y = S.edit = copy(S.game.yard || {}); y.items = y.items || [];
    S.mode = 'yard'; S.sel = S.sel || '';
    var stage = $('#gStage'), W = SIZE.yard[0], H = SIZE.yard[1];
    function panel() {
      var list = cat().items.filter(function (i) { return i.slot === 'yard' && shows(i); }).map(function (i) { return { id: i.id, name: i.name, kind: 'yard' }; });
      var fences = [{ id: 'none', name: 'No fence' }].concat(cat().items.filter(function (i) { return i.slot === 'fence'; }).map(function (i) { return { id: i.id, name: i.name } }));
      $('#gPanel').innerHTML = '<div class="g-card"><b>Decorate your yard</b><div class="g-hint">' + (S.sel === '-' ? 'Tap something in the yard to take it away.' : S.sel ? 'Tap the yard to put ' + esc(item(S.sel).name) + ' there. Tap again for another.' : 'Pick something, then tap the yard where it goes.') + '</div>' +
        thumbs(list, S.sel) + '<div class="g-row"><button class="g-b' + (S.sel === '-' ? ' y' : '') + '" id="gDel">🧹 Take things away</button></div>' +
        '<div class="g-hint">House</div><div class="g-row">' + ['red', 'orange'].map(function (s) { return '<button class="g-b' + ((y.style || 'red') === s ? ' y' : '') + '" data-style="' + s + '">' + (s === 'red' ? 'Red roof' : 'Orange roof') + '</button>'; }).join('') + '</div>' +
        '<div class="g-hint">Fence</div><div class="g-row">' + fences.map(function (f) { return '<button class="g-b' + ((y.fence || 'none') === f.id ? ' y' : '') + '" data-fence="' + f.id + '">' + esc(f.name) + price(f.id) + '</button>'; }).join('') + '</div>' +
        '<div class="g-row"><button class="g-b p" id="gDone">Save</button><button class="g-b" id="gCancel">Cancel</button></div></div>';
      fillThumbs($('#gPanel'));
      $$('[data-pick]', $('#gPanel')).forEach(function (b) { b.onclick = function () { var id = b.dataset.pick; getIt(id, function () { S.sel = id; panel(); }); }; });
      $('#gDel').onclick = function () { S.sel = S.sel === '-' ? '' : '-'; panel(); };
      $$('[data-style]').forEach(function (b) { b.onclick = function () { y.style = b.dataset.style; redraw(); }; });
      $$('[data-fence]').forEach(function (b) { b.onclick = function () { var id = b.dataset.fence; getIt(id, function () { y.fence = id === 'none' ? '' : id; redraw(); }); }; });
      $('#gDone').onclick = function () { this.disabled = true; save({ yard: y }).then(function () { S.sel = ''; toast('🏡 Yard saved!'); go('yard', 'stay'); }, function () { panel(); }); };
      $('#gCancel').onclick = function () { S.sel = ''; go('yard', 'stay'); };
    }
    function redraw() {
      var keep = S.game.yard; S.game.yard = y;
      yardLayers().then(function (h) {
        S.game.yard = keep;
        $$('img:not(.bg):not(.g-actor)', stage).forEach(function (im) { im.remove(); });
        stage.insertAdjacentHTML('beforeend', h);
        panel();
      });
    }
    stage.onclick = function (e) {
      var b = stage.getBoundingClientRect(), x = Math.round((e.clientX - b.left) / b.width * W), yy = Math.round((e.clientY - b.top) / b.height * H);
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
    panel();
  }

  // ── The room: walls, floor, two windows, and the staff game's decorations in their slots ──
  var ROOM_SLOTS = [['window', 'Left window'], ['window2', 'Right window'], ['wallLeft', 'Wall (left)'], ['wallRight', 'Wall (right)'],
    ['floorLeft', 'Floor (left)'], ['floorRight', 'Floor (right)'], ['seat', 'Seat'], ['rug', 'Rug']];
  function roomDeco() {
    var r = S.edit = copy(S.game.room || {}); r.pos = r.pos || {};
    S.mode = 'room'; S.sel = S.sel || 'floorLeft';
    var stage = $('#gStage'), B = cat().base;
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
    function panel() {
      var walls = cat().items.filter(function (i) { return i.slot === 'wall'; }), floors = cat().items.filter(function (i) { return i.slot === 'floor'; });
      var sel = S.sel, extra = sel === 'rug' && r.rug ? '<div class="g-hint">Rug colour</div>' + sw('rugColor', B.color) : sel === 'seat' && r.seat ? '<div class="g-hint">Seat colour</div>' + sw('seatColor', B.color) : '';
      $('#gPanel').innerHTML = '<div class="g-card"><b>Decorate your room</b>' +
        '<div class="g-tabs">' + ROOM_SLOTS.map(function (s) { return '<button class="g-b' + (s[0] === sel ? ' on' : '') + '" data-slot="' + s[0] + '">' + s[1] + '</button>'; }).join('') +
        '<button class="g-b' + (sel === 'walls' ? ' on' : '') + '" data-slot="walls">Walls & floor</button></div>' +
        (sel === 'walls'
          ? '<div class="g-hint">Walls</div><div class="g-row">' + walls.map(function (i) { return '<button class="g-b' + ((r.wall || 'wall-plaster') === i.id ? ' y' : '') + '" data-wall="' + i.id + '">' + esc(i.name) + '</button>'; }).join('') + '</div>' +
            sw('wallColor', B.color) + '<div class="g-hint">Floor</div><div class="g-row">' + floors.map(function (i) { return '<button class="g-b' + ((r.floor || 'floor-wood') === i.id ? ' y' : '') + '" data-floor="' + i.id + '">' + esc(i.name) + '</button>'; }).join('') + '</div>' + sw('floorColor', B.color)
          : '<div class="g-hint">' + (cur(sel) !== 'none' ? 'Tap the room to move it. ' : '') + 'Pick what goes here:</div>' + thumbs(forSlot(sel), cur(sel)) + extra) +
        '<div class="g-row"><button class="g-b p" id="gDone">Save</button><button class="g-b" id="gCancel">Cancel</button></div></div>';
      fillThumbs($('#gPanel'));
      var on = $('#gPanel .g-tabs .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 30;
      $$('[data-slot]').forEach(function (b) { b.onclick = function () { S.sel = b.dataset.slot; panel(); }; });
      $$('[data-pick]', $('#gPanel')).forEach(function (b) {
        b.onclick = function () { var id = b.dataset.pick; getIt(id, function () { r[sel] = id === 'none' ? (sel.indexOf('window') === 0 ? 'none' : '') : id; delete r.pos[sel]; redraw(); }); };
      });
      $$('[data-wall]').forEach(function (b) { b.onclick = function () { r.wall = b.dataset.wall; redraw(); }; });
      $$('[data-floor]').forEach(function (b) { b.onclick = function () { r.floor = b.dataset.floor; redraw(); }; });
      $$('[data-rc]').forEach(function (b) { b.onclick = function () { r[b.dataset.rc] = b.dataset.v; redraw(); }; });
      $$('[data-rany]').forEach(function (inp) { inp.onchange = function () { r[inp.dataset.rany] = inp.value; redraw(); }; });
      $('#gDone').onclick = function () { this.disabled = true; save({ room: r }).then(function () { toast('🛋️ Room saved!'); go('room', 'stay'); }, function () { panel(); }); };
      $('#gCancel').onclick = function () { go('room', 'stay'); };
    }
    function redraw() {
      G.roomCanvas(r, 'roomdraft').then(function (cv) {
        $('.bg', stage).src = url(cv);
        $$('img:not(.bg):not(.g-actor)', stage).forEach(function (im) { im.remove(); });
        panel();
      });
    }
    stage.onclick = function (e) {
      var sel = S.sel, id = sel === 'walls' ? '' : cur(sel);
      if (!id || id === 'none') return;
      var b = stage.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 192, y = (e.clientY - b.top) / b.height * 144;
      var s = sel.indexOf('window') === 0 ? [32, 32] : G.decorSize(id), p = G.clampOfficePos(id, sel === 'window2' ? 'window' : sel, x - s[0] / 2, y - s[1] / 2);
      if (p) { r.pos[sel] = p; redraw(); }
    };
    redraw();
  }

  window.RDGame = { start: start, stop: stop };
})();
