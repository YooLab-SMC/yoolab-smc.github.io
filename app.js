{
const $ = id => document.getElementById(id);
const el = (tag, text, attrs = {}) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  return n;
};
const topicName = Object.fromEntries(LAB.topics.map(t => [t.id, t.name]));
const paperUrl = p => p.doi ? "https://doi.org/" + p.doi : "https://pubmed.ncbi.nlm.nih.gov/" + p.pmid + "/";

/* 논문 목록 */
const PAGE = 8;
let topic = "all", shown = PAGE;
const filters = [["all", "전체"], ...LAB.topics.map(t => [t.id, t.name])];
for (const [id, name] of filters) {
  const b = el("button", name, { type: "button", "data-topic": id });
  b.onclick = () => { topic = id; shown = PAGE; drawPapers(); };
  $("filters").append(b);
}
// 다른 영역에서 주제로 바로 이동할 때는 검색어를 비웁니다.
function setTopic(id) { topic = id; shown = PAGE; $("q").value = ""; drawPapers(); }
function drawPapers() {
  const q = $("q").value.trim().toLowerCase();
  const hits = PAPERS.filter(p => (topic === "all" || p.topic === topic) &&
    (!q || [p.title, p.authors, p.journal, p.year].join(" ").toLowerCase().includes(q)));
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.topic === topic);
  $("count").textContent = hits.length ? `${hits.length}편 중 ${Math.min(shown, hits.length)}편 표시` : "검색 결과가 없습니다.";
  $("list").replaceChildren(...hits.slice(0, shown).map(p => {
    const li = el("li"), box = el("div"), who = el("p");
    box.append(el("a", p.title, { href: paperUrl(p) }), who);
    p.authors.split(/(Yoo KH)/).forEach(s => who.append(s === "Yoo KH" ? el("b", s) : s));
    who.append(" · " + p.journal);
    li.append(el("time", String(p.year)), box);
    return li;
  }));
  $("more").hidden = hits.length <= shown;
}
$("q").oninput = () => { shown = PAGE; drawPapers(); };
$("more").onclick = () => {
  const at = shown; shown += 16; drawPapers();
  $("list").children[at]?.querySelector("a").focus({ preventScroll: true });
};
drawPapers();

/* 연구 주제 */
for (const t of LAB.topics) {
  const row = el("article", "", { class: "topic" }), side = el("div"), ul = el("ul");
  for (const id of t.show) {
    const p = PAPERS.find(x => x.pmid === id);
    if (!p) continue;
    const li = el("li");
    li.append(el("a", p.title, { href: paperUrl(p) }), el("span", `${p.journal}, ${p.year}`));
    ul.append(li);
  }
  const b = el("button", "관련 논문 전체 보기", { type: "button", "aria-label": t.name + " 논문 모두 보기" });
  b.onclick = () => { setTopic(t.id); $("papers").scrollIntoView(); };
  side.append(ul, b);
  row.append(el("h3", t.name), el("p", t.text), side);
  $("topics").append(row);
}
if (LAB.ongoing.length) {
  $("ongoing").hidden = false;
  LAB.ongoing.forEach(o => { const li = el("li", o.text); if (o.status) li.append(" ", el("span", o.status)); $("ongoing-list").append(li); });
}

/* 구성원 */
{
  const d = LAB.pi, box = el("div", "", { class: "pi" }), left = el("div"), right = el("div");
  if (d.photo) left.append(el("img", "", { src: d.photo, alt: d.name + " 교수" }));
  const h = el("h3", d.name); h.append(el("small", d.english));
  const links = el("p", "", { class: "links" });
  d.links.forEach(([t, u]) => links.append(el("a", t, { href: u })));
  left.append(h, el("p", d.role), el("p", d.bio, { class: "bio" }), links);
  for (const k in d.history) {
    const dl = el("dl");
    d.history[k].forEach(([when, what]) => { const r = el("div"); r.append(el("dt", when), el("dd", what)); dl.append(r); });
    right.append(el("h4", k), dl);
  }
  box.append(left, right); $("pi").append(box);
}
if (!LAB.members.length) $("members").append(el("p", "연구원·학생 명단은 준비 중입니다."));
for (const g of new Set(LAB.members.map(m => m.group))) {
  const ul = el("ul");
  LAB.members.filter(m => m.group === g).forEach(m => { const li = el("li"); li.append(el("b", m.name), el("span", m.note)); ul.append(li); });
  $("members").append(el("h3", g), ul);
}
if (LAB.news.length) {
  $("news").hidden = false;
  LAB.news.forEach(n => { const li = el("li"); li.append(el("time", n.date), n.text); $("news-list").append(li); });
}
$("mail").textContent = LAB.email; $("mail").href = "mailto:" + LAB.email;
$("recruit-mail").textContent = LAB.recruit.email; $("recruit-mail").href = "mailto:" + LAB.recruit.email;
for (const s of document.querySelectorAll(".state")) {
  const open = LAB.recruit[s.dataset.role];
  s.textContent = open ? "모집 중" : "현재 모집하지 않음";
  s.classList.toggle("open", open);
}

/* 골수 도말 그림 */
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
const chromatin = (x, y, r, n) => Array.from({ length: n }, () => {
  const a = rnd() * 6.28, k = Math.sqrt(rnd()) * r * .78;
  return path(blob(x + Math.cos(a) * k, y + Math.sin(a) * k, r * (.09 + rnd() * .1), .3, 6), rnd() > .5 ? "#6d47a3" : "#3b1f66", 'opacity=".55"');
}).join("");
const round = (x, y, r, ratio, nucleoli) => {
  const nx = x + r * .1, ny = y - r * .06, nr = r * ratio;
  return path(blob(x, y, r), "url(#cyto)", 'stroke="#7387c9" stroke-width="1.5"') +
    path(blob(nx, ny, nr), "url(#nuc)") + chromatin(nx, ny, nr, 16) +
    Array.from({ length: nucleoli }, (_, i) => `<ellipse cx="${nx + (i - .5) * nr * .7}" cy="${ny + (i % 2 ? .25 : -.25) * nr}" rx="${nr * .17}" ry="${nr * .14}" fill="#b7a4e0"/>`).join("");
};
const neutrophil = (x, y, r) => {
  let s = path(blob(x, y, r), "#f6cfd3", 'stroke="#d99aa8" stroke-width="1.5"');
  for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, k = Math.sqrt(rnd()) * r * .9; s += `<circle cx="${(x + Math.cos(a) * k).toFixed(1)}" cy="${(y + Math.sin(a) * k).toFixed(1)}" r="1.5" fill="#c77f9f"/>`; }
  const lobes = [[-.42, -.2, .29], [-.08, -.45, .27], [.36, -.2, .3], [.2, .32, .29]];
  s += `<path d="M${lobes.map(l => `${x + l[0] * r} ${y + l[1] * r}`).join("L")}" fill="none" stroke="#4b2a7b" stroke-width="7" stroke-linejoin="round"/>`;
  return s + lobes.map(l => path(blob(x + l[0] * r, y + l[1] * r, l[2] * r, .1), "url(#nuc)") + chromatin(x + l[0] * r, y + l[1] * r, l[2] * r, 5)).join("");
};
const spindle = (x, y) => `<g transform="translate(${x} ${y}) rotate(-17) scale(.9)">
  <path d="M-265 26C-190 14-140-6-86-34C-40-58 34-60 82-34C130-10 176-22 262-52C196-6 150 12 96 34C50 56-22 58-72 38C-128 16-184 26-265 26Z" fill="url(#cyto)" stroke="#7387c9" stroke-width="1.5"/>
  <path d="M-200 21C-120 8-90 2-60-8M70 12C120 4 160-10 210-30M-60 28C-20 40 30 40 70 24" fill="none" stroke="#7d92d6" stroke-width="2" opacity=".7"/>
  <ellipse cx="2" cy="-2" rx="54" ry="31" fill="url(#nuc)"/>${chromatin(2, -2, 32, 12)}
  <ellipse cx="-16" cy="-6" rx="8" ry="6" fill="#b7a4e0"/><ellipse cx="22" cy="5" rx="7" ry="5" fill="#b7a4e0"/></g>`;

/* 선택할 수 있는 세포: 위치와 차지하는 원(적혈구가 겹치지 않게) */
const picks = {
  hsc: { art: () => round(215, 190, 74, .74, 1), ring: '<circle class="ring" cx="215" cy="190" r="87"/>', label: [215, 302], keep: [[215, 190, 80], [215, 296, 34]] },
  blast: { art: () => round(548, 150, 66, .86, 2) + round(650, 214, 62, .87, 2) + round(544, 268, 58, .86, 2), ring: '<ellipse class="ring" cx="588" cy="208" rx="146" ry="140"/>', label: [668, 312], keep: [[548, 150, 70], [650, 214, 66], [544, 268, 62], [668, 306, 42]] },
  msc: { art: () => spindle(372, 450), ring: '<ellipse class="ring" cx="372" cy="446" rx="258" ry="74" transform="rotate(-17 372 446)"/>', label: [440, 522], keep: [[130, 510, 34], [190, 498, 40], [250, 484, 50], [310, 468, 62], [372, 450, 66], [440, 428, 60], [500, 400, 46], [560, 374, 40], [612, 350, 34], [400, 516, 34], [480, 516, 34]] },
  neutrophil: { art: () => neutrophil(618, 552, 68), ring: '<circle class="ring" cx="618" cy="552" r="81"/>', label: [618, 656], keep: [[618, 552, 74], [618, 650, 32]] }
};
const keep = Object.values(picks).flatMap(p => p.keep);
const red = [];
for (let i = 0; i < 16000 && red.length < 620; i++) {
  const c = [rnd() * 1900 - 550, rnd() * 1160 - 200, 27 + rnd() * 6];
  if (keep.every(k => Math.hypot(k[0] - c[0], k[1] - c[1]) > k[2] + c[2] + 3) &&
      red.every(k => Math.hypot(k[0] - c[0], k[1] - c[1]) > (k[2] + c[2]) * .94)) red.push(c);
}
let art = `<defs>
  <radialGradient id="rbc"><stop offset="0" stop-color="#f7cfcd"/><stop offset=".35" stop-color="#efb0b2"/><stop offset=".78" stop-color="#e38d97"/><stop offset="1" stop-color="#d97f8c"/></radialGradient>
  <radialGradient id="nuc" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#6f49a8"/><stop offset="1" stop-color="#43236f"/></radialGradient>
  <radialGradient id="cyto" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#c3cff2"/><stop offset="1" stop-color="#8fa4e0"/></radialGradient>
  </defs>` + red.map(c => path(blob(c[0], c[1], c[2], .05), "url(#rbc)")).join("");
for (let i = 0; i < 90; i++) { // 혈소판
  const x = rnd() * 1900 - 550, y = rnd() * 1160 - 200;
  if (keep.every(k => Math.hypot(k[0] - x, k[1] - y) > k[2] + 10)) art += path(blob(x, y, 5 + rnd() * 4, .3, 6), "#9a6bb5");
}
for (const id in picks) {
  const p = picks[id], c = LAB.cells[id];
  art += `<g class="pick" data-cell="${id}" role="button" tabindex="0">${p.art()}${p.ring}<text x="${p.label[0]}" y="${p.label[1]}"></text></g>`;
}
$("smear").innerHTML = art;

function pick(id) {
  const c = LAB.cells[id];
  document.querySelectorAll(".pick").forEach(g => g.setAttribute("aria-pressed", g.dataset.cell === id));
  $("cell-name").textContent = c.name;
  $("cell-text").textContent = c.text;
  $("cell-link").textContent = topicName[c.topic] + " 논문 보기";
  $("cell-link").onclick = () => setTopic(c.topic);
}
document.querySelectorAll(".pick").forEach(g => {
  const id = g.dataset.cell;
  g.setAttribute("aria-label", LAB.cells[id].name);
  g.querySelector("text").textContent = LAB.cells[id].name;
  g.addEventListener("click", () => pick(id));
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(id); } });
});
pick("hsc");
}
