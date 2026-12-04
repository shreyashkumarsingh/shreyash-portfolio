// Particle formations. Each returns N × (x, y, z, tone).
const TAU = Math.PI * 2;
let seed = 7;
export const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5;
const sphere = r => { const u = rand() * 2 - 1, a = rand() * TAU, s = Math.sqrt(1 - u * u); return [r * s * Math.cos(a), r * u, r * s * Math.sin(a)]; };
const seg = (ax, ay, az, bx, by, bz, j, tone) => {
  const u = rand();
  return [ax + (bx - ax) * u + gauss() * j, ay + (by - ay) * u + gauss() * j, az + (bz - az) * u + gauss() * j, tone];
};
const rectFrame = (cx, cy, cz, w, h, j, tone) => {
  const hw = w * 0.5, hh = h * 0.5, e = (rand() * 4) | 0;
  if (e === 0) return seg(cx - hw, cy + hh, cz, cx + hw, cy + hh, cz, j, tone);
  if (e === 1) return seg(cx - hw, cy - hh, cz, cx + hw, cy - hh, cz, j, tone);
  if (e === 2) return seg(cx - hw, cy - hh, cz, cx - hw, cy + hh, cz, j, tone);
  return seg(cx + hw, cy - hh, cz, cx + hw, cy + hh, cz, j, tone);
};
const boxEdges = (cx, cy, cz, w, h, d, j, tone) => {
  const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5, e = (rand() * 12) | 0;
  if (e < 4) return seg(cx - hw, cy + (e & 1 ? hh : -hh), cz + (e & 2 ? hd : -hd), cx + hw, cy + (e & 1 ? hh : -hh), cz + (e & 2 ? hd : -hd), j, tone);
  if (e < 8) return seg(cx + (e & 1 ? hw : -hw), cy - hh, cz + (e & 2 ? hd : -hd), cx + (e & 1 ? hw : -hw), cy + hh, cz + (e & 2 ? hd : -hd), j, tone);
  return seg(cx + (e & 1 ? hw : -hw), cy + (e & 2 ? hh : -hh), cz - hd, cx + (e & 1 ? hw : -hw), cy + (e & 2 ? hh : -hh), cz + hd, j, tone);
};
const rotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c, p[3]]; };
const rotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c, p[3]]; };
const rotZ = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2], p[3]]; };

function textPoints(lines, width) {
  const c = document.createElement('canvas'); c.width = 1400; c.height = 560;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((line, i) => {
    let s = 230; x.font = `800 ${s}px Unbounded, sans-serif`;
    s *= Math.min(1, 1340 / x.measureText(line).width);
    x.font = `800 ${s}px Unbounded, sans-serif`;
    x.fillText(line, 700, 280 + (i - (lines.length - 1) / 2) * 250);
  });
  const d = x.getImageData(0, 0, 1400, 560).data, pts = [];
  for (let j = 0; j < 560; j += 3) for (let i = 0; i < 1400; i += 3)
    if (d[(j * 1400 + i) * 4 + 3] > 128) pts.push([(i - 700) / 1400 * width, -(j - 280) / 1400 * width]);
  return () => { const p = pts[(rand() * pts.length) | 0]; return [p[0] + gauss() * 0.02, p[1] + gauss() * 0.02, gauss() * 0.25, rand()]; };
}

// 1. ISRO: Earth + ionospheric scintillation shell + orbital tracks + hero NavIC satellite beaming signals down
const globe = () => {
  const k = rand(), ex = -0.3, ey = -0.7;
  if (k < 0.32) {
    if (rand() < 0.25) {
      const a = rand() * TAU, lat = (((rand() * 5) | 0) - 2) * 0.45, r = 1.66 * Math.cos(lat);
      return [ex + r * Math.cos(a), ey + 1.66 * Math.sin(lat), r * Math.sin(a), 0.22];
    }
    const p = sphere(1.65);
    const land = Math.sin(p[0] * 2.2) + Math.sin(p[1] * 2.8 + p[2] * 1.4) > 0.15;
    return [ex + p[0], ey + p[1], p[2], land ? 0.28 : 0.03];
  }
  if (k < 0.46) {
    const p = sphere(2.08 + gauss() * 0.03);
    return [ex + p[0], ey + p[1], p[2], 0.42];
  }
  if (k < 0.64) {
    const o = (rand() * 3) | 0, r = 2.75 + o * 0.42, t = [0.48, -0.65, 1.05][o];
    if (rand() < 0.16) {
      const satA = o * 2.1 + (rand() < 0.5 ? 0 : Math.PI), sx = r * Math.cos(satA), sz = r * Math.sin(satA);
      const q = boxEdges(0, 0, 0, rand() < 0.6 ? 0.55 : 0.22, 0.14, 0.14, 0.015, 0.66);
      return [ex + sx + q[0], ey + sz * Math.sin(t) + q[1], sz * Math.cos(t) + q[2], 0.66];
    }
    const a = rand() * TAU, z = r * Math.sin(a);
    return [ex + r * Math.cos(a), ey + z * Math.sin(t), z * Math.cos(t), 0.59];
  }
  if (k < 0.86) {
    let q;
    const part = rand();
    if (part < 0.34) {
      q = rand() < 0.7 ? boxEdges(0, 0, 0, 0.58, 0.48, 0.48, 0.015, 0.96) : [(rand() - 0.5) * 0.52, (rand() - 0.5) * 0.42, (rand() - 0.5) * 0.42, 0.93];
    } else if (part < 0.88) {
      const side = rand() < 0.5 ? -1 : 1, wx = side * 1.18;
      if (rand() < 0.55) q = rectFrame(wx, 0, 0, 1.42, 0.62, 0.012, 0.91);
      else if (rand() < 0.7) {
        const col = ((rand() * 4) | 0) - 1.5;
        q = seg(wx + col * 0.35, -0.31, 0, wx + col * 0.35, 0.31, 0, 0.01, 0.89);
      } else q = seg(side * 0.29, 0, 0, side * 0.47, 0, 0, 0.01, 0.96);
    } else {
      const a = rand() * TAU, rr = rand() * 0.34;
      q = [rr * Math.cos(a), -0.34 - (1 - rr / 0.34) * 0.14, rr * Math.sin(a), 0.99];
    }
    q = rotX(rotZ(rotY(q, -0.35), -0.58), 0.35);
    return [1.85 + q[0], 2.05 + q[1], 0.35 + q[2], q[3]];
  }
  const u = 0.08 + rand() * 0.90, a = rand() * TAU, coneR = (0.08 + u * 0.58) * (rand() < 0.65 ? 1 : rand());
  const sx = 1.85 + (-0.05 - 1.85) * u, sy = 2.05 + (0.75 - 2.05) * u, sz = 0.35 + (0.25 - 0.35) * u;
  return [sx + Math.cos(a) * coneR * 0.55 + gauss() * 0.02, sy + Math.sin(a) * coneR * 0.35 + gauss() * 0.02, sz + Math.sin(a) * coneR * 0.7 + gauss() * 0.02, 0.78];
};

// 2. NIC: Winding highway, GPS checkpoint beacons & 4 detailed convoy trucks driving in formation
const convoy = () => {
  const roadY = x => 1.05 * Math.sin(x * 0.62) - 0.45;
  const k = rand();
  if (k < 0.28) {
    const x = (rand() * 2 - 1) * 4.6, y = roadY(x), edge = rand();
    if (edge < 0.75) return [x, y + (rand() < 0.5 ? 0.55 : -0.55) + gauss() * 0.025, gauss() * 0.06, 0.16];
    const dashX = ((rand() * 14) | 0) * 0.66 - 4.3 + rand() * 0.34;
    return [dashX, roadY(dashX) + gauss() * 0.018, gauss() * 0.03, 0.28];
  }
  if (k < 0.40) {
    const cx = [-2.7, 0.0, 2.7][(rand() * 3) | 0], by = roadY(cx) + 0.6;
    if (rand() < 0.45) return seg(cx, by, 0, cx, by + 1.05, 0, 0.015, 0.40);
    const a = rand() * TAU, r = 0.24 + gauss() * 0.02;
    return [cx + r * Math.cos(a), by + 1.15 + r * Math.sin(a) * 0.65, r * Math.sin(a) * 0.5, 0.44];
  }
  if (k < 0.47) {
    const x = (rand() * 2 - 1) * 3.1;
    return [x, 2.15 + Math.cos(x * 0.5) * 0.25 + gauss() * 0.02, gauss() * 0.03, 0.22];
  }
  const ti = (rand() * 4) | 0, cx = -3.75 + ti * 2.5, cy = roadY(cx), base = 0.56 + ti * 0.12;
  const p = rand();
  let lx, ly, lz, dt = 0.02;
  if (p < 0.46) {
    const q = rand() < 0.75 ? boxEdges(-0.22, 0.46, 0, 0.72, 0.52, 0.48, 0.012, 0) : [-0.22 + (rand() - 0.5) * 0.66, 0.46 + (rand() - 0.5) * 0.44, (rand() - 0.5) * 0.42, 0];
    lx = q[0]; ly = q[1]; lz = q[2]; dt = 0.01;
  } else if (p < 0.74) {
    const q = boxEdges(0.32, 0.36, 0, 0.36, 0.38, 0.42, 0.012, 0);
    lx = q[0]; ly = q[1]; lz = q[2]; dt = 0.05;
  } else if (p < 0.90) {
    const wx = rand() < 0.5 ? -0.35 : 0.34, wz = rand() < 0.5 ? -0.23 : 0.23, a = rand() * TAU;
    lx = wx + Math.cos(a) * 0.12; ly = 0.13 + Math.sin(a) * 0.12; lz = wz + gauss() * 0.02; dt = 0.07;
  } else {
    const s = sphere(0.08);
    lx = 0.30 + s[0]; ly = 0.62 + s[1]; lz = s[2]; dt = 0.08;
  }
  return [cx + lx, cy + ly, lz, base + dt];
};

// 3. FocusFlowAI: 3D AI Neural Brain -> 3 Microservice Cubes & flowing insight streams -> Productivity Focus Gauge & Rising Trend Arrow
const focus = () => {
  const k = rand();
  if (k < 0.34) {
    const bx = -2.15, by = 0.15;
    const hubs = [[-0.55, 0.42, 0.28], [-0.45, -0.32, -0.25], [-0.05, 0.62, -0.18], [0.05, -0.05, 0.35], [0.48, 0.38, -0.22], [0.52, -0.35, 0.24], [0.0, -0.58, 0.05]];
    if (rand() < 0.30) {
      const a = hubs[(rand() * hubs.length) | 0], b = hubs[(rand() * hubs.length) | 0];
      const q = rotY(seg(a[0], a[1], a[2], b[0], b[1], b[2], 0.02, 0.85), 0.38);
      return [bx + q[0], by + q[1], q[2], 0.85];
    }
    const lobe = rand() < 0.5 ? -1 : 1, u = rand() * 2 - 1, a = rand() * TAU, s = Math.sqrt(1 - u * u);
    const fold = 1 + 0.07 * Math.sin(a * 5 + u * 6);
    const lx = lobe * (0.08 + 0.56 * Math.abs(s * Math.cos(a)) * fold);
    const ly = 0.88 * u * fold, lz = 1.05 * s * Math.sin(a) * fold;
    const q = rotY([lx, ly, lz, 0.30], 0.38);
    return [bx + q[0], by + q[1], q[2], 0.30];
  }
  if (k < 0.46) {
    const mi = (rand() * 3) | 0, my = [1.28, 0.10, -1.08][mi];
    return boxEdges(-0.15, my, 0, 0.44, 0.44, 0.44, 0.012, 0.72);
  }
  if (k < 0.62) {
    const si = (rand() * 3) | 0, sy = [1.28, 0.10, -1.08][si], u = rand();
    const x = -1.20 + u * 2.25, y = (0.15 * (1 - u) + sy * Math.sin(u * Math.PI) * 0.85 + 0.10 * u);
    return [x, y + gauss() * 0.03, gauss() * 0.05, 0.97];
  }
  const gx = 2.25, gy = 0.10, sub = rand();
  if (sub < 0.38) {
    if (rand() < 0.22) {
      const ti = (rand() * 12) | 0, a = ti * TAU / 12;
      return seg(gx + 1.40 * Math.cos(a), gy + 1.40 * Math.sin(a), 0, gx + 1.62 * Math.cos(a), gy + 1.62 * Math.sin(a), 0, 0.012, 0.48);
    }
    const a = -2.3 + rand() * (TAU * 0.80);
    return [gx + 1.55 * Math.cos(a) + gauss() * 0.02, gy + 1.55 * Math.sin(a) + gauss() * 0.02, gauss() * 0.04, 0.48];
  }
  if (sub < 0.60) {
    const a = rand() * TAU;
    return [gx + 1.16 * Math.cos(a) + gauss() * 0.02, gy + 1.16 * Math.sin(a) + gauss() * 0.02, gauss() * 0.03, 0.20];
  }
  const pts = [[1.35, -0.45], [1.85, 0.05], [2.25, -0.22], [2.98, 0.82]];
  if (rand() < 0.28) {
    const tip = pts[3], w = rand() < 0.5 ? [-0.30, -0.04] : [-0.04, -0.30];
    return seg(tip[0], tip[1], 0.12, tip[0] + w[0], tip[1] + w[1], 0.12, 0.015, 0.90);
  }
  const ei = (rand() * 3) | 0;
  return seg(pts[ei][0], pts[ei][1], 0.12, pts[ei + 1][0], pts[ei + 1][1], 0.12, 0.016, 0.90);
};

// 4. SupportDesk AI: Unsorted ticket cards -> spinning AI classifier prism -> 3 sorted ticket stacks
const sorter = () => {
  const k = rand();
  const ticketCard = (cx, cy, cz, scale, tone) => {
    const w = 0.68 * scale, h = 0.44 * scale;
    let q = rand() < 0.72 ? rectFrame(0, 0, 0, w, h, 0.01, tone) :
      (rand() < 0.5 ? seg(-w * 0.5, h * 0.5, 0, 0, 0, 0, 0.01, tone) : seg(w * 0.5, h * 0.5, 0, 0, 0, 0, 0.01, tone));
    return [cx + q[0], cy + q[1], cz + q[2], tone];
  };
  if (k < 0.24) {
    const idx = (rand() * 6) | 0;
    const pos = [[-3.8, 1.5, 0.2], [-3.4, -1.3, -0.2], [-2.7, 0.4, 0.35], [-2.2, 1.8, -0.3], [-1.9, -1.7, 0.15], [-3.1, -0.3, -0.3]][idx];
    const tilt = [0.42, -0.5, 0.25, -0.35, 0.48, -0.2][idx];
    const q = rotZ(ticketCard(0, 0, 0, 0.95, 0.38), tilt);
    return [pos[0] + q[0], pos[1] + q[1], pos[2] + q[2], 0.38];
  }
  if (k < 0.42) {
    const u = rand(), x = -4.3 + u * 3.7, spread = 1 - u * 0.88;
    return [x, (rand() - 0.5) * 3.2 * spread + gauss() * 0.05, (rand() - 0.5) * 0.6 * spread, 0.15];
  }
  if (k < 0.64) {
    const px = -0.1;
    if (rand() < 0.25) { const s = sphere(0.34 * Math.cbrt(rand())); return [px + s[0], s[1], s[2], 0.88]; }
    const v = [[0, 1.15, 0], [0, -1.15, 0], [0.95, 0, 0], [-0.95, 0, 0], [0, 0, 0.95], [0, 0, -0.95]];
    const edges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
    const e = edges[(rand() * 12) | 0], a = v[e[0]], b = v[e[1]];
    const q = seg(a[0], a[1], a[2], b[0], b[1], b[2], 0.015, 0.96);
    return [px + q[0], q[1], q[2], 0.96];
  }
  const c = (rand() * 3) | 0, cy = [2.0, 0, -2.0][c];
  if (k < 0.78) {
    const u = rand(), x = 0.75 + u * 1.65, y = cy * u * u * (3 - 2 * u);
    return [x, y + gauss() * 0.05, gauss() * 0.05, 0.62];
  }
  if (rand() < 0.24) {
    const a = rand() * TAU, r = 0.28 + gauss() * 0.02;
    return [4.1 + r * Math.cos(a), cy + r * Math.sin(a), gauss() * 0.03, 0.68];
  }
  const card = (rand() * 3) | 0;
  return ticketCard(2.85 + card * 0.34, cy + (card - 1) * 0.12, (card - 1) * 0.14, 1.0, 0.56);
};

// 5. NextHire AI: Laser-scanned 3D Resume + keyword sparks + 3-tier ranked Candidate Podium
const ranking = () => {
  const k = rand(), rx = -2.35;
  if (k < 0.30) {
    const p = rand();
    if (p < 0.32) return rectFrame(rx, 0, 0, 2.4, 3.3, 0.015, 0.25);
    if (p < 0.48) { const a = rand() * TAU; return [rx - 0.68 + 0.34 * Math.cos(a), 1.05 + 0.34 * Math.sin(a), gauss() * 0.02, 0.42]; }
    if (p < 0.60) { const h = rand() < 0.5 ? 1.18 : 0.92; return seg(rx - 0.15, h, 0, rx + 0.85, h, 0, 0.025, 0.42); }
    const li = (rand() * 6) | 0, ly = 0.42 - li * 0.35, lw = [1.75, 1.45, 1.8, 1.3, 1.65, 1.15][li];
    const isKw = li === 1 || li === 3 || li === 5;
    return seg(rx - 0.92, ly, 0, rx - 0.92 + lw, ly, 0, 0.018, isKw ? 0.44 : 0.15);
  }
  if (k < 0.39) {
    return seg(rx - 1.32, 0, 0.14, rx + 1.32, 0, 0.14, 0.025, 0.98);
  }
  if (k < 0.50) {
    const u = rand();
    return [-1.05 + u * 2.45, 0.35 + Math.sin(u * Math.PI) * 0.95 + gauss() * 0.05, gauss() * 0.08, 0.65];
  }
  if (k < 0.92) {
    const r = (rand() * 3) | 0;
    const px = [2.60, 1.40, 3.80][r], ph = [2.30, 1.55, 1.05][r], pw = [0.92, 0.82, 0.82][r];
    const topY = -2.35 + ph, tone = r === 0 ? 0.88 : (r === 1 ? 0.38 : 0.32);
    if (rand() < 0.56) {
      return boxEdges(px, -2.35 + ph * 0.5, 0, pw, ph, 0.65, 0.015, tone);
    }
    if (rand() < 0.45) {
      const s = sphere(0.23);
      return [px + s[0], topY + 0.62 + s[1], s[2], tone];
    }
    const a = rand() * Math.PI, sr = 0.36;
    return [px + sr * Math.cos(a) * (0.7 + rand() * 0.3), topY + 0.05 + sr * Math.sin(a) * 0.9, gauss() * 0.12, tone];
  }
  // #1 Candidate Star at (2.60, 1.62, 0)
  const pt = (rand() * 10) | 0, next = (pt + 1) % 10;
  const r0 = pt % 2 === 0 ? 0.46 : 0.20, r1 = next % 2 === 0 ? 0.46 : 0.20;
  const a0 = pt * TAU / 10 + Math.PI / 2, a1 = next * TAU / 10 + Math.PI / 2;
  return seg(2.60 + r0 * Math.cos(a0), 1.62 + r0 * Math.sin(a0), 0, 2.60 + r1 * Math.cos(a1), 1.62 + r1 * Math.sin(a1), 0, 0.014, 0.93);
};
const galaxy = () => {
  const arm = (rand() * 4) | 0, r = Math.pow(rand(), 0.7) * 4.6, a = arm * TAU / 4 + r * 1.15 + gauss() * 0.35;
  return [r * Math.cos(a), gauss() * 0.18 * (5 - r) * 0.5, r * Math.sin(a), r / 4.6];
};

// 0. Gyroscopic Sci-Fi Reactor Core: spinning octahedron core + 3 counter-rotating gimbal rings
const reactor = () => {
  const k = rand();
  if (k < 0.24) {
    if (rand() < 0.35) { const s = sphere(0.45 * Math.cbrt(rand())); return [s[0], s[1], s[2], 0.96]; }
    const v = [[0, 1.05, 0], [0, -1.05, 0], [1.05, 0, 0], [-1.05, 0, 0], [0, 0, 1.05], [0, 0, -1.05]];
    const edges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];
    const e = edges[(rand() * 12) | 0], a = v[e[0]], b = v[e[1]];
    return seg(a[0], a[1], a[2], b[0], b[1], b[2], 0.015, 0.92);
  }
  const ri = (rand() * 3) | 0, r = [1.85, 2.45, 3.05][ri], tone = [0.15, 0.45, 0.72][ri];
  if (ri === 2 && rand() < 0.18) {
    const ni = (rand() * 4) | 0, a = ni * TAU / 4, s = sphere(0.16);
    return [r * Math.cos(a) + s[0], s[1], r * Math.sin(a) + s[2], 0.78];
  }
  const a = rand() * TAU, rr = r + gauss() * 0.035;
  return [rr * Math.cos(a), gauss() * 0.04, rr * Math.sin(a), tone];
};

// 8. Accretion Vortex / Black Hole: dark event horizon + swirling relativistic disk + polar jets
const vortex = () => {
  const k = rand();
  if (k < 0.16) {
    const a = rand() * TAU, r = 0.88 + gauss() * 0.025;
    return [r * Math.cos(a), gauss() * 0.03, r * Math.sin(a), 0.08];
  }
  if (k < 0.68) {
    const u = rand(), r = 0.95 + Math.pow(u, 0.85) * 2.65, a = rand() * TAU;
    return [r * Math.cos(a), gauss() * 0.07 * (r / 3.2), r * Math.sin(a), 0.25 + 0.6 * (1 - u)];
  }
  if (k < 0.82) {
    const a = rand() * Math.PI, r = 0.95 + rand() * 0.75;
    return [r * Math.cos(a), r * Math.sin(a), gauss() * 0.18, 0.55];
  }
  const dir = rand() < 0.5 ? 1 : -1, u = rand(), y = dir * (0.60 + u * 2.25), spread = 0.05 + u * 0.24, a = rand() * TAU;
  return [spread * Math.cos(a), y, spread * Math.sin(a), 0.96];
};

// 9. 3D < / > Cyber Emblem inside a Spinning Halo
const cyberCode = () => {
  const k = rand(), depth = (rand() - 0.5) * 0.22;
  if (k < 0.24) {
    const top = rand() < 0.5 ? 1 : -1;
    return seg(-2.0, 0, depth, -0.95, top * 0.95, depth, 0.028, 0.20);
  }
  if (k < 0.42) {
    if (rand() < 0.22) { const s = sphere(0.24); return [s[0], s[1], s[2], 0.92]; }
    return seg(-0.36, -1.05, depth, 0.36, 1.05, depth, 0.028, 0.85);
  }
  if (k < 0.66) {
    const top = rand() < 0.5 ? 1 : -1;
    return seg(2.0, 0, depth, 0.95, top * 0.95, depth, 0.028, 0.20);
  }
  const r = rand() < 0.55 ? 2.75 : 3.05;
  if (rand() < 0.20) {
    const ti = (rand() * 8) | 0, a = ti * TAU / 8;
    return seg(2.65 * Math.cos(a), 2.65 * Math.sin(a), 0, 3.15 * Math.cos(a), 3.15 * Math.sin(a), 0, 0.015, 0.62);
  }
  const a = rand() * TAU;
  return [r * Math.cos(a) + gauss() * 0.02, r * Math.sin(a) + gauss() * 0.02, gauss() * 0.04, 0.54];
};

// 10. 3D Trefoil Energy Knot
const trefoil = () => {
  const u = rand() * TAU, core = rand() < 0.28, tr = core ? 0.035 : 0.22 * Math.sqrt(rand()), phi = rand() * TAU;
  const cx = (Math.sin(u) + 2 * Math.sin(2 * u)) * 0.88;
  const cy = (Math.cos(u) - 2 * Math.cos(2 * u)) * 0.88;
  const cz = -Math.sin(3 * u) * 0.88;
  return [cx + tr * Math.cos(phi), cy + tr * Math.sin(phi), cz + tr * Math.sin(phi + 1.2), core ? 0.95 : 0.15 + 0.68 * (0.5 + 0.5 * Math.sin(u * 3))];
};

// 12. Cybernetic AI Eye / Aperture
const iris = () => {
  const k = rand();
  if (k < 0.26) {
    const x = (rand() * 2 - 1) * 3.2, side = rand() < 0.5 ? 1 : -1;
    const y = side * 1.55 * (1 - Math.pow(x / 3.2, 2));
    return [x + gauss() * 0.02, y + gauss() * 0.02, gauss() * 0.06, 0.25];
  }
  if (k < 0.52) {
    if (rand() < 0.45) {
      const si = (rand() * 16) | 0, a = si * TAU / 16, u = 0.65 + rand() * 0.60;
      return [u * Math.cos(a) + gauss() * 0.015, u * Math.sin(a) + gauss() * 0.015, gauss() * 0.04, 0.55];
    }
    const a = rand() * TAU, r = 1.25 + gauss() * 0.025;
    return [r * Math.cos(a), r * Math.sin(a), gauss() * 0.04, 0.55];
  }
  if (k < 0.76) {
    const bi = (rand() * 8) | 0, a0 = bi * TAU / 8, a1 = (bi + 1) * TAU / 8;
    return seg(0.68 * Math.cos(a0), 0.68 * Math.sin(a0), 0.08, 0.68 * Math.cos(a1), 0.68 * Math.sin(a1), 0.08, 0.015, 0.78);
  }
  const s = sphere(0.34 * Math.cbrt(rand()));
  return [s[0], s[1], s[2] + 0.14, 0.96];
};

// 13. 3D Quantum Double Helix
const helix = () => {
  const k = rand(), r = 1.12;
  if (k < 0.60) {
    const strand = rand() < 0.5 ? 0 : 1, u = (rand() * 2 - 1) * 2.8, a = u * 1.9 + strand * Math.PI;
    return [r * Math.cos(a) + gauss() * 0.04, u, r * Math.sin(a) + gauss() * 0.04, strand ? 0.85 : 0.15];
  }
  const ri = (rand() * 13) | 0, u = -2.52 + ri * 0.42, a = u * 1.9;
  return seg(r * Math.cos(a), u, r * Math.sin(a), -r * Math.cos(a), u, -r * Math.sin(a), 0.02, 0.50);
};

export function buildShapes(count, narrow, hero) {
  const w = narrow ? 7 : 14;
  const hi = textPoints(['SAY HI'], narrow ? 7 : 11);
  const tOnline = textPoints(['>_', 'ONLINE'], w);
  const tGrid = textPoints(['ENTER', 'THE GRID'], narrow ? 7 : 15);
  const tBuild = textPoints(['<BUILD/>'], w);
  return [reactor, globe, convoy, focus, sorter, ranking, galaxy, hi, vortex, cyberCode, trefoil, tOnline, iris, helix, tGrid, tBuild].map(make => {
    const out = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) out.set(make(), i * 4);
    return out;
  });
}
