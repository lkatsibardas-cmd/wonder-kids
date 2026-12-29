(function () {
  const section = document.getElementById("wk-latest-results");
  const track = document.getElementById("wk-latest-track");
  if (!section || !track) return;
  const reports = new Map((window.WK_DATA?.matches || []).map(m => [String(m.url || "").toLowerCase(), m]));
  const matches = (window.WK_CURRENT_MATCH_URLS || []).map(url => reports.get(url.toLowerCase())).filter(m => m && m.score && m.title);
  if (!matches.length) return;
  function element(tag, cls, value) {
    const node = document.createElement(tag); if (cls) node.className = cls; if (value != null) node.textContent = value; return node;
  }
  function card(match) {
    const teams = match.title.split(/\s+[–—-]\s+/);
    const item = element("article", "wk-latest-card");
    const line = element("div", "wk-latest-match");
    const team = name => element("span", "wk-latest-team" + (/WONDER\s*KIDS/i.test(name) ? " is-wk" : ""), name);
    line.append(team(teams[0] || ""),element("strong","wk-latest-score",match.score),team(teams[1] || ""));
    const mvp = element("div", "wk-latest-mvp");
    const won = Array.isArray(match.quarters) && Number(match.quarters[9]) > Number(match.quarters[4]);
    mvp.append(element("b","","MVP"),document.createTextNode(won && match.mvp ? match.mvp : "—"));
    item.append(line,mvp);return item;
  }
  for (let i=0;i<2;i++) {
    const group=element("div","wk-latest-group");
    if (i) group.setAttribute("aria-hidden","true");
    matches.forEach(m => group.append(card(m)));
    track.append(group);
  }
  track.style.setProperty("--wk-results-duration", Math.max(20,matches.length*7)+"s");
  section.hidden=false;
  const toggle=section.querySelector(".wk-latest-toggle");
  toggle.addEventListener("click",() => {
    const paused=section.classList.toggle("is-paused");
    toggle.setAttribute("aria-pressed",String(paused));
    toggle.setAttribute("aria-label",paused?"Συνέχιση κύλισης":"Παύση κύλισης");
    toggle.title=paused?"Συνέχιση κύλισης":"Παύση κύλισης";
    toggle.textContent=paused?"▶":"Ⅱ";
  });
})();
