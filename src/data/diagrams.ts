// Auto-preserved vector diagram library from Momentum
    export function getDiagramSVG(type: string): string {
      const stroke = 'var(--text-primary)';
      const muted = 'var(--text-muted)';
      const accent = 'var(--accent)';
      const fillSubtle = 'var(--bg-subtle)';
      const fillCard = 'var(--bg-card)';

      const diagrams: Record<string, string> = {
        rolling_incline: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="40" y1="112" x2="310" y2="112" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="60" y1="112" x2="290" y2="26" stroke="${stroke}" stroke-width="1.6"/>
            <path d="M 105 112 A 45 45 0 0 0 98 98" stroke="${accent}" stroke-width="1.4"/>
            <text x="114" y="106" font-size="12" fill="${accent}" font-family="Newsreader, serif" font-style="italic">θ</text>
            <circle cx="184" cy="49" r="19" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="184" cy="49" r="2.2" fill="${accent}"/>
            <line x1="184" y1="49" x2="177" y2="31" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="184" y1="49" x2="145" y2="63.5" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="145,63.5 152,58 154,64" fill="${accent}"/>
            <text x="148" y="49" font-size="11" fill="${accent}" font-family="Inter, sans-serif">a</text>
            <path d="M 192 73 A 14 14 0 0 0 172 67" stroke="${stroke}" stroke-width="1.2"/>
            <text x="180" y="84" font-size="10.5" fill="${muted}" font-family="Inter, sans-serif">fₛ (up)</text>
          </svg>`,

        sphere_moi: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="120" y1="12" x2="120" y2="118" stroke="${accent}" stroke-width="1.5" stroke-dasharray="4 3"/>
            <circle cx="120" cy="65" r="36" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <ellipse cx="120" cy="65" rx="36" ry="11" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="120" y1="65" x2="150" y2="45" stroke="${stroke}" stroke-width="1.2"/>
            <text x="135" y="51" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">R</text>
            <text x="120" y="125" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif">I_cm</text>
            <line x1="255" y1="12" x2="255" y2="118" stroke="${stroke}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="228" cy="65" r="27" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="228" y1="65" x2="255" y2="65" stroke="${accent}" stroke-width="1.5"/>
            <text x="241" y="59" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">d</text>
            <text x="255" y="125" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Inter, sans-serif">Tangent / Parallel Axis</text>
          </svg>`,

        orbit_gravity: `
          <svg viewBox="0 0 360 130" fill="none">
            <ellipse cx="180" cy="68" rx="115" ry="44" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <circle cx="180" cy="68" r="18" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <text x="180" y="72" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">M</text>
            <circle cx="264" cy="36" r="5" fill="${accent}"/>
            <line x1="264" y1="36" x2="225" y2="21" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="225,21 233,20 230,26" fill="${accent}"/>
            <text x="244" y="18" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">v₀</text>
            <line x1="180" y1="68" x2="260" y2="38" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2 2"/>
            <text x="220" y="61" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">r</text>
          </svg>`,

        charged_sphere: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="35" y1="106" x2="185" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="45" y1="112" x2="45" y2="18" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 45 106 L 105 32 Q 125 78 178 98" stroke="${accent}" stroke-width="1.8"/>
            <line x1="105" y1="32" x2="105" y2="106" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <text x="105" y="119" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">R</text>
            <text x="182" y="118" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">r</text>
            <text x="34" y="25" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">E</text>
            <circle cx="275" cy="64" r="34" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.5"/>
            <text x="260" y="55" font-size="11" fill="${accent}">+</text>
            <text x="285" y="58" font-size="11" fill="${accent}">+</text>
            <text x="272" y="76" font-size="11" fill="${accent}">+</text>
            <text x="256" y="79" font-size="11" fill="${accent}">+</text>
            <text x="288" y="81" font-size="11" fill="${accent}">+</text>
          </svg>`,

        gauss_cavity: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="160" cy="65" r="46" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="178" cy="65" r="18" fill="${fillCard}" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="160" cy="65" r="2.2" fill="${stroke}"/>
            <circle cx="178" cy="65" r="2.2" fill="${accent}"/>
            <line x1="160" y1="65" x2="178" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <text x="169" y="58" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">a</text>
            <line x1="230" y1="53" x2="270" y2="53" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,53 263,49 263,57" fill="${accent}"/>
            <line x1="230" y1="65" x2="270" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,65 263,61 263,69" fill="${accent}"/>
            <line x1="230" y1="77" x2="270" y2="77" stroke="${accent}" stroke-width="1.4"/>
            <polygon points="270,77 263,73 263,81" fill="${accent}"/>
            <text x="250" y="96" font-size="10.5" text-anchor="middle" fill="${muted}">Uniform E inside</text>
          </svg>`,

        capacitor_dielectric: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="65" x2="120" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="120" y1="22" x2="120" y2="108" stroke="${stroke}" stroke-width="2.4"/>
            <rect x="150" y="25" width="44" height="80" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.4"/>
            <text x="172" y="69" font-size="12" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">K</text>
            <line x1="226" y1="22" x2="226" y2="108" stroke="${stroke}" stroke-width="2.4"/>
            <line x1="226" y1="65" x2="285" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="150" y1="116" x2="194" y2="116" stroke="${muted}" stroke-width="1.2"/>
            <text x="172" y="126" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">t</text>
            <line x1="120" y1="14" x2="226" y2="14" stroke="${muted}" stroke-width="1.1"/>
            <text x="173" y="10" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">d</text>
          </svg>`,

        magnetic_loop: `
          <svg viewBox="0 0 360 130" fill="none">
            <ellipse cx="120" cy="65" rx="18" ry="42" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="120" y1="65" x2="275" y2="65" stroke="${muted}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="120" y1="65" x2="120" y2="23" stroke="${accent}" stroke-width="1.4"/>
            <text x="108" y="45" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">R</text>
            <circle cx="242" cy="65" r="3" fill="${accent}"/>
            <line x1="242" y1="65" x2="282" y2="65" stroke="${accent}" stroke-width="1.8"/>
            <polygon points="282,65 274,61 274,69" fill="${accent}"/>
            <text x="275" y="54" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">B</text>
            <text x="182" y="79" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">x</text>
          </svg>`,

        rotating_rod: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="180" cy="65" r="46" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <circle cx="180" cy="65" r="3" fill="${stroke}"/>
            <line x1="180" y1="65" x2="218" y2="39" stroke="${accent}" stroke-width="2.2" stroke-linecap="round"/>
            <text x="195" y="47" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">L</text>
            <path d="M 224 58 A 45 45 0 0 0 215 35" stroke="${stroke}" stroke-width="1.3"/>
            <text x="234" y="49" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">ω</text>
            <text x="102" y="48" font-size="12" fill="${muted}">⊗ B</text>
            <text x="242" y="92" font-size="12" fill="${muted}">⊗ B</text>
          </svg>`,

        lcr_resonance: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="55" y1="108" x2="305" y2="108" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="70" y1="112" x2="70" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 75 102 Q 140 96 165 55 Q 182 22 198 55 Q 225 96 290 102" stroke="${accent}" stroke-width="1.9" fill="none"/>
            <line x1="182" y1="30" x2="182" y2="108" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="156" y1="62" x2="208" y2="62" stroke="${stroke}" stroke-width="1.2"/>
            <text x="182" y="122" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">ω₀</text>
            <text x="182" y="55" font-size="10.5" text-anchor="middle" fill="${stroke}">Δω</text>
            <text x="58" y="25" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">I</text>
          </svg>`,

        optics_lens: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="40" y1="65" x2="320" y2="65" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="M 168 20 Q 190 65 168 110 Q 146 65 168 20 Z" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <path d="M 168 20 Q 190 65 168 110" stroke="${accent}" stroke-width="2.4"/>
            <line x1="70" y1="44" x2="173" y2="44" stroke="${accent}" stroke-width="1.4"/>
            <line x1="173" y1="44" x2="112" y2="65" stroke="${accent}" stroke-width="1.4"/>
            <circle cx="112" cy="65" r="2.6" fill="${accent}"/>
            <text x="112" y="80" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">F_eq</text>
            <text x="208" y="45" font-size="10.5" fill="${muted}">Silvered face</text>
          </svg>`,

        ydse_slab: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="90" y1="15" x2="90" y2="52" stroke="${stroke}" stroke-width="2"/>
            <line x1="90" y1="60" x2="90" y2="70" stroke="${stroke}" stroke-width="2"/>
            <line x1="90" y1="78" x2="90" y2="115" stroke="${stroke}" stroke-width="2"/>
            <rect x="108" y="45" width="12" height="22" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.4"/>
            <line x1="275" y1="15" x2="275" y2="115" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="90" y1="56" x2="275" y2="34" stroke="${accent}" stroke-width="1.3"/>
            <line x1="90" y1="74" x2="275" y2="34" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <circle cx="275" cy="34" r="2.8" fill="${accent}"/>
            <text x="285" y="38" font-size="10.5" fill="${accent}">Shifted Max</text>
            <text x="114" y="39" font-size="10" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">μ, t</text>
          </svg>`,

        bohr_modern: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="80" y1="104" x2="220" y2="104" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="80" y1="62" x2="220" y2="62" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="36" x2="220" y2="36" stroke="${stroke}" stroke-width="1.3"/>
            <line x1="80" y1="20" x2="220" y2="20" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 2"/>
            <line x1="125" y1="36" x2="125" y2="104" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="125,104 121,96 129,96" fill="${accent}"/>
            <line x1="175" y1="20" x2="175" y2="62" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="175,62 171,54 179,54" fill="${accent}"/>
            <text x="234" y="108" font-size="10.5" fill="${stroke}">n = 1 (-13.6 eV)</text>
            <text x="234" y="66" font-size="10.5" fill="${stroke}">n = 2 (-3.4 eV)</text>
            <text x="234" y="40" font-size="10.5" fill="${muted}">n = 3 (-1.51 eV)</text>
          </svg>`,

        definite_integral: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="50" y1="106" x2="310" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="70" y1="112" x2="70" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 100 106 L 100 58 Q 145 20 185 68 Q 225 96 260 36 L 260 106 Z" fill="var(--accent-soft)" stroke="${accent}" stroke-width="1.6"/>
            <line x1="180" y1="22" x2="180" y2="106" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 3"/>
            <text x="100" y="120" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">a</text>
            <text x="180" y="120" font-size="10.5" text-anchor="middle" fill="${muted}" font-family="Newsreader, serif" font-style="italic">(a+b)/2</text>
            <text x="260" y="120" font-size="11" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">b</text>
          </svg>`,

        two_parabolas: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="75" y1="105" x2="290" y2="105" stroke="${stroke}" stroke-width="1.3"/>
            <line x1="115" y1="115" x2="115" y2="14" stroke="${stroke}" stroke-width="1.3"/>
            <path d="M 115 105 Q 145 30 250 26" stroke="${stroke}" stroke-width="1.6" fill="none"/>
            <path d="M 115 105 Q 190 92 218 22" stroke="${accent}" stroke-width="1.6" fill="none"/>
            <path d="M 115 105 Q 140 42 204 37 Q 178 93 115 105 Z" fill="var(--accent-soft)"/>
            <circle cx="204" cy="37" r="2.8" fill="${accent}"/>
            <text x="218" y="42" font-size="10.5" fill="${accent}">Area = 16ab/3</text>
          </svg>`,

        parabola_chord: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="75" y1="65" x2="290" y2="65" stroke="${muted}" stroke-width="1.2" stroke-dasharray="4 3"/>
            <path d="M 240 16 Q 60 65 240 114" stroke="${stroke}" stroke-width="1.7" fill="none"/>
            <circle cx="176" cy="65" r="3" fill="${accent}"/>
            <text x="184" y="78" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">S(a,0)</text>
            <line x1="202" y1="28" x2="158" y2="90" stroke="${accent}" stroke-width="1.6"/>
            <circle cx="202" cy="28" r="2.6" fill="${stroke}"/>
            <circle cx="158" cy="90" r="2.6" fill="${stroke}"/>
            <text x="208" y="26" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P(t₁)</text>
            <text x="134" y="96" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">Q(t₂)</text>
          </svg>`,

        hyperbola_asym: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="60" y1="65" x2="300" y2="65" stroke="${muted}" stroke-width="1.1"/>
            <line x1="180" y1="12" x2="180" y2="118" stroke="${muted}" stroke-width="1.1"/>
            <line x1="95" y1="18" x2="265" y2="112" stroke="${accent}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <line x1="95" y1="112" x2="265" y2="18" stroke="${accent}" stroke-width="1.3" stroke-dasharray="4 3"/>
            <path d="M 245 22 Q 195 65 245 108" stroke="${stroke}" stroke-width="1.8" fill="none"/>
            <path d="M 115 22 Q 165 65 115 108" stroke="${stroke}" stroke-width="1.8" fill="none"/>
            <circle cx="180" cy="65" r="22" stroke="${accent}" stroke-width="1.1" stroke-dasharray="2 2"/>
          </svg>`,

        line_reflection: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="115" y1="108" x2="245" y2="20" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="138" y1="36" x2="222" y2="92" stroke="${accent}" stroke-width="1.4" stroke-dasharray="4 3"/>
            <circle cx="138" cy="36" r="3.2" fill="${stroke}"/>
            <circle cx="222" cy="92" r="3.2" fill="${accent}"/>
            <circle cx="180" cy="64" r="2.2" fill="${muted}"/>
            <text x="116" y="34" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P(x₁,y₁)</text>
            <text x="230" y="96" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">Q(x,y)</text>
          </svg>`,

        skew_lines: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="70" y1="38" x2="275" y2="24" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="90" y1="104" x2="285" y2="82" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="180" y1="31" x2="180" y2="94" stroke="${accent}" stroke-width="1.7" stroke-dasharray="3 2"/>
            <rect x="180" y="31" width="7" height="7" stroke="${accent}" stroke-width="1.1"/>
            <rect x="180" y="87" width="7" height="7" stroke="${accent}" stroke-width="1.1"/>
            <text x="188" y="66" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">d_min</text>
            <text x="278" y="24" font-size="11" fill="${muted}">L₁</text>
            <text x="290" y="85" font-size="11" fill="${muted}">L₂</text>
          </svg>`,

        complex_rotation: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="90" y1="102" x2="270" y2="102" stroke="${muted}" stroke-width="1.1"/>
            <line x1="125" y1="112" x2="125" y2="16" stroke="${muted}" stroke-width="1.1"/>
            <circle cx="152" cy="85" r="3" fill="${stroke}"/>
            <line x1="152" y1="85" x2="238" y2="75" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="152" y1="85" x2="195" y2="25" stroke="${accent}" stroke-width="1.6"/>
            <path d="M 192 80 A 38 38 0 0 0 175 54" stroke="${accent}" stroke-width="1.4"/>
            <text x="193" y="64" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">α</text>
            <text x="242" y="78" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">z₁</text>
            <text x="200" y="24" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">z₂</text>
            <text x="135" y="96" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">z₀</text>
          </svg>`,

        chem_kinetics: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="105" x2="290" y2="105" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="110" x2="80" y2="18" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="28" x2="270" y2="96" stroke="${accent}" stroke-width="1.8"/>
            <text x="180" y="55" font-size="11" fill="${accent}">Slope = -k</text>
            <text x="48" y="28" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">ln[A]</text>
            <text x="292" y="109" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">t</text>
          </svg>`,

        cfse_splitting: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="55" y1="65" x2="115" y2="65" stroke="${stroke}" stroke-width="1.6"/>
            <line x1="115" y1="65" x2="175" y2="30" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="115" y1="65" x2="175" y2="92" stroke="${muted}" stroke-width="1.1" stroke-dasharray="3 3"/>
            <line x1="175" y1="30" x2="245" y2="30" stroke="${accent}" stroke-width="1.8"/>
            <line x1="175" y1="92" x2="265" y2="92" stroke="${stroke}" stroke-width="1.8"/>
            <line x1="255" y1="30" x2="255" y2="92" stroke="${accent}" stroke-width="1.3"/>
            <text x="264" y="64" font-size="11" fill="${accent}" font-family="Newsreader, serif" font-style="italic">Δ₀</text>
            <text x="210" y="22" font-size="10.5" text-anchor="middle" fill="${accent}">e_g (+0.6 Δ₀)</text>
            <text x="220" y="108" font-size="10.5" text-anchor="middle" fill="${stroke}">t₂g (-0.4 Δ₀)</text>
          </svg>`,

        organic_mech: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="180" cy="65" r="4" fill="${accent}"/>
            <line x1="180" y1="22" x2="180" y2="108" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="138" y1="65" x2="222" y2="65" stroke="${muted}" stroke-width="1.3" stroke-dasharray="3 3"/>
            <line x1="92" y1="65" x2="132" y2="65" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="132,65 125,61 125,69" fill="${accent}"/>
            <line x1="228" y1="65" x2="268" y2="65" stroke="${stroke}" stroke-width="1.6"/>
            <polygon points="268,65 261,61 261,69" fill="${stroke}"/>
            <text x="72" y="69" font-size="11" fill="${accent}">Nu⁻</text>
            <text x="275" y="69" font-size="11" fill="${stroke}">X⁻</text>
            <text x="180" y="122" font-size="10.5" text-anchor="middle" fill="${muted}">Trigonal Bipyramidal TS (100% Inversion)</text>
          </svg>`,

        phenol_ring: `
          <svg viewBox="0 0 360 130" fill="none">
            <polygon points="180,28 210,45 210,80 180,97 150,80 150,45" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.6"/>
            <circle cx="180" cy="62" r="18" stroke="${muted}" stroke-width="1.2" stroke-dasharray="3 2"/>
            <line x1="180" y1="28" x2="180" y2="12" stroke="${accent}" stroke-width="1.5"/>
            <text x="180" y="10" font-size="11" text-anchor="middle" fill="${accent}">-OH</text>
            <line x1="210" y1="45" x2="232" y2="33" stroke="${accent}" stroke-width="1.5"/>
            <text x="252" y="36" font-size="11" text-anchor="middle" fill="${accent}">-CHO (major)</text>
            <text x="180" y="116" font-size="10.5" text-anchor="middle" fill="${muted}">Ortho Attack via :CCl₂ Carbene</text>
          </svg>`,

        thermo_pv: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="106" x2="295" y2="106" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="112" x2="80" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 105 34 Q 175 78 265 92" stroke="${accent}" stroke-width="1.8" fill="none"/>
            <path d="M 105 34 Q 145 92 265 98" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
            <text x="200" y="64" font-size="10.5" fill="${accent}">Isothermal</text>
            <text x="148" y="90" font-size="10.5" fill="${stroke}">Adiabatic</text>
            <text x="64" y="24" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P</text>
            <text x="298" y="109" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">V</text>
          </svg>`,

        wheatstone_bridge: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="60" y1="65" x2="108" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <line x1="252" y1="65" x2="300" y2="65" stroke="${stroke}" stroke-width="1.5"/>
            <polygon points="108,65 180,22 252,65 180,108" fill="none" stroke="${stroke}" stroke-width="1.7"/>
            <line x1="180" y1="22" x2="180" y2="108" stroke="${accent}" stroke-width="1.5" stroke-dasharray="3 2"/>
            <circle cx="180" cy="65" r="11" fill="${fillCard}" stroke="${accent}" stroke-width="1.5"/>
            <text x="180" y="69" font-size="11" text-anchor="middle" fill="${accent}" font-family="Inter, sans-serif">G</text>
            <text x="134" y="38" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P</text>
            <text x="224" y="38" font-size="11" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">Q</text>
            <text x="134" y="99" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">R</text>
            <text x="224" y="99" font-size="11" fill="${muted}" font-family="Newsreader, serif" font-style="italic">S</text>
            <text x="274" y="54" font-size="10" fill="${accent}">I_g = 0</text>
          </svg>`,

        shm_spring: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="60" y1="25" x2="60" y2="105" stroke="${stroke}" stroke-width="2.2"/>
            <polyline points="60,65 82,65 92,48 108,82 124,48 140,82 156,48 172,82 182,65 204,65" stroke="${accent}" stroke-width="1.7" fill="none"/>
            <rect x="204" y="42" width="46" height="46" rx="6" fill="${fillSubtle}" stroke="${stroke}" stroke-width="1.7"/>
            <text x="227" y="69" font-size="12" text-anchor="middle" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">m</text>
            <line x1="250" y1="65" x2="294" y2="65" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="294,65 286,61 286,69" fill="${accent}"/>
            <text x="132" y="34" font-size="11" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">k</text>
            <text x="278" y="56" font-size="10.5" fill="${muted}" font-family="Newsreader, serif" font-style="italic">x</text>
          </svg>`,

        fluid_bernoulli: `
          <svg viewBox="0 0 360 130" fill="none">
            <path d="M 55 28 L 145 28 C 175 28 190 46 225 46 L 305 46" stroke="${stroke}" stroke-width="1.7" fill="none"/>
            <path d="M 55 102 L 145 102 C 175 102 190 84 225 84 L 305 84" stroke="${stroke}" stroke-width="1.7" fill="none"/>
            <line x1="80" y1="65" x2="145" y2="65" stroke="${accent}" stroke-width="1.5"/>
            <polygon points="145,65 137,61 137,69" fill="${accent}"/>
            <line x1="225" y1="65" x2="290" y2="65" stroke="${accent}" stroke-width="1.8"/>
            <polygon points="290,65 282,61 282,69" fill="${accent}"/>
            <text x="108" y="55" font-size="10.5" text-anchor="middle" fill="${stroke}">A₁, v₁, P₁</text>
            <text x="256" y="38" font-size="10.5" text-anchor="middle" fill="${accent}">A₂, v₂ &gt; v₁, P₂ &lt; P₁</text>
          </svg>`,

        wave_doppler: `
          <svg viewBox="0 0 360 130" fill="none">
            <circle cx="195" cy="65" r="14" stroke="${muted}" stroke-width="1.2"/>
            <circle cx="206" cy="65" r="27" stroke="${muted}" stroke-width="1.2"/>
            <circle cx="218" cy="65" r="41" stroke="${accent}" stroke-width="1.4"/>
            <circle cx="230" cy="65" r="56" stroke="${stroke}" stroke-width="1.4"/>
            <circle cx="185" cy="65" r="4" fill="${accent}"/>
            <line x1="189" y1="65" x2="225" y2="65" stroke="${accent}" stroke-width="1.6"/>
            <polygon points="225,65 217,61 217,69" fill="${accent}"/>
            <text x="210" y="55" font-size="10.5" fill="${accent}" font-family="Newsreader, serif" font-style="italic">v_s</text>
            <text x="295" y="69" font-size="10.5" fill="${stroke}">f' &gt; f</text>
            <text x="64" y="69" font-size="10.5" fill="${muted}">f' &lt; f</text>
          </svg>`,

        ellipse_foci: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="55" y1="65" x2="305" y2="65" stroke="${muted}" stroke-width="1.1"/>
            <line x1="180" y1="12" x2="180" y2="118" stroke="${muted}" stroke-width="1.1"/>
            <ellipse cx="180" cy="65" rx="95" ry="44" fill="var(--accent-soft)" stroke="${stroke}" stroke-width="1.7"/>
            <circle cx="112" cy="65" r="3" fill="${accent}"/>
            <circle cx="248" cy="65" r="3" fill="${accent}"/>
            <circle cx="212" cy="24" r="2.8" fill="${stroke}"/>
            <line x1="112" y1="65" x2="212" y2="24" stroke="${accent}" stroke-width="1.4"/>
            <line x1="248" y1="65" x2="212" y2="24" stroke="${accent}" stroke-width="1.4"/>
            <text x="108" y="80" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">S'(-ae,0)</text>
            <text x="252" y="80" font-size="10.5" text-anchor="middle" fill="${accent}" font-family="Newsreader, serif" font-style="italic">S(ae,0)</text>
            <text x="220" y="18" font-size="10.5" fill="${stroke}" font-family="Newsreader, serif" font-style="italic">P(a cosθ, b sinθ)</text>
          </svg>`,

        titration_curve: `
          <svg viewBox="0 0 360 130" fill="none">
            <line x1="65" y1="108" x2="295" y2="108" stroke="${stroke}" stroke-width="1.4"/>
            <line x1="80" y1="112" x2="80" y2="16" stroke="${stroke}" stroke-width="1.4"/>
            <path d="M 85 95 C 125 90 155 86 172 62 C 188 38 215 28 280 24" stroke="${accent}" stroke-width="1.8" fill="none"/>
            <circle cx="172" cy="62" r="3.2" fill="${accent}"/>
            <circle cx="128" cy="90" r="2.8" fill="${stroke}"/>
            <text x="184" y="64" font-size="10.5" fill="${accent}">Equiv. Pt</text>
            <text x="128" y="80" font-size="10" text-anchor="middle" fill="${stroke}">pH = pKₐ</text>
            <text x="58" y="24" font-size="10.5" fill="${stroke}">pH</text>
            <text x="292" y="120" font-size="10.5" fill="${muted}">V_base</text>
          </svg>`
      };

      return diagrams[type] || diagrams.definite_integral;
    }
