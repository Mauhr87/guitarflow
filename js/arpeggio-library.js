/**
 * GuitarFlow — Arpeggio Library
 *
 * Familias, patrones y progresiones para prácticas de arpegio.
 *
 * Roles de dedo en la secuencia de patrón:
 *   p  = pulgar → bajo principal  (voicing.bass)
 *   p2 = pulgar → bajo alterno    (voicing.bass2)  ← Travis picking
 *   i  = índice → cuerda 3 (G)
 *   m  = medio  → cuerda 2 (B)
 *   a  = anular → cuerda 1 (e)
 */

const ArpeggioLibrary = {

  // ── Familias (agrupadas por técnica) ──────────────────────────────────────

  families: {
    arpegio_mano: {
      label: 'Preparación',
      icon: '🤚',
      desc: 'Independencia de mano derecha sobre 1–2 acordes.',
      chords: ['Am', 'Em'],
    },
    arpegio_basico: {
      label: 'Patrones básicos',
      icon: '🎵',
      desc: 'p-i-m-a y variantes fluidas sobre acordes abiertos.',
      chords: ['Am', 'Em', 'C', 'G', 'Dm'],
    },
    arpegio_travis: {
      label: 'Bajo alterno',
      icon: '🎸',
      desc: 'Travis picking: el pulgar alterna entre dos cuerdas de bajo.',
      chords: ['Am', 'Em', 'C', 'G'],
    },
    arpegio_avanzado: {
      label: 'Síncopa / Cascada',
      icon: '⚡',
      desc: 'Patrones avanzados y acordes de color (Cadd9, Em7, Dsus2).',
      chords: ['G', 'Cadd9', 'Em7', 'Dsus2', 'D'],
    },
  },

  // ── Patrones de arpegio ───────────────────────────────────────────────────
  // sequence: lista de roles de dedo — se resuelven a fret.string en tiempo de ejecución
  // duration: duración AlphaTex ('8' = corchea)

  patterns: {
    ascending: {
      label: 'p-i-m-a',
      desc: 'El patrón base. Asciende del bajo al agudo.',
      icon: '↑',
      sequence: ['p','i','m','a','p','i','m','a'],
      duration: '8',
    },
    flowing: {
      label: 'Tejido',
      desc: 'El pulgar ancla; los dedos tejen p-m-i-m / a-m-i-m.',
      icon: '〰',
      sequence: ['p','m','i','m','a','m','i','m'],
      duration: '8',
    },
    travis: {
      label: 'Bajo alterno',
      desc: 'Pulgar alterna p→p₂ mientras índice y medio tocan melodía.',
      icon: '↕',
      sequence: ['p','i','p2','m','p','i','p2','m'],
      duration: '8',
    },
    travis_full: {
      label: 'Travis completo',
      desc: 'Bajo alterno con anular añadido. Suena a dos guitarras.',
      icon: '🎼',
      sequence: ['p','i','p2','m','p','a','p2','m'],
      duration: '8',
    },
    cascade: {
      label: 'Cascada ↓',
      desc: 'Comienza en el agudo y cae al bajo. Efecto dramático.',
      icon: '↓',
      sequence: ['a','m','i','p','a','m','i','p'],
      duration: '8',
    },
  },

  // ── Estilos musicales ─────────────────────────────────────────────────────

  styles: {
    folk:    { label: 'Folk / Clásico',   bpm: 72,  feel: 'Cada nota igual de fuerte. Limpio y uniforme.' },
    worship: { label: 'Worship / Balada', bpm: 60,  feel: 'Bajo firme, dedos ligeros. Suave y expresivo.' },
    pop:     { label: 'Pop acústico',     bpm: 84,  feel: 'Fluido y constante. Mantén el pulso aunque cambie el acorde.' },
  },

  // ── Dificultades ──────────────────────────────────────────────────────────

  difficulties: {
    basic:        { label: 'Básico',     length: 16, bpmFactor: 0.75 },
    intermediate: { label: 'Intermedio', length: 24, bpmFactor: 0.88 },
    advanced:     { label: 'Avanzado',   length: 32, bpmFactor: 1.00 },
  },

  // ── Progresiones por [familia][estilo][dificultad] ────────────────────────
  // Cada entrada es un array de opciones; el generador toma la primera (A).

  progressions: {
    arpegio_mano: {
      // Preparación: intro siempre usa progression[0] (un solo acorde).
      // Desafío/Aplicación usan la progresión completa → mínimo 2 acordes
      // para que el Desafío tenga algo que resolver incluso en básico.
      folk:    {
        basic:        [['Am','Em']],
        intermediate: [['Am','Em']],
        advanced:     [['Am','Em','Am','Em']],
      },
      worship: {
        basic:        [['Am','Em']],
        intermediate: [['Am','Em']],
        advanced:     [['Am','Em','Am','Em']],
      },
      pop: {
        basic:        [['Am','Em']],
        intermediate: [['Am','Em']],
        advanced:     [['Am','Em','Am','Em']],
      },
    },

    arpegio_basico: {
      folk: {
        basic:        [['Am','Em'],           ['C','G']],
        intermediate: [['Am','C','G','Em'],   ['Dm','Am','Em','Am']],
        advanced:     [['Am','F','C','G'],    ['Dm','G','C','Am']],
      },
      worship: {
        basic:        [['Am','Em'],           ['C','G']],
        intermediate: [['Am','C','G','Em'],   ['C','Am','G','Em']],
        advanced:     [['Am','F','C','G'],    ['C','G','Am','F']],
      },
      pop: {
        basic:        [['Am','Em'],           ['C','G']],
        intermediate: [['C','G','Am','F'],    ['Am','F','C','G']],
        advanced:     [['C','Am','F','G'],    ['Am','G','F','E']],
      },
    },

    arpegio_travis: {
      folk: {
        basic:        [['Am','Em']],
        intermediate: [['Am','C','G','Em'], ['C','G','Am','G']],
        advanced:     [['Am','F','C','G'],  ['C','G','Am','Em']],
      },
      worship: {
        basic:        [['Am','Em']],
        intermediate: [['Am','C','G','Em']],
        advanced:     [['Am','F','C','G']],
      },
      pop: {
        basic:        [['C','G']],
        intermediate: [['C','G','Am','F']],
        advanced:     [['C','Am','F','G']],
      },
    },

    arpegio_avanzado: {
      folk: {
        basic:        [['G','Cadd9','Em7','Dsus2']],
        intermediate: [['G','Cadd9','Em7','D']],
        advanced:     [['G','Cadd9','Em7','Dsus2'], ['G','D','Em7','Cadd9']],
      },
      worship: {
        basic:        [['G','Cadd9','Em7','Dsus2']],
        intermediate: [['G','Cadd9','Em7','D']],
        advanced:     [['G','Cadd9','Em7','Dsus2']],
      },
      pop: {
        basic:        [['G','Cadd9','Em7','D']],
        intermediate: [['G','D','Em7','Cadd9']],
        advanced:     [['G','Cadd9','Em7','D']],
      },
    },
  },

  // ── Manifest (auto-generado abajo) ────────────────────────────────────────
  manifest: [],
};

// ── Generación automática del manifest ───────────────────────────────────────
(() => {
  const patternsByFamily = {
    arpegio_mano:     ['ascending'],
    arpegio_basico:   ['ascending', 'flowing'],
    arpegio_travis:   ['travis', 'travis_full'],
    arpegio_avanzado: ['flowing', 'cascade'],
  };

  Object.keys(ArpeggioLibrary.families).forEach(fam => {
    const pats = patternsByFamily[fam] || ['ascending'];
    pats.forEach(pat => {
      Object.keys(ArpeggioLibrary.styles).forEach(sty => {
        Object.keys(ArpeggioLibrary.difficulties).forEach(diff => {
          const diffDef = ArpeggioLibrary.difficulties[diff];
          const styDef  = ArpeggioLibrary.styles[sty];
          ArpeggioLibrary.manifest.push({
            id:         `arp-${fam}-${pat}-${sty}-${diff}`,
            family:     fam,
            pattern:    pat,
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
