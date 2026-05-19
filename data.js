// Content data for the learning evaluation.
// All math expressions are token lists per the spec:
//   T('text'), F('z','n'), M('g','z','n')

const COMPETENCIES = [
  { id: 1, name: 'Bruchgleichungen lösen',                  sub: 'Fehlende Zahlen ergänzen (Aufg. 1)', got: 3,  max: 5  },
  { id: 2, name: 'Brüche erweitern',                        sub: 'Aufgabe 2',                          got: 8,  max: 8  },
  { id: 3, name: 'Addieren und Subtrahieren von Brüchen',   sub: 'Aufgabe 3',                          got: 7,  max: 11 },
  { id: 4, name: 'Brüche kürzen',                           sub: 'Aufgabe 4',                          got: 2,  max: 3  },
  { id: 5, name: 'Multiplizieren und Dividieren von Brüchen', sub: 'Aufgabe 5',                        got: 1,  max: 8  },
  { id: 6, name: 'Umwandeln Bruch ↔ Dezimalzahl',           sub: 'Aufgabe 6',                          got: 0,  max: 8  },
  { id: 7, name: 'Textaufgaben mit Bruchrechnung',          sub: 'Aufgabe 7',                          got: 1,  max: 19 },
  { id: 8, name: 'Rechnen mit Dezimalzahlen',               sub: 'Aufgabe 8',                          got: 0,  max: 8  },
];

function classify(pct) {
  if (pct < 50)  return { level: 'red',    label: 'Fokus',       hint: 'dringend üben' };
  if (pct <= 80) return { level: 'orange', label: 'Training',    hint: 'weiter festigen' };
  return            { level: 'green',  label: 'Gelingt gut', hint: 'sicher beherrscht' };
}

const STRENGTHS = [
  'Brüche erweitern beherrschst du sicher — in Aufgabe 2 hast du alle 8 Punkte geholt. Damit hast du eine wichtige Grundlage für jede Bruchrechnung.',
  'In Aufgabe 3a) hast du <span class="frac"><span class="top">2</span><span class="rule"></span><span class="bot">3</span></span> + 4 <span class="frac"><span class="top">16</span><span class="rule"></span><span class="bot">24</span></span> sauber gelöst — du hast den Hauptnenner gefunden und richtig zusammengefasst.',
  'Auch Aufgabe 3b) <span class="frac"><span class="top">5</span><span class="rule"></span><span class="bot">7</span></span> + <span class="frac"><span class="top">15</span><span class="rule"></span><span class="bot">8</span></span> hast du mit dem Hauptnenner 56 korrekt gerechnet — eine starke Leistung bei großen Zahlen.',
  'Du notierst deinen Rechenweg gut nachvollziehbar — Zwischenschritte, Umformungen und Kürzungen sind erkennbar. Das hilft dir beim Prüfen und Korrigieren.',
  'In Aufgabe 7c) hast du den richtigen Ansatz gewählt und 5 ha · 0,005 sowie weitere Anteile direkt mit Dezimalzahlen multipliziert.',
];

// ---------- Page 2: Fehleranalyse ----------
const ERRORS = [
  {
    aufgabe: 'Aufgabe 1 — Bruchgleichungen',
    topic: 'Fehlende Zahlen ergänzen',
    items: [
      {
        severity: 'red',
        wrong:   [F('6','11'), '+', F('7','11'), '=', M('5','2','11')],
        right:   [M('5','2','11'), '=', F('57','11'), '.  ', F('57','11'), '−', F('6','11'), '=', F('51','11'), '.  Fehlende Zahl: 51'],
      },
      {
        severity: 'red',
        wrong:   [M('8','5','12'), '−', F('23','6'), '=', M('4','1','6')],
        right:   [M('8','5','12'), '−', M('4','1','6'), '=', F('101','12'), '−', F('50','12'), '=', F('51','12'), '=', M('4','3','12'), '=', M('4','1','4')],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 3 — Addieren und Subtrahieren',
    topic: 'Hauptnenner finden',
    items: [
      {
        severity: 'orange',
        wrong:   [M('3','1','7'), '−', F('2','3'), '=', F('22','24'), '−', F('14','24'), '= …'],
        right:   ['Hauptnenner ist 21 (nicht 24).  ', F('22','7'), '−', F('2','3'), '=', F('66','21'), '−', F('14','21'), '=', F('52','21'), '=', M('2','10','21')],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 4 — Brüche kürzen',
    topic: 'Vollständig kürzen',
    items: [
      {
        severity: 'orange',
        wrong:   [F('330','1320'), '=', F('11','44'), '  (nicht vollständig)'],
        right:   ['ggT(330, 1320) = 330.  ', F('330','1320'), '=', F('1','4')],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 5 — Multiplizieren und Dividieren',
    topic: 'Echte Brüche bilden, dann rechnen',
    items: [
      {
        severity: 'red',
        wrong:   [M('2','2','5'), '·', F('3','4'), '= 48 ·', F('15','20'), '= …'],
        right:   [M('2','2','5'), '=', F('12','5'), '.  ', F('12','5'), '·', F('3','4'), '=', F('36','20'), '=', F('9','5'), '=', M('1','4','5')],
      },
      {
        severity: 'red',
        wrong:   [F('5','8'), '·', M('3','1','10'), '=', F('31','10')],
        right:   [F('5','8'), '·', F('31','10'), '=', F('155','80'), '=', F('31','16'), '=', M('1','15','16')],
      },
      {
        severity: 'red',
        wrong:   [F('3','4'), ':', '4 =', F('3','4'), '·', F('1','7'), '= …'],
        right:   ['Durch 4 teilen = mit', F('1','4'), 'multiplizieren.  ', F('3','4'), '·', F('1','4'), '=', F('3','16')],
      },
      {
        severity: 'red',
        wrong:   [M('1','1','8'), ':', M('2','9','12'), '=', F('9','8'), ':', F('33','12'), '= 1320 : 264 …'],
        right:   [F('9','8'), '·', F('12','33'), '=', F('108','264'), '=', F('9','22')],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 6 — Umwandeln (alle leer)',
    topic: 'Bruch ↔ Dezimalzahl',
    items: [
      {
        severity: 'red',
        wrong:   [M('3','2','5'), '→ ?  ;  ', F('7','8'), '→ ?  ;  ', F('40','125'), '→ ?  ;  ', F('17','4'), '→ ?'],
        right:   [M('3','2','5'), '= 3,4  ;  ', F('7','8'), '= 0,875  ;  ', F('40','125'), '= 0,32  ;  ', F('17','4'), '= 4,25'],
      },
      {
        severity: 'red',
        wrong:   ['0,102 → ?  ;  0,0025 → ?  ;  1,2 → ?  ;  0,375 → ?'],
        right:   ['0,102 =', F('51','500'), '  ;  0,0025 =', F('1','400'), '  ;  1,2 =', F('6','5'), '=', M('1','1','5'), '  ;  0,375 =', F('3','8')],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 7 — Textaufgaben (Apfelsaft, Tunnel)',
    topic: 'Sachzusammenhang in Bruchterm übersetzen',
    items: [
      {
        severity: 'red',
        wrong:   ['7a)  Apfelsaft 6 000 ℓ — kein Lösungsansatz notiert.'],
        right:   ['6000·0,15 = 900 (Supermarkt). Rest: 5100. Davon ', F('3','8'),' Birne (1912,5), 0,2 Kirsch (1020), ', F('1','10'),' Mus (510). Rest: 1657,5. Davon ', F('3','5'),' Essig (994,5). Reiner Saft: 663 ℓ.'],
      },
      {
        severity: 'red',
        wrong:   ['7b)  Tunnel 1,159 km, alle 30,5 m eine Lampe — nicht bearbeitet.'],
        right:   ['1,159 km = 1159 m.  1159 : 30,5 = 38 Abschnitte.  Lampen = 38 + 1 = 39 (mit Einfahrten).'],
      },
    ],
  },
  {
    aufgabe: 'Aufgabe 8 — Dezimalzahlen (alle leer)',
    topic: 'Komma sicher setzen',
    items: [
      {
        severity: 'red',
        wrong:   ['823,096 · 0,8 = ?    ;    30,45 : 1,5 = ?    ;    3,9 − 0,002 = ?    ;    4,008 + 51,1 = ?'],
        right:   ['823,096 · 0,8 = 658,4768  ;  30,45 : 1,5 = 20,3  ;  3,9 − 0,002 = 3,898  ;  4,008 + 51,1 = 55,108'],
      },
    ],
  },
];

// ---------- Page 3: Trainingsplan ----------
const TRAINING = [
  { sev: 'red', title: 'Multiplizieren und Dividieren von Brüchen', steps: [
    'Gemischte Zahlen IMMER zuerst in unechte Brüche umwandeln: a b/c = (a·c + b)/c.',
    'Multiplikation: Zähler · Zähler, Nenner · Nenner. Vor dem Rechnen über Kreuz kürzen, wenn möglich.',
    'Division: Mit dem Kehrwert des zweiten Bruchs multiplizieren — aus „: 33/12" wird „· 12/33".',
    'Am Ende immer kürzen und gegebenenfalls in eine gemischte Zahl umwandeln.',
  ]},
  { sev: 'red', title: 'Umwandeln zwischen Bruch und Dezimalzahl', steps: [
    'Bruch → Dezimal: Zähler durch Nenner schriftlich teilen (oder den Bruch auf 10/100/1000 erweitern).',
    'Dezimal → Bruch: Die Stelle hinter dem Komma entscheidet — 1 Nachkommastelle = /10, 2 = /100, 3 = /1000. Dann kürzen.',
    'Lerne als „Vokabeln": 1/2 = 0,5  ·  1/4 = 0,25  ·  3/4 = 0,75  ·  1/5 = 0,2  ·  1/8 = 0,125.',
    'Probe: Multipliziere die Dezimalzahl mit dem Nenner — kommt der Zähler heraus, stimmt es.',
  ]},
  { sev: 'red', title: 'Textaufgaben mit Brüchen', steps: [
    'Aufgabe zweimal lesen. „Anteil von …" bedeutet immer „· (Bruch)" mit der Gesamtmenge.',
    'Skizze oder Tabelle anlegen: Wie viel bleibt nach jedem Schritt übrig?',
    'Rechne Schritt für Schritt — schreibe Zwischenergebnisse mit Einheit auf (ℓ, m, m², …).',
    'Antwortsatz mit Einheit am Ende. Plausibilitätscheck: Kann das Ergebnis stimmen?',
  ]},
  { sev: 'red', title: 'Rechnen mit Dezimalzahlen', steps: [
    'Plus/Minus: Kommas exakt untereinander, fehlende Stellen mit Nullen auffüllen.',
    'Mal: Ganz normal ohne Komma rechnen, dann Nachkommastellen beider Faktoren ZUSAMMEN zählen.',
    'Geteilt: Beide Zahlen mit 10/100/… multiplizieren, bis der Divisor ganzzahlig ist, dann teilen.',
    'Überschlag vor dem Rechnen: 823 · 0,8 ≈ 660 — passt mein Ergebnis dazu?',
  ]},
  { sev: 'orange', title: 'Bruchgleichungen — fehlende Zahl finden', steps: [
    'Gemischte Zahl auf beiden Seiten in unechten Bruch umwandeln (gleicher Nenner!).',
    'Die fehlende Zahl ist der Unterschied: 5 2/11 = 57/11, also 57/11 − 6/11 = 51/11.',
    'Probe machen: Setze die Zahl ein und prüfe, ob die Gleichung wirklich aufgeht.',
  ]},
  { sev: 'orange', title: 'Addieren und Subtrahieren von Brüchen', steps: [
    'Hauptnenner ist das kleinste gemeinsame Vielfache (kgV) der Nenner — NICHT einfach der größere Nenner.',
    'Für 7 und 3 ist kgV = 21 (nicht 24). Erweitere beide Brüche auf den Hauptnenner.',
    'Nur die Zähler addieren/subtrahieren — der Nenner bleibt gleich. Am Ende kürzen.',
  ]},
  { sev: 'orange', title: 'Brüche kürzen', steps: [
    'Suche den größten gemeinsamen Teiler (ggT) von Zähler und Nenner.',
    'Bei 330/1320 fällt auf: 1320 = 4 · 330. Also direkt durch 330 → 1/4.',
    'Tipp: Erst durch kleine Zahlen prüfen (2, 3, 5, …) und mehrfach kürzen, bis kein Teiler mehr passt.',
  ]},
];

// ---------- Pages 4+: Übungsaufgaben ----------
const PRACTICE = [
  { letter: 'A', sev: 'red', title: 'Multiplizieren und Dividieren von Brüchen',
    rule: 'Gemischte Zahlen in unechte Brüche umwandeln. Multiplikation: Zähler·Zähler / Nenner·Nenner. Division: mal Kehrwert.',
    tasks: [
      [F('3','5'), '·', F('5','9'), '='],
      [M('2','1','4'), '·', F('2','3'), '='],
      [F('7','8'), ':', '2 ='],
      [F('5','6'), ':', F('10','9'), '='],
      [M('1','2','3'), ':', M('1','1','6'), '='],
      [M('3','1','2'), '·', M('2','2','7'), '='],
    ],
  },
  { letter: 'B', sev: 'red', title: 'Umwandeln Bruch ↔ Dezimalzahl',
    rule: '1 Nachkommastelle = /10, 2 = /100, 3 = /1000. Bruch → Dezimal: Zähler ÷ Nenner.',
    tasks: [
      [F('3','4'), '= __,__'],
      [F('9','25'), '= __,__'],
      [F('6','8'), '= __,__'],
      ['0,4 =', F('?','?')],
      ['0,125 =', F('?','?')],
      ['1,75 =', F('?','?')],
    ],
  },
  { letter: 'C', sev: 'red', title: 'Textaufgaben mit Brüchen',
    rule: '„Anteil von" heißt: Bruch · Gesamtmenge. Schritt für Schritt — was bleibt nach jeder Aktion übrig?',
    tasks: [
      ['Ein Bauer erntet 240 kg Äpfel. ', F('1','4'), ' verkauft er, ', F('1','3'), ' werden zu Saft. Wie viele kg bleiben?'],
      ['Eine Strecke ist 1,4 km lang. Alle 35 m steht ein Baum (auch an den Enden). Wie viele Bäume?'],
      ['Von einer Klasse mit 24 Kindern sind ', F('3','8'), ' Jungen. Wie viele Mädchen?'],
    ],
  },
  { letter: 'D', sev: 'red', title: 'Rechnen mit Dezimalzahlen',
    rule: '+/−: Kommas untereinander. · : Nachkommastellen zählen. : Divisor zur ganzen Zahl machen.',
    tasks: [
      ['12,4 + 3,75 ='],
      ['8,2 − 0,07 ='],
      ['4,5 · 0,6 ='],
      ['25,6 · 1,5 ='],
      ['9,6 : 0,4 ='],
      ['18,75 : 2,5 ='],
    ],
  },
  { letter: 'E', sev: 'orange', title: 'Bruchgleichungen — fehlende Zahl finden',
    rule: 'Gemischte Zahlen in unechte Brüche umwandeln, dann den Unterschied bilden. Probe am Ende.',
    tasks: [
      [M('2','3','5'), '+', F('?','5'), '= 4'],
      [F('3','8'), '+', F('?','8'), '=', M('1','5','8')],
      [M('7','1','4'), '−', F('?','4'), '=', M('5','3','4')],
    ],
  },
  { letter: 'F', sev: 'orange', title: 'Addieren und Subtrahieren von Brüchen',
    rule: 'Hauptnenner = kgV der Nenner. Beide Brüche erweitern, dann nur die Zähler verrechnen.',
    tasks: [
      [F('1','3'), '+', F('1','4'), '='],
      [F('5','6'), '−', F('1','9'), '='],
      [M('2','1','5'), '+', F('3','10'), '='],
      [M('3','1','2'), '−', M('1','2','3'), '='],
    ],
  },
  { letter: 'G', sev: 'orange', title: 'Brüche kürzen',
    rule: 'ggT von Zähler und Nenner suchen, dann beide durch diese Zahl teilen. Solange kürzen, bis nicht mehr möglich.',
    tasks: [
      [F('18','24'), '='],
      [F('45','60'), '='],
      [F('144','360'), '='],
      [F('210','840'), '='],
    ],
  },
];

// ---------- Letzte Seite: Lösungen ----------
const SOLUTIONS = [
  { letter: 'A', title: 'Multiplizieren und Dividieren von Brüchen', items: [
    [F('3','5'), '·', F('5','9'), '=', F('15','45'), '=', F('1','3')],
    [M('2','1','4'), '·', F('2','3'), '=', F('9','4'), '·', F('2','3'), '=', F('18','12'), '=', F('3','2'), '=', M('1','1','2')],
    [F('7','8'), ': 2 =', F('7','8'), '·', F('1','2'), '=', F('7','16')],
    [F('5','6'), ':', F('10','9'), '=', F('5','6'), '·', F('9','10'), '=', F('45','60'), '=', F('3','4')],
    [M('1','2','3'), ':', M('1','1','6'), '=', F('5','3'), ':', F('7','6'), '=', F('5','3'), '·', F('6','7'), '=', F('30','21'), '=', F('10','7'), '=', M('1','3','7')],
    [M('3','1','2'), '·', M('2','2','7'), '=', F('7','2'), '·', F('16','7'), '=', F('112','14'), '= 8'],
  ]},
  { letter: 'B', title: 'Umwandeln Bruch ↔ Dezimalzahl', items: [
    [F('3','4'), '= 0,75'],
    [F('9','25'), '= 0,36'],
    [F('6','8'), '=', F('3','4'), '= 0,75'],
    ['0,4 =', F('4','10'), '=', F('2','5')],
    ['0,125 =', F('125','1000'), '=', F('1','8')],
    ['1,75 =', F('175','100'), '=', F('7','4'), '=', M('1','3','4')],
  ]},
  { letter: 'C', title: 'Textaufgaben mit Brüchen', items: [
    ['Verkauft: 240 ·', F('1','4'), '= 60.  Saft: 240 ·', F('1','3'), '= 80.  Rest: 240 − 60 − 80 = 100 kg.'],
    ['1,4 km = 1400 m. 1400 : 35 = 40 Abschnitte. Bäume: 40 + 1 = 41.'],
    ['Jungen: 24 ·', F('3','8'), '= 9.  Mädchen: 24 − 9 = 15.'],
  ]},
  { letter: 'D', title: 'Rechnen mit Dezimalzahlen', items: [
    ['12,4 + 3,75 = 16,15'],
    ['8,2 − 0,07 = 8,13'],
    ['4,5 · 0,6 = 2,70'],
    ['25,6 · 1,5 = 38,4'],
    ['9,6 : 0,4 = 96 : 4 = 24'],
    ['18,75 : 2,5 = 187,5 : 25 = 7,5'],
  ]},
  { letter: 'E', title: 'Bruchgleichungen', items: [
    [M('2','3','5'), '+', F('7','5'), '= 4   (denn ', M('2','3','5'), '=', F('13','5'), ',  20/5 − 13/5 = 7/5)'],
    [F('3','8'), '+', F('10','8'), '=', M('1','5','8'), '   (13/8 − 3/8 = 10/8)'],
    [M('7','1','4'), '−', F('6','4'), '=', M('5','3','4'), '   (29/4 − 23/4 = 6/4)'],
  ]},
  { letter: 'F', title: 'Addieren und Subtrahieren von Brüchen', items: [
    [F('1','3'), '+', F('1','4'), '=', F('4','12'), '+', F('3','12'), '=', F('7','12')],
    [F('5','6'), '−', F('1','9'), '=', F('15','18'), '−', F('2','18'), '=', F('13','18')],
    [M('2','1','5'), '+', F('3','10'), '=', F('22','10'), '+', F('3','10'), '=', F('25','10'), '=', F('5','2'), '=', M('2','1','2')],
    [M('3','1','2'), '−', M('1','2','3'), '=', F('21','6'), '−', F('10','6'), '=', F('11','6'), '=', M('1','5','6')],
  ]},
  { letter: 'G', title: 'Brüche kürzen', items: [
    [F('18','24'), '=', F('3','4'), '   (durch 6)'],
    [F('45','60'), '=', F('3','4'), '   (durch 15)'],
    [F('144','360'), '=', F('2','5'), '   (durch 72)'],
    [F('210','840'), '=', F('1','4'), '   (durch 210)'],
  ]},
];

window.COMPETENCIES = COMPETENCIES;
window.classify = classify;
window.STRENGTHS = STRENGTHS;
window.ERRORS = ERRORS;
window.TRAINING = TRAINING;
window.PRACTICE = PRACTICE;
window.SOLUTIONS = SOLUTIONS;
