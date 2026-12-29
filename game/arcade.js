/* Stress Street (AppArcade), built by dev/build-client-game.js. Do not edit by hand. */
(function () { var st = document.createElement('style'); st.textContent = "\n  /* Stress Street */\n  .cutscene.brawl { cursor: default; background: #07080e; padding: 0; }\n  .br-wrap { position: relative; width: min(100vw, calc(100vh * 16 / 9), 1440px); aspect-ratio: 16 / 9; }\n  .br-cv { width: 100%; height: 100%; image-rendering: pixelated; display: block; background: #000; }\n  .br-msg { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: #f4f1ea; text-align: center; font-size: 14px; max-width: 90%; }\n  .br-msg.on { background: rgba(10,12,20,.88); border: 2px solid #ffe08a; border-radius: 12px; padding: 16px 20px; min-width: 260px; }\n  .br-msg .br-big { font: 900 26px/1.1 monospace; color: #ffe08a; margin-bottom: 4px; }\n  .br-msg .br-board { text-align: left; }\n  .br-msg .btn:not(.primary) { color: #1d2430; }\n  .br-x { position: absolute; top: 8px; right: 8px; background: rgba(0,0,0,.5); color: #fff; border: 1px solid #fff4; border-radius: 6px; width: 30px; height: 30px; cursor: pointer; font-size: 14px; }\n  .br-mus { position: absolute; top: 8px; right: 44px; background: rgba(0,0,0,.5); color: #ffe08a; border: 1px solid #fff4; border-radius: 6px; width: 30px; height: 30px; cursor: pointer; font-size: 14px; }\n  .br-mus.off { color: #5b657f; }\n  .br-pad { display: none; }\n  .cutscene.brawl.touch .br-pad { display: block; }\n  .br-dpad { position: absolute; left: 12px; bottom: 12px; width: 132px; height: 132px; }\n  .br-dpad button, .br-btns button { position: absolute; border: 2px solid #fff6; background: rgba(255,255,255,.14); color: #fff; border-radius: 50%; font-size: 18px; touch-action: none; user-select: none; -webkit-user-select: none; }\n  .br-dpad button { width: 46px; height: 46px; }\n  .br-dpad .br-up { left: 43px; top: 0; } .br-dpad .br-down { left: 43px; bottom: 0; } .br-dpad .br-left { left: 0; top: 43px; } .br-dpad .br-right { right: 0; top: 43px; }\n  .br-btns { position: absolute; right: 12px; bottom: 12px; width: 170px; height: 120px; }\n  .br-btns button { width: 58px; height: 58px; font-size: 22px; }\n  .br-btns .br-punch { right: 0; bottom: 30px; background: rgba(229,72,77,.45); } .br-btns .br-jump { right: 64px; bottom: 0; background: rgba(74,127,193,.45); } .br-btns .br-calm { right: 104px; bottom: 62px; width: 46px; height: 46px; font-size: 18px; background: rgba(143,227,200,.35); }\n  .br-lobby .br-pitch { background: #fff6e0; border: 1px solid #f0d9a0; border-radius: 10px; padding: 10px 12px; }\n  .br-cols { display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px; margin-top: 12px; }\n  @media (max-width: 640px) { .br-cols { grid-template-columns: 1fr; } }\n  .br-cols h3 { margin: 0 0 4px; }\n  .br-crew { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; max-height: 220px; overflow: auto; }\n  .br-mate { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 72px; padding: 4px; border: 2px solid #e1e5ea; border-radius: 10px; background: #fff; cursor: pointer; font-size: 11px; }\n  .br-mate.on { border-color: #e5484d; background: #fff2f2; } .br-mate span:last-child { max-width: 64px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n  .br-solo { font-size: 26px; line-height: 40px; }\n  .br-board { margin: 6px 0 0; padding-left: 22px; } .br-board li { display: flex; justify-content: space-between; gap: 10px; }\n  .br-keys { margin-top: 12px; }\n"; document.head.appendChild(st); })();

window.RDArcadeInstall = function (K) {
  'use strict';
  var A = K.A, $ = K.$, $$ = K.$$, esc = K.esc, store = K.store, avatarPix = K.avatarPix, avatarCanvas = K.avatarCanvas,
    drawn = K.drawn, canvas = K.canvas, shade = K.shade, Snd = K.Snd;

  // ── Stress Street ───────────────────────────────────────────────────────
  // An original side-scrolling brawl. You play as your own character, with a coworker you pick (played by the
  // computer) beside you, down Stress Street through the day's stressors: sticky notes, paperwork piles, burnout
  // clouds and, at the end of the block, The Inbox. Arrows / WASD move · J or Z punch (mash it: a 6-hit auto-combo
  // with an uppercut launcher and a slam finisher) · K, X or Space jump (punch in the air for a flying kick) ·
  // L or C "Deep breath" when the calm meter is full · Esc pause. Phones get on-screen buttons. The server keeps the best score and pays gold for a clear once a day.
  // The Old Works (the second half of Stress Street): "Industrial Parallax Background" by Luis Zuno (@ansimuz),
  // CC0 / public domain, https://opengameart.org/content/industrial-parallax-background (credit not required; given anyway).
  var BRAWL_ART = {
    bg: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARAAAACgCAIAAABL1aSDAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAABOtJREFUeNrs27GOKzUUxnEyCOlyKwookJAQguIWlPchKHgAXoIH4R2RaOigoAJKNmJlRUs8OZ7jMxmyv3/x6Uvk2B5PPp84mz19/u7LDwDEWCwBIDCAwAACAwgMIDCAwFgCQGAAgQEEBhAYQGAAgbEEwFhg3n7zWXvM8/yKP/l5P7DlI9llni6J5K+6/ehrM/1X+yPM7cjrc3CvwgCbzjARjWSx4rWZfjLtq9dkVDN9Vsxn1hxmvR92aKPCAIkzzOjemfHVe+1oDTnCZ+U963PF3l/x2WFWvXKGAY59hqH0lasKA6gwlJZWmCf358+/tZMNz/NX/dJcyxDP8z1/+vr79/YPng/6xZ7B83G/tMeU0pv64ZvlI6tAaVBVGEpVGEpVGErvruc/XLbfY7ZvA3iev+qX9h1zyxDP8z1//sOl/YPng36xZ/B83D9XGADRn/e3DFFK11WFAQYrTDvT8Dy/7lUYYNMZxv7B8ze9CgNsOsMAEBhAYACBAQQGeLjAfPzVp+0xz/Mr3tfKwKaPZPYPnr/pVRhg0xmGUnpTVRhAhaG0tMI8ub9++b2dbHiev+qX5lqGeJ7v+dO3P35n/+D5oF/sGTwf90t7TCm9qedDf/tbZkvSZn+pFX32dNZYmTlE5jOrzehrR5+PXPtom4pxK9ZnfaylfT5r7TL+Uiv67OmssTJziMxnVpvR144+H7n20TYV41asz/pY50P/5r1t1h4wa/87Wm3cs/+j1f97XeOsdei1WTJ726w9YNb+d7TauGf/R6v/97rGWevQa/NcYQBEfxrTMkQpXVcVBnigCtPOWy98pp9Z85n12lnXuOc6VPe55/tq6HkVBti9wozukb32o68t3Us2tKmuP5l7MXpdmfW/V/8Vdf6FV2GAwQrzXy6zNfp8z0fa9xjtP9JP5PlMP5k+Z63Pvcad9f7JUPQ+UWGAdIWZm+9Mm1lj7TnP6vlUs2fNP/I1XkWFAQ5QYYCHDcybLz5pjy99j0j7XpsK3xt31vPVczvafGatVebaR9+TETL9tzY+kgGbPpKN5jizX47uT9X73557/JH7z9zHzLVk5ll9XS/6VGGATWeYS+3lla6vlfk89v11hgFmVBhK6VW9UmGenv371z+unn5uPj/qM+MGT5/T5xMZK9M+00/mHu25npFxM/c9+e3zyrhXKsxT66vZijw/6jPjRrRiPpGxMu0z/WTu0Z7rGRk3c98zuj7u6f1PP0zZnyrqzKP6WXv/nvPxfniuMLP2p4o686h+1t6/53y8H/71S3tMKb2pi1WgNK4qDKUqDKUqDKV31/MfLtvvZNq3ATzPX/VL+465ZYjn+Z4//+HS/sHzQb/YM3g+7p8rDIDoz/tbhiil66rCAIMVpp1peJ5f9yoMkD7D9HIWaRN5ba+fSJvR/quv6wh+z3uXub+z5hZ5/xTdXxUG2HSG6TH6f9UV/4fd63PPsSro7Wej85k157v8D/3/CxUG2HSGeT3fdUT2+Iqx9hz3td3H6rVVYYCaMwwAgQEEBhAYQGAAgQEEBoDAAAIDCAwgMIDAAAIDQGAAgQEEBhAYQGAAgQEgMIDAAAIDCAwgMIDAABAYQGAAgQEEBhAYQGAACAwgMIDAAAIDCAwgMAAEBhAYQGAAgQEEBhAYAAIDCAwgMIDAAAIDCAwAgQEEBijmHwEGAOyug8nNGiGmAAAAAElFTkSuQmCC',
    far: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANUAAACOCAYAAACmCU23AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA6VJREFUeNrs3VGOmzAQBmBA3KRX6DF6/+u4fdomZBcwjME23ydV6stKkTM/MwQw468/v4eHSP/+jQMUNlkCECoQKhAqQKhAqECoupJ89QiVwCBUgohQAQHmh3UetyoRVV/j00I1riyEUQ/jX6HACRfGvwLhEix0qgLBco6FTrXzRDL7BBN0qtjAgVAFhEvACD9Iu/grWATXhlBBcBCFCoLNG63PL2UYATPzMVszWJV9y5vxD84HLulUEB+upFNBfLBGnQq2Zf9QoVNBcOCmk2kFFre8TQIDsZ1rOvPHgHMqKG7e6DxuVYKDobL7EFw4/tl9CA50qmFnuAQLAjrVMljOsWBHp/JDBb73CzuVka9c4fLwc6r0MgLWbtw4+i6PxAqcW0LVUgEaZ2kqVC1w3Q2hurhTJV0LoYrvVLoWRTz9/VSuu/VxDq1TVTD+1dap7hpFjcA6VXjgruhUqeP1Q6g+iiMpXIx/CviOURmhUrgZXNMTqia1Wriu6R245U2oFG7OZzRl7JgyhErh5h6x0wO/l6wpQ6gUrh8qzq3Px5QhVAr3yOfWqVZuebPvn8Ld+xkFbH2y8NaPisOlc7U3ZehUOhcFvquvTiVUEDweCxUEdy6hgmB79lJf/t/cDztC5QIgXNipdCUo0KnsPgQFOpWuBTvkvp/K7kMQNP7pVBDYqa7efQi6D9VruHQqCAzVsDEqAoPblECoQKhAqAChAqGCfj154xd3iPxfhyXP0gnVIVfeKFxz4XqWTqguK6qnFK5n6YSquxHr7sL1LJ1QddUNayhcz9IJVbedqsbC/S7wwiVUTQTuzsL1LJ1QdTn+1Vq46ZtuK1wbXPytr3DHSj+jMAlVk+FKDR0AEKrmR0WECh5jFCooM114PxWUCJdQgXMqECoQKkCoQKhAqAChgtpD5XFqCA5VEi4oM/65ixqcU4FQgVABQgVCBUIFQgUIVb7XzStr3WfPWjVs7rwYXnk9jLXSqQoXkYKxVjpVBpvuWyuhummkcSS2VkIVdPT1dkBrJVQFishIY62KmBRMNUfg0VoJVe/jj8Ktd62ECoUrVIBQwY3nwW+3cXmRNuwLznJE//EXUZ0KzgfuLVw6FazLvo1LqCBm/PvqWkIF5zrVx21cQgXnA/fWtfxQAbHhEiqIDpdQQTChghtCZUcdyDAvgrOcDz2cBgU7lXBBRqeyow7cNP7pWhDUqeyoA5mhWmNHHcjg7fRwY6gG51NQJlTAir8CDADLFBT4+SCy1QAAAABJRU5ErkJggg==',
    mid: 'data:image/png;base64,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',
    front: 'data:image/png;base64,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'
  };
  function brawlArt() {
    return Promise.all(['bg', 'far', 'mid', 'front'].map(function (k) { return new Promise(function (ok, bad) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = bad; im.src = BRAWL_ART[k]; }); }))
      .then(function (a) { return { bg: a[0], far: a[1], mid: a[2], front: a[3] }; });
  }
  function brawlModal() {
    var m = A.modal('<h2 style="margin:0">🕹️ Stress Street</h2>', '<div class="loading">Plugging in the arcade…</div>', '<button class="btn" data-close>Close</button>', true); m.classList.add('ff');
    A.api('appSocialBrawl').then(function (d) { drawBrawlLobby(m, d); }).catch(function (e) { $('.mb', m).textContent = e.message; });
  }
  function drawBrawlLobby(m, d) {
    var body = $('.mb', m); if (!body) return;
    var pick = store('brawlPartner') || '';
    if (pick && !d.crew.some(function (c) { return c.name === pick; })) pick = '';
    body.innerHTML = '<div class="br-lobby"><div class="br-pitch">The day\'s stressors are loose on <b>Stress Street</b>: sticky notes, paperwork piles, burnout clouds and, at the end of the block, <b>The Inbox</b>. Fight your way to Inbox Zero.</div>' +
      '<div class="br-cols"><div><h3>Your partner</h3><div class="small muted">A coworker fights beside you (the computer plays them).</div><div class="br-crew">' +
      '<button class="br-mate' + (!pick ? ' on' : '') + '" data-mate=""><span class="br-solo">🙋</span><span>Solo</span></button>' +
      d.crew.map(function (c) { return '<button class="br-mate' + (c.name === pick ? ' on' : '') + '" data-mate="' + esc(c.name) + '">' + avatarPix(c.avatar, { head: true, size: 36 }) + '<span>' + esc(c.name) + '</span></button>'; }).join('') + '</div></div>' +
      '<div><h3>🏆 Top scores</h3>' + brawlBoardHtml(d.board) +
      '<div class="small" style="margin-top:8px">Your best: <b>' + (d.best || 0).toLocaleString() + '</b>' + (d.goldToday ? ' · today\'s 🪙 earned' : ' · clear it today for 🪙 ' + d.gold) + '</div></div></div>' +
      '<div class="br-keys small muted"><b>Keys:</b> arrows or WASD move · <b>J</b>/<b>Z</b> punch (mash = 6-hit auto-combo) · <b>K</b>/<b>X</b>/<b>Space</b> jump (punch in the air = flying kick) · <b>L</b>/<b>C</b> deep breath when the calm meter is full · <b>Esc</b> pause. On a phone, turn it sideways: buttons appear on screen.</div>' +
      '<div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="brPlay">▶ Play</button></div>' +
      '<div class="small muted" style="margin-top:8px;text-align:center">The Old Works backdrop: "Industrial Parallax Background" by Luis Zuno (@ansimuz), CC0.</div></div>';
    $$('[data-mate]', body).forEach(function (b) { b.onclick = function () { store('brawlPartner', b.dataset.mate); drawBrawlLobby(m, d); }; });
    $('#brPlay', body).onclick = function () {
      var mate = d.crew.filter(function (c) { return c.name === (store('brawlPartner') || ''); })[0] || null;
      A.closeModal();
      brawlStart(d.me, mate);
    };
  }
  function brawlBoardHtml(board) {
    return board && board.length ? '<ol class="br-board">' + board.map(function (b) { return '<li><span>' + esc(b.name) + '</span><b>' + b.best.toLocaleString() + '</b></li>'; }).join('') + '</ol>'
      : '<div class="small muted">No scores yet. Be the first.</div>';
  }
  // The painted stressors (Community's AppTown2 file), fetched while the game laces up. Without them: the pixel ones.
  // [walk frames, attack frames, which way the art faces (1 right, -1 left), height on screen]
  var FOE_ART = { note: [3, 2, 1, 44], pile: [3, 3, 1, 60], cloud: [3, 2, -1, 50], inbox: [4, 2, -1, 84] };
  function brawlFoeArt() {
    var names = [];
    Object.keys(FOE_ART).forEach(function (k) { var a = FOE_ART[k]; for (var i = 1; i <= a[0]; i++) names.push('br-' + k + '-w' + i); for (i = 1; i <= a[1]; i++) names.push('br-' + k + '-a' + i); });
    return A.api('appTownArt', { key: 'sprites', names: names }).then(function (r) {
      var got = (r && r.sprites) || {};
      return Promise.all(names.map(function (n) {
        return new Promise(function (ok) { if (!got[n]) return ok(null); var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = got[n].src; });
      })).then(function (ims) {
        var out = {};
        Object.keys(FOE_ART).forEach(function (k) {
          var a = FOE_ART[k], w = [], at = [];
          names.forEach(function (n, i) { if (n.indexOf('br-' + k + '-w') === 0 && ims[i]) w.push(ims[i]); if (n.indexOf('br-' + k + '-a') === 0 && ims[i]) at.push(ims[i]); });
          if (w.length === a[0] && at.length === a[1]) out[k] = { walk: w, attack: at, faces: a[2], h: a[3] };
        });
        return out;
      });
    }).catch(function () { return {}; });
  }
  // The painted street (Community's AppTown2 file): the main street, and the alley further along.
  function brawlStreet() {
    function one(key) {
      return A.api('appTownArt', { key: key }).then(function (r) {
        return new Promise(function (ok) { if (!r || !r.url) return ok(null); var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = r.url; });
      }).catch(function () { return null; });
    }
    return Promise.all([one('brmain'), one('bralley')]).then(function (r) {
      if (!r[0]) return null;
      function pair(im) {      // the picture and its mirror image, side by side, so the join never shows
        if (!im) return null;
        var a = canvas(im.width, im.height); a.getContext('2d').drawImage(im, 0, 0);
        var b = canvas(im.width, im.height), bg = b.getContext('2d'); bg.translate(im.width, 0); bg.scale(-1, 1); bg.drawImage(im, 0, 0);
        return [a, b];
      }
      return { main: pair(r[0]), alley: pair(r[1]) };
    });
  }
  function brawlFrames(av) {
    return Promise.all([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (f) { return avatarCanvas(av, 'scene', { view: 'side', frame: f }); }));
  }

  // ── BrawlMusic: a driving 142 BPM fight loop, generated live with Web Audio.
  // Own context so it never fights the lobby's chill loop; starts on the Play press (a real user gesture).
  var BrawlMusic = (function () {
    var ctx = null, timer = null, step = 0, nextT = 0, intensity = 0;
    var SPB = 60 / 142 / 4; // 16th notes
    function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    var muted = false;   // sound starts on every game; the 🔊 button mutes it (music and effects together)
    function on() { return !muted; }
    function ensure() {
      if (ctx) return true;
      try {
        var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
        ctx = new AC();
        var bus = ctx.createGain(); bus.gain.value = on() ? 0.5 : 0; bus.connect(ctx.destination); ctx._bus = bus;
        return true;
      } catch (e) { return false; }
    }
    function noise(t, dur, freq, vol, type) {
      var len = Math.max(1, Math.floor(ctx.sampleRate * dur)), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      var s = ctx.createBufferSource(); s.buffer = buf;
      var f = ctx.createBiquadFilter(); f.type = type || 'highpass'; f.frequency.value = freq;
      var g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      s.connect(f); f.connect(g); g.connect(ctx._bus); s.start(t);
    }
    function tone(m, t, dur, vol, type) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type || 'square'; o.frequency.value = mf(m);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(ctx._bus); o.start(t); o.stop(t + dur + 0.03);
    }
    function kick(t) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.12); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); o.connect(g); g.connect(ctx._bus); o.start(t); o.stop(t + 0.2); }
    function bassN(m, t) { var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = mf(m); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(220, t + 0.2); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24); o.connect(f); f.connect(g); g.connect(ctx._bus); o.start(t); o.stop(t + 0.3); }
    var BASS = [40, 40, 43, 40, 45, 40, 43, 38, 40, 40, 43, 40, 47, 45, 43, 42];
    var LEAD = [64, 67, 71, 76, 74, 71, 67, 64, 64, 67, 71, 76, 79, 76, 74, 71];
    function schedule() {
      if (!ctx || !on()) return;
      var now = ctx.currentTime;
      while (nextT < now + 0.3) {
        var s = step % 16, bar = Math.floor(step / 16) % 4, hot = intensity > 0 || bar === 3;
        if (s % 4 === 0) kick(nextT);
        if (s === 4 || s === 12) { noise(nextT, 0.14, 1800, 0.26); tone(196, nextT, 0.1, 0.1, 'triangle'); }
        hat(s, hot);
        if (s % 2 === 0) bassN(BASS[s], nextT);
        if (hot && s % 2 === 1) { tone(LEAD[s], nextT, 0.22, 0.06, 'square'); tone(LEAD[s] + 12, nextT, 0.22, 0.03, 'square'); }
        nextT += SPB; step++;
      }
    }
    function hat(s, hot) { if (s % 2 === 0) noise(nextT, 0.035, 7500, 0.09); else if (hot) noise(nextT, 0.09, 7500, 0.08); }
    return {
      start: function () { if (!ensure()) return; if (ctx.state === 'suspended') ctx.resume(); BrawlMusic.setIntensity(0); if (timer) return; nextT = ctx.currentTime + 0.06; step = 0; timer = setInterval(schedule, 40); },
      stop: function () { if (timer) { clearInterval(timer); timer = null; } },
      setIntensity: function (v) { intensity = v; },
      toggle: function () { muted = !muted; var v = !muted; if (ctx && ctx._bus) ctx._bus.gain.setTargetAtTime(v ? 0.5 : 0, ctx.currentTime, 0.05); Snd.game(v); return v; },
      reset: function () { muted = false; if (ctx && ctx._bus) ctx._bus.gain.value = 0.5; Snd.game(true); },
      isOn: on
    };
  })();

  function brawlStart(me, mate) {
    if (document.querySelector('.cutscene')) return;
    var ov = document.createElement('div');
    ov.className = 'cutscene brawl';
    ov.innerHTML = '<div class="br-wrap"><canvas width="960" height="540" class="br-cv"></canvas><div class="br-msg">Lacing up…</div>' +
      '<div class="br-pad"><div class="br-dpad">' + [['up', '▲'], ['left', '◀'], ['right', '▶'], ['down', '▼']].map(function (k) { return '<button data-k="' + k[0] + '" class="br-' + k[0] + '">' + k[1] + '</button>'; }).join('') + '</div>' +
      '<div class="br-btns"><button data-k="calm" class="br-calm" title="Deep breath">🌬️</button><button data-k="jump" class="br-jump" title="Jump">⤴</button><button data-k="punch" class="br-punch" title="Punch">👊</button></div></div>' +
      '<button class="br-x" title="Quit">✕</button><button class="br-mus" title="Sound on: click to mute">🔊</button></div>';
    document.body.appendChild(ov);
    var msg = $('.br-msg', ov);
    Promise.all([brawlFrames(me.avatar), mate ? brawlFrames(mate.avatar) : null, avatarCanvas(me.avatar, 'head', { head: true }), mate ? avatarCanvas(mate.avatar, 'head', { head: true }) : null, brawlArt(), brawlFoeArt(),
      K.posesFor ? K.posesFor(me.avatar, 78).catch(function () { return null; }) : null, mate && K.posesFor ? K.posesFor(mate.avatar, 78).catch(function () { return null; }) : null, brawlStreet()])
      .then(function (r) { msg.textContent = ''; brawlRun(ov, me, mate, r); })
      .catch(function (e) { msg.textContent = 'Couldn\'t draw the fighters: ' + e.message; });
    $('.br-x', ov).onclick = function () { if (ov.brawlQuit) ov.brawlQuit(); else { ov.remove(); Snd.game(null); } };
    var musBtn = $('.br-mus', ov);
    function syncMus() { var on = BrawlMusic.isOn(); musBtn.classList.toggle('off', !on); musBtn.textContent = on ? '🔊' : '🔇'; musBtn.title = on ? 'Sound on: click to mute' : 'Muted: click for sound'; }
    BrawlMusic.reset(); syncMus();
    musBtn.onclick = function () { BrawlMusic.toggle(); syncMus(); };
  }

  function brawlRun(ov, me, mate, pics) {
    var cv = $('.br-cv', ov), g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    var W = 480, H = 270, TOP = 178, BOT = 262, LEN = 3400, GRAV = 0.25, ART = pics[4], PAINT = pics[5] || {}, STREET = pics[8] || null;
    // the painted street: 818×460 game units a copy, its pavement at the walkway, sky cropped off the top; copies alternate mirrored
    var ST_W = 818, ST_H = 460, ST_Y = H - ST_H, ALLEY_AT = 1500, ALLEY_FADE = 260;
    var IND0 = 1900, IND1 = 3080;          // the shops run to IND0, The Old Works to IND1, then Inbox HQ
    var impact = drawn('impact');
    // ── the street, painted once, at twice the game's resolution ──
    // The fighters are chunky pixel people; the street behind them is drawn in fine, grimy detail on purpose.
    // Everything here is in hi-res pixels (2 per game pixel): sidewalk from 320, curb 372–380, street 380–540.
    var S2 = 2, far = canvas((LEN / 2 + W) * S2, H * S2), near = canvas((LEN + W) * S2, H * S2), NEON = [], STEAM = [], LAMPS = [];
    (function paint() {
      var seed = 20261102;
      function rnd() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
      function pick(a) { return a[Math.floor(rnd() * a.length)]; }
      function jit(hex, amt) { return shade(hex, 1 - amt + rnd() * amt * 2); }
      var f = far.getContext('2d'), n = near.getContext('2d'), FW = far.width, NW = near.width, x, i, k;
      function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); }
      function A(c, a, fn) { c.save(); c.globalAlpha = a; fn(); c.restore(); }
      function line(c, pts, col, w) { c.strokeStyle = col; c.lineWidth = w || 1; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var q = 2; q < pts.length; q += 2) c.lineTo(pts[q], pts[q + 1]); c.stroke(); }
      function crack(c, x0, y0, len, col) { var pts = [x0, y0], cx = x0, cy = y0; for (var q = 0; q < len; q++) { cx += rnd() * 8 - 2; cy += rnd() * 6 - 3; pts.push(cx, cy); } line(c, pts, col, 1); }

      // ── far: a smoggy dusk skyline ──
      var sky = f.createLinearGradient(0, 0, 0, 340);
      sky.addColorStop(0, '#120f22'); sky.addColorStop(0.35, '#3a2448'); sky.addColorStop(0.7, '#8a4a52'); sky.addColorStop(1, '#c9824e');
      f.fillStyle = sky; f.fillRect(0, 0, FW, 540);
      for (i = 0; i < 160; i++) A(f, 0.3 + rnd() * 0.6, function () { R(f, rnd() * FW, rnd() * 150, 1, 1, '#f4f1ea'); });
      f.fillStyle = 'rgba(244,226,190,.85)'; f.beginPath(); f.arc(FW * 0.18, 70, 22, 0, Math.PI * 2); f.fill();
      A(f, 0.5, function () { R(f, FW * 0.18 - 40, 64, 80, 4, '#8a4a52'); R(f, FW * 0.18 - 30, 78, 70, 3, '#7a4250'); });      // smog across the moon
      [[220, '#5a3d5e', 0.55], [260, '#3d2a48', 0.8]].forEach(function (row, ri) {           // two rows of towers
        for (x = -20; x < FW; ) {
          var bw = 30 + rnd() * 70, bh = (ri ? 90 : 140) + rnd() * (ri ? 120 : 140), top = 330 - bh, col = jit(row[1], 0.08);
          R(f, x, top, bw, bh + 40, col);
          if (rnd() < 0.3) { R(f, x + bw / 2 - 1, top - 30, 2, 30, col); A(f, 1, function () { R(f, x + bw / 2 - 1, top - 32, 2, 2, '#ff4a4a'); }); }   // antenna, red light
          if (rnd() < 0.25) { var tx = x + 6 + rnd() * (bw - 26); R(f, tx, top - 22, 18, 16, shade(col, 0.8)); R(f, tx + 2, top - 6, 2, 6, shade(col, 0.7)); R(f, tx + 14, top - 6, 2, 6, shade(col, 0.7)); f.fillStyle = shade(col, 0.8); f.beginPath(); f.moveTo(tx - 1, top - 22); f.lineTo(tx + 9, top - 30); f.lineTo(tx + 19, top - 22); f.fill(); }   // water tower
          for (var wy = top + 6; wy < 330; wy += 7) for (var wx = x + 3; wx < x + bw - 3; wx += 5) if (rnd() < (ri ? 0.22 : 0.12)) R(f, wx, wy, 2, 3, pick(['#f2c94c', '#ffe9a8', '#e8a85a', '#9ec7e8']));
          x += bw + rnd() * 6;
        }
      });
      for (i = 0; i < 6; i++) {                                                               // smokestacks and their plumes
        var sx = 120 + i * (FW / 6) + rnd() * 80; R(f, sx, 210, 10, 130, '#2e2238'); R(f, sx - 1, 210, 12, 4, '#4a3a55');
        for (k = 0; k < 14; k++) A(f, 0.18 - k * 0.011, function () { f.fillStyle = '#c9b8c8'; f.beginPath(); f.arc(sx + 5 + k * 6, 200 - k * 7, 6 + k * 1.5, 0, Math.PI * 2); f.fill(); });
      }
      for (x = 0; x < FW; x += 600) {                                                          // an elevated train line, far off
        R(f, x, 300, 420, 6, '#241a2e'); for (k = 0; k < 420; k += 14) { line(f, [x + k, 306, x + k + 7, 322, x + k + 14, 306], '#241a2e', 2); } R(f, x + 40, 306, 6, 40, '#241a2e'); R(f, x + 370, 306, 6, 40, '#241a2e');
      }
      var haze = f.createLinearGradient(0, 260, 0, 340); haze.addColorStop(0, 'rgba(201,130,78,0)'); haze.addColorStop(1, 'rgba(201,130,78,.45)');
      f.fillStyle = haze; f.fillRect(0, 260, FW, 80);

      // ── near: the block ──
      n.fillStyle = '#16131b'; n.fillRect(0, 0, NW, 540);
      var SIGNS = ['COFFEE', 'BOOKS', 'LAUNDROMAT', 'DELI', 'PHARMACY', 'PAWN', 'TACOS', 'LIQUOR', 'BAKERY', 'PIZZA', 'NOODLES', 'RECORDS', 'SHOES', 'ARCADE', 'DINER', 'HARDWARE'];
      var NEONS = ['#ff4fa3', '#4ff0ff', '#ffe14f', '#7dff6a', '#ff6b4f', '#c58bff'];
      var TAGS = ['INBOX 0', 'NO MTGS', 'BREATHE', 'SELF CARE', 'REPLY ALL?', 'OOO', 'CALM', 'BOUNDARIES', 'EOD', 'TGIF'];
      var BRICKS = ['#7a3b2e', '#8a4a34', '#6b3a32', '#8a6a4a', '#5e4a44', '#7a5a3e'], CONCRETE = ['#6f6a66', '#5e6366', '#7a7266', '#55555e'];
      function graffiti(c, gx, gy, gw, gh) {
        c.save(); c.translate(gx, gy); c.rotate((rnd() - 0.5) * 0.12);
        if (rnd() < 0.55) {
          var word = pick(TAGS), fs = Math.min(26, Math.max(12, gw / (word.length * 0.62)));
          c.font = '900 ' + fs + 'px Impact, "Arial Black", sans-serif'; c.lineJoin = 'round';
          c.lineWidth = 5; c.strokeStyle = '#111'; c.strokeText(word, 0, gh * 0.7);
          c.lineWidth = 2; c.strokeStyle = '#fff'; c.strokeText(word, 0, gh * 0.7);
          c.fillStyle = pick(['#ff4fa3', '#4fd1ff', '#ffe14f', '#7dff6a', '#ff8a3a', '#c58bff']); c.fillText(word, 0, gh * 0.7);
          A(c, 0.5, function () { for (var d = 0; d < 6; d++) R(c, rnd() * gw * 0.8, gh * 0.7 + 2, 1, 4 + rnd() * 10, c.fillStyle); });   // drips
        } else {
          var col = pick(['#ff4fa3', '#4fd1ff', '#ffe14f', '#e5484d', '#7dff6a']);
          for (var s = 0; s < 2; s++) {
            c.strokeStyle = s ? col : '#111'; c.lineWidth = s ? 3 : 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, gh * 0.6);
            for (var q = 0; q < 5; q++) c.bezierCurveTo(gw * (q + 0.3) / 5, -gh * 0.2 + ((q * 37) % 10), gw * (q + 0.6) / 5, gh * 1.1, gw * (q + 1) / 5, gh * 0.5);
            c.stroke();
          }
        }
        c.restore();
      }
      function posters(c, px, py, pw, ph) {
        for (var q = 0; q < 6; q++) {
          var w2 = 18 + rnd() * 22, h2 = 24 + rnd() * 18, qx = px + rnd() * Math.max(1, pw - w2), qy = py + rnd() * Math.max(1, ph - h2), col = pick(['#e8dcc0', '#d9c86a', '#c9a0a0', '#9ab8c8', '#e8e0d0', '#b8d0a0']);
          A(c, 0.85, function () {
            R(c, qx, qy, w2, h2, col); R(c, qx + 3, qy + 4, w2 - 6, 5, pick(['#2b2b2b', '#a83a3a', '#2b4a7a']));
            for (var l = qy + 12; l < qy + h2 - 4; l += 3) R(c, qx + 3, l, (w2 - 6) * (0.5 + rnd() * 0.5), 1, '#6b6560');
            c.fillStyle = '#2a2520'; c.beginPath(); c.moveTo(qx + w2, qy + h2); c.lineTo(qx + w2 - 8, qy + h2); c.lineTo(qx + w2, qy + h2 - 9); c.fill();     // a torn corner
          });
        }
      }
      function windowAt(c, wx, wy, ww, wh, stone) {
        R(c, wx - 3, wy - 5, ww + 6, 5, stone); R(c, wx - 3, wy + wh, ww + 6, 4, stone); R(c, wx - 3, wy + wh + 4, ww + 6, 1, 'rgba(0,0,0,.4)');   // lintel, sill
        R(c, wx - 1, wy - 1, ww + 2, wh + 2, '#1a1612');
        var kind = rnd();
        if (kind < 0.12) {                                                                    // boarded up
          R(c, wx, wy, ww, wh, '#2a2420');
          for (var b = 0; b < 3; b++) { var by = wy + 3 + b * (wh / 3); R(c, wx - 2, by, ww + 4, wh / 3 - 2, jit('#8a6a48', 0.12)); R(c, wx - 2, by + 2, ww + 4, 1, '#6b4e32'); R(c, wx + 2, by + 3, 1, 1, '#333'); R(c, wx + ww - 3, by + 3, 1, 1, '#333'); }
        } else if (kind < 0.22) {                                                             // broken
          R(c, wx, wy, ww, wh, '#0c0e14');
          c.fillStyle = 'rgba(200,220,235,.55)'; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + ww * 0.6, wy); c.lineTo(wx + ww * 0.2, wy + wh * 0.45); c.fill();
          c.beginPath(); c.moveTo(wx + ww, wy + wh); c.lineTo(wx + ww, wy + wh * 0.4); c.lineTo(wx + ww * 0.7, wy + wh); c.fill();
        } else if (kind < 0.5) {                                                              // lit
          var lit = c.createLinearGradient(0, wy, 0, wy + wh); lit.addColorStop(0, '#ffd98a'); lit.addColorStop(1, '#c97a3a');
          c.fillStyle = lit; c.fillRect(wx, wy, ww, wh);
          if (rnd() < 0.5) for (var bl = wy + 2; bl < wy + wh * 0.6; bl += 3) R(c, wx, bl, ww, 1, 'rgba(120,70,30,.5)');        // blinds
          else if (rnd() < 0.5) { R(c, wx + ww * 0.55, wy + wh * 0.35, 6, 9, '#3a2418'); R(c, wx + ww * 0.55 + 1, wy + wh * 0.25, 4, 4, '#3a2418'); }   // someone in the window
          else { R(c, wx + 3, wy + wh - 7, 8, 6, '#6b3a22'); R(c, wx + 4, wy + wh - 12, 6, 6, '#4f8a3a'); }     // a plant
          R(c, wx + ww / 2 - 1, wy, 2, wh, '#1a1612');
        } else {                                                                              // dark
          var dk = c.createLinearGradient(wx, wy, wx + ww, wy + wh); dk.addColorStop(0, '#2c3a52'); dk.addColorStop(1, '#141a26');
          c.fillStyle = dk; c.fillRect(wx, wy, ww, wh);
          A(c, 0.25, function () { c.fillStyle = '#c8d8e8'; c.beginPath(); c.moveTo(wx + 2, wy + wh); c.lineTo(wx + 8, wy); c.lineTo(wx + 12, wy); c.lineTo(wx + 6, wy + wh); c.fill(); });
          R(c, wx + ww / 2 - 1, wy, 2, wh, '#1a1612'); R(c, wx, wy + wh / 2, ww, 2, '#1a1612');
        }
        if (rnd() < 0.22) {                                                                   // an AC unit, dripping
          R(c, wx + 2, wy + wh + 5, ww - 4, 11, '#8a8f96'); R(c, wx + 2, wy + wh + 5, ww - 4, 2, '#a8adb4');
          for (var g2 = wx + 4; g2 < wx + ww - 4; g2 += 3) R(c, g2, wy + wh + 8, 1, 6, '#5a5f66');
          A(c, 0.18, function () { R(c, wx + ww / 2, wy + wh + 16, 3, 30 + rnd() * 50, '#0a0806'); });
        }
      }
      function building(bx, top, bw) {
        var brick = rnd() < 0.65, base = brick ? pick(BRICKS) : pick(CONCRETE), stone = jit('#b8ad98', 0.1);
        n.save(); n.beginPath(); n.rect(bx, top, bw, 320 - top); n.clip();
        if (brick) {
          R(n, bx, top, bw, 320 - top, shade(base, 0.62));                                     // mortar
          for (var row = 0, yy = top; yy < 320; yy += 5, row++) for (var xx = bx - (row % 2) * 5; xx < bx + bw; xx += 10)
            R(n, xx + 1, yy + 1, 9, 4, rnd() < 0.03 ? shade(base, 0.45) : jit(base, 0.12));
        } else {
          R(n, bx, top, bw, 320 - top, base);
          for (i = 0; i < bw * (320 - top) / 30; i++) R(n, bx + rnd() * bw, top + rnd() * (320 - top), 1, 1, jit(base, 0.2));
          for (var py = top + 40; py < 320; py += 40) R(n, bx, py, bw, 1, shade(base, 0.8));
        }
        var grime = n.createLinearGradient(0, top, 0, 320); grime.addColorStop(0, 'rgba(10,8,6,.25)'); grime.addColorStop(0.15, 'rgba(10,8,6,0)'); grime.addColorStop(1, 'rgba(10,8,6,.45)');
        n.fillStyle = grime; n.fillRect(bx, top, bw, 320 - top);
        for (i = 0; i < bw / 14; i++) A(n, 0.08 + rnd() * 0.12, function () { R(n, bx + rnd() * bw, top + rnd() * 80, 2 + rnd() * 4, 30 + rnd() * 120, '#0a0806'); });   // water stains
        for (i = 0; i < 3; i++) crack(n, bx + rnd() * bw, top + rnd() * (300 - top), 6 + rnd() * 8, 'rgba(15,10,8,.6)');
        n.restore();
        R(n, bx - 3, top - 8, bw + 6, 9, stone); R(n, bx - 3, top + 1, bw + 6, 3, shade(stone, 0.7));                       // cornice
        for (var dx = bx; dx < bx + bw; dx += 8) R(n, dx + 2, top + 4, 4, 3, shade(stone, 0.85));
        if (rnd() < 0.45) {                                                                   // a water tank on the roof
          var tx = bx + 20 + rnd() * (bw - 70);
          R(n, tx + 4, top - 26, 3, 18, '#2a2420'); R(n, tx + 33, top - 26, 3, 18, '#2a2420'); R(n, tx + 18, top - 26, 3, 18, '#2a2420');
          R(n, tx, top - 66, 40, 42, '#6b4a32'); for (k = 0; k < 40; k += 5) R(n, tx + k, top - 66, 1, 42, '#4a3222'); R(n, tx, top - 52, 40, 2, '#2a2420'); R(n, tx, top - 36, 40, 2, '#2a2420');
          n.fillStyle = '#3a2a20'; n.beginPath(); n.moveTo(tx - 3, top - 66); n.lineTo(tx + 20, top - 84); n.lineTo(tx + 43, top - 66); n.fill();
        } else if (rnd() < 0.6) { R(n, bx + 14, top - 22, 30, 14, '#7a7f86'); R(n, bx + 14, top - 22, 30, 2, '#a8adb4'); R(n, bx + bw - 30, top - 40, 2, 32, '#2a2a2a'); line(n, [bx + bw - 40, top - 36, bx + bw - 29, top - 40, bx + bw - 18, top - 36], '#2a2a2a', 1); }
        // upper floors
        var cols = Math.max(1, Math.floor((bw - 24) / 44)), gap = (bw - cols * 26) / (cols + 1), fireAt = rnd() < 0.4 ? Math.floor(rnd() * Math.max(1, cols - 1)) : -1, rows = [];
        for (var wy2 = top + 22; wy2 + 34 < 224; wy2 += 46) rows.push(wy2);
        rows.forEach(function (wy3) { for (var cI = 0; cI < cols; cI++) windowAt(n, bx + gap + cI * (26 + gap), wy3, 26, 32, stone); });
        if (fireAt >= 0 && rows.length > 1) {                                                 // a fire escape
          var fx0 = bx + gap + fireAt * (26 + gap) - 8, fw = Math.min(bw - (fx0 - bx) - 4, 26 * 2 + gap + 16);
          rows.forEach(function (wy3, ri) {
            var py2 = wy3 + 36;
            R(n, fx0, py2, fw, 3, '#141414'); for (var bb = fx0; bb < fx0 + fw; bb += 3) R(n, bb, py2 - 10, 1, 10, '#1c1c1c'); R(n, fx0, py2 - 11, fw, 2, '#141414');
            if (ri < rows.length - 1) { var a1 = ri % 2 ? fx0 + 6 : fx0 + fw - 16; line(n, [a1, py2, ri % 2 ? a1 + 26 : a1 - 26, py2 + 46], '#141414', 2); line(n, [a1 + 6, py2, (ri % 2 ? a1 + 32 : a1 - 20), py2 + 46], '#141414', 2); }
          });
          var dl = fx0 + fw - 14, last = rows[rows.length - 1] + 36; R(n, dl, last, 2, 30, '#141414'); R(n, dl + 8, last, 2, 30, '#141414'); for (k = last + 4; k < last + 30; k += 5) R(n, dl, k, 10, 1, '#141414');
        }
        R(n, bx + bw - 6, top, 4, 320 - top, '#4a4f55'); R(n, bx + bw - 6, top, 1, 320 - top, '#6b7076');                     // drainpipe
        for (k = top + 20; k < 320; k += 40) R(n, bx + bw - 7, k, 6, 2, '#2a2a2a');
        // the shop on the ground floor
        var signY = 232, name = pick(SIGNS), neon = pick(NEONS);
        R(n, bx + 8, signY, bw - 20, 24, '#0e1014'); R(n, bx + 8, signY, bw - 20, 1, '#3a3f48');
        n.font = '900 17px Impact, "Arial Black", sans-serif'; n.textAlign = 'center'; n.textBaseline = 'middle';
        var tw = n.measureText(name).width, tx0 = bx + 8 + (bw - 20) / 2;
        n.save(); n.shadowColor = neon; n.shadowBlur = 10; n.fillStyle = neon; n.fillText(name, tx0, signY + 13); n.restore();
        n.fillStyle = shade(neon, 1); n.fillText(name, tx0, signY + 13);
        if (rnd() < 0.4 && name.length > 3) {                                                 // a letter that's burnt out
          var li = 1 + Math.floor(rnd() * (name.length - 2)), lx = tx0 - tw / 2 + n.measureText(name.slice(0, li)).width;
          n.save(); n.beginPath(); n.rect(lx, signY + 2, n.measureText(name[li]).width, 22); n.clip(); R(n, lx, signY + 2, 30, 22, '#0e1014'); n.fillStyle = '#3a3a44'; n.fillText(name, tx0, signY + 13); n.restore();
        }
        n.textAlign = 'left'; n.textBaseline = 'alphabetic';
        NEON.push({ x: tx0 / S2, y: (signY + 13) / S2, w: tw / S2 + 8, c: neon, ph: rnd() * 100 });
        var shop = rnd(), sx0 = bx + 10, sw = bw - 24, sTop = 262;
        if (shop < 0.32) {                                                                    // a security shutter, rolled down
          R(n, sx0, sTop, sw, 320 - sTop, '#7a7f86'); for (k = sTop; k < 320; k += 4) { R(n, sx0, k, sw, 1, '#5a5f66'); R(n, sx0, k + 1, sw, 1, '#9aa0a8'); }
          A(n, 0.35, function () { R(n, sx0, 300, sw, 20, '#2a2016'); });
          graffiti(n, sx0 + 6, sTop + 6, sw - 12, 34); R(n, sx0 + sw / 2 - 4, 312, 8, 7, '#2a2a2a'); R(n, sx0 + sw / 2 - 2, 309, 4, 4, '#888');
        } else if (shop < 0.45) {                                                             // boarded up
          for (k = sx0; k < sx0 + sw; k += 30) { R(n, k, sTop, 29, 320 - sTop, jit('#a88a5e', 0.1)); for (var gr = sTop + 6; gr < 320; gr += 9) R(n, k + 2, gr, 25, 1, 'rgba(90,60,30,.4)'); }
          posters(n, sx0 + 4, sTop + 4, sw - 8, 40); if (rnd() < 0.6) graffiti(n, sx0 + 10, sTop + 14, sw - 20, 30);
        } else {                                                                              // open, lit up
          if (rnd() < 0.6) {                                                                  // a tired awning
            var aw = pick(['#7a2a2a', '#2a4a3a', '#2a3a5a', '#6a4a1a']);
            for (k = sx0 - 4; k < sx0 + sw + 4; k += 10) { R(n, k, 256, 10, 14, ((k - sx0) / 10) % 2 ? aw : shade('#d8d0c0', 0.85)); }
            for (k = sx0 - 4; k < sx0 + sw + 4; k += 5) { n.fillStyle = '#16131b'; n.beginPath(); n.moveTo(k, 271); n.lineTo(k + 2.5, 266 + rnd() * 4); n.lineTo(k + 5, 271); n.fill(); }
            A(n, 0.3, function () { R(n, sx0 - 4, 256, sw + 8, 3, '#000'); });
          }
          var glass = n.createLinearGradient(0, sTop, 0, 320); glass.addColorStop(0, '#d8a85a'); glass.addColorStop(1, '#6a4a2a');
          R(n, sx0, sTop + 8, sw - 30, 320 - sTop - 8, '#1a1612'); n.fillStyle = glass; n.fillRect(sx0 + 2, sTop + 10, sw - 34, 320 - sTop - 12);
          for (k = sTop + 22; k < 316; k += 14) { R(n, sx0 + 2, k, sw - 34, 2, '#4a3220'); for (var it = sx0 + 6; it < sx0 + sw - 34; it += 7) if (rnd() < 0.7) R(n, it, k - 6, 5, 6, pick(['#e5484d', '#4a7fc1', '#f2c94c', '#7a9a5a', '#e8e0d0'])); }
          A(n, 0.18, function () { n.fillStyle = '#ffffff'; n.beginPath(); n.moveTo(sx0 + 10, 320); n.lineTo(sx0 + 30, sTop + 10); n.lineTo(sx0 + 42, sTop + 10); n.lineTo(sx0 + 22, 320); n.fill(); });
          R(n, sx0 + sw - 26, sTop + 4, 24, 320 - sTop - 4, '#2a1c14'); R(n, sx0 + sw - 23, sTop + 8, 18, 22, '#c98a4a'); R(n, sx0 + sw - 8, 296, 3, 3, '#d9a520');   // the door
          if (rnd() < 0.5) { var oc = pick(['#ff4a4a', '#4ff0ff']); n.save(); n.shadowColor = oc; n.shadowBlur = 6; n.fillStyle = oc; n.font = 'bold 9px Arial, sans-serif'; n.fillText('OPEN', sx0 + 6, sTop + 20); n.restore(); NEON.push({ x: (sx0 + 16) / S2, y: (sTop + 17) / S2, w: 14, c: oc, ph: rnd() * 100 }); }
        }
        if (rnd() < 0.5) posters(n, bx + 2, 200, 50, 30);
        if (rnd() < 0.4) graffiti(n, bx + bw * 0.4, 196, Math.min(110, bw * 0.5), 26);
      }
      function alley(ax, aw) {
        var dark = n.createLinearGradient(0, 40, 0, 320); dark.addColorStop(0, '#120f16'); dark.addColorStop(1, '#1e1a22');
        n.fillStyle = dark; n.fillRect(ax, 40, aw, 280);
        for (var yy = 60; yy < 320; yy += 5) for (var xx = ax + ((yy / 5) % 2) * 5; xx < ax + aw; xx += 10) A(n, 0.25, function () { R(n, xx + 1, yy + 1, 9, 4, '#3a2a28'); });
        for (k = ax; k < ax + aw; k += 6) A(n, 0.35, function () { line(n, [k, 180, k + 12, 240], '#8a8f96', 1); line(n, [k + 12, 180, k, 240], '#8a8f96', 1); });   // chain-link
        R(n, ax, 178, aw, 2, '#5a5f66');
        var dx = ax + 6, dw = Math.min(56, aw - 12);
        R(n, dx, 286, dw, 32, '#2f5a3a'); R(n, dx, 286, dw, 3, '#4a7a52'); R(n, dx - 2, 282, dw + 4, 5, '#24452c'); for (k = dx + 6; k < dx + dw; k += 8) R(n, k, 290, 1, 26, '#24452c');   // dumpster
        R(n, dx + 4, 318, 4, 3, '#111'); R(n, dx + dw - 8, 318, 4, 3, '#111');
        for (k = 0; k < 4; k++) { var bx2 = ax + aw - 16 - k * 9, by2 = 312 - (k % 2) * 6; n.fillStyle = '#121214'; n.beginPath(); n.ellipse(bx2, by2, 9, 8, 0, 0, Math.PI * 2); n.fill(); R(n, bx2 - 3, by2 - 5, 3, 2, '#3a3a44'); }   // trash bags
        if (rnd() < 0.5) { R(n, ax + aw / 2 - 1, 296, 2, 2, '#e8f070'); R(n, ax + aw / 2 + 3, 296, 2, 2, '#e8f070'); }      // eyes in the dark
        STEAM.push({ x: (ax + aw / 2) / S2, y: 160, ph: rnd() * 100 });
        posters(n, ax + 2, 220, aw - 4, 40);
      }
      var SHOPX = IND0 * S2, ENDX = IND1 * S2;
      for (x = 0, i = 0; x < SHOPX; i++) {
        if (i % 4 === 3) { var aw2 = 64 + rnd() * 36; alley(x, aw2); x += aw2; continue; }
        var bw2 = Math.min(SHOPX - x, 200 + rnd() * 150);
        if (bw2 < 120) { alley(x, bw2); break; }
        building(x, 30 + rnd() * 90, bw2); x += bw2;
      }
      // The Old Works: open above the sidewalk (the game draws ansimuz's parallax layers there), with the
      // pack's foreground row of sheds, pipes and lamps along the back of the sidewalk.
      n.clearRect(SHOPX, 0, ENDX - SHOPX, 320);
      n.imageSmoothingEnabled = false;
      for (x = SHOPX; x < ENDX; x += ART.front.width * S2) { n.save(); n.beginPath(); n.rect(SHOPX, 0, ENDX - SHOPX, 320); n.clip(); n.drawImage(ART.front, x, 320 - ART.front.height * S2, ART.front.width * S2, ART.front.height * S2); n.restore(); }
      // an overpass at each end, to walk under from one part of town to the next
      [SHOPX, ENDX].forEach(function (ox2, oi) {
        var pw4 = 76, p0 = ox2 - pw4 / 2;
        R(n, ox2 - 260, 0, 520, 46, '#4a4740'); R(n, ox2 - 260, 46, 520, 6, '#2e2c28'); for (k = ox2 - 260; k < ox2 + 260; k += 26) R(n, k, 8, 2, 30, '#3a3832');   // the deck
        for (k = ox2 - 256; k < ox2 + 256; k += 20) A(n, 0.25, function () { R(n, k, 46, 3, 20 + rnd() * 30, '#0a0806'); });
        R(n, p0, 46, pw4, 274, '#5e5a52'); R(n, p0, 46, 6, 274, '#7a766c'); R(n, p0 + pw4 - 8, 46, 8, 274, '#45423c');                       // the pillar
        for (k = 0; k < 900; k++) R(n, p0 + rnd() * pw4, 46 + rnd() * 274, 1, 1, jit('#5e5a52', 0.25));
        for (k = 60; k < 320; k += 52) { R(n, p0, k, pw4, 2, '#45423c'); R(n, p0 + 8, k + 6, 3, 3, '#3a3832'); R(n, p0 + pw4 - 12, k + 6, 3, 3, '#3a3832'); }
        A(n, 0.4, function () { var gr2 = n.createLinearGradient(0, 200, 0, 320); gr2.addColorStop(0, 'rgba(10,8,6,0)'); gr2.addColorStop(1, 'rgba(10,8,6,.8)'); n.fillStyle = gr2; n.fillRect(p0, 200, pw4, 120); });
        posters(n, p0 + 4, 250, pw4 - 8, 40);
        if (oi === 0) {
          R(n, p0 + 6, 120, pw4 - 12, 34, '#2a3a2e'); R(n, p0 + 8, 122, pw4 - 16, 30, '#3e5444');
          n.fillStyle = '#d8e8c8'; n.font = '900 11px Impact, "Arial Black", sans-serif'; n.textAlign = 'center'; n.fillText('THE OLD', ox2, 135); n.fillText('WORKS ➜', ox2, 148); n.textAlign = 'left';
        } else graffiti(n, p0 + 4, 150, pw4 - 8, 30);
      });
      // a green cast on the street through The Old Works, to match its light
      var tint = n.createLinearGradient(SHOPX, 0, ENDX, 0); tint.addColorStop(0, 'rgba(40,90,60,0)'); tint.addColorStop(0.08, 'rgba(40,90,60,.16)'); tint.addColorStop(0.92, 'rgba(40,90,60,.16)'); tint.addColorStop(1, 'rgba(40,90,60,0)');
      // Inbox HQ: a glass tower where the block ends
      var hx = ENDX + 40, hw = NW - hx;
      R(n, hx, 0, hw, 320, '#1e2a3a');
      for (var gy = 8; gy < 260; gy += 16) for (var gx = hx + 8; gx < hx + hw - 8; gx += 20) {
        var gl = n.createLinearGradient(gx, gy, gx + 16, gy + 12); gl.addColorStop(0, rnd() < 0.15 ? '#ffe9a8' : '#5a7a9a'); gl.addColorStop(1, '#22344a');
        n.fillStyle = gl; n.fillRect(gx, gy, 16, 12);
      }
      A(n, 0.12, function () { for (k = 0; k < 6; k++) { n.fillStyle = '#ffffff'; n.beginPath(); n.moveTo(hx + k * 110, 260); n.lineTo(hx + k * 110 + 60, 0); n.lineTo(hx + k * 110 + 80, 0); n.lineTo(hx + k * 110 + 20, 260); n.fill(); } });
      R(n, hx + 60, 236, 300, 84, '#0e1420'); R(n, hx + 160, 250, 90, 70, '#2a3a52'); R(n, hx + 204, 250, 2, 70, '#0e1420');
      n.save(); n.shadowColor = '#ff3b3b'; n.shadowBlur = 14; n.fillStyle = '#ff5a5a'; n.font = '900 28px Impact, "Arial Black", sans-serif'; n.fillText('INBOX HQ', hx + 120, 230); n.restore();
      NEON.push({ x: (hx + 190) / S2, y: 220 / S2, w: 70, c: '#ff3b3b', ph: 0 });

      // ── sidewalk, curb, street ──
      R(n, 0, 320, NW, 52, '#8f8a80');
      for (x = 0; x < NW; x += 48) for (var sy2 = 320; sy2 < 372; sy2 += 26) {
        R(n, x + 1, sy2 + 1, 47, 25, jit('#9a958a', 0.06));
        if (rnd() < 0.25) crack(n, x + rnd() * 40, sy2 + rnd() * 20, 4 + rnd() * 6, 'rgba(40,36,32,.7)');
        if (rnd() < 0.35) A(n, 0.25, function () { n.fillStyle = '#2a2420'; n.beginPath(); n.ellipse(x + rnd() * 40 + 4, sy2 + rnd() * 18 + 4, 4 + rnd() * 8, 2 + rnd() * 4, 0, 0, Math.PI * 2); n.fill(); });   // stains
        for (k = 0; k < 4; k++) if (rnd() < 0.5) R(n, x + rnd() * 46, sy2 + rnd() * 24, 1, 1, '#5e5852');               // gum
        if (rnd() < 0.2) { R(n, x, sy2 + 22, 1, 3, '#4f7a3a'); R(n, x + 2, sy2 + 21, 1, 4, '#5f8a4a'); }             // weeds
      }
      for (i = 0; i < NW / 90; i++) {                                                         // litter
        var lx2 = rnd() * NW, ly2 = 326 + rnd() * 42, lt = rnd();
        if (lt < 0.4) { R(n, lx2, ly2, 6, 3, pick(['#c0392b', '#4a7fc1', '#9aa0a8'])); R(n, lx2, ly2, 1, 3, '#d8d0c0'); }
        else if (lt < 0.7) A(n, 0.85, function () { R(n, lx2, ly2, 10, 7, '#d8d0c0'); R(n, lx2 + 2, ly2 + 2, 6, 1, '#8a857a'); });
        else R(n, lx2, ly2, 3, 1, '#e8e0d0');
      }
      R(n, 0, 372, NW, 3, '#bdb6a8'); R(n, 0, 375, NW, 5, '#77736a');
      for (x = 0; x < NW; x += 6) if (rnd() < 0.15) R(n, x, 372, 3 + rnd() * 4, 2, '#5e5a52');                        // chipped curb
      for (x = 200; x < NW; x += 520 + rnd() * 200) { R(n, x, 374, 34, 6, '#141418'); for (k = x + 2; k < x + 34; k += 4) R(n, k, 375, 2, 5, '#3a3a40'); }   // storm drains
      R(n, 0, 380, NW, 160, '#2a2c33');
      for (i = 0; i < NW * 160 / 9; i++) R(n, rnd() * NW, 380 + rnd() * 160, rnd() < 0.8 ? 1 : 2, 1, pick(['#33363e', '#24262c', '#3a3d45', '#202227', '#2f3138']));
      R(n, 0, 380, NW, 4, '#1a1b20');
      for (i = 0; i < NW / 260; i++) { var px2 = rnd() * NW, py3 = 392 + rnd() * 120, pw2 = 40 + rnd() * 90, ph2 = 14 + rnd() * 30; R(n, px2, py3, pw2, ph2, '#30333b'); A(n, 0.6, function () { n.strokeStyle = '#1a1b20'; n.strokeRect(px2, py3, pw2, ph2); }); }   // patches
      for (i = 0; i < NW / 120; i++) crack(n, rnd() * NW, 390 + rnd() * 140, 6 + rnd() * 14, 'rgba(10,10,12,.8)');
      for (i = 0; i < NW / 200; i++) A(n, 0.35, function () { n.fillStyle = '#0c0c0e'; n.beginPath(); n.ellipse(rnd() * NW, 400 + rnd() * 130, 10 + rnd() * 26, 4 + rnd() * 8, 0, 0, Math.PI * 2); n.fill(); });   // oil
      for (i = 0; i < NW / 300; i++) A(n, 0.18, function () { var tx2 = rnd() * NW, ty2 = 420 + rnd() * 100; line(n, [tx2, ty2, tx2 + 60, ty2 - 6, tx2 + 140, ty2 - 4], '#0a0a0c', 4); });   // skid marks
      for (x = 20; x < NW; x += 96) for (k = 0; k < 48; k += 2) if (rnd() < 0.82) R(n, x + k, 452, 2, 5, rnd() < 0.3 ? '#8a7a3a' : '#c9b04a');   // worn lane paint
      for (x = 300; x < NW; x += 560 + rnd() * 240) {                                         // manholes
        var my = 420 + rnd() * 90; n.fillStyle = '#1c1d22'; n.beginPath(); n.ellipse(x, my, 24, 9, 0, 0, Math.PI * 2); n.fill();
        n.strokeStyle = '#3a3c44'; n.lineWidth = 1; for (k = -18; k <= 18; k += 6) { n.beginPath(); n.moveTo(x + k, my - 7); n.lineTo(x + k, my + 7); n.stroke(); }
        n.beginPath(); n.ellipse(x, my, 24, 9, 0, 0, Math.PI * 2); n.stroke();
        STEAM.push({ x: x / S2, y: my / S2, ph: rnd() * 100 });
      }
      for (x = 140; x < NW; x += 380 + rnd() * 300) {                                         // puddles with neon in them
        var pyy = 400 + rnd() * 120, pw3 = 40 + rnd() * 60, pc = pick(NEONS);
        n.fillStyle = '#1a2230'; n.beginPath(); n.ellipse(x, pyy, pw3, 7 + rnd() * 5, 0, 0, Math.PI * 2); n.fill();
        A(n, 0.55, function () { for (k = 0; k < 5; k++) R(n, x - pw3 * 0.6 + rnd() * pw3 * 1.2, pyy - 3 + rnd() * 6, 8 + rnd() * 16, 1, pc); });
        A(n, 0.35, function () { R(n, x - pw3 * 0.5, pyy - 2, pw3 * 0.6, 1, '#c8d8e8'); });
      }
      n.fillStyle = tint; n.fillRect(SHOPX, 320, ENDX - SHOPX, 220);
      // street furniture on the sidewalk
      for (x = 240; x < ENDX; x += 480) {
        if (Math.abs(x - SHOPX) < 120 || Math.abs(x - ENDX) < 520) continue;          // not inside the overpass pillars or the boss's arena
        var lx = x + rnd() * 40;
        R(n, lx - 6, 340, 16, 8, '#1e2a22'); R(n, lx - 3, 160, 6, 182, '#26352a'); R(n, lx - 2, 160, 1, 182, '#3e5444');   // lamp post
        line(n, [lx, 164, lx + 6, 152, lx + 26, 150], '#26352a', 4); R(n, lx + 20, 148, 20, 7, '#1a2420'); R(n, lx + 22, 155, 16, 4, '#ffe9a8');
        var pool = n.createRadialGradient(lx + 30, 360, 4, lx + 30, 360, 110); pool.addColorStop(0, 'rgba(255,220,150,.28)'); pool.addColorStop(1, 'rgba(255,220,150,0)');
        n.fillStyle = pool; n.fillRect(lx - 80, 300, 220, 140);
        LAMPS.push({ x: (lx + 30) / S2, y: 157 / S2, ph: rnd() * 100 });
        var hx2 = lx + 130; R(n, hx2, 334, 14, 22, '#a8261e'); R(n, hx2 - 3, 340, 20, 5, '#c0392b'); R(n, hx2 + 2, 330, 10, 5, '#c0392b'); R(n, hx2 + 3, 334, 2, 20, '#d85a4a'); R(n, hx2 - 1, 356, 16, 3, '#6a1810');   // hydrant
        var nb = lx + 230; [['#2a5aa8', '#4a7fc8'], ['#c0392b', '#e05a4a'], ['#e8c040', '#f8e070']].slice(0, 1 + Math.floor(rnd() * 3)).forEach(function (c2, q) {
          R(n, nb + q * 22, 330, 20, 26, c2[0]); R(n, nb + q * 22, 330, 20, 3, c2[1]); R(n, nb + q * 22 + 3, 336, 14, 9, '#d8e0e8'); R(n, nb + q * 22 + 2, 356, 3, 6, '#2a2a2a'); R(n, nb + q * 22 + 15, 356, 3, 6, '#2a2a2a');
        });
        var tc = lx + 330; R(n, tc, 332, 20, 28, '#5a5f66'); for (k = tc + 2; k < tc + 20; k += 4) R(n, k, 334, 1, 24, '#3a3f46'); R(n, tc - 2, 328, 24, 4, '#6b7076');
        R(n, tc + 2, 322, 6, 7, '#d8d0c0'); R(n, tc + 10, 324, 7, 5, '#c0392b'); R(n, tc + 22, 354, 6, 4, '#d8d0c0');       // overflowing
        R(n, lx + 400, 334, 3, 26, '#3a3f46'); R(n, lx + 397, 326, 9, 10, '#6b7076'); R(n, lx + 399, 328, 5, 4, '#1a2a3a');   // parking meter
      }
    })();
    // A dark edge around the screen, for the mood.
    var VIG = canvas(W * S2, H * S2); (function () { var c = VIG.getContext('2d'), gr = c.createRadialGradient(W, H, H * 0.6, W, H, W * 1.15); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = gr; c.fillRect(0, 0, W * S2, H * S2); })();
    var PAPER = { x: -100, y: 200, t: 0 };

    // ── the fighters ──
    function fighter(name, av, frames, head, x, y, ai, poses) {
      return { side: 'us', name: name, av: av, frames: frames, head: head, poses: poses || null, x: x, y: y, z: 0, vz: 0, face: 1, hp: 100, max: 100, state: 'idle', t: 0, walk: 0,
        combo: 0, comboT: 0, inv: 0, ai: ai, cd: 0, w: 20, hit: {} };
    }
    var P1 = fighter(me.name, me.avatar, pics[0], pics[2], 80, 220, false, pics[6]);
    var P2 = mate ? fighter(mate.name, mate.avatar, pics[1], pics[3], 50, 244, true, pics[7]) : null;
    var us = P2 ? [P1, P2] : [P1];
    var FOE = {
      note: { name: 'Sticky Note', hp: 10, w: 18, speed: 1.5, dmg: 5, reach: 20, wind: 14, pts: 100 },
      pile: { name: 'Paperwork Pile', hp: 28, w: 28, speed: 0.75, dmg: 9, reach: 26, wind: 20, pts: 250 },
      cloud: { name: 'Burnout Cloud', hp: 16, w: 32, speed: 1.0, dmg: 10, reach: 0, wind: 36, pts: 300 },
      inbox: { name: 'THE INBOX', hp: 180, w: 60, speed: 1.1, dmg: 14, reach: 34, wind: 30, pts: 5000 }
    };
    var WAVES = [
      { at: 0, foes: ['note', 'note', 'note'] },
      { at: 380, foes: ['note', 'pile', 'note', 'note'] },
      { at: 860, foes: ['cloud', 'pile', 'note', 'note', 'cloud'] },
      { at: 1380, foes: ['pile', 'pile', 'cloud', 'note', 'note', 'note'] },
      { at: 2000, foes: ['pile', 'cloud', 'note', 'note', 'pile'] },
      { at: 2520, foes: ['cloud', 'cloud', 'pile', 'pile', 'note', 'note', 'note'] },
      { at: LEN - W, foes: ['inbox'], boss: true }
    ];
    var foes = [], shots = [], items = [], fx = [], crates = [[300, 214], [1150, 244], [1720, 200], [2240, 236], [2760, 206]].map(function (c) { return { x: c[0], y: c[1], hp: 1 }; });
    var cam = 0, lock = 0, wave = -1, waveLive = false, score = 0, calm = 0, frame = 0, shake = 0, lastFoe = null, lastFoeT = 0, boss = null, continues = 2, hitstop = 0;
    var mode = 'intro', modeT = 0, finished = false, raf = 0, startAt = Date.now(), summoned = 0, queue = [];

    // ── input ──
    var KEYS = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down',
      j: 'punch', J: 'punch', z: 'punch', Z: 'punch', k: 'jump', K: 'jump', x: 'jump', X: 'jump', ' ': 'jump', l: 'calm', L: 'calm', c: 'calm', C: 'calm', Escape: 'pause', p: 'pause', P: 'pause' };
    var held = {}, tap = {};
    function press(k) { if (!held[k]) tap[k] = true; held[k] = true; }
    function onKey(e) {
      var k = KEYS[e.key]; if (!k) return;
      e.preventDefault(); e.stopPropagation();
      if (e.type === 'keydown') { if (k === 'pause') { if (!e.repeat) togglePause(); return; } press(k); } else held[k] = false;
    }
    window.addEventListener('keydown', onKey, true); window.addEventListener('keyup', onKey, true);
    $$('[data-k]', ov).forEach(function (b) {
      var k = b.dataset.k;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); ov.classList.add('touch'); press(k); b.setPointerCapture && b.setPointerCapture(e.pointerId); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { b.addEventListener(t, function () { held[k] = false; }); });
    });
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ov.classList.add('touch');
    function onHide() { if (document.hidden && mode === 'play') togglePause(); }
    document.addEventListener('visibilitychange', onHide);
    function togglePause() { if (mode === 'play') { mode = 'paused'; showMsg('<b>Paused</b><div class="small" style="margin:6px 0;text-align:left">Arrows/WASD move · <b>J</b>/<b>Z</b> punch (mash = 6-hit combo) · <b>K</b>/<b>X</b>/Space jump · punch mid-air = flying kick · <b>L</b>/<b>C</b> deep breath when CALM is full · <b>Esc</b> resume</div><div class="row" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn primary" data-br="resume">Resume</button><button class="btn" data-br="quit">Quit</button></div>'); } else if (mode === 'paused') { mode = 'play'; showMsg(''); } }
    function showMsg(html) {
      var el = $('.br-msg', ov); el.innerHTML = html; el.classList.toggle('on', !!html);
      $$('[data-br]', el).forEach(function (b) {
        b.onclick = function () {
          var a = b.dataset.br;
          if (a === 'resume') togglePause();
          else if (a === 'quit') quit();
          else if (a === 'continue') { continues--; P1.hp = P1.max; P1.state = 'idle'; P1.inv = 150; mode = 'play'; showMsg(''); }
          else if (a === 'again') { quit(); brawlStart(me, mate); }
        };
      });
    }
    function quit() {
      cancelAnimationFrame(raf); finished = true; BrawlMusic.stop(); Snd.game(null);
      window.removeEventListener('keydown', onKey, true); window.removeEventListener('keyup', onKey, true);
      document.removeEventListener('visibilitychange', onHide);
      ov.remove();
    }
    ov.brawlQuit = quit;

    // ── helpers ──
    function clampY(y) { return Math.max(TOP, Math.min(BOT, y)); }
    function alive(f) { return f && f.hp > 0 && f.state !== 'rest'; }
    function text(x, y, t, col) { fx.push({ k: 'txt', x: x, y: y, t: 0, s: t, c: col || '#fff' }); }
    function spark(x, y) { fx.push({ k: 'spark', x: x, y: y, t: 0 }); }
    function dust(x, y) { fx.push({ k: 'dust', x: x, y: y, t: 0 }); }
    function speedlines(x, y) { fx.push({ k: 'speed', x: x, y: y, t: 0 }); }
    function hurt(target, dmg, from, heavy) {
      if (target.inv > 0 || target.hp <= 0 || target.state === 'down' || target.state === 'rest') return false;
      target.hp = Math.max(0, target.hp - dmg);
      var dir = target.x < from.x ? -1 : 1;
      if (target.kind === 'inbox') { target.flash = 8; if (target.hp <= 0) { target.state = 'down'; target.t = 0; } return true; }
      if (heavy || target.hp <= 0) { target.state = 'down'; target.t = 0; target.vx = dir * 3; target.vz = 3; target.z = Math.max(target.z, 1); }
      else { target.state = 'hurt'; target.t = 0; target.vx = dir * 1.6; }
      target.face = -dir;
      if (target.side === 'us') { target.inv = heavy ? 0 : 20; shake = Math.max(shake, heavy ? 8 : 4); }
      return true;
    }
    function reaches(att, tg, reach, zTop) {
      var dx = tg.x - att.x;
      if (dx * att.face < -4) return false;
      return Math.abs(dx) <= reach + (tg.w || 20) / 2 && Math.abs(tg.y - att.y) <= 12 && (tg.z || 0) <= zTop && (tg.z || 0) >= att.z - 14;
    }

    // ── our side: player and partner ──
    function attack(f, kind) {
      f.state = kind; f.t = 0; f.hit = {};
      Snd.swing();
    }
    function landHits(f) {
      var kick = f.state === 'kick', cb = f.combo || 1, fin = f.state === 'punch' && cb >= 6, launch = f.state === 'punch' && cb === 5;
      var reach = kick ? 30 : fin ? 32 : 24 + cb, dmg = kick ? 10 : [0, 6, 6, 8, 8, 10, 14][cb] || 6, zTop = kick ? f.z + 34 : 16;
      foes.forEach(function (e, i) {
        if (f.hit['f' + i] || e.hp <= 0 || !reaches(f, e, reach, zTop)) return;
        f.hit['f' + i] = 1;
        if (hurt(e, dmg, f, kick || cb >= 5)) {
          Snd.hit(); spark(e.x - f.face * 6, e.y - (e.z || 0) - 22);
          score += dmg * 10; lastFoe = e; lastFoeT = 120;
          if (!f.ai) calm = Math.min(100, calm + 7);
          // the combo counter: every landed hit in the window chains up
          f.chain = (f.chainT > 0 ? (f.chain || 0) : 0) + 1; f.chainT = 55;
          if (f.chain >= 2) text(f.x, f.y - 72, f.chain + ' HITS!', f.chain >= 5 ? '#ffd84a' : '#ffffff');
          if (launch && e.hp > 0) { e.vz = 5.5; e.z = Math.max(e.z || 0, 2); text(e.x, e.y - 46, 'LAUNCH!', '#8fd3f0'); }   // uppercut pops them skyward
          if (fin) { hitstop = 5; shake = Math.max(shake, 10); speedlines(f.x + f.face * 14, f.y - 30); text(e.x, e.y - 46, 'FINISH!', '#ff6b6b'); e.vx = (e.x < f.x ? -1 : 1) * 5.5; Snd.ko(); }
          if (e.hp <= 0) { score += FOE[e.kind].pts; text(e.x, e.y - 50, '+' + FOE[e.kind].pts, '#ffe08a'); drop(e); Snd.ko(); hitstop = Math.max(hitstop, e.kind === 'inbox' ? 10 : 5); shake = Math.max(shake, 8); }
        }
      });
      crates.forEach(function (c, i) {
        if (c.hp <= 0 || f.hit['c' + i] || Math.abs(c.x - f.x) > reach + 10 || Math.abs(c.y - f.y) > 12 || (c.x - f.x) * f.face < -4) return;
        f.hit['c' + i] = 1; c.hp = 0; Snd.hit(); spark(c.x, c.y - 12); score += 50;
        items.push({ x: c.x, y: c.y, kind: i % 2 ? 'water' : 'coffee' });
      });
    }
    function drop(e) {
      var r = (e.x * 7 + frame) % 100;
      if (e.kind === 'pile' && r < 35) items.push({ x: e.x, y: e.y, kind: 'coffee' });
      else if (r < 10) items.push({ x: e.x, y: e.y, kind: 'water' });
    }
    function stepUs(f, ctl) {
      f.t++; if (f.inv > 0) f.inv--; if (f.comboT > 0) f.comboT--;
      if (f.chainT > 0) { f.chainT--; if (!f.chainT) f.chain = 0; }
      if (f.state === 'rest') { if (f.t > 240) { f.state = 'idle'; f.hp = 60; f.inv = 90; text(f.x, f.y - 70, 'Back from break!', '#8fe3c8'); } return; }
      if (f.state === 'down') {
        f.x += f.vx; f.vx *= 0.9; f.vz -= GRAV; f.z = Math.max(0, f.z + f.vz);
        if (f.t > 55) {
          if (f.hp <= 0) {
            if (f.ai) { f.state = 'rest'; f.t = 0; text(f.x, f.y - 70, 'Taking a break…', '#cfd8e3'); }
            else if (mode === 'play') gameOver();
          } else { f.state = 'idle'; f.inv = 70; }
        }
        return;
      }
      if (f.state === 'hurt') { f.x += f.vx; f.vx *= 0.85; if (f.t > 16) f.state = 'idle'; return; }
      var busy = f.state === 'punch' || f.state === 'calm';
      if (f.state === 'punch' && f.t >= 4 && f.t <= 8) landHits(f);
      if (f.state === 'punch' && f.t > (f.combo >= 6 ? 22 : f.combo >= 5 ? 16 : 13)) { f.state = 'idle'; f.comboT = 18; }
      if (f.state === 'calm' && f.t > 40) f.state = 'idle';
      // moving
      var mx = (ctl.right ? 1 : 0) - (ctl.left ? 1 : 0), my = (ctl.down ? 1 : 0) - (ctl.up ? 1 : 0);
      if (!busy) {
        f.x += mx * 1.7; f.y = clampY(f.y + my * 1.1);
        if (mx) f.face = mx;
        f.walk = (mx || my) && f.z === 0 ? f.walk + 1 : 0;
      }
      f.x = Math.max(cam + 12, Math.min(cam + W - 12, f.x));
      // jumping and the flying kick
      if (f.z > 0 || f.vz) {
        f.vz -= GRAV; f.z += f.vz;
        if (f.z <= 0) { f.z = 0; if (f.vz < -2.5) dust(f.x, f.y); f.vz = 0; if (f.state === 'kick' || f.state === 'jump') f.state = 'idle'; }
        if (f.state === 'kick') landHits(f);
      }
      if (ctl.jump && f.z === 0 && !busy) { f.vz = 4.3; f.z = 0.1; f.state = 'jump'; }
      if (ctl.punch && !busy) {
        if (f.z > 0) { if (f.state !== 'kick') attack(f, 'kick'); }
        else { f.combo = f.comboT > 0 ? f.combo % 6 + 1 : 1; attack(f, 'punch'); }   // mash J: the 6-hit auto-combo chains itself
      }
      if (ctl.calm && !f.ai && calm >= 100 && f.z === 0 && !busy) deepBreath(f);
    }
    function deepBreath(f) {
      calm = 0; f.state = 'calm'; f.t = 0; f.inv = 60;
      fx.push({ k: 'ring', x: f.x, y: f.y, t: 0 }); text(f.x, f.y - 84, 'Deep breath…', '#8fe3c8'); Snd.calm();
      foes.forEach(function (e) {
        if (e.hp <= 0 || e.x < cam - 10 || e.x > cam + W + 10) return;
        var before = e.hp; hurt(e, e.kind === 'inbox' ? 20 : 14, f, true); score += (before - e.hp) * 10;
        if (e.hp <= 0) { score += FOE[e.kind].pts; drop(e); }
      });
      us.forEach(function (u) { if (u !== f && u.hp > 0) u.hp = Math.min(u.max, u.hp + 15); });
    }
    function mateBrain(f) {
      var c = {};
      if (!alive(f) || f.state === 'down' || f.state === 'hurt') return c;
      var tgt = null, best = 1e9;
      foes.forEach(function (e) { if (e.hp <= 0) return; var d = Math.abs(e.x - f.x) + Math.abs(e.y - f.y) * 2; if (d < best) { best = d; tgt = e; } });
      var gx, gy;
      if (!tgt) { gx = P1.x - 34 * P1.face; gy = clampY(P1.y + 16); }
      else { var sideX = f.x < tgt.x ? -1 : 1; gx = tgt.x + sideX * (tgt.w / 2 + 14); gy = tgt.y; }
      if (Math.abs(gx - f.x) > 3) c[gx > f.x ? 'right' : 'left'] = true;
      if (Math.abs(gy - f.y) > 2) c[gy > f.y ? 'down' : 'up'] = true;
      if (tgt) {
        var dx = tgt.x - f.x, close = Math.abs(dx) < tgt.w / 2 + 22 && Math.abs(tgt.y - f.y) < 8;
        if (close) { delete c.left; delete c.right; f.face = dx > 0 ? 1 : -1; }
        if (close && f.cd <= 0) {
          if ((tgt.z || 0) > 16) { if (f.z === 0) c.jump = true; else if (f.vz < 1) c.punch = true; }
          else c.punch = true;
          f.cd = f.combo >= 6 ? 34 : 9 + (frame % 9);
        }
      }
      if (f.cd > 0) f.cd--;
      return c;
    }

    // ── the stressors ──
    function spawn(kind, k, n) {
      var side = kind === 'inbox' ? 1 : (k % 2 ? -1 : 1), d = FOE[kind];
      var e = { side: 'them', kind: kind, x: side > 0 ? cam + W + 24 + k * 18 : cam - 24 - k * 14, y: clampY(TOP + 12 + ((k * 29) % (BOT - TOP - 16))), z: kind === 'cloud' ? 32 : 0, vz: 0, vx: 0,
        face: -side, hp: d.hp, max: d.hp, w: d.w, state: 'walk', t: 0, cd: 40 + k * 25, slot: (k % 3) - 1, flash: 0, anim: k * 7 };
      if (kind === 'inbox') { e.y = 220; boss = e; }
      foes.push(e);
    }
    function nearestUs(e) {
      var best = null, bd = 1e9;
      us.forEach(function (u) { if (!alive(u) || u.hp <= 0) return; var d = Math.abs(u.x - e.x) + Math.abs(u.y - e.y) * 2 + (u.ai ? 40 : 0); if (d < bd) { bd = d; best = u; } });
      return best;
    }
    function stepFoe(e) {
      var d = FOE[e.kind]; e.t++; e.anim++; if (e.flash > 0) e.flash--; if (e.cd > 0) e.cd--;
      if (e.state === 'down') {
        e.x += e.vx; e.vx *= 0.9; e.vz -= GRAV; e.z = Math.max(e.kind === 'cloud' && e.hp > 0 ? 0 : 0, e.z + e.vz);
        if (e.t > (e.hp <= 0 ? 40 : 45)) { if (e.hp <= 0) e.gone = true; else { e.state = 'walk'; e.t = 0; if (e.kind === 'cloud') e.z = 32; } }
        return;
      }
      if (e.state === 'hurt') { e.x += e.vx; e.vx *= 0.85; if (e.t > 14) { e.state = 'walk'; e.t = 0; } return; }
      var tg = nearestUs(e); if (!tg) return;
      if (e.kind === 'inbox') return stepBoss(e, tg);
      if (e.kind === 'cloud') {
        if (e.state === 'tired') { e.z = Math.max(6, e.z - 1); if (e.t > 80) { e.state = 'walk'; e.t = 0; } return; }
        if (e.state === 'charge') {
          if (e.t > d.wind) {
            fx.push({ k: 'bolt', x: e.x, y: e.y, z: e.z, t: 0 }); Snd.zap();
            us.forEach(function (u) { if (Math.abs(u.x - e.x) < 15 && Math.abs(u.y - e.y) < 10 && u.z < 20) hurt(u, d.dmg, e, true); });
            e.state = 'tired'; e.t = 0;
          }
          return;
        }
        e.z += (32 - e.z) * 0.05;
        var cx = tg.x - e.x, cy = tg.y - e.y;
        e.x += Math.max(-d.speed, Math.min(d.speed, cx * 0.05)); e.y = clampY(e.y + Math.max(-0.7, Math.min(0.7, cy * 0.05)));
        if (Math.abs(cx) < 8 && Math.abs(cy) < 8 && e.cd <= 0) { e.state = 'charge'; e.t = 0; e.cd = 120; }
        return;
      }
      if (e.state === 'wind') {
        if (e.t === d.wind) { if (Math.abs(tg.x - e.x) <= d.reach + 12 && Math.abs(tg.y - e.y) < 12 && tg.z < 20) { if (hurt(tg, d.dmg, e, e.kind === 'pile')) { Snd.hit(); spark(tg.x, tg.y - 40); } } }
        if (e.t > d.wind + 12) { e.state = 'walk'; e.t = 0; e.cd = 50 + (e.anim % 40); }
        return;
      }
      var dx = tg.x - e.x, dy = tg.y - e.y, want = (tg.x > e.x ? -1 : 1) * (d.reach + 6);
      e.face = dx > 0 ? 1 : -1;
      if (e.kind === 'pile' && Math.abs(dy) < 10 && Math.abs(dx) > 70 && Math.abs(dx) < 220 && e.cd <= 0) {
        shots.push({ x: e.x + e.face * 14, y: e.y, z: 28, vx: e.face * 2.6, vy: 0, kind: 'paper', dmg: 6, t: 0 }); e.cd = 110; e.state = 'wind'; e.t = d.wind + 2; return;
      }
      var gx = tg.x + want, gy = tg.y + e.slot * 6;
      if (Math.abs(gx - e.x) > 2) e.x += Math.sign(gx - e.x) * d.speed;
      if (Math.abs(gy - e.y) > 2) e.y = clampY(e.y + Math.sign(gy - e.y) * d.speed * 0.6);
      if (Math.abs(dx) <= d.reach + 10 && Math.abs(dy) < 10 && e.cd <= 0) { e.state = 'wind'; e.t = 0; }
    }
    function stepBoss(e, tg) {
      var d = FOE.inbox;
      if (e.hp < e.max * 0.5 && summoned < 1) { summoned = 1; spawn('note', 1); spawn('note', 2); text(e.x, e.y - 90, 'New messages!', '#ff8a8a'); }
      if (e.hp < e.max * 0.25 && summoned < 2) { summoned = 2; spawn('note', 3); spawn('note', 4); spawn('cloud', 5); text(e.x, e.y - 90, 'Reply-all!', '#ff8a8a'); }
      if (e.state === 'walk') {
        var dx = tg.x - e.x, dy = tg.y - e.y; e.face = dx > 0 ? 1 : -1;
        if (Math.abs(dx) > 50) e.x += Math.sign(dx) * d.speed; if (Math.abs(dy) > 3) e.y = clampY(e.y + Math.sign(dy) * 0.8);
        if (e.cd <= 0) {
          var pick = (e.anim >> 4) % 3;
          e.state = ['charge', 'spit', 'slam'][pick]; e.t = 0; e.hitDone = {};
          if (e.state === 'slam') { e.tx = tg.x; e.ty = tg.y; }
        } else if (Math.abs(dx) < 40 && Math.abs(dy) < 12 && e.t % 50 === 0) { if (hurt(tg, 8, e, false)) { Snd.hit(); spark(tg.x, tg.y - 40); } }
        return;
      }
      if (e.state === 'charge') {
        if (e.t < 40) { e.x += (e.t % 4 < 2 ? 1 : -1); return; }                  // shaking: it's coming
        if (e.t === 40) { e.vx = e.face * 5; Snd.swing(); }
        e.x += e.vx;
        us.forEach(function (u, i) { if (!e.hitDone[i] && Math.abs(u.x - e.x) < 32 && Math.abs(u.y - e.y) < 14 && u.z < 40) { e.hitDone[i] = 1; if (hurt(u, d.dmg, e, true)) Snd.hit(); } });
        if (e.x < cam + 40 || e.x > cam + W - 40 || e.t > 140) { e.x = Math.max(cam + 40, Math.min(cam + W - 40, e.x)); e.state = 'walk'; e.t = 1; e.cd = 90; }
        return;
      }
      if (e.state === 'spit') {
        if (e.t === 24 || e.t === 44) [-0.7, 0, 0.7].forEach(function (vy) { shots.push({ x: e.x + e.face * 26, y: e.y, z: 34, vx: e.face * 3.2, vy: vy, kind: 'mail', dmg: 6, t: 0 }); });
        if (e.t > 70) { e.state = 'walk'; e.t = 1; e.cd = 80; }
        return;
      }
      if (e.state === 'slam') {
        if (e.t < 30) { e.z = Math.sin(e.t / 30 * Math.PI) * 70; e.x += (e.tx - e.x) * 0.08; e.y = clampY(e.y + (e.ty - e.y) * 0.08); return; }
        if (e.t === 30) {
          e.z = 0; shake = 14; fx.push({ k: 'wave', x: e.x, y: e.y, t: 0 }); Snd.thud();
          us.forEach(function (u) { if (Math.abs(u.x - e.x) < 58 && Math.abs(u.y - e.y) < 22 && u.z < 6) hurt(u, 12, e, true); });
        }
        if (e.t > 60) { e.state = 'walk'; e.t = 1; e.cd = 100; }
      }
    }

    // ── one frame of the game ──
    function step() {
      frame++; modeT++;
      if (hitstop > 0) { hitstop--; fx.forEach(function (f) { f.t++; }); return; }   // freeze-frames: the world holds its breath
      if (mode === 'intro') { if (tap.punch || tap.jump || modeT > 1200) { mode = 'play'; modeT = 0; BrawlMusic.start(); showMsg(''); } }
      var ctl = mode === 'play' ? { left: held.left, right: held.right, up: held.up, down: held.down, punch: tap.punch, jump: tap.jump, calm: tap.calm } : {};
      tap = {};
      if (mode === 'play' || mode === 'intro' || mode === 'over') {
        stepUs(P1, mode === 'play' ? ctl : {});
        if (P2) stepUs(P2, mode === 'play' ? mateBrain(P2) : {});
        foes.forEach(stepFoe); foes = foes.filter(function (e) { return !e.gone; });
      }
      if (mode !== 'play') return;
      // waves: the camera stops at each until its stressors are gone
      if (!waveLive && wave + 1 < WAVES.length && cam >= WAVES[wave + 1].at - 2) {
        wave++; waveLive = true; lock = WAVES[wave].at;
        WAVES[wave].foes.forEach(function (k, i) { queue.push({ at: frame + i * 42, kind: k, k: i }); });
        text(cam + W / 2, 96, WAVES[wave].boss ? 'FINAL WAVE' : 'WAVE ' + (wave + 1), '#ffe08a');
        if (WAVES[wave].boss) { text(cam + W / 2, 110, 'THE INBOX', '#ff6b6b'); Snd.alarm(); BrawlMusic.setIntensity(1); }
      }
      queue = queue.filter(function (q) { if (frame < q.at) return true; spawn(q.kind, q.k); return false; });
      if (waveLive && !queue.length && foes.length === 0) {           // every stressor in the wave has come and gone
        waveLive = false; lock = wave + 1 < WAVES.length ? WAVES[wave + 1].at : LEN - W;
        if (WAVES[wave].boss) { win(); return; }
      }
      var want = Math.max(0, Math.min(waveLive ? lock : (wave + 1 < WAVES.length ? WAVES[wave + 1].at : LEN - W), P1.x - 190));
      if (want > cam) cam = Math.min(want, cam + 2.2);
      // thrown things
      shots.forEach(function (s) {
        s.t++; s.x += s.vx; s.y += s.vy;
        us.forEach(function (u) { if (!s.done && Math.abs(u.x - s.x) < 12 && Math.abs(u.y - s.y) < 10 && u.z < s.z) { s.done = true; if (hurt(u, s.dmg, s, false)) { Snd.hit(); spark(u.x, u.y - 40); } } });
      });
      shots = shots.filter(function (s) { return !s.done && s.x > cam - 40 && s.x < cam + W + 40 && s.t < 300; });
      // pick-ups
      items = items.filter(function (it) {
        var taker = us.filter(function (u) { return alive(u) && Math.abs(u.x - it.x) < 14 && Math.abs(u.y - it.y) < 10 && u.z < 4; })[0];
        if (!taker) return true;
        var heal = it.kind === 'coffee' ? 35 : 20; taker.hp = Math.min(taker.max, taker.hp + heal); score += 50;
        text(it.x, it.y - 30, (it.kind === 'coffee' ? '☕ +' : '💧 +') + heal, '#8fe3c8'); Snd.coin();
        return false;
      });
      fx.forEach(function (f) { f.t++; }); fx = fx.filter(function (f) { return f.t < (f.k === 'txt' ? 60 : f.k === 'ring' ? 40 : f.k === 'wave' ? 26 : f.k === 'bolt' ? 14 : f.k === 'dust' ? 18 : f.k === 'speed' ? 10 : 12); });
      if (lastFoeT > 0) lastFoeT--; if (shake > 0) shake--;
    }
    function gameOver() {
      if (continues > 0) {
        showMsg('<b>Take a breather?</b><div class="small" style="margin:6px 0">' + continues + ' deep breath' + (continues === 1 ? '' : 's') + ' left. Score so far: ' + score.toLocaleString() + '</div>' +
          '<div class="row" style="justify-content:center;gap:8px"><button class="btn primary" data-br="continue">Keep going</button><button class="btn" data-br="quit">Call it a day</button></div>');
        P1.hp = 0; P1.state = 'down';
        mode = 'gameover';
        return;
      }
      mode = 'over'; finish(false);
    }
    function win() {
      mode = 'won';
      var secs = Math.round((Date.now() - startAt) / 1000), tBonus = Math.max(0, 3000 - secs * 10), hBonus = P1.hp * 20;
      score += tBonus + hBonus;
      Snd.fanfare();
      finish(true, '<div class="small">Time bonus ' + tBonus.toLocaleString() + ' · health bonus ' + hBonus.toLocaleString() + '</div>');
    }
    function finish(cleared, extra) {
      var head = cleared ? '<div class="br-big">INBOX ZERO!</div><div>Stress Street is calm again.</div>' : '<div class="br-big">Rough day.</div><div>The stressors win this one. Tomorrow is a new day.</div>';
      showMsg(head + (extra || '') + '<div style="margin-top:6px">Score <b>' + score.toLocaleString() + '</b></div><div class="br-res small">Saving your score…</div>' +
        '<div class="row" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn primary" data-br="again">Play again</button><button class="btn" data-br="quit">Close</button></div>');
      A.api('appSocialBrawlDone', { score: score, cleared: cleared }).then(function (r) {
        var el = $('.br-res', ov); if (!el) return;
        el.innerHTML = (r.newBest ? '🎉 New best! ' : 'Your best: ' + r.best.toLocaleString() + '. ') + (r.gold ? ' <b>+🪙 ' + r.gold + '</b> for this week\'s clear.' : '') +
          '<div style="margin-top:6px;text-align:left">' + brawlBoardHtml(r.board) + '</div>';
        if (r.gold) Snd.coin();
      }).catch(function (e) { var el = $('.br-res', ov); if (el) el.textContent = 'Couldn\'t save the score: ' + e.message; });
    }

    // ── drawing ──
    function R(x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
    function shadow(x, y, w, z) { g.fillStyle = 'rgba(0,0,0,' + Math.max(0.12, 0.32 - z / 200) + ')'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y), Math.max(5, w / 2 - z / 8), 4, 0, 0, Math.PI * 2); g.fill(); }
    function drawUs(f) {
      var sx = f.x - cam, sy = f.y - f.z;
      shadow(sx, f.y, 26, f.z);
      if (f.inv > 0 && f.state !== 'down' && f.state !== 'rest' && frame % 6 < 3) return;
      var img = f.frames[f.walk ? 1 + (f.walk >> 2) % 8 : 0], w = img.width, h = img.height;
      var pz = f.poses && poseOf(f);
      if (pz) return drawPose(f, pz, sx, sy, h);
      var bob = (f.state === 'idle' && f.z === 0) ? Math.sin(frame / 14 + f.x * 0.13) * 1.5 : 0;
      g.save(); g.translate(Math.round(sx), Math.round(sy + bob));
      if (f.face < 0) g.scale(-1, 1);
      if (f.state === 'down' || f.state === 'rest') { g.translate(h / 2 - 6, -w / 2 + 14); g.rotate(-Math.PI / 2); g.drawImage(img, -w / 2, -h); g.restore(); if (f.state === 'rest') { g.fillStyle = '#cfd8e3'; g.font = 'bold 9px monospace'; g.fillText('z z', sx + 10, sy - 26 - (frame >> 3) % 6); } return; }
      var cb = f.combo || 1;
      var lunge = f.state === 'punch' && f.t >= 3 && f.t <= 10 ? (cb >= 6 ? 7 : cb >= 4 ? 5 : 3) : 0;
      if (f.state === 'hurt') g.rotate(-0.12);
      if (f.state === 'punch' && f.t < 3) g.scale(1.07, 0.93);                     // anticipation crouch
      else if (f.state === 'punch' && f.t <= 10) g.scale(0.96, 1.05);              // extension stretch
      g.drawImage(img, -w / 2 + lunge, -h + 2);
      var skin = (f.av && f.av.skin) || '#e8ab7e', ink = '#2a1c17';
      if (f.state === 'punch' && f.t >= 3 && f.t <= 10) {                          // per-hit poses: jab, cross, hooks, uppercut, slam
        var top = (f.av && f.av.topColor) || '#4a7fc1';
        var ay = -h * (cb === 5 ? 0.7 : cb === 4 ? 0.42 : cb === 2 ? 0.62 : 0.55);
        var len = cb >= 6 ? 20 : cb >= 4 ? 16 : 14;
        if (cb >= 6) {                                                            // overhead slam
          R(lunge - 2, -h * 0.98, 6, 17, ink); R(lunge - 1, -h * 0.98, 4, 17, top);
          R(lunge - 4, -h * 0.98 + 15, 10, 8, ink); R(lunge - 3, -h * 0.98 + 16, 8, 6, skin);
        } else if (cb === 5) {                                                    // rising uppercut
          var uy = ay - (f.t - 3) * 2.2;
          R(lunge + 2, uy, 6, 15, ink); R(lunge + 3, uy, 4, 15, top);
          R(lunge + 1, uy - 6, 8, 8, ink); R(lunge + 2, uy - 5, 6, 6, skin);
        } else {                                                                  // jab / cross / hooks
          R(lunge + 2, ay - 1, len + 2, 6, ink); R(lunge + 3, ay, len, 4, top);
          R(lunge + len + 1, ay - 2, 7, 8, ink); R(lunge + len + 2, ay - 1, 5, 6, skin);
        }
        if (cb >= 3) {                                                            // swoosh arc on the heavy hits
          g.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 0.55 - (f.t - 3) * 0.07) + ')'; g.lineWidth = 3;
          g.beginPath(); g.arc(lunge + 8, ay, 15 + (f.t - 3) * 2.5, -0.9, 0.9); g.stroke();
        }
      }
      if (f.state === 'kick') {                                                   // the flying kick: leg out
        var ky = -h * 0.32;
        R(0, ky - 1, 22, 7, ink); R(1, ky, 18, 5, (f.av && f.av.bottomColor) || '#2b3a55'); R(17, ky - 2, 8, 9, ink); R(18, ky - 1, 6, 7, '#3a3a3a');
      }
      if (f.state === 'calm') { g.globalAlpha = 0.5; g.fillStyle = '#8fe3c8'; g.beginPath(); g.arc(0, -h / 2, 22 + (f.t % 10), 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
      g.restore();
    }
    /** The painted pose for what a fighter is doing, or null (walking and standing use the walk frames). */
    function poseOf(f) {
      var P = f.poses, cb = f.combo || 1, st = f.state, t = f.t;
      function pick(k, i) { var a = P[k]; return a && a.length ? { im: a[Math.min(a.length - 1, i)], fast: true, k: k } : null; }
      if (st === 'down' || st === 'rest') return pick('down', t > 18 ? 1 : 0) && Object.assign(pick('down', t > 18 ? 1 : 0), { fast: t < 10 });
      if (st === 'hurt') return pick('hurt', t < 7 ? 0 : 1);
      if (st === 'kick') return pick('kick', 2);
      if (st === 'punch') {
        if (t > 12) return null;
        if (cb >= 6) return pick('spin', t < 5 ? 0 : 1);
        if (cb === 5) return pick('upper', t < 5 ? 0 : 1);
        if (cb === 4) return pick('kick', t < 3 ? 1 : 2);
        return pick('punch', t < 3 ? 0 : (cb % 2 ? 1 : 2));
      }
      if (f.z > 4) return pick('jump', f.vz > 1.5 ? 1 : f.vz > -0.5 ? 2 : 3);
      if (st === 'calm') return Object.assign(pick('cheer', (f.t >> 3) % 3) || {}, { fast: false });
      return null;
    }
    /** Draws a pose; fast moves get a speed blur (ghosts trailing behind and a soft smear). */
    function drawPose(f, pz, sx, sy, h) {
      var im = pz.im, s2 = h, x0 = -s2 / 2, y0 = -s2 + 2;
      g.save(); g.translate(Math.round(sx), Math.round(sy)); if (f.face < 0) g.scale(-1, 1);
      g.imageSmoothingEnabled = true;
      if (pz.fast) {
        [[-11, 0.16], [-6, 0.3]].forEach(function (q) { g.globalAlpha = q[1]; g.filter = 'blur(1.6px)'; g.drawImage(im, x0 + q[0], y0, s2, s2); });
        g.globalAlpha = 1; g.filter = 'blur(0.5px)';
        g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.5;
        for (var i = 0; i < 3; i++) { var ly = y0 + s2 * (0.35 + i * 0.16); g.beginPath(); g.moveTo(x0 - 4 - i * 3, ly); g.lineTo(x0 - 18 - i * 4, ly); g.stroke(); }
      }
      g.drawImage(im, x0, y0, s2, s2);
      g.filter = 'none'; g.globalAlpha = 1;
      if (f.state === 'calm') { g.globalAlpha = 0.45; g.fillStyle = '#8fe3c8'; g.beginPath(); g.arc(0, -h / 2, 22 + (f.t % 10), 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
      g.restore();
      if (f.state === 'rest') { g.fillStyle = '#cfd8e3'; g.font = 'bold 9px monospace'; g.fillText('z z', sx + 10, sy - 26 - (frame >> 3) % 6); }
    }
    function eyes(x, y, angry, col) {
      R(x - 5, y, 3, 3, '#fff'); R(x + 2, y, 3, 3, '#fff'); R(x - 4, y + 1, 2, 2, col || '#1a1a1a'); R(x + 3, y + 1, 2, 2, col || '#1a1a1a');
      if (angry) { R(x - 6, y - 2, 3, 1, '#1a1a1a'); R(x - 4, y - 1, 2, 1, '#1a1a1a'); R(x + 3, y - 2, 3, 1, '#1a1a1a'); R(x + 2, y - 1, 2, 1, '#1a1a1a'); }
    }
    /** A painted stressor: walk frames while moving, attack frames while winding up and striking. */
    function drawPainted(e, P, sx, sy, hit) {
      var d = FOE[e.kind], st = e.state, atk = st === 'wind' || st === 'charge' || st === 'spit' || st === 'slam', img;
      if (atk && !(e.kind === 'cloud' && st === 'charge' && e.t < d.wind * 0.5)) {
        var span = e.kind === 'inbox' ? (st === 'spit' ? 70 : st === 'slam' ? 34 : 60) : d.wind + 12;
        img = P.attack[Math.min(P.attack.length - 1, Math.floor(e.t / span * P.attack.length))];
      } else img = P.walk[st === 'down' ? 0 : (e.anim >> 3) % P.walk.length];
      var h = P.h, w = h * img.width / img.height;
      g.save(); g.translate(sx, sy);
      if (st === 'down') g.rotate(e.face * 1.2);
      if (e.face !== P.faces) g.scale(-1, 1);
      if (hit && frame % 4 < 2) g.globalAlpha = 0.45;                               // hit: a flicker
      if (e.kind === 'inbox' && st === 'charge' && e.t < 40) g.translate(frame % 2 ? 1 : -1, 0);
      g.imageSmoothingEnabled = true;
      g.drawImage(img, -w / 2, -h + 3, w, h);
      g.restore();
      if (e.kind === 'cloud' && st === 'tired') { g.fillStyle = '#cfd8e3'; g.font = 'bold 8px monospace'; g.fillText('…', sx + 12, sy - h + 4); }
    }
    function drawFoe(e) {
      var sx = Math.round(e.x - cam), sy = Math.round(e.y - e.z), step2 = (e.anim >> 3) % 2, hit = e.flash > 0 || e.state === 'hurt';
      shadow(sx, e.y, e.w, e.z);
      if (e.state === 'down' && e.hp <= 0 && e.t > 20 && frame % 4 < 2) return;      // fading out
      if (PAINT[e.kind]) return drawPainted(e, PAINT[e.kind], sx, sy, hit);
      g.save(); g.translate(sx, sy);
      if (e.state === 'down') g.rotate(e.face * 1.2);
      var warn = e.state === 'wind' && e.t < FOE[e.kind].wind && frame % 6 < 3;
      if (e.kind === 'note') {
        R(-6, -4, 3, 4 + step2, '#3a3a3a'); R(3, -4, 3, 5 - step2, '#3a3a3a');
        R(-10, -24, 20, 20, warn ? '#ff8a5a' : hit ? '#fff7c2' : '#ffd84a'); R(-10, -8, 20, 4, '#e8b923'); R(4, -24, 6, 6, '#f5c93a'); R(4, -24, 6, 1, '#d9a520');
        eyes(0, -18, true); R(-3, -11, 6, 1, '#7a5a10');
      } else if (e.kind === 'pile') {
        R(-8, -5, 4, 5 + step2, '#3a3a3a'); R(4, -5, 4, 6 - step2, '#3a3a3a');
        for (var i = 0; i < 6; i++) R(-14 + (i % 2 ? 2 : -1), -11 - i * 6, 28, 6, warn ? '#ffb38a' : hit ? '#ffffff' : (i % 2 ? '#f4f1ea' : '#e2ddd0'));
        for (i = 0; i < 6; i++) R(-12, -9 - i * 6, 24, 1, '#c9c4b6');
        R(-4, -50, 8, 4, '#333'); R(-2, -52, 4, 2, '#888');
        eyes(0, -32, true); R(-4, -24, 8, 2, '#7a3a3a');
      } else if (e.kind === 'cloud') {
        var c1 = e.state === 'charge' && frame % 4 < 2 ? '#c9b24a' : hit ? '#9aa2b2' : '#5b6270';
        g.fillStyle = c1; [[-10, -14, 10], [2, -18, 12], [12, -12, 9], [0, -8, 13]].forEach(function (q) { g.beginPath(); g.arc(q[0], q[1], q[2], 0, Math.PI * 2); g.fill(); });
        g.fillStyle = '#7a8190'; g.beginPath(); g.arc(-2, -22, 7, 0, Math.PI * 2); g.fill();
        R(-6, -14, 4, 1, '#1a1a1a'); R(3, -14, 4, 1, '#1a1a1a'); R(-5, -13, 2, 2, '#1a1a1a'); R(4, -13, 2, 2, '#1a1a1a');     // tired eyes
        R(-3, -7, 6, 1, '#2a2a2a');
        if (e.state === 'tired') { g.fillStyle = '#cfd8e3'; g.font = 'bold 8px monospace'; g.fillText('…', 8, -26); }
      } else if (e.kind === 'inbox') {
        var shakeX = e.state === 'charge' && e.t < 40 ? (frame % 2 ? 1 : -1) : 0, base = hit ? '#c6cedb' : '#8a94a6';
        g.translate(shakeX, 0);
        R(-20, -6, 8, 6, '#2b2b2b'); R(12, -6, 8, 6, '#2b2b2b');                                                     // stubby legs
        for (var k = 0; k < 7; k++) { R(-26 + k * 7, -60 + (k % 3) * 3, 14, 10, '#f4f1ea'); R(-26 + k * 7, -60 + (k % 3) * 3, 14, 1, '#c9c4b6'); R(-24 + k * 7, -58 + (k % 3) * 3, 10, 1, '#c9c4b6'); }   // envelopes piled up
        R(-30, -44, 60, 38, base); R(-30, -44, 60, 4, '#b8c0ce'); R(-32, -46, 64, 4, '#6b7486');                        // the tray
        R(-18, -24, 36, 12, '#f4f1ea'); g.fillStyle = '#1f2a44'; g.font = 'bold 9px monospace'; g.textAlign = 'center'; g.fillText('INBOX', 0, -15); g.textAlign = 'left';
        R(-15, -38, 10, 8, '#fff'); R(5, -38, 10, 8, '#fff'); R(-11, -36, 4, 5, '#1a1a1a'); R(9, -36, 4, 5, '#1a1a1a');
        R(-17, -41, 10, 2, '#c0392b'); R(7, -41, 10, 2, '#c0392b');
        R(18, -70, 22, 13, '#e5484d'); g.fillStyle = '#fff'; g.font = 'bold 8px monospace'; g.fillText('99+', 20, -60);   // the badge
      }
      g.restore();
    }
    function drawItem(it) {
      var sx = Math.round(it.x - cam), sy = Math.round(it.y) - 2 - (frame >> 4) % 2;
      shadow(sx, it.y, 12, 0);
      if (it.kind === 'coffee') { R(sx - 5, sy - 11, 10, 11, '#f4f1ea'); R(sx - 5, sy - 11, 10, 3, '#6b4a2a'); R(sx + 5, sy - 8, 3, 5, '#f4f1ea'); R(sx - 2, sy - 16, 1, 3, '#cfd8e3'); R(sx + 1, sy - 17, 1, 3, '#cfd8e3'); }
      else { R(sx - 3, sy - 14, 6, 14, '#8fd3f0'); R(sx - 2, sy - 16, 4, 2, '#3a6fc4'); R(sx - 3, sy - 8, 6, 3, '#3a6fc4'); }
    }
    function drawCrate(c) {
      if (c.hp <= 0) return;
      var sx = Math.round(c.x - cam), sy = Math.round(c.y);
      shadow(sx, c.y, 26, 0);
      R(sx - 12, sy - 20, 24, 20, '#a8744a'); R(sx - 12, sy - 20, 24, 3, '#c8955f'); R(sx - 12, sy - 11, 24, 2, '#8a5a3a'); R(sx - 3, sy - 16, 6, 3, '#f4f1ea');
      g.fillStyle = '#5a3d22'; g.font = 'bold 6px monospace'; g.fillText('FILES', sx - 9, sy - 3);
    }
    function bar(x, y, w, v, max, col) { R(x - 1, y - 1, w + 2, 7, '#1a1a1a'); R(x, y, w, 5, '#5a2a2a'); R(x, y, Math.max(0, w * v / max), 5, col); }
    function hud() {
      R(0, 0, W, 34, 'rgba(10,12,20,.55)');
      g.drawImage(P1.head, 4, 2, 27, 30);
      g.fillStyle = '#fff'; g.font = 'bold 9px monospace'; g.fillText(P1.name.slice(0, 14).toUpperCase(), 35, 10);
      bar(35, 13, 100, P1.hp, P1.max, P1.hp > 30 ? '#5fd38a' : '#ff6b6b');
      bar(35, 23, 60, calm, 100, '#8fe3c8'); g.fillStyle = calm >= 100 && frame % 30 < 20 ? '#8fe3c8' : '#9aa5b1'; g.font = 'bold 7px monospace'; g.fillText(calm >= 100 ? 'DEEP BREATH READY (L)' : 'CALM', 99, 29);
      if (P2) {
        g.drawImage(P2.head, 160, 4, 20, 22);
        g.fillStyle = '#ddd'; g.font = 'bold 8px monospace'; g.fillText(P2.name.slice(0, 12).toUpperCase(), 183, 11);
        bar(183, 15, 70, P2.state === 'rest' ? 0 : P2.hp, P2.max, '#6fb6ff');
      }
      g.fillStyle = '#ffe08a'; g.font = 'bold 11px monospace'; g.textAlign = 'right'; g.fillText('SCORE ' + ('000000' + score).slice(-6), W - 30, 14);
      g.fillStyle = '#cfd8e3'; g.font = 'bold 8px monospace'; g.fillText('BREATHS ' + continues, W - 30, 27); g.textAlign = 'left';
      if (lastFoe && lastFoeT > 0 && lastFoe.kind !== 'inbox') { g.fillStyle = '#fff'; g.font = 'bold 8px monospace'; g.fillText(FOE[lastFoe.kind].name.toUpperCase(), 280, 11); bar(280, 15, 80, lastFoe.hp, lastFoe.max, '#f2c94c'); }
      if (boss && boss.hp > 0) { g.fillStyle = '#ff8a8a'; g.font = 'bold 9px monospace'; g.fillText('THE INBOX', 120, H - 14); bar(120, H - 10, 240, boss.hp, boss.max, '#e5484d'); }
      if (!waveLive && mode === 'play' && wave + 1 < WAVES.length && frame % 40 < 26) { g.fillStyle = '#ffe08a'; g.font = 'bold 16px monospace'; g.textAlign = 'right'; g.fillText('GO ▶', W - 12, 70); g.textAlign = 'left'; }
      if (mode === 'intro') {
        var touch = ov.classList.contains('touch');
        R(36, 40, W - 72, 192, 'rgba(10,12,20,.9)');
        R(36, 40, W - 72, 3, '#ffe08a'); R(36, 229, W - 72, 3, '#ffe08a');
        g.textAlign = 'center'; g.fillStyle = '#ffe08a'; g.font = 'bold 20px monospace';
        g.fillText('STRESS STREET', W / 2, 68);
        g.fillStyle = '#cfd8e3'; g.font = 'bold 10px monospace';
        g.fillText('Clear the stressors. Reach Inbox Zero.', W / 2, 86);
        g.textAlign = 'left'; g.font = 'bold 10px monospace';
        var rows = touch ?
          [['MOVE', 'D-pad'], ['PUNCH', '👊 — mash for a 6-hit combo!'], ['JUMP', '⤴ button'], ['FLYING KICK', '👊 while jumping'], ['DEEP BREATH', '🌬️ when CALM is full']] :
          [['MOVE', 'Arrows / WASD'], ['PUNCH', 'J or Z — mash for a 6-hit combo!'], ['JUMP', 'K / X / Space'], ['FLYING KICK', 'punch while jumping'], ['DEEP BREATH', 'L or C when CALM is full'], ['PAUSE', 'Esc or P']];
        rows.forEach(function (r, i) { var y = 106 + i * 15; g.fillStyle = '#ffe08a'; g.fillText(r[0], 64, y); g.fillStyle = '#f4f1ea'; g.fillText(r[1], 196, y); });
        g.textAlign = 'center'; g.fillStyle = '#8fe3c8';
        if (frame % 50 < 30) g.fillText(touch ? 'TAP 👊 TO START' : 'PRESS J / Z TO START', W / 2, 222);
        g.textAlign = 'left';
      }
    }
    // The Old Works: ansimuz's four layers, each scrolling at its own speed, seen only through that stretch of the street.
    function oldWorks(ox, oy) {
      var x0 = Math.max(0, IND0 - cam), x1 = Math.min(W, IND1 - cam);
      if (x1 <= x0) return;
      g.save(); g.setTransform(S2, 0, 0, S2, ox * S2, oy * S2); g.imageSmoothingEnabled = false;
      g.beginPath(); g.rect(x0, 0, x1 - x0, 161); g.clip();
      [[ART.bg, 0.15], [ART.far, 0.3], [ART.mid, 0.6]].forEach(function (L) {
        var im = L[0], tw = im.width, off = -((cam * L[1]) % tw);
        for (var tx = off - tw; tx < W + tw; tx += tw) g.drawImage(im, Math.round(tx), 160 - im.height);
      });
      g.restore();
      g.setTransform(1, 0, 0, 1, ox * S2, oy * S2);
    }
    // Neon that hums and flickers, lamp light, steam from the manholes and alleys, a newspaper on the wind.
    function ambience() {
      g.globalCompositeOperation = 'lighter';
      NEON.forEach(function (s) {
        var sx = s.x - cam; if (sx < -60 || sx > W + 60) return;
        var off = (frame + Math.round(s.ph * 7)) % 263 < 5 || ((frame + Math.round(s.ph * 3)) % 97 < 2), a = off ? 0.02 : 0.16 + 0.06 * Math.sin(frame / 9 + s.ph);
        var gr = g.createRadialGradient(sx, s.y, 2, sx, s.y, s.w * 0.75); gr.addColorStop(0, s.c); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = a; g.fillStyle = gr; g.fillRect(sx - s.w, s.y - s.w * 0.6, s.w * 2, s.w * 1.2);
      });
      LAMPS.forEach(function (l) {
        var sx = l.x - cam; if (sx < -60 || sx > W + 60) return;
        g.globalAlpha = (frame + Math.round(l.ph * 5)) % 331 < 3 ? 0.02 : 0.07;
        g.fillStyle = '#ffe0a0'; g.beginPath(); g.moveTo(sx - 6, l.y); g.lineTo(sx + 6, l.y); g.lineTo(sx + 34, 186); g.lineTo(sx - 34, 186); g.fill();
      });
      g.globalCompositeOperation = 'source-over';
      STEAM.forEach(function (s) {
        var sx = s.x - cam; if (sx < -30 || sx > W + 30) return;
        for (var k = 0; k < 6; k++) {
          var t = (frame * 0.6 + s.ph * 10 + k * 20) % 120;
          g.globalAlpha = 0.2 * (1 - t / 120); g.fillStyle = '#e8e4ec';
          g.beginPath(); g.arc(sx + Math.sin((t + k * 9) / 14) * 5, s.y - t * 0.55, 3 + t * 0.09, 0, Math.PI * 2); g.fill();
        }
      });
      g.globalAlpha = 1;
      if (PAPER.t <= 0 && frame % 600 === 300) { PAPER.x = W + 20; PAPER.y = 196 + (frame % 50); PAPER.t = 1; }
      if (PAPER.t > 0) {
        PAPER.x -= 1.6; PAPER.t++; if (PAPER.x < -20) PAPER.t = 0;
        g.save(); g.translate(PAPER.x, PAPER.y - 4 - Math.abs(Math.sin(PAPER.t / 12)) * 10); g.rotate(PAPER.t / 9);
        R(-5, -3, 10, 7, '#e8e0d0'); R(-3, -1, 6, 1, '#8a857a'); R(-3, 1, 5, 1, '#8a857a'); g.restore();
      }
    }
    function draw() {
      var ox = shake ? ((frame * 7) % 5) - 2 : 0, oy = shake ? ((frame * 3) % 3) - 1 : 0;
      // the street at full resolution, then everything else at game scale (2 screen pixels per game pixel)
      g.setTransform(1, 0, 0, 1, ox * S2, oy * S2);
      if (STREET) {
        var mix = STREET.alley ? Math.max(0, Math.min(1, (cam - ALLEY_AT) / ALLEY_FADE)) : 0;
        [[STREET.main, 1 - mix], [STREET.alley, mix]].forEach(function (L) {
          if (!L[0] || L[1] <= 0) return;
          g.globalAlpha = L[1];
          for (var i = Math.floor(cam / ST_W); i * ST_W < cam + W; i++) {
            var tile = L[0][((i % 2) + 2) % 2], x = Math.round((i * ST_W - cam) * S2);
            g.drawImage(tile, x, ST_Y * S2, ST_W * S2 + 1, ST_H * S2);
          }
        });
        g.globalAlpha = 1;
      } else {
        g.drawImage(far, Math.round(cam * 0.5 * S2), 0, W * S2, H * S2, 0, 0, W * S2, H * S2);
        oldWorks(ox, oy);
        g.drawImage(near, Math.round(cam * S2), 0, W * S2, H * S2, 0, 0, W * S2, H * S2);
      }
      g.setTransform(S2, 0, 0, S2, ox * S2, oy * S2);
      g.save();
      if (!STREET) ambience();
      var list = [];
      crates.forEach(function (c) { list.push({ y: c.y, d: function () { drawCrate(c); } }); });
      items.forEach(function (it) { list.push({ y: it.y - 1, d: function () { drawItem(it); } }); });
      foes.forEach(function (e) { list.push({ y: e.y, d: function () { drawFoe(e); } }); });
      us.forEach(function (u) { list.push({ y: u.y + 0.5, d: function () { drawUs(u); } }); });
      shots.forEach(function (s) {
        list.push({ y: s.y, d: function () {
          var sx = Math.round(s.x - cam), sy = Math.round(s.y - s.z);
          shadow(sx, s.y, 10, s.z);
          if (s.kind === 'paper') { R(sx - 5, sy - 4, 10, 8, '#f4f1ea'); R(sx - 3, sy - 2, 6, 1, '#9aa5b1'); R(sx - 3, sy, 5, 1, '#9aa5b1'); }
          else { R(sx - 6, sy - 4, 12, 8, '#f4f1ea'); R(sx - 6, sy - 4, 6, 4, '#d9d4c8'); R(sx, sy - 4, 6, 4, '#d9d4c8'); R(sx - 1, sy - 1, 2, 2, '#e5484d'); }
        } });
      });
      list.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) { o.d(); });
      fx.forEach(function (f) {
        var sx = f.x - cam;
        if (f.k === 'spark') { if (impact) { var s = 1 - f.t / 12; g.globalAlpha = s; g.drawImage(impact, Math.round(sx - 13), Math.round(f.y - 13)); g.globalAlpha = 1; } }
        else if (f.k === 'txt') { g.globalAlpha = Math.max(0, 1 - f.t / 60); g.fillStyle = f.c; g.font = 'bold 10px monospace'; g.textAlign = 'center'; g.fillText(f.s, sx, f.y - f.t * 0.5); g.textAlign = 'left'; g.globalAlpha = 1; }
        else if (f.k === 'ring') { g.strokeStyle = 'rgba(143,227,200,' + (1 - f.t / 40) + ')'; g.lineWidth = 4; g.beginPath(); g.ellipse(sx, f.y - 30, f.t * 7, f.t * 4, 0, 0, Math.PI * 2); g.stroke(); }
        else if (f.k === 'wave') { g.strokeStyle = 'rgba(255,214,120,' + (1 - f.t / 26) + ')'; g.lineWidth = 3; g.beginPath(); g.ellipse(sx, f.y, f.t * 3, f.t * 1.2, 0, 0, Math.PI * 2); g.stroke(); }
        else if (f.k === 'bolt') { g.strokeStyle = frame % 2 ? '#fff7c2' : '#ffd84a'; g.lineWidth = 3; g.beginPath(); var by = f.y - f.z; g.moveTo(sx, by); for (var yy = by; yy < f.y; yy += 8) g.lineTo(sx + (yy % 16 ? 5 : -5), yy + 8); g.stroke(); }
        else if (f.k === 'dust') { g.globalAlpha = Math.max(0, 0.45 - f.t / 40); g.fillStyle = '#cfc8bd'; for (var di = 0; di < 3; di++) { var ddx = (di - 1) * 9 - f.t * 0.7 * (di - 1); g.beginPath(); g.arc(sx + ddx, f.y - 3, 2.5 + f.t * 0.35, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1; }
        else if (f.k === 'speed') { g.strokeStyle = 'rgba(255,255,255,' + Math.max(0, 0.75 - f.t * 0.09) + ')'; g.lineWidth = 2; for (var lj = 0; lj < 6; lj++) { var la = -0.7 + lj * 0.28, lr1 = 16 + f.t * 3.5, lr2 = 32 + f.t * 6; g.beginPath(); g.moveTo(sx + Math.cos(la) * lr1, f.y - 24 + Math.sin(la) * lr1); g.lineTo(sx + Math.cos(la) * lr2, f.y - 24 + Math.sin(la) * lr2); g.stroke(); } }
      });
      g.restore();
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(VIG, 0, 0);
      g.setTransform(S2, 0, 0, S2, 0, 0);
      hud();
    }

    // ── run ──
    var acc = 0, last = performance.now();
    function loop(now) {
      if (finished) return;
      acc += Math.min(100, now - last); last = now;
      while (acc >= 1000 / 60) { if (mode !== 'paused' && mode !== 'gameover') step(); acc -= 1000 / 60; }
      draw();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    ov.brawlState = function () { return { mode: mode, cam: cam, wave: wave, foes: foes.length, score: score, hp: P1.hp, x: P1.x, boss: boss ? boss.hp : null, poses: P1.poses ? Object.keys(P1.poses).length : 0, st: P1.state, t: P1.t }; };
    // For testing the game: clear the stressors on screen, or knock the player down.
    ov.brawlCheat = function (k) { if (k === 'clear') foes.forEach(function (e) { e.hp = 0; e.state = 'down'; e.t = 0; }); if (k === 'down') { P1.state = 'down'; P1.t = 0; P1.vx = 0; P1.vz = 0; } };
  }

  return { brawlModal: brawlModal, brawlStart: brawlStart };
};

