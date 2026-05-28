/**
 * GuitarFlow — Melodic Library
 *
 * Técnicas melódicas: ligados, slides, notas de paso y bajo caminante.
 *
 * Estructura: 4 familias × 3 metas × 3 estilos × 3 dificultades = 108 prácticas
 * ID format: mel-${family}-${goal}-${style}-${difficulty}
 */

const MelodicLibrary = {

  // ── Familias ──────────────────────────────────────────────────────────────

  families: {
    mel_hammerpull: {
      label: 'Ligados (H/P)',
      icon:  '🔗',
      desc:  'Hammer-ons y pull-offs para fluidez melódica sin re-pulsar.',
      chords: ['Am', 'Em', 'G'],
    },
    mel_slides: {
      label: 'Slides',
      icon:  '↗️',
      desc:  'Slides para expresión y cambios de posición fluidos.',
      chords: ['Am', 'Em', 'G', 'D'],
    },
    mel_passing: {
      label: 'Notas de paso',
      icon:  '🎯',
      desc:  'Líneas melódicas que conectan acordes con notas diatónicas y cromáticas.',
      chords: ['G', 'C', 'D', 'Am'],
    },
    mel_walkingbass: {
      label: 'Bajo caminante',
      icon:  '🚶',
      desc:  'Líneas de bajo que conectan acordes de forma melódica.',
      chords: ['Am', 'C', 'G', 'Em'],
    },
  },

  // ── Metas por familia ──────────────────────────────────────────────────────

  goals: {
    // mel_hammerpull
    open_h: {
      label: 'Hammer-on abierto',
      icon:  '⬆️',
      desc:  'Ligado ascendente desde cuerda al aire hacia nota pisada.',
    },
    pulloff_lick: {
      label: 'Pull-off descendente',
      icon:  '⬇️',
      desc:  'Pull-off desde nota pisada hacia cuerda al aire.',
    },
    combined: {
      label: 'H+P combinado',
      icon:  '↕️',
      desc:  'Ligados ascendentes y descendentes encadenados en frases.',
    },
    // mel_slides
    single: {
      label: 'Slide simple',
      icon:  '→',
      desc:  'Slide en una sola cuerda entre dos notas.',
    },
    double_stop: {
      label: 'Doble cuerda',
      icon:  '⇒',
      desc:  'Slide simultáneo en dos cuerdas (terceras / sextas).',
    },
    position: {
      label: 'Cambio de posición',
      icon:  '↔️',
      desc:  'Slide funcional para llegar a una nueva posición del mástil.',
    },
    // mel_passing
    diatonic: {
      label: 'Diatónica',
      icon:  '🎵',
      desc:  'Notas de paso dentro de la escala mayor o menor natural.',
    },
    pentatonic: {
      label: 'Pentatónica',
      icon:  '5',
      desc:  'Notas de paso entre grados de la escala pentatónica.',
    },
    chromatic: {
      label: 'Cromática',
      icon:  '🎼',
      desc:  'Acercamiento cromático hacia notas objetivo (semitono antes).',
    },
    // mel_walkingbass
    root_fifth: {
      label: 'Raíz–Quinta',
      icon:  '🎸',
      desc:  'El bajo alterna raíz y quinta bajo los acordes.',
    },
    diatonic_line: {
      label: 'Línea diatónica',
      icon:  '📈',
      desc:  'Línea de bajo que conecta acordes por grados de la escala.',
    },
    chrom_approach: {
      label: 'Acercamiento crom.',
      icon:  '🎯',
      desc:  'Nota cromática de aproximación antes de cada cambio de acorde.',
    },
  },

  // ── Metas asignadas por familia ───────────────────────────────────────────

  goalsByFamily: {
    mel_hammerpull: ['open_h', 'pulloff_lick', 'combined'],
    mel_slides:     ['single', 'double_stop', 'position'],
    mel_passing:    ['diatonic', 'pentatonic', 'chromatic'],
    mel_walkingbass:['root_fifth', 'diatonic_line', 'chrom_approach'],
  },

  // ── Estilos musicales ─────────────────────────────────────────────────────

  styles: {
    folk:  { label: 'Folk / Country',  bpm: 80, feel: 'Limpio y claro. Cada nota debe sonar.' },
    blues: { label: 'Blues acústico',  bpm: 75, feel: 'Con swing y expresión. Vibra las notas largas.' },
    latin: { label: 'Bossa / Latin',   bpm: 72, feel: 'Suave y fluido. Mantén el pulso constante.' },
  },

  // ── Dificultades ──────────────────────────────────────────────────────────

  difficulties: {
    basic:        { label: 'Básico',     length: 16, bpmFactor: 0.75 },
    intermediate: { label: 'Intermedio', length: 24, bpmFactor: 0.88 },
    advanced:     { label: 'Avanzado',   length: 32, bpmFactor: 1.00 },
  },

  // ── Progresiones por [familia][estilo][dificultad] ────────────────────────

  progressions: {
    mel_hammerpull: {
      folk:  {
        basic:        [['G', 'Em']],
        intermediate: [['G', 'Em', 'C', 'D']],
        advanced:     [['G', 'Em', 'C', 'D']],
      },
      blues: {
        basic:        [['Am', 'Em']],
        intermediate: [['Am', 'Em', 'Dm', 'Am']],
        advanced:     [['Am', 'Em', 'Dm', 'Am']],
      },
      latin: {
        basic:        [['Am', 'E']],
        intermediate: [['Am', 'Dm', 'E', 'Am']],
        advanced:     [['Am', 'Dm', 'E', 'Am']],
      },
    },
    mel_slides: {
      folk:  {
        basic:        [['G', 'D']],
        intermediate: [['G', 'D', 'Em', 'C']],
        advanced:     [['G', 'D', 'Em', 'C']],
      },
      blues: {
        basic:        [['Am', 'Em']],
        intermediate: [['Am', 'Em', 'Dm', 'Am']],
        advanced:     [['Am', 'G', 'Em', 'Dm']],
      },
      latin: {
        basic:        [['Am', 'E']],
        intermediate: [['Am', 'Dm', 'E', 'Am']],
        advanced:     [['Am', 'Dm', 'G', 'E']],
      },
    },
    mel_passing: {
      folk:  {
        basic:        [['G', 'C']],
        intermediate: [['G', 'C', 'D', 'Em']],
        advanced:     [['G', 'C', 'D', 'Em']],
      },
      blues: {
        basic:        [['Am', 'Dm']],
        intermediate: [['Am', 'Dm', 'Em', 'Am']],
        advanced:     [['Am', 'G', 'Em', 'Dm']],
      },
      latin: {
        basic:        [['Am', 'E']],
        intermediate: [['Am', 'Dm', 'E', 'Am']],
        advanced:     [['Am', 'Dm', 'G', 'E']],
      },
    },
    mel_walkingbass: {
      folk:  {
        basic:        [['G', 'Em']],
        intermediate: [['G', 'Em', 'C', 'D']],
        advanced:     [['G', 'C', 'D', 'Em']],
      },
      blues: {
        basic:        [['Am', 'Em']],
        intermediate: [['Am', 'Em', 'Dm', 'Am']],
        advanced:     [['Am', 'Em', 'Dm', 'G']],
      },
      latin: {
        basic:        [['Am', 'E']],
        intermediate: [['Am', 'Dm', 'E', 'Am']],
        advanced:     [['Am', 'Dm', 'G', 'E']],
      },
    },
  },

  // ── Manifest (auto-generado) ──────────────────────────────────────────────
  manifest: [],
};

// ── Generación automática del manifest ───────────────────────────────────────
(() => {
  Object.keys(MelodicLibrary.families).forEach(fam => {
    const goals = MelodicLibrary.goalsByFamily[fam];
    goals.forEach(goal => {
      Object.keys(MelodicLibrary.styles).forEach(sty => {
        Object.keys(MelodicLibrary.difficulties).forEach(diff => {
          const diffDef = MelodicLibrary.difficulties[diff];
          const styDef  = MelodicLibrary.styles[sty];
          MelodicLibrary.manifest.push({
            id:         `mel-${fam}-${goal}-${sty}-${diff}`,
            family:     fam,
            goal:       goal,
            style:      sty,
            difficulty: diff,
            length:     diffDef.length,
            bpm:        Math.round(styDef.bpm * diffDef.bpmFactor),
          });
        });
      });
    });
  });
})();
