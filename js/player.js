/**
 * GuitarFlow — Player
 * Adaptado de DrumFlow. Gestiona AlphaTab, reproducción, loop y secciones.
 */
const Player = {
  api: null,
  score: null,
  session: null,
  playing: false,
  metronome: false,
  looping: false,
  selectedSection: null,
  measureBounds: [],
  cursorObserver: null,
  clefObserver: null,
  _loadTimer: null,

  init() {
    const notation = document.getElementById('notation');
    const notationElements = new Map();
    if (alphaTab.NotationElement) {
      // Ocultar metadatos de la partitura
      ['ScoreTitle', 'ScoreSubTitle', 'ScoreArtist', 'ScoreAlbum', 'TrackNames'].forEach(name => {
        if (alphaTab.NotationElement[name] !== undefined) {
          notationElements.set(alphaTab.NotationElement[name], false);
        }
      });
      // Desactivar TODOS los elementos de clef/guitartab a nivel de layout
      // (esto colapsa el espacio reservado, no solo lo oculta visualmente)
      Object.entries(alphaTab.NotationElement).forEach(([k, v]) => {
        if (k.toLowerCase().includes('clef') || k.toLowerCase().includes('guitartab')) {
          notationElements.set(v, false);
        }
      });
    }
    const settings = {
      core: { engine: 'svg', logLevel: alphaTab.LogLevel.None },
      display: {
        layoutMode: alphaTab.LayoutMode.Page,
        staveProfile: alphaTab.StaveProfile.Tab,
        scale: 1,
        stretchForce: 0.8,
        padding: [28, 8, 10, 8],
        firstStaffPaddingLeft: 0,
        staffPaddingLeft: 0,
        resources: {
          staffLineColor: '#c8d1ce',
          barSeparatorColor: '#b7c3bf',
          barNumberColor: '#8b9692',
        },
      },
      player: {
        enablePlayer: true,
        enableCursor: true,
        soundFont: 'https://cdn.jsdelivr.net/npm/@coderline/alphatab@latest/dist/soundfont/sonivox.sf2',
        scrollMode: alphaTab.ScrollMode.Continuous,
        scrollOffsetY: -86,
      },
      notation: { elements: notationElements },
    };
    this.api = new alphaTab.AlphaTabApi(notation, settings);
    this._collapseTabClefSpacing();
    this.api.scoreLoaded.on(score => { this.score = score; });
    this.api.renderFinished.on(() => {
      clearTimeout(this._loadTimer);
      this._hideLoadingOverlay();
      this._hideTabClef();
      setTimeout(() => {
        this._buildMeasureBounds();
        this._renderSectionOverlay();
        this._renderChordLabels();
        this._styleCursor();
        this._applySectionLoop();
      }, 80);
    });
    // Ocultar overlay si AlphaTab reporta un error de parseo / score
    if (this.api.error) {
      this.api.error.on(() => { clearTimeout(this._loadTimer); this._hideLoadingOverlay('Error al generar tablatura'); });
    }
    if (this.api.scoreError) {
      this.api.scoreError.on(() => { clearTimeout(this._loadTimer); this._hideLoadingOverlay('Error al generar tablatura'); });
    }
    this.api.playerStateChanged.on(args => {
      this.playing = args.state === alphaTab.synth.PlayerState.Playing;
      document.getElementById('play-btn').innerHTML = this.playing ? '&#10074;&#10074;' : '&#9654;';
    });
    this._styleCursor();
  },

  load(session) {
    this.session = session;
    this.looping = false;
    this.selectedSection = session.sections.find(s => s.key === 'challenge');
    this.measureBounds = [];
    document.getElementById('section-overlay').innerHTML = '';
    document.getElementById('loop-btn').classList.remove('active');
    const loadingEl = document.getElementById('notation-loading');
    if (loadingEl) { loadingEl.hidden = false; loadingEl.textContent = 'Generando tablatura...'; }
    this.api.isLooping = false;
    this.api.playbackRange = null;
    // Timeout de seguridad: si renderFinished no dispara en 12s, ocultar overlay
    clearTimeout(this._loadTimer);
    this._loadTimer = setTimeout(() => this._hideLoadingOverlay(), 12000);
    this.api.tex(session.tex);
    // Resaltar sección Desafío por defecto
    document.querySelectorAll('.section-chip').forEach(btn =>
      btn.classList.toggle('selected', btn.dataset.section === 'challenge')
    );
    this._updateBarLabel();
  },

  _hideLoadingOverlay(msg) {
    const el = document.getElementById('notation-loading');
    if (!el) return;
    if (msg) { el.textContent = msg; setTimeout(() => { el.hidden = true; }, 2500); }
    else { el.hidden = true; }
  },

  togglePlay() { this.api?.playPause(); },

  toggleMetronome() {
    this.metronome = !this.metronome;
    if (this.api) this.api.metronomeVolume = this.metronome ? 1 : 0;
    document.getElementById('metronome-btn').classList.toggle('active', this.metronome);
  },

  toggleSectionLoop() {
    this.looping = !this.looping;
    if (this.api) this.api.isLooping = this.looping;
    document.getElementById('loop-btn').classList.toggle('active', this.looping);
    this._applySectionLoop();
    this._updateBarLabel();
  },

  selectSection(key) {
    this.selectedSection = this.session?.sections.find(s => s.key === key) || null;
    document.querySelectorAll('.section-chip').forEach(btn =>
      btn.classList.toggle('selected', btn.dataset.section === key)
    );
    this._updateBarLabel();
    this._renderSectionOverlay();
    this.scrollToSection();
    this._applySectionLoop();
  },

  setSpeed(percent) {
    if (this.api) this.api.playbackSpeed = Number(percent) / 100;
  },

  scrollToSection() {
    if (!this.selectedSection || !this.measureBounds.length) return;
    const bound = this.measureBounds.find(m => m.index === this.selectedSection.start);
    const notation = document.getElementById('notation');
    const header = document.querySelector('.app-header');
    if (!bound || !notation) return;
    const headerOffset = (header?.getBoundingClientRect().height || 0) + 18;
    const top = notation.getBoundingClientRect().top + window.scrollY + bound.y - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  },

  _updateBarLabel() {
    const label = this.selectedSection ? this.selectedSection.label : 'Sesión completa';
    const el = document.getElementById('bar-section');
    if (el) el.textContent = this.looping ? `Loop: ${label}` : label;
  },

  _buildMeasureBounds() {
    const lookup = this.api?.renderer?.boundsLookup;
    const systems = lookup?.staffSystems || lookup?.staveGroupBounds || [];
    const measures = new Map();
    systems.forEach(system => {
      (system.bars || []).forEach(masterBounds => {
        const index = masterBounds.index ?? masterBounds.masterBar?.index ?? masterBounds.masterBar?.Index;
        const visual = masterBounds.visualBounds || masterBounds.lineAlignedBounds || masterBounds.realBounds;
        if (index == null || !visual || measures.has(index)) return;
        measures.set(index, {
          index,
          x: visual.x || 0,
          y: visual.y || 0,
          w: visual.w || visual.width || 0,
          h: visual.h || visual.height || 0,
        });
      });
    });
    this.measureBounds = [...measures.values()].sort((a, b) => a.index - b.index);
  },

  _renderSectionOverlay() {
    const overlay = document.getElementById('section-overlay');
    const notation = document.getElementById('notation');
    if (!overlay || !notation) return;
    overlay.innerHTML = '';
    overlay.style.height = `${notation.offsetHeight}px`;
    if (!this.selectedSection || !this.measureBounds.length) return;
    const chosen = this.measureBounds.filter(m =>
      m.index >= this.selectedSection.start && m.index <= this.selectedSection.end
    );
    const isChallenge = this.selectedSection.key === 'challenge';
    chosen.forEach((bound, pos) => {
      const div = document.createElement('div');
      let extra = '';
      if (isChallenge) extra = bound.index % 2 === 0 ? ' challenge-a' : ' challenge-b';
      div.className = `section-highlight${pos === 0 ? ' first' : ''}${extra}`;
      div.dataset.label = pos === 0 ? this.selectedSection.label : '';
      div.style.cssText = `left:${bound.x}px;top:${bound.y}px;width:${bound.w}px;height:${bound.h}px`;
      overlay.appendChild(div);
    });
  },

  _styleCursor() {
    const notation = document.getElementById('notation');
    if (!notation) return;
    const apply = () => {
      notation.querySelectorAll('.at-cursor-beat, [class*="cursor-beat"]').forEach(el => {
        el.style.setProperty('background-color', 'rgba(0,180,120,.9)', 'important');
        el.style.setProperty('min-width', '4px', 'important');
      });
      notation.querySelectorAll('.at-cursor-bar, [class*="cursor-bar"]').forEach(el => {
        el.style.setProperty('background-color', 'rgba(0,180,120,.08)', 'important');
      });
    };
    apply();
    if (!this.cursorObserver) {
      this.cursorObserver = new MutationObserver(apply);
      this.cursorObserver.observe(notation, { childList: true, subtree: true });
    }
  },

  _applySectionLoop() {
    if (!this.api || !this.score || !this.looping || !this.selectedSection) {
      if (this.api && !this.looping) this.api.playbackRange = null;
      return;
    }
    const bars = this.score.masterBars;
    const startBar = bars[this.selectedSection.start];
    const nextBar  = bars[this.selectedSection.end + 1];
    const endBar   = bars[this.selectedSection.end];
    if (!startBar || !endBar) return;
    const endTick = nextBar
      ? nextBar.start
      : endBar.start + Math.round(960 * 4 * (endBar.timeSignatureNumerator || 4) / (endBar.timeSignatureDenominator || 4));
    this.api.playbackRange = { startTick: startBar.start, endTick };
  },

  // ── Colapsar el espacio reservado para el clef TAB antes del primer compás ──

  _collapseTabClefSpacing() {
    try {
      const metrics = this.api?.settings?.display?.resources?.engravingSettings;
      const gClef   = alphaTab.model?.MusicFontSymbol?.GClef;
      if (metrics?.glyphWidths?.set && gClef !== undefined) {
        metrics.glyphWidths.set(gClef, 0);
      }
    } catch (_) {}
  },

  // ── Ocultar el clef "TAB" que AlphaTab renderiza al inicio de cada línea ──

  _hideTabClef() {
    const notation = document.getElementById('notation');
    if (!notation) return;
    const hide = () => {
      notation.querySelectorAll('svg').forEach(svg => {
        svg.querySelectorAll('g.at > text, g > text').forEach(text => {
          const cp = text.textContent?.codePointAt(0);
          // Glifos del clef TAB: 0xE06D y 0xE06E (SMuFL)
          if (![0xE06D, 0xE06E].includes(cp)) return;
          const group = text.parentElement;
          if (!group || group.dataset.gfTabClefHidden) return;
          group.style.visibility = 'hidden';
          group.dataset.gfTabClefHidden = '1';
        });
      });
    };
    hide();
    setTimeout(hide, 300);
    setTimeout(hide, 900);
    if (!this.clefObserver) {
      let pending = null;
      this.clefObserver = new MutationObserver(() => {
        clearTimeout(pending);
        pending = setTimeout(hide, 120);
      });
      this.clefObserver.observe(notation, { childList: true, subtree: true });
    }
  },

  // ── Renderizar etiquetas de acorde sobre cada compás ──────────────────────
  // Pinta UN badge por CADA cambio de acorde dentro del compás, posicionado
  // proporcionalmente. Crítico en Desafío con chordsPerBar=2: si el badge
  // sólo muestra el primer acorde, el alumno no ve la cejilla que ENTRA en
  // la segunda mitad del compás (p.ej. "Am+F" se veía sólo como "Am").

  _renderChordLabels() {
    const overlay = document.getElementById('chord-labels-overlay');
    const notation = document.getElementById('notation');
    if (!overlay || !notation || !this.session || !this.measureBounds.length) return;

    overlay.innerHTML = '';
    overlay.style.height = `${notation.offsetHeight}px`;

    this.measureBounds.forEach(bound => {
      const segments = this._chordSegmentsForMeasure(bound.index);
      segments.forEach(seg => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chord-label-btn';
        btn.textContent = seg.chord;

        // Posición horizontal: borde izquierdo del compás + fracción del
        // ancho donde empieza este segmento.
        const xOffset = Math.round(seg.startFrac * bound.w);
        btn.style.left = `${bound.x + xOffset + 2}px`;
        btn.style.top  = `${bound.y - 18}px`;

        btn.setAttribute('aria-label', `Ver diagrama de ${seg.chord}`);
        btn.addEventListener('click', e => {
          e.stopPropagation();
          if (typeof App !== 'undefined') App.showChordDiagram(seg.chord);
        });
        overlay.appendChild(btn);
      });
    });
  },

  // Devuelve los segmentos de acorde de un compás:
  //   [{ chord: 'C', startFrac: 0 }, { chord: 'G', startFrac: 0.5 }]
  // donde startFrac es la posición proporcional dentro del compás (0..1).
  //
  // — Sesión de arpegio: measure.chord (un solo segmento).
  // — Sesión de rasgueo: detecta transiciones leyendo measure.slots.
  // — Sesión melódica: sin acordes (devuelve vacío).
  _chordSegmentsForMeasure(index) {
    const measure = this.session?.measures?.[index];
    if (!measure) return [];
    if (measure.chord) return [{ chord: measure.chord, startFrac: 0 }];

    const slots = measure.slots || [];
    if (!slots.length) return [];

    const segments = [];
    let lastChord = null;
    slots.forEach((slot, i) => {
      if (!slot.chord) return;
      if (slot.chord !== lastChord) {
        segments.push({ chord: slot.chord, startFrac: i / slots.length });
        lastChord = slot.chord;
      }
    });
    return segments;
  },

  // Compat: alias por si algún otro punto del código lo llama.
  _chordForMeasure(index) {
    return this._chordSegmentsForMeasure(index)[0]?.chord || null;
  },
};
