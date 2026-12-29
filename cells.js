/* 세포 그림을 그리는 파일입니다. 내용을 고칠 때는 건드리지 않아도 됩니다. */
const CELLS = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const blob = (x, y, r, wob = .06, n = 9) => { // 살짝 찌그러진 원
    const pts = Array.from({ length: n }, (_, i) => {
      const a = i / n * 6.2832, k = r * (1 + (rnd() - .5) * 2 * wob);
      return [x + Math.cos(a) * k, y + Math.sin(a) * k];
    });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map(v => v.toFixed(1)).join(" ");
    return "M" + mid(pts[n - 1], pts[0]) + pts.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % n])}`).join("") + "Z";
  };
  const path = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
  const BLUE = { body: "#6f8bad", edge: "#a9bdd4", nuc: "#dbe5f0", dark: "#9db2cb" };
  const ROSE = { body: "#8d5d6c", edge: "#d6989f", nuc: "#efc1c2", dark: "#cf8d94" };
  const dots = (x, y, r, n, c) => Array.from({ length: n }, () => {
    const a = rnd() * 6.28, k = Math.sqrt(rnd()) * r * .78;
    return path(blob(x + Math.cos(a) * k, y + Math.sin(a) * k, r * (.08 + rnd() * .09), .3, 6), c.dark, 'opacity=".6"');
  }).join("");
  const round = (x, y, r, ratio, c) => {
    const nx = x + r * .08, ny = y - r * .05, nr = r * ratio;
    return path(blob(x, y, r), c.body, `stroke="${c.edge}" stroke-width="1.5"`) + path(blob(nx, ny, nr), c.nuc) + dots(nx, ny, nr, 14, c);
  };
  const neutrophil = (x, y, r) => {
    const c = BLUE, lobes = [[-.42, -.2, .29], [-.08, -.45, .27], [.36, -.2, .3], [.2, .32, .29]];
    let s = path(blob(x, y, r), c.body, `stroke="${c.edge}" stroke-width="1.5"`);
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, k = Math.sqrt(rnd()) * r * .9; s += `<circle cx="${(x + Math.cos(a) * k).toFixed(1)}" cy="${(y + Math.sin(a) * k).toFixed(1)}" r="1.4" fill="#b9cbe0"/>`; }
    s += `<path d="M${lobes.map(l => `${x + l[0] * r} ${y + l[1] * r}`).join("L")}" fill="none" stroke="${c.nuc}" stroke-width="7" stroke-linejoin="round"/>`;
    return s + lobes.map(l => path(blob(x + l[0] * r, y + l[1] * r, l[2] * r, .1), c.nuc) + dots(x + l[0] * r, y + l[1] * r, l[2] * r, 4, c)).join("");
  };
  const spindle = (x, y, turn, k = 1) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">
    <path d="M-265 26C-190 14-140-6-86-34C-40-58 34-60 82-34C130-10 176-22 262-52C196-6 150 12 96 34C50 56-22 58-72 38C-128 16-184 26-265 26Z" fill="${BLUE.body}" stroke="${BLUE.edge}" stroke-width="1.5"/>
    <path d="M-200 21C-120 8-90 2-60-8M70 12C120 4 160-10 210-30M-60 28C-20 40 30 40 70 24" fill="none" stroke="${BLUE.edge}" stroke-width="2" opacity=".6"/>
    <ellipse cx="2" cy="-2" rx="54" ry="31" fill="${BLUE.nuc}"/>${dots(2, -2, 32, 10, BLUE)}</g>`;
  const reds = (w, h, n, keep) => { // 배경 적혈구
    const out = [];
    for (let i = 0; i < n * 30 && out.length < n; i++) {
      const c = [rnd() * (w + 80) - 40, rnd() * (h + 80) - 40, 27 + rnd() * 6];
      if (keep.every(k => Math.hypot(k[0] - c[0], k[1] - c[1]) > k[2] + c[2] + 4) &&
          out.every(k => Math.hypot(k[0] - c[0], k[1] - c[1]) > (k[2] + c[2]) * .96)) out.push(c);
    }
    return out.map(c => path(blob(c[0], c[1], c[2], .05), "#1c3658", 'stroke="#2d4c74" stroke-width="1.5"') + path(blob(c[0], c[1], c[2] * .45, .08), "#152b49")).join("");
  };
  const line = (x, y, turn, k) => { // 방추형 세포가 차지하는 자리
    const a = turn * Math.PI / 180;
    return [-230, -160, -90, 0, 90, 160, 230].map(d => [x + Math.cos(a) * d * k, y + Math.sin(a) * d * k, (Math.abs(d) < 100 ? 58 : 30) * k]);
  };
  const track = { // 연구 분야 카드 그림 (840x360)
    cancer: () => reds(840, 360, 90, [[330, 190, 84], [480, 130, 76], [505, 275, 70]]) + round(330, 190, 78, .86, ROSE) + round(480, 130, 70, .87, ROSE) + round(505, 275, 64, .86, ROSE),
    hsct: () => reds(840, 360, 90, [[420, 180, 104]]) + round(420, 180, 98, .72, BLUE),
    immune: () => reds(840, 360, 90, [[420, 180, 108]]) + neutrophil(420, 180, 100),
    msc: () => reds(840, 360, 90, [...line(330, 220, -14, 1), ...line(570, 120, 12, .7)]) + spindle(330, 220, -14) + spindle(570, 120, 12, .7)
  };
  const hero = () => {
    const keep = [[870, 190, 82], [1190, 180, 74], [1300, 252, 70], [1186, 304, 66], [1230, 590, 84], ...line(960, 480, -17, .95)];
    return `<defs><linearGradient id="fade"><stop offset=".3" stop-color="#0e2038"/><stop offset=".62" stop-color="#0e2038" stop-opacity="0"/></linearGradient></defs>`
      + reds(1400, 760, 300, keep) + round(870, 190, 76, .73, BLUE) + round(1190, 180, 68, .86, ROSE) + round(1300, 252, 64, .87, ROSE) + round(1186, 304, 60, .86, ROSE)
      + neutrophil(1230, 590, 76) + spindle(960, 480, -17, .95) + `<rect class="fade" width="1400" height="760" fill="url(#fade)"/>`;
  };
  return { hero, track };
})();
