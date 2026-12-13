/* Kampagnen-Quiz – Logik, Auswertung und Teilen-Bild */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const TOTAL = QUESTIONS.length + 1; // + Themenraster

  const state = {
    mode: 's',        // 's' sachlich, 'r' rollenspielerisch
    name: '',
    step: 0,          // 0..QUESTIONS.length (letzter = Themen)
    answers: {},
    themes: {},
    imageBlob: null,
    imageUrl: null
  };

  /* ---------------- Hilfsfunktionen ---------------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const label = k => TAG_LABELS[k] || k;
  const themeIcon = k => (THEMES.find(t => t[0] === k) || [])[1] || '';
  function genitive(name) {
    if (!name) return 'Meine';
    return /[sßxz]$/i.test(name) ? name + '’' : name + 's';
  }

  /* ---------------- Startseite ---------------- */
  function renderStart() {
    app.innerHTML = `
      <section class="card">
        <div class="hero-dice">🎲</div>
        <div class="kicker">Das große Kampagnen-Orakel</div>
        <h1>Welche Kampagne ruft nach dir?</h1>
        <p class="lead">Unser Einstiegsabenteuer ist fast geschafft – Zeit für das nächste große Ding!
          Beantworte ${TOTAL} Fragen und finde heraus, welche Kampagnen am besten zu deinen Wünschen passen.</p>
        <label class="field" for="name">Wie heißt du? <span class="muted">(optional, steht dann auf deinem Ergebnis)</span></label>
        <input type="text" id="name" maxlength="24" autocomplete="off" placeholder="Dein Name" value="${esc(state.name)}">
        <label class="field">Wie möchtest du gefragt werden?</label>
        <div class="modes">
          <button class="mode" data-mode="s">
            <span class="emoji">📜</span><strong>Sachlich</strong>
            <span class="sub">Klare Fragen, klare Antworten – direkt auf den Punkt.</span>
          </button>
          <button class="mode" data-mode="r">
            <span class="emoji">🎭</span><strong>Rollenspielerisch</strong>
            <span class="sub">Du stehst mitten im Abenteuer. Was tust du?</span>
          </button>
        </div>
        <p class="muted center" style="margin-top:16px">Dauert etwa 3 Minuten. Die Auswertung ist bei beiden Varianten gleich.</p>
      </section>
      <div class="footer">Für unsere D&amp;D-Runde · Alle Angaben bleiben auf deinem Gerät</div>`;
    app.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => {
      state.name = document.getElementById('name').value.trim();
      state.mode = b.dataset.mode;
      state.step = 0;
      state.answers = {};
      state.themes = {};
      render();
    }));
  }

  function progressHtml() {
    const pct = Math.round((state.step / TOTAL) * 100);
    return `
      <div class="progress">
        <button class="back" id="back">← Zurück</button>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <span>${state.step + 1} / ${TOTAL}</span>
      </div>`;
  }

  function bindBack() {
    document.getElementById('back').addEventListener('click', () => {
      if (state.step === 0) { renderStart(); return; }
      state.step--;
      render();
    });
  }

  /* ---------------- Fragen ---------------- */
  function renderQuestion() {
    const q = QUESTIONS[state.step];
    const v = q[state.mode];
    const sel = state.answers[q.id];
    const plain = state.mode === 'r'
      ? `<div class="plain"><button id="plainBtn">Was heißt das im Klartext?</button><p id="plainTxt" hidden>${esc(q.s.q)}</p></div>`
      : '';
    app.innerHTML = progressHtml() + `
      <section class="card">
        <div class="q-icon">${q.icon}</div>
        <div class="question">${esc(v.q)}</div>
        ${plain}
        <div class="answers">
          ${v.a.map((a, i) => `<button class="answer ${sel === i ? 'selected' : ''}" data-i="${i}">${esc(a)}</button>`).join('')}
        </div>
      </section>`;
    bindBack();
    const pb = document.getElementById('plainBtn');
    if (pb) pb.addEventListener('click', () => {
      const t = document.getElementById('plainTxt');
      t.hidden = !t.hidden;
      if (!t.hidden) t.innerHTML = esc(q.s.q) + '<br>' + q.s.a.map((a, i) => `${i + 1}. ${esc(a)}`).join('<br>');
    });
    app.querySelectorAll('.answer').forEach(b => b.addEventListener('click', () => {
      state.answers[q.id] = Number(b.dataset.i);
      b.classList.add('selected');
      setTimeout(() => { state.step++; render(); }, 180);
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- Themenraster ---------------- */
  function renderThemes() {
    const v = THEME_INTRO[state.mode];
    app.innerHTML = progressHtml() + `
      <section class="card">
        <div class="q-icon">🔮</div>
        <div class="question">${esc(v.q)}</div>
        <p class="muted center">${esc(v.hint)}<br>👍 = gern · – = egal · 👎 = lieber nicht</p>
        <div class="themes">
          ${THEMES.map(([k, ico]) => {
            const val = state.themes[k] || 0;
            const cls = val > 0 ? 'like' : val < 0 ? 'dislike' : '';
            return `<div class="theme-row ${cls}" data-k="${k}">
              <span class="tl"><span class="ico">${ico}</span>${esc(label(k))}</span>
              <span class="tri">
                <button data-v="1" class="${val === 1 ? 'on' : ''}" aria-label="${esc(label(k))}: gern">👍</button>
                <button data-v="0" class="${val === 0 ? 'on' : ''}" aria-label="${esc(label(k))}: egal">–</button>
                <button data-v="-1" class="${val === -1 ? 'on' : ''}" aria-label="${esc(label(k))}: lieber nicht">👎</button>
              </span></div>`;
          }).join('')}
        </div>
        <button class="btn block" id="finish">🔮 Zum Ergebnis</button>
      </section>`;
    bindBack();
    app.querySelectorAll('.theme-row').forEach(row => {
      row.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        const val = Number(b.dataset.v);
        state.themes[row.dataset.k] = val;
        row.classList.toggle('like', val > 0);
        row.classList.toggle('dislike', val < 0);
        row.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      }));
    });
    document.getElementById('finish').addEventListener('click', () => { state.step = TOTAL; render(); });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- Auswertung ---------------- */
  const AX_IMP = { fr: 1.5, co: 1, so: 1, ex: 1, da: 1.2, le: 0.8, ma: 1, ln: 0.7 };
  const THEME_KEYS = THEMES.map(t => t[0]);

  function buildPrefs() {
    const axLists = {}, t = {};
    let levelW = 1;
    QUESTIONS.forEach(q => {
      const a = state.answers[q.id];
      if (a == null) return;
      const f = q.fx[a] || {};
      if (f.levelW != null) levelW = f.levelW;
      for (const k in (f.ax || {})) (axLists[k] = axLists[k] || []).push(f.ax[k]);
      for (const k in (f.t || {})) t[k] = (t[k] || 0) + f.t[k];
    });
    THEME_KEYS.forEach(k => {
      const v = state.themes[k] || 0;
      if (v > 0) t[k] = (t[k] || 0) + 2;
      if (v < 0) t[k] = (t[k] || 0) - 3.5;
    });
    const ax = {};
    for (const k in axLists) ax[k] = axLists[k].reduce((a, b) => a + b, 0) / axLists[k].length;
    return { ax, t, levelW };
  }

  const AX_REASON = {
    fr: c => ['', 'Klarer roter Faden', 'Story mit Freiheiten', 'Offene Sandbox'][c.ax.fr],
    co: c => ['', 'Wenig Kampf', 'Ausgewogene Kämpfe', 'Viel Kampf'][c.ax.co],
    so: c => ['', 'Wenig Gerede', 'Ausgewogenes Rollenspiel', 'Viel Rollenspiel'][c.ax.so],
    ex: c => ['', 'Kurze Wege', 'Etwas Erkundung', 'Viel Erkundung'][c.ax.ex],
    da: c => ['', 'Lockere Stimmung', 'Abenteuerliche Stimmung', 'Düstere Stimmung'][c.ax.da],
    le: c => ['', 'Verzeihend', 'Faire Gefahr', 'Knallhart'][c.ax.le],
    ma: c => ['', 'Low Fantasy', 'Klassische Fantasy', 'High Fantasy'][c.ax.ma],
    ln: c => ['', 'Kurze Kampagne', 'Mittlere Länge', 'Lange Kampagne'][c.ax.ln]
  };

  function scoreCampaign(c, p) {
    let s = 0;
    const plus = [], warns = [];
    for (const k in p.ax) {
      const d = Math.abs(p.ax[k] - c.ax[k]);
      const v = AX_IMP[k] * (1 - d) * 4;
      s += v;
      if (d <= 0.5 && v >= 2.5) plus.push({ l: AX_REASON[k](c), v: v * 0.7 });
    }
    // Größere Abweichungen als Hinweis
    if (p.ax.fr != null && c.ax.fr - p.ax.fr >= 1.5) warns.push('Deutlich offener als du es dir wünschst');
    if (p.ax.fr != null && p.ax.fr - c.ax.fr >= 1.5) warns.push('Deutlich linearer als du es dir wünschst');
    if (p.ax.da != null && Math.abs(p.ax.da - c.ax.da) >= 1.5) warns.push(c.ax.da > p.ax.da ? 'Viel düsterer als gewünscht' : 'Viel lockerer als gewünscht');
    if (p.ax.co != null && Math.abs(p.ax.co - c.ax.co) >= 1.5) warns.push(c.ax.co > p.ax.co ? 'Mehr Kampf als gewünscht' : 'Weniger Kampf als gewünscht');

    let flexUsed = 0;
    for (const k in p.t) {
      let w = c.t[k] || 0;
      const isTheme = THEME_KEYS.includes(k);
      if (c.flex && isTheme) {
        if (p.t[k] > 0 && w < 1 && flexUsed < 5) { w = 0.8; flexUsed++; }
        if (p.t[k] < 0) w = 0; // kann weggelassen werden
      }
      const v = p.t[k] * w;
      s += v;
      if (v >= 1.5) plus.push({ l: label(k), v });
      if (p.t[k] <= -1.5 && w >= 1) {
        if (isTheme) warns.push('Enthält: ' + label(k));
        else if (k === 'homebrew') warns.push('Muss vom SL selbst ausgearbeitet werden');
        else if (k === 'published') warns.push('Ist ein fertiges Kampagnenbuch');
      }
    }
    if (c.flex && flexUsed > 0) plus.push({ l: 'Deine Wunschthemen einbaubar', v: 1 });

    const pen = p.levelW * (2 - c.fit) * 5;
    s -= pen;
    if (p.levelW > 0 && c.fit === 2) plus.push({ l: 'Passt zu Stufe 5–6', v: p.levelW * 2 });
    if (p.levelW > 0 && c.fit < 2 && c.levelNote) warns.unshift('Stufe: ' + c.levelNote);

    plus.sort((a, b) => b.v - a.v);
    const seen = new Set();
    const reasons = plus.filter(x => x.l && !seen.has(x.l) && seen.add(x.l)).slice(0, 5).map(x => x.l);
    return { c, s, reasons, warns };
  }

  function rateAll(p) {
    let ideal = 0, worst = 0;
    for (const k in p.ax) { ideal += AX_IMP[k] * 4; worst -= AX_IMP[k] * 4; }
    for (const k in p.t) { if (p.t[k] > 0) ideal += p.t[k] * 3; else worst += p.t[k] * 3; }
    worst -= p.levelW * 10;
    const res = CAMPAIGNS.map(c => scoreCampaign(c, p));
    res.forEach(r => {
      const ratio = Math.max(0, Math.min(1, (r.s - worst) / (ideal - worst || 1)));
      r.pct = Math.max(1, Math.min(99, Math.round(100 * Math.pow(ratio, 0.6))));
    });
    res.sort((a, b) => b.s - a.s);
    return res;
  }

  function profile(p) {
    const want = [];
    if (p.levelW === 2) want.push('Charaktere behalten!');
    else if (p.levelW === 0) want.push('Neue Charaktere okay');
    const episodic = (p.t.episodic || 0) >= 2;
    if (episodic) want.push('Einzelabenteuer mit Homebase');
    const fr = p.ax.fr;
    if (fr != null && !episodic) want.push(fr < 1.5 ? 'Klarer roter Faden' : fr < 2.5 ? 'Große Story mit Freiheiten' : 'Sandbox / Open World');
    const lv = (k, labels) => { const v = p.ax[k]; if (v == null) return; const i = Math.round(v); if (labels[i]) want.push(labels[i]); };
    lv('da', [, 'Locker & lustig', 'Abenteuerlich & ernst', 'Düster & grimmig']);
    lv('co', [, 'Wenig Kampf', , 'Viel Kampf']);
    lv('so', [, , , 'Viel Rollenspiel']);
    lv('ex', [, 'Reisen abkürzen', , 'Viel Erkundung']);
    lv('le', [, 'Heldenhaft & verzeihend', , 'Hart & tödlich']);
    lv('ma', [, 'Low Fantasy', , 'High Fantasy']);
    lv('ln', [, 'Kurze Kampagne', , 'Lange Kampagne']);
    if ((p.t.mystery || 0) >= 2 && !(state.themes.mystery > 0)) want.push('Rätsel & Ermittlungen');
    if ((p.t.homebase || 0) >= 2) want.push('Eigene Basis aufbauen');
    if ((p.t.backstory || 0) >= 2) want.push('Charaktergeschichten im Fokus');
    if ((p.t.published || 0) >= 2) want.push('Fertiges Kampagnenbuch');
    if ((p.t.homebrew || 0) >= 2) want.push('Selbst gebaut vom SL');
    const likes = THEME_KEYS.filter(k => state.themes[k] > 0);
    const dislikes = THEME_KEYS.filter(k => state.themes[k] < 0);
    if ((p.t.mystery || 0) < -1 && !dislikes.includes('mystery')) dislikes.push('mystery');
    return { want, likes, dislikes };
  }

  /* Für Konzepte: die 3 passendsten offiziellen Bücher als Grundlage */
  function rankPicks(c, p) {
    const list = CONCEPT_PICKS[c.id];
    if (!list) return [];
    return list
      .map(([id, use]) => {
        const book = CAMPAIGNS.find(x => x.id === id) || EXTRA_BOOKS[id];
        return book ? { book, use, s: scoreCampaign(book, p).s } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3);
  }

  function picksHtml(c, p) {
    const picks = rankPicks(c, p);
    if (!picks.length) return '';
    return `
      <details class="picks">
        <summary>📚 Passende offizielle Bücher als Grundlage</summary>
        ${picks.map((x, i) => `
          <div class="pick">
            <div class="pick-head"><b>${i + 1}. ${esc(x.book.name)}</b><span class="meta">${esc(x.book.kind)} · ${esc(x.book.levels)}</span></div>
            <p>${esc(x.book.desc)}</p>
            <p class="pick-use"><b>So passt es:</b> ${esc(x.use)}</p>
          </div>`).join('')}
      </details>`;
  }

  /* ---------------- Ergebnisseite ---------------- */
  function renderResult() {
    const p = buildPrefs();
    const ranked = rateAll(p);
    const top = ranked.slice(0, 5);
    const prof = profile(p);
    const ax = p.ax;
    const bar = (lbl, v) => v == null ? '' :
      `<div class="barline"><span>${lbl}</span><div class="track"><span style="width:${Math.round((v / 3) * 100)}%"></span></div></div>`;

    app.innerHTML = `
      <section class="card">
        <div class="kicker">Das Orakel hat gesprochen</div>
        <h1>${esc(genitive(state.name))} Top 5</h1>
        <p class="lead">Diese Kampagnen passen am besten zu ${state.name ? esc(genitive(state.name)) : 'deinen'} Wünschen.</p>
        ${top.map((r, i) => `
          <article class="result ${i === 0 ? 'top' : ''}">
            <div class="result-head">
              <div class="rank">${i + 1}</div>
              <div class="result-title">
                <h3>${esc(r.c.name)}</h3>
                <div class="meta">${esc(r.c.kind)} · ${esc(r.c.levels)}</div>
              </div>
              <div class="pct">${r.pct}%</div>
            </div>
            <div class="pctbar"><span style="width:${r.pct}%"></span></div>
            <p>${esc(r.c.desc)}</p>
            ${r.reasons.length ? `<div class="why"><b>Passt, weil:</b></div><div class="chips">${r.reasons.map(x => `<span class="chip small like">${esc(x)}</span>`).join('')}</div>` : ''}
            ${r.warns.map(w => `<div class="warn">⚠️ ${esc(w)}</div>`).join('')}
            ${picksHtml(r.c, p)}
          </article>`).join('')}
        <details class="all">
          <summary>Alle ${ranked.length} Kampagnen im Ranking</summary>
          <ol class="all-list">
            ${ranked.map((r, i) => `<li><span>${i + 1}. ${esc(r.c.name)}</span><span>${r.pct}%</span></li>`).join('')}
          </ol>
        </details>
        <button class="btn ghost block restart">🔄 Nochmal von vorn</button>
      </section>

      <section class="card">
        <h2>🧭 Dein Kampagnenprofil</h2>
        <div class="chips">${prof.want.map(w => `<span class="chip">${esc(w)}</span>`).join('')}</div>
        <div class="bars">
          ${bar('⚔️ Kampf', ax.co)}${bar('🎭 Rollenspiel', ax.so)}${bar('🧭 Erkundung', ax.ex)}
          ${bar('🗺️ Freiheit', ax.fr)}${bar('🌑 Düsternis', ax.da)}${bar('☠️ Gefahr', ax.le)}
        </div>
        ${prof.likes.length ? `<h3>💚 Das wünsche ich mir</h3><div class="chips">${prof.likes.map(k => `<span class="chip like">${themeIcon(k)} ${esc(label(k))}</span>`).join('')}</div>` : ''}
        ${prof.dislikes.length ? `<h3>🚫 Lieber nicht</h3><div class="chips">${prof.dislikes.map(k => `<span class="chip dislike">${themeIcon(k)} ${esc(label(k))}</span>`).join('')}</div>` : ''}
      </section>

      <section class="card center">
        <h2>📤 Ergebnis teilen</h2>
        <p class="muted">Teile dein Ergebnis als Bild in der Gruppe, z. B. per WhatsApp.</p>
        <div class="btn-row">
          <button class="btn gold" id="share">📲 Als Bild teilen</button>
          <button class="btn ghost" id="download">💾 Bild speichern</button>
        </div>
        <div class="toast" id="toast"></div>
        <div class="share-preview" id="preview"></div>
        <button class="btn ghost block restart" id="restart">🔄 Nochmal von vorn</button>
      </section>
      <div class="footer">Für unsere D&amp;D-Runde · Alle Angaben bleiben auf deinem Gerät</div>`;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Bild sofort vorbereiten, damit „Teilen“ direkt beim Klick funktioniert (wichtig für iOS)
    state.imageBlob = null;
    const canvas = drawShareImage(top, prof);
    canvas.toBlob(blob => {
      state.imageBlob = blob;
      if (state.imageUrl) URL.revokeObjectURL(state.imageUrl);
      state.imageUrl = URL.createObjectURL(blob);
      document.getElementById('preview').innerHTML = `<img src="${state.imageUrl}" alt="Dein Ergebnis als Bild">`;
    }, 'image/png');

    document.getElementById('share').addEventListener('click', shareImage);
    document.getElementById('download').addEventListener('click', downloadImage);
    app.querySelectorAll('.restart').forEach(b => b.addEventListener('click', () => { renderStart(); window.scrollTo({ top: 0 }); }));
  }

  /* ---------------- Teilen ---------------- */
  function fileName() {
    return 'kampagnen-quiz' + (state.name ? '-' + state.name.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-') : '') + '.png';
  }
  function toast(msg) { const t = document.getElementById('toast'); if (t) t.textContent = msg; }

  function shareImage() {
    if (!state.imageBlob) { toast('Bild wird noch erstellt – einen Moment …'); return; }
    const file = new File([state.imageBlob], fileName(), { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Mein Kampagnen-Ergebnis', text: 'Mein Ergebnis im Kampagnen-Quiz: ' + location.href })
        .catch(err => { if (err.name !== 'AbortError') { downloadImage(); } });
    } else {
      downloadImage();
      toast('Dein Gerät kann nicht direkt teilen – das Bild wurde gespeichert. Du kannst es jetzt in WhatsApp anhängen.');
    }
  }

  function downloadImage() {
    if (!state.imageUrl) { toast('Bild wird noch erstellt – einen Moment …'); return; }
    const a = document.createElement('a');
    a.href = state.imageUrl;
    a.download = fileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('Bild gespeichert ✔');
  }

  /* ---------------- Teilen-Bild zeichnen ---------------- */
  function drawShareImage(top, prof) {
    const W = 1080;
    const measure = document.createElement('canvas').getContext('2d');
    const height = layout(measure, W, top, prof, true);
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = height;
    layout(canvas.getContext('2d'), W, top, prof, false);
    return canvas;
  }

  function wrapLines(ctx, text, maxW) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    words.forEach(w => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function chipsBlock(ctx, items, x, y, maxW, bg, fg, dry) {
    ctx.font = '600 28px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
    let cx = x, cy = y;
    const h = 48, gap = 12;
    items.forEach(txt => {
      const w = ctx.measureText(txt).width + 36;
      if (cx + w > x + maxW && cx > x) { cx = x; cy += h + gap; }
      if (!dry) {
        ctx.fillStyle = bg; roundRect(ctx, cx, cy, w, h, 24); ctx.fill();
        ctx.fillStyle = fg; ctx.textBaseline = 'middle'; ctx.fillText(txt, cx + 18, cy + h / 2 + 1);
      }
      cx += w + gap;
    });
    return items.length ? cy + h : y;
  }

  function layout(ctx, W, top, prof, dry) {
    const pad = 64;
    const inner = W - pad * 2;
    const serif = 'Georgia, "Palatino Linotype", serif';
    const sans = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
    let y = pad;

    if (!dry) {
      const H = ctx.canvas.height;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#2b2036'); g.addColorStop(1, '#1b1424');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#c9973b'; ctx.lineWidth = 4;
      roundRect(ctx, 20, 20, W - 40, H - 40, 28); ctx.stroke();
    }

    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.font = `700 26px ${sans}`;
    if (!dry) { ctx.fillStyle = '#c9973b'; ctx.fillText('🎲  DAS KAMPAGNEN-ORAKEL', W / 2, y); }
    y += 46;
    ctx.font = `700 64px ${serif}`;
    if (!dry) { ctx.fillStyle = '#f6eedb'; ctx.fillText(genitive(state.name) + ' Top 5', W / 2, y); }
    y += 100;
    ctx.textAlign = 'left';

    // Top 5
    top.forEach((r, i) => {
      const boxY = y;
      // Platz für den Titel = Breite minus Rang, Prozentzahl und Abstand (Schriftbreite variiert je Gerät)
      ctx.font = `700 48px ${serif}`;
      const pctW = ctx.measureText(r.pct + '%').width;
      ctx.font = `700 38px ${serif}`;
      const nameLines = wrapLines(ctx, r.c.name, inner - 108 - 28 - pctW - 28);
      const boxH = 40 + nameLines.length * 46 + 40 + 30;
      if (!dry) {
        ctx.fillStyle = i === 0 ? '#f6eedb' : 'rgba(246,238,219,.92)';
        roundRect(ctx, pad, boxY, inner, boxH, 20); ctx.fill();
        if (i === 0) { ctx.strokeStyle = '#c9973b'; ctx.lineWidth = 5; roundRect(ctx, pad, boxY, inner, boxH, 20); ctx.stroke(); }
        // Rang
        ctx.fillStyle = i === 0 ? '#c9973b' : '#2b2036';
        ctx.beginPath(); ctx.arc(pad + 52, boxY + boxH / 2, 32, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = i === 0 ? '#2b1d08' : '#e9cf8f';
        ctx.font = `700 34px ${serif}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), pad + 52, boxY + boxH / 2 + 1);
        // Prozent
        ctx.textAlign = 'right'; ctx.fillStyle = '#8c2f3c'; ctx.font = `700 48px ${serif}`;
        ctx.fillText(r.pct + '%', pad + inner - 28, boxY + boxH / 2);
        ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        // Name
        ctx.fillStyle = '#2d2230'; ctx.font = `700 38px ${serif}`;
        nameLines.forEach((l, li) => ctx.fillText(l, pad + 108, boxY + 30 + li * 46));
        const my = boxY + 30 + nameLines.length * 46 + 4;
        ctx.fillStyle = '#6b5a68'; ctx.font = `26px ${sans}`;
        ctx.fillText(r.c.kind + ' · ' + r.c.levels, pad + 108, my);
        // Balken
        const bx = pad + 108, bw = inner - 108 - 180, byy = my + 40;
        ctx.fillStyle = '#ece0c3'; roundRect(ctx, bx, byy, bw, 10, 5); ctx.fill();
        const gg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
        gg.addColorStop(0, '#8c2f3c'); gg.addColorStop(1, '#c9973b');
        ctx.fillStyle = gg; roundRect(ctx, bx, byy, Math.max(10, bw * r.pct / 100), 10, 5); ctx.fill();
      }
      y += boxH + 18;
    });

    y += 22;
    const section = (title, items, bg, fg) => {
      if (!items.length) return;
      ctx.font = `700 34px ${serif}`; ctx.textBaseline = 'top';
      if (!dry) { ctx.fillStyle = '#e9cf8f'; ctx.fillText(title, pad, y); }
      y += 54;
      y = chipsBlock(ctx, items, pad, y, inner, bg, fg, dry) + 30;
    };
    section('🧭 Mein Kampagnenprofil', prof.want, '#efe2c2', '#5a4415');
    section('💚 Das wünsche ich mir', prof.likes.map(k => themeIcon(k) + ' ' + label(k)), '#dcecd9', '#2b5a37');
    section('🚫 Lieber nicht', prof.dislikes.map(k => themeIcon(k) + ' ' + label(k)), '#f4d9d9', '#842c35');

    y += 6;
    ctx.font = `24px ${sans}`; ctx.textAlign = 'center';
    if (!dry) {
      ctx.fillStyle = 'rgba(246,238,219,.6)';
      const host = location.host ? location.host + location.pathname.replace(/index\.html$/, '') : 'Kampagnen-Quiz';
      ctx.fillText('Mach auch mit: ' + host, W / 2, y);
    }
    ctx.textAlign = 'left';
    y += 34 + pad;
    return Math.ceil(y);
  }

  /* ---------------- Router ---------------- */
  function render() {
    if (state.step < QUESTIONS.length) renderQuestion();
    else if (state.step === QUESTIONS.length) renderThemes();
    else renderResult();
  }

  renderStart();
})();
