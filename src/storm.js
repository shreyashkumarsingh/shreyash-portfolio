// The daily "signal storm" game, cursor trail and constellation. Progress is saved per browser.
const TAU = Math.PI * 2;
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export function createStorm(canvas) {
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let store = { days: {}, best: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem('storm'));
    if (saved && typeof saved.days === 'object') store = { days: saved.days, best: Number(saved.best) || 0 };
  } catch (e) { /* storage blocked or damaged: start fresh */ }
  const save = () => { try { localStorage.setItem('storm', JSON.stringify(store)); } catch (e) { /* ignore */ } };

  const streak = () => {
    let n = 0; const d = new Date();
    if (!(dayKey(d) in store.days)) d.setDate(d.getDate() - 1);
    while (dayKey(d) in store.days) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };

  function drawSky() {
    const keys = Object.keys(store.days).sort();
    const p = keys.slice(-14).map(k => { const h = hash(k); return [14 + h % 172, 10 + (h >>> 9) % 70]; }).sort((a, b) => a[0] - b[0]);
    const svg = (p.length > 1 ? `<polyline points="${p.join(' ')}"/>` : '') + p.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3.5"/>`).join('');
    document.querySelectorAll('.sky').forEach(el => (el.innerHTML = svg));
    const text = keys.length ? `Your constellation: ${keys.length} ${keys.length > 1 ? 'stars' : 'star'}, ${streak()}-day streak` : 'Play today’s storm to light your first star';
    document.querySelectorAll('.skytxt').forEach(el => (el.textContent = text));
  }

  let W = 0, H = 0;
  function resize() {
    const r = Math.min(devicePixelRatio, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * r; canvas.height = H * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  addEventListener('resize', resize);
  resize();

  const ptr = { x: -999, y: -999 };
  let trail = [], game = null;
  const track = e => { ptr.x = e.clientX; ptr.y = e.clientY; };
  addEventListener('pointermove', track);
  addEventListener('pointerdown', track);
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') { ptr.x = ptr.y = -999; trail = []; } });

  function start() {
    const day = dayKey(new Date());
    let seed = hash(day) % 2147483646 + 1; // same storm for everyone on the same date
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ptr.x = ptr.y = -999; trail = [];
    game = { day, t: 20, score: 0, combo: 0, next: 0.6, orbs: [], pops: [], random };
    document.documentElement.classList.add('playing');
    $('#result').hidden = true; $('#hud').hidden = false;
  }

  function end() {
    const g = game; game = null; $('#hud').hidden = true;
    store.days[g.day] = Math.max(store.days[g.day] || 0, g.score);
    store.best = Math.max(store.best, g.score);
    save(); drawSky();
    $('#score').textContent = g.score;
    $('#rline').textContent = `Best ${store.best}. A new storm arrives tomorrow.`;
    $('#result').hidden = false; $('#again').focus();
  }

  function quit() {
    game = null;
    document.documentElement.classList.remove('playing');
    $('#result').hidden = true; $('#hud').hidden = true;
  }

  $('#play').onclick = start; $('#again').onclick = start;
  $('#done').onclick = quit; $('#stop').onclick = quit;
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('playing')) quit(); });

  function glow(x, y, r, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`); g.addColorStop(0.25, `rgba(${color},${alpha * 0.8})`); g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }

  function frame(dt) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    if (!reduce && ptr.x > -999) trail.unshift([ptr.x, ptr.y]);
    trail.length = Math.min(trail.length, 18);
    trail.forEach((p, i) => glow(p[0], p[1], (game ? 30 : 18) * (1 - i / 18), '80,225,255', 0.4 * (1 - i / 18)));
    const g = game;
    if (!g) return;
    g.t -= dt; g.next -= dt;
    if (g.next <= 0) {
      g.next = 0.38;
      const bad = g.random() < 0.2;
      g.orbs.push({ x: W * (0.12 + g.random() * 0.76), y: Math.max(190, H * 0.28) + g.random() * (H - Math.max(190, H * 0.28) - 60), vx: (g.random() - 0.5) * Math.min(150, W * 0.2), vy: (g.random() - 0.5) * 90, life: 3, age: 0, bad });
    }
    const reach = W < 800 ? 44 : 34;
    for (const o of g.orbs) {
      o.age += dt; o.x += o.vx * dt; o.y += o.vy * dt;
      const alpha = Math.max(0, Math.min(1, o.age * 4, (o.life - o.age) * 2)), color = o.bad ? '255,60,90' : '255,209,102';
      glow(o.x, o.y, 38, color, alpha);
      ctx.strokeStyle = `rgba(${color},${alpha * 0.8})`; ctx.lineWidth = 2;
      ctx.beginPath();
      // Red signals are drawn as diamonds so they do not rely on colour alone.
      if (o.bad) { ctx.moveTo(o.x, o.y - 22); ctx.lineTo(o.x + 22, o.y); ctx.lineTo(o.x, o.y + 22); ctx.lineTo(o.x - 22, o.y); ctx.closePath(); }
      else ctx.arc(o.x, o.y, 18 + Math.sin(o.age * 9) * 4, 0, TAU);
      ctx.stroke();
      if (Math.hypot(o.x - ptr.x, o.y - ptr.y) < reach) {
        o.age = 99;
        let text = '-30';
        if (o.bad) { g.score = Math.max(0, g.score - 30); g.combo = 0; }
        else { g.combo++; const gain = 10 * Math.min(5, g.combo); g.score += gain; text = '+' + gain; }
        g.pops.push({ x: o.x, y: o.y, a: 0, color, text });
      }
    }
    g.orbs = g.orbs.filter(o => o.age < o.life);
    for (const p of g.pops) {
      p.a += dt;
      ctx.strokeStyle = `rgba(${p.color},${Math.max(0, 1 - p.a * 2)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 20 + p.a * 130, 0, TAU); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${Math.max(0, 1 - p.a * 1.5)})`; ctx.font = '700 22px Unbounded, sans-serif';
      ctx.fillText(p.text, p.x - 20, p.y - 20 - p.a * 50);
    }
    g.pops = g.pops.filter(p => p.a < 0.7);
    $('#hudline').textContent = `${Math.max(0, Math.ceil(g.t))}s   ${g.score} pts   x${Math.min(5, g.combo) || 1}`;
    if (g.t <= 0) end();
  }

  drawSky();
  return { frame, quit, get running() { return !!game; } };
}
