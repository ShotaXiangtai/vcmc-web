/*
 * ギャラリー（index.html の「サーバーの様子」と gallery.html）
 *
 * ・画像の一覧は VCMC_GALLERY だけに書く（新しいものを上に）。
 *   軽量版（images/opt/名前-960.avif と 名前-1920.avif）がある画像は「名前」だけを、
 *   無い画像は 'images/ファイル名.png' のようにパスを書く
 * ・[data-gallery] の付いた要素に、サムネイルを並べる
 *     data-gallery="random"：ランダムに data-gallery-count 枚（トップページ）
 *     data-gallery="all"   ：全部（gallery.html）
 * ・[data-gallery-count-label] の付いた要素の {n} を、画像の枚数に置き換える（「もっと見る（全 {n} 枚）」など）
 * ・サムネイルを押すと、そのページの #lightbox で大きく表示する（← → キー・スワイプで前後、Esc で閉じる）
 */
window.VCMC_GALLERY = [
  'blossom-mansion',
  'night-flower-path',
  'stone-manor',
  'hydrangea-garden',
  'glow-berry-cave',
  'glass-dome-garden',
  'nether-portal',
  'dragon-statue',
  'wooden-tunnel',
  'farmhouse',
  'cherry-veranda',
  'stone-arch-bridge',
  'happy-ghast',
  'modern-library',
  'sky-island-statue',
  'white-room',
  'cherry-blossom-garden',
  'players-on-grass',
  'bamboo-pagoda',
  'castle-dusk',
  'tower-sunset',
  'cherry-street',
  'night-dragon',
  'night-sky-tower',
  'night-sky-tower-2',
  'night-market',
  'night-market-2',
  'night-temple',
  'castle-sunset',
  'night-airships',
];

(function () {
  'use strict';
  var t = function (s, v) { return window.vcmcT ? window.vcmcT(s, v) : s; };

  function source(item) {
    if (/\.(png|jpe?g|webp|gif|avif)$/i.test(item)) return { thumb: item, full: item, srcset: '' };
    var base = 'images/opt/' + item;
    return { thumb: base + '-960.avif', full: base + '-1920.avif', srcset: base + '-960.avif 960w, ' + base + '-1920.avif 1920w' };
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }

  // ── 拡大表示（ライトボックス） ──
  var box = null;
  var current = 0;
  var images = [];
  var lastFocus = null;

  function show(index) {
    current = (index + images.length) % images.length;
    box.img.src = images[current];
    box.img.alt = t('サーバースクリーンショット {n}', { n: current + 1 });
    box.counter.textContent = (current + 1) + ' / ' + images.length;
  }
  function open(list, index) {
    if (!box) return;
    images = list;
    lastFocus = document.activeElement;
    show(index);
    box.el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    box.close.focus();
  }
  function close() {
    box.el.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function setupLightbox() {
    var el = document.getElementById('lightbox');
    if (!el) return;
    box = {
      el: el,
      img: document.getElementById('lightbox-img'),
      counter: document.getElementById('lightbox-counter'),
      close: document.getElementById('lightbox-close'),
    };
    box.close.addEventListener('click', close);
    document.getElementById('lightbox-next').addEventListener('click', function () { show(current + 1); });
    document.getElementById('lightbox-prev').addEventListener('click', function () { show(current - 1); });
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    document.addEventListener('keydown', function (e) {
      if (!el.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft') show(current - 1);
    });
    // スマホ：横にスワイプで前後の画像
    var startX = null;
    var startY = null;
    el.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { startX = null; return; }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
    });
  }

  // ── サムネイルを並べる ──
  function render(grid) {
    var all = window.VCMC_GALLERY;
    if (!all.length) {
      grid.innerHTML = '<p class="gallery-empty">' + t('スクリーンショットは近日公開予定です。') + '</p>';
      return;
    }
    var random = grid.getAttribute('data-gallery') === 'random';
    var picked = random ? shuffle(all).slice(0, Number(grid.getAttribute('data-gallery-count')) || 6) : all;
    var sources = picked.map(source);
    var full = sources.map(function (s) { return s.full; });
    var sizes = grid.getAttribute('data-gallery-sizes') || '(min-width: 1280px) 400px, (min-width: 601px) 33vw, 50vw';
    var firstSizes = grid.getAttribute('data-gallery-first-sizes');
    sources.forEach(function (s, i) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'gallery-item';
      button.setAttribute('aria-label', t('スクリーンショット {n} を拡大表示', { n: i + 1 }));
      var img = document.createElement('img');
      if (s.srcset) {
        img.srcset = s.srcset;
        img.sizes = i === 0 && firstSizes ? firstSizes : sizes;
      }
      img.src = s.thumb;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      button.appendChild(img);
      button.addEventListener('click', function () { open(full, i); });
      grid.appendChild(button);
    });
  }

  function start() {
    setupLightbox();
    document.querySelectorAll('[data-gallery]').forEach(render);
    document.querySelectorAll('[data-gallery-count-label]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-gallery-count-label'), { n: window.VCMC_GALLERY.length });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
