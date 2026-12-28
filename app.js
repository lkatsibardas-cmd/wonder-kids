document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const data=window.WK_DATA||{players:[],matches:[]};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const avg=(v,g)=>g?((Number(v)||0)/g).toFixed(1):"—";
function pct(s){const m=String(s||"").match(/\(([-\d.]+)%\)/);return m?m[1]+"%":s||"—";}
const leaders=document.getElementById("leaders-grid");
if(leaders){const available=data.players.filter(p=>p.hasStats);const cats=[["PTS","ΠΟΝΤΟΙ","pts"],["REB","ΡΙΜΠΑΟΥΝΤ","reb"],["AST","ΑΣΙΣΤ","ast"],["STL","ΚΛΕΨΙΜΑΤΑ","stl"],["EFF","ΑΞΙΟΛΟΓΗΣΗ","eff"]];leaders.innerHTML=cats.map(([abbr,label,key])=>{const top=[...available].sort((a,b)=>(b[key]||0)-(a[key]||0)).slice(0,3);return `<article class="leader-card"><div class="leader-heading"><span>${abbr}</span><b>${label}</b></div>${top.map((p,i)=>`<div class="leader-row"><span class="leader-rank">0${i+1}</span><span class="leader-name">${esc(p.name)}</span><strong>${p[key]??0}</strong></div>`).join("")}</article>`;}).join("");}
const roster=document.getElementById("roster");
function playerAverage(p,key){return p.gp?((Number(p[key])||0)/p.gp).toFixed(1):"—";}
function playerProfile(p){
 const stat=(label,value)=>`<div class="profile-stat"><span>${label}</span><b>${value}</b></div>`;
 const shooting=(label,value)=>`<div class="profile-shooting-row"><span>${label}</span><b>${esc(value||"—")}</b></div>`;
 const modal=document.createElement("div");
 modal.className="player-profile-overlay";
 modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-label","Καρτέλα παίκτη "+p.name);
 modal.innerHTML=`<section class="player-profile-card">
 <button class="profile-close" type="button" aria-label="Κλείσιμο">×</button>
 <div class="profile-hero"><div class="profile-jersey">${p.number??"—"}</div><div class="profile-identity"><span>WONDER KIDS · PLAYER PROFILE</span><h2>${esc(p.name)}</h2><small>${p.number?"JERSEY #"+esc(p.number):"BASKETBALL PLAYER"}</small></div></div>
 <div class="profile-summary-grid">${stat("ΣΥΜΜΕΤΟΧΕΣ",p.gp??0)}${stat("ΛΕΠΤΑ / ΑΓΩΝΑ",playerAverage(p,"min"))}${stat("ΠΟΝΤΟΙ / ΑΓΩΝΑ",playerAverage(p,"pts"))}${stat("ΡΙΜΠΑΟΥΝΤ / ΑΓΩΝΑ",playerAverage(p,"reb"))}${stat("ΑΣΙΣΤ / ΑΓΩΝΑ",playerAverage(p,"ast"))}${stat("EFF / ΑΓΩΝΑ",playerAverage(p,"eff"))}</div>
 <div class="profile-section-title">ΣΥΝΟΛΙΚΗ ΠΡΟΣΦΟΡΑ</div><div class="profile-stats-grid">${stat("ΠΟΝΤΟΙ",p.pts??0)}${stat("ΡΙΜΠΑΟΥΝΤ",p.reb??0)}${stat("ΑΣΙΣΤ",p.ast??0)}${stat("ΚΛΕΨΙΜΑΤΑ",p.stl??0)}${stat("ΚΟΨΙΜΑΤΑ",p.blk??0)}${stat("EFFICIENCY",p.eff??0)}${stat("ΛΑΘΗ",p.tov??0)}${stat("ΦΑΟΥΛ",p.pf??0)}</div>
 <div class="profile-section-title">ΠΟΣΟΣΤΑ ΕΥΣΤΟΧΙΑΣ</div><div class="profile-shooting">${shooting("ΕΛΕΥΘΕΡΕΣ ΒΟΛΕΣ",p.ft)}${shooting("ΔΙΠΟΝΤΑ",p.two)}${shooting("ΤΡΙΠΟΝΤΑ",p.three)}</div>
 <p class="profile-note">Οι μέσοι όροι υπολογίζονται ανά συμμετοχή με βάση τα διαθέσιμα στατιστικά της περιόδου.</p>
 </section>`;
 document.body.appendChild(modal);
 const close=()=>modal.remove();
 modal.querySelector(".profile-close").addEventListener("click",close);
 modal.addEventListener("click",e=>{if(e.target===modal)close();});
 const onKey=e=>{if(e.key==="Escape"){close();document.removeEventListener("keydown",onKey);}};
 document.addEventListener("keydown",onKey);
 modal.querySelector(".profile-close").focus();
}
if(roster)roster.innerHTML=data.players.map((p,i)=>`<button type="button" class="player-card player-card-button" data-player-index="${i}" aria-label="Άνοιγμα καρτέλας ${esc(p.name)}"><div class="player-number">${p.number??"—"}</div><div class="player-info"><h3>${esc(p.name)}</h3><small>${p.number?"#"+p.number:"ROSTER PLAYER"}</small></div><span class="player-card-open">ΠΡΟΦΙΛ ↗</span></button>`).join("");
roster?.addEventListener("click",e=>{const card=e.target.closest("[data-player-index]");if(card)playerProfile(data.players[Number(card.dataset.playerIndex)]);});
const stats=document.getElementById("stats-body");
if(stats){
 const search=document.getElementById("stats-search"),sort=document.getElementById("stats-sort"),summary=document.getElementById("stats-summary");
 const available=data.players.filter(p=>p.hasStats);
 const totalPts=available.reduce((s,p)=>s+(p.pts||0),0),games=Math.max(0,...available.map(p=>p.gp||0));
 summary.innerHTML=`<article><b>${data.players.length}</b><span>ΠΑΙΚΤΕΣ ΡΟΣΤΕΡ</span></article><article><b>${available.length}</b><span>ΜΕ ΣΤΑΤΙΣΤΙΚΑ</span></article><article><b>${totalPts}</b><span>ΣΥΝΟΛΙΚΟΙ ΠΟΝΤΟΙ</span></article><article><b>${games}</b><span>ΜΕΓΙΣΤΕΣ ΣΥΜΜΕΤΟΧΕΣ</span></article>`;
 function render(){const q=(search?.value||"").toLocaleLowerCase("el"),key=sort?.value||"pts";const rows=[...data.players].filter(p=>p.name.toLocaleLowerCase("el").includes(q)).sort((a,b)=>{if(!a.hasStats)return 1;if(!b.hasStats)return -1;const val=p=>key==="ppg"?(p.gp?p.pts/p.gp:0):key==="rpg"?(p.gp?p.reb/p.gp:0):key==="apg"?(p.gp?p.ast/p.gp:0):(p[key]||0);return val(b)-val(a);});stats.innerHTML=rows.map((p,i)=>p.hasStats?`<tr><td>${i+1}</td><td><button class="stats-player-open" type="button" data-player-index="${data.players.indexOf(p)}">${esc(p.name)}</button></td><td>${p.gp}</td><td>${p.min}</td><td>${p.pts}</td><td>${avg(p.pts,p.gp)}</td><td>${esc(p.ft||"—")}</td><td>${esc(p.two||"—")}</td><td>${esc(p.three||"—")}</td><td>${p.oreb??0}</td><td>${p.dreb??0}</td><td>${p.reb??0}</td><td>${avg(p.reb,p.gp)}</td><td>${p.ast??0}</td><td>${avg(p.ast,p.gp)}</td><td>${p.stl??0}</td><td>${p.blk??0}</td><td>${p.tov??0}</td><td>${p.pf??0}</td><td>${p.eff??0}</td></tr>`:`<tr class="no-stats"><td>—</td><td>${esc(p.name)}</td><td colspan="18">Δεν υπάρχουν διαθέσιμα στατιστικά</td></tr>`).join("");}
 stats.addEventListener("click",e=>{const card=e.target.closest("[data-player-index]");if(card)playerProfile(data.players[Number(card.dataset.playerIndex)]);});
 search?.addEventListener("input",render);sort?.addEventListener("change",render);render();
}
const matches=data.matches||[];
function matchOpponent(m){if(m.opponent&&String(m.opponent).trim())return String(m.opponent).trim();const title=String(m.title||"");const parts=title.split(/\s+[–—-]\s+/).map(s=>s.trim());const other=parts.find(s=>s&&!/WONDER\s*KIDS/i.test(s));return other||"Αντίπαλος μη καταχωρημένος";}
function matchResult(m,q){let wk=NaN,op=NaN;if(q.length>=10){op=Number(q[4]);wk=Number(q[9]);}else{const score=String(m.score||"").match(/(\d+)\s*[-–]\s*(\d+)/);const sides=String(m.title||"").split(/\s+[–—-]\s+/);if(score&&sides.length>=2){const wkFirst=/WONDER\s*KIDS/i.test(sides[0]);wk=Number(score[wkFirst?1:2]);op=Number(score[wkFirst?2:1]);}}if(!Number.isFinite(wk)||!Number.isFinite(op))return "";return wk>op?"WIN":wk<op?"LOSE":"DRAW";}
function matchCard(m){const opponent=matchOpponent(m);const q=Array.isArray(m.quarters)?m.quarters:[];const date=m.date||m.matchDate||m.playedAt||"—";const result=matchResult(m,q);const details=q.length>=10?`<section class="game-details"><b class="game-details-title">ΑΝΑΛΥΤΙΚΑ ΣΚΟΡ ΑΝΑ ΠΕΡΙΟΔΟ</b><div class="quarter-results"><strong>ΟΜΑΔΑ</strong><b>Π1</b><b>Π2</b><b>Π3</b><b>Π4</b><b>Σύνολο</b><strong>${esc(opponent)}</strong>${q.slice(0,5).map(v=>`<span>${esc(v)}</span>`).join("")}<strong>WONDER KIDS</strong>${q.slice(5,10).map(v=>`<span>${esc(v)}</span>`).join("")}</div>${m.mvp?`<p><b>MVP:</b> ${esc(m.mvp)} · ${esc(m.mvpStats||"")}</p>`:""}${m.keyPlayer?`<p><b>KEY PLAYER:</b> ${esc(m.keyPlayer)} · ${esc(m.keyStats||"")}</p>`:""}${m.wonderPlayer?`<p><b>WONDER KIDS:</b> ${esc(m.wonderPlayer)} · ${esc(m.wonderStats||"")}</p>`:""}</section>`:"";return `<article class="game-row"><span class="game-date">${esc(date)}</span><strong class="game-opponent">${esc(opponent)}</strong><div class="game-score-wrap"><strong class="game-score">${esc(m.score||"—")}</strong>${result?`<span class="game-result ${result.toLowerCase()}">${result}</span>`:""}</div><span class="game-category">${esc(m.competition||"")}</span><a class="game-link" href="${esc(m.url||"#")}" target="_blank" rel="noopener">ΣΤΑΤΙΣΤΙΚΑ ↗</a>${details}</article>`;}
function renderDivision(id,number){const target=document.getElementById(id);if(!target)return;const list=matches.filter(m=>String(m.competition||"").toLowerCase().includes("division "+number));const count=document.getElementById(id.replace("-matches","-count"));if(count)count.textContent=list.length+" ΑΓΩΝΕΣ";target.innerHTML=list.length?`<div class="game-table-head"><span>ΗΜΕΡΟΜΗΝΙΑ</span><span>ΑΝΑΜΕΤΡΗΣΗ</span><span>ΣΚΟΡ</span><span>ΚΑΤΗΓΟΡΙΑ</span><span></span></div>`+list.map(matchCard).join(""):`<div class="empty-state">Δεν υπάρχουν ακόμη καταχωρημένοι αγώνες στη Division ${number}.</div>`;}
renderDivision("division1-matches",1);renderDivision("division2-matches",2);

/* Homepage: live Division 1 / Division 2 preview from the same match data */
const homeD1=document.getElementById("home-d1-matches");
const homeD2=document.getElementById("home-d2-matches");
function renderHomeDivision(target,number){
 if(!target)return;
 const list=matches.filter(m=>String(m.competition||"").toLowerCase().includes("division "+number)).slice(0,3);
 target.innerHTML=list.length?list.map(m=>`<div class="home-match-row"><strong>${esc(matchOpponent(m))}</strong><b>${esc(m.score||"—")}</b><small>${esc(m.competition||"")}</small><a href="${esc(m.url||"matches.html")}" target="_blank" rel="noopener">ΣΤΑΤΙΣΤΙΚΑ</a></div>`).join(""):`<div class="home-match-empty">Δεν υπάρχουν ακόμη καταχωρημένοι αγώνες.</div>`;
}
renderHomeDivision(homeD1,1);
renderHomeDivision(homeD2,2);
const homePlayerCount=document.getElementById("home-player-count");
const homeStatPlayers=document.getElementById("home-stat-players");
const homeStatGames=document.getElementById("home-stat-games");
if(homePlayerCount)homePlayerCount.textContent=data.players.length;
if(homeStatPlayers)homeStatPlayers.textContent=data.players.length;
if(homeStatGames)homeStatGames.textContent=matches.length;
