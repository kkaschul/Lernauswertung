// Build all pages from data.js into #deck.

function pageHeader(eyebrow, title) {
  return `
    <div class="page-head">
      <div class="left">
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
      </div>
      <div class="subject">
        <strong>Jahresarbeit 2025/26</strong>
        Mathematik · Jahrgang 6 (E)<br/>
        Lernauswertung
      </div>
    </div>`;
}
function pageFoot(idx, total, label) {
  return `
    <div class="page-foot">
      <div>Auswertung Jahresarbeit · Mathematik 6</div>
      <div>${label} · Seite ${idx} / ${total}</div>
    </div>`;
}

function buildPage1() {
  const total = COMPETENCIES.reduce((a,c)=>a+c.got,0);
  const max   = COMPETENCIES.reduce((a,c)=>a+c.max,0);
  const pct   = Math.round(total/max*100);
  const cls   = classify(pct);

  const banner = `
    <div class="score-row">
      <div class="score-cell headline" style="background:var(--${cls.level});">
        <span class="k">Gesamtergebnis</span>
        <span class="v">${total} / ${max} Punkte</span>
      </div>
      <div class="score-cell">
        <span class="k">Prozent</span>
        <span class="v">${pct}%</span>
      </div>
      <div class="score-cell">
        <span class="k">Einstufung</span>
        <span class="v" style="color: var(--${cls.level});">${cls.label}</span>
      </div>
      <div class="score-cell">
        <span class="k">Kompetenzen</span>
        <span class="v">${COMPETENCIES.length} bewertet</span>
      </div>
    </div>`;

  const rows = COMPETENCIES.map(c => {
    const p = Math.round(c.got/c.max*100);
    const cc = classify(p);
    return `
      <div class="comp-row r-${cc.level}">
        <span class="bar-fill" style="--w:${p}%; width:${p}%"></span>
        <div class="name">${c.name}<small>${c.sub}</small></div>
        <div class="pts">${c.got} / ${c.max}</div>
        <div class="pct">${p}%</div>
        <div class="badge ${cc.level}">${cc.label}</div>
      </div>`;
  }).join('');

  const strengthsList = STRENGTHS.map(s => `<li>${s}</li>`).join('');

  return `
    ${pageHeader('Lernauswertung · Übersicht', 'So sieht dein Ergebnis aus')}
    <div class="page-body">

      <div>
        <div class="section-title">Gesamtergebnis &amp; Einstufung</div>
        <div style="margin-top:4px">${banner}</div>
      </div>

      <div>
        <div class="section-title">Kompetenzprofil</div>
        <div class="section-sub">Pro Aufgabe siehst du, wo du sicher bist und wo du noch üben solltest.</div>
        <div class="comp-list">${rows}</div>
      </div>

      <div class="strengths">
        <h3>Das machst du schon richtig gut</h3>
        <ol>${strengthsList}</ol>
      </div>

    </div>
    PAGEFOOT_PLACEHOLDER:Übersicht
  `;
}

function buildErrorGroup(g) {
  const items = g.items.map(it => `
    <div class="err ${it.severity}">
      <div class="wrong">
        <span class="label">Fehler</span>
        ${expr(it.wrong)}
      </div>
      <div class="right">
        <span class="label">Richtig</span>
        ${expr(it.right, {small: true})}
      </div>
    </div>`).join('');
  return `
    <div class="error-group">
      <h3>${g.aufgabe} <span class="topic">— ${g.topic}</span></h3>
      ${items}
    </div>`;
}

function buildPage2() {
  // Fehleranalyse Teil 1: Bruchrechen-Fehler (Aufg 1, 3, 4, 5)
  const groups = [ERRORS[0], ERRORS[1], ERRORS[2], ERRORS[3]].map(buildErrorGroup).join('');
  return `
    ${pageHeader('Fehleranalyse · Brüche', 'Diese Stellen schauen wir uns genauer an')}
    <div class="page-body">
      <div>
        <div class="section-title">Fehler &amp; richtiger Rechenweg</div>
        <div class="section-sub">Oben siehst du, was in deiner Arbeit stand. Direkt darunter steht der vollständige korrekte Weg.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4mm;">
        ${groups}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Fehleranalyse · Brüche
  `;
}

function buildPage3() {
  // Fehleranalyse Teil 2: Umwandeln, Textaufgaben, Dezimalrechnen (Aufg 6, 7, 8)
  const groups = [ERRORS[4], ERRORS[5], ERRORS[6]].map(buildErrorGroup).join('');
  return `
    ${pageHeader('Fehleranalyse · Anwendungen', 'Umwandeln, Textaufgaben &amp; Dezimalzahlen')}
    <div class="page-body">
      <div>
        <div class="section-title">Hier waren viele Aufgaben leer</div>
        <div class="section-sub">Für jede leere Aufgabe steht hier zumindest der richtige Lösungsweg — als Vorlage für die Übungen ab Seite 5.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4mm;">
        ${groups}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Fehleranalyse · Anwendungen
  `;
}

function buildPage4() {
  const items = TRAINING.map((t, i) => `
    <div class="train-item">
      <div class="train-banner ${t.sev}">
        <span class="title">${i+1}. ${t.title}</span>
        <span class="num">${t.sev === 'red' ? 'FOKUS' : 'TRAINING'}</span>
      </div>
      <div class="train-body">
        <ol>${t.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      </div>
    </div>`).join('');

  return `
    ${pageHeader('Trainingsplan', 'So gehst du Schritt für Schritt vor')}
    <div class="page-body">
      <div>
        <div class="section-title">Erst die roten Themen — dann die orangenen</div>
        <div class="section-sub">FOKUS-Themen zuerst festigen, danach die TRAINING-Themen vertiefen.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:3mm;">
        ${items}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Trainingsplan
  `;
}

function buildBlock(b) {
  const tasks = b.tasks.map(t => `
    <li>
      <div class="task-row">
        ${expr(t)}
        <div class="write-line"></div>
      </div>
    </li>`).join('');
  return `
    <div>
      <div class="block-banner ${b.sev}">
        <span class="title">Block ${b.letter} · ${b.title}</span>
        <span class="tag">${b.sev === 'red' ? 'FOKUS' : 'TRAINING'}</span>
      </div>
      <div class="block-body">
        <div class="rule-box"><strong>Regel:</strong> ${b.rule}</div>
        <ol class="task-list">${tasks}</ol>
      </div>
    </div>`;
}

function buildPage5() {
  const blocks = [PRACTICE[0], PRACTICE[1]].map(buildBlock).join('');
  return `
    ${pageHeader('Übungsaufgaben · Teil 1', 'Bearbeite die roten Blöcke zuerst')}
    <div class="page-body">
      <div>
        <div class="section-title">Schreibe die Ergebnisse direkt in die Linien</div>
        <div class="section-sub">Die Lösungen stehen am Ende des Hefts. Erst rechnen — dann vergleichen.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4mm;">
        ${blocks}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Übung 1
  `;
}

function buildPage6() {
  const blocks = [PRACTICE[2], PRACTICE[3]].map(buildBlock).join('');
  return `
    ${pageHeader('Übungsaufgaben · Teil 2', 'Sachaufgaben und Dezimalzahlen')}
    <div class="page-body">
      <div>
        <div class="section-title">Weiter mit den letzten roten Blöcken</div>
        <div class="section-sub">Lies bei den Textaufgaben jeden Satz zweimal. Zwischenergebnisse mit Einheit aufschreiben.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4mm;">
        ${blocks}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Übung 2
  `;
}

function buildPage7() {
  const blocks = [PRACTICE[4], PRACTICE[5], PRACTICE[6]].map(buildBlock).join('');
  return `
    ${pageHeader('Übungsaufgaben · Teil 3', 'Die orangen Themen weiter festigen')}
    <div class="page-body">
      <div>
        <div class="section-title">Festigen, was schon halb sitzt</div>
        <div class="section-sub">Diese Themen kannst du in Ansätzen — mit Routine werden sie sicher.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:3mm;">
        ${blocks}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Übung 3
  `;
}

function buildSolBlock(s) {
  return `
    <div class="sol-block">
      <div class="sol-banner">
        <span class="title">Block ${s.letter} · ${s.title}</span>
        <span class="tag">Lösungen</span>
      </div>
      <ol class="sol-list">
        ${s.items.map(it => `<li>${expr(it, {small: true})}</li>`).join('')}
      </ol>
    </div>`;
}

function buildPage8() {
  const blocks = [SOLUTIONS[0], SOLUTIONS[1], SOLUTIONS[2], SOLUTIONS[3]].map(buildSolBlock).join('');
  return `
    ${pageHeader('Lösungen · Teil 1', 'Vergleiche deine Ergebnisse')}
    <div class="page-body">
      <div>
        <div class="section-title">Lösungen zu den roten Blöcken (A–D)</div>
        <div class="section-sub">Wenn du eine Aufgabe falsch hattest: Schau, an welchem Schritt du abgebogen bist — das ist die wertvollste Information.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:3mm;">
        ${blocks}
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Lösungen · Teil 1
  `;
}

function buildPage9() {
  const blocks = [SOLUTIONS[4], SOLUTIONS[5], SOLUTIONS[6]].map(buildSolBlock).join('');
  return `
    ${pageHeader('Lösungen · Teil 2', 'Die orangen Blöcke')}
    <div class="page-body">
      <div>
        <div class="section-title">Lösungen zu den orangen Blöcken (E–G)</div>
        <div class="section-sub">Vergleiche, korrigiere, mach die Probe — dann sitzen die Rechenwege.</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:3mm;">
        ${blocks}
      </div>

      <div class="outro" style="margin-top:auto">
        <strong>Du schaffst das.</strong> Diese Auswertung zeigt: Brüche erweitern und der Aufbau eines Rechenwegs sitzen bereits — darauf bauen wir jetzt alles weitere auf. Übe in kleinen Portionen (15 Minuten am Tag reichen) und mach immer die Probe. Wenn du das Heft durch hast, besprechen wir es zusammen.
      </div>
    </div>
    PAGEFOOT_PLACEHOLDER:Lösungen · Teil 2
  `;
}

function build() {
  const deck = document.getElementById('deck');
  const labels = ['Übersicht','Fehler · Brüche','Fehler · Anwendungen','Trainingsplan','Übung 1','Übung 2','Übung 3','Lösungen 1','Lösungen 2'];
  const pages = [
    buildPage1(),
    buildPage2(),
    buildPage3(),
    buildPage4(),
    buildPage5(),
    buildPage6(),
    buildPage7(),
    buildPage8(),
    buildPage9(),
  ];
  const TOTAL = pages.length;
  deck.innerHTML = pages.map((html, i) => {
    const fixed = html.replace(/PAGEFOOT_PLACEHOLDER:([^\n]+)/, (_, label) => {
      return `
        <div class="page-foot">
          <div>Auswertung Jahresarbeit · Mathematik 6</div>
          <div>${label.trim()} · Seite ${i+1} / ${TOTAL}</div>
        </div>`;
    });
    return `<section class="page" data-screen-label="${String(i+1).padStart(2,'0')} ${labels[i]}">${fixed}</section>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', build);
