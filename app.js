document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const data = window.WK_DATA || {players:[],matches:[]};
const leaders = document.getElementById("leaders-grid");
if(leaders) {
  const available = data.players.filter(p=>p.hasStats);
  const categories = [
    ["PTS","ΠΟΝΤΟΙ","pts"],["REB","ΡΙΜΠΑΟΥΝΤ","reb"],["AST","ΑΣΙΣΤ","ast"],
    ["STL","ΚΛΕΨΙΜΑΤΑ","stl"],["EFF","ΑΞΙΟΛΟΓΗΣΗ","eff"]
  ];
  leaders.innerHTML = categories.map(([abbr,label,key])=>{
    const top = [...available].sort((a,b)=>(b[key]||0)-(a[key]||0)).slice(0,3);
    return `<article class="leader-card"><div class="leader-heading"><span>${abbr}</span><b>${label}</b></div>${top.map((p,i)=>`<div class="leader-row"><span class="leader-rank">0${i+1}</span><span class="leader-name">${esc(p.name)}</span><strong>${p[key]??0}</strong></div>`).join("")}</article>`;
  }).join("");
}
const roster = document.getElementById("roster");
if(roster) roster.innerHTML = data.players.map(p=>`<article class="player-card"><div class="player-number">${p.number ?? "—"}</div><div class="player-info"><span>WONDER KIDS / PLAYER</span><h3>${esc(p.name)}</h3><small>${p.number ? "#"+p.number : "ΑΡΙΘΜΟΣ ΦΑΝΕΛΑΣ TBA"}</small></div></article>`).join("");
const stats = document.getElementById("stats-body");
if(stats) { let rank = 0; stats.innerHTML = data.players.map(p=>p.hasStats ? `<tr><td>${++rank}</td><td>${esc(p.name)}</td><td>${p.gp}</td><td>${p.min}</td><td>${p.pts}</td><td>${p.ft}</td><td>${p.two}</td><td>${p.three}</td><td>${p.oreb}</td><td>${p.dreb}</td><td>${p.reb}</td><td>${p.ast}</td><td>${p.stl}</td><td>${p.blk}</td><td>${p.tov}</td><td>${p.pf}</td><td>${p.eff}</td></tr>` : `<tr class="no-stats"><td>—</td><td>${esc(p.name)}</td><td colspan="15">Δεν υπάρχουν ακόμη καταγεγραμμένα στατιστικά</td></tr>`).join(""); }
const matches = document.getElementById("matches");
if(matches) matches.innerHTML = data.matches.length ? data.matches.map(m=>`<article class="match-card"><div class="match-top"><span class="eyebrow">${esc(m.competition||"ATLASBASKET")}</span><a class="match-source" href="${esc(m.url)}" target="_blank" rel="noopener">ATLAS ↗</a></div><h2>${esc(m.title||("WONDER KIDS vs "+m.opponent))}</h2><strong class="match-score">${esc(m.score||"—")}</strong>${m.quarters ? `<div class="quarter-grid"><span>ΟΜΑΔΑ</span><span>Π1</span><span>Π2</span><span>Π3</span><span>Π4</span><span>ΤΕΛ.</span><b>ΑΝΤΙΠΑΛΟΣ</b>${m.quarters.slice(0,5).map(v=>`<span>${v}</span>`).join("")}<b>WONDER KIDS</b>${m.quarters.slice(5,10).map(v=>`<span>${v}</span>`).join("")}</div>`:""}<p>${esc(m.summary||"")}</p>${m.mvp?`<div class="match-award"><b>MVP:</b> ${esc(m.mvp)} · ${esc(m.mvpStats||"")}</div>`:""}${m.keyPlayer?`<div class="match-award"><b>KEY PLAYER:</b> ${esc(m.keyPlayer)} · ${esc(m.keyStats||"")}</div>`:""}${m.wonderPlayer?`<div class="match-award"><b>WONDER KIDS:</b> ${esc(m.wonderPlayer)} · ${esc(m.wonderStats||"")}</div>`:""}</article>`).join("") : `<div class="empty-state">ΔΕΝ ΥΠΑΡΧΟΥΝ ΑΚΟΜΗ ΚΑΤΑΧΩΡΙΣΜΕΝΟΙ ΑΓΩΝΕΣ.</div>`;
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}