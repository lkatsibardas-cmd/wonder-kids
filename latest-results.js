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
    const scores = String(match.score).match(/^\s*(\d+)\s*[-–—]\s*(\d+)\s*$/);
    const home = scores ? Number(scores[1]) : NaN;
    const away = scores ? Number(scores[2]) : NaN;
    const team = (name, winner) => element("span", "wk-latest-team" + (winner ? " is-winner" : ""), name);
    line.append(team(teams[0] || "",home > away),element("strong","wk-latest-score",match.score),team(teams[1] || "",away > home));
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
})();
