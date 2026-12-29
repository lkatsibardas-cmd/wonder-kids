/* Supplemental match reports, shared by the Games page and latest-results widget. */
(function () {
  const matches = window.WK_DATA?.matches;
  if (!Array.isArray(matches)) return;
  const additions = [
  {
    "competition": "Division 1 · South",
    "title": "LIONS – WONDER KIDS",
    "opponent": "LIONS",
    "score": "69-55",
    "quarters": [
      15,
      26,
      13,
      15,
      69,
      11,
      10,
      23,
      11,
      55
    ],
    "url": "https://atlasbasket.gr/posts/south_d1_r5_lionsvswonderkids",
    "wonderPlayer": "Τάσος Συμπάρδης",
    "wonderStats": "13 πόντοι, 8 ριμπάουντ, 2 ασίστ, 1 κλέψιμο"
  },
  {
    "competition": "Division 1 · South",
    "title": "WONDER KIDS – WEST BALLERZ",
    "opponent": "WEST BALLERZ",
    "score": "76-72",
    "quarters": [
      16,
      20,
      22,
      14,
      72,
      23,
      18,
      15,
      20,
      76
    ],
    "url": "https://atlasbasket.gr/posts/south_d1_r6_wonderkidsvswestballerz",
    "mvp": "Κώστας Γαρδέρης",
    "mvpStats": "16 πόντοι, 5 ριμπάουντ, 7 ασίστ, 3 κλεψίματα",
    "keyPlayer": "Τάσος Συμπάρδης",
    "keyStats": "23 πόντοι, 6 ριμπάουντ, 1 ασίστ, 1 κλέψιμο"
  },
  {
    "competition": "Division 1 · South",
    "title": "BEASLEYS – WONDER KIDS",
    "opponent": "BEASLEYS",
    "score": "64-83",
    "quarters": [
      19,
      9,
      13,
      23,
      64,
      15,
      21,
      22,
      25,
      83
    ],
    "url": "https://atlasbasket.gr/posts/south_d1_r7_beasleysvswonderkids",
    "mvp": "Μιχάλης Βάσσης",
    "mvpStats": "18 πόντοι, 10 ριμπάουντ, 4 ασίστ, 2 κλεψίματα, 1 κόψιμο",
    "keyPlayer": "Κώστας Γαρδέρης",
    "keyStats": "10 πόντοι, 10 ριμπάουντ, 10 ασίστ, 1 κλέψιμο"
  },
  {
    "competition": "Division 1 · South",
    "title": "WONDER KIDS – AEGINA SHAKERS",
    "opponent": "AEGINA SHAKERS",
    "score": "79-73",
    "quarters": [
      14,
      28,
      9,
      22,
      73,
      22,
      22,
      15,
      20,
      79
    ],
    "url": "https://atlasbasket.gr/posts/div1_south_wonderkidsvsaeginashakers",
    "mvp": "Δημήτρης Χατζηαντωνιάδης",
    "mvpStats": "21 πόντοι, 9 ριμπάουντ, 1 ασίστ, 4 κλεψίματα",
    "keyPlayer": "Κώστας Γαρδέρης",
    "keyStats": "23 πόντοι, 4 ριμπάουντ, 2 ασίστ, 1 κλέψιμο"
  },
  {
    "competition": "Division 1 · South",
    "title": "VOTSALAKIA BC – WONDER KIDS",
    "opponent": "VOTSALAKIA BC",
    "score": "45-65",
    "quarters": [
      10,
      13,
      9,
      13,
      45,
      19,
      15,
      21,
      10,
      65
    ],
    "url": "https://atlasbasket.gr/posts/South_d1_r9_votsalakiabcvswonderkids",
    "mvp": "Κώστας Γαρδέρης",
    "mvpStats": "16 πόντοι, 8 ριμπάουντ, 9 ασίστ, 3 κλεψίματα, 1 κόψιμο",
    "keyPlayer": "Δημήτρης Χατζηαντωνιάδης",
    "keyStats": "17 πόντοι, 12 ριμπάουντ, 1 κλέψιμο, 1 κόψιμο"
  }
];
  const awards = {
  "https://atlasbasket.gr/posts/south_d1_r1_wonderkidsvsabaleiros": {
    "mvp": "Κώστας Τσέλιος",
    "mvpStats": "13 πόντοι, 10 ριμπάουντ, 1 κλέψιμο, 3 κοψίματα",
    "keyPlayer": "Δημήτρης Χατζηαντωνιάδης",
    "keyStats": "15 πόντοι, 13 ριμπάουντ"
  },
  "https://atlasbasket.gr/posts/south_d1_r4_sapioivswonderkids": {
    "mvp": "Τάσος Συμπάρδης",
    "mvpStats": "28 πόντοι, 9 ριμπάουντ, 3 ασίστ, 3 κλεψίματα",
    "keyPlayer": "Κώστας Γαρδέρης",
    "keyStats": "6 πόντοι, 5 ριμπάουντ, 11 ασίστ, 5 κλεψίματα"
  }
};
  for (const match of matches) {
    const award = awards[String(match.url || '').toLowerCase()];
    if (award && Array.isArray(match.quarters) && Number(match.quarters[9]) > Number(match.quarters[4])) {
      Object.assign(match, award);
    }
  }
  const known = new Set(matches.map(m => String(m.url || '').toLowerCase()));
  for (const match of additions) {
    const source = match.url.toLowerCase();
    if (!known.has(source)) { matches.push(match); known.add(source); }
  }
})();

/* Current season reports, most recent first (postponed round 7 played at the end). */
window.WK_CURRENT_MATCH_URLS = [
  "https://atlasbasket.gr/posts/south_d1_r7_beasleysvswonderkids",
  "https://atlasbasket.gr/posts/South_d1_r9_votsalakiabcvswonderkids",
  "https://atlasbasket.gr/posts/div1_south_wonderkidsvsaeginashakers",
  "https://atlasbasket.gr/posts/south_d1_r6_wonderkidsvswestballerz",
  "https://atlasbasket.gr/posts/south_d1_r5_lionsvswonderkids",
  "https://atlasbasket.gr/posts/south_d1_r4_sapioivswonderkids",
  "https://atlasbasket.gr/posts/south_d1_r3_wonderkidsvsellanioi",
  "https://atlasbasket.gr/posts/south_d1_r2_streetfightersvswonderkids",
  "https://atlasbasket.gr/posts/south_d1_r1_wonderkidsvsabaleiros"
];
