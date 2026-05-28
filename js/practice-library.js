/**
 * GuitarFlow — Practice Library
 *
 * Organización: familia × patrón × estilo × dificultad
 * 4 × 4 × 3 × 3 = 144 prácticas
 */

const PracticeLibrary = {

  // ── FAMILIAS DE ACORDES ────────────────────────────────────────────────────
  // Cada familia agrupa acordes que comparten forma o donde solo cambia un dedo.
  // progressions: progresiones por estilo, indexadas por dificultad.

  families: {

    familia_open: {
      label: 'Acordes abiertos',
      description: 'Los 5 pilares: C, G, Am, Em, Dm. Base de toda la guitarra.',
      chords: ['Am', 'Em', 'C', 'G', 'Dm'],
      cue: 'Mueve los dedos como bloque, no uno a uno. Levanta la mano entera y recolócala.',
      progressions: {
        worship: {
          basic:        [['Am', 'G'],            ['C', 'G']],
          intermediate: [['Am', 'G', 'C', 'G'],  ['C', 'G', 'Am', 'Em']],
          advanced:     [['Am', 'Em', 'G', 'C'], ['C', 'Am', 'Em', 'Dm']],
        },
        pop: {
          basic:        [['C', 'G'],              ['G', 'Am']],
          intermediate: [['C', 'G', 'Am', 'Em'], ['G', 'Em', 'C', 'Dm']],
          advanced:     [['C', 'G', 'Am', 'Em'], ['Am', 'G', 'C', 'Dm']],
        },
        rock: {
          basic:        [['Am', 'G'],             ['Em', 'G']],
          intermediate: [['Am', 'G', 'Em', 'C'], ['Em', 'G', 'Am', 'Dm']],
          advanced:     [['Am', 'Dm', 'Em', 'G'], ['Em', 'C', 'G', 'Dm']],
        },
      },
    },

    familia_worship: {
      label: 'Worship abierto',
      description: 'G, Cadd9, Em7, Dsus2, D — dedos 3-4 fijos. El sonido de la adoración moderna.',
      chords: ['G', 'Cadd9', 'Em7', 'Dsus2', 'D'],
      cue: 'Deja los dedos 3 y 4 en las cuerdas 1 y 2, traste 3. Solo mueven los dedos 1 y 2.',
      progressions: {
        worship: {
          basic:        [['G', 'Cadd9'],              ['Em7', 'Dsus2']],
          intermediate: [['G', 'Cadd9', 'Em7', 'Dsus2'], ['G', 'D', 'Em7', 'Cadd9']],
          advanced:     [['G', 'D', 'Cadd9', 'Em7'],  ['Em7', 'Cadd9', 'G', 'D']],
        },
        pop: {
          basic:        [['G', 'D'],                  ['Cadd9', 'G']],
          intermediate: [['G', 'D', 'Em7', 'Cadd9'],  ['Cadd9', 'G', 'D', 'Em7']],
          advanced:     [['G', 'Cadd9', 'D', 'Em7'],  ['Em7', 'G', 'Cadd9', 'Dsus2']],
        },
        rock: {
          basic:        [['Em7', 'D'],                ['G', 'D']],
          intermediate: [['Em7', 'Cadd9', 'G', 'D'],  ['G', 'D', 'Em7', 'Cadd9']],
          advanced:     [['Em7', 'G', 'Dsus2', 'Cadd9'], ['G', 'Em7', 'Cadd9', 'D']],
        },
      },
    },

    familia_menor: {
      label: 'Menor / Hebreo',
      description: 'Am, E, Dm, Am7, G — sabor frigio con tensión dominante. El corazón de la adoración hebrea.',
      chords: ['Am', 'E', 'Dm', 'Am7', 'G'],
      cue: 'Siente el tirón del E hacia Am. Esa tensión dominante-tónica es el corazón del estilo.',
      progressions: {
        worship: {
          basic:        [['Am', 'G'],              ['Dm', 'E']],
          intermediate: [['Am', 'G', 'Dm', 'E'],   ['Am', 'Am7', 'Dm', 'G']],
          advanced:     [['Am', 'G', 'F', 'E'],    ['Am', 'Dm', 'G', 'E']],
        },
        pop: {
          basic:        [['Am', 'G'],              ['Am', 'Dm']],
          intermediate: [['Am', 'G', 'Dm', 'Am'],  ['Dm', 'Am', 'G', 'E']],
          advanced:     [['Am', 'Dm', 'G', 'E'],   ['Am', 'G', 'Dm', 'E']],
        },
        rock: {
          basic:        [['Am', 'E'],              ['Am', 'G']],
          intermediate: [['Am', 'G', 'F', 'E'],    ['Am', 'E', 'Dm', 'G']],
          advanced:     [['Am', 'G', 'F', 'E'],    ['Am', 'Dm', 'E', 'Am']],
        },
      },
    },

    familia_cejilla_f: {
      label: 'Cejillas',
      description: 'F, F#, Fm, F#m, Gm, Bm, B, Cm, C#m, Bb — todas las cejillas comunes con transiciones desde acordes abiertos.',
      chords: ['F', 'Bm', 'F#m', 'Gm', 'B', 'Cm', 'C#m', 'Bb', 'F#', 'Fm'],
      cue: 'Forma la cejilla ANTES del compás. Pulgar detrás del mástil, dedo índice plano y firme contra el traste.',

      // ┌─────────────────────────────────────────────────────────────────┐
      // │ Estructura: cada celda (estilo × dificultad) tiene 4 variantes. │
      // │ El patrón de rasgueo elige la variante:                         │
      // │   Negras    → variante 0  (cejilla A)                           │
      // │   Balada    → variante 1  (cejilla B)                           │
      // │   Síncopa   → variante 2  (cejilla C)                           │
      // │   Muting    → variante 3  (cejilla D)                           │
      // │ Esto da 36 progresiones únicas en esta familia, y garantiza     │
      // │ que CADA cejilla tenga su propia práctica protagonista.         │
      // └─────────────────────────────────────────────────────────────────┘
      progressions: {

        // ── WORSHIP / BALADA ──────────────────────────────────────────────
        worship: {
          basic: [
            ['Am', 'F'],            // Negras  — protagonista: F  (clásico worship)
            ['G', 'Bm'],            // Balada  — protagonista: Bm (Sol mayor)
            ['Em', 'Gm'],           // Síncopa — protagonista: Gm (cromático)
            ['Am', 'Fm'],           // Muting  — protagonista: Fm (oscuro)
          ],
          intermediate: [
            ['C', 'G', 'Am', 'F'],     // Negras  — F en I-V-vi-IV de Do
            ['G', 'D', 'Em', 'Bm'],    // Balada  — Bm en I-V-vi-iii de Sol
            ['Am', 'Em', 'G', 'Gm'],   // Síncopa — Gm como cromatismo
            ['Am', 'F', 'C', 'Fm'],    // Muting  — F y Fm en el mismo tema
          ],
          advanced: [
            ['F', 'Bb', 'Gm', 'C'],    // Negras  — tonalidad de Fa: F + Bb + Gm
            ['Bm', 'F#m', 'G', 'D'],   // Balada  — Bm + F#m en Re
            ['C#m', 'B', 'A', 'F#m'],  // Síncopa — B + C#m + F#m en Mi
            ['Cm', 'Gm', 'Bb', 'F'],   // Muting  — Cm + Gm + Bb + F (Cm)
          ],
        },

        // ── POP ACÚSTICO ──────────────────────────────────────────────────
        pop: {
          basic: [
            ['G', 'Bm'],            // Negras  — Bm en Sol mayor
            ['D', 'F#m'],           // Balada  — F#m en Re mayor
            ['C', 'F'],             // Síncopa — F en Do mayor
            ['A', 'F#'],            // Muting  — F# (E-shape) en La
          ],
          intermediate: [
            ['D', 'A', 'Bm', 'G'],     // Negras  — Bm en Re mayor
            ['G', 'D', 'Em', 'Bm'],    // Balada  — Bm en Sol mayor
            ['A', 'E', 'F#m', 'D'],    // Síncopa — F#m en La mayor
            ['C', 'G', 'Am', 'F'],     // Muting  — F clásico
          ],
        advanced: [
            ['F#m', 'D', 'A', 'E'],    // Negras  — F#m en La mayor
            ['Bm', 'F#m', 'G', 'D'],   // Balada  — Bm + F#m en Re
            ['E', 'B', 'F#m', 'C#m'],  // Síncopa — B + F#m + C#m en Mi
            ['F', 'Bb', 'C', 'Dm'],    // Muting  — F + Bb en Fa
          ],
        },

        // ── ROCK ACÚSTICO ──────────────────────────────────────────────────
        rock: {
          basic: [
            ['Em', 'F#'],           // Negras  — F# (oscuro, modal)
            ['Bm', 'G'],            // Balada  — Bm en contexto rock
            ['Am', 'F'],            // Síncopa — F (clásico Am→F)
            ['Em', 'Fm'],           // Muting  — Fm cromático
          ],
          intermediate: [
            ['Am', 'F', 'C', 'G'],     // Negras  — F en Am rock
            ['Em', 'C', 'G', 'Bm'],    // Balada  — Bm en Em rock
            ['Bm', 'A', 'G', 'F#'],    // Síncopa — Bm + F# descendente
            ['Am', 'F', 'Fm', 'G'],    // Muting  — F y Fm chromatic line
          ],
          advanced: [
            ['F#m', 'D', 'Bm', 'A'],   // Negras  — Bm + F#m
            ['Cm', 'Gm', 'Bb', 'F'],   // Balada  — 4 cejillas en Do menor
            ['Bm', 'F#m', 'A', 'E'],   // Síncopa — Bm + F#m en Mi
            ['Fm', 'C#m', 'Bm', 'B'],  // Muting  — Fm + C#m + Bm + B (intensivo)
          ],
        },
      },
    },

  },

  // ── PATRONES DE RASGUEO ────────────────────────────────────────────────────
  // Slots: 8 corcheas en 4/4.
  // 'D' = rasgueo abajo, 'U' = rasgueo arriba, '-' = silencio / sin golpe, 'x' = apagado

  patterns: {

    quarters: {
      label: 'Negras',
      desc: 'D · D · D · D · — un golpe por tiempo, el ancla rítmica.',
      icon: '♩',
      slots: ['D', '-', 'D', '-', 'D', '-', 'D', '-'],
    },

    ballad: {
      label: 'Balada worship',
      desc: 'D · DU · UDU — el patrón de adoración por excelencia.',
      icon: '🎵',
      slots: ['D', '-', 'D', 'U', '-', 'U', 'D', 'U'],
    },

    syncopated: {
      label: 'Síncopa pop',
      desc: 'D DU UDU · — contratiempo con energía.',
      icon: '⚡',
      slots: ['D', 'D', 'U', '-', 'U', 'D', 'U', '-'],
    },

    chuck: {
      label: 'Muting groove',
      desc: 'D x D · D x D · — golpe apagado en tiempos 2 y 4.',
      icon: '✋',
      slots: ['D', 'x', 'D', '-', 'D', 'x', 'D', '-'],
    },

  },

  // ── ESTILOS MUSICALES ──────────────────────────────────────────────────────

  styles: {

    worship: {
      label: 'Worship / Balada',
      bpm: 65,
      desc: 'Espacioso y dinámico. Crece del susurro al clamor.',
      feel: 'Toca con intención, no con fuerza. El silencio es parte de la música.',
    },

    pop: {
      label: 'Pop acústico',
      bpm: 88,
      desc: 'Limpio y constante. El groove se siente desde el primer compás.',
      feel: 'Mantén el pulso parejo aunque cambies de acorde. El ritmo es lo primero.',
    },

    rock: {
      label: 'Rock acústico',
      bpm: 104,
      desc: 'Drive constante y energía. El groove no descansa.',
      feel: 'Cada rasgueo con intención. No es volumen — es peso en cada golpe.',
    },

  },

  // ── DIFICULTADES ────────────────────────────────────────────────────────────

  difficulties: {
    basic: {
      label: 'Básico',
      desc: 'Un acorde por compás, downstrokes en el Desafío, BPM reducido',
      bpmFactor: 0.85,
      chordsPerBar: 1,   // en sección normal
      challengeChordsPerBar: 1,
      intensity: 0,
    },
    intermediate: {
      label: 'Intermedio',
      desc: 'Progresión completa, patrón completo, BPM estándar',
      bpmFactor: 1.0,
      chordsPerBar: 1,
      challengeChordsPerBar: 2, // 2 acordes por compás en el Desafío (cada 2 tiempos)
      intensity: 1,
    },
    advanced: {
      label: 'Avanzado',
      desc: 'Cambios frecuentes, variaciones, BPM elevado',
      bpmFactor: 1.1,
      chordsPerBar: 1,
      challengeChordsPerBar: 2,
      intensity: 2,
    },
  },

  // ── LONGITUDES ──────────────────────────────────────────────────────────────

  lengths: {
    short:   { label: 'Corta · 24 compases',  bars: 24 },
    session: { label: 'Sesión · 40 compases', bars: 40 },
    full:    { label: 'Completa · 56 compases', bars: 56 },
  },

  // ── HELPER ─────────────────────────────────────────────────────────────────

  list(group) {
    return Object.entries(this[group]).map(([key, value]) => ({ key, ...value }));
  },

};

// ── MANIFEST: 144 prácticas ──────────────────────────────────────────────────
// 4 familias × 4 patrones × 3 estilos × 3 dificultades

PracticeLibrary.manifest = (() => {
  const lengthByDiff = { basic: 'short', intermediate: 'session', advanced: 'full' };
  const items = [];

  Object.keys(PracticeLibrary.families).forEach(family => {
    Object.keys(PracticeLibrary.patterns).forEach(pattern => {
      Object.keys(PracticeLibrary.styles).forEach(style => {
        Object.keys(PracticeLibrary.difficulties).forEach(difficulty => {
          const fam = PracticeLibrary.families[family];
          const sty = PracticeLibrary.styles[style];
          items.push({
            id: `${family}-${pattern}-${style}-${difficulty}`,
            family, pattern, style, difficulty,
            length: lengthByDiff[difficulty],
            title: `${fam.label} · ${sty.label}`,
          });
        });
      });
    });
  });

  return items; // 144 prácticas
})();
