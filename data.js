/* =========================================================================
   DATEN FÜR DAS KAMPAGNEN-QUIZ
   Hier kannst du Kampagnen, Fragen und Themen bearbeiten.
   -------------------------------------------------------------------------
   Achsen (ax) – Werte von 1 bis 3:
     fr = Freiheit      (1 = roter Faden/linear, 2 = Story mit Freiheiten, 3 = Sandbox)
     co = Kampf         (1 = wenig, 3 = viel)
     so = Rollenspiel   (1 = wenig, 3 = viel)
     ex = Erkundung     (1 = wenig, 3 = viel)
     da = Düsternis     (1 = locker/hell, 3 = grimmig)
     le = Tödlichkeit   (1 = verzeihend, 3 = hart)
     ma = Magie-Niveau  (1 = Low Fantasy, 3 = High Fantasy)
     ln = Länge         (1 = kurz, 3 = lang)
   Tags (t) – Gewicht 1 bis 3, wie stark ein Thema vorkommt.
   fit – passt die Kampagne zu Charakteren auf Stufe 5–6?
     2 = direkt, 1 = mit Anpassung, 0 = eigentlich ab Stufe 1
   flex: true – Konzept, in das der SL beliebige Wunschthemen einbauen kann.
   ========================================================================= */

const TAG_LABELS = {
  epic: 'Große zusammenhängende Story',
  episodic: 'Einzelne Abenteuer',
  homebase: 'Fester Heimatort',
  homebrew: 'Vom SL selbst gebaut',
  published: 'Fertiges Kampagnenbuch',
  backstory: 'Charaktergeschichten im Fokus',
  humor: 'Humor',
  horror: 'Horror',
  mystery: 'Detektiv & Rätsel',
  city: 'Stadtabenteuer',
  travel: 'Reisen',
  survival: 'Survival',
  dungeon: 'Dungeons',
  undead: 'Untote',
  vampire: 'Vampire',
  lycan: 'Werwölfe & Gestaltwandler',
  fiends: 'Dämonen & Teufel',
  dragons: 'Drachen',
  giants: 'Riesen',
  fey: 'Feen & Feywild',
  nautical: 'Seefahrt & Piraten',
  underdark: 'Unterreich',
  intrigue: 'Politik & Intrige',
  war: 'Krieg & Schlachten',
  heist: 'Heists & Einbrüche',
  planar: 'Andere Ebenen & Weltraum',
  kingdom: 'Basis- & Reichsaufbau',
  jungle: 'Dschungel & Exotik',
  cold: 'Eis & Schnee',
  cult: 'Kulte',
  cosmic: 'Wahnsinn & kosmischer Horror',
  myth: 'Mythen & Götter'
};

const THEMES = [
  ['horror', '👻'], ['mystery', '🔍'], ['city', '🏘️'], ['travel', '🧭'],
  ['survival', '🔥'], ['dungeon', '🗝️'], ['undead', '💀'], ['vampire', '🧛'],
  ['lycan', '🐺'], ['fiends', '😈'], ['dragons', '🐉'], ['giants', '🗿'],
  ['fey', '🧚'], ['nautical', '⚓'], ['underdark', '🍄'], ['intrigue', '🎭'],
  ['war', '⚔️'], ['heist', '💰'], ['planar', '🌌'], ['kingdom', '🏰'],
  ['jungle', '🌴'], ['cold', '❄️'], ['cult', '🕯️'], ['cosmic', '🐙'], ['myth', '⚡']
];

/* Fragen: s = sachlich, r = rollenspielerisch. Beide Varianten haben
   dieselbe Anzahl Antworten, die Wirkung (fx) ist identisch. */
const QUESTIONS = [
  {
    id: 'chars', icon: '🛡️',
    s: { q: 'Wir wollen mit unseren aktuellen Charakteren (Stufe 5–6) weiterspielen. Wie wichtig ist dir das?',
      a: ['Sehr wichtig – ich will meinen Charakter behalten.',
          'Gern, aber für eine richtig gute Kampagne würde ich auch neu anfangen.',
          'Ist mir egal, ich würde auch neu würfeln.'] },
    r: { q: 'Ein Barde will eure bisherigen Heldentaten in ein Lied fassen. Wie soll die letzte Strophe enden?',
      a: ['„…und ihre Reise hatte gerade erst begonnen!“',
          '„…und vielleicht kehren sie eines Tages zurück.“',
          '„…und neue Helden traten an ihre Stelle.“'] },
    fx: [{ levelW: 2 }, { levelW: 1 }, { levelW: 0 }]
  },
  {
    id: 'structure', icon: '🗺️',
    s: { q: 'Wie soll die Kampagne aufgebaut sein?',
      a: ['Eine große Geschichte mit klarem roten Faden',
          'Eine große Geschichte, aber mit Freiheit für Abstecher',
          'Offene Welt – wir entscheiden selbst, wohin es geht',
          'Einzelne, abgeschlossene Abenteuer von einer festen Basis aus'] },
    r: { q: 'Ihr steht an einer Wegkreuzung. Was ist dein erster Gedanke?',
      a: ['Dem Weg folgen, den uns die weise Mentorin gezeigt hat. Das Böse wartet nicht!',
          'Hauptweg – aber das verfallene Kloster da links schauen wir uns kurz an.',
          'Querfeldein! Da hinten steigt Rauch auf, und auf keiner Karte ist etwas eingezeichnet.',
          'Zurück zur Taverne. Am Anschlagbrett hängen neue Aufträge.'] },
    fx: [
      { ax: { fr: 1 }, t: { epic: 2, episodic: -1 } },
      { ax: { fr: 2 }, t: { epic: 2 } },
      { ax: { fr: 3 }, t: { epic: -0.5 } },
      { t: { episodic: 3, homebase: 1.5, epic: -1 } }
    ]
  },
  {
    id: 'lost', icon: '🧩',
    s: { q: 'Was soll passieren, wenn die Gruppe nicht weiß, was als Nächstes zu tun ist?',
      a: ['Sollte möglichst nicht vorkommen – die Handlung soll uns klar führen.',
          'Ein kleiner Hinweis vom SL, und weiter geht’s.',
          'Perfekt! Dann schmieden wir eigene Pläne.'] },
    r: { q: 'Die Spur des Schurken verliert sich im Regen. Was tust du?',
      a: ['Abwarten – irgendein NPC wird schon wissen, wo’s langgeht.',
          'Spuren lesen, Leute befragen – irgendwo gibt’s einen Hinweis.',
          'Egal, wir haben eh eigene Pläne. Hat jemand Lust, eine Burg zu kaufen?'] },
    fx: [{ ax: { fr: 1 } }, { ax: { fr: 2 } }, { ax: { fr: 3 }, t: { homebrew: 0.5 } }]
  },
  {
    id: 'combat', icon: '⚔️',
    s: { q: 'Wie viel Kampf darf es sein?',
      a: ['Wenig – Kämpfe gern, wenn sie wirklich Sinn ergeben',
          'Ausgewogen',
          'Viel! Taktische Kämpfe sind das Beste'] },
    r: { q: 'Eine Horde Goblins versperrt die Brücke. Du …',
      a: ['… verhandelst. Vielleicht wissen die ja etwas Interessantes.',
          '… ziehst die Waffe, aber erst, wenn Reden nicht klappt.',
          '… bist schon mitten im Getümmel, bevor jemand „Initiative“ sagen kann.'] },
    fx: [{ ax: { co: 1 } }, { ax: { co: 2 } }, { ax: { co: 3 } }]
  },
  {
    id: 'social', icon: '🎭',
    s: { q: 'Wie wichtig sind dir Gespräche mit NPCs, Verhandlungen und Charakterspiel?',
      a: ['Nicht so wichtig', 'Gehört dazu', 'Das ist das Herzstück des Spiels'] },
    r: { q: 'Ihr betretet eine Taverne voller zwielichtiger Gestalten. Was machst du?',
      a: ['Ecktisch, Bier, warten, bis die anderen fertig geredet haben.',
          'Den Wirt nach Gerüchten fragen.',
          'Mit jedem am Tisch Freundschaft schließen und mindestens eine Wette eingehen.'] },
    fx: [{ ax: { so: 1 } }, { ax: { so: 2 } }, { ax: { so: 3 } }]
  },
  {
    id: 'explore', icon: '🧭',
    s: { q: 'Wie gern erkundest du – Landkarten, Reisen, versteckte Orte?',
      a: ['Reisen dürfen gern abgekürzt werden', 'Ab und zu schön', 'Ich will jede Ecke der Karte sehen'] },
    r: { q: 'Ihr findet eine alte Karte mit einem verblassten X. Du sagst …',
      a: ['„Ist das weit? Kann man da hinteleportieren?“',
          '„Klingt interessant, wenn es auf dem Weg liegt.“',
          '„Packt eure Sachen. Wir gehen JETZT.“'] },
    fx: [{ ax: { ex: 1 } }, { ax: { ex: 2 } }, { ax: { ex: 3 } }]
  },
  {
    id: 'mystery', icon: '🔍',
    s: { q: 'Wie stehst du zu Rätseln, Ermittlungen und Hinweise-Kombinieren?',
      a: ['Bitte nicht zu viel davon', 'Gern ab und zu', 'Ja! Ich will Fälle lösen'] },
    r: { q: 'Im Herrenhaus liegt eine Leiche. Der Butler wirkt nervös. Du …',
      a: ['… verdächtigst sofort den Butler und hoffst, dass es damit erledigt ist.',
          '… schaust dich ein bisschen um. Vielleicht liegt ja ein Hinweis herum.',
          '… zündest deine Pfeife an und befragst jeden einzeln. Niemand verlässt den Raum!'] },
    fx: [{ t: { mystery: -1.5 } }, { t: { mystery: 0.5 } }, { t: { mystery: 2 } }]
  },
  {
    id: 'tone', icon: '🌗',
    s: { q: 'Welche Stimmung wünschst du dir?',
      a: ['Locker und lustig', 'Abenteuerlich, mit ernsten Momenten', 'Düster und grimmig'] },
    r: { q: 'Euer Lagerfeuer knistert. Welche Geschichte wird erzählt?',
      a: ['Wie der Zwerg mal kopfüber in ein Fass Honigmet gefallen ist.',
          'Eine Heldensage von alten Königen und verlorenen Schwertern.',
          'Von dem Dorf, aus dem nachts nie jemand zurückkam …'] },
    fx: [{ ax: { da: 1 }, t: { humor: 2 } }, { ax: { da: 2 } }, { ax: { da: 3 }, t: { humor: -1 } }]
  },
  {
    id: 'lethal', icon: '☠️',
    s: { q: 'Wie gefährlich darf es werden?',
      a: ['Charaktertod nur, wenn es dramatisch passt',
          'Echte Gefahr, aber fair',
          'Hart und tödlich – Fehler haben Konsequenzen'] },
    r: { q: 'Vor euch liegt ein Gang voller verdächtiger Bodenplatten. Wie fühlst du dich?',
      a: ['Der SL wird uns schon nicht gleich umbringen … oder?',
          'Vorsichtig. Stange raus, Platten abklopfen.',
          'Gut so. Wenn ich sterbe, dann wenigstens verdient.'] },
    fx: [{ ax: { le: 1 } }, { ax: { le: 2 } }, { ax: { le: 3 } }]
  },
  {
    id: 'magic', icon: '✨',
    s: { q: 'Wie viel Magie und Fantastik soll es geben?',
      a: ['Bodenständig: Magie ist selten und unheimlich (Low Fantasy)',
          'Klassisch: Zauberer, Drachen, magische Gegenstände',
          'Volles Programm: Ebenenreisen, fliegende Schiffe, Götter (High Fantasy)'] },
    r: { q: 'Eine Fremde bietet dir einen magischen Gegenstand an. Welchen nimmst du?',
      a: ['Ein gutes, scharfes Schwert. Magie ist mir nicht geheuer.',
          'Einen Ring mit einem nützlichen Zauber – praktisch, nicht zu verrückt.',
          'Ein Segelschiff, das zwischen den Sternen fliegt.'] },
    fx: [{ ax: { ma: 1 } }, { ax: { ma: 2 } }, { ax: { ma: 3 } }]
  },
  {
    id: 'length', icon: '⏳',
    s: { q: 'Wie lang soll die Kampagne werden?',
      a: ['Eher kurz – etwa 10 bis 20 Sessions, dann sehen wir weiter',
          'Mittel – etwa 20 bis 40 Sessions',
          'Lang – 40 Sessions und mehr, gern bis in hohe Stufen'] },
    r: { q: 'Wann soll das Lied des Barden über euch enden?',
      a: ['Nach einem knackigen Kapitel – und dann ab ins nächste Abenteuer.',
          'Wenn die große Bedrohung besiegt ist.',
          'Wenn wir Legenden sind und Königinnen und Könige vor uns knien.'] },
    fx: [{ ax: { ln: 1 } }, { ax: { ln: 2 } }, { ax: { ln: 3 } }]
  },
  {
    id: 'home', icon: '🏰',
    s: { q: 'Wie wichtig ist dir ein fester Ort – eine Heimatstadt, eine Burg, ein Schiff?',
      a: ['Nicht nötig, wir sind auf Reisen', 'Schön, aber kein Muss', 'Sehr! Ich will etwas aufbauen'] },
    r: { q: 'Ihr habt 1000 Goldstücke gefunden. Was machst du damit?',
      a: ['Neue Ausrüstung und weiter!',
          'Ein bisschen sparen, ein bisschen feiern.',
          'Wir kaufen die Taverne. Und dann renovieren wir sie. Und dann …'] },
    fx: [{ t: { homebase: -1, travel: 1 } }, {}, { t: { homebase: 2, kingdom: 1.5 } }]
  },
  {
    id: 'backstory', icon: '📖',
    s: { q: 'Sollen eure Charaktergeschichten eine große Rolle spielen?',
      a: ['Nicht nötig, die Kampagne darf ihre eigene Geschichte erzählen',
          'Ab und zu wäre schön',
          'Ja – die Welt soll sich um unsere Figuren drehen'] },
    r: { q: 'Eine verhüllte Gestalt flüstert: „Ich kenne deine Vergangenheit.“ Du …',
      a: ['… zuckst mit den Schultern. Vergangen ist vergangen.',
          '… wirst neugierig. Was weiß sie?',
          '… packst sie am Kragen. ENDLICH passiert was mit meiner Backstory!'] },
    fx: [{ t: { backstory: -1, published: 0.5 } }, { t: { backstory: 0.5 } }, { t: { backstory: 2, homebrew: 1 } }]
  },
  {
    id: 'source', icon: '📚',
    s: { q: 'Fertige Kampagne aus einem Buch oder vom SL selbst gebaut (z. B. mit KI-Unterstützung)?',
      a: ['Fertiges Buch – durchdacht und erprobt', 'Ist mir egal', 'Selbst gebaut – maßgeschneidert für uns'] },
    r: { q: 'Der SL kommt mit einem riesigen Stapel Notizen an. Was erhoffst du dir?',
      a: ['Dass es ein offizielles Abenteuerbuch ist – da ist alles durchdacht.',
          'Hauptsache, es macht Spaß.',
          'Dass alles selbst ausgedacht ist – nur für uns!'] },
    fx: [{ t: { published: 2, homebrew: -2 } }, {}, { t: { homebrew: 2, published: -1 } }]
  }
];

const THEME_INTRO = {
  s: { q: 'Welche Themen magst du – und welche lieber nicht?',
       hint: 'Markiere nur, was dir wichtig ist. Alles andere bleibt neutral.' },
  r: { q: 'Die Wahrsagerin legt ihre Karten. Bei welchen Zeichen schlägt dein Herz höher – und bei welchen willst du lieber weglaufen?',
       hint: 'Markiere nur, was dir wichtig ist. Alles andere bleibt neutral.' }
};

const CAMPAIGNS = [
  /* ---------------- Offizielle Kampagnen ---------------- */
  { id: 'cos', name: 'Curse of Strahd', kind: 'Offiziell', levels: 'Stufe 1–10', fit: 1,
    levelNote: 'Startet eigentlich auf Stufe 1–3. Mit Stufe 5–6 kommt ihr gut rein, der SL muss die Begegnungen aber anziehen.',
    desc: 'Gothic Horror im nebelverhangenen Barovia: Ein Vampirfürst hält das Land gefangen. Halboffen, düster und voller unvergesslicher NPCs.',
    ax: { fr: 2, co: 2, so: 3, ex: 2, da: 3, le: 3, ma: 2, ln: 2 },
    t: { horror: 3, vampire: 3, undead: 3, lycan: 2, mystery: 1, epic: 2, published: 3, fey: 1, cult: 1 } },

  { id: 'skt', name: 'Storm King’s Thunder', kind: 'Offiziell', levels: 'Stufe 1–11', fit: 2,
    levelNote: 'Kapitel 2 ist für Stufe 5 gebaut – ihr könnt mit euren Charakteren direkt dort einsteigen.',
    desc: 'Die Ordnung der Riesen ist zerbrochen und sie verwüsten die Schwertküste. Riesige offene Welt mit viel Reisen und einem großen Finale.',
    ax: { fr: 3, co: 2, so: 2, ex: 3, da: 2, le: 2, ma: 2, ln: 3 },
    t: { giants: 3, travel: 3, epic: 2, dragons: 1, cold: 1, intrigue: 1, published: 3 } },

  { id: 'pota', name: 'Princes of the Apocalypse', kind: 'Offiziell', levels: 'Stufe 1–15', fit: 1,
    levelNote: 'Die Haupthandlung beginnt etwa auf Stufe 3. Mit Stufe 5–6 überspringt ihr die ersten Kultstätten.',
    desc: 'Vier Elementarkulte bedrohen das Dessarintal. Ihr erkundet frei, räuchert Verstecke aus und steigt in tiefe Tempel hinab.',
    ax: { fr: 3, co: 3, so: 1, ex: 2, da: 2, le: 2, ma: 2, ln: 3 },
    t: { cult: 3, dungeon: 3, travel: 1, homebase: 1, epic: 1, published: 3 } },

  { id: 'oota', name: 'Out of the Abyss', kind: 'Offiziell', levels: 'Stufe 1–15', fit: 1,
    levelNote: 'Beginnt mit der Gruppe als Gefangene auf Stufe 1. Ein späterer Einstieg ist möglich, braucht aber Anpassungen.',
    desc: 'Flucht durchs Unterreich, verfolgt von Drow, während Dämonenfürsten die Tiefe in den Wahnsinn treiben. Survival pur.',
    ax: { fr: 2, co: 2, so: 2, ex: 3, da: 3, le: 3, ma: 2, ln: 3 },
    t: { underdark: 3, survival: 3, fiends: 3, cosmic: 2, travel: 3, epic: 2, published: 3 } },

  { id: 'toa', name: 'Tomb of Annihilation', kind: 'Offiziell', levels: 'Stufe 1–11', fit: 1,
    levelNote: 'Startet auf Stufe 1, aber der Dschungel ist frei erkundbar. Mit Stufe 5–6 wird die Anfangsphase einfacher, das Grab bleibt tödlich.',
    desc: 'Ein Todesfluch lastet auf der Welt. Ihr erkundet den Dschungel von Chult und betretet eines der tödlichsten Grabmale überhaupt.',
    ax: { fr: 3, co: 3, so: 1, ex: 3, da: 2, le: 3, ma: 2, ln: 2 },
    t: { jungle: 3, dungeon: 3, undead: 3, survival: 2, travel: 2, mystery: 1, published: 3 } },

  { id: 'rotf', name: 'Icewind Dale: Rime of the Frostmaiden', kind: 'Offiziell', levels: 'Stufe 1–12', fit: 1,
    levelNote: 'Kapitel 1 ist für Stufe 1–3. Die späteren Aufträge in den Zehn Städten und die Folgekapitel funktionieren auch ab Stufe 5.',
    desc: 'Ewiger Winter im Eiswindtal. Kleine, verzweifelte Städte, Survival und Horror – bis hin zu einer uralten Stadt unter dem Eis.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 3, le: 3, ma: 2, ln: 3 },
    t: { cold: 3, survival: 3, horror: 2, cosmic: 2, mystery: 2, cult: 2, travel: 1, dragons: 1, homebase: 1, published: 3 } },

  { id: 'bgdia', name: 'Baldur’s Gate: Descent into Avernus', kind: 'Offiziell', levels: 'Stufe 1–13', fit: 1,
    levelNote: 'Kapitel 1 in Baldur’s Gate ist Stufe 1–5. Mit euren Charakteren steigt ihr direkt in Elturel (Kapitel 2) ein.',
    desc: 'Eine ganze Stadt wurde in die Hölle gezogen. Ihr folgt ihr nach Avernus – mit Höllenmaschinen, Teufelspakten und Wüstenrennen.',
    ax: { fr: 2, co: 3, so: 2, ex: 2, da: 3, le: 2, ma: 3, ln: 3 },
    t: { fiends: 3, planar: 3, epic: 3, war: 2, cult: 2, city: 1, humor: 1, published: 3 } },

  { id: 'dotmm', name: 'Waterdeep: Dungeon of the Mad Mage', kind: 'Offiziell', levels: 'Stufe 5–20', fit: 2,
    levelNote: 'Gebaut ab Stufe 5 – passt genau.',
    desc: 'Der legendäre Megadungeon Undermountain: 23 Ebenen voller Fallen, Monster und Launen eines wahnsinnigen Magiers.',
    ax: { fr: 2, co: 3, so: 1, ex: 2, da: 2, le: 3, ma: 3, ln: 3 },
    t: { dungeon: 3, underdark: 2, humor: 2, mystery: 1, homebase: 1, episodic: 1, published: 3 } },

  { id: 'wbtw', name: 'The Wild Beyond the Witchlight', kind: 'Offiziell', levels: 'Stufe 1–8', fit: 0,
    levelNote: 'Startet auf Stufe 1 und endet auf 8 – für eure Charaktere eigentlich zu niedrig.',
    desc: 'Ein magischer Jahrmarkt führt ins Feywild. Verspielt, märchenhaft – und fast jeder Konflikt lässt sich auch ohne Kampf lösen.',
    ax: { fr: 2, co: 1, so: 3, ex: 2, da: 1, le: 1, ma: 3, ln: 1 },
    t: { fey: 3, humor: 3, mystery: 1, epic: 2, published: 3 } },

  { id: 'cotn', name: 'Call of the Netherdeep', kind: 'Offiziell', levels: 'Stufe 3–12', fit: 1,
    levelNote: 'Startet auf Stufe 3. Mit Stufe 5–6 müsste der SL die ersten Kapitel straffen.',
    desc: 'In der Welt von Critical Role (Exandria): Ein Wettlauf gegen eine Rivalengruppe, alte Ruinen und eine Tiefe voller Verzweiflung.',
    ax: { fr: 1, co: 2, so: 3, ex: 2, da: 2, le: 2, ma: 2, ln: 2 },
    t: { epic: 3, travel: 2, dungeon: 2, myth: 2, underdark: 1, nautical: 1, cosmic: 1, published: 3 } },

  { id: 'lox', name: 'Spelljammer: Light of Xaryxis', kind: 'Offiziell', levels: 'Stufe 5–8', fit: 2,
    levelNote: 'Gebaut für Stufe 5 – passt perfekt, ist aber eher kurz (bis Stufe 8).',
    desc: 'Fantasy im Weltraum: Mit einem fliegenden Schiff jagt ihr einer Elfenarmee hinterher, die die Sonne eurer Welt stehlen will.',
    ax: { fr: 1, co: 2, so: 2, ex: 2, da: 1, le: 2, ma: 3, ln: 1 },
    t: { planar: 3, war: 2, humor: 2, epic: 2, nautical: 1, published: 3 } },

  { id: 'sotdq', name: 'Dragonlance: Shadow of the Dragon Queen', kind: 'Offiziell', levels: 'Stufe 1–11', fit: 0,
    levelNote: 'Startet auf Stufe 1 und ist eng mit dem Einstieg verwoben.',
    desc: 'Krieg auf Krynn: Drachenarmeen marschieren, und eure Gruppe steht mitten in den Schlachten. Episch und linear.',
    ax: { fr: 1, co: 3, so: 2, ex: 1, da: 2, le: 2, ma: 2, ln: 2 },
    t: { war: 3, dragons: 3, epic: 3, undead: 1, published: 3 } },

  { id: 'pab', name: 'Phandelver and Below: The Shattered Obelisk', kind: 'Offiziell', levels: 'Stufe 1–12', fit: 1,
    levelNote: 'Der erste Teil rund um Phandalin ist für niedrige Stufen. Den kann der SL raffen und mit euren Charakteren in die späteren Kapitel springen.',
    desc: 'Ein uralter Obelisk erwacht und Gedankenschinder-Magie verbreitet sich. Beginnt klassisch und wird zu kosmischem Horror.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 2, le: 2, ma: 2, ln: 2 },
    t: { cosmic: 3, horror: 2, underdark: 2, dungeon: 2, cult: 2, epic: 3, dragons: 1, published: 3 } },

  { id: 'tyranny', name: 'Tyranny of Dragons (Hoard of the Dragon Queen + Rise of Tiamat)', kind: 'Offiziell', levels: 'Stufe 1–15', fit: 1,
    levelNote: 'Startet auf Stufe 1. Ab dem Mittelteil von Hoard of the Dragon Queen seid ihr etwa auf Stufe 5.',
    desc: 'Der Drachenkult will Tiamat befreien. Eine klassische Jagd quer übers Land bis zum großen Kampf gegen eine Göttin.',
    ax: { fr: 1, co: 3, so: 2, ex: 2, da: 2, le: 2, ma: 2, ln: 3 },
    t: { dragons: 3, cult: 3, epic: 3, travel: 2, war: 1, published: 3 } },

  { id: 'planescape', name: 'Planescape: Turn of Fortune’s Wheel', kind: 'Offiziell', levels: 'Stufe 1–17', fit: 0,
    levelNote: 'Startet auf Stufe 1 (die Figuren verlieren dort sogar ihr Gedächtnis). Mit euren Charakteren nur mit Umbau.',
    desc: 'Reise durch die Ebenen bis in die Stadt der Türen, Sigil. Philosophisch, schräg und voller Fraktionen.',
    ax: { fr: 2, co: 2, so: 3, ex: 2, da: 2, le: 2, ma: 3, ln: 3 },
    t: { planar: 3, epic: 3, city: 2, intrigue: 2, fiends: 2, mystery: 1, cosmic: 1, myth: 1, published: 3 } },

  { id: 'wdh', name: 'Waterdeep: Dragon Heist', kind: 'Offiziell', levels: 'Stufe 1–5', fit: 0,
    levelNote: 'Endet auf Stufe 5 – für eure Charaktere eigentlich zu niedrig.',
    desc: 'Schatzsuche und Intrigen in der Großstadt Waterdeep, inklusive eigener Taverne. Viel Stadt, viel Rollenspiel, wenig Dungeon.',
    ax: { fr: 2, co: 1, so: 3, ex: 1, da: 1, le: 1, ma: 2, ln: 1 },
    t: { city: 3, intrigue: 3, mystery: 2, heist: 2, homebase: 2, humor: 1, dragons: 1, published: 3 } },

  /* ---------------- Anthologien ---------------- */
  { id: 'gos', name: 'Ghosts of Saltmarsh', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–12', fit: 2,
    levelNote: 'Einzelne Abenteuer verschiedener Stufen. Ihr steigt einfach bei den Abenteuern für Stufe 5+ ein.',
    desc: 'Seefahrer-Abenteuer rund um das Fischerstädtchen Saltmarsh: Schmuggler, Geisterschiffe, Fischmenschen und Seeschlachten.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 2, le: 2, ma: 1, ln: 2 },
    t: { nautical: 3, episodic: 3, homebase: 3, mystery: 1, horror: 1, cult: 1, intrigue: 1, published: 3 } },

  { id: 'kftgv', name: 'Keys from the Golden Vault', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–11', fit: 2,
    levelNote: 'Heists von Stufe 1 bis 11 – ihr spielt einfach die passenden.',
    desc: 'Eine geheime Organisation schickt euch auf Einbrüche: planen, ausspähen, zuschlagen. Ocean’s Eleven mit Magie.',
    ax: { fr: 1, co: 1, so: 2, ex: 1, da: 1, le: 1, ma: 2, ln: 1 },
    t: { heist: 3, episodic: 3, mystery: 2, city: 2, intrigue: 1, homebase: 1, humor: 1, published: 3 } },

  { id: 'cm', name: 'Candlekeep Mysteries', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–16', fit: 2,
    levelNote: 'Anthologie – es gibt Abenteuer für jede Stufe, auch für 5–6.',
    desc: 'Jedes Buch in der großen Bibliothek Candlekeep birgt ein Abenteuer. Viele kleine Rätsel- und Krimifälle.',
    ax: { fr: 1, co: 2, so: 2, ex: 2, da: 2, le: 2, ma: 2, ln: 2 },
    t: { mystery: 3, episodic: 3, homebase: 2, horror: 1, dungeon: 1, city: 1, published: 3 } },

  { id: 'jtrc', name: 'Journeys through the Radiant Citadel', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–14', fit: 2,
    levelNote: 'Anthologie – es gibt Abenteuer für jede Stufe, auch für 5–6.',
    desc: 'Von einer leuchtenden Zitadelle im Äther reist ihr in Welten, die von verschiedenen Kulturen und Mythen inspiriert sind.',
    ax: { fr: 1, co: 2, so: 3, ex: 2, da: 2, le: 2, ma: 2, ln: 2 },
    t: { episodic: 3, homebase: 2, myth: 2, travel: 1, planar: 1, mystery: 1, published: 3 } },

  { id: 'tftyp', name: 'Tales from the Yawning Portal', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–15', fit: 2,
    levelNote: 'Klassische Dungeons für verschiedene Stufen – ab „The Hidden Shrine of Tamoachan“ (Stufe 5) passend.',
    desc: 'Die berühmtesten Dungeons aus 40 Jahren D&D, neu für 5e. Kriechen, Fallen, Schätze – Old School.',
    ax: { fr: 1, co: 3, so: 1, ex: 2, da: 2, le: 3, ma: 2, ln: 2 },
    t: { dungeon: 3, episodic: 3, homebase: 1, giants: 1, undead: 1, published: 3 } },

  { id: 'qftis', name: 'Quests from the Infinite Staircase', kind: 'Offiziell · Anthologie', levels: 'Stufe 1–13', fit: 2,
    levelNote: 'Anthologie mit Abenteuern für viele Stufen.',
    desc: 'Eine unendliche Treppe führt zu Türen in verschiedene Welten. Abwechslungsreiche, abgeschlossene Abenteuer.',
    ax: { fr: 1, co: 2, so: 2, ex: 2, da: 1, le: 2, ma: 3, ln: 2 },
    t: { episodic: 3, planar: 2, myth: 1, humor: 1, published: 3 } },

  /* ---------------- Drittanbieter ---------------- */
  { id: 'kingmaker', name: 'Kingmaker (5e-Edition)', kind: 'Drittanbieter', levels: 'Stufe 1+', fit: 1,
    levelNote: 'Startet auf Stufe 1, aber dank Sandbox-Aufbau kann der SL euch gut später einsteigen lassen.',
    desc: 'Der Pathfinder-Klassiker als 5e-Version: Erforscht die wilden Lande, gründet ein eigenes Königreich und regiert es.',
    ax: { fr: 3, co: 2, so: 2, ex: 3, da: 2, le: 2, ma: 2, ln: 3 },
    t: { kingdom: 3, homebase: 3, travel: 2, fey: 2, intrigue: 2, epic: 2, published: 3 } },

  { id: 'av', name: 'Abomination Vaults (5e-Edition)', kind: 'Drittanbieter', levels: 'Stufe 1–10', fit: 0,
    levelNote: 'Startet auf Stufe 1.',
    desc: 'Ein gruseliger Megadungeon unter einem verfluchten Leuchtturm, mit einem kleinen Dorf als Basis.',
    ax: { fr: 2, co: 3, so: 1, ex: 2, da: 3, le: 3, ma: 2, ln: 2 },
    t: { dungeon: 3, horror: 2, undead: 2, homebase: 2, mystery: 1, published: 3 } },

  { id: 'odyssey', name: 'Odyssey of the Dragonlords', kind: 'Drittanbieter', levels: 'Stufe 1–20', fit: 0,
    levelNote: 'Startet auf Stufe 1. Das Setting eignet sich aber auch für eigene Abenteuer.',
    desc: 'Griechische Mythologie trifft Drachen: Titanen, Götter, Heldensagen und Seefahrt in der Welt Thylea.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 2, le: 2, ma: 2, ln: 3 },
    t: { myth: 3, epic: 3, dragons: 2, nautical: 2, travel: 2, published: 3 } },

  { id: 'ptolus', name: 'Ptolus: Monte Cook’s City by the Spire', kind: 'Drittanbieter', levels: 'flexibel', fit: 1,
    levelNote: 'Riesiges Stadtsetting mit Abenteuern für viele Stufen. Einstieg auf 5–6 möglich, braucht aber Arbeit vom SL.',
    desc: 'Eine einzige riesige Stadt mit Fraktionen, Verschwörungen und Dungeons darunter. Ihr könnt jahrelang dort spielen.',
    ax: { fr: 3, co: 2, so: 3, ex: 2, da: 2, le: 2, ma: 2, ln: 3 },
    t: { city: 3, intrigue: 3, homebase: 3, dungeon: 2, mystery: 2, cult: 2, published: 2, homebrew: 1 } },

  { id: 'grimhollow', name: 'Dark Fantasy in Grim Hollow', kind: 'Drittanbieter-Setting', levels: 'flexibel', fit: 2,
    levelNote: 'Ein Setting, keine feste Kampagne – der Einstieg auf jeder Stufe ist möglich.',
    desc: 'Eine sterbende Welt nach dem Krieg der Götter: Seuchen, Monster, Verderbnis. Der SL baut Abenteuer im Setting selbst.',
    ax: { fr: 3, co: 2, so: 2, ex: 2, da: 3, le: 3, ma: 1, ln: 3 },
    t: { horror: 2, survival: 2, undead: 2, fiends: 2, lycan: 1, vampire: 1, war: 1, homebrew: 2, published: 1 } },

  /* ---------------- Konzepte (vom SL gebaut) ---------------- */
  { id: 'sandbox', name: 'Offene Sandbox (vom SL gebaut)', kind: 'Konzept', levels: 'jede Stufe', fit: 2, flex: true,
    levelNote: '',
    desc: 'Eine offene Welt, in der ihr die Ziele setzt. Der SL baut die Region und reagiert auf eure Pläne, einzelne Sessions entstehen z. B. mit KI-Unterstützung. Alle Wunschthemen lassen sich einbauen.',
    ax: { fr: 3, co: 2, so: 2, ex: 3, da: 2, le: 2, ma: 2, ln: 3 },
    t: { homebrew: 3, backstory: 3, travel: 2, intrigue: 1, kingdom: 1 } },

  { id: 'westmarches', name: 'West Marches', kind: 'Konzept', levels: 'jede Stufe', fit: 2, flex: true,
    levelNote: '',
    desc: 'Eine sichere Heimatbasis am Rand der Zivilisation. Jede Session ist eine abgeschlossene Expedition ins gefährliche Unbekannte, die Karte wächst mit jeder Rückkehr.',
    ax: { fr: 3, co: 2, so: 1, ex: 3, da: 2, le: 3, ma: 2, ln: 2 },
    t: { episodic: 3, homebase: 3, homebrew: 3, dungeon: 2, travel: 2, survival: 1 } },

  { id: 'frontier', name: 'Grenzland-Kolonie mit Basisbau', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Ihr gründet eine Siedlung in der Wildnis, erkundet die Umgebung (Hexcrawl) und verteidigt und erweitert eure Basis.',
    ax: { fr: 3, co: 2, so: 2, ex: 3, da: 2, le: 2, ma: 1, ln: 3 },
    t: { kingdom: 3, homebase: 3, survival: 2, travel: 2, homebrew: 3, war: 1 } },

  { id: 'factions', name: 'Stadt der Fraktionen', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Eine einzige Stadt, mehrere Machtgruppen, viele Geheimnisse. Ihr knüpft Bündnisse, löst Fälle, schmiedet Ränke – und jede Entscheidung hat Folgen.',
    ax: { fr: 3, co: 1, so: 3, ex: 1, da: 2, le: 2, ma: 2, ln: 2 },
    t: { city: 3, intrigue: 3, mystery: 2, heist: 2, homebase: 3, cult: 1, homebrew: 3 } },

  { id: 'pirates', name: 'Piraten-Sandbox', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Ein eigenes Schiff, ein Archipel voller Inseln, Schätze, Kopfgelder und Seeungeheuer. Ihr segelt, wohin ihr wollt.',
    ax: { fr: 3, co: 2, so: 2, ex: 3, da: 1, le: 2, ma: 2, ln: 2 },
    t: { nautical: 3, travel: 2, humor: 2, heist: 1, myth: 1, homebase: 1, homebrew: 3 } },

  { id: 'hunters', name: 'Monsterjäger-Gilde', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Monster der Woche: Ihr werdet in Dörfer gerufen, untersucht unheimliche Vorfälle und jagt Vampire, Werwölfe und Schlimmeres. Abgeschlossene Fälle mit großem Hintergrund-Bösewicht.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 3, le: 2, ma: 1, ln: 2 },
    t: { horror: 3, mystery: 3, episodic: 3, homebase: 3, undead: 2, vampire: 2, lycan: 2, cult: 1, homebrew: 3 } },

  { id: 'mercs', name: 'Söldnerkompanie im Krieg', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Ihr seid eine Söldnertruppe zwischen zwei Kriegsparteien: Aufträge, Verrat, Schlachten und schwere Entscheidungen.',
    ax: { fr: 2, co: 3, so: 2, ex: 2, da: 3, le: 3, ma: 1, ln: 2 },
    t: { war: 3, intrigue: 2, travel: 2, homebase: 2, survival: 1, homebrew: 3 } },

  { id: 'caravan', name: 'Karawanen-Reisekampagne', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Eine lange Reise mit einer Karawane durch fremde Länder: jeder Halt ein neues Abenteuer, die Karawane wächst zur Familie.',
    ax: { fr: 2, co: 2, so: 2, ex: 3, da: 1, le: 2, ma: 2, ln: 2 },
    t: { travel: 3, episodic: 2, survival: 1, mystery: 1, humor: 1, jungle: 1, homebrew: 3 } },

  { id: 'ravenloft', name: 'Reise durch die Domänen des Schreckens', kind: 'Konzept (Ravenloft)', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Gefangen in den Nebeln von Ravenloft wandert ihr von Domäne zu Domäne, jede mit eigenem Horror-Genre und eigenem Dunkelfürsten (Van Richten’s Guide to Ravenloft).',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 3, le: 3, ma: 2, ln: 2 },
    t: { horror: 3, vampire: 2, lycan: 2, undead: 2, mystery: 2, cosmic: 2, episodic: 2, homebrew: 2, published: 1 } },

  { id: 'stormwreck', name: 'Eigene Fortsetzung der Sturmwrack-Insel', kind: 'Konzept', levels: 'jede Stufe', fit: 2,
    levelNote: '',
    desc: 'Der SL spinnt die Drachen und offenen Fäden eurer Einsteigerkampagne weiter. Eure Charaktere und ihre Geschichte bleiben im Mittelpunkt.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 1, le: 2, ma: 2, ln: 2 },
    t: { dragons: 3, epic: 3, backstory: 3, nautical: 2, homebrew: 3, myth: 1 } }
];

/* =========================================================================
   BUCHEMPFEHLUNGEN FÜR KONZEPTE
   Für Ergebnisse ohne feste Kampagne werden hieraus die 3 offiziellen Bücher
   gezeigt, die am besten zu den Antworten passen.
   Format: [Kampagnen-ID oder ID aus EXTRA_BOOKS, „So passt es“-Text]
   ========================================================================= */

const EXTRA_BOOKS = {
  vrgtr: { name: 'Van Richten’s Guide to Ravenloft', kind: 'Offiziell · Setting & Abenteuer', levels: 'jede Stufe', fit: 2,
    desc: 'Das Quellenbuch zu den Domänen des Schreckens: über 30 Horror-Schauplätze, Regeln für Grusel-Kampagnen und Monsterjagd sowie ein kurzes Einstiegsabenteuer.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 3, le: 3, ma: 2, ln: 2 },
    t: { horror: 3, vampire: 2, lycan: 2, undead: 2, mystery: 2, cosmic: 2, published: 3 } },
  fizban: { name: 'Fizban’s Treasury of Dragons', kind: 'Offiziell · Quellenbuch', levels: 'jede Stufe', fit: 2,
    desc: 'Alles über Drachen: Horte, Kulte, Drachenwesen und Abenteuerideen für jede Stufe, auch für Drachen, die über die ganze Kampagne mitwachsen.',
    ax: { fr: 2, co: 2, so: 2, ex: 2, da: 2, le: 2, ma: 3, ln: 2 },
    t: { dragons: 3, cult: 1, myth: 1, published: 3 } },
  bastions: { name: 'Dungeon Master’s Guide (2024): Bastionen', kind: 'Offiziell · Regeln', levels: 'ab Stufe 5', fit: 2,
    desc: 'Offizielle Regeln für eine eigene Basis: Ab Stufe 5 baut jede Figur ihre Bastion mit Werkstätten, Gefolgsleuten und Verteidigern aus.',
    ax: { fr: 3, co: 1, so: 2, ex: 1, da: 2, le: 2, ma: 2, ln: 3 },
    t: { kingdom: 3, homebase: 3, published: 3 } },
  eberron: { name: 'Eberron: Rising from the Last War', kind: 'Offiziell · Setting', levels: 'jede Stufe', fit: 2,
    desc: 'Eine Welt voller Magie-Technik kurz nach einem großen Krieg. Mittendrin liegt die Turmstadt Sharn mit Verbrechersyndikaten, Adelshäusern und Spionen, ideal für Krimi und Intrige.',
    ax: { fr: 3, co: 2, so: 3, ex: 2, da: 2, le: 2, ma: 3, ln: 2 },
    t: { city: 3, intrigue: 3, mystery: 2, war: 1, heist: 1, published: 3 } }
};

const CONCEPT_PICKS = {
  sandbox: [
    ['skt', 'Die Schwertküste mit Dutzenden ausgearbeiteten Orten als fertige offene Region – ab Kapitel 2 frei bereisbar.'],
    ['pota', 'Das Dessarintal ist eine kompakte Sandbox: Dörfer, Kulte und Verstecke, die ihr in beliebiger Reihenfolge angeht.'],
    ['toa', 'Chult als freie Wildnis zum Erkunden (Hexcrawl), mit Port Nyanzaru als Basis.'],
    ['rotf', 'Die Zehn Städte mit vielen kleinen Aufträgen als offene Startregion.'],
    ['gos', 'Einzelne Abenteuer, die sich wie Bausteine überall in die Welt einsetzen lassen.'],
    ['cm', 'Kurze, abgeschlossene Fälle als fertiges Material für einzelne Sessions.'],
    ['eberron', 'Ein komplettes Setting, falls die Sandbox in einer neuen Welt spielen soll.']
  ],
  westmarches: [
    ['dotmm', 'Die Taverne Yawning Portal als Basis, jede Dungeon-Ebene eine eigene Expedition – fast schon fertiges West Marches.'],
    ['tftyp', 'Klassische Dungeons als Expeditionsziele rund um eure Basis.'],
    ['toa', 'Port Nyanzaru als sichere Stadt, der Dschungel als gefährliches Unbekanntes.'],
    ['gos', 'Saltmarsh als Heimathafen mit Abenteuern ringsum.'],
    ['rotf', 'Die Zehn Städte als Basis, das eisige Tal als Wildnis.'],
    ['cm', 'Kurze Abenteuer als einzelne Expeditionen.']
  ],
  frontier: [
    ['bastions', 'Liefert die offiziellen Regeln für den Ausbau eurer Siedlung.'],
    ['gos', 'Saltmarsh als Heimatort, den ihr gegen Bedrohungen aus dem Meer schützt und ausbaut.'],
    ['toa', 'Chult als wilde Grenzregion zum Erkunden.'],
    ['rotf', 'Überleben und Zusammenhalt in den Zehn Städten am Rand der Welt.'],
    ['pota', 'Ein Tal mit Dörfern, die ihr gegen Kulte verteidigt.']
  ],
  factions: [
    ['eberron', 'Sharn als Stadt der Syndikate, Adelshäuser und Spione.'],
    ['wdh', 'Waterdeep mit vielen ausgearbeiteten Fraktionen – eigentlich für niedrige Stufen, aber als Stadtbaukasten sehr wertvoll.'],
    ['kftgv', 'Einzelne Heists als Aufträge, die euch die Fraktionen geben.'],
    ['planescape', 'Sigil, die Stadt der Türen mit ihren philosophischen Fraktionen.'],
    ['bgdia', 'Kapitel 1 mit dem Stadtführer zu Baldur’s Gate: eine Stadt voller Verbrechen und Politik.'],
    ['cm', 'Kurze Kriminalfälle für die Ermittlungs-Sessions.']
  ],
  pirates: [
    ['gos', 'Das offizielle Seefahrtsbuch, inklusive Regeln für Schiffe und Seekämpfe.'],
    ['toa', 'Port Nyanzaru und die Küsten von Chult als exotisches Ziel.'],
    ['lox', 'Falls euer Schiff irgendwann zu den Sternen fliegen soll.'],
    ['jtrc', 'Viele verschiedene Kulturen als Inseln, die ihr ansteuern könnt.'],
    ['cm', 'Kurze Abenteuer für einzelne Häfen.']
  ],
  hunters: [
    ['vrgtr', 'Liefert Regeln für Monsterjäger und Dutzende Horror-Schauplätze.'],
    ['cos', 'Barovia als großer Bogen gegen den Erzfeind der Gilde.'],
    ['cm', 'Einige Fälle eignen sich direkt als Monster-der-Woche-Aufträge.'],
    ['rotf', 'Die Horror-Aufträge in den Zehn Städten.'],
    ['pab', 'Gedankenschinder-Horror als großer Bösewicht im Hintergrund.']
  ],
  mercs: [
    ['sotdq', 'Eine Kriegskampagne mit Regeln für Schlachten.'],
    ['bgdia', 'Der Blutkrieg zwischen Teufeln und Dämonen als Söldner-Schlachtfeld.'],
    ['tyranny', 'Ein Krieg gegen den Drachenkult quer über die Schwertküste.'],
    ['skt', 'Riesen gegen die kleinen Völker – Aufträge an allen Fronten.'],
    ['eberron', 'Ein Setting direkt nach einem großen Krieg, voller Veteranen und Söldner.']
  ],
  caravan: [
    ['skt', 'Viel Reisen über die Schwertküste mit zahlreichen Stationen.'],
    ['jtrc', 'Jedes Abenteuer führt in eine andere Kultur – perfekte Karawanenhalte.'],
    ['qftis', 'Abwechslungsreiche Einzelabenteuer als Stationen der Reise.'],
    ['toa', 'Eine Expedition quer durch den Dschungel.'],
    ['oota', 'Eine lange, gefährliche Reise durchs Unterreich.']
  ],
  ravenloft: [
    ['vrgtr', 'Das Grundlagenbuch für genau dieses Konzept.'],
    ['cos', 'Barovia, die berühmteste Domäne, als Höhepunkt der Reise.'],
    ['cm', 'Einzelne Gruselfälle, die sich in die Domänen einbauen lassen.'],
    ['rotf', 'Lässt sich als eisige Horror-Domäne einbauen.']
  ],
  grimhollow: [
    ['vrgtr', 'Viele Horror-Schauplätze und Regeln, die gut zur düsteren Welt passen.'],
    ['cos', 'Gothic Horror, der sich als Region in die sterbende Welt verlegen lässt.'],
    ['rotf', 'Survival-Horror im ewigen Winter.'],
    ['oota', 'Wahnsinn und Dämonen im Unterreich.']
  ],
  stormwreck: [
    ['fizban', 'Alles, was ihr für eine Drachenkampagne braucht.'],
    ['gos', 'Seefahrer-Abenteuer passend zum Inselflair.'],
    ['tyranny', 'Ein Drachenkult als großer Gegenspieler.'],
    ['sotdq', 'Drachen und Krieg auf großer Bühne.']
  ]
};
