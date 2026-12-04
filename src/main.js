import '@fontsource/unbounded/latin-700.css';
import '@fontsource/unbounded/latin-800.css';
import '@fontsource/instrument-sans/latin-400.css';
import '@fontsource/instrument-sans/latin-600.css';
import './style.css';
import { renderPages, MENUS, GROUPS, ORDER, label } from './pages.js';
import { createScene } from './scene.js';
import { createStorm } from './storm.js';

const $ = s => document.querySelector(s);
renderPages();
async function boot() {
  // The name is drawn from the display font, so wait for it (but never block the site on it).
  await Promise.race([document.fonts.load('800 100px Unbounded'), new Promise(r => setTimeout(r, 2500))]).catch(() => {});

  const scene = createScene($('#gl'), $('#neb'));
  const storm = createStorm($('#fx'));
  const IDLE_SHAPES = [0, 8, 9, 10, 11, 12, 13, 14, 15];
  const state = { want: 0, open: false, storm: false, scrolled: 0 };
  let leaveTimer = 0, idleIdx = 0, idleTimer = 0;
  const resetPreview = () => {
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(() => {
      if (!state.open && !$('#choices .choice:hover') && !$('#choices .choice:focus-visible')) {
        idleTimer = 0;
        state.want = IDLE_SHAPES[idleIdx];
      }
    }, 70);
  };

  // ---------- routing: every screen has its own #address, so Back works ----------
  const go = route => {
    if (route) location.hash = route;
    else { history.pushState(null, '', location.pathname + location.search); show(); }
  };

  function menu(key) {
    const data = MENUS[key], box = $('#choices');
    $('#q').textContent = data.q;
    box.replaceChildren(...data.items.map(item => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'choice';
      b.innerHTML = '<b></b><span></span>';
      b.firstChild.textContent = item.name; b.lastChild.textContent = item.hint;
      // Mouse hover and keyboard focus preview the animation; leaving to blank space returns to the name.
      const preview = () => { clearTimeout(leaveTimer); state.want = ORDER.indexOf(item.view); };
      b.onpointerenter = e => { if (e.pointerType === 'mouse') preview(); };
      b.onpointerleave = e => { if (e.pointerType === 'mouse') resetPreview(); };
      b.onfocus = () => { if (b.matches(':focus-visible')) preview(); };
      b.onblur = resetPreview;
      b.onclick = () => go(item.go);
      return b;
    }));
    $('#up').hidden = key === '';
  }

  function show() {
    clearTimeout(leaveTimer);
    const route = decodeURIComponent(location.hash.slice(1));
    const index = Math.max(0, ORDER.indexOf(route));
    storm.quit();
    state.open = index > 0;
    $('#menu').hidden = state.open;
    $('#bar').hidden = !state.open;
    document.querySelectorAll('main section').forEach(s => {
      const on = s.id === 'story-' + route;
      s.classList.toggle('open', on);
      s.inert = !on;
      if (on) { s.scrollTop = 0; s.querySelectorAll('details').forEach(d => (d.open = false)); }
    });
    state.scrolled = 0;
    document.documentElement.classList.toggle('reading', state.open);
    if (state.open) {
      state.want = index;
      const group = GROUPS.find(g => g.includes(route)), next = $('#next');
      next.hidden = !group;
      if (group) {
        const id = group[(group.indexOf(route) + 1) % group.length];
        next.textContent = 'Next: ' + label(id);
        next.onclick = () => go(id);
      }
    } else {
      const key = MENUS[route] ? route : '';
      menu(key);
      idleTimer = 0;
      state.want = key ? ORDER.indexOf(MENUS[key].items[0].view) : IDLE_SHAPES[idleIdx];
    }
  }

  document.querySelectorAll('main section').forEach(s =>
    s.addEventListener('scroll', () => { if (s.classList.contains('open')) state.scrolled = s.scrollTop; }, { passive: true }));
  $('#all').onclick = $('#brand').onclick = $('#up').onclick = () => go('');
  addEventListener('hashchange', show);
  addEventListener('popstate', show);
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !state.open && !e.target.closest('.choice')) resetPreview();
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#cv').open && !document.documentElement.classList.contains('playing') && location.hash) go('');
  });
  show();

  let last = performance.now();
  function loop(now) {
    const real = (now - last) / 1000, dt = Math.min(0.05, Math.max(0, real));
    last = now;
    state.storm = storm.running;
    if (!state.open && !state.storm && IDLE_SHAPES.includes(state.want) && !$('#choices .choice:hover') && !$('#choices .choice:focus-visible')) {
      idleTimer += dt;
      if (idleTimer >= 5) {
        idleTimer = 0;
        idleIdx = (idleIdx + 1) % IDLE_SHAPES.length;
        state.want = IDLE_SHAPES[idleIdx];
      }
    } else {
      idleTimer = 0;
    }
    scene.frame(dt, state, Math.min(real, 0.2));
    storm.frame(dt);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
boot();
