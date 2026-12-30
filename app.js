/* 화면을 그리는 파일입니다. 내용은 data.js와 papers.js에서 고치세요. */
{
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props) k in e ? e[k] = props[k] : e.setAttribute(k, props[k]);
  e.append(...kids.filter(k => k != null && k !== ""));
  return e;
};
let lang = "ko";
try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}
const t = v => v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.ko; // {ko, en} 또는 그냥 문자열
const L = (ko, en) => lang === "en" ? en : ko;
const todo = (ko, en) => LAB.draft ? el("span", { className: "todo" }, L(ko + " 입력 필요", en + " needed")) : "";

/* 바뀌지 않는 문구: HTML의 한국어 원문을 기억해 두고 data-en과 바꿔 끼웁니다 */
const fixed = [...document.querySelectorAll("[data-en]")].map(e => [e, e.textContent]);

$("field").innerHTML = CELLS.hero();
const art = Object.fromEntries(LAB.tracks.map(r => [r.art, (CELLS.track[r.art] || CELLS.track.cancer)()]));

function render() {
  document.documentElement.lang = lang;
  document.title = L("Yoo Lab | 소아혈액종양·면역질환 연구실", "Yoo Lab | Pediatric Hematology-Oncology and Immunology");
  fixed.forEach(([e, ko]) => e.textContent = lang === "en" ? e.dataset.en : ko);
  $("lang").textContent = L("English", "한국어");
  $("lang").lang = L("en", "ko");

  $("lab-name").textContent = t(LAB.name);
  $("slogan").textContent = t(LAB.slogan);
  $("affiliation").textContent = t(LAB.affiliation);
  $("keywords").replaceChildren(...Object.keys(LAB.topics).filter(id => LAB.topics[id].hero !== false).map(id =>
    el("li", {}, el("a", { href: "#publications", onclick: () => showTopic(id) }, t(LAB.topics[id])))));

  $("tracks").replaceChildren(...LAB.tracks.map(r => {
    let pic;
    if (r.image) pic = el("img", { className: "pic", src: r.image, alt: "", loading: "lazy" });
    else {
      pic = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      pic.setAttribute("viewBox", "0 0 840 360"); pic.setAttribute("class", "pic"); pic.setAttribute("aria-hidden", "true");
      pic.innerHTML = art[r.art];
    }
    return el("article", { className: "track" }, pic,
      el("h3", {}, t(r.name)), el("p", { className: "ask" }, t(r.question)),
      el("dl", {}, el("dt", {}, L("연구 방법", "Methods")), el("dd", {}, t(r.methods))),
      el("button", { type: "button", onclick: () => { showTopic(r.topics.join("+")); $("publications").scrollIntoView(); } }, L("관련 논문 보기", "Related papers")));
  }));

  const KINDS = [["lead", L("연구실이 주도한 연구", "Led by our lab")], ["joint", L("교수진이 공동저자로 참여한 연구", "Co-authored by our professors")], ["outside", L("외부 자료", "Outside sources")]];
  $("videos").hidden = $("videos-link").hidden = !VIDEOS.length;
  $("video-list").replaceChildren(...VIDEOS.map(v => el("article", {},
    el("video", { controls: true, preload: "none", playsInline: true, poster: "videos/" + t(v.poster), src: "videos/" + t(v.file), "aria-label": t(v.title),
      onplay: e => document.querySelectorAll("#video-list video").forEach(x => { if (x !== e.target) x.pause(); }) }),
    el("h3", {}, t(v.title)), el("p", {}, t(v.text)), el("p", { className: "meta" }, L(`${t(v.time)} · AI 음성 내레이션, 한국어 자막`, `${t(v.time)} · AI-generated voice, English subtitles`)),
    el("details", {}, el("summary", {}, L("참고문헌", "References")), ...KINDS.map(([k, name]) => [name, v.refs.filter(r => REF[r].kind === k)]).filter(x => x[1].length)
      .flatMap(([name, list]) => [el("h4", {}, name), el("ul", {}, ...list.map(r => el("li", {}, t(REF[r].text) + " ", el("a", { href: REF[r].url }, REF[r].url.includes("doi.org") ? "DOI" : L("자료 보기", "Source")))))])))));

  const [before, after = ""] = t(LAB.pubNote).split("{links}");
  const authors = LAB.pis.filter(p => p.pubName), lists = authors.map(p => [p, p.links.find(l => l[0] === "ScholarWorks")?.[1]]).filter(x => x[1]);
  $("pub-note").replaceChildren(before, ...lists.flatMap(([p, u], i) => [i ? ", " : "", el("a", { href: u }, L(`ScholarWorks(${p.name.ko})`, p.name.en.split(",")[0]))]), after);
  $("prof").replaceChildren(el("option", { value: "" }, L("전체", "All")), ...authors.map(p => el("option", { value: p.pubName }, L(p.name.ko, p.name.en.split(",")[0]))));
  $("prof").value = view.prof;
  const options = [["", L("전체 주제", "All topics")], ...Object.entries(LAB.topics).map(([k, v]) => [k, t(v)])];
  LAB.tracks.filter(r => r.topics.length > 1).forEach(r => options.push([r.topics.join("+"), t(r.name)]));
  $("topic").replaceChildren(...options.map(([v, s]) => el("option", { value: v }, s)));
  $("topic").value = view.topic;
  $("q").placeholder = L("제목, 저자, 학술지", "Title, author or journal");
  papers();

  $("pi").replaceChildren(...LAB.pis.map(p => el("div", { className: "pi" },
    el("img", { src: p.photo, alt: t(p.name), width: 400, height: 500 }),
    el("div", {}, el("h3", {}, t(p.name), el("small", {}, t(p.role))), el("p", { className: "bio" }, t(p.bio)),
      el("p", {}, p.email ? el("a", { href: "mailto:" + p.email }, p.email) : todo("이메일", "Email")),
      el("p", { className: "links" }, ...p.links.map(([s, u]) => el("a", { href: u }, s)))),
    el("div", {}, ...p.history.flatMap(h => [el("h4", {}, t(h.title)),
      el("dl", {}, ...h.items.flatMap(([d, s]) => !d ? [el("dd", { className: "wide" }, t(s))] : [el("dt", {}, lang === "en" ? d.replace("현재", "present") : d), el("dd", {}, t(s))]))])))));
  $("members").replaceChildren(...LAB.members.map(g => el("div", { className: "group" }, el("h3", {}, t(g.group)),
    el("div", { className: "members" }, ...g.people.map(m => el("article", {},
      m.photo ? el("img", { className: "face", src: m.photo, alt: t(m.name), loading: "lazy" }) : el("span", { className: "face" }),
      el("h4", {}, t(m.name)), el("p", {}, t(m.role)), m.topic === null ? "" : el("p", { className: "does" }, t(m.topic) || todo("연구 주제", "Topic")),
      el("p", {}, m.email ? el("a", { href: "mailto:" + m.email }, m.email) : todo("이메일", "Email"))))))));

  album();

  const j = LAB.join;
  $("roles").replaceChildren(...j.roles.map(r => el("div", { className: "role" },
    el("h4", {}, t(r.name), el("span", { className: r.open ? "open" : "" }, r.open ? L("모집 중", "Open") : L("추후 모집", "Opening later"))),
    el("p", {}, t(r.text)))));
  $("steps").replaceChildren(...j.steps.map(s => el("li", {}, t(s))));
  $("collab-text").textContent = t(j.collaboration);
  mailRow($("recruit-mail"), LAB.recruitEmail); mailRow($("lab-mail"), LAB.email);
  $("nav").setAttribute("aria-label", L("주 메뉴", "Main menu"));
  $("years").setAttribute("aria-label", L("연도", "Year"));

  const a = LAB.address;
  $("address").replaceChildren(t(a.street), el("br"), t(a.room) || todo("건물·호실", "Building and room"));
  $("maplinks").replaceChildren(...a.maps.map(([s, u]) => el("a", { href: u }, t(s))));
  const src = `https://www.google.com/maps?q=${encodeURIComponent(a.mapQuery)}&z=16&hl=${lang}&output=embed`;
  if ($("map").src !== src) $("map").src = src;
  $("map").title = L("삼성서울병원 지도", "Map of Samsung Medical Center");
}

function mailRow(box, address) {
  const b = el("button", { type: "button" }, L("이메일 복사", "Copy email")), said = el("span", { className: "sr", role: "status" });
  b.onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(address); } catch {
      const x = el("textarea", { value: address }); document.body.append(x); x.select();
      ok = document.execCommand("copy"); x.remove(); b.focus();
    }
    said.textContent = b.textContent = ok ? L("복사했습니다", "Copied") : L("복사하지 못했습니다", "Could not copy");
    setTimeout(() => { b.textContent = L("이메일 복사", "Copy email"); said.textContent = ""; }, 2000);
  };
  box.replaceChildren(el("a", { href: "mailto:" + address }, address), b, said);
}

/* 논문: 연도, 교수, 주제, 검색어 */
const STEP = 12, view = { year: "", topic: "", prof: "", q: "", n: STEP };
const allYears = [...new Set(PAPERS.map(p => p.year))].sort((a, b) => b - a);
function papers() {
  const words = view.q.toLowerCase().split(/\s+/).filter(Boolean), topics = view.topic.split("+");
  const hit = PAPERS.filter(p => (!view.year || p.year === view.year) && (!view.topic || topics.includes(p.topic)) &&
    (!view.prof || p.authors.split(", ").includes(view.prof)) &&
    words.every(w => `${p.title} ${p.authors} ${p.journal} ${p.year} ${LAB.topics[p.topic]?.ko ?? ""} ${LAB.topics[p.topic]?.en ?? ""}`.toLowerCase().includes(w)));
  $("years").replaceChildren(...["", ...allYears].map(y => el("button", { type: "button", "aria-pressed": String(view.year === y), "data-y": y,
    onclick: () => { view.year = y; view.n = STEP; papers(); $("years").querySelector(`[data-y="${y}"]`).focus(); } }, y ? String(y) : L("전체", "All"))));
  $("count").textContent = hit.length ? L(`${hit.length}편`, `${hit.length} paper${hit.length > 1 ? "s" : ""}`)
    : L("검색 결과가 없습니다.", "No results.");
  const shown = hit.slice(0, view.n);
  $("papers").replaceChildren(...[...new Set(shown.map(p => p.year))].map(y => el("section", { className: "yeargroup" }, el("h3", {}, String(y)),
    el("div", {}, ...shown.filter(p => p.year === y).map(p => el("article", { className: "paper" }, el("b", { lang: "en" }, p.title),
      el("p", {}, ...p.authors.split(", ").flatMap((a, i) => [i ? ", " : "", LAB.boldAuthors.includes(a) ? el("strong", {}, a) : a])), el("p", { className: "venue" }, `${p.journal}, ${p.year}`),
      el("p", { className: "links" }, el("a", { href: "https://doi.org/" + p.doi }, "DOI"), el("a", { href: `https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/` }, "PubMed"),
        p.pdf ? el("a", { href: p.pdf }, "PDF") : LAB.draft ? el("span", { className: "none" }, L("PDF 없음", "No PDF")) : "")))))));
  $("more").hidden = hit.length <= view.n;
}
function showTopic(id) { Object.assign(view, { topic: id, year: "", prof: "", q: "", n: STEP }); $("topic").value = id; $("prof").value = ""; $("q").value = ""; papers(); }
$("q").oninput = e => { view.q = e.target.value; view.n = STEP; papers(); };
$("topic").onchange = e => { view.topic = e.target.value; view.n = STEP; papers(); };
$("prof").onchange = e => { view.prof = e.target.value; view.n = STEP; papers(); };
$("more").onclick = () => {
  const old = view.n; view.n += STEP; papers();
  const next = document.querySelectorAll(".paper")[old]; next.tabIndex = -1; next.focus({ preventScroll: true });
};

/* 사진 게시판 */
const PAGE = 9, look = { i: 0, n: PAGE }, file = f => "images/gallery/" + f;
const SHOTS = PHOTOS.flatMap(p => p.files.map(f => ({ p, f }))); // 모든 글의 사진을 이어서 넘깁니다
function album() {
  $("photos").hidden = $("photos-link").hidden = !PHOTOS.length;
  $("album").replaceChildren(...PHOTOS.slice(0, look.n).map(p => el("li", {}, el("button", { type: "button", onclick: () => { look.i = SHOTS.findIndex(s => s.p === p); view1(); $("viewer").showModal(); } },
    el("img", { className: p.whole ? "whole" : "", src: file(p.files[0]), alt: "", loading: "lazy" }), el("b", {}, t(p.title)),
    el("span", {}, p.date + (p.files.length > 1 ? L(` · 사진 ${p.files.length}장`, ` · ${p.files.length} photos`) : ""))))));
  $("album-more").hidden = PHOTOS.length <= look.n;
}
function view1() {
  const { p, f } = SHOTS[look.i], many = SHOTS.length > 1;
  $("viewer-img").src = file(f);
  $("viewer-img").alt = `${t(p.title)} ${p.files.indexOf(f) + 1}`;
  $("viewer-title").textContent = t(p.title);
  $("viewer-text").textContent = [p.date, t(p.text)].filter(Boolean).join(" · ");
  $("viewer-count").textContent = many ? `${look.i + 1} / ${SHOTS.length}` : "";
  $("viewer-prev").hidden = $("viewer-next").hidden = !many;
  [1, -1].forEach(d => { new Image().src = file(SHOTS[(look.i + d + SHOTS.length) % SHOTS.length].f); }); // 앞뒤 사진을 미리 받아 둡니다
}
const turn = d => { look.i = (look.i + d + SHOTS.length) % SHOTS.length; view1(); };
/* 사진을 옆으로 밀거나, 사진의 왼쪽·오른쪽 절반을 누르면 넘어갑니다 */
let from = null;
$("viewer-img").onpointerdown = e => { from = e.isPrimary && !e.button ? [e.clientX, e.clientY] : null; };
$("viewer-img").onpointercancel = () => { from = null; };
$("viewer-img").onpointerup = e => {
  if (!from) return;
  const x = e.clientX - from[0], y = e.clientY - from[1], box = e.target.getBoundingClientRect();
  from = null;
  if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) turn(x < 0 ? 1 : -1);
  else if (Math.hypot(x, y) < 10) turn(e.clientX < box.left + box.width / 2 ? -1 : 1);
};
$("viewer-prev").onclick = () => turn(-1);
$("viewer-next").onclick = () => turn(1);
$("viewer-close").onclick = () => $("viewer").close();
$("viewer").onclick = e => { if (e.target === $("viewer")) $("viewer").close(); };
$("viewer").onkeydown = e => { if (e.key === "ArrowLeft") turn(-1); if (e.key === "ArrowRight") turn(1); };
$("album-more").onclick = () => { const old = look.n; look.n += PAGE; album(); $("album").children[old].firstChild.focus({ preventScroll: true }); };

/* 언어, 메뉴 */
$("lang").onclick = () => { lang = L("en", "ko"); try { localStorage.setItem("lang", lang); } catch {} render(); };
const menu = open => { $("nav").classList.toggle("show", open); $("menu").setAttribute("aria-expanded", open); };
$("menu").onclick = () => menu(!$("nav").classList.contains("show"));
$("nav").onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape" && $("nav").classList.contains("show")) { menu(false); $("menu").focus(); } });
const seen = new IntersectionObserver(list => list.forEach(x => {
  const a = document.querySelector(`#nav a[href="#${x.target.id}"]`);
  if (a) x.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
}), { rootMargin: "-40% 0px -59% 0px" });
document.querySelectorAll("main>section").forEach(s => seen.observe(s));

render();
}
