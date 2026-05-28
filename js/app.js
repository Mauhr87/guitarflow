/**
 * GuitarFlow — App
 * Controla la UI: wizard de configuración, reproductor, biblioteca de prácticas.
 */
const App = {
  current: null,
  currentPracticeId: null,
  selectedFamily: 'familia_open',
  selectedArpFamily: 'arpegio_mano',
  selectedMelFamily: 'mel_hammerpull',
  mode: 'chords',   // 'chords' | 'arpeggios' | 'melodic'
  toastTimer: null,

  _familyIcons: {
    familia_open:      '🎸',
    familia_worship:   '🙌',
    familia_menor:     '✡️',
    familia_cejilla_f: '🤙',
  },

  _patternIcons: {
    quarters:    '♩',
    ballad:      '🎵',
    syncopated:  '⚡',
    chuck:       '✋',
  },

  _styleIcons: {
    worship: '🙏',
    pop:     '🎶',
    rock:    '🔥',
  },

  // ─── Init ───────────────────────────────────────────────────────────────────

  init() {
    this.renderFamilyGrid();
    this.renderPracticeList();
    this.renderArpFamilyGrid();
    this.renderArpPracticeList();
    this.renderMelFamilyGrid();
    this.renderMelPracticeList();
    this._updateProgressBadge();
    Player.init();
  },

  // ─── Tabs de modo ────────────────────────────────────────────────────────────

  setMode(mode) {
    this.mode = mode;
    document.getElementById('tab-chords').classList.toggle('active',    mode === 'chords');
    document.getElementById('tab-arpeggios').classList.toggle('active', mode === 'arpeggios');
    document.getElementById('tab-melodic').classList.toggle('active',   mode === 'melodic');
    document.getElementById('chords-view').hidden    = mode !== 'chords';
    document.getElementById('arpeggios-view').hidden = mode !== 'arpeggios';
    document.getElementById('melodic-view').hidden   = mode !== 'melodic';
  },

  // ─── Home ───────────────────────────────────────────────────────────────────

  renderFamilyGrid() {
    const grid = document.getElementById('family-grid');
    if (!grid) return;
    grid.innerHTML = Object.entries(PracticeLibrary.families).map(([key, fam]) => {
      const items = PracticeLibrary.manifest.filter(p => p.family === key);
      const sel   = key === this.selectedFamily;
      return `<button class="skill-card${sel ? ' selected' : ''}" onclick="App.pickFamily('${key}')">
        <span>${this._familyIcons[key] || '🎸'}</span>
        <strong>${fam.label}</strong>
        <small>${fam.chords.join(' · ')}</small>
        <small class="family-count">${items.length} prácticas</small>
      </button>`;
    }).join('');
  },

  pickFamily(key) {
    this.selectedFamily = key;
    this.renderFamilyGrid();
    this.renderPracticeList();
  },

  renderPracticeList() {
    const family = PracticeLibrary.families[this.selectedFamily];
    if (!family) return;

    const levels = [
      { key: 'basic',        label: 'Básico',     bars: 24 },
      { key: 'intermediate', label: 'Intermedio', bars: 40 },
      { key: 'advanced',     label: 'Avanzado',   bars: 56 },
    ];

    const html = levels.map(({ key: diff, label: diffLabel, bars }) => {
      const rows = Object.entries(PracticeLibrary.patterns).map(([patKey, pat]) => {
        const styleRows = Object.entries(PracticeLibrary.styles).map(([styleKey, style]) => {
          const id   = `${this.selectedFamily}-${patKey}-${styleKey}-${diff}`;
          const done = ProgressStorage.isCompleted(id);
          return `<div class="practice-row${done ? ' done' : ''}" id="row-${id}">
            <span class="p-icon">${this._patternIcons[patKey] || ''}</span>
            <span class="p-name">${pat.label} · ${style.label}</span>
            <button class="p-check${done ? ' checked' : ''}" onclick="App.toggleComplete('${id}')"
                    aria-label="${done ? 'Desmarcar' : 'Marcar completada'}">${done ? '&#10003;' : ''}</button>
            <button class="p-start" onclick="App.startPractice('${id}')">&#9654; Practicar</button>
          </div>`;
        }).join('');
        return `<div class="goal-group">
          <p class="goal-label">${this._patternIcons[patKey] || ''} ${pat.label}
            <span class="goal-desc">${pat.desc}</span>
          </p>
          ${styleRows}
        </div>`;
      }).join('');

      return `<section class="level-section level-${diff}">
        <h3 class="level-head">
          <span>${diffLabel}</span>
          <span class="level-bars">${bars} compases</span>
        </h3>
        ${rows}
      </section>`;
    }).join('');

    const list = document.getElementById('practice-list');
    if (list) list.innerHTML = html;
  },

  // ─── Grid y lista de arpeggios ──────────────────────────────────────────────

  renderArpFamilyGrid() {
    const grid = document.getElementById('arp-family-grid');
    if (!grid) return;
    grid.innerHTML = Object.entries(ArpeggioLibrary.families).map(([key, fam]) => {
      const count = ArpeggioLibrary.manifest.filter(p => p.family === key).length;
      const sel   = key === this.selectedArpFamily;
      return `<button class="skill-card${sel ? ' selected' : ''}" onclick="App.pickArpFamily('${key}')">
        <span>${fam.icon}</span>
        <strong>${fam.label}</strong>
        <small>${fam.chords.join(' · ')}</small>
        <small class="family-count">${count} prácticas</small>
      </button>`;
    }).join('');
  },

  pickArpFamily(key) {
    this.selectedArpFamily = key;
    this.renderArpFamilyGrid();
    this.renderArpPracticeList();
  },

  renderArpPracticeList() {
    const levels = [
      { key: 'basic',        label: 'Básico',     bars: 16 },
      { key: 'intermediate', label: 'Intermedio', bars: 24 },
      { key: 'advanced',     label: 'Avanzado',   bars: 32 },
    ];

    // Patrones que pertenecen a esta familia
    const patsByFamily = {
      arpegio_mano:     ['ascending'],
      arpegio_basico:   ['ascending', 'flowing'],
      arpegio_travis:   ['travis', 'travis_full'],
      arpegio_avanzado: ['flowing', 'cascade'],
    };
    const familyPats = patsByFamily[this.selectedArpFamily] || ['ascending'];

    const html = levels.map(({ key: diff, label: diffLabel, bars }) => {
      const rows = familyPats.map(patKey => {
        const pat = ArpeggioLibrary.patterns[patKey];
        const styleRows = Object.entries(ArpeggioLibrary.styles).map(([styKey, sty]) => {
          const id   = `arp-${this.selectedArpFamily}-${patKey}-${styKey}-${diff}`;
          const done = ProgressStorage.isCompleted(id);
          return `<div class="practice-row${done ? ' done' : ''}" id="row-${id}">
            <span class="p-icon">${pat.icon}</span>
            <span class="p-name">${pat.label} · ${sty.label}</span>
            <button class="p-check${done ? ' checked' : ''}" onclick="App.toggleComplete('${id}')"
                    aria-label="${done ? 'Desmarcar' : 'Marcar completada'}">${done ? '&#10003;' : ''}</button>
            <button class="p-start" onclick="App.startArpeggio('${id}')">&#9654; Practicar</button>
          </div>`;
        }).join('');
        return `<div class="goal-group">
          <p class="goal-label">${pat.icon} ${pat.label}
            <span class="goal-desc">${pat.desc}</span>
          </p>
          ${styleRows}
        </div>`;
      }).join('');

      return `<section class="level-section level-${diff}">
        <h3 class="level-head">
          <span>${diffLabel}</span>
          <span class="level-bars">${bars} compases</span>
        </h3>
        ${rows}
      </section>`;
    }).join('');

    const list = document.getElementById('arp-practice-list');
    if (list) list.innerHTML = html;
  },

  // ─── Grid y lista de técnicas melódicas ──────────────────────────────────────

  renderMelFamilyGrid() {
    const grid = document.getElementById('mel-family-grid');
    if (!grid) return;
    grid.innerHTML = Object.entries(MelodicLibrary.families).map(([key, fam]) => {
      const count = MelodicLibrary.manifest.filter(p => p.family === key).length;
      const sel   = key === this.selectedMelFamily;
      return `<button class="skill-card${sel ? ' selected' : ''}" onclick="App.pickMelFamily('${key}')">
        <span>${fam.icon}</span>
        <strong>${fam.label}</strong>
        <small>${fam.chords.join(' · ')}</small>
        <small class="family-count">${count} prácticas</small>
      </button>`;
    }).join('');
  },

  pickMelFamily(key) {
    this.selectedMelFamily = key;
    this.renderMelFamilyGrid();
    this.renderMelPracticeList();
  },

  renderMelPracticeList() {
    const levels = [
      { key: 'basic',        label: 'Básico',     bars: 16 },
      { key: 'intermediate', label: 'Intermedio', bars: 24 },
      { key: 'advanced',     label: 'Avanzado',   bars: 32 },
    ];

    const goals = MelodicLibrary.goalsByFamily[this.selectedMelFamily] || [];

    const html = levels.map(({ key: diff, label: diffLabel, bars }) => {
      const rows = goals.map(goalKey => {
        const goal = MelodicLibrary.goals[goalKey];
        const styleRows = Object.entries(MelodicLibrary.styles).map(([styKey, sty]) => {
          const id   = `mel-${this.selectedMelFamily}-${goalKey}-${styKey}-${diff}`;
          const done = ProgressStorage.isCompleted(id);
          return `<div class="practice-row${done ? ' done' : ''}" id="row-${id}">
            <span class="p-icon">${goal.icon}</span>
            <span class="p-name">${goal.label} · ${sty.label}</span>
            <button class="p-check${done ? ' checked' : ''}" onclick="App.toggleComplete('${id}')"
                    aria-label="${done ? 'Desmarcar' : 'Marcar completada'}">${done ? '&#10003;' : ''}</button>
            <button class="p-start" onclick="App.startMelodic('${id}')">&#9654; Practicar</button>
          </div>`;
        }).join('');
        return `<div class="goal-group">
          <p class="goal-label">${goal.icon} ${goal.label}
            <span class="goal-desc">${goal.desc}</span>
          </p>
          ${styleRows}
        </div>`;
      }).join('');

      return `<section class="level-section level-${diff}">
        <h3 class="level-head">
          <span>${diffLabel}</span>
          <span class="level-bars">${bars} compases</span>
        </h3>
        ${rows}
      </section>`;
    }).join('');

    const list = document.getElementById('mel-practice-list');
    if (list) list.innerHTML = html;
  },

  // ─── Generar práctica ────────────────────────────────────────────────────────

  startArpeggio(id) {
    const item = ArpeggioLibrary.manifest.find(p => p.id === id);
    if (!item) return;
    this.currentPracticeId = id;
    const session = SessionGenerator.generateArpeggio({
      family: item.family, pattern: item.pattern,
      style: item.style, difficulty: item.difficulty,
    });
    this.current = session;
    this.showSession();
    Player.load(session);
  },

  startMelodic(id) {
    const item = MelodicLibrary.manifest.find(p => p.id === id);
    if (!item) return;
    this.currentPracticeId = id;
    const session = SessionGenerator.generateMelodic({
      family: item.family, goal: item.goal,
      style: item.style, difficulty: item.difficulty,
    });
    this.current = session;
    this.showSession();
    Player.load(session);
  },

  startPractice(id) {
    const item = PracticeLibrary.manifest.find(p => p.id === id);
    if (!item) return;
    this.currentPracticeId = id;
    this.generate({
      family: item.family, pattern: item.pattern, style: item.style,
      difficulty: item.difficulty, length: item.length,
      bpm: PracticeLibrary.styles[item.style].bpm,
    });
  },

  generate(config) {
    this.current = SessionGenerator.generate(config);
    this.showSession();
    Player.load(this.current);
  },

  // ─── Pantalla de sesión ──────────────────────────────────────────────────────

  showSession() {
    const session = this.current;
    document.body.classList.add('player');
    document.getElementById('setup-screen').classList.remove('active');
    document.getElementById('player-screen').classList.add('active');
    document.getElementById('player-bar').hidden = false;

    const isMel = session.type === 'melodic';
    const isArp = session.type === 'arpeggio';
    let lib, fam, sty, diff;

    if (isMel) {
      lib  = MelodicLibrary;
      fam  = lib.families[session.config.family];
      sty  = lib.styles[session.config.style];
      diff = lib.difficulties[session.config.difficulty];
    } else if (isArp) {
      lib  = ArpeggioLibrary;
      fam  = lib.families[session.config.family];
      sty  = lib.styles[session.config.style];
      diff = lib.difficulties[session.config.difficulty];
    } else {
      lib  = PracticeLibrary;
      fam  = lib.families[session.config.family];
      sty  = lib.styles[session.config.style];
      diff = lib.difficulties[session.config.difficulty];
    }

    const pat = (!isMel) ? lib.patterns?.[session.config.pattern] : null;

    document.getElementById('session-focus').textContent = `Práctica · ${fam.label}`;
    document.getElementById('session-title').textContent = session.title;
    document.getElementById('session-meta').textContent =
      `${diff.label} · ${session.measures.length} compases · ${session.bpm} BPM`;
    document.getElementById('focus-help').textContent = session.cue;
    document.getElementById('focus-label').textContent = isMel
      ? `Técnica: ${session.goalDef?.label || ''}`
      : isArp
        ? `Arpegio: ${pat.label}`
        : `Foco: ${pat.label.toLowerCase()}`;

    // Acordes de la progresión
    document.getElementById('chord-progression').textContent =
      `Progresión: ${session.progression.join(' → ')}`;

    // Strip de secciones
    document.getElementById('section-strip').innerHTML = session.sections.map(s => `
      <button class="section-chip ${s.key === 'challenge' ? 'selected' : ''}" data-section="${s.key}"
              onclick="Player.selectSection('${s.key}')">
        <strong>${s.label}</strong><span>c. ${s.start + 1}–${s.end + 1}</span>
      </button>`).join('');

    document.getElementById('bar-section').textContent = 'Desafío seleccionado';

    // Mostrar el panel correcto según tipo de sesión
    document.getElementById('strum-panel').hidden = isArp || isMel;
    document.getElementById('arp-panel').hidden   = !isArp;
    document.getElementById('mel-panel').hidden   = !isMel;

    const challengeSection = session.sections.find(s => s.key === 'challenge');
    if (isMel) {
      this.renderMelPattern(challengeSection);
    } else if (isArp) {
      this.renderArpPattern(challengeSection);
    } else {
      this.renderStrumPattern(challengeSection);
    }

    document.getElementById('speed-range').value = '100';
    this.setSpeed(100);
    this._updateCompleteBtn();
  },

  // ─── Panel de patrón de rasgueo ──────────────────────────────────────────────

  renderStrumPattern(section) {
    if (!this.current || !section) return;
    const pattern = PracticeLibrary.patterns[this.current.config.pattern];
    const progression = this.current.progression;

    document.getElementById('pattern-section').textContent = section.label;
    document.getElementById('pattern-bars').textContent = `(c. ${section.start + 1}–${section.end + 1})`;
    document.getElementById('pattern-desc').textContent = pattern.desc;

    // Slots del patrón con etiqueta D/U/-/x
    const slotsHtml = pattern.slots.map((slot, i) => {
      const beat = i < 4 ? `${i + 1}` : `${i - 3}+`;
      const cls = slot === 'D' ? 'strum-d'
                : slot === 'U' ? 'strum-u'
                : slot === 'x' ? 'strum-x'
                : 'strum-rest';
      const tip = slot === 'D' ? 'Abajo' : slot === 'U' ? 'Arriba' : slot === 'x' ? 'Apagado' : 'Silencio';
      return `<span class="kick-slot ${cls}" title="${tip}">
        <span class="strum-symbol">${slot === '-' ? '·' : slot}</span>
        <span class="strum-beat">${beat}</span>
      </span>`;
    }).join('');

    document.getElementById('kick-slots-a').innerHTML = slotsHtml;

    // Mostrar acordes de la progresión debajo
    const chordsHtml = progression.map(chord => `
      <span class="chord-badge">${chord}</span>`).join(' → ');
    document.getElementById('progression-display').innerHTML = chordsHtml;
  },

  // ─── Panel de patrón de arpegio ──────────────────────────────────────────────

  renderArpPattern(section) {
    if (!this.current || !section) return;
    const pat = ArpeggioLibrary.patterns[this.current.config.pattern];
    if (!pat) return;

    document.getElementById('arp-section-label').textContent = section.label;
    document.getElementById('arp-bars').textContent = `(c. ${section.start + 1}–${section.end + 1})`;
    document.getElementById('arp-pattern-desc').textContent = pat.desc;

    // Colores por rol de dedo
    const roleClass = { p: 'arp-p', p2: 'arp-p2', i: 'arp-i', m: 'arp-m', a: 'arp-a' };
    const roleLabel = { p: 'p', p2: 'p₂', i: 'i', m: 'm', a: 'a' };
    const stringName = { p: '6-5', p2: '4-5', i: '3', m: '2', a: '1' };

    const slotsHtml = pat.sequence.map((role, idx) => {
      const beat = idx < 4 ? `${idx + 1}` : `${idx - 3}+`;
      return `<span class="arp-slot ${roleClass[role] || ''}">
        <span class="arp-finger">${roleLabel[role] || role}</span>
        <span class="arp-beat">${beat}</span>
      </span>`;
    }).join('');

    document.getElementById('arp-slots').innerHTML = slotsHtml;

    // Progresión de acordes
    const chordsHtml = this.current.progression.map(chord =>
      `<span class="chord-badge">${chord}</span>`).join(' → ');
    document.getElementById('arp-progression-display').innerHTML = chordsHtml;
  },

  // ─── Panel de técnica melódica ───────────────────────────────────────────────

  renderMelPattern(section) {
    if (!this.current || !section) return;
    const goal = this.current.goalDef;
    if (!goal) return;

    document.getElementById('mel-section-label').textContent = section.label;
    document.getElementById('mel-bars').textContent = `(c. ${section.start + 1}–${section.end + 1})`;
    document.getElementById('mel-goal-desc').textContent = goal.desc;

    // Técnica activa con descripción visual
    const techniqueMap = {
      open_h:        { sym: 'h',  color: 'mel-h',  tip: 'Hammer-on: pulsa sin re-pulsar la cuerda' },
      pulloff_lick:  { sym: 'p',  color: 'mel-p',  tip: 'Pull-off: tira la cuerda lateralmente' },
      combined:      { sym: 'h+p',color: 'mel-hp', tip: 'Encadena hammer-on y pull-off sin soltar la cuerda' },
      single:        { sym: '/',  color: 'mel-s',  tip: 'Slide: desliza el dedo sin despegarlo de la cuerda' },
      double_stop:   { sym: '//',  color: 'mel-s',  tip: 'Slide en dos cuerdas a la vez (terceras / sextas)' },
      position:      { sym: '→',  color: 'mel-s',  tip: 'Slide para cambiar de posición en el mástil' },
      diatonic:      { sym: '🎵', color: 'mel-n',  tip: 'Notas de paso dentro de la escala mayor o menor' },
      pentatonic:    { sym: '5',  color: 'mel-n',  tip: 'Notas de paso entre grados pentatónicos' },
      chromatic:     { sym: '♯♭', color: 'mel-n',  tip: 'Semitonos de acercamiento a la nota objetivo' },
      root_fifth:    { sym: 'R+5',color: 'mel-b',  tip: 'Alterna raíz y quinta en el bajo' },
      diatonic_line: { sym: '↗',  color: 'mel-b',  tip: 'Línea de bajo que camina por la escala' },
      chrom_approach:{ sym: '±1', color: 'mel-b',  tip: 'Un semitono antes de cada cambio de acorde' },
    };

    const goalKey = this.current.config.goal;
    const tech    = techniqueMap[goalKey] || { sym: '♩', color: 'mel-n', tip: goal.desc };

    document.getElementById('mel-pattern-info').innerHTML =
      `<div class="mel-tech-badge ${tech.color}">
        <span class="mel-tech-sym">${tech.sym}</span>
        <span class="mel-tech-tip">${tech.tip}</span>
      </div>`;

    // Progresión de acordes
    const chordsHtml = this.current.progression.map(chord =>
      `<span class="chord-badge">${chord}</span>`).join(' → ');
    document.getElementById('mel-progression-display').innerHTML = chordsHtml;
  },

  // ─── Progreso ─────────────────────────────────────────────────────────────────

  _allIds() {
    return [
      ...PracticeLibrary.manifest.map(p => p.id),
      ...ArpeggioLibrary.manifest.map(p => p.id),
      ...MelodicLibrary.manifest.map(p => p.id),
    ];
  },

  _updateProgressBadge() {
    const ids  = this._allIds();
    const done = ProgressStorage.countFor(ids);
    const el   = document.getElementById('progress-badge');
    if (el) el.textContent = `${done}/${ids.length}`;
  },

  toggleComplete(id) {
    const done = ProgressStorage.toggle(id);
    // Actualizar fila en la lista si está visible
    const row = document.getElementById(`row-${id}`);
    if (row) {
      row.classList.toggle('done', done);
      const btn = row.querySelector('.p-check');
      if (btn) {
        btn.classList.toggle('checked', done);
        btn.innerHTML = done ? '&#10003;' : '';
        btn.setAttribute('aria-label', done ? 'Desmarcar' : 'Marcar completada');
      }
    }
    this._updateProgressBadge();
    // Si es la sesión abierta, actualizar el botón del player
    if (id === this.currentPracticeId) this._updateCompleteBtn();
  },

  toggleCompleteSession() {
    if (!this.currentPracticeId) return;
    this.toggleComplete(this.currentPracticeId);
  },

  _updateCompleteBtn() {
    const done = ProgressStorage.isCompleted(this.currentPracticeId);
    const btn  = document.getElementById('complete-session-btn');
    if (!btn) return;
    btn.textContent = done ? '✓ Completada' : 'Completar';
    btn.classList.toggle('btn-completed', done);
  },

  // ─── Navegación ──────────────────────────────────────────────────────────────

  home() {
    Player.api?.stop();
    Player.looping = false;
    if (Player.api) { Player.api.isLooping = false; Player.api.playbackRange = null; }
    document.body.classList.remove('player');
    document.getElementById('setup-screen').classList.add('active');
    document.getElementById('player-screen').classList.remove('active');
    document.getElementById('player-bar').hidden = true;
    document.getElementById('speed-popover').hidden = true;
    this.renderPracticeList();
    this.renderFamilyGrid();
    this.renderMelFamilyGrid();
    this.renderMelPracticeList();
  },

  // ─── Velocidad ───────────────────────────────────────────────────────────────

  toggleSpeed() {
    const popover = document.getElementById('speed-popover');
    popover.hidden = !popover.hidden;
  },

  setSpeed(percent) {
    if (!this.current) return;
    const bpm = Math.round(this.current.bpm * Number(percent) / 100);
    const btn = document.getElementById('speed-btn');
    if (btn && btn.firstChild) btn.firstChild.textContent = `${percent}%`;
    const out = document.getElementById('speed-output');
    if (out) out.textContent = `${bpm} BPM · ${percent}%`;
    Player.setSpeed(percent);
  },

  // ─── Diagrama de acorde ───────────────────────────────────────────────────────

  showChordDiagram(chordKey) {
    const svg = ChordLibrary.buildSVG(chordKey);
    if (!svg) return;
    const sheet = document.getElementById('chord-diagram-sheet');
    const svgEl = document.getElementById('chord-diagram-svg');
    const nameEl = document.getElementById('chord-diagram-name');
    if (!sheet || !svgEl) return;
    svgEl.innerHTML = svg;
    if (nameEl) nameEl.textContent = chordKey;
    document.getElementById('chord-diagram-backdrop').classList.add('open');
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
  },

  closeChordDiagram() {
    document.getElementById('chord-diagram-backdrop').classList.remove('open');
    document.getElementById('chord-diagram-sheet').classList.remove('open');
    document.getElementById('chord-diagram-sheet').setAttribute('aria-hidden', 'true');
  },

  // ─── Toast ────────────────────────────────────────────────────────────────────

  notify(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  },
};

window.addEventListener('DOMContentLoaded', () => App.init());
