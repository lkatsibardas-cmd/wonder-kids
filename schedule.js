(() => {
  'use strict';
  // Dates from the final Division 1 South second-round schedule.
  // ISO timestamps include the Greek UTC offset; update these if the schedule changes.
  const fixtures = [
  {
    "round": 11,
    "start": "2027-01-17T20:30+02:00",
    "venue": "ΔΑΚ Κορυδαλλού",
    "home": "Abaleiros",
    "away": "Wonder Kids"
  },
  {
    "round": 12,
    "start": "2027-01-24T22:00+02:00",
    "venue": "ΔΑΚ Κορυδαλλού",
    "home": "Wonder Kids",
    "away": "Street Fighters"
  },
  {
    "round": 13,
    "start": "2027-02-01T22:30+02:00",
    "venue": "Νέο Κλειστό Κορυδαλλού",
    "home": "Ελλάνιοι",
    "away": "Wonder Kids"
  },
  {
    "round": 14,
    "start": "2027-02-08T22:30+02:00",
    "venue": "Νέο Κλειστό Κορυδαλλού",
    "home": "Wonder Kids",
    "away": "Sapioi"
  },
  {
    "round": 15,
    "start": "2027-02-13T20:30+02:00",
    "venue": "Πλάτων Νίκαιας",
    "home": "Wonder Kids",
    "away": "Lions"
  },
  {
    "round": 16,
    "start": "2027-02-20T22:00+02:00",
    "venue": "Πλάτων Νίκαιας",
    "home": "West Ballerz",
    "away": "Wonder Kids"
  },
  {
    "round": 17,
    "start": "2027-02-27T22:00+02:00",
    "venue": "ΔΑΚ Κορυδαλλού",
    "home": "Wonder Kids",
    "away": "Beasley’s"
  },
  {
    "round": 18,
    "start": "2027-03-08T22:30+02:00",
    "venue": "Νέο Κλειστό Κορυδαλλού",
    "home": "Aegina Shakers",
    "away": "Wonder Kids"
  },
  {
    "round": 19,
    "start": "2027-03-20T19:00+02:00",
    "venue": "ΔΑΚ Κορυδαλλού",
    "home": "Wonder Kids",
    "away": "Βοτσαλάκια BC"
  },
  {
    "round": 20,
    "start": "2027-03-28T20:30+03:00",
    "venue": "ΔΑΚ Κορυδαλλού",
    "home": "Neapoli Pistols",
    "away": "Wonder Kids"
  }
];
  const games = fixtures.map(g => ({...g, timestamp: Date.parse(g.start)})).sort((a,b)=>a.timestamp-b.timestamp);
  const zone = 'Europe/Athens';
  const dateFmt = new Intl.DateTimeFormat('el-GR',{timeZone:zone,day:'2-digit',month:'2-digit',year:'numeric'});
  const weekdayFmt = new Intl.DateTimeFormat('el-GR',{timeZone:zone,weekday:'long'});
  const timeFmt = new Intl.DateTimeFormat('el-GR',{timeZone:zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const nextAt = now => games.find(g=>g.timestamp>now);
  const $ = id => document.getElementById(id);
  const el = (tag, cls, value) => {const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;};
  const label = g => weekdayFmt.format(g.timestamp)+' '+dateFmt.format(g.timestamp)+' · '+timeFmt.format(g.timestamp);
  const opponent = g => g.home==='Wonder Kids'?g.away:g.home;
  const pad = n=>String(n).padStart(2,'0');
  function countdown(ms) {
    const total=Math.max(0,Math.ceil(ms/1000));
    return [Math.floor(total/86400),Math.floor(total/3600)%24,Math.floor(total/60)%60,total%60];
  }
  let previousRound;
  function refresh() {
    const now=Date.now(),g=nextAt(now), round=g?.round??null;
    const widget=$('wk-next');
    if(widget) {
      $('wk-next-details').hidden=!g;
      $('wk-timer').hidden=!g;
      $('wk-next-empty').hidden=!!g;
      if(g) {
        if(previousRound!==round) {
          $('wk-next-round').textContent='ΕΠΟΜΕΝΟΣ ΑΓΩΝΑΣ · '+g.round+'Η ΑΓΩΝΙΣΤΙΚΗ';
          $('wk-next-opponent').textContent=opponent(g);
          $('wk-next-date').textContent=label(g);
          $('wk-next-date').dateTime=g.start;
          $('wk-next-venue').textContent=g.venue;
        }
        countdown(g.timestamp-now).forEach((value,i)=>$('wk-timer-'+i).textContent=pad(value));
      }
    }
    const list=$('wk-fixtures');
    if(list&&previousRound!==round) {
      for(const row of list.children) {
        const game=games.find(x=>x.round===Number(row.dataset.round));
        const past=game.timestamp<=now, next=round===game.round;
        row.classList.toggle('is-next',next);
        row.classList.toggle('is-past',past);
        row.querySelector('.wk-fixture-status').textContent=next?'ΕΠΟΜΕΝΟΣ ΑΓΩΝΑΣ':past?'ΠΑΡΗΛΘΕ Η ΗΜΕΡΟΜΗΝΙΑ':'';
      }
    }
    previousRound=round;
  }
  function renderSchedule(){
    const list=$('wk-fixtures');if(!list)return;
    for(const g of games){
      const row=el('article','wk-fixture');row.dataset.round=g.round;
      const date=el('div','wk-fixture-date');date.append(el('div','wk-fixture-round',g.round+'Η ΑΓΩΝΙΣΤΙΚΗ'));
      const time=el('time','',dateFmt.format(g.timestamp));time.dateTime=g.start;date.append(time,el('small','',weekdayFmt.format(g.timestamp)+' · '+timeFmt.format(g.timestamp)),el('span','wk-fixture-status'));
      const match=el('div','wk-fixture-match');
      match.append(el(g.home==='Wonder Kids'?'strong':'span','',g.home),el('b','','VS'),el(g.away==='Wonder Kids'?'strong':'span','',g.away));
      const venue=el('div','wk-fixture-venue');venue.append(el('small','','ΓΗΠΕΔΟ'),el('strong','',g.venue));
      row.append(date,match,venue);list.append(row);
    }
  }
  renderSchedule();refresh();
  if($('wk-next')||$('wk-fixtures'))setInterval(refresh,1000);
  document.addEventListener('visibilitychange',refresh);
})();
