(function () {
  const D = document, R = D.documentElement, $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, el = (t, c, x) => { const e = D.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  FBArt.hydrate(); FBArt.rebuild();
  /* dark mode (remembered) */
  const tb = $('#theme'), mark = () => tb && tb.setAttribute('aria-pressed', R.dataset.theme === 'dark');
  mark(); if (tb) tb.addEventListener('click', () => { const t = R.dataset.theme === 'dark' ? 'light' : 'dark'; R.dataset.theme = t; try { localStorage.setItem('fb-theme', t); } catch (e) {} mark(); FBArt.rebuild(); });
  /* mobile menu */
  const mb = $('#menu'), nav = $('#nav'); if (mb) mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
  /* stars around every big title + scattered hero stars */
  $$('.title').forEach(t => { [[-6, -30], [102, -34], [-9, 60], [106, 70], [30, -52], [78, 112]].forEach((p, i) => { const s = el('i', 'tstar'); s.dataset.sprite = 'star4'; s.dataset.s = i % 2 ? 3 : 4; s.style.left = p[0] + '%'; s.style.top = p[1] + '%'; s.style.animationDelay = (i * .45) + 's'; t.appendChild(s); }); });
  const hs = $('.hero-sky'); if (hs) for (let i = 0; i < 12; i++) { const s = el('i', 'tstar'); s.dataset.sprite = 'star4'; s.dataset.s = 2 + i % 2; s.style.left = (Math.random() * 96 + 2) + '%'; s.style.top = (Math.random() * 34 + 2) + '%'; s.style.animationDelay = (Math.random() * 3) + 's'; hs.appendChild(s); }
  FBArt.hydrate();
  /* scroll reveal: a different pixel transition per element */
  R.classList.add('js'); const V = ['curtain', 'wipe', 'zoom', 'swipel', 'swiper', 'shift'];
  const targets = $$('.card, .h2, .lead, .video-slot, .rv'); targets.forEach((e, i) => { e.classList.add('rv'); if (!e.dataset.rv) e.dataset.rv = V[i % V.length]; e.style.setProperty('--d', (i % 3) * .09 + 's'); });
  const io = 'IntersectionObserver' in window && !calm ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12}) : null;
  $$('.wipe').forEach(w => { if (io) io.observe(w); else w.classList.add('in'); }); targets.forEach(e => io ? io.observe(e) : e.classList.add('in'));
  /* page transition curtain */
  const cur = el('div', 'curtain'); D.body.appendChild(cur);
  if (!calm) $$('a[href]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (!h || h[0] === '#' || /^(https?:|mailto:)/.test(h) || a.target || e.ctrlKey || e.metaKey) return; e.preventDefault(); cur.classList.add('go'); setTimeout(() => { location.href = h; }, 420); }));
  addEventListener('pageshow', () => cur.classList.remove('go'));
  /* pixel confetti cursor trail (mouse only) */
  if (!calm && matchMedia('(pointer:fine)').matches) { let last = 0; const cols = ['#ffcb52', '#7ff0c8', '#ffa8d4', '#8a7bff', '#7fc8ff', '#fff'];
    addEventListener('pointermove', e => { const n = performance.now(); if (n - last < 40) return; last = n; const s = el('i', 'conf'); s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${cols[n % 6 | 0]};--dx:${Math.random() * 40 - 20}px;--dy:${Math.random() * 40 + 8}px;`; D.body.appendChild(s); setTimeout(() => s.remove(), 800); }); }
  /* ---------- Expandable sections (System page) ---------- */
  $$('[data-collapse]').forEach(c => { const btn = $('.toggle', c), lab = $('.tl', btn), panel = $('.panel', c);
    btn.addEventListener('click', () => { const open = !c.classList.contains('open'); c.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); lab.textContent = open ? lab.dataset.open : lab.dataset.closed; FBAudio.play(open ? 'open' : 'close'); }); });
  /* ---------- Practice battle ---------- */
  const box = $('#battle-box'); if (!box) return;
  const A = FBAudio, later = (ms, f) => setTimeout(f, ms);
  /* Fractions are drawn upright: numerator on top, a bar, denominator underneath */
  const frac = (n, d, sm) => `<span class="frac${sm ? ' sm' : ''}"><span>${n}</span><span>${d}</span></span>`;
  const OPS = {'+': 'plus', '−': 'minus', '-': 'minus', '×': 'times', 'x': 'times'};
  const expr = str => '<span class="expr">' + str.trim().split(/\s+/).map(t => { const m = t.match(/^(\d+)\/(\d+)$/); if (m) return frac(m[1], m[2]); if (OPS[t]) return `<span class="op ${OPS[t]}" aria-hidden="true"></span>`; return `<span class="whole">${t}</span>`; }).join('') + '</span>';
  const inline = str => str.replace(/(\d+)\/(\d+)/g, (_, n, d) => frac(n, d, 1));
  const say = str => str.replace(/(\d+)\/(\d+)/g, '$1 over $2').replace(/−|-/g, ' minus ').replace(/×/g, ' times ');
  const me = $('#me'), foe = $('#foe'), fx = $('#fx'), hearts = $('#hearts'), hp = $('#foehp'), qn = $('#q'), opts = $('#opts'), msg = $('#msg'), rd = $('#round'), again = $('#again');
  me.append(FBArt.sprite('warrior', 5), FBArt.sprite('warriorAtk', 5)); me.children[1].className += ' atk'; foe.appendChild(FBArt.sprite('slime', 7));
  const shuffle = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };   /* Fisher-Yates: every question once, random order */
  let Q, i, lives, busy, total; const wait = ms => new Promise(r => setTimeout(r, ms));
  const drawHearts = () => { hearts.textContent = ''; for (let k = 0; k < FB.lives; k++) { const h = FBArt.sprite('heart', 4); if (k >= lives) h.classList.add('lost'); hearts.appendChild(h); } hearts.setAttribute('aria-label', lives + ' hearts left'); };
  const burst = (n, cols) => { if (calm) return; for (let k = 0; k < n; k++) { const s = el('i', 'bp'); s.style.cssText = `background:${cols[k % cols.length]};--dx:${Math.random() * 260 - 130}px;--dy:${-Math.random() * 150 - 10}px;left:50%;top:50%`; fx.appendChild(s); setTimeout(() => s.remove(), 1000); } };
  const dmg = () => { const t = el('b', 'dmg', '-1'); fx.appendChild(t); setTimeout(() => t.remove(), 900); };
  function show() { busy = false; const q = Q[i]; rd.textContent = `ROUND ${i + 1} / ${total}`; qn.innerHTML = expr(q.q); qn.setAttribute('aria-label', say(q.q)); msg.textContent = 'Choose the correct answer to strike the slime!'; opts.textContent = '';
    q.options.forEach((o, k) => { const b = el('button', 'opt'); b.type = 'button'; b.innerHTML = expr(o); b.setAttribute('aria-label', 'Answer ' + 'ABC'[k] + ': ' + say(o)); b.addEventListener('click', () => pick(k, b)); opts.appendChild(b); }); }
  async function pick(k, b) { if (busy) return; const q = Q[i]; A.play('select');
    if (k === q.answer) { busy = true; b.classList.add('right'); $$('.opt').forEach(o => o.disabled = true); me.classList.add('swing'); later(70, () => A.play('correct')); later(170, () => A.play('attack')); await wait(260); later(10, () => A.play('hit'));
      const sl = el('span', 'slash'); sl.appendChild(FBArt.sprite('slash', 6)); fx.appendChild(sl); setTimeout(() => sl.remove(), 500); foe.classList.add('hit'); dmg(); burst(14, ['#ffcb52', '#fff08a', '#fff', '#7ff0c8']); i++; hp.style.width = (100 - i / total * 100) + '%'; msg.textContent = 'Direct hit!';
      await wait(520); me.classList.remove('swing'); foe.classList.remove('hit');
      if (i >= total) { foe.classList.add('dead'); burst(40, ['#ffcb52', '#ffa8d4', '#7fc8ff', '#8a7bff', '#7ff0c8']); A.play('win'); qn.textContent = 'VICTORY!'; qn.removeAttribute('aria-label'); msg.textContent = 'The slime is defeated. Every correct answer made you stronger!'; opts.textContent = ''; again.hidden = false; again.focus(); } else await wait(380), show();
    } else { b.classList.add('wrong'); b.disabled = true; lives--; drawHearts(); me.classList.add('hurt'); setTimeout(() => me.classList.remove('hurt'), 500); msg.innerHTML = 'Not quite. Hint: ' + inline(q.hint); later(70, () => A.play('wrong')); later(330, () => A.play('hurt'));
      if (lives <= 0) { busy = true; opts.textContent = ''; qn.textContent = 'DEFEATED...'; qn.removeAttribute('aria-label'); msg.textContent = 'Out of hearts. Read the hints and try again!'; again.hidden = false; later(650, () => A.play('lose')); again.focus(); } } }
  function start() { Q = shuffle(FB.questions).slice(0, FB.rounds || FB.questions.length); total = Q.length; i = 0; lives = FB.lives; foe.classList.remove('dead', 'hit'); hp.style.width = '100%'; again.hidden = true; drawHearts(); show(); }
  again.addEventListener('click', () => { A.play('restart'); start(); }); start();
  /* "battle start" jingle the first time the battle scrolls into view */
  if ('IntersectionObserver' in window) { const bo = new IntersectionObserver(es => { if (es[0].isIntersecting) { A.play('start'); bo.disconnect(); } }, {threshold: .6}); bo.observe(box); }
})();
