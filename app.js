document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const data = window.WK_DATA || {players:[],matches:[]};
const roster = document.getElementById("roster");
if(roster) roster.innerHTML = data.players.map(p=>`<article class="player-card"><div class="player-number">${p.number}</div><div class="player-info"><span>WONDER KIDS / PLAYER</span><h3>${esc(p.name)}</h3><small>#${p.number}</small></div></article>`).join("");
const stats = document.getElementById("stats-body");
if(stats) stats.innerHTML = data.players.map(p=>`<tr><td class="gold-text">${p.number}</td><td>${esc(p.name)}</td><td>${p.pts}</td><td>${p.ast}</td><td>${p.reb}</td><td>${p.stl}</td><td>${p.eff}</td></tr>`).join("");
const matches = document.getElementById("matches");
if(matches) matches.innerHTML = data.matches.length ? data.matches.map(m=>`<article class="match-row"><div><span class="eyebrow">${esc(m.date||"ΗΜΕΡΟΜΗΝΙΑ TBA")}</span><h3>WONDER KIDS <small>vs</small> ${esc(m.opponent||"ΑΝΤΙΠΑΛΟΣ")}</h3></div><strong>${esc(m.score||"—")}</strong><span>${esc(m.status||"ΠΡΟΓΡΑΜΜΑ")}</span></article>`).join("") : `<div class="empty-state">ΤΟ ΠΡΟΓΡΑΜΜΑ ΑΓΩΝΩΝ ΘΑ ΑΝΑΚΟΙΝΩΘΕΙ ΣΥΝΤΟΜΑ.</div>`;
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}