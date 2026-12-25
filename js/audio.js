/* Fraction Buddies audio: background music + sound effects.
   Music file:  assets/audio/music/background-music.mp3   (replace it with your own file of the same name)
   Sound files: assets/audio/sfx/*.mp3                    (replace any of them, keep the same file names)
   Visitors' choices are remembered in the browser, so they stay the same on every page. */
window.FBAudio = (function () {
  const MUSIC = 'assets/audio/music/background-music.mp3', MUSIC_VOL = 0.22, SFX_VOL = 0.55;
  const SFX = ['click','hover','open','close','select','correct','attack','hit','wrong','hurt','start','restart','win','lose'];
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let musicOn = get('fb-music') !== 'off', sfxOn = get('fb-sfx') !== 'off', blocked = false, lastFx = 0;
  const bg = new Audio(MUSIC); bg.loop = true; bg.volume = MUSIC_VOL; bg.preload = 'auto';
  const fx = {}; SFX.forEach(n => { const a = new Audio('assets/audio/sfx/' + n + '.mp3'); a.preload = 'auto'; a.volume = n === 'hover' ? .18 : SFX_VOL; fx[n] = a; });
  /* resume the music near where the previous page left off */
  bg.addEventListener('loadedmetadata', () => { try { const t = parseFloat(sessionStorage.getItem('fb-mt')), w = parseFloat(sessionStorage.getItem('fb-mw')); if (t >= 0 && bg.duration) bg.currentTime = (t + Math.max(0, (Date.now() - w) / 1000)) % bg.duration; } catch (e) {} });
  const save = () => { try { sessionStorage.setItem('fb-mt', bg.currentTime); sessionStorage.setItem('fb-mw', Date.now()); } catch (e) {} };
  setInterval(() => { if (!bg.paused) save(); }, 700); addEventListener('pagehide', save); addEventListener('beforeunload', save);
  let mb, sb, hint;
  function ui() {
    if (mb) { mb.setAttribute('aria-pressed', musicOn); mb.setAttribute('aria-label', musicOn ? 'Turn background music off' : 'Turn background music on'); mb.classList.toggle('need', musicOn && blocked && bg.paused); if (hint) hint.hidden = !(musicOn && blocked && bg.paused); }
    if (sb) { sb.setAttribute('aria-pressed', sfxOn); sb.setAttribute('aria-label', sfxOn ? 'Turn sound effects off' : 'Turn sound effects on'); }
  }
  function startMusic() { if (!musicOn) return; const p = bg.play(); if (p && p.catch) p.then(() => { blocked = false; ui(); }).catch(() => { blocked = true; ui(); }); }
  function play(name) { if (!sfxOn || !fx[name]) return; const now = Date.now(); if (name === 'hover' && now - lastFx < 260) return; lastFx = now; const a = fx[name]; try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} if (name === 'win' || name === 'lose') duck(name === 'win' ? 2200 : 1900); }
  let dt; function duck(ms) { bg.volume = MUSIC_VOL * .35; clearTimeout(dt); dt = setTimeout(() => { bg.volume = MUSIC_VOL; }, ms); }
  function init() {
    mb = document.getElementById('music'); sb = document.getElementById('sfx');
    if (mb) { hint = document.createElement('span'); hint.className = 'music-hint'; hint.textContent = 'CLICK FOR MUSIC'; hint.hidden = true; mb.appendChild(hint);
      mb.addEventListener('click', () => { if (bg.paused) { musicOn = true; set('fb-music', 'on'); startMusic(); } else { musicOn = false; set('fb-music', 'off'); bg.pause(); } ui(); }); }
    if (sb) sb.addEventListener('click', () => { sfxOn = !sfxOn; set('fb-sfx', sfxOn ? 'on' : 'off'); ui(); if (sfxOn) play('click'); });
    /* browsers block autoplay: if so, the first click, tap or key press anywhere starts the music (unless the visitor turned it off) */
    const unlock = e => { if (mb && mb.contains(e.target)) return; if (musicOn && bg.paused) startMusic(); };
    ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, unlock, {capture: true}));
    /* click sound for links and buttons; soft tick on hover (mouse only) */
    document.addEventListener('click', e => { const t = e.target.closest('a[href],button'); if (!t || t.classList.contains('opt') || t.id === 'again' || t.hasAttribute('data-nosfx') || t.classList.contains('toggle')) return; play('click'); });
    if (matchMedia('(pointer:fine)').matches) document.addEventListener('pointerover', e => { const t = e.target.closest('.btn,.nav a,.icon-btn,.opt,.brand'); if (t && !t.contains(e.relatedTarget) && !t.disabled) play('hover'); });
    ui(); startMusic();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  return {play, duck, get musicOn() { return musicOn; }, get sfxOn() { return sfxOn; }, music: bg};
})();
