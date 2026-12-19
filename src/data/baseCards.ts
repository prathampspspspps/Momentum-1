import type { Flashcard } from '../types';

    export const BASE_CARDS: Flashcard[] = [
      // --- PHYSICS (12 CARDS) ---
      {
        id: 1,
        subject: 'Physics',
        chapter: 'Rotational Dynamics',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Pure Rolling Acceleration on an Inclined Plane',
        subtitle: 'Rigid body of radius $R$ & radius of gyration $k$ rolling without slipping down incline $\\theta$',
        formula: 'a = \\frac{g\\sin\\theta}{1 + \\frac{k^2}{R^2}}, \\quad \\mu_{\\min} = \\frac{\\tan\\theta}{1 + \\frac{R^2}{k^2}}',
        variables: ['$I = mk^2$ (about CM)', '$\\beta = \\frac{k^2}{R^2}$ (shape factor)', '$\\theta$: angle of incline'],
        diagram: 'rolling_incline',
        testedYears: '2024, 2023, 2021, 2019',
        difficulty: 'Medium-Hard',
        trick: 'Memorize shape factor $\\beta = k^2/R^2$: Ring $= 1$, Disc/Solid Cylinder $= 1/2$, Hollow Sphere $= 2/3$, Solid Sphere $= 2/5$. Larger $\\beta$ means smaller acceleration $a$ and greater minimum friction $\\mu_{\\min}$ needed!',
        deriv: [
          'Translational: $mg\\sin\\theta - f_s = ma$',
          'Rotational about CM: $f_s R = I\\alpha = (mk^2)(a/R)$',
          'Eliminate $f_s = ma(k^2/R^2)$ to get $a$ and check $f_s \\le \\mu mg\\cos\\theta$.'
        ],
        trap: 'Static friction does ZERO work in pure rolling, so mechanical energy is conserved even though $f_s \\neq 0$. Also, friction points UP the incline during downward rolling.'
      },
      {
        id: 2,
        subject: 'Physics',
        chapter: 'Rotational Dynamics',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Parallel Axis Theorem & Sphere Moments of Inertia',
        subtitle: 'Moment of inertia about an axis parallel to CM axis at perpendicular distance $d$',
        formula: 'I = I_{\\text{cm}} + Md^2, \\quad I_{\\text{solid}} = \\frac{2}{5}MR^2, \\quad I_{\\text{hollow}} = \\frac{2}{3}MR^2',
        variables: ['$I_{\\text{cm}}$: inertia through CM', '$d$: separation between parallel axes', '$M$: total mass'],
        diagram: 'sphere_moi',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'For any tangent axis to a sphere: add $MR^2$ directly! Solid sphere tangent $= \\frac{7}{5}MR^2$; Hollow sphere tangent $= \\frac{5}{3}MR^2$.',
        deriv: [
          'Take $\\sum m_i (\\vec{r}_i + \\vec{d})^2 = \\sum m_i r_i^2 + d^2 \\sum m_i + 2\\vec{d}\\cdot\\sum m_i\\vec{r}_i$.',
          'Since $\\vec{r}_i$ is measured from CM, $\\sum m_i\\vec{r}_i = 0$, leaving $I_{\\text{cm}} + Md^2$.'
        ],
        trap: 'Never apply $I = I_1 + Md^2$ between two NON-CM parallel axes! Always go via the Centre of Mass axis first.'
      },
      {
        id: 3,
        subject: 'Physics',
        chapter: 'Gravitation',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Orbital Velocity, Escape Velocity & Binding Energy',
        subtitle: 'Satellite in circular orbit of radius $r$ around planet of mass $M$',
        formula: 'v_o = \\sqrt{\\frac{GM}{r}}, \\quad v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o^{\\text{surf}}, \\quad E = -\\frac{GMm}{2r}',
        variables: ['$K = \\frac{GMm}{2r}$ (Kinetic)', '$U = -\\frac{GMm}{r}$ (Potential)', '$|E| = K = -U/2$'],
        diagram: 'orbit_gravity',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Remember the golden ratio: $K : U : E = 1 : -2 : -1$. If a satellite drops to a lower orbit ($r$ decreases), $K$ INCREASES while total energy $E$ becomes more negative!',
        deriv: [
          'Equate centripetal force to gravity: $\\frac{mv_o^2}{r} = \\frac{GMm}{r^2} \\implies v_o = \\sqrt{GM/r}$.',
          'Total energy $E = K + U = \\frac{1}{2}mv_o^2 - \\frac{GMm}{r} = -\\frac{GMm}{2r}$.'
        ],
        trap: 'Escape velocity $v_e = \\sqrt{2GM/R}$ is independent of the projection angle AND mass of the projectile (ignoring air drag).'
      },
      {
        id: 4,
        subject: 'Physics',
        chapter: 'Electrostatics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Uniformly Charged Non-Conducting Sphere',
        subtitle: 'Electric field $E$ and electrostatic potential $V$ inside ($r < R$) and outside ($r \\ge R$)',
        formula: 'E_{\\text{in}} = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{kQr}{R^3}, \\quad V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)',
        variables: ['$V_{\\text{center}} = \\frac{3}{2}V_{\\text{surface}}$', '$k = \\frac{1}{4\\pi\\varepsilon_0}$', '$\\rho$: volume charge density'],
        diagram: 'charged_sphere',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Medium-Hard',
        trick: 'Inside a solid uniformly charged sphere, $E \\propto r$ linearly, and $V$ is an inverted parabola peaking at $1.5\\,V_{\\text{surf}}$ at $r=0$.',
        deriv: [
          'Gauss Law for $r < R$: $E(4\\pi r^2) = \\frac{1}{\\varepsilon_0} \\rho (\\frac{4}{3}\\pi r^3) \\implies E = \\frac{\\rho r}{3\\varepsilon_0}$.',
          'Integrate $V(r) - V(R) = -\\int_R^r E_{\\text{in}}\\,dr$ to obtain $\\frac{kQ}{2R^3}(3R^2 - r^2)$.'
        ],
        trap: 'Do NOT confuse with a conducting or hollow sphere, where $E_{\\text{in}} = 0$ and $V_{\\text{in}} = V_{\\text{surface}} = \\frac{kQ}{R}$ is constant throughout.'
      },
      {
        id: 5,
        subject: 'Physics',
        chapter: 'Electrostatics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Electric Field Inside a Spherical Cavity',
        subtitle: 'Uniformly charged sphere (density $\\rho$) with an off-center spherical cavity at displacement $\\vec{a}$',
        formula: '\\vec{E}_{\\text{cavity}} = \\frac{\\rho\\,\\vec{a}}{3\\varepsilon_0}',
        variables: ['$\\vec{a}$: vector from sphere center to cavity center', '$\\rho$: volume charge density'],
        diagram: 'gauss_cavity',
        testedYears: '2023, 2020, 2018',
        difficulty: 'Hard',
        trick: 'The field inside ANY spherical cavity inside a uniformly charged sphere is completely UNIFORM in both magnitude and direction ($\\parallel \\vec{a}$), independent of the cavity radius!',
        deriv: [
          'Superposition: Treat cavity as Sphere($+\\rho$) + Smaller Sphere($-\\rho$).',
          'At point $P$ inside cavity: $\\vec{E} = \\frac{\\rho \\vec{r}_1}{3\\varepsilon_0} - \\frac{\\rho \\vec{r}_2}{3\\varepsilon_0} = \\frac{\\rho(\\vec{r}_1 - \\vec{r}_2)}{3\\varepsilon_0} = \\frac{\\rho\\vec{a}}{3\\varepsilon_0}$.'
        ],
        trap: 'Outside the sphere, superposition still works (subtracting point-charge fields of $+Q$ and $-q_{\\text{cavity}}$), but the field is NOT uniform outside.'
      },
      {
        id: 6,
        subject: 'Physics',
        chapter: 'Capacitance',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Parallel Plate Capacitor with Partial Dielectric Slab',
        subtitle: 'Slab of thickness $t$ ($< d$) and dielectric constant $K$ inserted parallel to plates',
        formula: 'C = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}',
        variables: ['$A$: plate area', '$d$: plate separation', '$t$: slab thickness'],
        diagram: 'capacitor_dielectric',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Think of air gap $(d-t)$ as having $K=1$ and the slab as reducing effective electrical distance from $t$ to $t/K$. For a conducting metal slab ($K \\to \\infty$), $C = \\frac{\\varepsilon_0 A}{d - t}$.',
        deriv: [
          'Potential difference $V = E_0(d-t) + \\frac{E_0}{K}t = \\frac{\\sigma}{\\varepsilon_0}(d - t + \\frac{t}{K})$.',
          'Since $C = Q/V = \\sigma A / V$, the result follows immediately.'
        ],
        trap: 'Check whether the battery remains connected ($V$ constant, $Q$ increases, energy $\\uparrow$) or disconnected ($Q$ constant, $V$ decreases, energy $\\downarrow$) before computing energy change!'
      },
      {
        id: 7,
        subject: 'Physics',
        chapter: 'Magnetism',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Axial Magnetic Field of a Circular Current Loop',
        subtitle: 'Loop of radius $R$ carrying current $I$ at axial distance $x$ from center',
        formula: 'B_{\\text{axis}} = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{center}} = \\frac{\\mu_0 I}{2R}',
        variables: ['$N$ turns: multiply by $N$', 'Arc of angle $\\theta$: $B = \\frac{\\mu_0 I \\theta}{4\\pi R}$'],
        diagram: 'magnetic_loop',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Points of inflection on $B(x)$ occur at $x = \\pm R/2$! That is why Helmholtz coils are separated by $d = R$ to create a maximally uniform magnetic field at the midpoint.',
        deriv: [
          'By Biot-Savart law, $dB = \\frac{\\mu_0 I dl}{4\\pi (R^2+x^2)}$.',
          'Radial components cancel; axial components $dB\\sin\\phi$ integrate over $2\\pi R$ with $\\sin\\phi = \\frac{R}{\\sqrt{R^2+x^2}}$.'
        ],
        trap: 'For a circular arc at its center, $\\theta$ MUST be substituted in radians, not degrees.'
      },
      {
        id: 8,
        subject: 'Physics',
        chapter: 'Electromagnetic Induction',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Motional EMF in a Rotating Conducting Rod',
        subtitle: 'Rod of length $L$ rotating with angular speed $\\omega$ perpendicular to uniform field $B$',
        formula: '\\mathcal{E} = \\frac{1}{2} B \\omega L^2 = B \\pi f L^2',
        variables: ['$B$: perpendicular magnetic field', '$\\omega = 2\\pi f$: angular speed', '$L$: rod length'],
        diagram: 'rotating_rod',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Use average velocity $v_{\\text{avg}} = \\frac{0 + \\omega L}{2} = \\frac{\\omega L}{2}$ in $\\mathcal{E} = B v_{\\text{avg}} L$. If pivoted at a distance $a$ from one end, $\\mathcal{E}_{\\text{ends}} = \\frac{1}{2}B\\omega(L_1^2 - L_2^2)$!',
        deriv: [
          'Element $dr$ at distance $r$ has speed $v = \\omega r$, generating $d\\mathcal{E} = B(\\omega r)dr$.',
          'Integrate from $r=0$ to $L$: $\\mathcal{E} = B\\omega \\int_0^L r\\,dr = \\frac{1}{2}B\\omega L^2$.'
        ],
        trap: 'For a solid metallic disc of radius $R$ rotating in $\\vec{B}$, the EMF between center and rim is STILL $\\frac{1}{2}B\\omega R^2$, regardless of how many spokes or sectors exist.'
      },
      {
        id: 9,
        subject: 'Physics',
        chapter: 'Alternating Current',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Series LCR Resonance & Quality Factor',
        subtitle: 'Resonant frequency $\\omega_0$, bandwidth $\\Delta\\omega$, and sharpness $Q$ of a series LCR circuit',
        formula: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
        variables: ['$\\Delta\\omega = \\frac{R}{L}$ (half-power bandwidth)', 'At resonance: $Z = R$, $\\cos\\phi = 1$'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'At resonance, $V_L = V_C = Q \\cdot V_{\\text{source}}$. Thus the voltage across the inductor or capacitor can be $Q$ times larger than the applied AC supply voltage!',
        deriv: [
          'Resonance occurs when $X_L = X_C \\implies \\omega_0 L = \\frac{1}{\\omega_0 C}$.',
          'At half-power frequencies ($I = I_{\\max}/\\sqrt{2}$), $|X_L - X_C| = R$, yielding $\\Delta\\omega = R/L$.'
        ],
        trap: 'Power factor $\\cos\\phi = R/Z$ is maximum ($=1$) at resonance, NOT when $X_L$ or $X_C$ individually is zero.'
      },
      {
        id: 10,
        subject: 'Physics',
        chapter: 'Ray Optics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Equivalent Power of a Silvered Thin Lens',
        subtitle: 'Light enters a thin lens, reflects off a silvered back face, and exits back into air',
        formula: 'P_{\\text{eq}} = 2P_L + P_M, \\qquad F_{\\text{eq}} = -\\frac{1}{P_{\\text{eq}}}',
        variables: ['$P_L = \\frac{1}{f_L}$ (lens power)', '$P_M = -\\frac{1}{f_M}$ (mirror power)', 'Convex mirror: $f_M > 0$; Concave: $f_M < 0$'],
        diagram: 'optics_lens',
        testedYears: '2024, 2021, 2018',
        difficulty: 'Hard',
        trick: 'The silvered lens acts as a MIRROR overall! A plano-convex lens silvered on its flat side has $P_M = 0$, so $f_{\\text{eq}} = -f_L/2$ (acts like a concave mirror of focal length $R/[2(\\mu-1)]$).',
        deriv: [
          'Ray undergoes refraction through lens ($P_L$), reflection at mirror ($P_M$), and refraction back ($P_L$).',
          'Total optical power adds: $P_{\\text{eq}} = P_L + P_M + P_L = 2P_L + P_M$.'
        ],
        trap: 'Always apply mirror formula $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{F_{\\text{eq}}}$ for the combined system, NOT the lens formula!'
      },
      {
        id: 11,
        subject: 'Physics',
        chapter: 'Wave Optics',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'YDSE Fringe Shift with Thin Transparent Slab',
        subtitle: 'Slab of thickness $t$ and refractive index $\\mu$ placed in front of one slit',
        formula: '\\Delta y = \\frac{(\\mu - 1)t D}{d} = \\frac{(\\mu - 1)t}{\\lambda}\\,\\beta',
        variables: ['$\\beta = \\frac{\\lambda D}{d}$ (fringe width)', 'Optical path added: $(\\mu - 1)t$'],
        diagram: 'ydse_slab',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'The entire fringe pattern shifts WITHOUT changing fringe width $\\beta$, ALWAYS towards the slit in front of which the slab is inserted!',
        deriv: [
          'For central maximum, net optical path difference is zero: $S_2P - [S_1P + (\\mu-1)t] = 0$.',
          'Since $S_2P - S_1P = \\frac{yd}{D}$, setting equal to $(\\mu-1)t$ gives $\\Delta y$.'
        ],
        trap: 'If the question uses white light, different wavelengths shift by the same linear distance $\\Delta y$ (ignoring dispersion), so the central white fringe shifts cleanly.'
      },
      {
        id: 12,
        subject: 'Physics',
        chapter: 'Modern Physics',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Bohr Energy Levels & Hydrogen Spectrum Series',
        subtitle: 'Energy of $n$-th orbit in hydrogen-like atom of atomic number $Z$',
        formula: 'E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}, \\qquad \\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)',
        variables: ['$r_n = 0.529\\frac{n^2}{Z}$ Å', '$\\frac{1}{R} \\approx 911.6$ Å', '$hc \\approx 12400$ eV·Å'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Number of distinct emission lines when an electron de-excites from level $n$ to ground state ($1$) in a sample: $\\frac{n(n-1)}{2}$. From $n_2$ to $n_1$: $\\frac{(n_2-n_1)(n_2-n_1+1)}{2}$.',
        deriv: [
          'Quantization $mvr = \\frac{nh}{2\\pi}$ + Coulomb balance $\\frac{mv^2}{r} = \\frac{kZe^2}{r^2}$ gives $r_n \\propto n^2/Z$ and $E_n \\propto -Z^2/n^2$.'
        ],
        trap: 'For a SINGLE atom transitioning from $n=4$ to $n=1$, the maximum number of photons emitted is $n-1 = 3$, NOT $6$ (which applies to a large sample of atoms)!'
      },

      // --- MATHEMATICS (12 CARDS) ---
      {
        id: 13,
        subject: 'Mathematics',
        chapter: 'Definite Integration',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'King’s Property of Definite Integrals',
        subtitle: 'Replacing $x$ by $(a + b - x)$ leaves the definite integral invariant',
        formula: '\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx',
        variables: ['Special case: $\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$', 'Pair with $I + I = 2I$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Whenever an integrand looks like $\\frac{f(x)}{f(x) + f(a+b-x)}$, apply King’s property and add $I + I$: the integrand collapses to $1$, making the answer instantly $\\frac{b - a}{2}$!',
        deriv: [
          'Substitute $t = a + b - x \\implies dt = -dx$.',
          'Limits $x=a \\to t=b$ and $x=b \\to t=a$; flip limits to cancel the minus sign.'
        ],
        trap: 'Check continuity/integrability at endpoints before combining integrals, especially with $\\tan x$ or $\\ln(\\sin x)$.'
      },
      {
        id: 14,
        subject: 'Mathematics',
        chapter: 'Integral Calculus',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Newton–Leibniz Rule (Differentiation Under Integral)',
        subtitle: 'Derivative of a definite integral with variable limits $g(x)$ and $h(x)$',
        formula: '\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))\\,h\'(x) - f(g(x))\\,g\'(x)',
        variables: ['Applicable when $f$ is continuous', '$g(x), h(x)$ are differentiable'],
        diagram: 'definite_integral',
        testedYears: '2024, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Combine with L’Hôpital’s Rule on $\\frac{0}{0}$ limit problems containing integrals! Differentiate numerator using Leibniz rule and evaluate in 10 seconds.',
        deriv: [
          'Let $F\'(t) = f(t)$. Then $\\int_{g(x)}^{h(x)} f(t)\\,dt = F(h(x)) - F(g(x))$.',
          'Differentiate via Chain Rule: $F\'(h(x))h\'(x) - F\'(g(x))g\'(x)$.'
        ],
        trap: 'If the integrand ALSO contains $x$ explicitly, i.e., $f(x, t)$, you MUST isolate $x$ outside the integral first (or add $\\int_{g}^{h} \\frac{\\partial f}{\\partial x}\\,dt$) before applying Leibniz!'
      },
      {
        id: 15,
        subject: 'Mathematics',
        chapter: 'Area Under Curves',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'Area Enclosed Between Two Orthogonal Parabolas',
        subtitle: 'Parabolas $y^2 = 4ax$ and $x^2 = 4by$ intersecting at $(0,0)$ and $(4a^{1/3}b^{2/3},\\, 4a^{2/3}b^{1/3})$',
        formula: '\\text{Area} = \\frac{16ab}{3}',
        variables: ['Latus rectum lengths: $4a$ and $4b$', 'For $y^2 = 4ax$ & $y = mx$: $\\text{Area} = \\frac{8a^2}{3m^3}$'],
        diagram: 'two_parabolas',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Instant 5-second formula: Identify $4a$ and $4b$, then $\\text{Area} = \\frac{(4a)(4b)}{3} = \\frac{16ab}{3}$! Works even if curves are shifted like $(y-k)^2 = 4a(x-h)$ and $(x-h)^2 = 4b(y-k)$.',
        deriv: [
          'Intersection point $x_0 = 4a^{1/3}b^{2/3}$.',
          'Integrate $\\int_0^{x_0} (\\sqrt{4ax} - \\frac{x^2}{4b})\\,dx = \\frac{16ab}{3}$.'
        ],
        trap: 'Be careful with signs when the equation is $y^2 = 12x$ ($a=3$) vs $x^2 = -16y$ (take $|b|=4$ for area magnitude).'
      },
      {
        id: 16,
        subject: 'Mathematics',
        chapter: 'Conic Sections',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Focal Chord Properties of Standard Parabola',
        subtitle: 'Parabola $y^2 = 4ax$ with focal chord $PQ$ joining $P(at_1^2, 2at_1)$ and $Q(at_2^2, 2at_2)$',
        formula: 't_1 t_2 = -1, \\qquad PQ = a\\left(t_1 + \\frac{1}{t_1}\\right)^2 = 4a\\csc^2\\theta',
        variables: ['Harmonic mean of $SP, SQ$: $2a$', '$\\theta$: angle of chord with axis'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Medium',
        trick: 'Four rapid-fire JEE identities for a focal chord: (1) $t_1 t_2 = -1$, (2) Tangents at $P, Q$ are perpendicular and intersect on the directrix $x = -a$, (3) Circle on $PQ$ as diameter touches the directrix, (4) $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$.',
        deriv: [
          'Chord joining $t_1, t_2$ passes through $(a,0)$: slope condition gives $t_1 t_2 = -1$.',
          'Distance $PQ = SP + SQ = a(1+t_1^2) + a(1+t_2^2) = a(t_1 - t_2)^2$.'
        ],
        trap: 'Minimum length of a focal chord is the latus rectum $4a$ (at $\\theta = 90^\\circ$), NEVER $2a$.'
      },
      {
        id: 17,
        subject: 'Mathematics',
        chapter: 'Conic Sections',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Director Circle & Asymptote Angle of Hyperbola',
        subtitle: 'Standard hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ with eccentricity $e$',
        formula: 'x^2 + y^2 = a^2 - b^2, \\qquad \\theta_{\\text{asym}} = 2\\tan^{-1}\\!\\left(\\frac{b}{a}\\right), \\qquad e = \\sec\\left(\\frac{\\theta}{2}\\right)',
        variables: ['Asymptotes: $\\frac{x}{a} \\pm \\frac{y}{b} = 0$', 'Ellipse director circle: $x^2 + y^2 = a^2 + b^2$'],
        diagram: 'hyperbola_asym',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium-Hard',
        trick: 'For a rectangular hyperbola ($a = b$), $e = \\sqrt{2}$, asymptotes are perpendicular ($\\theta = 90^\\circ$), and the director circle shrinks to just the origin $(0,0)$!',
        deriv: [
          'Equation of tangent $y = mx \\pm \\sqrt{a^2 m^2 - b^2}$.',
          'Taking two perpendicular tangents ($m_1 m_2 = -1$) and eliminating $m$ gives $x^2 + y^2 = a^2 - b^2$.'
        ],
        trap: 'If $b > a$ ($e > \\sqrt{2}$), then $a^2 - b^2 < 0$, meaning NO real point exists from which two perpendicular tangents can be drawn to the hyperbola!'
      },
      {
        id: 18,
        subject: 'Mathematics',
        chapter: 'Straight Lines',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Foot of Perpendicular & Image of a Point in a Line',
        subtitle: 'Point $P(x_1, y_1)$ reflected across line $ax + by + c = 0$ to image $Q(x, y)$',
        formula: '\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\,\\frac{ax_1 + by_1 + c}{a^2 + b^2}',
        variables: ['Foot of perpendicular $M$: replace $-2$ with $-1$', '3D Plane $ax+by+cz+d=0$: add $\\frac{z-z_1}{c}$ symmetrically!'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Notice the exact same symmetric ratio works in BOTH 2D (line) and 3D (plane)! Just put $-1$ for Foot of Perpendicular and $-2$ for Image.',
        deriv: [
          'Vector $\\overrightarrow{PQ}$ is parallel to normal $(a, b)$, so $x - x_1 = \\lambda a, y - y_1 = \\lambda b$.',
          'Midpoint $\\left(\\frac{x+x_1}{2}, \\frac{y+y_1}{2}\\right)$ satisfies $ax+by+c=0$, solving for $\\lambda$.'
        ],
        trap: 'Do NOT use this formula for the image of a point in a 3D LINE! In 3D, a line needs parametric point $L(\\lambda)$ + dot product $\\overrightarrow{PM} \\cdot \\vec{b} = 0$.'
      },
      {
        id: 19,
        subject: 'Mathematics',
        chapter: '3D Geometry',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Shortest Distance Between Two Skew Lines',
        subtitle: 'Lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ in 3D space',
        formula: 'd = \\left| \\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|} \\right|',
        variables: ['If $d = 0$: lines intersect (coplanar)', 'Parallel lines ($\\vec{b}_1 = \\vec{b}_2 = \\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'To verify coplanarity of two lines in 10 seconds, just check if the scalar triple product $[\\vec{a}_2 - \\vec{a}_1\\; \\vec{b}_1\\; \\vec{b}_2] = 0$ via a $3\\times 3$ determinant!',
        deriv: [
          'Common perpendicular direction is $\\hat{n} = \\frac{\\vec{b}_1 \\times \\vec{b}_2}{|\\vec{b}_1 \\times \\vec{b}_2|}$.',
          'Projecting vector $(\\vec{a}_2 - \\vec{a}_1)$ onto $\\hat{n}$ yields the shortest distance.'
        ],
        trap: 'When given Cartesian lines $\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n}$, ALWAYS ensure coefficients of $x, y, z$ are $+1$ before reading direction ratios!'
      },
      {
        id: 20,
        subject: 'Mathematics',
        chapter: 'Vectors',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Vector Triple Product & Lagrange’s Identity',
        subtitle: 'Expansion of $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$ lying in the plane of $\\vec{b}$ and $\\vec{c}$',
        formula: '\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}',
        variables: ['$(\\vec{a} \\times \\vec{b}) \\times \\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$', 'Lagrange: $|\\vec{a}\\times\\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Mnemonic: "1-3-2 minus 1-2-3" for $\\vec{1} \\times (\\vec{2} \\times \\vec{3}) = (\\vec{1}\\cdot\\vec{3})\\vec{2} - (\\vec{1}\\cdot\\vec{2})\\vec{3}$. Notice the vector outside the bracket is dotted with the FARTHEST vector first!',
        deriv: [
          '$\\vec{a}\\times(\\vec{b}\\times\\vec{c})$ is perpendicular to $\\vec{b}\\times\\vec{c}$, so it lies in the plane of $\\vec{b}$ and $\\vec{c}$: $\\lambda\\vec{b} + \\mu\\vec{c}$.',
          'Dotting with $\\vec{a}$ gives $\\lambda(\\vec{a}\\cdot\\vec{b}) + \\mu(\\vec{a}\\cdot\\vec{c}) = 0$.'
        ],
        trap: 'Cross product is NOT associative: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) \\neq (\\vec{a}\\times\\vec{b})\\times\\vec{c}$ in general.'
      },
      {
        id: 21,
        subject: 'Mathematics',
        chapter: 'Binomial Theorem',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Binomial Coefficient Sums & Vandermonde Identity',
        subtitle: 'Key identities for $\\sum r\\binom{n}{r}$ and convolution sums $\\sum \\binom{n}{r}\\binom{m}{k-r}$',
        formula: '\\sum_{r=0}^n r\\binom{n}{r} = n 2^{n-1}, \\qquad \\sum_{r=0}^k \\binom{n}{r}\\binom{m}{k-r} = \\binom{n+m}{k}',
        variables: ['$\\sum r^2 \\binom{n}{r} = n(n+1)2^{n-2}$', '$\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'For any product of two binomial coefficients like $\\sum \\binom{n}{r}\\binom{n}{r+k}$, rewrite $\\binom{n}{r+k} = \\binom{n}{n-r-k}$ so the sum of bottom indices becomes constant ($n-k$), giving $\\binom{2n}{n-k}$ immediately!',
        deriv: [
          'Use $r\\binom{n}{r} = n\\binom{n-1}{r-1}$ or differentiate $(1+x)^n = \\sum \\binom{n}{r}x^r$ and put $x=1$.',
          'Vandermonde follows from comparing coefficient of $x^k$ in $(1+x)^n(1+x)^m = (1+x)^{n+m}$.'
        ],
        trap: 'Watch the starting index! Is the sum from $r=0$ or $r=1$? Missing the $r=0$ term changes $\\sum \\binom{n}{r}^2$ by $1$.'
      },
      {
        id: 22,
        subject: 'Mathematics',
        chapter: 'Complex Numbers',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Rotation Theorem (Coni Method) & Cube Roots of Unity',
        subtitle: 'Rotating vector $(z_1 - z_0)$ by angle $\\alpha$ anticlockwise to align with $(z_2 - z_0)$',
        formula: '\\frac{z_2 - z_0}{z_1 - z_0} = \\frac{|z_2 - z_0|}{|z_1 - z_0|}\\,e^{i\\alpha}, \\qquad 1 + \\omega + \\omega^2 = 0, \\;\\; \\omega^3 = 1',
        variables: ['Equilateral $\\triangle$: $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$', '$\\omega = e^{i 2\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Hard',
        trick: 'Factorization goldmine: $a^2 + ab + b^2 = (a - b\\omega)(a - b\\omega^2)$ and $a^2 - ab + b^2 = (a + b\\omega)(a + b\\omega^2)$. Also, $z_1, z_2, z_3$ form an equilateral triangle iff $z_1 + z_2\\omega + z_3\\omega^2 = 0$ (depending on orientation).',
        deriv: [
          'Write $z_2 - z_0 = r_2 e^{i(\\theta + \\alpha)}$ and $z_1 - z_0 = r_1 e^{i\\theta}$; dividing cancels $\\theta$ leaving $e^{i\\alpha}$.'
        ],
        trap: 'Always rotate from the TAIL-TO-HEAD direction with positive $\\alpha$ measured anticlockwise; reversing orientation flips $\\alpha \\to -\\alpha$.'
      },
      {
        id: 23,
        subject: 'Mathematics',
        chapter: 'Matrices & Determinants',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Adjoint Properties & Cayley–Hamilton Theorem',
        subtitle: 'For any $n \\times n$ square matrix $A$ ($n = 3$ most common in JEE)',
        formula: '|\\operatorname{adj}(A)| = |A|^{n-1}, \\quad \\operatorname{adj}(\\operatorname{adj}(A)) = |A|^{n-2}A, \\quad |\\operatorname{adj}(\\operatorname{adj}(A))| = |A|^{(n-1)^2}',
        variables: ['$A(\\operatorname{adj} A) = |A| I_n$', '$|k A| = k^n |A|$', 'Cayley-Hamilton: $A$ satisfies $\\det(A - \\lambda I)=0$'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'For a $2\\times 2$ matrix $A$, Cayley-Hamilton gives $A^2 - (\\text{tr } A)A + (\\det A)I = 0$. For $3\\times 3$: $A^3 - (\\text{tr } A)A^2 + \\frac{1}{2}[(\\text{tr } A)^2 - \\text{tr}(A^2)]A - (\\det A)I = 0$!',
        deriv: [
          'Take determinant of $A(\\operatorname{adj} A) = |A|I_n \\implies |A|\\,|\\operatorname{adj} A| = |A|^n$.',
          'Replacing $A$ by $\\operatorname{adj} A$ yields the nested adjoint formulas.'
        ],
        trap: 'Note that $|\\operatorname{adj}(kA)| = (k^{n-1})^n |A|^{n-1} = k^{n(n-1)} |A|^{n-1}$, NOT $k^{n-1}|A|^{n-1}$!'
      },
      {
        id: 24,
        subject: 'Mathematics',
        chapter: 'Probability & P&C',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Derangements Formula & Bayes’ Theorem',
        subtitle: 'Number of permutations of $n$ distinct items where NONE goes to its original position',
        formula: 'D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots + \\frac{(-1)^n}{n!}\\right)',
        variables: ['$D_1 = 0, \\; D_2 = 1, \\; D_3 = 2$', '$D_4 = 9, \\; D_5 = 44$', '$P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium',
        trick: 'Memorize $D_2=1, D_3=2, D_4=9, D_5=44$ directly! Also, $\\lim_{n\\to\\infty} \\frac{D_n}{n!} = \\frac{1}{e} \\approx 0.368$, and $D_n = \\text{nearest integer to } \\frac{n!}{e}$ for $n \\ge 1$.',
        deriv: [
          'Apply Principle of Inclusion–Exclusion (PIE) on sets $A_i$ where item $i$ sits in its own slot.'
        ],
        trap: 'For "exactly $k$ items in the right place", choose those $k$ in $\\binom{n}{k}$ ways and derange the rest: $\\binom{n}{k}D_{n-k}$.'
      },

      // --- CHEMISTRY (12 CARDS) ---
      {
        id: 25,
        subject: 'Chemistry',
        chapter: 'Chemical Kinetics',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'First-Order Kinetics & Pressure-Time Relation',
        subtitle: 'Gaseous reaction $A(g) \\to B(g) + C(g)$ ($1$ mole $\\to n$ moles) at constant $V$ and $T$',
        formula: 'k = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{P_0}{P_A}\\right) = \\frac{2.303}{t}\\log_{10}\\!\\left(\\frac{(n-1)P_0}{nP_0 - P_{\\text{total}}}\\right)',
        variables: ['$t_{1/2} = \\frac{0.693}{k}$ (indep. of $[A]_0$)', '$t_{99.9\\%} \\approx 10\\,t_{1/2}$', '$t_{75\\%} = 2\\,t_{1/2}$'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick percentage ladder for 1st order: $50\\% \\to 1\\,t_{1/2}$, $75\\% \\to 2\\,t_{1/2}$, $87.5\\% \\to 3\\,t_{1/2}$, $93.75\\% \\to 4\\,t_{1/2}$, $99\\% \\to 6.64\\,t_{1/2}$, $99.9\\% \\to 10\\,t_{1/2}$.',
        deriv: [
          'At time $t$: $P_A = P_0 - x$ and $P_{\\text{total}} = (P_0 - x) + nx = P_0 + (n-1)x$.',
          'Solve for $x = \\frac{P_{\\text{total}} - P_0}{n-1}$, then substitute $P_A = P_0 - x$ into $k = \\frac{1}{t}\\ln(P_0/P_A)$.'
        ],
        trap: 'Remember $P_{\\text{total}}$ at $t = \\infty$ is $n P_0$ ONLY if all products are gaseous and there is no inert gas initially present!'
      },
      {
        id: 26,
        subject: 'Chemistry',
        chapter: 'Electrochemistry',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Nernst Equation at 298 K & Gibbs Free Energy',
        subtitle: 'Cell potential $E_{\\text{cell}}$ as a function of reaction quotient $Q$ at $25\\,^{\\circ}\\text{C}$',
        formula: 'E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q, \\qquad \\Delta G^{\\circ} = -n F E^{\\circ}_{\\text{cell}}',
        variables: ['At equilibrium: $E_{\\text{cell}} = 0$, $Q = K_{\\text{eq}}$', '$\\log_{10} K_{\\text{eq}} = \\frac{n E^{\\circ}_{\\text{cell}}}{0.0591}$', '$F = 96500\\text{ C/mol}$'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Never add $E^{\\circ}$ values directly when combining two half-reactions to get a third half-reaction! Always add $\\Delta G^{\\circ} = -nFE^{\\circ}$, so $E^{\\circ}_3 = \\frac{n_1 E^{\\circ}_1 + n_2 E^{\\circ}_2}{n_3}$.',
        deriv: [
          'From thermodynamics: $\\Delta G = \\Delta G^{\\circ} + RT\\ln Q$.',
          'Substitute $\\Delta G = -nFE_{\\text{cell}}$ and $\\frac{2.303 RT}{F} \\approx 0.0591\\text{ V}$ at $298\\text{ K}$.'
        ],
        trap: 'Omit pure solids and pure liquids (like $\\text{Zn}(s), \\text{H}_2\\text{O}(l)$) from $Q$—only include aqueous ions (molarity) and gases (partial pressure in bar/atm)!'
      },
      {
        id: 27,
        subject: 'Chemistry',
        chapter: 'Solutions',
        yieldLabel: 'High Yield (JEE Main)',
        title: 'van ’t Hoff Factor ($i$) & Colligative Properties',
        subtitle: 'Correction for dissociation or association of solute in ideal dilute solutions',
        formula: '\\Delta T_b = i K_b m, \\quad \\pi = i C R T, \\quad \\alpha_{\\text{diss}} = \\frac{i - 1}{n - 1}, \\quad \\alpha_{\\text{assoc}} = \\frac{1 - i}{1 - \\frac{1}{n}}',
        variables: ['$n$: ions per unit (dissociation)', 'or $n$: molecules per aggregate (assoc.)', '$i = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'For strong electrolytes at 100% dissociation, $i = n$: $\\text{NaCl} \\to 2$, $\\text{CaCl}_2 \\to 3$, $\\text{K}_4[\\text{Fe(CN)}_6] \\to 5$. For benzoic acid dimerizing in benzene ($n=2$): $i = 1 - \\frac{\\alpha}{2}$.',
        deriv: [
          'Start with $1$ mole: $1 - \\alpha$ undissociated + $n\\alpha$ dissociated $= 1 + (n-1)\\alpha = i$.',
          'For association: $1 - \\alpha$ monomers + $\\frac{\\alpha}{n}$ aggregates $= 1 - (1 - \\frac{1}{n})\\alpha = i$.'
        ],
        trap: 'Watch complex ions! $\\text{K}_4[\\text{Fe(CN)}_6]$ gives $5$ ions, whereas $\\text{HgCl}_2$ or $\\text{CH}_3\\text{COOH}$ are weak electrolytes with $i < n$.'
      },
      {
        id: 28,
        subject: 'Chemistry',
        chapter: 'Thermodynamics & Real Gases',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Compressibility Factor ($Z$) & Boyle Temperature',
        subtitle: 'Deviation of van der Waals real gas from ideality at pressure $P$ and temperature $T$',
        formula: 'Z = \\frac{PV_m}{RT} = \\frac{V_m}{V_m - b} - \\frac{a}{V_m R T}, \\qquad T_B = \\frac{a}{R b}',
        variables: ['$Z < 1$: attractive forces dominate ($a$)', '$Z > 1$: repulsive volume dominates ($b$)', '$T_c = \\frac{8a}{27Rb} = \\frac{8}{27}T_B$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium-Hard',
        trick: 'At low $P$: $Z \\approx 1 - \\frac{a}{V_m RT} < 1$. At very high $P$: $Z \\approx 1 + \\frac{Pb}{RT} > 1$. For $\\text{H}_2$ & $\\text{He}$ at $298\\text{ K}$, $T > T_B$, so $Z > 1$ for ALL pressures!',
        deriv: [
          'Expand $(1 - b/V_m)^{-1} \\approx 1 + b/V_m + \\cdots$ to get $Z = 1 + (b - \\frac{a}{RT})\\frac{1}{V_m}$.',
          'Set the second virial coefficient $(b - \\frac{a}{RT}) = 0$ to obtain Boyle temperature $T_B = \\frac{a}{Rb}$.'
        ],
        trap: 'Liquefaction ease depends on $T_c \\propto a/b$ (primarily $a$), NOT $b$ alone! $\\text{NH}_3 > \\text{CO}_2 > \\text{CH}_4 > \\text{N}_2 > \\text{H}_2$.'
      },
      {
        id: 29,
        subject: 'Chemistry',
        chapter: 'Coordination Compounds',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Crystal Field Stabilization Energy (CFSE) & Splitting',
        subtitle: 'Octahedral splitting $\\Delta_o$ vs Tetrahedral splitting $\\Delta_t$ and spectrochemical series',
        formula: '\\text{CFSE}_{\\text{oct}} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P, \\qquad \\Delta_t = \\frac{4}{9}\\Delta_o',
        variables: ['Strong field if $\\Delta_o > P$ (low spin)', 'Weak field if $\\Delta_o < P$ (high spin)', 'Series: $\\text{I}^- < \\text{Cl}^- < \\text{F}^- < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'EXCEPTIONS to remember: (1) $4d$ and $5d$ metal complexes are ALWAYS low spin even with weak ligands like $\\text{Cl}^-$; (2) $\\text{Co}^{3+}$ with $\\text{H}_2\\text{O}$ or $\\text{C}_2\\text{O}_4^{2-}$ acts as STRONG field (diamagnetic $[\\text{Co(H}_2\\text{O)}_6]^{3+}$), whereas $[\\text{CoF}_6]^{3-}$ is high spin!',
        deriv: [
          'Barycenter conservation: $3(-0.4\\Delta_o) + 2(+0.6\\Delta_o) = 0$.',
          'Tetrahedral has only 4 ligands and non-axial approach, reducing splitting to $\\frac{4}{9}\\Delta_o$ (always high spin for $3d$).'
        ],
        trap: 'In $[\\text{Ni(CO)}_4]$, $\\text{Ni}(0)$ is $d^{10}$ with $sp^3$ (tetrahedral, diamagnetic), whereas $[\\text{Ni(CN)}_4]^{2-}$ is $d^8$ with $dsp^2$ (square planar, diamagnetic), and $[\\text{NiCl}_4]^{2-}$ is $sp^3$ (paramagnetic, 2 unpaired $e^-$)!'
      },
      {
        id: 30,
        subject: 'Chemistry',
        chapter: 'p-Block Elements',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'p-Block Hydride Boiling Points & Inert Pair Effect',
        subtitle: 'Anomalous boiling point order & stability of lower oxidation states down groups 13–15',
        formula: '\\text{Group 15 BP: } \\text{PH}_3 < \\text{AsH}_3 < \\mathbf{\\text{NH}_3} < \\text{SbH}_3 < \\text{BiH}_3',
        variables: ['Group 16: $\\text{H}_2\\text{S} < \\text{H}_2\\text{Se} < \\text{H}_2\\text{Te} \\ll \\mathbf{\\text{H}_2\\text{O}}$', 'Group 17: $\\text{HCl} < \\text{HBr} < \\text{HI} < \\mathbf{\\text{HF}}$', 'Inert pair: $\\text{Tl}^+ > \\text{Tl}^{3+}$, $\\text{Pb}^{2+} > \\text{Pb}^{4+}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Notice $\\text{NH}_3$ is NOT the highest in Group 15! Heavy van der Waals forces in $\\text{SbH}_3$ and $\\text{BiH}_3$ beat $\\text{NH}_3$’s H-bonding. Only $\\text{H}_2\\text{O}$ and $\\text{HF}$ top their groups completely!',
        deriv: [
          'Poor shielding by $4f$ (lanthanoid contraction) and $3d/4d/5d$ electrons pulls the $ns^2$ valence pair tightly toward the nucleus in heavy elements ($\\text{Tl, Pb, Bi}$).'
        ],
        trap: 'Stability of oxidation states flips oxidizing/reducing power: $\\text{PbO}_2$ ($+4$) and $\\text{NaBiO}_3$ ($+5$) are powerful OXIDIZING agents, while $\\text{SnCl}_2$ ($+2$) is a REDUCING agent!'
      },
      {
        id: 31,
        subject: 'Chemistry',
        chapter: 'd & f Block Elements',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'KMnO₄ Oxidizing Stoichiometry & Cr/Mn Anomalies',
        subtitle: 'pH-dependent reduction products of permanganate & chromate–dichromate equilibrium',
        formula: '\\text{MnO}_4^- \\xrightarrow{\\text{H}^+\\,(5e^-)} \\text{Mn}^{2+}, \\quad \\xrightarrow{\\text{neutral}\\,(3e^-)} \\text{MnO}_2, \\quad \\xrightarrow{\\text{OH}^-\\,(1e^-)} \\text{MnO}_4^{2-}',
        variables: ['Neutral $\\text{MnO}_4^-$: $\\text{I}^- \\to \\text{IO}_3^-$ (NOT $\\text{I}_2$!)', 'Acidic $\\text{MnO}_4^-$: $\\text{I}^- \\to \\text{I}_2$, $\\text{C}_2\\text{O}_4^{2-} \\to \\text{CO}_2$', '$2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Equivalent weights of $\\text{KMnO}_4$: Acidic $= M/5$, Neutral $= M/3$, Strongly Alkaline $= M/1$. Remember Chromate ($\\text{CrO}_4^{2-}$, yellow) turns into Dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$, orange) on adding acid!',
        deriv: [
          'Color of $\\text{MnO}_4^-$ (purple), $\\text{CrO}_4^{2-}$ (yellow), $\\text{Cr}_2\\text{O}_7^{2-}$ (orange) arises from Ligand-to-Metal Charge Transfer (LMCT), NOT $d\\text{–}d$ transitions (they are $d^0$)!'
        ],
        trap: 'Never acidify $\\text{KMnO}_4$ with $\\text{HCl}$ in titrations—$\\text{MnO}_4^-$ oxidizes $\\text{Cl}^-$ to $\\text{Cl}_2$ gas! Always use dilute $\\text{H}_2\\text{SO}_4$.'
      },
      {
        id: 32,
        subject: 'Chemistry',
        chapter: 'Chemical Bonding',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Fajan’s Rules & Group 2 Solubility Trends',
        subtitle: 'Covalent character in ionic bonds & competing lattice vs hydration enthalpy',
        formula: '\\text{Covalent Character} \\propto \\text{Polarizing Power } \\left(\\frac{q_+}{r_+^2}\\right) \\times \\text{Polarizability } (r_-)',
        variables: ['$\\text{SO}_4^{2-}$ solubility: $\\text{Be} > \\text{Mg} > \\text{Ca} > \\text{Sr} > \\text{Ba}$', '$\\text{OH}^-$ solubility: $\\text{Be} < \\text{Mg} < \\text{Ca} < \\text{Sr} < \\text{Ba}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium',
        trick: 'Solubility rule of thumb: When anion is MUCH larger than cation ($\\text{SO}_4^{2-}, \\text{CO}_3^{2-}$), lattice energy stays roughly constant down the group, so hydration energy wins $\\implies$ solubility DECREASES down the group. When anion is small ($\\text{OH}^-, \\text{F}^-$), lattice energy drops faster $\\implies$ solubility INCREASES!',
        deriv: [
          'Pseudo-noble-gas configuration ($18\\,e^-$, e.g., $\\text{Cu}^+, \\text{Ag}^+, \\text{Zn}^{2+}$) polarizes anions far more strongly than $8\\,e^-$ noble-gas cations of similar size ($\\text{AgCl}$ vs $\\text{NaCl}$).'
        ],
        trap: '$\\text{LiF}$ is sparingly soluble in water (high lattice energy), while $\\text{LiCl, LiBr, LiI}$ are soluble even in organic solvents like acetone/pyridine due to high covalent character!'
      },
      {
        id: 33,
        subject: 'Chemistry',
        chapter: 'Aldehydes & Ketones',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Aldol Condensation vs Cannizzaro Reaction',
        subtitle: 'Reactivity of $\\alpha$-H vs no $\\alpha$-H carbonyls with dilute vs concentrated base',
        formula: '\\text{R-CH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH},\\, \\Delta} \\alpha,\\beta\\text{-unsat. aldehyde}, \\qquad 2\\,\\text{Ar-CHO} \\xrightarrow{\\text{conc. NaOH}} \\text{Ar-CH}_2\\text{OH} + \\text{Ar-COO}^-',
        variables: ['Aldol requires $\\ge 1$ acidic $\\alpha$-H', 'Cannizzaro requires ZERO $\\alpha$-H', 'Cross-Cannizzaro: $\\text{HCHO}$ is ALWAYS oxidized'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'In Cross-Cannizzaro between $\\text{HCHO}$ and $\\text{Ph-CHO}$, $\\text{HCHO}$ is more electrophilic so $\\text{OH}^-$ attacks $\\text{HCHO}$ first, transferring $\\text{H}^-$ to $\\text{Ph-CHO}$ $\\implies$ products are $\\text{HCOONa}$ + $\\text{Ph-CH}_2\\text{OH}$!',
        deriv: [
          'Aldol RDS: nucleophilic attack of enolate on second carbonyl (or enolate formation in dilute base).',
          'Cannizzaro RDS: hydride ($\\text{H}^-$) transfer from tetrahedral dianion/monoanion to the second aldehyde.'
        ],
        trap: 'Isobutyraldehyde $(\\text{CH}_3)_2\\text{CH-CHO}$ HAS an $\\alpha$-H, yet at high temperature with conc. $\\text{NaOH}$ it undergoes Cannizzaro instead of aldol condensation (steric hindrance + no $\\alpha$-H left for dehydration in aldol product)!'
      },
      {
        id: 34,
        subject: 'Chemistry',
        chapter: 'Haloalkanes & Mechanism',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'SN1 vs SN2 Stereochemistry & Bridgehead Trap',
        subtitle: 'Carbocation stability vs steric hindrance & solvent effects',
        formula: 'r_{S_N1} = k[\\text{R-X}] \\; (3^\\circ > 2^\\circ > 1^\\circ), \\qquad r_{S_N2} = k[\\text{R-X}][\\text{Nu}^-] \\; (\\text{Me} > 1^\\circ > 2^\\circ \\gg 3^\\circ)',
        variables: ['$S_N1$: Polar protic solvent, racemization + rearrangement', '$S_N2$: Polar aprotic (DMSO, DMF, acetone), 100% inversion'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Bridgehead halides (like 1-bromobicyclo[2.2.1]heptane) undergo NEITHER $S_N1$ (Bredt’s rule: bridgehead $C^+$ cannot become planar $sp^2$) NOR $S_N2$ (backside attack blocked by cage)!',
        deriv: [
          'In $S_N1$, ion-pair shielding slightly favors inversion over retention (partial racemization, NOT exact 50:50).',
          'In $S_N2$, nucleophile attacks $180^\\circ$ opposite to leaving group via a pentavalent trigonal bipyramidal transition state.'
        ],
        trap: '$\\alpha$-haloketones ($\\text{R-CO-CH}_2\\text{-X}$) and benzyl/allyl halides react extraordinarily FAST in $S_N2$ due to transition-state conjugation, AND fast in $S_N1$ (benzyl/allyl) via resonance-stabilized carbocations!'
      },
      {
        id: 35,
        subject: 'Chemistry',
        chapter: 'Alcohols, Phenols & Ethers',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Reimer–Tiemann Reaction & Phenol Reactions',
        subtitle: 'Formylation of phenol using $\\text{CHCl}_3$ / aq. $\\text{NaOH}$ via dichlorocarbene intermediate',
        formula: '\\text{Ph-OH} \\xrightarrow{\\text{CHCl}_3,\\, \\text{NaOH},\\; 340\\text{ K}} \\xrightarrow{\\text{H}^+} \\text{Salicylaldehyde } (\\text{ortho major})',
        variables: ['Electrophile: neutral $: \\text{CCl}_2$ (singlet carbene, $6\\,e^-$)', 'If $\\text{CCl}_4 / \\text{NaOH}$ used $\\implies$ Salicylic acid'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2022, 2020',
        difficulty: 'Medium',
        trick: 'Ortho-salicylaldehyde is major over para due to intramolecular H-bonding and chelation of $\\text{Na}^+$ between phenoxide $\\text{O}^-$ and the carbene! With $\\text{Br}_2 / \\text{H}_2\\text{O}$, phenol gives white ppt of 2,4,6-tribromophenol; with $\\text{Br}_2 / \\text{CS}_2$ at $273\\text{ K}$, it gives mono-bromo ($p$-major).',
        deriv: [
          '$\\text{CHCl}_3 + \\text{OH}^- \\rightleftharpoons \\text{CCl}_3^- + \\text{H}_2\\text{O} \\to :\\text{CCl}_2 + \\text{Cl}^-$.',
          'Phenoxide attacks electron-deficient $: \\text{CCl}_2$ at ortho position, followed by hydrolysis.'
        ],
        trap: 'If both ortho and para positions are occupied by methyl groups (e.g., 2,4,6-trimethylphenol or $p$-cresol), Reimer–Tiemann stops at a cyclohexadienone side-product containing a $-\\text{CHCl}_2$ group!'
      },
      {
        id: 36,
        subject: 'Chemistry',
        chapter: 'Amines',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Hofmann Bromamide vs Gabriel Phthalimide Synthesis',
        subtitle: 'Preparation of pure $1^{\\circ}$ amines with one carbon step-down (Hofmann) or $S_N2$ (Gabriel)',
        formula: '\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{KOH} \\longrightarrow \\text{R-NH}_2 + \\text{K}_2\\text{CO}_3 + 2\\text{KBr} + 2\\text{H}_2\\text{O}',
        variables: ['Hofmann: 100% RETENTION at chiral $R$', 'RDS: $R$ migration via isocyanate ($\\text{R-N=C=O}$)', 'Gabriel: pure aliphatic $1^\\circ$ amines ONLY'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Mnemonic for Hofmann stoichiometry: **1-1-4** ($1$ amide, $1\\text{ Br}_2$, $4\\text{ KOH}$). Because $R$ migrates intramolecularly with its bonding pair, chiral stereocenters retain 100% configuration!',
        deriv: [
          'Gabriel uses Phthalimide + $\\text{KOH}$ $\\to$ Potassium phthalimide + $\\text{R-X}$ ($S_N2$) $\\to$ $N$-alkylphthalimide $\\xrightarrow{\\text{N}_2\\text{H}_4\\text{ or OH}^-}$ $\\text{R-NH}_2$.'
        ],
        trap: 'Gabriel Phthalimide synthesis CANNOT prepare aniline ($\\text{Ar-NH}_2$) because aryl halides ($\\text{Ar-X}$) do not undergo $S_N2$ nucleophilic substitution!'
      },

      // =====================================================================
      // ADDITIONAL HIGH-YIELD JEE MAIN CARDS (37-48) — VERIFIED METADATA
      // =====================================================================
      {
        id: 37,
        subject: 'Physics',
        chapter: 'Kinematics & Projectile Motion',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Projectile from a Height & Time of Flight',
        subtitle: 'Projectile launched horizontally from height $H$ with speed $u$; or projected at angle $\\theta$ from a tower',
        formula: 'T = \\frac{u\\sin\\theta + \\sqrt{(u\\sin\\theta)^2 + 2gH}}{g}, \\quad R = u\\cos\\theta \\cdot T',
        variables: ['$H$: launch height above ground', '$\\theta$: launch angle above horizontal', '$g \\approx 9.8\\,\\text{m/s}^2$'],
        diagram: 'rolling_incline',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'For horizontal projection ($\\theta = 0$): time of flight depends ONLY on height, $T = \\sqrt{2H/g}$, while range $R = u\\sqrt{2H/g}$. The trajectory is ALWAYS a parabola $y = H - \\frac{gx^2}{2u^2}$ regardless of launch angle.',
        deriv: [
          'Vertical motion: $-H = (u\\sin\\theta)T - \\frac{1}{2}gT^2$, solved as quadratic in $T$.',
          'Horizontal range uses constant horizontal velocity: $R = (u\\cos\\theta)T$.'
        ],
        trap: 'When projecting from a tower DOWNWARD ($\\theta$ below horizontal), $\\sin\\theta$ becomes negative — the quadratic still gives a positive $T$, but the plus sign before the square root is essential to pick the physical root.'
      },
      {
        id: 38,
        subject: 'Physics',
        chapter: 'Work, Energy & Power',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Work–Energy Theorem & Variable Force Work',
        subtitle: 'Net work done on a particle equals change in kinetic energy; $W = \\int \\vec{F}\\cdot d\\vec{r}$',
        formula: 'W_{\\text{net}} = \\Delta K = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2, \\qquad P_{\\text{inst}} = \\vec{F}\\cdot\\vec{v}',
        variables: ['$W_{\\text{spring}} = -\\frac{1}{2}kx^2$ (work by spring)', '$W_{\\text{friction}} = -\\mu_k mg\\,d$ (always path-dependent)'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'For a force given as $F(x)$ vs $x$ graph, the work done is simply the AREA under the curve (with sign). For spring $F = -kx$, this area is a triangle $\\frac{1}{2}kx^2$ — instant, no integration needed!',
        deriv: [
          'From Newton\'s 2nd law $F = m\\frac{dv}{dt} = mv\\frac{dv}{dx}$, integrate: $\\int F\\,dx = \\int mv\\,dv = \\frac{1}{2}m(v_f^2 - v_i^2)$.'
        ],
        trap: 'Work–Energy theorem applies only to the NET force (including friction). Friction does negative work that EXACTLY equals the mechanical energy lost as heat — do not "double-count" by subtracting friction separately.'
      },
      {
        id: 39,
        subject: 'Physics',
        chapter: 'Thermodynamics & KTG',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'First Law & Adiabatic vs Isothermal Work Relations',
        subtitle: 'Ideal gas undergoing isothermal ($T$ = const) vs adiabatic ($Q = 0$) processes',
        formula: '\\Delta U = Q - W, \\quad W_{\\text{iso}} = nRT\\ln\\!\\tfrac{V_f}{V_i}, \\quad W_{\\text{adi}} = \\frac{nR(T_i - T_f)}{\\gamma - 1} = \\frac{P_iV_i - P_fV_f}{\\gamma - 1}',
        variables: ['$\\gamma = C_P/C_V$', 'Adiabatic: $TV^{\\gamma-1} = \\text{const}$, $PV^\\gamma = \\text{const}$', 'Isothermal: $PV = \\text{const}$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'On a $PV$ diagram, the adiabatic curve is STEEPER than the isothermal curve because $\\gamma > 1$. For the same volume compression, adiabatic pressure rises more (since $T$ also increases). The work done BY the gas is the area under the $PV$ curve.',
        deriv: [
          'Isothermal: $\\Delta U = 0 \\implies Q = W = \\int_{V_i}^{V_f} \\frac{nRT}{V}dV = nRT\\ln(V_f/V_i)$.',
          'Adiabatic: $Q = 0 \\implies \\Delta U = -W \\implies nC_V(T_f - T_i) = -W$, using $C_V = R/(\\gamma-1)$.'
        ],
        trap: 'Sign convention: physics uses $W$ as work done BY the gas (positive on expansion); chemistry often uses the opposite. In $\\Delta U = Q - W$, expansion means $W > 0$, so $\\Delta U < Q$ — verify which convention the question uses!'
      },
      {
        id: 40,
        subject: 'Physics',
        chapter: 'Modern Physics — Dual Nature & Photoelectric Effect',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Photoelectric Effect & de Broglie Wavelength',
        subtitle: 'Photon of frequency $\\nu$ hitting a metal of work function $\\phi$; electron de Broglie wavelength $\\lambda_e$',
        formula: 'K_{\\max} = h\\nu - \\phi, \\quad V_0 = \\frac{K_{\\max}}{e}, \\quad \\lambda_e = \\frac{h}{p} = \\frac{12.27}{\\sqrt{V(\\text{volts})}}\\,\\text{Å}',
        variables: ['$h = 6.626\\times 10^{-34}\\,\\text{J·s}$', 'Threshold $\\nu_0 = \\phi/h$', '$\\lambda_e$ for accel. voltage $V$'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'For an electron accelerated through potential $V$ volts: $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}$ Å (non-relativistic). For a photon, $E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{Å})}$ — these two shortcut conversions solve 90% of JEE Main photoelectric MCQs instantly.',
        deriv: [
          'Einstein: $h\\nu = \\phi + K_{\\max}$. Below threshold $\\nu_0 = \\phi/h$, no emission regardless of intensity.',
          'de Broglie: $p = \\sqrt{2mE} = \\sqrt{2meV}$, so $\\lambda = h/\\sqrt{2meV} \\approx 12.27/\\sqrt{V}$ Å.'
        ],
        trap: 'Intensity changes the NUMBER of photoelectrons (current), NOT their kinetic energy. Stopping potential $V_0$ depends ONLY on frequency, not intensity — a common trap option in JEE Main.'
      },
      {
        id: 41,
        subject: 'Physics',
        chapter: 'Semiconductors & Logic Gates',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'PN Junction Diode & Boolean Logic Gate Identities',
        subtitle: 'Forward vs reverse bias of a pn-junction, plus universal NAND/NOR gate reductions',
        formula: 'V_\\gamma \\approx 0.7\\,\\text{V (Si)}, 0.3\\,\\text{V (Ge)}, \\quad \\overline{A\\cdot B} = \\text{NAND}, \\quad A\\cdot B = \\overline{\\overline{A}+\\overline{B}}',
        variables: ['De Morgan: $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$', 'NAND/NOR are universal gates'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy',
        trick: 'NAND and NOR are UNIVERSAL — any logic function can be built from just NANDs (or just NORs). For JEE Main truth-table questions, remember: AND is true only when ALL inputs are 1; OR is true when AT LEAST ONE input is 1; XOR is true when inputs DIFFER.',
        deriv: [
          'Forward bias: p-side at higher potential, depletion width shrinks, majority carriers flow once $V > V_\\gamma$.',
          'Reverse bias: depletion width grows, only tiny reverse saturation current $I_0$ flows (due to minority carriers).'
        ],
        trap: 'In a half-wave rectifier, only ONE diode conducts on positive half-cycles; output DC has ripple frequency = input AC frequency. In a full-wave bridge rectifier, ripple frequency is TWICE the input — this 2× factor is the most-tested rectifier trap.'
      },
      {
        id: 42,
        subject: 'Mathematics',
        chapter: 'Quadratic Equations',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Common Roots & Discriminant Conditions',
        subtitle: 'Two quadratics $ax^2+bx+c=0$ and $a\'x^2+b\'x+c\'=0$ sharing a common root',
        formula: '\\Delta = b^2 - 4ac, \\quad \\text{Common root: } (ac\'-a\'c)^2 = (bc\'-b\'c)(ab\'-a\'b)',
        variables: ['$\\Delta > 0$: two distinct real roots', '$\\Delta = 0$: equal roots', '$\\Delta < 0$: complex conjugate roots'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'For a common root $\\alpha$: substitute into both equations and eliminate $\\alpha^2$ and $\\alpha$ via cross-multiplication to obtain the symmetric condition $(ac\'-a\'c)^2 = (bc\'-b\'c)(ab\'-a\'b)$. If both roots are common, the coefficient ratios are equal: $a/a\' = b/b\' = c/c\'$.',
        deriv: [
          'If $\\alpha$ is common: $a\\alpha^2 + b\\alpha + c = 0$ and $a\'\\alpha^2 + b\'\\alpha + c\' = 0$.',
          'Treating as linear in $\\alpha^2$ and $\\alpha$, Cramer\'s rule gives the cross-condition above.'
        ],
        trap: 'Distinguish "exactly one common root" (use the cross-condition) from "both roots common" (proportional coefficients). Many JEE Main distractors exploit this confusion!'
      },
      {
        id: 43,
        subject: 'Mathematics',
        chapter: 'Sequence & Series',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'AM–GM–HM Inequality & Telescoping Series',
        subtitle: 'For positive reals $a_1, \\ldots, a_n$: the harmonic-geometric-arithmetic mean chain',
        formula: '\\text{HM} \\le \\text{GM} \\le \\text{AM}, \\quad \\text{AM} = \\tfrac{a+b}{2}, \\;\\text{GM} = \\sqrt{ab}, \\;\\text{HM} = \\tfrac{2ab}{a+b}',
        variables: ['Equality iff $a = b$', '$\\sum_{k=1}^n \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1}$ (telescoping)'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Telescoping shortcut: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, so $\\sum_{k=1}^{n} = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$. Similarly $\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\!\\left[\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right]$ collapses instantly.',
        deriv: [
          'AM–GM: by induction on $n$; equality holds iff all $a_i$ are equal.',
          'GM–HM follows by applying AM–GM to reciprocals $1/a_i$.'
        ],
        trap: 'AM–GM–HM inequality applies ONLY to POSITIVE reals. If even one term is zero or negative, the chain breaks — a frequent trap when $a_n = (-1)^n$ type sequences appear.'
      },
      {
        id: 44,
        subject: 'Mathematics',
        chapter: 'Trigonometry & Inverse Trigonometry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Multiple-Angle Identities & Principal Value Branches',
        subtitle: 'Double & triple angle formulas, plus principal ranges of $\\sin^{-1}, \\cos^{-1}, \\tan^{-1}$',
        formula: '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta, \\quad \\cos 2\\theta = 1 - 2\\sin^2\\theta, \\quad \\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\!\\tfrac{x+y}{1-xy}',
        variables: ['$\\sin^{-1}x \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$', '$\\cos^{-1}x \\in [0, \\pi]$', '$\\tan^{-1}x + \\tan^{-1}y$ needs $xy < 1$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Inverse-tan addition formula has TWO branches: if $xy < 1$ use $\\tan^{-1}\\!\\frac{x+y}{1-xy}$; if $xy > 1$ and $x, y > 0$, add $\\pi$ (i.e., $\\tan^{-1}\\!\\frac{x+y}{1-xy} + \\pi$). Forgetting this $\\pi$ shift when $xy > 1$ is the single most common inverse-trig error in JEE Main.',
        deriv: [
          'From $\\sin(2\\theta)$ expansion using angle-sum: $\\sin(\\theta+\\theta) = \\sin\\theta\\cos\\theta + \\cos\\theta\\sin\\theta$.',
          'Inverse-tan sum: set $\\alpha = \\tan^{-1}x, \\beta = \\tan^{-1}y$; then $\\tan(\\alpha+\\beta) = (x+y)/(1-xy)$.'
        ],
        trap: 'The principal value of $\\tan^{-1}$ is always in $(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$, so a naive formula $\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\!\\frac{x+y}{1-xy}$ can give a value OUTSIDE this interval when $xy > 1$ — adjust by $\\pm\\pi$ accordingly.'
      },
      {
        id: 45,
        subject: 'Mathematics',
        chapter: 'Differential Equations',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Linear First-Order ODE & Integrating Factor',
        subtitle: 'Linear ODE $\\frac{dy}{dx} + P(x)y = Q(x)$ solved via the integrating factor $\\mu(x) = e^{\\int P\\,dx}$',
        formula: 'y \\cdot e^{\\int P\\,dx} = \\int Q\\,e^{\\int P\\,dx}\\,dx + C, \\quad \\mu(x) = e^{\\int P(x)\\,dx}',
        variables: ['Homogeneous: $\\frac{dy}{dx} = F(y/x)$, substitute $y = vx$', 'Exact: $M\\,dx + N\\,dy = 0$ with $\\partial M/\\partial y = \\partial N/\\partial x$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'ALWAYS check whether the ODE is LINEAR first (coefficient of $dy/dx$ is 1, $y$ appears only to first power, and $y$ and $dy/dx$ are separate). If yes, the IF method gives the answer in one step. For homogeneous ODEs $dy/dx = F(y/x)$, the substitution $y = vx$ converts it to a separable ODE in $v$ and $x$.',
        deriv: [
          'Multiply $\\frac{dy}{dx} + Py = Q$ by $\\mu = e^{\\int P\\,dx}$: LHS becomes $\\frac{d}{dx}(\\mu y)$ by product rule.',
          'Integrate both sides: $\\mu y = \\int \\mu Q\\,dx + C$, then divide by $\\mu$.'
        ],
        trap: 'The IF method requires the ODE to be LINEAR in $y$ (or linear in $x$ after rewriting). If the equation is non-linear (e.g., Bernoulli $y\' + Py = Qy^n$), first substitute $v = y^{1-n}$ BEFORE applying IF — missing this substitution is the classic differential equations trap.'
      },
      {
        id: 46,
        subject: 'Chemistry',
        chapter: 'Chemical Equilibrium & Le Chatelier',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Reaction Quotient $Q_c$ & Shift Predictions',
        subtitle: 'For $aA + bB \\rightleftharpoons cC + dD$, comparing $Q_c$ to $K_c$ predicts direction of shift',
        formula: 'Q_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}, \\quad Q_c < K_c \\Rightarrow \\text{forward}, \\; Q_c > K_c \\Rightarrow \\text{reverse}',
        variables: ['$K_p = K_c (RT)^{\\Delta n_g}$', '$\\Delta n_g = (c+d) - (a+b)$', 'Add inert gas at const $V$: NO shift'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Le Chatelier shortcut: Increasing pressure (decreasing volume) shifts equilibrium toward the side with FEWER gas moles. Adding inert gas at constant VOLUME causes NO shift (partial pressures unchanged); adding at constant PRESSURE shifts toward more gas moles.',
        deriv: [
          'At equilibrium $Q_c = K_c$. Disturbing concentrations makes $Q_c \\neq K_c$, and the system shifts to restore equality.',
          'For gas-phase: $K_p = K_c(RT)^{\\Delta n_g}$ because $P_i = (n_i/V)RT = c_i RT$.'
        ],
        trap: 'Adding a CATALYST does NOT shift equilibrium — it speeds up both forward and reverse equally, only helping the system reach equilibrium FASTER. Catalysts never appear in $K_c$.'
      },
      {
        id: 47,
        subject: 'Chemistry',
        chapter: 'Coordination Chemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Crystal Field Splitting & CFSE of Octahedral Complexes',
        subtitle: 'Octahedral $d^n$ complex splitting into $t_{2g}$ (lower) and $e_g$ (upper) levels by $\\Delta_o$ (or $10Dq$)',
        formula: '\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + \\text{P.E.}, \\quad \\text{Strong field: low spin, pairing favored}',
        variables: ['Strong-field ligand (CN⁻, CO): low spin', 'Weak-field ligand (F⁻, H₂O): high spin', 'Pairing energy P competes with $\\Delta_o$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Spectrochemical series (memory hook "I Bought Colors Cause Of Funding From Neighbors"): I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < NO₂⁻ < CN⁻ < CO. Ligands right of H₂O are strong-field (low spin); left of H₂O are weak-field (high spin) for first-row transition metals.',
        deriv: [
          'In octahedral field, $d_{xy}, d_{yz}, d_{zx}$ ($t_{2g}$) avoid ligand axes and are stabilized by $-0.4\\Delta_o$; $d_{z^2}, d_{x^2-y^2}$ ($e_g$) point at ligands and are destabilized by $+0.6\\Delta_o$.',
          'Compare $\\Delta_o$ to pairing energy P: if $\\Delta_o > P$ (strong field), electrons pair in $t_{2g}$ before filling $e_g$.'
        ],
        trap: 'High-spin vs low-spin ONLY matters for $d^4, d^5, d^6, d^7$ octahedral configurations. For $d^1, d^2, d^3, d^8, d^9, d^{10}$ there is NO spin ambiguity — both strong and weak field give the same configuration!'
      },
      {
        id: 48,
        subject: 'Chemistry',
        chapter: 'Electrochemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Nernst Equation & Faraday\'s Laws of Electrolysis',
        subtitle: 'Cell potential at non-standard conditions; mass deposited at cathode by current $I$ over time $t$',
        formula: 'E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q, \\quad m = \\frac{M \\cdot I \\cdot t}{nF}, \\quad F = 96500\\,\\text{C/mol}$',
        variables: ['$n$: electrons transferred in balanced cell rxn', '$Q$: reaction quotient', '$M$: molar mass of deposited species'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'At 298 K, $RT/F \\ln 10 \\approx 0.0591$ V — the most-used constant in JEE Main electrochemistry. For electrolysis, Faraday\'s 1st law $m = ZIt$ with $Z = M/(nF)$; Faraday\'s 2nd law: masses deposited by SAME charge at different electrodes are in ratio of equivalent weights ($M/n$).',
        deriv: [
          '$\\Delta G = \\Delta G^{\\circ} + RT\\ln Q$ and $\\Delta G = -nFE$, so $-nFE = -nFE^{\\circ} + RT\\ln Q \\implies E = E^{\\circ} - \\frac{RT}{nF}\\ln Q$.',
          'At 298 K: $\\frac{RT}{F}\\ln 10 = 0.0591$ V gives the log10 form.'
        ],
        trap: 'In the Nernst equation, $Q$ uses the REACTION quotient (products/reactants) with exponents = stoichiometric coefficients — NOT the equilibrium constant $K$. At equilibrium $E_{\\text{cell}} = 0$ and $Q = K$, giving $E^{\\circ} = \\frac{0.0591}{n}\\log K$.'
      },

      // =====================================================================
      // EXPANDED JEE MAIN MASTER DECK (49-120): HIGH-WEIGHTAGE + UNIQUE TOPICS
      // =====================================================================

      // --- PHYSICS EXPANSION (49-72) ---
      {
        id: 49,
        subject: 'Physics',
        chapter: 'Current Electricity',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Balanced Wheatstone Bridge & Galvanometer Shunt',
        subtitle: 'Null condition in a 4-arm bridge and converting galvanometer ($G, I_g$) into ammeter/voltmeter',
        formula: '\\frac{P}{Q} = \\frac{R}{S}, \\qquad S_{\\text{shunt}} = \\frac{I_g G}{I - I_g}, \\qquad R_{\\text{series}} = \\frac{V}{I_g} - G',
        variables: ['$S_{\\text{shunt}}$: parallel for ammeter', '$R_{\\text{series}}$: series for voltmeter', 'Meter bridge: $X = R\\frac{100-l}{l}$'],
        diagram: 'wheatstone_bridge',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'When balanced ($PS = QR$), completely DELETE the middle galvanometer branch! Also if you interchange the battery and galvanometer in a balanced bridge, the null point stays unchanged. For ammeter scaling by factor $n = I/I_g$: $S = \\frac{G}{n-1}$; for voltmeter scaling $n = V/(I_g G)$: $R = (n-1)G$.',
        deriv: [
          'For ammeter: same voltage across $G$ and $S$ gives $I_g G = (I - I_g)S$.',
          'For voltmeter: total series resistance $G + R = V / I_g$.'
        ],
        trap: 'Ideal ammeter has ZERO resistance ($R_A \\to 0$); ideal voltmeter has INFINITE resistance ($R_V \\to \\infty$). In real circuits, ammeter effective resistance is $\\frac{GS}{G+S} < S$.'
      },
      {
        id: 50,
        subject: 'Physics',
        chapter: 'Current Electricity',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Maximum Power Transfer & Mixed Cell Grouping',
        subtitle: 'Power delivered to external load $R$ by a battery $(E, r)$, or $mn$ identical cells',
        formula: 'P_{\\max} = \\frac{E^2}{4r} \\text{ at } R = r, \\qquad I_{\\max} = \\frac{nE}{nr/m + R} \\text{ when } R = \\frac{nr}{m}',
        variables: ['$E, r$: EMF and internal resistance', '$n$ cells in series, $m$ rows in parallel', 'Efficiency at $P_{\\max}$: $50\\%$'],
        diagram: 'wheatstone_bridge',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'When two cells $(E_1, r_1)$ and $(E_2, r_2)$ are in parallel, treat them like a weighted average: $E_{\\text{eq}} = \\frac{E_1/r_1 + E_2/r_2}{1/r_1 + 1/r_2}$ and $\\frac{1}{r_{\\text{eq}}} = \\frac{1}{r_1} + \\frac{1}{r_2}$! Flip the sign of $E_2$ if polarity is reversed.',
        deriv: [
          'Power $P = I^2 R = \\frac{E^2 R}{(R+r)^2}$. Differentiating $\\frac{dP}{dR} = 0$ gives $R = r$.',
          'At $R = r$, terminal voltage $V = E/2$ and half the battery power dissipates internally.'
        ],
        trap: 'If a cell is BEING CHARGED (current enters $+\\text{ve}$ terminal), terminal potential difference is $V = E + Ir > E$, NOT $E - Ir$!'
      },
      {
        id: 51,
        subject: 'Physics',
        chapter: 'Units & Measurements',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Vernier Calipers, Screw Gauge & Error Propagation',
        subtitle: 'Least count (LC) formulas with zero error correction & percentage error rules',
        formula: '\\text{LC}_{\\text{VC}} = 1\\text{ MSD} - 1\\text{ VSD}, \\quad \\text{LC}_{\\text{SG}} = \\frac{\\text{Pitch}}{N_{\\text{CSD}}}, \\quad \\frac{\\Delta Z}{Z} = |a|\\frac{\\Delta A}{A} + |b|\\frac{\\Delta B}{B}',
        variables: ['Reading = MSR + (VSR × LC) − Zero Error', 'For $Z = A^a B^{-b}$: errors ALWAYS ADD'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy',
        trick: 'Golden zero-error rule: ALWAYS SUBTRACT Zero Error WITH SIGN! If zero error is $+0.03\\text{ cm}$, subtract $+0.03\\text{ cm}$; if negative zero error $-0.02\\text{ cm}$, subtract $(-0.02) = +0.02\\text{ cm}$. For negative zero error on $N$-division circular scale hitting $k$: $\\text{ZE} = -(N - k)\\times\\text{LC}$.',
        deriv: [
          'Take $\\ln Z = a\\ln A - b\\ln B$, differentiate: $\\frac{dZ}{Z} = a\\frac{dA}{A} - b\\frac{dB}{B}$.',
          'For maximum fractional error, take absolute values of all exponents: $|a|$ and $|b|$.'
        ],
        trap: 'Watch non-standard Vernier scales in JEE Main where $n$ VSD = $(n+1)$ MSD or $10$ VSD = $8$ MSD! Always calculate $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$ from scratch instead of assuming $0.01\\text{ cm}$.'
      },
      {
        id: 52,
        subject: 'Physics',
        chapter: 'Laws of Motion & Friction',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Two-Block Friction System & Wedge Pseudo-Force',
        subtitle: 'Maximum force before slipping between stacked blocks ($m_1$ on $m_2$), plus accelerating wedge',
        formula: 'a_{\\max} = \\mu g, \\quad F_{\\max} = (m_1 + m_2)\\mu g, \\quad a_{\\text{wedge}} = g\\tan\\theta',
        variables: ['Lower block pushed on smooth floor', 'Upper block driven solely by friction', 'Block stationary on smooth wedge at $a = g\\tan\\theta$'],
        diagram: 'rolling_incline',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'For any two-block stacked system where force acts on ONE block: (1) Assume both move together with $a_{\\text{sys}} = F/(m_1+m_2)$; (2) Find the friction needed to accelerate the OTHER block ($f = m_{\\text{other}} a_{\\text{sys}}$); (3) Check if $f \\le f_{\\max} = \\mu N$. If yes, they move together!',
        deriv: [
          'On a smooth wedge accelerating horizontally at $a$, pseudo force $ma\\cos\\theta$ up the incline balances $mg\\sin\\theta$ down the incline.',
          'Setting $ma\\cos\\theta = mg\\sin\\theta$ gives $a = g\\tan\\theta$.'
        ],
        trap: 'If friction exists BETWEEN the floor and lower block ($\\mu_2$), first check if $F$ even overcomes floor static friction $\\mu_2(m_1+m_2)g$ before checking upper-block slipping!'
      },
      {
        id: 53,
        subject: 'Physics',
        chapter: 'Center of Mass & Collisions',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Elastic/Inelastic Collisions & Kinetic Energy Loss',
        subtitle: '1D collision of masses $m_1, m_2$ with coefficient of restitution $e$',
        formula: 'e = \\frac{v_2 - v_1}{u_1 - u_2}, \\qquad \\Delta K_{\\text{loss}} = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2(1 - e^2)',
        variables: ['Elastic ($e=1$): $\\Delta K = 0$', 'Perfectly inelastic ($e=0$): max loss', 'Bounce height after $n$ impacts: $h_n = e^{2n}h_0$'],
        diagram: 'shm_spring',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Reduced mass shortcut! Memorize $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2 (1 - e^2)$ where $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$—saves 2 minutes of algebra! For an elastic collision ($e=1$) between equal masses ($m_1 = m_2$), velocities simply SWAP; in 2D with target at rest, angle between them is $90^\\circ$!',
        deriv: [
          'Combine momentum conservation $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$ with relative velocity $v_2 - v_1 = e(u_1 - u_2)$.',
          'For bouncing ball total distance: $H = h_0\\left(\\frac{1 + e^2}{1 - e^2}\\right)$, total time $T = \\sqrt{\\frac{2h_0}{g}}\\left(\\frac{1+e}{1-e}\\right)$.'
        ],
        trap: 'In an oblique collision against a smooth wall/plane, apply $e$ ONLY along the COMMON NORMAL (line of impact), while velocity parallel to the tangent stays unchanged!'
      },
      {
        id: 54,
        subject: 'Physics',
        chapter: 'Simple Harmonic Motion',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Spring-Block SHM, Cut Springs & Reduced Mass',
        subtitle: 'Time period $T$ of single, series/parallel springs, and two-mass spring oscillator',
        formula: 'T = 2\\pi\\sqrt{\\frac{m}{k_{\\text{eff}}}}, \\quad T_{\\text{2-mass}} = 2\\pi\\sqrt{\\frac{\\mu}{k}}, \\quad k_{\\text{cut}} \\cdot l_{\\text{cut}} = k \\cdot l',
        variables: ['Parallel: $k_{\\text{eff}} = k_1 + k_2$', 'Series: $\\frac{1}{k_{\\text{eff}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$', '$\\mu = \\frac{m_1 m_2}{m_1 + m_2}$'],
        diagram: 'shm_spring',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Spring constant $k$ is inversely proportional to length: cutting a spring of constant $k$ into $n$ equal pieces makes EACH piece have stiffness $nk$! Joining all $n$ pieces in parallel gives $k_{\\text{eq}} = n^2 k$ (period drops by factor $n$).',
        deriv: [
          'Two masses attached to a spring oscillate around their fixed CM with individual amplitudes $A_1/A_2 = m_2/m_1$.',
          'Relative equation $\\mu \\ddot{x}_{\\text{rel}} = -k x_{\\text{rel}}$ gives $T = 2\\pi\\sqrt{\\mu/k}$.'
        ],
        trap: 'If a block is attached BETWEEN two walls by springs on opposite sides, those two springs are in PARALLEL ($k_{\\text{eq}} = k_1 + k_2$), NOT series, because both stretch/compress by the exact same displacement $x$!'
      },
      {
        id: 55,
        subject: 'Physics',
        chapter: 'Fluid Mechanics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Bernoulli’s Equation, Torricelli Efflux & Stokes’ Law',
        subtitle: 'Streamline energy conservation, tank orifice exit speed, and viscous terminal velocity',
        formula: 'P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const}, \\quad v_{\\text{efflux}} = \\sqrt{2gh}, \\quad v_T = \\frac{2 r^2 (\\rho - \\sigma) g}{9\\eta}',
        variables: ['Range from hole at depth $h$ in tank $H$: $R = 2\\sqrt{h(H-h)}$', '$R_{\\max} = H$ at $h = H/2$', 'Stokes drag: $F_v = 6\\pi\\eta r v$'],
        diagram: 'fluid_bernoulli',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Terminal velocity $v_T \\propto r^2$! If $8$ identical spherical raindrops coalesce into $1$ big drop ($R = 8^{1/3}r = 2r$), the new terminal velocity becomes $2^2 = 4$ times larger!',
        deriv: [
          'Apply Bernoulli between free surface ($P_0, v\\approx 0, H$) and orifice ($P_0, v, H-h$): $v = \\sqrt{2gh}$.',
          'Equate weight $-$ buoyancy $= 6\\pi\\eta r v_T$ to obtain $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}$.'
        ],
        trap: 'If orifice area $a$ is NOT negligible compared to tank area $A$, Torricelli’s speed increases to $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$ via continuity $A v_{\\text{top}} = a v$!'
      },
      {
        id: 56,
        subject: 'Physics',
        chapter: 'Surface Tension & Elasticity',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Excess Pressure, Capillary Rise & Elastic Energy',
        subtitle: 'Pressure inside soap bubbles/drops, Jurin’s capillary height, and stretched wire energy',
        formula: '\\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{soap}} = \\frac{4T}{R}, \\quad h = \\frac{2T\\cos\\theta}{\\rho g r}, \\quad u = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}',
        variables: ['Two soap bubbles coalescing isothermally: $R^2 = R_1^2 + R_2^2$ (vacuum)', 'Contact angle $\\theta < 90^\\circ$: rises', 'Thermal stress: $\\sigma = Y\\alpha\\Delta T$'],
        diagram: 'fluid_bernoulli',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'When two soap bubbles of radii $r_1 < r_2$ are connected by a tube, air ALWAYS flows from the SMALLER bubble ($r_1$, higher pressure $4T/r_1$) into the LARGER bubble ($r_2$, lower pressure)! For insufficient capillary length $L < h$, water does NOT overflow—the meniscus flattens so $R_{\\text{meniscus}} L = \\text{const}$!',
        deriv: [
          'Soap bubble has TWO liquid-air interfaces (inner + outer), doubling $\\Delta P$ from $\\frac{2T}{R}$ to $\\frac{4T}{R}$.',
          'Surface energy released on coalescence of $n$ identical drops into $1$ big drop: $\\Delta U = 4\\pi R^2 T (n^{1/3} - 1)$.'
        ],
        trap: 'Isothermal coalescence in AIR (pressure $P_0$) obeys $P_0(R^3 - r_1^3 - r_2^3) + \\frac{4T}{3}\\dots$? Wait: actually $P_1 V_1 + P_2 V_2 = P V$, which gives $P_0(R^3 - r_1^3 - r_2^3) + 4T(R^2 - r_1^2 - r_2^2) = 0$; ONLY in vacuum ($P_0=0$) does it simplify to $R^2 = r_1^2 + r_2^2$!'
      },
      {
        id: 57,
        subject: 'Physics',
        chapter: 'Heat Transfer & Radiation',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Thermal Conduction, Newton’s Cooling & Wien’s Law',
        subtitle: 'Steady-state thermal resistance, average cooling rate approximation, and blackbody radiation',
        formula: 'H = \\frac{\\Delta T}{R_{\\text{th}}}, \\quad R_{\\text{th}} = \\frac{L}{kA}, \\quad \\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right), \\quad \\lambda_m T = b',
        variables: ['Stefan-Boltzmann: $P = e\\sigma A T^4$', 'Wien’s constant $b \\approx 2.898\\times 10^{-3}\\text{ m·K}$', 'Cooling rate: $\\frac{dT}{dt} \\propto \\frac{eA}{mc}(T^4 - T_0^4)$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Series rods of equal length & area: $k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$ (Harmonic Mean)! Parallel rods of equal area: $k_{\\text{eq}} = \\frac{k_1 + k_2}{2}$ (Arithmetic Mean)! For Newton’s Law of Cooling MCQs, ALWAYS use the average-temperature form $\\frac{T_1 - T_2}{t} = K(\\bar{T} - T_0)$—it takes 15 seconds without logs!',
        deriv: [
          'Thermal resistance $R_{\\text{th}} = \\frac{L}{kA}$ is exact electrical analog of $R = \\frac{L}{\\sigma A}$, with heat current $H = dQ/dt$ analogous to $I$.'
        ],
        trap: 'Remember the ratio trick for cooling spheres of the SAME material: solid vs hollow sphere of same outer radius $R$ have the SAME initial heat-loss rate $dQ/dt$, but the hollow sphere (smaller mass $m$) cools FASTER ($dT/dt \\propto 1/m$)!'
      },
      {
        id: 58,
        subject: 'Physics',
        chapter: 'KTG & Second Law',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'RMS / Average / Most Probable Speeds & Carnot Engine',
        subtitle: 'Maxwell speed distribution benchmarks for ideal gas ($M$ molar mass) & reversible heat engine',
        formula: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}, \\quad \\eta = 1 - \\frac{T_C}{T_H} = \\frac{W}{Q_H}',
        variables: ['Ratio $v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = 1 : 1.128 : 1.224$', 'Refrigerator $\\beta = \\frac{T_C}{T_H - T_C} = \\frac{1 - \\eta}{\\eta}$', '$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Instant memory ranking: $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$ (alphabetical backward? No: RMS has $3$, Avg has $8/\\pi \\approx 2.55$, MP has $2$). Also, two Carnot engines in series with equal efficiency satisfy $T_2 = \\sqrt{T_1 T_3}$; with equal work output, $T_2 = \\frac{T_1 + T_3}{2}$!',
        deriv: [
          'Carnot cycle: $\\frac{Q_C}{Q_H} = \\frac{T_C}{T_H}$ holds strictly for reversible engines.',
          'Refrigerator COP $\\beta = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C} = \\frac{T_C}{T_H - T_C}$.'
        ],
        trap: 'ALWAYS convert temperatures $T_H, T_C$ into KELVIN before plugging into $\\eta = 1 - T_C/T_H$! Celsius temperatures will ruin every Carnot calculation.'
      },
      {
        id: 59,
        subject: 'Physics',
        chapter: 'Waves & Sound',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Organ Pipes, Resonance Tube & Beat Frequency',
        subtitle: 'Fundamental frequencies of open vs closed pipes with end correction $e \\approx 0.6r$',
        formula: 'f_{\\text{open}} = \\frac{nv}{2(L + 2e)}, \\qquad f_{\\text{closed}} = \\frac{(2n-1)v}{4(L + e)}, \\qquad f_{\\text{beat}} = |f_1 - f_2|',
        variables: ['Open pipe: ALL harmonics ($1:2:3$)', 'Closed pipe: ODD harmonics ONLY ($1:3:5$)', 'End correction: $e = \\frac{l_2 - 3l_1}{2}$'],
        diagram: 'wave_doppler',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Resonance tube trick without knowing $e$: first resonance at $l_1 = \\lambda/4 - e$, second at $l_2 = 3\\lambda/4 - e$. Subtracting cancels $e$ completely: $\\lambda = 2(l_2 - l_1)$, so $v = 2f(l_2 - l_1)$! For beats when a tuning fork is FILED (mass drops $\\implies f \\uparrow$) or WAXED (mass rises $\\implies f \\downarrow$), check if beat frequency increases or decreases!',
        deriv: [
          'Open ends are displacement antinodes; closed end is a displacement node.',
          'Antinode sits slightly outside the open end at distance $e \\approx 0.6r$.'
        ],
        trap: 'If a tuning fork and a wire/pipe give $4\\text{ beats/s}$ and loading wax REDUCES beats to $2\\text{ beats/s}$, the fork started HIGHER ($f_{\\text{fork}} = f_{\\text{ref}} + 4$); if beats DROP to $0$ then rise again, remember $f_{\\text{fork}}$ could cross below $f_{\\text{ref}}$!'
      },
      {
        id: 60,
        subject: 'Physics',
        chapter: 'Waves & Sound',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Doppler Effect in Sound & Moving Reflector',
        subtitle: 'Apparent frequency $f\'$ when observer ($v_O$), source ($v_S$), and wind ($v_w$) move along line of sight',
        formula: 'f\' = f\\left(\\frac{v \\pm v_w \\pm v_O}{v \\pm v_w \\mp v_S}\\right), \\qquad f_{\\text{echo}} = f\\left(\\frac{v + v_{\\text{wall}}}{v - v_{\\text{wall}}}\\right)',
        variables: ['$v$: speed of sound in still air', '$v_w$: wind speed along $S \\to O$', 'Top: Observer; Bottom: Source'],
        diagram: 'wave_doppler',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Sign rule that NEVER fails: First draw the vector from Source $\\to$ Observer ($S \\to O$). Velocity of sound $v$ ALWAYS points along $S \\to O$. Any velocity ($v_O$ or $v_S$) trying to CLOSE the gap increases $f\'$ (put $+$ on top for $v_O$ toward $S$, $-$ on bottom for $v_S$ toward $O$)! For a moving wall/reflector, solve in 2 steps: wall receives $f_1$, then re-emits $f_1$ as a moving source!',
        deriv: [
          'Apparent wavelength emitted forward is $\\lambda\' = \\frac{v - v_S}{f}$.',
          'Observer meets wavefronts at relative speed $v + v_O$, so $f\' = \\frac{v + v_O}{\\lambda\'}$.'
        ],
        trap: 'If source or observer moves at an angle $\\theta$ to the line joining them, use ONLY the component along the line of sight ($v_S \\cos\\theta$ or $v_O \\cos\\theta$)—perpendicular velocity causes ZERO classical Doppler shift!'
      },
      {
        id: 61,
        subject: 'Physics',
        chapter: 'Magnetism',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Helical Motion in Magnetic Field & Parallel Wires',
        subtitle: 'Charge $q, m$ entering uniform $\\vec{B}$ at angle $\\theta$, plus force per unit length between currents',
        formula: 'r = \\frac{mv\\sin\\theta}{qB}, \\quad T = \\frac{2\\pi m}{qB}, \\quad \\text{Pitch} = (v\\cos\\theta)T, \\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
        variables: ['Same-direction currents: ATTRACT', 'Opposite-direction currents: REPEL', 'Kinetic energy in pure $\\vec{B}$: CONSTANT'],
        diagram: 'magnetic_loop',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Time period $T = \\frac{2\\pi m}{qB}$ and angular frequency $\\omega = \\frac{qB}{m}$ are COMPLETELY INDEPENDENT of particle speed $v$ and radius $r$ (for non-relativistic speeds)! For a proton, deuteron ($2m, q$), and $\\alpha$-particle ($4m, 2q$) accelerated through the SAME potential $V$: $r = \\frac{\\sqrt{2mV/q}}{B}$, so $r_p : r_d : r_\\alpha = 1 : \\sqrt{2} : \\sqrt{2}$!',
        deriv: [
          '$v_\\perp = v\\sin\\theta$ drives circular motion: $qv_\\perp B = mv_\\perp^2 / r$.',
          '$v_\\parallel = v\\cos\\theta$ remains unaccelerated along $\\vec{B}$, producing helical pitch $v_\\parallel T$.'
        ],
        trap: 'Remember beams of SAME-DIRECTION charged particles (like two electron beams) experience BOTH electrostatic repulsion AND magnetic attraction — at non-relativistic speeds $v \\ll c$, electric repulsion wins and they diverge!'
      },
      {
        id: 62,
        subject: 'Physics',
        chapter: 'Electromagnetic Waves',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'EM Wave Energy Density, Poynting Intensity & Radiation Pressure',
        subtitle: 'Relations between $E_0, B_0$, intensity $I$, displacement current $I_d$, and photon momentum transfer',
        formula: '\\frac{E_0}{B_0} = c, \\quad u_{\\text{avg}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}, \\quad I = u_{\\text{avg}} c, \\quad P_{\\text{rad}} = \\frac{I}{c}(1 + r)',
        variables: ['$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}$', '$\\hat{E} \\times \\hat{B} = \\hat{c}$ (propagation direction)', 'Reflectance $r=0$ (absorber), $r=1$ (mirror)'],
        diagram: 'ydse_slab',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Electric energy density and magnetic energy density in an EM wave are ALWAYS EXACTLY EQUAL ($u_E = u_B = \\frac{1}{2}u_{\\text{total}}$)! Also, radiation pressure on a perfectly reflecting mirror is $\\frac{2I}{c}$ (twice that of a black absorber $\\frac{I}{c}$).',
        deriv: [
          'Maxwell relation $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$ and $E = cB$ give $\\frac{1}{2}\\varepsilon_0 E^2 = \\frac{1}{2}\\frac{B^2}{\\mu_0}$.',
          'Force per unit area = momentum flux change $= \\frac{I}{c}$ (absorbed) or $\\frac{2I}{c}$ (reflected).'
        ],
        trap: 'When given $E = E_0 \\sin(kx - \\omega t)\\hat{j}$, check propagation direction carefully: $(kx - \\omega t)$ moves along $+\\hat{i}$, while $(kx + \\omega t)$ moves along $-\\hat{i}$! Then verify $\\hat{E} \\times \\hat{B} = \\hat{c}$ for $\\vec{B}$’s sign!'
      },
      {
        id: 63,
        subject: 'Physics',
        chapter: 'Ray Optics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Prism Minimum Deviation, TIR Grazing & Dispersion',
        subtitle: 'Refractive index formula at $\\delta_{\\min}$, condition for no emergence, and achromatic prisms',
        formula: '\\mu = \\frac{\\sin\\!\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\!\\left(\\frac{A}{2}\\right)}, \\qquad \\delta_{\\text{thin}} = (\\mu - 1)A, \\qquad \\sin i_c = \\frac{1}{\\mu}',
        variables: ['At $\\delta_m$: $i = e$, $r_1 = r_2 = A/2$', 'No emergence for any $i$: $A > 2i_c$', 'Dispersive power: $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$'],
        diagram: 'optics_lens',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Three instant prism checks: (1) At minimum deviation, the ray inside runs PARALLEL to the base (symmetric prism); (2) If $A > 2i_c$, NO ray can exit the second face regardless of incidence angle; (3) Condition for dispersion WITHOUT deviation: $(\\mu_y - 1)A + (\\mu\'_y - 1)A\' = 0$.',
        deriv: [
          'General prism laws: $r_1 + r_2 = A$ and $\\delta = i + e - A$.',
          'Setting $i = e \\implies r_1 = r_2 = A/2$ minimizes $\\delta$, giving $\\mu = \\frac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}$.'
        ],
        trap: 'Never use $\\delta = (\\mu - 1)A$ for a $60^\\circ$ equilateral prism! The thin-prism approximation works ONLY for small prism angles ($A \\le 10^\\circ$).'
      },
      {
        id: 64,
        subject: 'Physics',
        chapter: 'Wave Optics',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Single-Slit Diffraction, Resolving Power & Malus’s Law',
        subtitle: 'Minima positions for slit width $a$, Rayleigh criterion, Brewster angle, and polarizer chain',
        formula: 'a\\sin\\theta_n = n\\lambda \\;(\\text{minima}), \\quad \\text{Width}_{\\text{central}} = \\frac{2\\lambda D}{a}, \\quad I = I_0 \\cos^2\\theta, \\quad \\tan i_B = \\mu',
        variables: ['Telescope RP: $\\frac{D}{1.22\\lambda}$', 'Microscope RP: $\\frac{2\\mu\\sin\\theta}{1.22\\lambda}$', 'Unpolarized light through 1st polarizer: $I = I_0 / 2$'],
        diagram: 'ydse_slab',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Do NOT mix up YDSE and Single-Slit! In YDSE, $d\\sin\\theta = n\\lambda$ gives MAXIMA and all bright fringes have equal width $\\beta$. In Single-Slit Diffraction, $a\\sin\\theta = n\\lambda$ gives MINIMA and the central maximum is TWICE as wide ($2\\lambda D/a$) as secondary maxima!',
        deriv: [
          'Divide slit $a$ into $2n$ equal zones; pairwise destructive interference ($\\Delta x = \\lambda/2$) cancels completely when $a\\sin\\theta = n\\lambda$.',
          'At Brewster’s angle $i_B$, reflected and refracted rays are perpendicular ($i_B + r = 90^\\circ$), making reflected light 100% polarized.'
        ],
        trap: 'If unpolarized light of intensity $I_0$ enters TWO crossed polarizers ($90^\\circ$) with a 3rd polarizer inserted at $45^\\circ$ between them, final intensity is NOT zero—it is $\\frac{I_0}{2} \\cos^2 45^\\circ \\cos^2 45^\\circ = \\frac{I_0}{8}$!'
      },
      {
        id: 65,
        subject: 'Physics',
        chapter: 'Nuclear Physics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Radioactive Decay, Effective Half-Life & Q-Value',
        subtitle: 'Activity $A = \\lambda N$, parallel decay modes, and binding energy reaction $Q$-value',
        formula: 'N = N_0 e^{-\\lambda t} = \\frac{N_0}{2^{t/T_{1/2}}}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}, \\quad \\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2, \\quad Q = \\text{BE}_{\\text{products}} - \\text{BE}_{\\text{reactants}}',
        variables: ['Mean life $\\tau = 1/\\lambda = 1.44\\,T_{1/2}$', 'Parallel decay: $\\frac{1}{T_{\\text{eff}}} = \\frac{1}{T_1} + \\frac{1}{T_2}$', '$1\\text{ amu} \\approx 931.5\\text{ MeV}/c^2$'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Two-sign shortcut for $Q$-value: using MASSES, $Q = (m_{\\text{react}} - m_{\\text{prod}})c^2$; using BINDING ENERGIES, it flips to $Q = \\text{BE}_{\\text{prod}} - \\text{BE}_{\\text{react}}$! If $Q > 0$, reaction is exothermic and releases energy.',
        deriv: [
          'Rate $-dN/dt = (\\lambda_1 + \\lambda_2)N = \\lambda_{\\text{eff}}N$, so parallel decay constants add directly.',
          'Activity $A = \\lambda N$ also follows $A(t) = A_0 e^{-\\lambda t}$; $1\\text{ Ci} = 3.7\\times 10^{10}\\text{ Bq}$.'
        ],
        trap: 'When calculating $Q$-value using atomic masses, check $\\beta^+$ decay carefully: you MUST subtract $2 m_e c^2 = 1.022\\text{ MeV}$ from $(M_{\\text{parent}} - M_{\\text{daughter}})c^2$ because atomic mass includes orbital electrons!'
      },
      {
        id: 66,
        subject: 'Physics',
        chapter: 'Semiconductors',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Zener Diode Voltage Regulator & BJT Current Gains',
        subtitle: 'Breakdown regulation circuit with series $R_s$ and load $R_L$; transistor $\\alpha, \\beta$ gains',
        formula: 'I_s = \\frac{V_{\\text{in}} - V_Z}{R_s} = I_Z + I_L, \\qquad I_L = \\frac{V_Z}{R_L}, \\qquad \\beta = \\frac{\\alpha}{1 - \\alpha}, \\qquad I_E = I_B + I_C',
        variables: ['Zener operates in REVERSE breakdown', '$P_{Z,\\max} = V_Z I_{Z,\\max}$', 'Voltage gain $A_v = \\beta \\frac{R_C}{R_{\\text{in}}}$'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Four-step Zener recipe that gets 100% accuracy: (1) Remove the Zener and compute open-circuit $V_{RL} = V_{\\text{in}}\\frac{R_L}{R_s + R_L}$; (2) If $V_{RL} < V_Z$, Zener is OFF ($I_Z = 0$); (3) If $V_{RL} \\ge V_Z$, Zener turns ON and locks $V_L = V_Z$; (4) Compute $I_Z = I_s - I_L$!',
        deriv: [
          'From $I_E = I_B + I_C$, dividing by $I_C$ gives $\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 \\implies \\beta = \\frac{\\alpha}{1-\\alpha}$.'
        ],
        trap: 'Minimum input voltage needed to keep Zener ON is $V_{\\text{in, min}} = V_Z\\left(1 + \\frac{R_s}{R_L}\\right)$, and maximum allowed $V_{\\text{in}}$ is bounded by $I_s - I_L \\le I_{Z,\\max}$!'
      },
      {
        id: 67,
        subject: 'Physics',
        chapter: 'Rotational Dynamics (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Angular Momentum Conservation & IAOR Rolling Collision',
        subtitle: 'Conserving $\\vec{L}$ about contact point / hinge during impulsive hits without external torque',
        formula: '\\vec{L}_O = \\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}} + I_{\\text{cm}}\\vec{\\omega}, \\qquad v_{\\text{top}} = 2v_{\\text{cm}}, \\quad v_{\\text{bottom}} = 0',
        variables: ['Instantaneous Axis of Rotation (IAOR): contact point $P$', '$v_Q = \\omega \\cdot PQ$ for any point $Q$ on wheel'],
        diagram: 'rolling_incline',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Hard',
        trick: 'IAOR Magic: At any instant during pure rolling, the wheel behaves as if hinged at the bottom contact point $P$! So $K_{\\text{total}} = \\frac{1}{2}I_P \\omega^2$ directly, and the speed of ANY point on the rim at angle $\\theta$ from bottom is $2v_{\\text{cm}}\\sin(\\theta/2)$! When a sphere hits a rough floor or rod hits a peg, conserve $\\vec{L}$ about the impact point so impulsive friction has ZERO torque!',
        deriv: [
          'By parallel axis theorem $I_P = I_{\\text{cm}} + MR^2$. Then $\\frac{1}{2}I_P \\omega^2 = \\frac{1}{2}I_{\\text{cm}}\\omega^2 + \\frac{1}{2}M(\\omega R)^2$.'
        ],
        trap: 'Do NOT assume $\\vec{L} = I_{\\text{cm}}\\vec{\\omega}$ for a moving/translating rigid body! You MUST include the orbital term $\\vec{r}_{\\text{cm}} \\times M\\vec{v}_{\\text{cm}}$ unless the reference point $O$ is the CM itself or instantaneous rest point!'
      },
      {
        id: 68,
        subject: 'Physics',
        chapter: 'Gravitation (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Kepler’s Laws & Elliptical Orbit Vis-Viva Formula',
        subtitle: 'Areal velocity, period scaling, and satellite speed $v$ at distance $r$ on ellipse of semi-major axis $a$',
        formula: '\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}, \\quad T^2 = \\frac{4\\pi^2}{GM}a^3, \\quad v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right), \\quad E = -\\frac{GMm}{2a}',
        variables: ['$r_{\\min} = a(1-e)$, $r_{\\max} = a(1+e)$', '$2a = r_{\\min} + r_{\\max}$', 'At perihelion/aphelion: $r_1 v_1 = r_2 v_2$'],
        diagram: 'orbit_gravity',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium-Hard',
        trick: 'Vis-Viva shortcut: To jump from a circular orbit ($r_1$) to an elliptical transfer orbit reaching $r_2$, just compute $a = \\frac{r_1 + r_2}{2}$ and plug into $v^2 = GM(\\frac{2}{r_1} - \\frac{1}{a})$! Also at perihelion vs aphelion, $v_{\\max}/v_{\\min} = \\frac{1+e}{1-e}$.',
        deriv: [
          'Total energy $E = \\frac{1}{2}mv^2 - \\frac{GMm}{r} = -\\frac{GMm}{2a}$ rearranges directly to the Vis-Viva speed equation.',
          'Since gravitational force is central, torque $\\tau = 0 \\implies L = mrv\\sin\\phi$ is conserved everywhere.'
        ],
        trap: '$r_1 v_1 = r_2 v_2$ ONLY holds at aphelion and perihelion (where $\\vec{v} \\perp \\vec{r}$); at general points you MUST write $r_1 v_1 \\sin\\phi_1 = r_2 v_2 \\sin\\phi_2$!'
      },
      {
        id: 69,
        subject: 'Physics',
        chapter: 'Electrostatics (Unique)',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Electric Dipole Field at General Angle $\\theta$ & Equilibrium',
        subtitle: 'Short dipole $\\vec{p} = q\\vec{d}$ at $(r, \\theta)$, torque, work, and small-oscillation period',
        formula: 'E_{\\text{net}} = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}, \\quad V = \\frac{kp\\cos\\theta}{r^2}, \\quad \\tau = pE\\sin\\theta, \\quad U = -\\vec{p}\\cdot\\vec{E}',
        variables: ['Axial ($\\theta=0$): $E = \\frac{2kp}{r^3}$', 'Equatorial ($\\theta=90^\\circ$): $E = \\frac{kp}{r^3}$', 'Small oscillation: $T = 2\\pi\\sqrt{\\frac{I}{pE}}$'],
        diagram: 'gauss_cavity',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Angle of net electric field $\\vec{E}$ with radial vector $\\vec{r}$ satisfies $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$! So if $\\vec{E}$ is perpendicular to $\\vec{p}$ ($\\theta + \\alpha = 90^\\circ$), then $\\tan\\theta \\tan\\alpha = 1 \\implies \\tan\\theta = \\sqrt{2}$ ($\\theta \\approx 54.7^\\circ$)!',
        deriv: [
          'Take radial component $E_r = -\\frac{\\partial V}{\\partial r} = \\frac{2kp\\cos\\theta}{r^3}$ and transverse $E_\\theta = -\\frac{1}{r}\\frac{\\partial V}{\\partial \\theta} = \\frac{kp\\sin\\theta}{r^3}$.',
          'Combine $E_{\\text{net}} = \\sqrt{E_r^2 + E_\\theta^2} = \\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}$.'
        ],
        trap: 'Dipole in a NON-UNIFORM field experiences BOTH torque AND a net translational force $\\vec{F} = (\\vec{p}\\cdot\\nabla)\\vec{E} = p\\frac{dE}{dx}$ toward stronger field!'
      },
      {
        id: 70,
        subject: 'Physics',
        chapter: 'EMI & Inductance (Unique)',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Self/Mutual Inductance, Coupling $K$ & LR Circuit Transients',
        subtitle: 'Coaxial solenoids mutual inductance, series/parallel coupled inductors, and current growth/decay',
        formula: 'M = K\\sqrt{L_1 L_2}, \\quad L_{\\text{series}} = L_1 + L_2 \\pm 2M, \\quad I(t) = I_0\\left(1 - e^{-t/\\tau}\\right), \\quad \\tau = \\frac{L}{R}',
        variables: ['Solenoid $L = \\mu_0 n^2 A l$', 'Energy density $u_B = \\frac{B^2}{2\\mu_0}$', 'At $t = 0$: inductor acts as OPEN circuit'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Instant transient rule for LR and RC circuits: Just after switching ($t = 0^+$), an unenergized Inductor acts like an OPEN switch ($I=0$) and an uncharged Capacitor acts like a SHORT wire ($V=0$). At steady state ($t \\to \\infty$), they swap roles: Inductor = SHORT wire, Capacitor = OPEN switch!',
        deriv: [
          'By Kirchhoff loop: $E - IR - L\\frac{dI}{dt} = 0$, integrating gives $I(t) = \\frac{E}{R}(1 - e^{-Rt/L})$.',
          'Time constant $\\tau = L/R$ is time to reach $63.2\\%$ of steady current.'
        ],
        trap: 'For two coaxial solenoids of DIFFERENT cross-sections ($r_1 < r_2$), mutual inductance $M = \\mu_0 n_1 n_2 (\\pi r_1^2) l$ uses ONLY the SMALLER inner cross-section $\\pi r_1^2$, because magnetic flux is confined inside the inner solenoid!'
      },
      {
        id: 71,
        subject: 'Physics',
        chapter: 'Fluid Mechanics (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Rotating Liquid Paraboloid & Accelerated Container Tilt',
        subtitle: 'Free-surface shape of incompressible fluid under constant horizontal acceleration $a$ or spin $\\omega$',
        formula: '\\tan\\theta = \\frac{a}{g}, \\qquad z(r) = \\frac{\\omega^2 r^2}{2g}, \\qquad \\Delta P = \\rho a \\Delta x',
        variables: ['Max height difference between center & wall ($r=R$): $h = \\frac{\\omega^2 R^2}{2g}$', 'Air bubble in accelerated tank moves FORWARD (same as $\\vec{a}$)'],
        diagram: 'fluid_bernoulli',
        testedYears: '2023, 2021, 2019',
        difficulty: 'Medium-Hard',
        trick: 'Use effective gravity $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$! The liquid surface ALWAYS aligns perpendicular to $\\vec{g}_{\\text{eff}}$. For a rotating cylinder, the surface is a paraboloid whose volume below the apex is HALF the enclosing cylinder ($\\frac{1}{2}\\pi R^2 h$), so fluid rises by $h/2$ at the wall and drops by $h/2$ at the center!',
        deriv: [
          'In rotating frame, centrifugal potential $-\\frac{1}{2}m\\omega^2 r^2$ balances gravitational potential $mgz$, making $z = \\frac{\\omega^2 r^2}{2g}$ an equipotential surface.'
        ],
        trap: 'Inside an elevator falling freely ($a = g$ downward), $g_{\\text{eff}} = 0$, so buoyancy vanishes completely—an immersed cork or air bubble does NOT rise!'
      },
      {
        id: 72,
        subject: 'Physics',
        chapter: 'Modern Physics (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'X-Ray Cutoff Wavelength & Moseley’s Law',
        subtitle: 'Continuous Bremsstrahlung cutoff ($\\lambda_{\\min}$) and characteristic $K_\\alpha$ line scaling with $Z$',
        formula: '\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V(\\text{volts})}\\,\\text{Å}, \\qquad \\sqrt{\\nu} = a(Z - b), \\qquad \\frac{1}{\\lambda_{K_\\alpha}} = \\frac{3}{4}R(Z - 1)^2',
        variables: ['For $K_\\alpha$ line: screening $b = 1$', '$K_\\alpha$ transition: $n=2 \\to n=1$', '$\\lambda_{\\min}$ depends ONLY on tube voltage $V$'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Separating the two X-ray spectra in 5 seconds: Changing tube filament current changes INTENSITY only; changing accelerating voltage $V$ shifts $\\lambda_{\\min} \\propto 1/V$; changing the TARGET METAL ($Z$) shifts the sharp characteristic spikes ($K_\\alpha, K_\\beta$) via $(Z-1)^2$ while leaving $\\lambda_{\\min}$ fixed!',
        deriv: [
          'Moseley explained $K_\\alpha$ as an $n=2 \\to n=1$ jump where the remaining $1s$ electron screens nuclear charge from $Z$ down to $(Z-1)$.'
        ],
        trap: 'Characteristic $K$-series X-rays CANNOT appear at all unless $eV$ exceeds the $K$-shell ionization energy ($13.6(Z-1)^2\\text{ eV}$)—check $hc/\\lambda_{\\min}$ against the $K_\\alpha$ photon energy!'
      },

      // --- MATHEMATICS EXPANSION (73-96) ---
      {
        id: 73,
        subject: 'Mathematics',
        chapter: 'Limits & Continuity',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Indeterminate $1^{\\infty}$ Forms & Taylor Series Expansions',
        subtitle: 'Fast evaluation of $\\lim [f(x)]^{g(x)}$ when $f \\to 1, g \\to \\infty$, plus standard Maclaurin expansions',
        formula: '\\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)[f(x) - 1]}, \\qquad \\sin x = x - \\frac{x^3}{6} + \\cdots, \\quad \\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}',
        variables: ['$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$', '$\\tan x = x + \\frac{x^3}{3} + \\cdots$', '$\\frac{\\tan x - \\sin x}{x^3} \\to \\frac{1}{2}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Series expansions beat L’Hôpital’s rule 10-to-1 on messy fractions with $\\sin x, \\tan x, e^x, \\ln(1+x)$! Memorize $\\tan x - \\sin x \\approx \\frac{x^3}{2}$ and $\\sin x - x\\cos x \\approx \\frac{x^3}{3}$ so cubic-order limits finish in 5 seconds!',
        deriv: [
          'Write $L = \\lim e^{g(x)\\ln(1 + [f(x)-1])}$ and use $\\lim_{u\\to 0}\\frac{\\ln(1+u)}{u} = 1$ to reduce exponent to $g(x)[f(x)-1]$.'
        ],
        trap: 'Never apply $e^{\\lim g(f-1)}$ unless the base $f(x) \\to 1$ AND $g(x) \\to \\pm\\infty$! For $0^0$ or $\\infty^0$, you MUST take $\\ln y = g(x)\\ln f(x)$ instead.'
      },
      {
        id: 74,
        subject: 'Mathematics',
        chapter: 'Continuity & Differentiability',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Non-Differentiability of $|f(x)|$ & Functional Equations',
        subtitle: 'Checking sharp corners at roots of $|f(x)|$ and recognizing Cauchy functional templates',
        formula: 'f(x+y) = f(x) + f(y) \\Rightarrow f(x) = kx, \\qquad f(x+y) = f(x)f(y) \\Rightarrow f(x) = a^x',
        variables: ['$f(xy) = f(x) + f(y) \\Rightarrow k\\ln x$', '$f(xy) = f(x)f(y) \\Rightarrow x^k$', '$|f(x)|$ diff. at $f(a)=0$ iff $f\'(a)=0$'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Quick non-differentiability count for $|g(x)|$ or $\\max/\\min$ functions: (1) $|f(x)|$ fails differentiability at SIMPLE roots of $f(x)=0$ (where $f\'(a) \\neq 0$), NOT at repeated roots $(x-a)^2$! (2) Notice $\\text{Product} = \\text{continuous} \\times |x-a|$ IS differentiable at $a$ iff the continuous factor vanishes at $a$!',
        deriv: [
          'For $|x-a|g(x)$: RHD $= g(a)$, LHD $= -g(a)$, so RHD $=$ LHD iff $g(a) = 0$.'
        ],
        trap: 'Do NOT equate $\\lim_{x\\to a^+} f\'(x) = \\lim_{x\\to a^-} f\'(x)$ without FIRST verifying $f(x)$ is CONTINUOUS at $a$! A jump discontinuity can have matching derivatives on both sides yet still be non-differentiable!'
      },
      {
        id: 75,
        subject: 'Mathematics',
        chapter: 'Applications of Derivatives',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Rolle’s / Lagrange MVT & Shortest Distance Between Curves',
        subtitle: 'Mean Value guarantees and finding closest points between two non-intersecting smooth curves',
        formula: 'f\'(c) = \\frac{f(b) - f(a)}{b - a}, \\qquad \\text{Shortest distance } PQ \\perp \\text{both curves (Common Normal)}',
        variables: ['Rolle’s: $f(a)=f(b) \\implies f\'(c)=0$', 'Cauchy MVT: $\\frac{f\'(c)}{g\'(c)} = \\frac{f(b)-f(a)}{g(b)-g(a)}$', 'Shortest dist to line $ax+by+c=0$: match tangent slope $-a/b$'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'For "shortest distance between a curve and a line" or "between two curves": NEVER minimize the distance formula blindly—simply find the point where the tangent slope equals the line’s slope (or solve for the COMMON NORMAL)! For a circle & another curve, the common normal ALWAYS passes through the circle’s center!',
        deriv: [
          'Minimizing $D^2 = (x_1-x_2)^2 + (y_1-y_2)^2$ forces $\\overrightarrow{PQ}$ to be orthogonal to the tangent vectors at both $P$ and $Q$.'
        ],
        trap: 'In Rolle’s theorem on a fractional or piecewise function, verify ALL THREE hypotheses: continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$. Missing a single cusp in $(a,b)$ invalidates Rolle’s root guarantee!'
      },
      {
        id: 76,
        subject: 'Mathematics',
        chapter: 'Maxima & Minima',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Nature of Cubic Polynomial Roots & Higher-Derivative Test',
        subtitle: 'Counting real roots of $f(x) = ax^3 + bx^2 + cx + d$ via its local extrema $\\alpha, \\beta$',
        formula: 'f(\\alpha)\\cdot f(\\beta) < 0 \\Rightarrow 3\\text{ distinct real roots}, \\quad f(\\alpha)\\cdot f(\\beta) > 0 \\Rightarrow 1\\text{ real root}',
        variables: ['$x^3 + px + q = 0$: 3 real roots iff $4p^3 + 27q^2 < 0$', 'Zero-derivative test: first nonzero $f^{(n)}(c)$ odd $\\implies$ inflection'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'To count real roots of ANY cubic $f(x) = 0$ in 15 seconds: Differentiate $f\'(x) = 0$ to find local max/min points $\\alpha, \\beta$. If $f\'(x) = 0$ has no real roots, $f$ is strictly monotonic $\\implies$ exactly $1$ real root! Otherwise check the sign of $f(\\alpha)\\cdot f(\\beta)$!',
        deriv: [
          'A cubic swings from $-\\infty$ to $+\\infty$; it crosses the x-axis three times iff its local maximum is positive and local minimum is negative ($f(\\alpha)f(\\beta) < 0$).'
        ],
        trap: 'For global extrema on a CLOSED interval $[a, b]$, ALWAYS compare values at BOTH endpoints $f(a), f(b)$ AND interior critical points (including where $f\'(x)$ does not exist)!'
      },
      {
        id: 77,
        subject: 'Mathematics',
        chapter: 'Indefinite Integration',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Cancellation Form $e^x[f(x)+f\'(x)]$ & Algebraic Twins',
        subtitle: 'Standard exponential integral identity and degree-4 rational denominator decomposition',
        formula: '\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C, \\qquad \\int \\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}\\,dx',
        variables: ['Also: $\\int [xf\'(x) + f(x)]\\,dx = xf(x) + C$', 'Algebraic twins: divide numerator & denominator by $x^2$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Algebraic twin trick: For $\\int \\frac{x^2+1}{x^4+kx^2+1}dx$, divide by $x^2$ and substitute $t = x - \\frac{1}{x}$ ($dt = (1 + \\frac{1}{x^2})dx$)! For $\\int \\frac{x^2-1}{x^4+kx^2+1}dx$, substitute $t = x + \\frac{1}{x}$! What if numerator is just $1$ or $x^2$? Write $2x^2 = (x^2+1) + (x^2-1)$!',
        deriv: [
          'Derivative of $e^x f(x)$ via product rule is directly $e^x f(x) + e^x f\'(x)$.'
        ],
        trap: 'Watch hidden $e^x$ forms like $\\int e^{ax}[a f(x) + f\'(x)]dx = e^{ax}f(x) + C$, or $x = e^t$ substitutions inside $\\int [f(\\ln x) + f\'(\\ln x)]dx$!'
      },
      {
        id: 78,
        subject: 'Mathematics',
        chapter: 'Definite Integration (Unique)',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Wallis’s Reduction & Periodic Function Integrals',
        subtitle: 'Rapid evaluation of trig-power integrals over $[0, \\pi/2]$ and periodic shifts over $[0, nT]$',
        formula: '\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots}\\cdot K, \\qquad \\int_a^{a+nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx',
        variables: ['$K = \\frac{\\pi}{2}$ ONLY if BOTH $m, n$ are even', '$K = 1$ otherwise', '$T$: fundamental period of $f(x)$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Periodic shortcut: For integrals like $\\int_0^{100\\pi} |\\sin x|\\,dx$, since $|\\sin x|$ has period $T = \\pi$, it collapses instantly to $100 \\int_0^{\\pi} \\sin x\\,dx = 200$! Similarly $\\int_0^n \\{x\\}\\,dx = n/2$ because fractional part $\{x\}$ has period $1$ and area $1/2$ per cycle!',
        deriv: [
          'Wallis follows from Beta function $\\frac{1}{2}B(\\frac{m+1}{2}, \\frac{n+1}{2}) = \\frac{\\Gamma(\\frac{m+1}{2})\\Gamma(\\frac{n+1}{2})}{2\\Gamma(\\frac{m+n+2}{2})}$.'
        ],
        trap: 'Wallis’s factor $\\pi/2$ appears ONLY when BOTH $m$ and $n$ are even non-negative integers ($0$ counts as even)! If limits are $0$ to $\\pi$ or $2\\pi$, first fold using $f(2a-x)$ symmetry.'
      },
      {
        id: 79,
        subject: 'Mathematics',
        chapter: 'Differential Equations',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Exact Differentials & Orthogonal Trajectories',
        subtitle: 'Spot-integrating combinations like $x\\,dy + y\\,dx$ and finding perpendicular curve families',
        formula: 'd(xy) = x\\,dy + y\\,dx, \\quad d\\!\\left(\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2}, \\quad d\\!\\left(\\tan^{-1}\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}',
        variables: ['Orthogonal trajectory: replace $\\frac{dy}{dx}$ with $-\\frac{dx}{dy}$', '$d(\\ln(xy)) = \\frac{dx}{x} + \\frac{dy}{y}$'],
        diagram: 'hyperbola_asym',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Inspection checklist: Whenever you see $x\\,dy - y\\,dx$ in an ODE, immediately divide by $x^2$, $y^2$, $xy$, or $(x^2+y^2)$ to turn it into an exact differential $d(y/x)$, $d(x/y)$, $d(\\ln(y/x))$, or $d(\\tan^{-1}(y/x))$—saves 4 minutes of substitution!',
        deriv: [
          'For orthogonal trajectories: eliminate the parameter $c$ from $F(x,y,c)=0$ first to get $f(x,y,y\')=0$, then substitute $y\' \\to -1/y\'$ and integrate.'
        ],
        trap: 'Never substitute $y\' \\to -1/y\'$ BEFORE eliminating the arbitrary family constant $c$!'
      },
      {
        id: 80,
        subject: 'Mathematics',
        chapter: 'Circles',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Orthogonal Circles, Radical Axis & Common Tangents',
        subtitle: 'Angle of intersection, orthogonal condition $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$, and tangent counts',
        formula: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2, \\quad \\text{Radical axis: } S_1 - S_2 = 0, \\quad L_{\\text{DCT}} = \\sqrt{d^2 - (r_1 - r_2)^2}',
        variables: ['$L_{\\text{TCT}} = \\sqrt{d^2 - (r_1 + r_2)^2}$', 'Chord of contact from $(x_1,y_1)$: $T = 0$', 'Length of tangent: $\\sqrt{S_1}$'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Common tangent count via $d = C_1 C_2$: $d > r_1+r_2 \\to 4$; $d = r_1+r_2 \\to 3$; $|r_1-r_2| < d < r_1+r_2 \\to 2$; $d = |r_1-r_2| \\to 1$; $d < |r_1-r_2| \\to 0$! And for ANY family of circles passing through $S = 0$ and line $L = 0$: just write $S + \\lambda L = 0$.',
        deriv: [
          'Two circles cut at $90^\\circ$ iff radii at intersection form a right triangle: $d^2 = r_1^2 + r_2^2 \\implies 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.'
        ],
        trap: 'Before writing $S_1 - S_2 = 0$ for the radical axis or common chord, make sure coefficients of $x^2$ and $y^2$ in BOTH circles are normalized to $+1$!'
      },
      {
        id: 81,
        subject: 'Mathematics',
        chapter: 'Conic Sections — Ellipse',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Ellipse Parametric Form, Focal Distances & Reflection',
        subtitle: 'Standard ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$) with eccentricity $e = \\sqrt{1 - b^2/a^2}$',
        formula: 'PS = a - ex_1, \\quad PS\' = a + ex_1, \\quad PS + PS\' = 2a, \\quad \\frac{x\\cos\\theta}{a} + \\frac{y\\sin\\theta}{b} = 1',
        variables: ['Tangent condition: $c^2 = a^2 m^2 + b^2$', 'Director circle: $x^2 + y^2 = a^2 + b^2$', 'Feet of $\\perp$ from foci lie on auxiliary circle $x^2+y^2=a^2$'],
        diagram: 'ellipse_foci',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Four super-fast ellipse facts: (1) Product of perpendiculars from both foci onto ANY tangent is ALWAYS $b^2$! (2) Tangent + Normal bisect the angle between focal radii $PS$ and $PS\'$ (reflection property); (3) Maximum area of inscribed triangle is $\\frac{3\\sqrt{3}}{4}ab$; (4) Latus rectum $= \\frac{2b^2}{a}$.',
        deriv: [
          'From focus-directrix definition $PS = e \\cdot PM = e(\\frac{a}{e} - x_1) = a - ex_1$.'
        ],
        trap: 'If $b > a$ (vertical ellipse), $e = \\sqrt{1 - a^2/b^2}$, foci are $(0, \\pm be)$, and latus rectum becomes $\\frac{2a^2}{b}$—never assume $a > b$ blindly!'
      },
      {
        id: 82,
        subject: 'Mathematics',
        chapter: '3D Geometry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Line-Plane Angle, Plane Intercepts & Point-to-Line Distance',
        subtitle: 'Angle $\\theta$ between line $(\\vec{b})$ and plane $(\\vec{n})$, plus perpendicular distance to a 3D line',
        formula: '\\sin\\theta = \\left|\\frac{\\vec{b}\\cdot\\vec{n}}{|\\vec{b}||\\vec{n}|}\\right|, \\qquad d(P, \\text{line}) = \\frac{|(\\vec{p} - \\vec{a}) \\times \\vec{b}|}{|\\vec{b}|}, \\qquad d_{\\text{plane}} = \\frac{|ax_1+by_1+cz_1+d|}{\\sqrt{a^2+b^2+c^2}}',
        variables: ['Line-plane uses $\\sin\\theta$, NOT $\\cos\\theta$', 'Plane through intersection: $P_1 + \\lambda P_2 = 0$', 'Image of $P$ in line: find foot $M(\\lambda)$ via $\\overrightarrow{PM}\\cdot\\vec{b}=0$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick 3D plane-intercept trick: A variable plane at fixed distance $p$ from origin cuts axes at $A, B, C$; the centroid of $\\triangle ABC$ satisfies $\\frac{1}{x^2} + \\frac{1}{y^2} + \\frac{1}{z^2} = \\frac{9}{p^2}$, and the tetrahedron centroid satisfies $\\frac{1}{x^2} + \\frac{1}{y^2} + \\frac{1}{z^2} = \\frac{16}{p^2}$!',
        deriv: [
          'Normal $\\vec{n}$ is perpendicular to the plane, so angle between $\\vec{b}$ and $\\vec{n}$ is $(90^\\circ - \\theta)$, turning $\\cos(90^\\circ - \\theta)$ into $\\sin\\theta$.'
        ],
        trap: 'Never use $\\cos\\theta$ for the angle between a line and a plane! $\\cos\\theta$ gives the angle between TWO lines or TWO planes; line-to-plane ALWAYS uses $\\sin\\theta$.'
      },
      {
        id: 83,
        subject: 'Mathematics',
        chapter: 'Vectors',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Scalar Triple Product, Tetrahedron Volume & Projections',
        subtitle: 'Box product $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ properties, linear dependence, and orthogonal decomposition',
        formula: '[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c}), \\quad V_{\\text{tetra}} = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|, \\quad \\vec{a}_{\\parallel\\vec{b}} = \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}',
        variables: ['$[\\vec{a}+\\vec{b}\\;\\;\\vec{b}+\\vec{c}\\;\\;\\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$', '$[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$', 'Coplanar iff $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$'],
        diagram: 'skew_lines',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Three mega-shortcuts: (1) $[\\vec{a}\\times\\vec{b}\\;\\;\\vec{b}\\times\\vec{c}\\;\\;\\vec{c}\\times\\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$; (2) $[\\vec{a}-\\vec{b}\\;\\;\\vec{b}-\\vec{c}\\;\\;\\vec{c}-\\vec{a}] = 0$ ALWAYS (difference vectors sum to $0$, hence coplanar!); (3) $|\\hat{a} \\pm \\hat{b}|^2 = 2(1 \\pm \\cos\\theta)$!',
        deriv: [
          'Parallelopiped volume $= |\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})|$, and tetrahedron is $\\frac{1}{6}$ of that parallelepiped.'
        ],
        trap: 'Don’t confuse vector projection $\\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}$ with scalar projection $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$!'
      },
      {
        id: 84,
        subject: 'Mathematics',
        chapter: 'Matrices & Determinants',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Cramer’s Rule & Consistency of $3\\times 3$ Linear Systems',
        subtitle: 'Classifying unique, infinite, and inconsistent solutions of $AX = B$ via $\\Delta, \\Delta_1, \\Delta_2, \\Delta_3$',
        formula: 'x = \\frac{\\Delta_1}{\\Delta}, \\;\\; y = \\frac{\\Delta_2}{\\Delta}, \\;\\; z = \\frac{\\Delta_3}{\\Delta}, \\qquad \\Delta = 0 \\text{ & } \\Delta_1=\\Delta_2=\\Delta_3=0 \\text{ (check parallel planes!)}',
        variables: ['$\\Delta \\neq 0$: unique solution', '$\\Delta = 0$ & any $\\Delta_i \\neq 0$: NO solution', 'Homogeneous $AX=0$ has non-trivial soln iff $\\Delta = 0$'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'For non-homogeneous $3\\times 3$ JEE Main parameter questions: Start with $\\Delta = 0$ to shortlist parameter values ($k$), then test $\\Delta_1, \\Delta_2, \\Delta_3$ or directly eliminate variables across the 3 equations!',
        deriv: [
          'Multiplying $AX = B$ by $\\operatorname{adj}(A)$ yields $\\Delta \\cdot X = \\operatorname{adj}(A)B = [\\Delta_1, \\Delta_2, \\Delta_3]^T$.'
        ],
        trap: 'CRITICAL TRAP: $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$ does NOT guarantee infinite solutions! Three parallel distinct planes (like $x+y+z=1, 2, 3$) give $\\Delta = \\Delta_1 = \\Delta_2 = \\Delta_3 = 0$ yet have NO solution—always check the actual planes when $\\Delta_i = 0$!'
      },
      {
        id: 85,
        subject: 'Mathematics',
        chapter: 'Binomial Theorem',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Binomial Remainder Tricks & Numerically Greatest Term',
        subtitle: 'Finding remainders of $a^n \\bmod d$ and index $r$ of the largest term in $(x+y)^n$',
        formula: 'T_{r+1} = \\binom{n}{r} x^{n-r} y^r, \\qquad m = \\frac{(n+1)\\left|\\frac{y}{x}\\right|}{1 + \\left|\\frac{y}{x}\\right|}',
        variables: ['If $m$ is integer: BOTH $T_m$ and $T_{m+1}$ are greatest', 'If $m$ not integer: $T_{\\lfloor m\\rfloor + 1}$ is unique greatest', 'Middle term for even $n$: $T_{n/2 + 1}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Remainder speed-hack: Rewrite the base as $(k\\cdot d \\pm 1)$ or $(k\\cdot d \\pm 2)$! E.g. $5^{99} \\bmod 13$: notice $5^2 = 25 = 2(13) - 1 \\equiv -1 \\pmod{13}$, so $5^{99} = 5\\cdot(5^2)^{49} \\equiv 5(-1)^{49} = -5 \\equiv 8 \\pmod{13}$ in 10 seconds!',
        deriv: [
          'Require $\\left|\\frac{T_{r+1}}{T_r}\\right| \\ge 1 \\implies \\frac{n - r + 1}{r}\\left|\\frac{y}{x}\\right| \\ge 1$, giving $r \\le m$.'
        ],
        trap: 'Remainders MUST always be non-negative ($0 \\le r < d$). If binomial expansion leaves $-5 \\pmod{13}$, add $13$ to get $+8$!'
      },
      {
        id: 86,
        subject: 'Mathematics',
        chapter: 'Permutations & Combinations',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Multinomial Distribution, Stars & Bars and Divisors',
        subtitle: 'Non-negative / positive integer solutions to $x_1 + \\dots + x_r = n$ and divisor counting',
        formula: '\\text{Non-neg: } \\binom{n+r-1}{r-1}, \\quad \\text{Positive } (x_i\\ge 1): \\binom{n-1}{r-1}, \\quad \\tau(N) = \\prod (\\alpha_i + 1)',
        variables: ['Sum of divisors: $\\prod \\frac{p_i^{\\alpha_i + 1} - 1}{p_i - 1}$', 'Circular perms of $n$ distinct objects: $(n-1)!$', 'Necklace (flipped): $\\frac{(n-1)!}{2}$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Exponent of prime $p$ in $n!$ (Legendre’s Formula): $E_p(n!) = \\lfloor n/p \\rfloor + \\lfloor n/p^2 \\rfloor + \\lfloor n/p^3 \\rfloor + \\cdots$! For trailing zeros in $100!$, count $E_5(100!) = 20 + 4 = 24$! For $x_1 + x_2 + x_3 \\le n$, introduce a dummy variable $x_4 \\ge 0$ so $x_1+x_2+x_3+x_4 = n \\implies \\binom{n+3}{3}$!',
        deriv: [
          'Stars and bars: arranging $n$ identical items and $r-1$ identical dividers gives $\\frac{(n+r-1)!}{n!(r-1)!} = \\binom{n+r-1}{r-1}$.'
        ],
        trap: 'When partitioning $2n$ distinct items into TWO equal unmarked groups of $n$, divide $\\frac{(2n)!}{(n!)^2}$ by $2!$! Only omit $2!$ if the two groups have distinct labels (e.g., Group A vs Group B).'
      },
      {
        id: 87,
        subject: 'Mathematics',
        chapter: 'Probability',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Binomial Distribution, Variance & Total Probability',
        subtitle: '$n$ independent Bernoulli trials with success probability $p$ ($q = 1-p$)',
        formula: 'P(X = r) = \\binom{n}{r} p^r q^{n-r}, \\qquad \\text{Mean } (\\mu) = np, \\qquad \\text{Variance } (\\sigma^2) = npq',
        variables: ['$\\sigma^2 < \\mu$ ALWAYS in Binomial', 'Expectation $E(X) = \\sum x_i p_i$', '$\\text{Var}(X) = E(X^2) - [E(X)]^2$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Instant validity check for Binomial Distribution questions: Since $q = 1 - p < 1$, you MUST ALWAYS have $\\text{Mean} > \\text{Variance}$! Also, $q = \\frac{\\text{Variance}}{\\text{Mean}}$, so given $\\mu = 4$ and $\\sigma^2 = 3$, immediately get $q = 3/4, p = 1/4, n = 16$!',
        deriv: [
          '$E(X) = \\sum r\\binom{n}{r}p^r q^{n-r} = np(p+q)^{n-1} = np$.',
          'Using $r^2 = r(r-1) + r$ gives $E(X^2) = n(n-1)p^2 + np$, so $\\text{Var}(X) = npq$.'
        ],
        trap: 'For independent events $A, B$: $P(A \\cap B) = P(A)P(B)$, which ALSO implies $\\bar{A}$ and $\\bar{B}$ are independent—do NOT confuse independent events ($P(A\\cap B)=P(A)P(B)$) with mutually exclusive events ($P(A\\cap B)=0$)!'
      },
      {
        id: 88,
        subject: 'Mathematics',
        chapter: 'Statistics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Variance Shortcuts, Combined Variance & Linear Shifts',
        subtitle: 'Effect of scaling/shifting $y_i = ax_i + b$ and pooling two datasets $(n_1, \\bar{x}_1, \\sigma_1)$ & $(n_2, \\bar{x}_2, \\sigma_2)$',
        formula: '\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2, \\qquad \\sigma_y = |a|\\sigma_x, \\qquad \\sigma_{\\text{comb}}^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}',
        variables: ['$d_1 = \\bar{x}_1 - \\bar{x}_{\\text{comb}}$, $d_2 = \\bar{x}_2 - \\bar{x}_{\\text{comb}}$', 'Variance of first $n$ naturals: $\\frac{n^2 - 1}{12}$', 'Mean deviation is minimum about MEDIAN'],
        diagram: 'lcr_resonance',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy',
        trick: 'Three guaranteed JEE Main stats time-savers: (1) Adding a constant $b$ to every observation changes the Mean by $+b$ but leaves Variance & Standard Deviation ZERO-CHANGED! (2) Multiplying by $a$ multiplies SD by $|a|$ and Variance by $a^2$; (3) Variance of any AP $a, a+d, \\dots$ of $n$ terms is simply $\\frac{n^2 - 1}{12}\\,d^2$!',
        deriv: [
          'Expand $\\frac{1}{n}\\sum(x_i - \\bar{x})^2 = \\frac{1}{n}\\sum x_i^2 - 2\\bar{x}\\frac{\\sum x_i}{n} + \\bar{x}^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2$.'
        ],
        trap: 'When an erroneous reading $x_{\\text{wrong}}$ is replaced by $x_{\\text{right}}$, update BOTH $\\sum x_i$ AND $\\sum x_i^2$ before recomputing $\\sigma^2$—forgetting to fix $\\sum x_i^2$ is the classic error!'
      },
      {
        id: 89,
        subject: 'Mathematics',
        chapter: 'Relations & Functions',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Counting Onto Functions, Equivalence Relations & Inverse',
        subtitle: 'Mappings from set $A$ ($|A|=m$) to set $B$ ($|B|=n$) and relation counting on $n$ elements',
        formula: '\\text{Onto } (m \\ge n): \\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n-r)^m, \\qquad \\text{Symmetric: } 2^{\\frac{n(n+1)}{2}}, \\qquad \\text{Reflexive: } 2^{n^2 - n}',
        variables: ['Total functions: $n^m$', 'One-one ($n \\ge m$): $^nP_m$', 'Equivalence relations (Bell numbers): $B_1=1, B_2=2, B_3=5, B_4=15$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick function-count checks: (1) If $m < n$, number of ONTO functions is $0$; (2) If $m > n$, number of ONE-ONE functions is $0$; (3) For $m = n$, bijections $= n!$; (4) Memorize Bell numbers for Equivalence relations on $n$ elements: $n=1\\to 1,\\; 2\\to 2,\\; 3\\to 5,\\; 4\\to 15,\\; 5\\to 52$!',
        deriv: [
          'Onto formula uses Inclusion-Exclusion: subtract subsets of $B$ missed by the mapping.'
        ],
        trap: 'Reflexive relation ONLY forces the $n$ diagonal pairs $(a,a)$ to be present, leaving $n^2-n$ off-diagonal pairs free! Symmetric pairs $(a,b)$ and $(b,a)$ must match together.'
      },
      {
        id: 90,
        subject: 'Mathematics',
        chapter: 'Quadratic Equations',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Location of Roots & Maximum/Minimum of Rational Quadratics',
        subtitle: 'Conditions on $f(x) = ax^2 + bx + c$ ($a > 0$) for roots relative to $k, k_1, k_2$',
        formula: '\\text{Both roots } > k: \\; D \\ge 0,\\; -\\frac{b}{2a} > k,\\; af(k) > 0, \\qquad \\text{One in } (k_1, k_2): \\; f(k_1)f(k_2) < 0',
        variables: ['Roots bracket $k$ ($\\alpha < k < \\beta$): $af(k) < 0$ ONLY!', 'No need to check $D \\ge 0$ when $af(k) < 0$', 'Vertex at $x = -b/(2a)$'],
        diagram: 'parabola_chord',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'To force $k$ strictly BETWEEN the two roots ($\\alpha < k < \\beta$), you ONLY need ONE inequality: $a \\cdot f(k) < 0$! Because a continuous upward parabola dipping negative at $k$ MUST cross the x-axis on both sides of $k$, automatically guaranteeing $D > 0$!',
        deriv: [
          'For both roots inside $(k_1, k_2)$: require (1) $D \\ge 0$, (2) $af(k_1) > 0$ & $af(k_2) > 0$, AND (3) vertex $k_1 < -b/(2a) < k_2$.'
        ],
        trap: 'Forgetting the vertex condition $k_1 < -b/(2a) < k_2$ allows BOTH roots to sit outside the interval on the same side!'
      },
      {
        id: 91,
        subject: 'Mathematics',
        chapter: 'Sequence & Series',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'AGP Infinite Sum & Difference Method ($V_n$) Series',
        subtitle: 'Sum of Arithmetico-Geometric series and telescoping $k$-factor denominators',
        formula: 'S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2} \\;\\;(|r| < 1), \\qquad \\sum_{k=1}^n T_k \\text{ via } T_k = V_k - V_{k-1}',
        variables: ['Arithmetic step $d$, geometric ratio $r$', '$\\sum k^2 = \\frac{n(n+1)(2n+1)}{6}$', '$\\sum k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Instead of doing $S - rS$ every single time for an infinite AGP $a + (a+d)r + (a+2d)r^2 + \\cdots$, plug straight into $\\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$! And for $V_n$ consecutive-product sums like $\\sum_{k=1}^n k(k+1)(k+2)$, the answer is always "tack on the next factor and divide by the total number of factors": $\\frac{n(n+1)(n+2)(n+3)}{4}$!',
        deriv: [
          'Multiply $S_\\infty$ by $r$ and subtract to collapse into $a + dr + dr^2 + \\dots$, a pure GP after the first term.'
        ],
        trap: 'Check $|r| < 1$ before applying the infinite AGP formula; also verify whether the series starts at $a$ or $ar$!'
      },
      {
        id: 92,
        subject: 'Mathematics',
        chapter: 'Trigonometry',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Trig Equation General Solutions & $a\\cos\\theta + b\\sin\\theta$ Bounds',
        subtitle: 'Principal/general solutions in $[0, 2\\pi]$ and extreme values of linear trig forms',
        formula: '-\\sqrt{a^2+b^2} \\le a\\cos\\theta + b\\sin\\theta \\le \\sqrt{a^2+b^2}, \\quad \\sin x = \\sin\\alpha \\Rightarrow x = n\\pi + (-1)^n\\alpha',
        variables: ['$\\cos x = \\cos\\alpha \\implies x = 2n\\pi \\pm \\alpha$', '$\\tan x = \\tan\\alpha \\implies x = n\\pi + \\alpha$', '$a\\sec^2\\theta + b\\csc^2\\theta \\ge (\\sqrt{a}+\\sqrt{b})^2$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Golden Trig-Inequality: Minimum value of $a\\sec^2\\theta + b\\csc^2\\theta$ (for $a,b>0$) is ALWAYS $(\\sqrt{a} + \\sqrt{b})^2$, achieved by writing $\\sec^2\\theta = 1+\\tan^2\\theta$, $\\csc^2\\theta = 1+\\cot^2\\theta$ and applying AM-GM! Also $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$!',
        deriv: [
          'Write $a\\cos\\theta + b\\sin\\theta = \\sqrt{a^2+b^2}\\sin(\\theta + \\phi)$, bounded strictly between $\\pm\\sqrt{a^2+b^2}$.'
        ],
        trap: 'When squaring both sides or multiplying by $\\sin x / \\cos x$ to solve a trig equation, ALWAYS substitute roots back into the ORIGINAL equation to reject extraneous roots and check for undefined $\\tan/\\sec$ denominators!'
      },
      {
        id: 93,
        subject: 'Mathematics',
        chapter: 'Complex Numbers (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Argand Plane Loci: Apollonius Circle, Bisector & Ray',
        subtitle: 'Instant geometric identification of $|z-z_1| = k|z-z_2|$, $\\arg(\\frac{z-z_1}{z-z_2})$, and triangle inequality',
        formula: '|z - z_1| = k|z - z_2| \\; (k \\neq 1) \\Rightarrow \\text{Circle}, \\qquad |z - z_1| + |z - z_2| = 2a \\Rightarrow \\text{Ellipse}',
        variables: ['$k=1$: perpendicular bisector of $z_1 z_2$', '$||z_1|-|z_2|| \\le |z_1+z_2| \\le |z_1|+|z_2|$', '$\\arg\\!\\left(\\frac{z-z_1}{z-z_2}\\right) = \\frac{\\pi}{2}$: semicircle on $z_1 z_2$'],
        diagram: 'complex_rotation',
        testedYears: '2024, 2023, 2020',
        difficulty: 'Medium-Hard',
        trick: 'Geometric Argand cheat-sheet: (1) $|z - z_1| + |z - z_2| = |z_1 - z_2|$ is a LINE SEGMENT joining $z_1$ and $z_2$; (2) $|z - z_1| - |z - z_2| = \\pm|z_1 - z_2|$ are TWO OPPOSITE RAYS extending outward from $z_1, z_2$; (3) $\\min |z - z_0|$ on circle $|z - c| = R$ is simply $||z_0 - c| - R|$!',
        deriv: [
          'Squaring $|z - z_1|^2 = k^2 |z - z_2|^2$ keeps $z\\bar{z}$ coefficient $(1 - k^2) \\neq 0$, yielding a circle equation.'
        ],
        trap: 'Note $\\arg(\\frac{z-z_1}{z-z_2}) = \\frac{\\pi}{2}$ is ONLY ONE semicircle (excluding endpoints $z_1, z_2$), NOT the whole circle—for the full circle minus endpoints, you need $\\pm\\frac{\\pi}{2}$ or $\\operatorname{Re}(\\frac{z-z_1}{z-z_2}) = 0$!'
      },
      {
        id: 94,
        subject: 'Mathematics',
        chapter: 'Integral Calculus (Unique)',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Limit of a Sum as Definite Integral & Squeeze Rule',
        subtitle: 'Converting $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum f(r/n)$ into $\\int f(x)\\,dx$ and sandwich bounds',
        formula: '\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{r = an}^{bn} f\\!\\left(\\frac{r}{n}\\right) = \\int_a^b f(x)\\,dx, \\qquad \\left(\\prod_{r=1}^n \\dots\\right)^{1/n} \\Rightarrow \\exp\\!\\left(\\int \\ln f(x)\\,dx\\right)',
        variables: ['Replace $\\frac{r}{n} \\to x$, $\\frac{1}{n} \\to dx$', 'Lower limit $= \\lim \\frac{r_{\\min}}{n}$, upper $= \\lim \\frac{r_{\\max}}{n}$', 'Constant shift in limits ($r=1$ to $n+5$) does NOT alter integral'],
        diagram: 'definite_integral',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Three-step Limit-of-Sum converter: (1) Factor out $\\frac{1}{n}$ (if the problem is a PRODUCT raised to $1/n$, take $\\ln$ first!); (2) Rewrite every remaining term strictly as a function of $(r/n)$; (3) Swap $r/n \\to x$, $1/n \\to dx$, and compute lower/upper limits from $\\lim_{n\\to\\infty} r/n$!',
        deriv: [
          'Riemann sum partition of $[a,b]$ into $(b-a)n$ subintervals of width $\\Delta x = 1/n$ converges to $\\int_a^b f(x)\\,dx$ for integrable $f$.'
        ],
        trap: 'If the sum has $\\frac{1}{n^2}$ or $n$ OUTSIDE without matching $r/n$, check if the terms inside are ALL roughly the same order—use Sandwich Theorem ($\\min \\cdot k \\le \\sum \\le \\max \\cdot k$) instead of Riemann sum!'
      },
      {
        id: 95,
        subject: 'Mathematics',
        chapter: 'Sets & Relations (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Symmetric Difference, Set Algebra & Relation Properties',
        subtitle: 'Inclusion-Exclusion for 3 sets, symmetric difference $A \\triangle B$, and transitive counting',
        formula: 'A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B), \\qquad n(A\\triangle B) = n(A) + n(B) - 2n(A\\cap B)',
        variables: ['De Morgan: $(A\\cup B)\' = A\'\\cap B\'$', '$A\\cap(B\\triangle C) = (A\\cap B)\\triangle(A\\cap C)$', 'Smallest equivalence relation containing $R$'],
        diagram: 'two_parabolas',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Minimum elements to add to turn a relation $R$ on $S$ into an Equivalence Relation: (1) Add all missing $(a,a)$ for Reflexivity; (2) Add reverse $(b,a)$ for every $(a,b)$ for Symmetry; (3) Close triangles: if $(a,b),(b,c)$ exist, add $(a,c)$ AND $(c,a)$ until connected components become complete!',
        deriv: [
          'Symmetric difference is associative and commutative: $(A \\triangle B) \\triangle C = A \\triangle (B \\triangle C)$, with identity $\\emptyset$ and $A \\triangle A = \\emptyset$.'
        ],
        trap: 'Watch "vacuously transitive" relations! If a relation has NO pair $(a,b)$ followed by $(b,c)$ (for instance, just $\\{(1,2)\\}$), it is AUTOMATICALLY transitive—don’t mark it non-transitive!'
      },
      {
        id: 96,
        subject: 'Mathematics',
        chapter: 'Matrices (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Special Matrices: Orthogonal, Idempotent, Nilpotent & Trace',
        subtitle: 'Rapid determinant, trace, and inverse shortcuts for named matrix classes in JEE Main',
        formula: 'A^T A = I \\Rightarrow |A| = \\pm 1, \\quad A^2 = A \\Rightarrow |A| \\in \\{0, 1\\}, \\quad A^2 = I \\Rightarrow A^{-1} = A, \\quad \\operatorname{tr}(AB) = \\operatorname{tr}(BA)',
        variables: ['Skew-symmetric odd order: $|A| = 0$', 'Skew-symmetric diagonal: ALL $0$', 'Rank-1 matrix $A = u v^T$: $A^2 = (\\operatorname{tr} A) A$!'],
        diagram: 'line_reflection',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Rank-1 Matrix Super-Trick: Whenever a $3\\times 3$ matrix has identical/proportional rows like $A = u v^T$ (or all entries equal), $A^k = (\\operatorname{tr} A)^{k-1} A$! You can compute $A^{50}$ in 3 seconds! Also if $A$ is skew-symmetric and $n$ is ODD, $\\det(A) = 0$ immediately.',
        deriv: [
          'For orthogonal $A^T A = I$, taking determinants gives $|A|^2 = 1 \\implies |A| = \\pm 1$.',
          'For skew-symmetric $A^T = -A$, $|A| = |A^T| = (-1)^n |A|$, forcing $|A| = 0$ when $n$ is odd.'
        ],
        trap: 'Notice $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1} A^{-1}$ REVERSE order, whereas $(A^T)^{-1} = (A^{-1})^T$ and $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$ preserve trace!'
      },

      // --- CHEMISTRY EXPANSION (97-120) ---
      {
        id: 97,
        subject: 'Chemistry',
        chapter: 'Atomic Structure',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Quantum Numbers, Radial/Angular Nodes & Heisenberg',
        subtitle: 'Allowed $(n, l, m, s)$ rules, nodal surfaces, and uncertainty bounds',
        formula: '\\text{Total Nodes} = n - 1, \\quad \\text{Radial Nodes} = n - l - 1, \\quad \\text{Angular Nodes} = l, \\quad \\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}',
        variables: ['$l \\in \\{0, \\dots, n-1\\}$', '$m \\in \\{-l, \\dots, +l\\}$', 'Orbital angular momentum: $\\sqrt{l(l+1)}\\frac{h}{2\\pi}$'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy',
        trick: 'Instant orbital shapes & nodes: $s$-orbital ($l=0$) has $0$ angular nodes and $(n-1)$ spherical radial shells; $d_{z^2}$ has TWO nodal CONES instead of planar nodes! Also, $(n+l)$ rule decides orbital energy in multi-electron atoms—for a single-electron H atom, energy depends ONLY on $n$ ($3s = 3p = 3d$)!',
        deriv: [
          'Radial wavefunction $R_{nl}(r)$ has $(n-l-1)$ positive roots; spherical harmonics $Y_{lm}$ have $l$ nodal planes/cones.'
        ],
        trap: 'Orbital angular momentum $\\sqrt{l(l+1)}\\hbar$ is ZERO for any $s$-orbital ($1s, 2s, 3s$), whereas Bohr’s $n\\hbar$ incorrectly predicted $1\\hbar$ for $n=1$!'
      },
      {
        id: 98,
        subject: 'Chemistry',
        chapter: 'Chemical Bonding — MOT',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Molecular Orbital Theory (MOT), Bond Order & Mixing',
        subtitle: 'Bond order, bond length, and paramagnetism across $14\\,e^-$ ($\\text{N}_2$) vs $16\\,e^-$ ($\\text{O}_2$) systems',
        formula: '\\text{BO} = \\frac{N_b - N_a}{2}, \\qquad \\text{14 } e^- \\text{ (N}_2\\text{, CO, CN}^-\\text{): BO} = 3, \\qquad \\text{16 } e^- \\text{ (O}_2\\text{): BO} = 2',
        variables: ['$\\le 14\\,e^-$ ($\\text{B}_2\\text{–N}_2$): $\\pi_{2p}$ BELOW $\\sigma_{2p_z}$ ($s$-$p$ mixing)', '$> 14\\,e^-$ ($\\text{O}_2\\text{–Ne}_2$): $\\sigma_{2p_z}$ BELOW $\\pi_{2p}$', 'Paramagnetic: $\\text{B}_2, \\text{O}_2, \\text{O}_2^+, \\text{O}_2^-, \\text{NO}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: '10-Second Bond Order Ladder centered on $14\\,e^-$ ($\\text{BO}=3.0$): Step away by $1\\,e^-$ in EITHER direction and subtract $0.5$ per electron! ($14\\to 3.0$; $13,15\\to 2.5$; $12,16\\to 2.0$; $11,17\\to 1.5$; $10,18\\to 1.0$). Wait: $\\text{CO}^+$ ($13\\,e^-$) has $\\text{BO} = 3.5$ because its removed electron came from a slightly antibonding $s$-$p$ mixed orbital!',
        deriv: [
          'Due to $2s$-$2p$ mixing in $\\text{B}_2, \\text{C}_2, \\text{N}_2$, $\\sigma_{2p_z}$ is pushed higher than $\\pi_{2p_x}=\\pi_{2p_y}$—making $\\text{B}_2$ ($10\\,e^-$) paramagnetic and $\\text{C}_2$ ($12\\,e^-$) contain TWO $\\pi$-bonds ONLY (no $\\sigma$ bond)!'
        ],
        trap: 'Remember $\\text{C}_2$ ($12\\,e^-$) is DIAMAGNETIC with 2 $\\pi$-bonds and ZERO $\\sigma$-bonds, while $\\text{B}_2$ ($10\\,e^-$) is PARAMAGNETIC with 2 unpaired $\\pi$ electrons!'
      },
      {
        id: 99,
        subject: 'Chemistry',
        chapter: 'Chemical Bonding — VSEPR',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'VSEPR Shapes, Bent’s Rule & Dipole Moment Anomalies',
        subtitle: 'Steric number hybridization, lone-pair repulsion hierarchy, and dipole cancellation',
        formula: '\\text{Steric No. } = \\frac{1}{2}(V + M - C + A), \\qquad \\text{Repulsion: } \\text{lp–lp} > \\text{lp–bp} > \\text{bp–bp}',
        variables: ['$\\text{SF}_4$: See-saw ($sp^3d$)', '$\\text{ClF}_3$: T-shape ($sp^3d$)', '$\\text{XeF}_4$: Square planar ($sp^3d^2$)', 'Dipole: $\\text{NH}_3 > \\text{NF}_3$, $\\text{CH}_3\\text{Cl} > \\text{CH}_3\\text{F}$'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Bent’s Rule solves every weird $sp^3d$ / bond-angle MCQ: More electronegative atoms PREFER orbitals with LESS $s$-character (axial positions in $sp^3d$ TBP), while lone pairs and $\\pi$-bonds prefer MORE $s$-character (equatorial positions)! E.g., in $\\text{PCl}_3\\text{F}_2$, BOTH $\\text{F}$ atoms occupy axial sites giving ZERO net dipole moment!',
        deriv: [
          'In $\\text{NH}_3$, lone-pair dipole reinforces the three $\\text{N–H}$ bond dipoles ($1.47\\text{ D}$); in $\\text{NF}_3$, $\\text{N–F}$ dipoles oppose the lone pair ($0.24\\text{ D}$).'
        ],
        trap: 'Remember $\\text{CO}_2$ and $\\text{BF}_3$ have $\\mu = 0$, AND in haloalkanes $\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F})$ because the longer $\\text{C–Cl}$ bond length ($d$) beats $\\text{F}$’s slightly larger charge ($q$) in $\\mu = q\\cdot d$!'
      },
      {
        id: 100,
        subject: 'Chemistry',
        chapter: 'Thermodynamics & Thermochemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Enthalpy $\\Delta H$ vs $\\Delta U$, Kirchhoff & Entropy Rules',
        subtitle: 'Thermochemical relation, bond-enthalpy $\\Delta H$, and spontaneity criteria via $\\Delta G$',
        formula: '\\Delta H = \\Delta U + \\Delta n_g RT, \\qquad \\Delta H_{\\text{rxn}} = \\sum \\text{BE}_{\\text{reactants}} - \\sum \\text{BE}_{\\text{products}}, \\qquad \\Delta G = \\Delta H - T\\Delta S',
        variables: ['$\\Delta n_g = n_{\\text{gas, prod}} - n_{\\text{gas, react}}$', 'Kirchhoff: $\\Delta H_{T_2} - \\Delta H_{T_1} = \\Delta C_P (T_2 - T_1)$', 'Combustion $\\Delta H_c < 0$ always'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Two opposite subtraction directions to NEVER mix up: For Enthalpies of FORMATION ($\\Delta H_f^\\circ$), do Products $-$ Reactants; for BOND ENTHALPIES (BE) and Enthalpies of COMBUSTION ($\\Delta H_c^\\circ$), flip it to Reactants $-$ Products!',
        deriv: [
          'From $H = U + PV$, at constant $T$ for ideal gases $PV = n_g RT \\implies \\Delta H = \\Delta U + \\Delta n_g RT$.'
        ],
        trap: 'When calculating $\\Delta H$ of resonance-stabilized molecules (like benzene) from bond energies, you MUST include resonance energy; also never include liquids/solids in $\\Delta n_g$!'
      },
      {
        id: 101,
        subject: 'Chemistry',
        chapter: 'Ionic Equilibrium',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Buffer pH, Salt Hydrolysis & Common-Ion $K_{sp}$',
        subtitle: 'Henderson–Hasselbalch buffer equation, weak-acid/weak-base salt pH, and $K_{sp}$ limits',
        formula: '\\text{pH} = \\text{p}K_a + \\log_{10}\\!\\frac{[\\text{Salt}]}{[\\text{Acid}]}, \\qquad \\text{pH}_{\\text{WA-WB}} = 7 + \\frac{1}{2}(\\text{p}K_a - \\text{p}K_b), \\qquad K_{sp}(A_x B_y) = x^x y^y s^{x+y}',
        variables: ['Max buffer capacity: $[\\text{Salt}] = [\\text{Acid}]$ ($\\text{pH}=\\text{p}K_a$)', 'Common ion suppresses solubility $s$', 'Diluting buffer keeps pH UNCHANGED'],
        diagram: 'titration_curve',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Quick $K_{sp}$ pattern: $1:1$ salt ($\\text{AgCl}$) $\\to s^2$; $1:2$ ($\\text{CaF}_2$) $\\to 4s^3$; $1:3$ ($\\text{Al(OH)}_3$) $\\to 27s^4$; $2:3$ ($\\text{Ca}_3(\\text{PO}_4)_2$) $\\to 108s^5$! Also, pH of a weak-acid/weak-base salt like $\\text{CH}_3\\text{COONH}_4$ is COMPLETELY INDEPENDENT of concentration!',
        deriv: [
          'Take $-\\log_{10}$ of $K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]}$ to obtain Henderson–Hasselbalch.'
        ],
        trap: 'Adding a tiny $10^{-8}\\text{ M HCl}$ solution does NOT give $\\text{pH} = 8$! You MUST include water’s auto-ionization ($10^{-7}\\text{ M H}^+$), giving $\\text{pH} \\approx 6.98$!'
      },
      {
        id: 102,
        subject: 'Chemistry',
        chapter: 'Electrochemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Kohlrausch’s Law, $\\Lambda_m$ Dilution & Conductometry',
        subtitle: 'Limiting molar conductivity $\\Lambda_m^\\circ$, Debye-Hückel-Onsager slope, and weak acid $\\alpha$',
        formula: '\\Lambda_m = \\frac{\\kappa \\times 1000}{M}, \\qquad \\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}, \\qquad \\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\frac{c\\alpha^2}{1 - \\alpha}',
        variables: ['$\\kappa$ (specific conductance) DECREASES on dilution', '$\\Lambda_m$ INCREASES on dilution (steeply for weak electrolytes)', '$\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$'],
        diagram: 'titration_curve',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Dilution opposite-trends trap solved: $\\kappa$ = ions per $\\text{cm}^3$, which drops when you add water! $\\Lambda_m$ = conducting power of $1$ mole total, which RISES on dilution (slightly for strong electrolytes via reduced inter-ionic drag; explosively for weak electrolytes via Ostwald $\\alpha \\uparrow$)!',
        deriv: [
          'Kohlrausch independent migration: $\\Lambda_m^\\circ(A_x B_y) = x\\lambda_+^\\circ + y\\lambda_-^\\circ$.',
          'Note molarity $M$ uses $1000\\,\\kappa / M$ when $\\kappa$ is in $\\text{S cm}^{-1}$ and $\\Lambda_m$ is in $\\text{S cm}^2\\text{ mol}^{-1}$.'
        ],
        trap: 'Check SI units! If $\\kappa$ is given in $\\text{S m}^{-1}$ and $M$ in $\\text{mol m}^{-3}$, do NOT multiply by $1000$—simply divide $\\Lambda_m = \\kappa / C$!'
      },
      {
        id: 103,
        subject: 'Chemistry',
        chapter: 'Chemical Kinetics',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Arrhenius Equation, Catalysis & Parallel Reactions',
        subtitle: 'Temperature dependence of rate constant $k$, activation energy $E_a$, and branched first-order decay',
        formula: '\\ln\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right), \\qquad k_{\\text{eff}} = k_1 + k_2, \\qquad E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}',
        variables: ['$k = A e^{-E_a / RT}$', '$\\Delta H = E_{a,\\text{f}} - E_{a,\\text{b}}$', 'Catalyst lowers $E_a$ equally for fwd & rev; $\\Delta H, K_{\\text{eq}}$ unchanged'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick parallel-reaction shortcut: $A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$ gives $[B]/[C] = k_1/k_2$ at ALL times, overall half-life $\\frac{1}{t_{1/2}} = \\frac{1}{t_1} + \\frac{1}{t_2}$, and percentage yield of $B = \\frac{k_1}{k_1 + k_2} \\times 100\\%$!',
        deriv: [
          'Differentiating $\\ln k_{\\text{eff}} = \\ln(k_1 + k_2)$ with respect to $T$ yields the weighted-average activation energy $E_{a,\\text{eff}}$.'
        ],
        trap: 'Zero-order half-life $t_{1/2} = \\frac{[A]_0}{2k}$ is DIRECTLY proportional to initial concentration, whereas 2nd-order $t_{1/2} = \\frac{1}{k[A]_0}$ is INVERSELY proportional!'
      },
      {
        id: 104,
        subject: 'Chemistry',
        chapter: 'Solutions',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Raoult’s Law, Azeotropes & Henry’s Law',
        subtitle: 'Vapor pressure of binary volatile solutions, non-ideal deviations, and gas solubility',
        formula: 'P_{\\text{total}} = P_A^\\circ x_A + P_B^\\circ x_B, \\qquad \\frac{1}{P_{\\text{total}}} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}, \\qquad p = K_H x',
        variables: ['$y_A = \\frac{P_A^\\circ x_A}{P_{\\text{total}}}$ (vapor mole fraction)', 'Higher $K_H \\implies$ LOWER gas solubility', 'Higher $T \\implies K_H \\uparrow$'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Azeotrope polarity flip that trips students: POSITIVE deviation ($\\Delta H_{\\text{mix}} > 0$, $\\Delta V_{\\text{mix}} > 0$, e.g. Ethanol + Acetone/Water) has HIGHER vapor pressure, so it boils at a LOWER temperature $\\implies$ MINIMUM-BOILING azeotrope! NEGATIVE deviation ($\\text{CHCl}_3 + \\text{Acetone}$, $\\text{HNO}_3 + \\text{H}_2\\text{O}$) gives MAXIMUM-BOILING azeotrope!',
        deriv: [
          'Combine $y_A P_{\\text{total}} = P_A^\\circ x_A$ and $y_B P_{\\text{total}} = P_B^\\circ x_B$ with $x_A + x_B = 1$ to obtain the vapor-phase reciprocal formula.'
        ],
        trap: 'Remember the vapor phase ($y_A$) is ALWAYS richer in the MORE volatile component (higher $P^\\circ$), NOT necessarily the one with larger liquid mole fraction $x_A$!'
      },
      {
        id: 105,
        subject: 'Chemistry',
        chapter: 'Periodic Table & Periodicity',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Ionization Energy, Electron Affinity & Oxide Nature',
        subtitle: 'Periodic anomalies in $\\text{IE}_1, \\Delta_{\\text{eg}}H$, and acidic/basic/amphoteric oxides',
        formula: '\\text{IE}_1(\\text{P2}): \\text{Li} < \\mathbf{\\text{B} < \\text{Be}} < \\text{C} < \\mathbf{\\text{O} < \\text{N}} < \\text{F} < \\text{Ne}, \\qquad \\Delta_{\\text{eg}}H\\text{ (mag.)}: \\text{Cl} > \\text{F} > \\text{Br} > \\text{I}',
        variables: ['Neutral oxides: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}$', 'Amphoteric: $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{ZnO}, \\text{SnO}_2, \\text{PbO}_2, \\text{Cr}_2\\text{O}_3$', 'Negative $\\Delta_{\\text{eg}}H$ max in Group 16: $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$!'],
        diagram: 'bohr_modern',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Four rock-solid periodic anomalies tested every year: (1) $\\text{Cl}$ has MORE negative $\\Delta_{\\text{eg}}H$ than $\\text{F}$ (compact $2p$ repulsion); similarly $\\text{S} > \\text{O}$ (in fact $\\text{O}$ is lowest in Group 16!); (2) $\\text{IE}_1$: $\\text{Be} > \\text{B}$ ($2s^2$ vs $2p^1$) and $\\text{N} > \\text{O}$ (half-filled $2p^3$), whereas $\\text{IE}_2$: $\\mathbf{\\text{O}^+ > \\text{N}^+}$ ($2p^3$ vs $2p^2$)!',
        deriv: [
          'Penetration of $2s > 2p$ and exchange-energy stability of half-filled $p^3$ subshells create the sawtooth dips at B and O.'
        ],
        trap: 'Don’t overlook NEUTRAL oxides ($\\text{CO, NO, N}_2\\text{O}$)! JEE Main loves asking how many oxides in a list are acidic/amphoteric—neutral oxides do NOT react with acids OR bases.'
      },
      {
        id: 106,
        subject: 'Chemistry',
        chapter: 'Coordination Chemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Geometrical & Optical Isomerism Counts + EAN Rule',
        subtitle: 'Isomer counting for square planar / octahedral complexes and Sidgwick Effective Atomic Number',
        formula: '[Ma_2b_2c_2] \\to 5\\text{ GI } (1\\text{ opt. active} = 6\\text{ stereoisomers}), \\qquad \\text{EAN} = Z - \\text{OS} + 2(\\text{CN})',
        variables: ['$[Ma_3b_3]$: $2$ GI (fac, mer; both opt. inactive)', '$[M(AA)_3]$: $2$ optical ($d, l$)', '$[M(AA)_2 a_2]$: $2$ GI (cis opt. active $\\to 3$ total)'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Quick GI/Optical cheat table: (1) Square planar $[Mabcd]$ has $3$ GI (all opt. inactive); (2) Octahedral $[Ma_4b_2]$ has $2$ GI (cis/trans, inactive); (3) $[Ma_2b_2c_2]$ has $5$ GI, of which ONLY the all-cis isomer is chiral $\\implies 6$ total stereoisomers; (4) Check plane/center of symmetry ($\\sigma$ or $i$): TRANS isomers of $[M(AA)_2a_2]$ have a plane of symmetry so they are optically INACTIVE!',
        deriv: [
          'Fix one ligand in $[Mabcd]$ and place each of the remaining 3 trans to it $\\implies$ exactly $3$ geometrical isomers.'
        ],
        trap: 'Watch unsymmetrical bidentate ligands $[M(AB)_3]$ (like $\\text{gly}^-$): it has $2$ geometrical isomers (fac & mer), AND BOTH fac and mer are optically active $\\implies 4$ total stereoisomers!'
      },
      {
        id: 107,
        subject: 'Chemistry',
        chapter: 'd & f Block Elements',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Magnetic Moment, Lanthanoid Contraction & $E^\\circ$ Trends',
        subtitle: 'Spin-only $\\mu$, unusual $3d$ oxidation/electrode potentials, and $4f$ shielding failure',
        formula: '\\mu = \\sqrt{n(n+2)}\\text{ BM}, \\qquad \\text{Cr}^{2+} \\text{ (reducing } d^4\\to d^3\\text{)}, \\qquad \\text{Mn}^{3+} \\text{ (oxidizing } d^4\\to d^5\\text{)}',
        variables: ['$n=1\\to 1.73$, $n=2\\to 2.83$, $n=3\\to 3.87$, $n=4\\to 4.90$, $n=5\\to 5.92$ BM', 'Only $\\text{Cu}$ in $3d$ has $+\\text{ve } E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}}$', '$\\text{Eu}^{2+}$ ($f^7$) reducing; $\\text{Ce}^{4+}$ ($f^0$) oxidizing'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Quick BM decimal match: $\\mu = \\sqrt{n(n+2)}$ is ALWAYS slightly below $n+1$ and starts with the integer $n$! E.g. $n=3 \\implies 3.87$, $n=5 \\implies 5.92$. For $3d$ disproportionation: $\\text{Cu}^+$ disproportionates in water ($2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$) due to huge hydration enthalpy of $\\text{Cu}^{2+}$!',
        deriv: [
          'Poor shielding by $4f$ orbitals shrinks $5d$ radii down to $4d$ sizes (hence $\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$) and lowers basicity from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$.'
        ],
        trap: 'Both $\\text{Cr}^{2+}$ and $\\text{Mn}^{3+}$ are $d^4$, yet $\\text{Cr}^{2+}$ is REDUCING (becomes half-filled $t_{2g}^3$ in water!) while $\\text{Mn}^{3+}$ is OXIDIZING (becomes stable half-filled $d^5$ $\\text{Mn}^{2+}$)!'
      },
      {
        id: 108,
        subject: 'Chemistry',
        chapter: 'General Organic Chemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Aromaticity (Hückel $4n+2$), Hyperconjugation & $C^+$ Stability',
        subtitle: 'Distinguishing aromatic, non-aromatic, and anti-aromatic rings, plus $\\alpha$-H count',
        formula: '\\text{Aromatic: Planar, Cyclic, Conjugated, } (4n+2)\\,\\pi\\,e^-, \\qquad \\text{Anti-aromatic: } 4n\\,\\pi\\,e^-',
        variables: ['Stability order: Aromatic $>$ Non-aromatic $>$ Anti-aromatic', 'Quasi-aromatic: tropolone, cyclopropenyl cation ($2\\pi\\,e^-$)', 'Hyperconjugation $\\propto$ no. of $\\alpha$-H'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Three classic JEE aromatic traps: (1) Cyclooctatetraene (COT, $8\\pi\\,e^-$) bends into a TUB shape so it is NON-aromatic (stable), NOT anti-aromatic! (2) Pyridine’s lone pair sits in an $sp^2$ orbital OUTSIDE the $6\\pi$ ring (basic!), whereas Pyrrole’s lone pair is INSIDE the $6\\pi$ ring (very weakly basic!); (3) Azulene & Calicene have huge dipole moments because charge separation makes BOTH rings aromatic ($6\\pi$ + $6\\pi$/$2\\pi$)!',
        deriv: [
          'Count $\\pi$ electrons carefully: each double bond $= 2$, negative charge/lone pair in conjugation $= 2$, positive charge (empty $p$) $= 0$.'
        ],
        trap: 'Don’t assume $3^\\circ$ carbocation always beats everything—cyclopropylmethyl carbocation ($\\text{c-Pr}_3\\text{C}^+$) is MORE stable than benzyl ($\\text{Ph}_3\\text{C}^+$) due to dancing resonance, and tropylium ($C_7H_7^+$, $6\\pi$) is extraordinarily stable!'
      },
      {
        id: 109,
        subject: 'Chemistry',
        chapter: 'General Organic Chemistry',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Ortho Effect in Benzoic Acids & Aqueous Amine Basicity',
        subtitle: 'Why ortho-substituted benzoic acids are stronger and why $2^\\circ > 1^\\circ > 3^\\circ$ in water',
        formula: '\\text{Aqueous } K_b\\text{ (Et): } 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3, \\qquad \\text{Aqueous } K_b\\text{ (Me): } 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3',
        variables: ['Gas phase basicity: $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$', 'Ortho-effect in Benzoic Acid: ANY ortho group ($\\text{CH}_3, \\text{NO}_2, \\text{OMe}$) INCREASES acidity!', 'Ortho-substituted Aniline: WEAKER base (SIR)'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Two memory mnemonics that never fail: (1) Aqueous amine basicity: Methyl is 213 ($\\text{Me}_2\\text{NH} > \\text{MeNH}_2 > \\text{Me}_3\\text{N} > \\text{NH}_3$), Ethyl is 231 ($\\text{Et}_2\\text{NH} > \\text{Et}_3\\text{N} > \\text{EtNH}_2 > \\text{NH}_3$)! (2) For benzoic acids, $-\\text{OH}$ at ortho (salicylic acid, $\\text{p}K_a = 2.98$) is vastly more acidic than meta/para due to intramolecular H-bonding stabilizing salicylate ion!',
        deriv: [
          'Ortho groups twist $-\\text{COOH}$ out of the benzene plane (Steric Inhibition of Resonance, SIR), preventing cross-conjugation with the ring and selectively destabilizing the neutral acid relative to $-\\text{COO}^-$.'
        ],
        trap: 'Don’t apply the Ortho Effect to PHENOLS! Ortho-methylphenol ($o$-cresol) is LESS acidic than phenol (no carboxylate twist advantage, $+I$ destabilizes phenoxide).'
      },
      {
        id: 110,
        subject: 'Chemistry',
        chapter: 'Hydrocarbons',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Ozonolysis, Birch vs Lindlar & Anti-Markovnikov Rule',
        subtitle: 'Reductive/oxidative ozonolysis cleavage, stereoselective alkyne reduction, and peroxide HBr',
        formula: '\\text{R}_2\\text{C=CR\'}_2 \\xrightarrow{\\text{O}_3,\\;\\text{Zn/H}_2\\text{O}} \\text{R}_2\\text{C=O} + \\text{O=CR\'}_2, \\qquad \\text{RC}\\equiv\\text{CR\'} \\xrightarrow{\\text{H}_2/\\text{Lindlar}} \\text{cis}, \\quad \\xrightarrow{\\text{Na/liq. NH}_3} \\text{trans}',
        variables: ['Oxidative ozonolysis ($\\text{H}_2\\text{O}_2$): aldehydes $\\to$ carboxylic acids', 'Kharasch Peroxide effect works ONLY with $\\text{HBr}$!', 'Terminal alkyne + $\\text{Hg}^{2+}/\\text{H}^+$ $\\to$ ketone'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Ozonolysis reverse-engineering trick: To reconstruct the original alkene from carbonyl fragments, simply ERASE the $=\\text{O}$ oxygens and join the two $\\text{C=}$ carbons together with a $\\text{C=C}$ double bond! Also remember Kharasch peroxide effect ($\\text{ROOR}$) reverses regiochemistry ONLY for $\\text{HBr}$ (both propagation steps exothermic), NEVER for $\\text{HCl}$ or $\\text{HI}$!',
        deriv: [
          'Lindlar ($\\text{Pd/BaSO}_4$, quinoline) gives syn-addition (cis alkene); Birch ($\\text{Na/liq. NH}_3$) proceeds via radical anion giving anti-addition (trans alkene).'
        ],
        trap: 'Adding $\\text{H}_2\\text{O}/\\text{Hg}^{2+}$ to unsymmetrical internal alkynes gives a mixture unless one group stabilizes the vinyl cation (e.g. phenyl gives exclusively acetophenone derivative)!'
      },
      {
        id: 111,
        subject: 'Chemistry',
        chapter: 'Carbonyls & Carboxylic Acids',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Iodoform Test, Tollens’/Fehling’s & HVZ Reaction',
        subtitle: 'Distinguishing carbonyls/alcohols via haloform, silver mirror, and $\\alpha$-halogenation',
        formula: '\\text{R-CO-CH}_3 \\xrightarrow{\\text{I}_2,\\, \\text{NaOH}} \\text{CHI}_3\\downarrow\\text{ (yellow)} + \\text{R-COO}^-, \\qquad \\text{R-CH}_2\\text{COOH} \\xrightarrow{\\text{X}_2,\\, \\text{Red P}} \\text{R-CH(X)COOH}',
        variables: ['Positive Iodoform: $\\text{CH}_3\\text{CO}-$, $\\text{CH}_3\\text{CH(OH)}-$, Ethanol, Acetaldehyde', 'Tollens’: ALL aldehydes (aliphatic & aromatic)', 'Fehling’s: Aliphatic aldehydes ONLY (NOT $\\text{Ph-CHO}$!)'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Medium',
        trick: 'Four instant test dividers: (1) Ethanol is the ONLY $1^\\circ$ alcohol and Acetaldehyde is the ONLY aldehyde that give a positive Iodoform test! (2) Benzaldehyde ($\\text{Ph-CHO}$) gives a positive Tollens’ silver mirror test but NEGATIVE Fehling’s test! (3) Formic acid ($\\text{HCOOH}$) reduces BOTH Tollens’ and Fehling’s because it carries a hidden $-\\text{CHO}$ group!',
        deriv: [
          'Esters and amides like $\\text{CH}_3\\text{COOC}_2\\text{H}_5$ or $\\text{CH}_3\\text{CONH}_2$ do NOT give Iodoform because lone-pair resonance suppresses methyl acidity.'
        ],
        trap: 'Beware of $\\alpha$-hydroxy acids or $\\beta$-keto acids! On heating, $\\beta$-keto acids decarboxylate easily ($\\text{R-CO-CH}_2\\text{COOH} \\xrightarrow{\\Delta} \\text{R-CO-CH}_3 + \\text{CO}_2$) via a 6-membered cyclic transition state.'
      },
      {
        id: 112,
        subject: 'Chemistry',
        chapter: 'Amines & Diazonium Salts',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Hinsberg Test, Carbylamine & Diazonium Reactions',
        subtitle: 'Distinguishing $1^\\circ, 2^\\circ, 3^\\circ$ amines ($\\text{PhSO}_2\\text{Cl}$) and aryl diazonium ($\\text{ArN}_2^+\\text{Cl}^-$) transformations',
        formula: '1^\\circ \\text{ Amine} \\xrightarrow{\\text{CHCl}_3, \\text{ KOH}} \\text{R-NC (foul smell)}, \\qquad \\text{PhN}_2^+\\text{Cl}^- \\xrightarrow{\\text{H}_3\\text{PO}_2, \\text{ H}_2\\text{O}} \\text{Ph-H}',
        variables: ['Hinsberg $1^\\circ$: ppt soluble in $\\text{KOH}$', 'Hinsberg $2^\\circ$: ppt INSOLUBLE in $\\text{KOH}$', 'Hinsberg $3^\\circ$: NO reaction', 'Coupling with Phenol (weakly basic, pH 9–10): orange dye'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Diazonium salt multi-tool: $\\text{H}_3\\text{PO}_2/\\text{H}_2\\text{O}$ or $\\text{EtOH}$ strips $-\\text{N}_2^+$ completely to $-\\text{H}$; $\\text{HBF}_4/\\Delta$ (Balz–Schiemann) installs $-\\text{F}$; $\\text{KI}$ installs $-\\text{I}$ WITHOUT $\\text{Cu}$ catalyst; $\\text{Cu}_2\\text{Cl}_2/\\text{HCl}$ (Sandmeyer) beats Gattermann ($\\text{Cu}/\\text{HCl}$) in yield!',
        deriv: [
          '$1^\\circ$ sulfonamide $\\text{R-NH-SO}_2\\text{Ph}$ retains an acidic $\\text{N–H}$ proton (acidic due to strong $-\\text{SO}_2-$ group), dissolving in aqueous $\\text{KOH}$.'
        ],
        trap: 'Aromatic coupling requires pH control: WITH PHENOL use slightly alkaline medium (pH 9–10, forms reactive phenoxide $\\text{PhO}^-$); WITH ANILINE use slightly ACIDIC medium (pH 4–5), because strong acid protonates aniline into unreactive $\\text{PhNH}_3^+$!'
      },
      {
        id: 113,
        subject: 'Chemistry',
        chapter: 'Biomolecules',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Reducing Sugars, Mutarotation & Amino Acid Isoelectric Point',
        subtitle: 'Hemiacetal vs acetal linkages in carbohydrates and zwitterion pI calculation',
        formula: '\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}, \\qquad [\\alpha]_{\\text{eq}}(\\text{D-Glucose}) = +52.5^\\circ \\;(\\text{36\\% } \\alpha, \\text{ 64\\% } \\beta)',
        variables: ['Non-reducing sugar: SUCROSE ($\\alpha$-D-Glc C1 $\\leftrightarrow$ $\\beta$-D-Fru C2)', 'Reducing: Glucose, Fructose, Maltose, Lactose', 'Glycine: only achiral $\\alpha$-amino acid'],
        diagram: 'titration_curve',
        testedYears: '2024, 2023, 2022, 2021',
        difficulty: 'Easy-Medium',
        trick: 'Quick Sugar Test: A sugar is REDUCING (positive Tollens’/Fehling’s & shows mutarotation) if it has at least ONE free hemiacetal/hemiketal $-\\text{OH}$ on its anomeric carbon! Sucrose locks BOTH anomeric carbons ($C_1$ of glucose + $C_2$ of fructose) in an acetal/ketal glycosidic link $\\implies$ NON-reducing and NO mutarotation!',
        deriv: [
          'D-Glucose & D-Fructose BOTH give the EXACT SAME yellow osazone crystals with excess $\\text{PhNHNH}_2$ because C1 and C2 differences are wiped out (C2 epimers Mannose also matches!).'
        ],
        trap: 'Fructose is a ketose yet STILL gives a POSITIVE Tollens’ and Fehling’s test because under basic reagent conditions it tautomerizes via enediol intermediate into Glucose & Mannose!'
      },
      {
        id: 114,
        subject: 'Chemistry',
        chapter: 'Qualitative Salt Analysis',
        yieldLabel: 'High-Frequency JEE Main',
        title: 'Cation Group Precipitation, Chromyl Chloride & Lassaigne',
        subtitle: 'Selective $\\text{H}_2\\text{S}$ precipitation via $K_{sp}$, $\\text{CrO}_2\\text{Cl}_2$ test, and Prussian blue nitrogen test',
        formula: '\\text{Group II } (\\text{acidic H}_2\\text{S}): \\text{Cu}^{2+}, \\text{Pb}^{2+}, \\text{Cd}^{2+}, \\qquad \\text{Group IV } (\\text{basic H}_2\\text{S}): \\text{Zn}^{2+}, \\text{Mn}^{2+}, \\text{Ni}^{2+}, \\text{Co}^{2+}',
        variables: ['Chromyl chloride: $\\text{Cl}^- + \\text{K}_2\\text{Cr}_2\\text{O}_7 + \\text{conc. H}_2\\text{SO}_4 \\to \\text{CrO}_2\\text{Cl}_2$ (red vapors)', 'Prussian blue: $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$', 'Violet with Nitroprusside: $\\text{S}^{2-}$'],
        diagram: 'cfse_splitting',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Medium',
        trick: 'Four highest-frequency Salt Analysis facts: (1) Group II uses $\\text{H}_2\\text{S} + \\text{dil. HCl}$ (common ion $\\text{H}^+$ suppresses $[\\text{S}^{2-}]$ so only very low $K_{sp}$ sulfides precipitate); Group IV uses $\\text{H}_2\\text{S} + \\text{NH}_4\\text{OH}$ ($\\text{OH}^-$ boosts $[\\text{S}^{2-}]$); (2) Chromyl chloride test is FAILS for covalent/insoluble chlorides like $\\text{AgCl}, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2, \\text{SnCl}_2$!',
        deriv: [
          'In Lassaigne’s test, if BOTH N and S are present, sodium fusion forms $\\text{NaSCN}$, giving BLOOD-RED $[\\text{Fe(SCN)}]^{2+}$ with $\\text{FeCl}_3$ (unless excess $\\text{Na}$ breaks it to $\\text{NaCN} + \\text{Na}_2\\text{S}$).'
        ],
        trap: 'Don’t mistake Chromyl Chloride red vapors for $\\text{Br}_2$! Passing $\\text{CrO}_2\\text{Cl}_2$ into $\\text{NaOH}$ gives YELLOW $\\text{Na}_2\\text{CrO}_4$ solution (positive $\\text{Cl}^-$), whereas $\\text{Br}_2$ gives a colorless solution!'
      },
      {
        id: 115,
        subject: 'Chemistry',
        chapter: 'p-Block Oxoacids (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Phosphorus & Sulphur Oxoacids: Basicity & Peroxo Links',
        subtitle: 'Counting replaceable $-\\text{OH}$ protons vs reducing $\\text{P–H}$ bonds and $-\\text{O–O}-$ linkages',
        formula: '\\text{H}_3\\text{PO}_2 \\;(\\text{basicity } 1), \\quad \\text{H}_3\\text{PO}_3 \\;(\\text{basicity } 2), \\quad \\text{H}_3\\text{PO}_4 \\;(\\text{basicity } 3), \\quad \\text{H}_2\\text{S}_2\\text{O}_8 \\;(\\text{peroxo }-\\text{O–O}-)',
        variables: ['$\\text{P–H}$ bonds in $\\text{H}_3\\text{PO}_2$: 2 (strongest reducer!)', '$\\text{H}_2\\text{SO}_5$ (Caro’s) & $\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall’s) have $-\\text{O–O}-$', 'Oleum $\\text{H}_2\\text{S}_2\\text{O}_7$ has $\\text{S–O–S}$'],
        diagram: 'phenol_ring',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Every P oxoacid has AT LEAST ONE $\\text{P=O}$ and one $\\text{P–OH}$! Basicity = number of $-\\text{OH}$ groups ONLY ($\\text{H}$ bonded to $\\text{P}$ is NOT acidic, it’s reducing!). Also, whenever formal oxidation state of $\\text{S}$ exceeds $+6$ (e.g. $+7$ in $\\text{H}_2\\text{S}_2\\text{O}_8$, $+8$ in $\\text{H}_2\\text{SO}_5$, $+10$ in $\\text{CrO}_5$), there is ALWAYS a peroxo $-\\text{O–O}-$ bond where those oxygens have $-1$ state!',
        deriv: [
          'For two central atoms ($A_2$): if calculated $2\\times(\\text{max OS})$ equals actual total, link is $A\\text{–O–}A$; if less, link is $A\\text{–}A$ (like $\\text{H}_2\\text{S}_2\\text{O}_6$); if greater, link is $A\\text{–O–O–}A$!'
        ],
        trap: 'Remember $\\text{H}_3\\text{PO}_2 > \\text{H}_3\\text{PO}_3 > \\text{H}_3\\text{PO}_4$ in BOTH reducing power AND surprisingly acid strength ($K_{a1}$): $\\text{H}_3\\text{PO}_2$ is slightly stronger than $\\text{H}_3\\text{PO}_4$!'
      },
      {
        id: 116,
        subject: 'Chemistry',
        chapter: 'Organic Rearrangements (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Pinacol–Pinacolone, Beckmann & Baeyer–Villiger',
        subtitle: 'Classic 1,2-shifts: migratory aptitude ($\\text{H} > \\text{Ar} > 3^\\circ > 2^\\circ > 1^\\circ$) vs anti-periplanar geometry',
        formula: '\\text{R}_2\\text{C=NOH} \\xrightarrow{\\text{H}^+} \\text{R-CO-NHR (anti-migration)}, \\qquad \\text{R-CO-R\'} \\xrightarrow{m\\text{-CPBA}} \\text{R-COO-R\'}',
        variables: ['Pinacol: leave MOST stable carbocation, then migrate most electron-rich group', 'Beckmann: group ANTI to $-\\text{OH}$ ALWAYS migrates!', 'Baeyer-Villiger: $\\text{H} > 3^\\circ > 2^\\circ \\approx \\text{Ph} > 1^\\circ > \\text{Me}$'],
        diagram: 'organic_mech',
        testedYears: '2024, 2022, 2019',
        difficulty: 'Hard',
        trick: 'Three rearrangements in one glance: (1) In Pinacol–Pinacolone of unsymmetrical diols, first pick WHICH $-\\text{OH}$ leaves to form the MORE stable carbocation ($\\text{Ph}$/tertiary), THEN migrate from the adjacent carbon! (2) In Beckmann, NEVER check migratory aptitude—ONLY the group TRANS/ANTI to $-\\text{OH}$ migrates to N! (3) In Baeyer–Villiger, $m$-CPBA inserts $-\\text{O}-$ next to the group with HIGHER migratory aptitude (cyclic ketones expand into lactones!).',
        deriv: [
          'Aldehydes in Baeyer–Villiger migrate $\\text{H}$ faster than alkyl groups, cleanly forming carboxylic acids ($\\text{R-CHO} \\to \\text{R-COOH}$).'
        ],
        trap: 'Don’t apply $\\text{Ph} > 3^\\circ$ blindly in Pinacol vs Baeyer-Villiger: in Pinacol, $p$-$\\text{MeO-Ph} > \\text{Ph} > 3^\\circ > 2^\\circ > \\text{Me}$ (for aryl-alkyl diols), whereas in Baeyer-Villiger $3^\\circ$ alkyl actually beats $\\text{Ph}$ ($\\text{H} > 3^\\circ > \\text{cyc-hex} > 2^\\circ > \\text{Ph} > 1^\\circ$)!'
      },
      {
        id: 117,
        subject: 'Chemistry',
        chapter: 'Stereochemistry (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'R/S CIP Rules, Meso Symmetry & Enantiomeric Excess',
        subtitle: 'Determining absolute configuration, optical purity, and meso compounds with $\\ge 2$ chiral centers',
        formula: '\\%\\text{ ee} = \\frac{|[\\alpha]_{\\text{obs}}|}{[\\alpha]_{\\text{pure}}} \\times 100 = |\\%R - \\%S|, \\qquad \\text{No. of stereoisomers } (\\text{unsym}) = 2^n',
        variables: ['CIP priority by atomic number $Z$ ($\\text{I} > \\text{Br} > \\text{Cl} > \\text{S} > \\text{F} > \\text{O} > \\text{N} > \\text{C} > \\text{D} > \\text{H}$)', 'Lowest group (#4) vertical in Fischer: Clockwise = $R$', '#4 HORIZONTAL in Fischer: FLIP result!'],
        diagram: 'organic_mech',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium-Hard',
        trick: 'Fischer R/S 5-Second Rule: Assign priorities $1 \\to 2 \\to 3$ ignoring #4. If #4 sits on a VERTICAL bond, Clockwise $= R$, Anticlockwise $= S$. If #4 sits on a HORIZONTAL bond, simply REVERSE your answer! Also, an even number of swaps in a Fischer projection keeps configuration UNCHANGED; an odd number flips $R \\leftrightarrow S$!',
        deriv: [
          'Meso compounds contain chiral centers yet are optically INACTIVE (internal compensation) because they possess a plane ($\\sigma$) or center ($i$) of symmetry.'
        ],
        trap: 'Molecules like cis-1,2-dimethylcyclohexane or 2,3-butanediol can have $(R,S)$ stereocenters yet be optically inactive meso forms; conversely, biphenyls/allenes/spiro compounds with NO chiral carbon can still be optically active if chiral axes lack $\\sigma/i$!'
      },
      {
        id: 118,
        subject: 'Chemistry',
        chapter: 'Metallurgy & Batteries (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Ellingham Diagrams, Lead-Storage Battery & Fuel Cells',
        subtitle: 'Thermodynamic oxide reduction criteria and commercial galvanic cell reactions',
        formula: '\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ, \\qquad \\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\underset{\\text{charge}}{\\overset{\\text{discharge}}{\\rightleftharpoons}} 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}',
        variables: ['$\\text{C} \\to \\text{CO}$ slopes DOWNWARD ($\\Delta S^\\circ > 0$)', '$\\text{H}_2\\text{–O}_2$ fuel cell efficiency $\\approx 70\\%$', 'Mercury cell ($1.35\\text{ V}$): constant voltage (no ions in net rxn)'],
        diagram: 'thermo_pv',
        testedYears: '2024, 2023, 2021',
        difficulty: 'Medium',
        trick: 'Three battery facts tested repeatedly: (1) During DISCHARGE of a Lead-Storage battery, BOTH anode ($\\text{Pb}$) and cathode ($\\text{PbO}_2$) turn into solid $\\text{PbSO}_4$ while $\\text{H}_2\\text{SO}_4$ is consumed (density drops); (2) Mercury button cell voltage ($1.35\\text{ V}$) stays rock-steady throughout its life because the overall reaction $\\text{Zn(Hg)} + \\text{HgO} \\to \\text{ZnO} + \\text{Hg}$ involves NO dissolved ions whose concentration could drop!',
        deriv: [
          'Below $983\\text{ K}$ in a blast furnace, the $\\text{CO} \\to \\text{CO}_2$ line lies below $\\text{Fe}_2\\text{O}_3$, making $\\text{CO}$ the primary reducer; above $983\\text{ K}$, coke ($\\text{C} \\to \\text{CO}$) takes over.'
        ],
        trap: 'Rusting of iron is an electrochemical cell where iron acts as ANODE ($\\text{Fe} \\to \\text{Fe}^{2+} + 2e^-$) and $\\text{O}_2 + 4\\text{H}^+ + 4e^- \\to 2\\text{H}_2\\text{O}$ acts as CATHODE—higher pH (alkaline) INHIBITS rusting!'
      },
      {
        id: 119,
        subject: 'Chemistry',
        chapter: 'Quantitative Analysis (Unique)',
        yieldLabel: 'High-Yield (JEE Main)',
        title: 'Dumas, Kjeldahl Nitrogen & Carius Halogen/Sulphur',
        subtitle: 'Calculating %N, %X, %S, and %P in organic quantitative estimation',
        formula: '\\%\\text{N}_{\\text{Kjeldahl}} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{acid (used)}}}{w_{\\text{sample}}}, \\qquad \\%\\text{N}_{\\text{Dumas}} = \\frac{28 \\times V_{\\text{N}_2\\text{ (STP)}}}{22400 \\times w} \\times 100',
        variables: ['Carius Cl: $\\%\\text{Cl} = \\frac{35.5}{143.5}\\frac{m_{\\text{AgCl}}}{w}\\times 100$', 'Carius S: $\\%\\text{S} = \\frac{32}{233}\\frac{m_{\\text{BaSO}_4}}{w}\\times 100$', '$M_{\\text{AgBr}} = 188$, $M_{\\text{AgI}} = 235$'],
        diagram: 'chem_kinetics',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy-Medium',
        trick: 'Kjeldahl 5-Second Formula: Always compute milliequivalents of acid neutralized by $\\text{NH}_3$: $\\text{meq}_{\\text{NH}_3} = (M\\cdot V\\cdot n_f)_{\\text{acid initial}} - (M\\cdot V\\cdot n_f)_{\\text{NaOH back-titrated}}$. Then simply multiply by $1.4 / w$! (Remember $n_f = 2$ for $\\text{H}_2\\text{SO}_4$!)',
        deriv: [
          'Mass of N $= \\text{meq} \\times 14\\times 10^{-3}\\text{ g}$, so $\\%\\text{N} = \\frac{\\text{meq} \\times 14 \\times 10^{-3}}{w} \\times 100 = \\frac{1.4 \\times \\text{meq}}{w}$.'
        ],
        trap: 'CRITICAL KJELDAHL TRAP: Kjeldahl’s method FAILS for compounds containing nitrogen in a RING (pyridine, pyrrole), NITRO groups ($-\\text{NO}_2$), or AZO groups ($-\\text{N=N}-$), because they do NOT convert quantitatively into $(\\text{NH}_4)_2\\text{SO}_4$!'
      },
      {
        id: 120,
        subject: 'Chemistry',
        chapter: 'Purification & Chromatography (Unique)',
        yieldLabel: 'Unique Rank-Booster',
        title: 'Distillation Types, Steam Distillation & $R_f$ Chromatography',
        subtitle: 'Choosing separation techniques based on boiling point gap, decomposition, and $R_f$ partition',
        formula: 'R_f = \\frac{\\text{Distance travelled by solute}}{\\text{Distance travelled by solvent front}} \\le 1, \\qquad P_{\\text{total}} = P_{\\text{water}}^\\circ + P_{\\text{org}}^\\circ',
        variables: ['Simple distillation: $\\Delta T_b > 25\\text{ K}$', 'Fractional distillation: $\\Delta T_b < 25\\text{ K}$ (e.g. crude oil, acetone+MeOH)', 'Reduced pressure: Glycerol from spent lye'],
        diagram: 'titration_curve',
        testedYears: '2024, 2023, 2022',
        difficulty: 'Easy',
        trick: 'Four purification matches tested straight from NCERT: (1) $o$-Nitrophenol (intramolecular H-bond, volatile) vs $p$-Nitrophenol (intermolecular H-bond, non-volatile) $\\to$ STEAM DISTILLATION! (2) Glycerol (decomposes at $290^\\circ\\text{C}$) $\\to$ DISTILLATION UNDER REDUCED PRESSURE! (3) Chloroform + Aniline ($\\Delta T_b = 123\\text{ K}$) $\\to$ SIMPLE DISTILLATION; (4) Camphor/Benzoic acid/Naphthalene $\\to$ SUBLIMATION!',
        deriv: [
          'In steam distillation, two immiscible liquids boil as soon as $P_{\\text{water}}^\\circ + P_{\\text{org}}^\\circ = P_{\\text{atm}}$, guaranteed BELOW $100^\\circ\\text{C}$!'
        ],
        trap: 'In Column Chromatography, the MOST strongly adsorbed (polar on silica/alumina) component moves the SLOWEST and elutes LAST ($R_f$ is smallest), whereas the LEAST adsorbed component elutes FIRST!'
      }
    ];
