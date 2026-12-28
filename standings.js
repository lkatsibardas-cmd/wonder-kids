const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById("year").textContent=new Date().getFullYear();
fetch("data/standings.json?v="+Date.now(),{cache:"no-store"})
.then(r=>{if(!r.ok)throw new Error("Δεν ήταν δυνατή η φόρτωση της βαθμολογίας");return r.json();})
.then(data=>{
 const rows=Array.isArray(data.rows)?data.rows:[];
 const body=document.getElementById("standings-body");
 document.getElementById("standings-updated").textContent="Τελευταία ενημέρωση: "+(data.lastUpdated?new Date(data.lastUpdated).toLocaleString("el-GR",{dateStyle:"medium",timeStyle:"short",timeZone:"Europe/Athens"}):"—");
 document.getElementById("standings-games").textContent=rows.length?Math.max(...rows.map(r=>Number(r.games)||0))+" ΑΓΩΝΕΣ":"—";
 body.innerHTML=rows.map(r=>{
  const isUs=String(r.team).toUpperCase().includes("WONDER KIDS");
  const logo=r.logo?'<img class="standing-team-logo" src="'+esc(r.logo)+'" alt="" loading="lazy">':'<span class="standing-team-monogram">'+esc(String(r.team||"?").trim().slice(0,1))+'</span>';
  return '<tr class="'+(isUs?"wonder-kids-row":"")+'"><td class="standing-position">'+esc(r.position)+'</td><td><div class="standing-team">'+logo+'<strong>'+esc(r.team)+'</strong>'+(isUs?'<span class="standing-you">OUR TEAM</span>':'')+'</div></td><td class="standing-points">'+esc(r.points)+'</td><td>'+esc(r.games)+'</td><td>'+esc(r.wins)+'</td><td>'+esc(r.losses)+'</td><td>'+esc(r.for)+'</td><td>'+esc(r.against)+'</td><td class="'+(Number(r.diff)>=0?"positive-diff":"negative-diff")+'">'+(Number(r.diff)>0?"+":"")+esc(r.diff)+'</td><td>'+esc(r.forfeits)+'</td></tr>';
 }).join("")||'<tr><td colspan="10" class="standings-loading">Δεν βρέθηκαν εγγραφές.</td></tr>';
})
.catch(err=>{document.getElementById("standings-body").innerHTML='<tr><td colspan="10" class="standings-loading">'+esc(err.message)+'</td></tr>';});
