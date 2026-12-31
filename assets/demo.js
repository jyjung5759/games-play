// Shared script for the demo site: anonymous metrics, the game frame, and reviews.
// No cookies, no localStorage: one random id per browser tab (sessionStorage) and the link tag (?s=...).
(function () {
  'use strict';
  var C = window.DEMO_CONFIG || {};
  var API = C.api || '';
  var body = document.body;
  var page = body.dataset.page;
  var game = body.dataset.game || '';

  // ---- session id and link tag -------------------------------------------------------------
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  var sid = store('demo_sid');
  if (!sid) { sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); store('demo_sid', sid); }
  var q = new URLSearchParams(location.search);
  var tag = (q.get('s') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  var src = store('demo_src');
  if (tag) { src = tag; store('demo_src', src); }
  if (!src) {
    var ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    src = ref && ref !== location.hostname ? 'ref-' + ref.replace(/^www\./, '').slice(0, 34) : 'direct';
    store('demo_src', src);
  }
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;

  function send(type, val) {
    if (!API) return;
    var data = JSON.stringify({ t: type, g: game, s: src, sid: sid, v: val == null ? null : Math.round(val), m: coarse ? 1 : 0 });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API + '/e', new Blob([data], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(API + '/e', { method: 'POST', body: data, keepalive: true, headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  send('page_view');
  if (page !== 'game') return;

  // ---- game frame --------------------------------------------------------------------------
  var stage = document.getElementById('stage');
  var poster = document.getElementById('poster');
  var playBtn = document.getElementById('play');
  var frame = null;
  var t0 = 0;
  var loaded = false;
  var playSec = 0;
  var lastTick = 0;
  var unsent = 0;
  var pcOnly = body.dataset.mobile === '0';

  if (coarse && pcOnly) {
    stage.classList.add('show-pc-only');
    var anyway = document.createElement('button');
    anyway.className = 'ghost';
    anyway.textContent = '그래도 열어 보기';
    anyway.style.marginTop = '14px';
    anyway.onclick = function () { stage.classList.remove('show-pc-only'); send('mobile_anyway'); };
    var box = document.getElementById('pc-only');
    box.style.flexDirection = 'column';
    box.appendChild(anyway);
    send('mobile_blocked');
  }

  function checkRotate() {
    var portrait = window.innerHeight > window.innerWidth;
    stage.classList.toggle('show-rotate', !!(coarse && portrait && frame && !stage.classList.contains('show-pc-only')));
  }
  addEventListener('resize', checkRotate);

  function tick() {
    var now = Date.now();
    if (loaded && lastTick && document.visibilityState === 'visible') {
      var d = Math.min(now - lastTick, 20000) / 1000;
      playSec += d;
      unsent += d;
    }
    lastTick = now;
  }
  function flush() {
    tick();
    if (unsent >= 1) { send('play_time', unsent); unsent = 0; }
  }
  setInterval(function () { tick(); if (unsent >= 60) flush(); }, 5000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); else lastTick = Date.now(); });
  addEventListener('pagehide', flush);

  playBtn.addEventListener('click', function () {
    if (frame) return;
    t0 = Date.now();
    send('play_click');
    frame = document.createElement('iframe');
    frame.src = 'play.html';
    frame.allow = 'fullscreen; autoplay; gamepad';
    frame.setAttribute('allowfullscreen', '');
    frame.title = document.title;
    stage.appendChild(frame);
    poster.remove();
    frame.focus();
    checkRotate();
  });

  addEventListener('message', function (e) {
    if (!frame || e.source !== frame.contentWindow || !e.data || !e.data.demo) return;
    var ev = e.data.ev;
    if (ev === 'loaded' && !loaded) {
      loaded = true; lastTick = Date.now();
      send('load_done', Date.now() - t0);
      frame.focus();
      frame.contentWindow.postMessage({ demo: 'focus' }, '*');
    } else if (ev === 'input') {
      send('first_input', Date.now() - t0);
    } else if (ev === 'error') {
      send('load_error');
    }
  });

  // Fullscreen: the real Fullscreen API where it exists (desktop, Android), otherwise (iPhone Safari)
  // the game frame is stretched over the whole page and the button exits it again.
  var fsBtn = document.getElementById('fs-btn');
  var fsBar = document.getElementById('fullscreen');
  function realFs() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function isFs() { return !!realFs() || stage.classList.contains('pseudo-fs'); }
  function syncFs() {
    var on = isFs();
    stage.classList.toggle('is-fs', on);
    body.classList.toggle('fs-lock', on);
    fsBtn.textContent = on ? '✕ 나가기' : '⛶ 전체 화면';
    fsBar.textContent = on ? '✕ 전체 화면 나가기' : '⛶ 전체 화면으로 하기';
    checkRotate();
    if (frame) setTimeout(function () { frame.focus(); frame.contentWindow.postMessage({ demo: 'focus' }, '*'); }, 50);
  }
  function enterFs() {
    var req = stage.requestFullscreen || stage.webkitRequestFullscreen;
    var pseudo = function () { stage.classList.add('pseudo-fs'); syncFs(); };
    if (!req) return pseudo();
    try {
      Promise.resolve(req.call(stage, { navigationUI: 'hide' })).then(function () {
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
      }).catch(pseudo);
    } catch (e) { pseudo(); }
    // some browsers neither enter fullscreen nor reject (embedded views, in-app browsers)
    setTimeout(function () { if (!isFs()) pseudo(); }, 600);
  }
  function exitFs() {
    if (stage.classList.contains('pseudo-fs')) { stage.classList.remove('pseudo-fs'); syncFs(); return; }
    var ex = document.exitFullscreen || document.webkitExitFullscreen;
    if (ex) try { Promise.resolve(ex.call(document)).catch(function () {}); } catch (e) {}
  }
  function toggleFs() { if (isFs()) exitFs(); else { enterFs(); send('fullscreen'); } }
  fsBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleFs(); });
  fsBar.addEventListener('click', toggleFs);
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);
  // on phones, playing starts in fullscreen (the tap on Play is the gesture browsers require)
  if (coarse) playBtn.addEventListener('click', function () { if (!isFs()) enterFs(); });

  // ---- reviews -----------------------------------------------------------------------------
  var form = document.getElementById('review-form');
  var list = document.getElementById('review-list');
  var note = document.getElementById('review-note');
  var submit = document.getElementById('review-submit');
  var token = '';

  function li(r) {
    var item = document.createElement('li');
    var meta = document.createElement('div');
    meta.className = 'review-meta';
    var who = document.createElement('b');
    who.textContent = r.name || '익명';
    meta.appendChild(who);
    var info = [];
    if (r.rating) info.push('재미 ' + r.rating + '/5');
    if (r.played) info.push(Math.max(1, Math.round(r.played / 60)) + '분 플레이');
    info.push(new Date(r.ts * 1000).toLocaleDateString('ko-KR'));
    meta.appendChild(document.createTextNode(info.join(' · ')));
    var text = document.createElement('div');
    text.className = 'review-body';
    text.textContent = r.body;
    item.appendChild(meta);
    item.appendChild(text);
    return item;
  }
  function empty(msg) {
    list.innerHTML = '';
    var p = document.createElement('li');
    p.className = 'review-empty';
    p.textContent = msg;
    list.appendChild(p);
  }

  if (!API) {
    empty('리뷰 기능을 준비하고 있습니다.');
    Array.prototype.forEach.call(form.elements, function (el) { el.disabled = true; });
    return;
  }

  function load() {
    fetch(API + '/c?g=' + encodeURIComponent(game)).then(function (r) { return r.json(); }).then(function (d) {
      list.innerHTML = '';
      if (!d.items || !d.items.length) return empty('아직 리뷰가 없습니다. 첫 리뷰를 남겨 주세요.');
      d.items.forEach(function (r) { list.appendChild(li(r)); });
    }).catch(function () { empty('리뷰를 불러오지 못했습니다.'); });
  }
  load();

  if (C.turnstile) {
    window.onDemoTurnstile = function () {
      window.turnstile.render('#turnstile', {
        sitekey: C.turnstile, theme: 'dark', language: 'ko',
        callback: function (t) { token = t; }, 'expired-callback': function () { token = ''; },
      });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onDemoTurnstile';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    tick();
    var f = new FormData(form);
    var text = String(f.get('body') || '').trim();
    if (!text) return;
    if (C.turnstile && !token) { note.textContent = '사람인지 확인하는 칸이 끝날 때까지 잠시 기다려 주세요.'; return; }
    submit.disabled = true;
    note.textContent = '보내는 중...';
    fetch(API + '/c', {
      method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ g: game, name: String(f.get('name') || '').trim(), rating: Number(f.get('rating') || 0), body: text, token: token, sid: sid, s: src, played: Math.round(playSec), m: coarse ? 1 : 0 }),
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); }).then(function (res) {
      if (!res.ok) throw new Error(res.d && res.d.error || 'error');
      form.reset();
      note.textContent = res.d.pending ? '고맙습니다. 확인 후 보입니다.' : '고맙습니다!';
      load();
    }).catch(function (err) {
      note.textContent = err.message === 'too_many' ? '잠시 뒤에 다시 남겨 주세요.' : '보내지 못했습니다. 잠시 뒤에 다시 해 주세요.';
    }).then(function () {
      submit.disabled = false;
      token = '';
      if (window.turnstile) try { window.turnstile.reset('#turnstile'); } catch (x) {}
    });
  });
})();
