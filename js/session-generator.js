/**
 * GuitarFlow — Session Generator
 *
 * Genera una pieza musical completa en AlphaTex a partir de un config:
 *   { family, pattern, style, difficulty }
 *
 * Estructura de la pieza (5 secciones):
 *   Preparación  → 1 acorde, negras simples, calentamiento
 *   Construcción → progresión completa, patrón simplificado (downstrokes)
 *   Desafío      → patrón completo, cambios más frecuentes según dificultad
 *   Aplicación   → progresión + patrón completo en contexto fluido
 *   Cierre       → 1 acorde, negras, resolución armónica
 */

const SessionGenerator = {

  generate(config) {
    const family     = PracticeLibrary.families[config.family];
    const pattern    = PracticeLibrary.patterns[config.pattern];
    const style      = PracticeLibrary.styles[config.style];
    const difficulty = PracticeLibrary.difficulties[config.difficulty];
    const bars       = PracticeLibrary.lengths[config.length].bars;
    const bpm        = Math.round((Number(config.bpm) || style.bpm) * difficulty.bpmFactor);

    // Seleccionar progresión: cada patrón de rasgueo apunta a una variante
    // distinta dentro de la celda (estilo × dificultad), multiplicando la
    // variedad útil del catálogo. Si la celda tiene menos variantes que
    // patrones, se cicla con módulo.
    const progOptions  = family.progressions[config.style][config.difficulty];
    const patternKeys  = Object.keys(PracticeLibrary.patterns);
    const patternIndex = Math.max(0, patternKeys.indexOf(config.pattern));
    const progression  = progOptions[patternIndex % progOptions.length];

    const sections = this._sections(bars);
    const measures = [];

    sections.forEach(section => {
      for (let index = section.start; index <= section.end; index++) {
        const slots = this._measureSlots(section.key, index, progression, pattern, difficulty, config);
        measures.push({ index, section: section.key, sectionLabel: section.label, slots, focus: section.key === 'challenge' });
      }
    });

    const tex = this._toAlphaTex(measures, bpm);

    return {
      id: `practice-${Date.now()}`,
      config: { ...config },
      title: `${family.label} · ${style.label}`,
      bpm,
      family,
      pattern,
      style,
      difficulty,
      sections,
      measures,
      progression,
      cue: family.cue,
      feel: style.feel,
      tex,
    };
  },

  // ── Generación de sesión de ARPEGIO ──────────────────────────────────────

  generateArpeggio(config) {
    const famDef  = ArpeggioLibrary.families[config.family];
    const patDef  = ArpeggioLibrary.patterns[config.pattern];
    const styDef  = ArpeggioLibrary.styles[config.style];
    const diffDef = ArpeggioLibrary.difficulties[config.difficulty];
    const bpm     = Math.round(styDef.bpm * diffDef.bpmFactor);

    // Seleccionar progresión
    const progPool   = ArpeggioLibrary.progressions[config.family]?.[config.style]?.[config.difficulty] || [['Am']];
    const progression = progPool[0];

    const sections = this._sections(diffDef.length);
    const measures = [];

    sections.forEach(section => {
      for (let index = section.start; index <= section.end; index++) {
        const chord = this._arpChordAt(section, index, progression);
        measures.push({ index, section: section.key, sectionLabel: section.label, chord, focus: section.key === 'challenge' });
      }
    });

    const tex = this._toArpeggioTex(measures, config.pattern, bpm);

    return {
      id:         `arp-practice-${Date.now()}`,
      type:       'arpeggio',
      config:     { ...config },
      title:      `${famDef.label} · ${patDef.label}`,
      bpm,
      sections,
      measures,
      progression,
      cue:        styDef.feel,
      tex,
    };
  },

  // Asigna acorde a un compás según su sección en el arco de 5 partes
  _arpChordAt(section, barIndex, progression) {
    const len = progression.length;
    switch (section.key) {
      case 'intro':
        // Preparación: solo el primer acorde, sin cambios
        return progression[0];
      case 'develop': {
        // Construcción: los primeros 2 acordes de la progresión, cambian cada 2 compases
        const pos = Math.floor((barIndex - section.start) / 2) % Math.min(2, len);
        return progression[pos];
      }
      case 'challenge':
      case 'release':
        // Desafío y Aplicación: progresión completa, 1 acorde por compás
        return progression[(barIndex - section.start) % len];
      case 'outro':
        // Cierre: vuelve al primer acorde
        return progression[0];
      default:
        return progression[0];
    }
  },

  // Genera el AlphaTex completo para una sesión de arpegio
  _toArpeggioTex(measures, patternKey, bpm) {
    const header = [
      '\\title "GuitarFlow"',
      `\\tempo ${bpm}`,
      '\\instrument 25',
      '.',
    ].join('\n');

    const body = measures.map(m => this._arpMeasureToTex(m.chord, patternKey)).join('\n');
    return `${header}\n${body}`;
  },

  // Resuelve una secuencia de roles de dedo a notas AlphaTex reales
  _arpMeasureToTex(chordKey, patternKey) {
    const voicing = ChordLibrary.get(chordKey);
    const pattern = ArpeggioLibrary.patterns[patternKey];
    if (!voicing || !pattern) return 'r.2 r.2 |';

    const noteOnString = s => {
      const n = voicing.notes.find(note => note.s === s);
      return n ? `${n.f}.${n.s}` : null;
    };

    const resolveRole = role => {
      switch (role) {
        case 'p':  return noteOnString(voicing.bass);
        case 'p2': return noteOnString(voicing.bass2 ?? voicing.bass);
        case 'i':  return noteOnString(3);
        case 'm':  return noteOnString(2);
        case 'a':  return noteOnString(1);
        default:   return null;
      }
    };

    const notes = pattern.sequence.map(role => {
      const note = resolveRole(role);
      return note ? `${note}.${pattern.duration}` : `r.${pattern.duration}`;
    }).join(' ');

    return `${notes} |`;
  },

  // ── Generación de sesión MELÓDICA ────────────────────────────────────────

  generateMelodic(config) {
    const famDef  = MelodicLibrary.families[config.family];
    const goalDef = MelodicLibrary.goals[config.goal];
    const styDef  = MelodicLibrary.styles[config.style];
    const diffDef = MelodicLibrary.difficulties[config.difficulty];
    const bpm     = Math.round(styDef.bpm * diffDef.bpmFactor);

    const progPool    = MelodicLibrary.progressions[config.family]?.[config.style]?.[config.difficulty] || [['Am']];
    const progression = progPool[0];

    const sections = this._sections(diffDef.length);
    const measures  = [];

    sections.forEach(section => {
      for (let index = section.start; index <= section.end; index++) {
        measures.push({
          index,
          section:      section.key,
          sectionLabel: section.label,
          focus:        section.key === 'challenge',
        });
      }
    });

    const tex = this._toMelodicTex(measures, config.goal, bpm);

    return {
      id:         `mel-practice-${Date.now()}`,
      type:       'melodic',
      config:     { ...config },
      title:      `${famDef.label} · ${goalDef.label}`,
      bpm,
      sections,
      measures,
      progression,
      cue:        styDef.feel,
      goalDef,
      tex,
    };
  },

  _toMelodicTex(measures, goal, bpm) {
    const header = [
      '\\title "GuitarFlow"',
      `\\tempo ${bpm}`,
      '\\instrument 25',
      '.',
    ].join('\n');

    const body = measures.map(m => this._melMeasureToTex(m.section, m.index, goal)).join('\n');
    return `${header}\n${body}`;
  },

  _melMeasureToTex(section, barIndex, goal) {
    const p = this._melMeasures[goal];
    if (!p) return 'r.4 r.4 r.4 r.4 |';
    const alt = barIndex % 2 === 0;
    switch (section) {
      case 'intro':
      case 'outro':
        return p.intro;
      case 'develop':
        return alt ? p.basicA : p.basicB;
      case 'challenge':
        return alt ? p.advanced : p.basicA;
      case 'release':
        return alt ? p.basicA : p.basicB;
      default:
        return p.basicA;
    }
  },

  // Pre-composed AlphaTex measure patterns per goal.
  // Standard tuning. Strings: 1=high e, 2=B, 3=G, 4=D, 5=A, 6=low E
  //
  // ATENCIÓN — Sintaxis oficial de AlphaTex (alphatab.net/docs/alphatex/note-properties):
  //   • {h}   = hammer-on / pull-off. SE APLICA A LA NOTA FUENTE (no a la destino).
  //             La dirección hacia la siguiente nota en la MISMA cuerda determina
  //             si se dibuja como hammer-on (ascendente) o pull-off (descendente).
  //             NO existe {p} como propiedad — usar siempre {h}.
  //   • {sl}  = legato slide. Se aplica a la nota fuente; la siguiente nota en
  //             la misma cuerda es el destino del slide.
  //   • {ss}  = shift slide (alternativa visual al sl).
  //   • Dentro de chords (a b c) cada nota acepta sus propias propiedades:
  //             (5.1{sl} 5.2{sl}).4 (7.1 7.2).4 → slide en dos cuerdas a la vez.
  //
  // IMPORTANTE — La sintaxis `fret.string.duration{prop}` NO es válida cuando
  // se combina duration inline con {prop}. La forma correcta es:
  //     :duration fret.string{prop}   ← duration declarada a nivel de beat
  // Por eso cada barra empieza con `:4` o `:8` para fijar la duración.
  _melMeasures: {

    // ── Hammer-on desde cuerda al aire (Em/Am pentatónica caja 1) ─────────
    // Pares ascendentes 0→2 en cada cuerda. El {h} va en la nota fuente (0).
    open_h: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.6{h} 2.6 0.5{h} 2.5 0.4{h} 2.4 0.3{h} 2.3 |',
      basicB:   ':8 2.3 0.4 2.4 0.5 2.5 0.6 2.6 0.6 |',
      advanced: ':8 0.6{h} 2.6{h} 3.6 0.5{h} 2.5{h} 3.5 0.4{h} 2.4 |',
    },

    // ── Pull-offs descendiendo hacia la cuerda al aire ────────────────────
    // 2→0 en cada cuerda. {h} en la nota fuente (2); la dirección hace que
    // se dibuje como pull-off.
    pulloff_lick: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 2.3{h} 0.3 2.4{h} 0.4 2.5{h} 0.5 2.6{h} 0.6 |',
      basicB:   ':8 0.6 2.6 0.5 2.5 0.4 2.4 0.3 0.3 |',
      advanced: ':8 3.3{h} 2.3{h} 0.3 3.4{h} 2.4{h} 0.4 2.5{h} 0.5 |',
    },

    // ── Frases combinadas H+P ────────────────────────────────────────────
    // Cadenas en la misma cuerda: 0→2→3→2 (H, H, P) y similares.
    // Cada nota que NO sea la última de su cadena lleva {h}; la dirección
    // dicta si se renderiza como H o P.
    combined: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.6{h} 2.6{h} 3.6{h} 2.6 0.5{h} 2.5{h} 3.5{h} 2.5 |',
      basicB:   ':8 0.3{h} 2.3{h} 0.3 r 0.2{h} 2.2{h} 0.2 r |',
      advanced: ':8 0.6{h} 2.6{h} 3.6{h} 2.6{h} 0.6 0.5{h} 2.5{h} 0.5 |',
    },

    // ── Slide en una cuerda ({sl} = legato slide, dibuja línea inclinada) ─
    // El {sl} va en la nota fuente; la siguiente nota en la misma cuerda
    // es el destino del slide.
    single: {
      intro:    ':4 5.1 5.1 5.1 5.1 |',
      basicA:   ':8 5.1{sl} 7.1 5.1{sl} 7.1 5.2{sl} 7.2 5.2{sl} 7.2 |',
      basicB:   ':8 7.1{sl} 5.1 7.1{sl} 5.1 7.2{sl} 5.2 7.2{sl} 5.2 |',
      advanced: ':8 5.1{sl} 7.1 8.1{sl} 10.1 8.2{sl} 10.2 7.2{sl} 5.2 |',
    },

    // ── Doble cuerda — slide simultáneo en dos cuerdas ────────────────────
    // AlphaTex SÍ soporta {sl} dentro de chord brackets: cada nota dentro
    // del paréntesis lleva su propio {sl}, generando dos slides paralelos.
    double_stop: {
      intro:    ':4 (5.1 5.2) (5.1 5.2) (5.1 5.2) (5.1 5.2) |',
      basicA:   ':4 (5.1{sl} 5.2{sl}) (7.1 7.2) (5.2{sl} 5.3{sl}) (7.2 7.3) |',
      basicB:   ':4 (7.1{sl} 7.2{sl}) (5.1 5.2) (7.2{sl} 7.3{sl}) (5.2 5.3) |',
      advanced: ':8 (5.1{sl} 5.2{sl}) (7.1 7.2) (7.1{sl} 7.2{sl}) (9.1 9.2) (7.2{sl} 7.3{sl}) (9.2 9.3) r r |',
    },

    // ── Slide para cambio de posición en el mástil ────────────────────────
    // Slides marcados con {sl} en ambas direcciones del mástil.
    position: {
      intro:    ':4 0.3 0.3 0.3 0.3 |',
      basicA:   ':8 0.3 2.3 5.3{sl} 7.3 7.3{sl} 5.3 2.3 0.3 |',
      basicB:   ':8 0.2 3.2{sl} 5.2 7.2{sl} 8.2 7.2{sl} 5.2 3.2 |',
      advanced: ':8 0.1 3.1{sl} 5.1 7.1{sl} 8.1 7.1{sl} 5.1 3.1 |',
    },

    // ── Diatonic passing notes (G major scale across strings) ─────────────
    diatonic: {
      intro:    ':4 3.6 3.6 3.6 3.6 |',
      basicA:   ':8 3.6 5.6 2.5 3.5 0.4 2.4 0.3 2.3 |',
      basicB:   ':8 2.3 0.3 2.4 0.4 3.5 2.5 5.6 3.6 |',
      advanced: ':8 3.6 5.6 2.5 3.5 0.4 2.4 3.4 5.4 |',
    },

    // ── Pentatonic with passing notes (Am pentatonic box 1) ───────────────
    pentatonic: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.6 3.6 0.5 2.5 0.4 2.4 0.3 2.3 |',
      basicB:   ':8 2.3 0.3 2.4 0.4 2.5 0.5 3.6 0.6 |',
      advanced: ':8 0.6 3.6 0.5 2.5 0.4 2.4 3.4 0.3 |',
    },

    // ── Chromatic approach notes ───────────────────────────────────────────
    chromatic: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.6 1.6 2.6 3.6 0.5 1.5 2.5 3.5 |',
      basicB:   ':8 3.5 2.5 1.5 0.5 3.6 2.6 1.6 0.6 |',
      advanced: ':8 0.6 1.6 2.6 0.5 1.5 2.5 0.4 1.4 |',
    },

    // ── Root–fifth alternating bass (Am: A=0.5, E=0.6) ────────────────────
    root_fifth: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.5 0.6 0.5 0.6 0.5 0.6 0.5 0.6 |',
      basicB:   ':8 0.6 2.5 0.6 2.5 0.6 2.5 0.6 2.5 |',
      advanced: ':8 0.5 0.6 3.5 0.6 0.5 2.5 0.5 0.6 |',
    },

    // ── Diatonic walking bass line (G major / Am context) ─────────────────
    diatonic_line: {
      intro:    ':4 3.6 3.6 3.6 3.6 |',
      basicA:   ':8 3.6 5.6 2.5 3.5 5.5 7.5 0.4 2.4 |',
      basicB:   ':8 2.4 0.4 7.5 5.5 3.5 2.5 5.6 3.6 |',
      advanced: ':8 3.6 5.6 2.5 3.5 0.4 2.4 3.4 0.3 |',
    },

    // ── Chromatic approach before chord changes ────────────────────────────
    chrom_approach: {
      intro:    ':4 0.5 0.5 0.5 0.5 |',
      basicA:   ':8 0.5 2.5 3.5 2.5 0.5 3.6 2.6 0.5 |',
      basicB:   ':8 3.5 2.5 1.5 0.5 2.6 1.6 0.6 0.5 |',
      advanced: ':8 0.5 2.5 3.5 2.5 1.5 0.5 3.6 0.5 |',
    },
  },

  // ── Distribución de secciones ──────────────────────────────────────────────

  _sections(total) {
    const sizes = total === 16 ? [2,  4,  4,  4,  2]
                : total === 24 ? [4,  6,  6,  6,  2]
                : total === 32 ? [4,  8, 10,  8,  2]
                : total === 40 ? [4, 12,  8, 12,  4]
                :                [8, 16, 12, 16,  4];
    const definitions = [
      ['intro',     'Preparación'],
      ['develop',   'Construcción'],
      ['challenge', 'Desafío'],
      ['release',   'Aplicación'],
      ['outro',     'Cierre'],
    ];
    let start = 0;
    return definitions.map(([key, label], i) => {
      const section = { key, label, start, end: start + sizes[i] - 1 };
      start += sizes[i];
      return section;
    });
  },

  // ── Slots de un compás según sección ──────────────────────────────────────

  _measureSlots(sectionKey, barIndex, progression, pattern, difficulty, config) {
    switch (sectionKey) {

      case 'intro': {
        // Preparación: un acorde tónica, negras simples
        const tonicChord = progression[0];
        return this._buildSlots(tonicChord, tonicChord, PracticeLibrary.patterns.quarters, false);
      }

      case 'develop': {
        // Construcción: progresión completa, solo downstrokes
        const chord = this._chordAt(barIndex, progression, 1);
        return this._buildSlots(chord, chord, PracticeLibrary.patterns.quarters, false);
      }

      case 'challenge': {
        // Desafío: patrón completo, cambios frecuentes en avanzado/intermedio
        const chordsPerBar = difficulty.challengeChordsPerBar;
        const chordA = this._chordAt(barIndex * chordsPerBar, progression, chordsPerBar);
        const chordB = chordsPerBar > 1
          ? this._chordAt(barIndex * chordsPerBar + 1, progression, chordsPerBar)
          : chordA;
        return this._buildSlots(chordA, chordB, pattern, chordsPerBar > 1);
      }

      case 'release': {
        // Aplicación: patrón completo, progresión fluida
        const chord = this._chordAt(barIndex, progression, 1);
        return this._buildSlots(chord, chord, pattern, false);
      }

      case 'outro': {
        // Cierre: acorde tónica, negras, resolución
        const tonicChord = progression[0];
        return this._buildSlots(tonicChord, tonicChord, PracticeLibrary.patterns.quarters, false);
      }

      default:
        return this._buildSlots(progression[0], progression[0], PracticeLibrary.patterns.quarters, false);
    }
  },

  // ── Obtener acorde según posición en la progresión ─────────────────────────

  _chordAt(barIndex, progression, step) {
    return progression[barIndex % progression.length];
  },

  // ── Construir slots de un compás ──────────────────────────────────────────
  // chordA: primera mitad del compás, chordB: segunda mitad (si split=true)

  _buildSlots(chordA, chordB, pattern, split) {
    return pattern.slots.map((slot, i) => {
      const chord = (split && i >= 4) ? chordB : chordA;
      return { type: slot, chord };
    });
  },

  // ── Generar AlphaTex completo ──────────────────────────────────────────────

  _toAlphaTex(measures, bpm) {
    const header = [
      '\\title "GuitarFlow"',
      `\\tempo ${bpm}`,
      '\\instrument 25',  // Acoustic Steel Guitar (GM)
      '.',
    ].join('\n');

    const body = measures.map(measure => {
      const notes = this._measureToTex(measure.slots);
      return notes;
    }).join('\n');

    return `${header}\n${body}`;
  },

  // ── Convertir slots de un compás a AlphaTex ────────────────────────────────

  _measureToTex(slots) {
    const parts = slots.map(slot => {
      if (slot.type === '-') {
        // Silencio de corchea
        return 'r.8';
      }
      if (slot.type === 'x') {
        // Golpe apagado (chuck): usamos una nota muda con deadnote
        return ChordLibrary.toAlphaTex(slot.chord, '8') + '{dd}';
      }
      if (slot.type === 'U') {
        // Rasgueo arriba: mismo acorde pero marcado como upstroke
        return ChordLibrary.toAlphaTex(slot.chord, '8') + '{su}';
      }
      // 'D': rasgueo normal hacia abajo
      return ChordLibrary.toAlphaTex(slot.chord, '8');
    });

    return parts.join(' ') + ' |';
  },

};
