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
const mailto = (to, subject, body) => `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
  $("keywords").replaceChildren(...Object.keys(LAB.topics).map(id =>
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

  const [before, after = ""] = t(LAB.pubNote).split("{link}");
  $("pub-note").replaceChildren(before, el("a", { href: LAB.pis[0].links.find(l => l[0] === "ScholarWorks")?.[1] || "#people" }, "ScholarWorks"), after);
  const options = [["", L("전체 주제", "All topics")], ...Object.entries(LAB.topics).map(([k, v]) => [k, t(v)])];
  LAB.tracks.filter(r => r.topics.length > 1).forEach(r => options.push([r.topics.join("+"), t(r.name)]));
  $("topic").replaceChildren(...options.map(([v, s]) => el("option", { value: v }, s)));
  $("topic").value = view.topic;
  $("q").placeholder = L("제목, 저자, 학술지", "Title, author or journal");
  papers();

  const grants = list => el("table", { className: "grants" },
    el("thead", {}, el("tr", {}, ...[L("과제명", "Title"), L("지원기관", "Funder"), L("기간", "Period")].map(s => el("th", { scope: "col" }, s)))),
    el("tbody", {}, ...list.map(g => el("tr", {},
      el("td", {}, t(g.title) || todo("과제명", "Title"), g.note ? el("small", {}, t(g.note)) : ""),
      el("td", {}, t(g.funder) || todo("지원기관", "Funder")),
      el("td", {}, g.period || todo("기간", "Period"))))));
  for (const [box, list] of [["grants-current", LAB.grants.current], ["grants-done", LAB.grants.completed]]) {
    const member = list.filter(g => g.role === "member"), open = $(box).querySelector("details")?.open;
    $(box).replaceChildren(grants(list.filter(g => g.role !== "member")));
    if (member.length) $(box).append(el("details", { open: !!open }, el("summary", {}, L(`참여 과제 ${member.length}건`, `Participating (${member.length})`)), grants(member)));
  }
  $("studies").replaceChildren(...LAB.studies.map(s => el("div", {}, el("h4", {}, t(s.group)),
    el("ul", {}, ...s.items.map(i => el("li", {}, t(i.text), i.review ? el("em", {}, L("심사 중", "Under review")) : ""))))));

  $("pi").replaceChildren(...LAB.pis.map(p => el("div", { className: "pi" },
    el("img", { src: p.photo, alt: t(p.name), width: 400, height: 500 }),
    el("div", {}, el("h3", {}, t(p.name), el("small", {}, t(p.role))), el("p", { className: "bio" }, t(p.bio)),
      el("p", {}, p.email ? el("a", { href: "mailto:" + p.email }, p.email) : todo("이메일", "Email")),
      el("p", { className: "links" }, ...p.links.map(([s, u]) => el("a", { href: u }, s)))),
    el("div", {}, ...p.history.flatMap(h => [el("h4", {}, t(h.title)),
      el("dl", {}, ...h.items.flatMap(([d, s]) => [el("dt", {}, lang === "en" ? d.replace("현재", "present") : d), el("dd", {}, t(s))]))])))));
  $("members").replaceChildren(...LAB.members.map(g => el("div", { className: "group" }, el("h3", {}, t(g.group)),
    el("div", { className: "members" }, ...g.people.map(m => el("article", {},
      m.photo ? el("img", { className: "face", src: m.photo, alt: t(m.name), loading: "lazy" }) : el("span", { className: "face" }),
      el("h4", {}, t(m.name)), el("p", {}, t(m.role)), m.topic === null ? "" : el("p", { className: "does" }, t(m.topic) || todo("연구 주제", "Topic")),
      el("p", {}, m.email ? el("a", { href: "mailto:" + m.email }, m.email) : todo("이메일", "Email"))))))));

  const news = (list, none) => list.length
    ? list.map(n => el("li", {}, el("time", {}, n.date), el("span", {}, n.type ? el("b", {}, t(n.type)) : "", n.link ? el("a", { href: n.link }, t(n.text)) : t(n.text))))
    : [el("li", { className: "empty" }, none)];
  $("news-list").replaceChildren(...news(LAB.news, L("소식이 없습니다.", "No news yet.")));
  $("seminar-list").replaceChildren(...news(LAB.seminars, L("예정된 세미나가 없습니다.", "No seminars scheduled.")));

  const j = LAB.join;
  $("roles").replaceChildren(...j.roles.map(r => el("div", { className: "role" },
    el("h4", {}, t(r.name), el("span", { className: r.open ? "open" : "" }, r.open ? L("모집 중", "Open") : L("모집 안 함", "Closed"))),
    el("p", {}, t(r.text)))));
  $("steps").replaceChildren(...j.steps.map(s => el("li", {}, t(s))));
  $("grad-text").textContent = t(j.graduate);
  mailRow($("recruit-mail"), LAB.recruitEmail); mailRow($("lab-mail"), LAB.email);
  const chosen = $("form-type").value;
  $("form-type").replaceChildren(...j.formTypes.map((f, i) => el("option", { value: i }, t(f.name))));
  if (chosen) $("form-type").value = chosen;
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

/* 논문: 연도, 주제, 검색어 */
const STEP = 12, view = { year: "", topic: "", q: "", n: STEP };
const allYears = [...new Set(PAPERS.map(p => p.year))].sort((a, b) => b - a);
function papers() {
  const words = view.q.toLowerCase().split(/\s+/).filter(Boolean), topics = view.topic.split("+");
  const hit = PAPERS.filter(p => (!view.year || p.year === view.year) && (!view.topic || topics.includes(p.topic)) &&
    words.every(w => `${p.title} ${p.authors} ${p.journal} ${p.year} ${LAB.topics[p.topic]?.ko ?? ""} ${LAB.topics[p.topic]?.en ?? ""}`.toLowerCase().includes(w)));
  $("years").replaceChildren(...["", ...allYears].map(y => el("button", { type: "button", "aria-pressed": String(view.year === y), "data-y": y,
    onclick: () => { view.year = y; view.n = STEP; papers(); $("years").querySelector(`[data-y="${y}"]`).focus(); } }, y ? String(y) : L("전체", "All"))));
  $("count").textContent = hit.length ? L(`${hit.length}편`, `${hit.length} paper${hit.length > 1 ? "s" : ""}`)
    : L("검색 결과가 없습니다.", "No results.");
  const shown = hit.slice(0, view.n);
  $("papers").replaceChildren(...[...new Set(shown.map(p => p.year))].map(y => el("section", { className: "yeargroup" }, el("h3", {}, String(y)),
    el("div", {}, ...shown.filter(p => p.year === y).map(p => el("article", { className: "paper" }, el("b", { lang: "en" }, p.title),
      el("p", {}, p.authors), el("p", { className: "venue" }, `${p.journal}, ${p.year}`),
      el("p", { className: "links" }, el("a", { href: "https://doi.org/" + p.doi }, "DOI"), el("a", { href: `https://pubmed.ncbi.nlm.nih.gov/${p.pmid}/` }, "PubMed"),
        p.pdf ? el("a", { href: p.pdf }, "PDF") : LAB.draft ? el("span", { className: "none" }, L("PDF 없음", "No PDF")) : "")))))));
  $("more").hidden = hit.length <= view.n;
}
function showTopic(id) { Object.assign(view, { topic: id, year: "", q: "", n: STEP }); $("topic").value = id; $("q").value = ""; papers(); }
$("q").oninput = e => { view.q = e.target.value; view.n = STEP; papers(); };
$("topic").onchange = e => { view.topic = e.target.value; view.n = STEP; papers(); };
$("more").onclick = () => {
  const old = view.n; view.n += STEP; papers();
  const next = document.querySelectorAll(".paper")[old]; next.tabIndex = -1; next.focus({ preventScroll: true });
};

/* 문의: 서버 없이 방문자의 메일 앱을 엽니다 */
$("form").onsubmit = async e => {
  e.preventDefault();
  const d = new FormData(e.target), f = LAB.join.formTypes[d.get("type")];
  const to = f.to === "recruit" ? LAB.recruitEmail : LAB.email, subject = `[Yoo Lab] ${t(f.name)} - ${d.get("name")}`;
  let url = mailto(to, subject, d.get("body")), copied = false;
  if (url.length > 1900) { // 긴 주소는 메일 앱이 열리지 않을 수 있어 내용을 복사해 둡니다
    try { await navigator.clipboard.writeText(d.get("body")); copied = true; } catch {}
    if (copied) url = mailto(to, subject, "");
  }
  $("form-hint").textContent = copied
    ? L(`내용이 길어 자동으로 복사했습니다. 메일 본문에 붙여 넣어 ${to}로 보내 주세요.`, `Your message is long, so it was copied. Paste it into the email. To: ${to}`)
    : L(`메일 앱이 열리지 않으면 ${to}로 보내 주세요.`, `If your mail app does not open, write to ${to}.`);
  location.href = url;
};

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
