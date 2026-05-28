/**
 * GuitarFlow — Chord Library
 *
 * Voicings de acordes para guitarra acústica estándar (EADGBe).
 * Formato por cuerda: { s: número de cuerda (1=aguda e, 6=grave E), f: traste }
 * muted: array de números de cuerda que NO se tocan.
 *
 * toAlphaTex() genera el fragmento de notas para AlphaTex:
 *   fret.string, ej: "0.1 1.2 0.2 2.3 2.4 0.5 x.6"
 * En AlphaTex las cuerdas se numeran 1 (más aguda) a 6 (más grave).
 */

const ChordLibrary = {

  voicings: {

    // ── ACORDES ABIERTOS BÁSICOS ─────────────────────────────────────────────

    Am: {
      label: 'Am',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 1 }, // B  traste 1
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 0 }, // A  abierta
      ],
      muted: [6],
      bass: 5, bass2: 4,  // pulgar: A → D
    },

    Em: {
      label: 'Em',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 0 }, // B  abierta
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 2 }, // A  traste 2
        { s: 6, f: 0 }, // E  abierta
      ],
      muted: [],
      bass: 6, bass2: 5,  // pulgar: E → A
    },

    C: {
      label: 'C',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 1 }, // B  traste 1
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 3 }, // A  traste 3
      ],
      muted: [6],
      bass: 5, bass2: 4,  // pulgar: A → D
    },

    G: {
      label: 'G',
      notes: [
        { s: 1, f: 3 }, // e  traste 3
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 0 }, // D  abierta
        { s: 5, f: 2 }, // A  traste 2
        { s: 6, f: 3 }, // E  traste 3
      ],
      muted: [],
      bass: 6, bass2: 4,  // pulgar: E → D (salta la A, clásico del G)
    },

    Dm: {
      label: 'Dm',
      notes: [
        { s: 1, f: 1 }, // e  traste 1
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 0 }, // D  abierta
      ],
      muted: [5, 6],
      bass: 4, bass2: 3,  // pulgar: D → G
    },

    E: {
      label: 'E',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 0 }, // B  abierta
        { s: 3, f: 1 }, // G  traste 1
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 2 }, // A  traste 2
        { s: 6, f: 0 }, // E  abierta
      ],
      muted: [],
      bass: 6, bass2: 5,  // pulgar: E → A
    },

    // ── FAMILIA WORSHIP (dedos 3-4 fijos en G-D) ────────────────────────────

    Cadd9: {
      label: 'Cadd9',
      notes: [
        { s: 1, f: 3 }, // e  traste 3
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 3 }, // A  traste 3
      ],
      muted: [6],
      bass: 5, bass2: 4,  // pulgar: A → D
    },

    Em7: {
      label: 'Em7',
      notes: [
        { s: 1, f: 3 }, // e  traste 3
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 2 }, // A  traste 2
        { s: 6, f: 0 }, // E  abierta
      ],
      muted: [],
      bass: 6, bass2: 5,  // pulgar: E → A
    },

    Dsus2: {
      label: 'Dsus2',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 0 }, // D  abierta
      ],
      muted: [5, 6],
      bass: 4, bass2: 3,  // pulgar: D → G
    },

    D: {
      label: 'D',
      notes: [
        { s: 1, f: 2 }, // e  traste 2
        { s: 2, f: 3 }, // B  traste 3
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 0 }, // D  abierta
      ],
      muted: [5, 6],
      bass: 4, bass2: 3,  // pulgar: D → G
    },

    // ── FAMILIA MENOR / ADORACIÓN HEBREA ────────────────────────────────────

    Am7: {
      label: 'Am7',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 1 }, // B  traste 1
        { s: 3, f: 0 }, // G  abierta
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 0 }, // A  abierta
      ],
      muted: [6],
      bass: 5, bass2: 4,  // pulgar: A → D
    },

    F: {
      label: 'F',
      // Barre en traste 1; voicing simplificado con 4 cuerdas para nivel básico
      notes: [
        { s: 1, f: 1 }, // e  traste 1 (cejilla)
        { s: 2, f: 1 }, // B  traste 1 (cejilla)
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 3 }, // D  traste 3
        { s: 5, f: 3 }, // A  traste 3
        { s: 6, f: 1 }, // E  traste 1 (cejilla)
      ],
      muted: [],
      isBarre: true,
      barreFret: 1,
      bass: 6, bass2: 5,  // pulgar: E → A
    },

    // ── ACORDES EXTRA (usados en progresiones) ──────────────────────────────

    A: {
      label: 'A',
      notes: [
        { s: 1, f: 0 }, // e  abierta
        { s: 2, f: 2 }, // B  traste 2
        { s: 3, f: 2 }, // G  traste 2
        { s: 4, f: 2 }, // D  traste 2
        { s: 5, f: 0 }, // A  abierta
      ],
      muted: [6],
      bass: 5, bass2: 4,  // pulgar: A → D
    },

    // ── CEJILLAS — E-shape (raíz en cuerda 6, cejilla mismo traste) ──────────

    'F#': {
      label: 'F#',
      // E-shape con cejilla en traste 2
      notes: [
        { s: 1, f: 2 }, // e — cejilla
        { s: 2, f: 2 }, // B — cejilla
        { s: 3, f: 3 }, // G
        { s: 4, f: 4 }, // D
        { s: 5, f: 4 }, // A
        { s: 6, f: 2 }, // E — cejilla
      ],
      muted: [],
      isBarre: true,
      barreFret: 2,
      barreFromString: 6,  // cejilla cubre cuerdas 1-6
      barreToString: 1,
      bass: 6, bass2: 5,
    },

    // ── CEJILLAS — Em-shape (raíz en cuerda 6, cejilla mismo traste) ────────

    Fm: {
      label: 'Fm',
      // Em-shape con cejilla en traste 1
      notes: [
        { s: 1, f: 1 }, // e — cejilla
        { s: 2, f: 1 }, // B — cejilla
        { s: 3, f: 1 }, // G — cejilla
        { s: 4, f: 3 }, // D
        { s: 5, f: 3 }, // A
        { s: 6, f: 1 }, // E — cejilla
      ],
      muted: [],
      isBarre: true,
      barreFret: 1,
      barreFromString: 6, barreToString: 1,
      bass: 6, bass2: 5,
    },

    'F#m': {
      label: 'F#m',
      // Em-shape con cejilla en traste 2
      notes: [
        { s: 1, f: 2 }, { s: 2, f: 2 }, { s: 3, f: 2 },
        { s: 4, f: 4 }, { s: 5, f: 4 }, { s: 6, f: 2 },
      ],
      muted: [],
      isBarre: true, barreFret: 2,
      barreFromString: 6, barreToString: 1,
      bass: 6, bass2: 5,
    },

    Gm: {
      label: 'Gm',
      // Em-shape con cejilla en traste 3
      notes: [
        { s: 1, f: 3 }, { s: 2, f: 3 }, { s: 3, f: 3 },
        { s: 4, f: 5 }, { s: 5, f: 5 }, { s: 6, f: 3 },
      ],
      muted: [],
      isBarre: true, barreFret: 3,
      barreFromString: 6, barreToString: 1,
      bass: 6, bass2: 5,
    },

    // ── CEJILLAS — A-shape (raíz en cuerda 5, cejilla en cuerdas 1-5) ───────

    B: {
      label: 'B',
      // A-shape con cejilla en traste 2; cuerda 6 silenciada
      notes: [
        { s: 1, f: 2 }, // e — cejilla
        { s: 2, f: 4 }, // B
        { s: 3, f: 4 }, // G
        { s: 4, f: 4 }, // D
        { s: 5, f: 2 }, // A — cejilla
      ],
      muted: [6],
      isBarre: true, barreFret: 2,
      barreFromString: 5, barreToString: 1,
      bass: 5, bass2: 4,
    },

    Bb: {
      label: 'Bb',
      // A-shape con cejilla en traste 1
      notes: [
        { s: 1, f: 1 },
        { s: 2, f: 3 }, { s: 3, f: 3 }, { s: 4, f: 3 },
        { s: 5, f: 1 },
      ],
      muted: [6],
      isBarre: true, barreFret: 1,
      barreFromString: 5, barreToString: 1,
      bass: 5, bass2: 4,
    },

    // ── CEJILLAS — Am-shape (raíz en cuerda 5, cejilla en cuerdas 1-5) ──────

    Bm: {
      label: 'Bm',
      // Am-shape con cejilla en traste 2
      notes: [
        { s: 1, f: 2 }, // e — cejilla
        { s: 2, f: 3 }, // B
        { s: 3, f: 4 }, // G
        { s: 4, f: 4 }, // D
        { s: 5, f: 2 }, // A — cejilla
      ],
      muted: [6],
      isBarre: true, barreFret: 2,
      barreFromString: 5, barreToString: 1,
      bass: 5, bass2: 4,
    },

    Cm: {
      label: 'Cm',
      // Am-shape con cejilla en traste 3
      notes: [
        { s: 1, f: 3 }, { s: 2, f: 4 }, { s: 3, f: 5 },
        { s: 4, f: 5 }, { s: 5, f: 3 },
      ],
      muted: [6],
      isBarre: true, barreFret: 3,
      barreFromString: 5, barreToString: 1,
      bass: 5, bass2: 4,
    },

    'C#m': {
      label: 'C#m',
      // Am-shape con cejilla en traste 4
      notes: [
        { s: 1, f: 4 }, { s: 2, f: 5 }, { s: 3, f: 6 },
        { s: 4, f: 6 }, { s: 5, f: 4 },
      ],
      muted: [6],
      isBarre: true, barreFret: 4,
      barreFromString: 5, barreToString: 1,
      bass: 5, bass2: 4,
    },

  },

  // ── API pública ────────────────────────────────────────────────────────────

  /**
   * Genera el fragmento de notas AlphaTex para un acorde.
   * Si isRest=true devuelve un silencio de corchea.
   * duration: 'h' (negra/quarter en AlphaTex) o 'e' (corchea/eighth).
   *
   * AlphaTex: las cuerdas se numeran 1=más aguda (e) ... 6=más grave (E).
   * Formato nota: fret.string  ej: 2.3 = traste 2, cuerda G
   * Acorde: varias notas entre paréntesis: (0.1 1.2 0.3)
   */
  toAlphaTex(chordKey, duration = 'e', isRest = false) {
    if (isRest) return `r.${duration}`;

    const chord = this.voicings[chordKey];
    if (!chord) return `r.${duration}`;

    const noteParts = chord.notes.map(n => `${n.f}.${n.s}`).join(' ');
    return `(${noteParts}).${duration}`;
  },

  /**
   * Devuelve el voicing completo de un acorde.
   */
  get(key) {
    return this.voicings[key] || null;
  },

  /**
   * Lista de claves de acordes disponibles.
   */
  keys() {
    return Object.keys(this.voicings);
  },

  /**
   * Genera un SVG de diagrama de acorde (caja de 6 cuerdas × 4 trastes).
   * Layout: izquierda = cuerda E (6), derecha = cuerda e (1).
   * Muestra: cejilla/nut, líneas de trastes, puntos de dedo, X/O sobre la cejilla.
   */
  buildSVG(key) {
    const chord = this.voicings[key];
    if (!chord) return '';

    // ── Dimensiones ────────────────────────────────────────────────────────
    const W = 116, H = 136;
    const padL = 18, padR = 18, padT = 38, padB = 10;
    const NUM_STRINGS = 6, NUM_FRETS = 4;
    const strSp  = (W - padL - padR) / (NUM_STRINGS - 1); // px entre cuerdas
    const fretSp = (H - padT - padB) / NUM_FRETS;         // px entre trastes

    // ── Traste de inicio del diagrama ──────────────────────────────────────
    // Para acordes abiertos: viewStart = 1 (mostramos la cejuela / nut).
    // Para cejillas en posiciones altas (B en traste 2, C#m en traste 4...):
    // desplazamos la ventana del diagrama para que todas las notas quepan
    // en los 4 trastes visibles y mostramos "Nfr" en lugar del nut.
    const frettedNotes = chord.notes.filter(n => n.f > 0);
    const minFret = frettedNotes.length ? Math.min(...frettedNotes.map(n => n.f)) : 1;
    const maxFret = frettedNotes.length ? Math.max(...frettedNotes.map(n => n.f)) : 0;
    // Si el acorde NO usa traste 1, deslizamos la ventana al traste más bajo
    // (típico para Bm en 2, Cm en 3, C#m en 4, etc.).
    const viewStart = (minFret >= 2 && maxFret - minFret < NUM_FRETS) ? minFret : 1;
    const showNut   = viewStart === 1;

    // ── Helper: coordenada X de una cuerda (s=1→derecha, s=6→izquierda) ──
    const sx = s => padL + (NUM_STRINGS - s) * strSp;
    // ── Helper: coordenada Y del centro de un traste ──────────────────────
    const fy = f => padT + (f - viewStart + 0.5) * fretSp;

    const parts = [];

    // Fondo blanco
    parts.push(`<rect width="${W}" height="${H}" fill="white" rx="8"/>`);

    // Nombre del acorde arriba
    parts.push(`<text x="${W / 2}" y="17" text-anchor="middle"
      font-family="system-ui,-apple-system,sans-serif" font-size="13" font-weight="800"
      fill="#141b19">${chord.label}</text>`);

    // Nut (barra gruesa) o número de traste
    if (showNut) {
      parts.push(`<rect x="${padL - 1}" y="${padT - 4}" width="${W - padL - padR + 2}" height="5"
        fill="#141b19" rx="2"/>`);
    } else {
      parts.push(`<text x="${padL - 6}" y="${padT + fretSp * 0.6}" text-anchor="end"
        font-family="system-ui" font-size="9" fill="#68726f">${viewStart}fr</text>`);
    }

    // Líneas de traste
    for (let f = 0; f <= NUM_FRETS; f++) {
      const y = padT + f * fretSp;
      parts.push(`<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
        stroke="#c8d1ce" stroke-width="1"/>`);
    }

    // Líneas de cuerda
    for (let s = 1; s <= NUM_STRINGS; s++) {
      const x = sx(s);
      parts.push(`<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + NUM_FRETS * fretSp}"
        stroke="#c8d1ce" stroke-width="1"/>`);
    }

    // Indicadores sobre la cejilla (O = abierta, X = silenciada)
    for (let s = 1; s <= NUM_STRINGS; s++) {
      const x  = sx(s);
      const cy = padT - 11;
      const note = chord.notes.find(n => n.s === s);
      if (chord.muted.includes(s)) {
        // X: cuerda silenciada
        parts.push(`<text x="${x}" y="${cy + 4}" text-anchor="middle"
          font-family="system-ui" font-size="11" font-weight="700" fill="#c02929">✕</text>`);
      } else if (!note || note.f === 0) {
        // O: cuerda abierta
        parts.push(`<circle cx="${x}" cy="${cy}" r="4.5"
          fill="none" stroke="#141b19" stroke-width="1.5"/>`);
      }
      // Si tiene nota fretada, no mostramos nada encima (el punto va en el traste)
    }

    // Cejilla de barre (barra horizontal)
    // Respeta barreFromString / barreToString para A-shape y Am-shape, que
    // sólo cubren cuerdas 1-5 (la 6ª va muteada). Por defecto: 6 → 1.
    if (chord.isBarre && chord.barreFret != null) {
      const fi = chord.barreFret - viewStart + 1;
      if (fi >= 1 && fi <= NUM_FRETS) {
        const cy   = padT + (fi - 0.5) * fretSp;
        const from = chord.barreFromString ?? 6;  // cuerda más grave (típicamente 6)
        const to   = chord.barreToString   ?? 1;  // cuerda más aguda (típicamente 1)
        const x1   = sx(from) - 4;
        const x2   = sx(to)   + 4;
        parts.push(`<rect x="${x1}" y="${cy - 6.5}" width="${x2 - x1}" height="13"
          fill="#141b19" rx="6.5"/>`);
      }
    }

    // Puntos de dedo
    chord.notes.forEach(note => {
      if (note.f === 0) return; // cuerda abierta: ya marcada con O
      const fi = note.f - viewStart + 1;
      if (fi < 1 || fi > NUM_FRETS) return;
      if (chord.isBarre && note.f === chord.barreFret) return; // ya dibujado como barre
      const cx = sx(note.s);
      const cy = fy(note.f);
      parts.push(`<circle cx="${cx}" cy="${cy}" r="8" fill="#141b19"/>`);
    });

    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"
      width="${W}" height="${H}">${parts.join('\n')}</svg>`;
  },
};
