/**
 * 100 unique higher-education questions for Astronomy & Space.
 * Style: Bilingual English-Nepali mix with natural English astronomy/space terms.
 */
export const questions = [
  {
    id: "ast-001",
    question: "Sun ko core ma nuclear fusion le hydrogen lai helium ma convert garda kun primary chain reaction main-sequence stars (~Sun mass) ma dominate garchha?",
    options: [
      "Proton–proton (p–p) chain (while CNO cycle dominates in more massive stars)",
      "Uranium-235 spontaneous fission chain",
      "Carbon-to-iron cold collapse without fusion",
      "Lithium-to-gold chemical combustion"
    ],
    answerIndex: 0,
    explanation: "Stars like the Sun fuse hydrogen into helium primarily via the proton–proton chain, whereas heavier main-sequence stars rely more on the CNO cycle."
  },
  {
    id: "ast-002",
    question: "Hertzsprung–Russell (H–R) diagram ma 'main sequence' stars ko position le k physical balance represent garchha?",
    options: [
      "Hydrostatic equilibrium between inward gravity and outward thermal/radiation pressure sustained by core hydrogen fusion",
      "A star with zero mass and zero luminosity",
      "A planet orbiting outside all galaxies",
      "A black hole evaporating completely in one second"
    ],
    answerIndex: 0,
    explanation: "Main-sequence stars fuse hydrogen in their cores in stable hydrostatic balance, tracing a diagonal band by temperature and luminosity."
  },
  {
    id: "ast-003",
    question: "Sun jasto low/intermediate-mass star ko late evolutionary stages ma core hydrogen sakie pachi k hunchha?",
    options: [
      "Expands into a red giant, sheds outer layers as a planetary nebula, and leaves behind a dense white dwarf remnant",
      "Immediately explodes into a neutron star without changing radius",
      "Turns into a supermassive galaxy cluster",
      "Becomes a main-sequence blue O-type star"
    ],
    answerIndex: 0,
    explanation: "Sun-like stars cannot reach core temperatures needed to fuse heavy elements past carbon/oxygen; they shed envelopes and leave a white dwarf."
  },
  {
    id: "ast-004",
    question: "High-mass stars (typically greater than ~8 solar masses) ko core fusion end stages ma iron/nickel accumulation pachi k catastrophic event hunchha?",
    options: [
      "Core-collapse supernova (because fusing iron-group nuclei does not release net exothermic energy via fusion), leaving a neutron star or black hole",
      "Cooling gently into a cool ice comet",
      "Transforming into a rocky terrestrial planet",
      "Stopping gravity across the Milky Way"
    ],
    answerIndex: 0,
    explanation: "Iron-56 has very high binding energy per nucleon, so fusion past iron is endothermic—triggering core collapse and a supernova."
  },
  {
    id: "ast-005",
    question: "Neutron star ma matter ko density kasto extreme hunchha?",
    options: [
      "Roughly ~10^17 kg/m^3 or higher—packing ~1.4–2+ solar masses into a sphere only ~10–15 km across",
      "Less dense than atmospheric air at sea level",
      "Equal to liquid water at 20°C",
      "Spread across 10 light-years"
    ],
    answerIndex: 0,
    explanation: "Gravity compresses electrons and protons into neutrons supported by neutron degeneracy pressure and strong nuclear forces at extreme density."
  },
  {
    id: "ast-006",
    question: "Black hole ko 'event horizon' (Schwarzschild radius r_s = 2GM / c^2 for non-rotating Schwarzschild black hole) ko physical boundary meaning k ho?",
    options: [
      "Boundary beyond which escape speed would exceed c—causal future light cones tip inward so no signal or matter inside can cross outward to external observers",
      "A solid metallic shell floating 500 km above the singularity",
      "A glowing neon sign marking the center of a galaxy",
      "Point where gravity becomes zero in all directions"
    ],
    answerIndex: 0,
    explanation: "Inside the event horizon, all future-directed timelike/null paths lead inward toward the central region rather than outward."
  },
  {
    id: "ast-007",
    question: "Solar System ma 'terrestrial (rocky) planets' vs 'gas/ice giants' ko orbital order Sun bata tadha jada kasto cha?",
    options: [
      "Terrestrial: Mercury, Venus, Earth, Mars; then asteroid belt; then gas giants Jupiter, Saturn and ice giants Uranus, Neptune",
      "Neptune, Uranus, Saturn, Jupiter, then Earth, Mars, Venus, Mercury",
      "Mars, Jupiter, Earth, Saturn, Mercury, Venus, Uranus, Neptune",
      "All eight planets have identical iron-rock composition"
    ],
    answerIndex: 0,
    explanation: "The four inner rocky planets orbit inside the frost/ice line, while Jupiter, Saturn, Uranus, and Neptune orbit farther out."
  },
  {
    id: "ast-008",
    question: "Venus ko surface temperature (~460°C+) Mercury bhanda pani hot hunu ko main atmospheric reason k ho?",
    options: [
      "Runaway greenhouse effect driven by a dense CO2-dominated atmosphere and thick sulfuric-acid clouds trapping thermal infrared radiation",
      "Venus orbits closer to the Sun than Mercury",
      "Venus has a giant liquid-water ocean covering 99% of its surface",
      "Venus has zero atmosphere"
    ],
    answerIndex: 0,
    explanation: "Despite being farther from the Sun than Mercury, Venus's thick CO2 atmosphere traps heat strongly, making its surface hotter than Mercury's."
  },
  {
    id: "ast-009",
    question: "Mars ko thin atmosphere ma dominant gas kun ho, ra Mars ko 'Olympus Mons' k type ko volcano ho?",
    options: [
      "CO2-dominated thin atmosphere; Olympus Mons is a massive shield volcano",
      "Oxygen-nitrogen atmosphere; Olympus Mons is a coral reef",
      "Pure hydrogen atmosphere; Olympus Mons is an impact crater",
      "Argon-only atmosphere; Olympus Mons is an ice glacier"
    ],
    answerIndex: 0,
    explanation: "Mars's atmosphere is mostly carbon dioxide (~95%+), and Olympus Mons is the largest known shield volcano in the Solar System."
  },
  {
    id: "ast-010",
    question: "Jupiter ko 'Great Red Spot' ra 'Galilean moons' ma Europa ko subsurface ocean astrobiology ma kin interesting maninchha?",
    options: [
      "Europa has a global liquid-water ocean beneath an icy crust warmed by tidal flexing from Jupiter and orbital resonances, making it a prime ocean-world target",
      "Europa has zero water or ice anywhere",
      "Great Red Spot is a stationary rocky mountain",
      "Europa is a star hotter than the Sun"
    ],
    answerIndex: 0,
    explanation: "Tidal heating from Jupiter and neighboring moons helps keep liquid water beneath Europa's icy shell."
  },
  {
    id: "ast-011",
    question: "Saturn ko moon 'Titan' Solar System ma k unique planetary feature le chininchha?",
    options: [
      "Dense nitrogen-rich atmosphere and stable surface liquid lakes/seas/rivers of hydrocarbons (like methane and ethane)",
      "Boiling molten lava oceans at 1,500°C",
      "Complete absence of any atmosphere",
      "Rings larger than Saturn itself"
    ],
    answerIndex: 0,
    explanation: "Titan is the only moon with a dense substantial atmosphere and the only world besides Earth known to have stable surface liquid seas/lakes (methane/ethane)."
  },
  {
    id: "ast-012",
    question: "Kuiper Belt vs Oort Cloud ko Solar System ma location ra scale ko farak k ho?",
    options: [
      "Kuiper Belt is a disk-shaped region beyond Neptune (~30–50+ AU, home to Pluto and icy bodies); Oort Cloud is a vast hypothetical spherical shell of icy bodies extending far out toward interstellar space",
      "Kuiper Belt is between Earth and Venus; Oort Cloud is inside the Sun's core",
      "Both lie inside Mercury's orbit",
      "Oort Cloud is a rocky asteroid belt between Mars and Jupiter"
    ],
    answerIndex: 0,
    explanation: "The Kuiper Belt forms a flattened outer disk past Neptune, while the Oort Cloud is a distant spherical reservoir of long-period comets."
  },
  {
    id: "ast-013",
    question: "Exoplanet detection ma 'transit method' ra 'radial velocity (Doppler wobble) method' le k measure garchhan?",
    options: [
      "Transit measures periodic slight dips in starlight brightness as a planet crosses in front of its host star; radial velocity measures periodic Doppler shifts in stellar spectral lines from gravitational tug",
      "Transit measures magnetic field of galaxies 10 billion light-years away; radial velocity measures ocean tides on Mars",
      "Both require direct optical photography of small Earth-sized exoplanets only",
      "Neither works for orbiting planets"
    ],
    answerIndex: 0,
    explanation: "Transits reveal planet-to-star radius ratio and orbital period (for edge-on alignments), while radial velocity probes mass/minimum-mass dynamics."
  },
  {
    id: "ast-014",
    question: "'Habitable zone' (Goldilocks zone) around a star ko baseline astrophysical definition k ho?",
    options: [
      "Orbital distance range where stellar irradiance could allow liquid water on a rocky planet's surface given suitable atmospheric pressure/composition",
      "Region guaranteed to contain intelligent aliens and oxygen oceans",
      "Orbit inside the star's convective photosphere",
      "Any orbit beyond 500 light-years"
    ],
    answerIndex: 0,
    explanation: "The habitable zone is a first-order radiative/climate benchmark for surface liquid water—actual habitability also depends on atmosphere, greenhouse gases, and geodynamics."
  },
  {
    id: "ast-015",
    question: "Milky Way galaxy ko structural morphology ma 'barred spiral galaxy' bhanna le k bujhinchha?",
    options: [
      "Spiral galaxy with a central elongated bar structure of stars from which major spiral arms emerge",
      "Perfectly spherical star cluster with no disk or arms",
      "Irregular cloud of dark gas with zero stars",
      "Single solitary star with no companions"
    ],
    answerIndex: 0,
    explanation: "Observations confirm the Milky Way has a central stellar bar and spiral arm structure within a galactic disk, bulge, and dark-matter halo."
  },
  {
    id: "ast-016",
    question: "Andromeda Galaxy (M31) ra Milky Way ko relative motion ma 'blueshift' vs cosmological 'redshift' ko k meaning cha?",
    options: [
      "Local gravitational attraction pulls Andromeda toward the Milky Way (producing a blueshift in their relative approach), whereas distant galaxies outside gravitationally bound groups show cosmological redshift from space expansion",
      "Blueshift means a galaxy is 100 billion light-years away always",
      "Redshift means a galaxy is shrinking to zero size",
      "All galaxies move toward the Milky Way at speed c"
    ],
    answerIndex: 0,
    explanation: "Peculiar velocities from local gravity can produce blueshifts (as with Andromeda), while large-scale Hubble expansion produces cosmological redshift."
  },
  {
    id: "ast-017",
    question: "Cosmology ko standard Lambda-CDM model ma ordinary 'baryonic matter' (atoms, stars, planets, gas) ko cosmic energy budget share kasto cha?",
    options: [
      "A small fraction (~5%), while dark matter (~25%+) and dark energy (~68%+) make up the dominant share of cosmic energy density",
      "Around 95% of total cosmic energy density",
      "Exactly 0%—atoms do not exist in cosmology",
      "100% dark energy with zero matter"
    ],
    answerIndex: 0,
    explanation: "Observations (CMB anisotropies, large-scale structure, supernovae) indicate ordinary baryonic matter is only ~5% of the universe's energy budget."
  },
  {
    id: "ast-018",
    question: "'Dark matter' ko existence astrophysicists le kin infer garchhan?",
    options: [
      "From gravitational effects—such as flat galaxy rotation curves, velocity dispersions in clusters, and gravitational lensing—that exceed what visible luminous matter alone accounts for",
      "Because it shines brightly in visible green light at midnight",
      "Because it emits strong X-rays from every rock on Earth",
      "Because it was directly photographed as a solid black sphere in 1950"
    ],
    answerIndex: 0,
    explanation: "Dark matter is inferred gravitationally and remains non-luminous/electromagnetically dark across standard bands."
  },
  {
    id: "ast-019",
    question: "'Dark energy' ko cosmological role k sanga jorinchha?",
    options: [
      "Associated with the accelerated expansion of the universe (modeled in Lambda-CDM via a cosmological constant Lambda or dark-energy equation of state)",
      "Slowing down Earth's rotation to 1 day per year",
      "Holding Jupiter's rings together via magnetic cables",
      "Causing lunar eclipses every week"
    ],
    answerIndex: 0,
    explanation: "Type Ia supernova distance measurements and cosmological probes showed cosmic expansion is accelerating, motivating dark energy in standard cosmology."
  },
  {
    id: "ast-020",
    question: "Cosmic Microwave Background (CMB) radiation kun epoch ko 'surface of last scattering' bata aauchha?",
    options: [
      "Recombination era (~380,000 years after the Big Bang), when neutral atoms formed and photons decoupled from the primordial plasma to travel freely",
      "Present-day Earth's magnetic poles",
      "Inside the Sun's radiative zone 10 minutes ago",
      "Formation of the Moon 100 million years ago"
    ],
    answerIndex: 0,
    explanation: "Before recombination, free electrons scattered photons tightly; once neutral atoms formed, the universe became transparent to those photons, now redshifted into microwaves."
  },
  {
    id: "ast-021",
    question: "James Webb Space Telescope (JWST) ko primary scientific strength infrared wavelengths ma kin cha, ra yo kun orbital point ma operated hunchha?",
    options: [
      "Infrared observation penetrates dusty star-forming regions and probes redshifted light from early galaxies; JWST orbits near the Sun–Earth L2 Lagrange point behind a sunshield",
      "Optical/UV observation from a low Earth orbit 100 km above Kathmandu",
      "X-ray observation from inside the Moon's core",
      "Radio observation from the surface of Venus"
    ],
    answerIndex: 0,
    explanation: "JWST uses a segmented ~6.5 m infrared-optimized mirror and multi-layer sunshield near L2 to stay cold for infrared astronomy."
  },
  {
    id: "ast-022",
    question: "Hubble Space Telescope (HST) ko low Earth orbit advantage ground-based optical telescopes bhanda k ma cha?",
    options: [
      "Avoids atmospheric seeing blur/turbulence and atmospheric absorption/emission at UV/visible/near-IR wavelengths",
      "Has a 100-meter wide single mirror",
      "Never needs maintenance or pointing control",
      "Can observe through solid lead walls"
    ],
    answerIndex: 0,
    explanation: "Above Earth's turbulent and absorbing atmosphere, Hubble achieves sharp angular resolution and clean UV/optical access."
  },
  {
    id: "ast-023",
    question: "Gravitational waves (ripples in spacetime curvature predicted by General Relativity) ko first direct detection (2015) kun observatory le gareko thiyo?",
    options: [
      "LIGO (Laser Interferometer Gravitational-Wave Observatory, detecting merging black holes)",
      "Hubble Space Telescope",
      "Arecibo radar dish",
      "Voyager 1 plasma probe"
    ],
    answerIndex: 0,
    explanation: "LIGO's laser interferometers directly detected gravitational waves from binary black hole mergers in September 2015."
  },
  {
    id: "ast-024",
    question: "Event Horizon Telescope (EHT) le supermassive black holes (like M87* and Sagittarius A*) ko shadow image kasari banayeko thiyo?",
    options: [
      "Very-Long-Baseline Interferometry (VLBI) linking radio dishes across Earth into an effective Earth-sized virtual radio interferometer",
      "Single small optical camera on a smartphone",
      "Sending a probe directly inside the event horizon and radioing back photos",
      "Using ultraviolet X-ray film from Antarctica"
    ],
    answerIndex: 0,
    explanation: "VLBI synchronizes radio telescopes across continents with atomic clocks to achieve ultra-high angular resolution on horizon-scale black hole shadows."
  },
  {
    id: "ast-025",
    question: "Solar eclipse (Surya Grahan) vs lunar eclipse (Chandra Grahan) ma Sun, Earth, ra Moon ko alignment kasto hunchha?",
    options: [
      "Solar eclipse (new moon): Moon passes between Sun and Earth, casting Moon's shadow on Earth; Lunar eclipse (full moon): Earth passes between Sun and Moon, casting Earth's shadow on Moon",
      "Solar eclipse happens only at full moon when Earth is between Sun and Moon",
      "Lunar eclipse happens when Sun is between Moon and Earth",
      "Both occur every single month without orbital tilt"
    ],
    answerIndex: 0,
    explanation: "Moon's ~5° orbital inclination relative to the ecliptic means alignments (syzygies) only produce eclipses near orbital nodes."
  },
  {
    id: "ast-026",
    question: "Earth ko seasons (summer/winter) ko primary cause k ho?",
    options: [
      "Earth's ~23.4° axial tilt relative to its orbital plane (changing solar elevation angle and day length over the year)",
      "Earth's distance from the Sun changing by 50% every month",
      "The Sun turning off its fusion core in winter",
      "Earth stopping rotation every December"
    ],
    answerIndex: 0,
    explanation: "Axial tilt changes sunlight incidence angle and daylight duration across hemispheres (in fact, Earth reaches perihelion in early January)."
  },
  {
    id: "ast-027",
    question: "Spring tides vs neap tides in Earth's oceans kun Sun–Moon–Earth geometry ma hunchhan?",
    options: [
      "Spring tides occur around new/full moon when solar and lunar tidal bulges align constructively (larger tidal range); neap tides occur around quarter moons when tidal forces partially offset (smaller tidal range)",
      "Spring tides happen only in spring months; neap tides happen only in winter",
      "Neap tides occur when Sun, Moon, and Earth form a straight line",
      "Tides are caused purely by wind without gravity"
    ],
    answerIndex: 0,
    explanation: "Alignment at syzygy amplifies tidal range (spring tides), whereas quadrature partially cancels tidal amplitude (neap tides)."
  },
  {
    id: "ast-028",
    question: "Sidereal day (~23h 56m) vs solar day (~24h mean) ma ~4 minutes ko difference kin aauchha?",
    options: [
      "While Earth rotates once on its axis relative to distant stars (~23h 56m), it also advances ~1° along its orbit around the Sun, requiring ~4 extra minutes of rotation for the Sun to return to the same meridian",
      "Earth's core slows down by 4 minutes every morning",
      "Distant stars orbit Earth once every 24 hours",
      "Leap years add 4 minutes per day"
    ],
    answerIndex: 0,
    explanation: "Orbital revolution in the same sense as axial rotation adds ~1° of extra rotation per day (~4 minutes) to complete a solar day."
  },
  {
    id: "ast-029",
    question: "Astronomical Unit ('AU') ra 'Light-Year' ko physical definition ma k farak cha?",
    options: [
      "1 AU is mean Earth–Sun distance (~1.496 × 10^11 m); 1 light-year is distance light travels in vacuum in one Julian year (~9.46 × 10^15 m—a unit of distance, not time)",
      "Light-year is a measure of time equal to 365 days; AU is a measure of mass",
      "1 AU equals 100 light-years",
      "Both measure star brightness in magnitudes"
    ],
    answerIndex: 0,
    explanation: "Despite having 'year' in its name, a light-year measures distance (~63,241 AU)."
  },
  {
    id: "ast-030",
    question: "Parsec ('pc') distance unit ko astronomical origin k sanga jorinchha?",
    options: [
      "Distance at which 1 AU subtends a stellar parallax angle of 1 arcsecond (~3.26 light-years)",
      "Time taken for Pluto to orbit the Sun",
      "Diameter of a neutron star",
      "Temperature of the Moon in Kelvin"
    ],
    answerIndex: 0,
    explanation: "'Parsec' comes from 'parallax of one arcsecond' (1 pc = 1 AU / tan(1'') ≈ 206,265 AU ≈ 3.26 ly)."
  },
  {
    id: "ast-031",
    question: "Apparent magnitude vs absolute magnitude of a star ma k farak cha?",
    options: [
      "Apparent magnitude measures observed brightness from Earth; absolute magnitude standardizes intrinsic luminosity at a reference distance of 10 parsecs (note: smaller/more negative magnitude means brighter)",
      "Larger magnitude number always means a brighter star",
      "Absolute magnitude depends only on Earth's cloud cover",
      "Apparent magnitude measures a star's mass in kilograms"
    ],
    answerIndex: 0,
    explanation: "Magnitude is a reverse logarithmic brightness scale; absolute magnitude removes distance dimming by normalizing to 10 pc."
  },
  {
    id: "ast-032",
    question: "Spectral classification sequence 'O, B, A, F, G, K, M' stars ko surface temperature order ma kasto cha?",
    options: [
      "From hottest (O-type, blue/blue-white) through intermediate (like G-type Sun) to coolest (M-type, red)",
      "From coolest (O-type) to hottest (M-type)",
      "Alphabetical by star mass only with O coolest",
      "Random order with no temperature relation"
    ],
    answerIndex: 0,
    explanation: "O stars have the highest photospheric temperatures, while M stars are cooler red dwarfs/giants."
  },
  {
    id: "ast-033",
    question: "White dwarf stars ko collapse against gravity k quantum pressure le rokchha?",
    options: [
      "Electron degeneracy pressure (from Pauli exclusion on packed electrons), up to the Chandrasekhar mass limit (~1.44 solar masses)",
      "Magnetic repulsion of iron nails",
      "Nuclear fusion of lead into gold",
      "Air pressure inside a balloon"
    ],
    answerIndex: 0,
    explanation: "Electron degeneracy pressure supports white dwarfs until mass exceeds the Chandrasekhar limit, above which collapse proceeds further."
  },
  {
    id: "ast-034",
    question: "Pulsar ko radio lighthouse beam k sanga related hunchha?",
    options: [
      "Rapidly spinning neutron star with strong misaligned magnetic field sweeping narrow radiation beams across space like a lighthouse",
      "A giant spinning mirror made of glass",
      "A stationary cloud of cold hydrogen",
      "A comet tail near Mars"
    ],
    answerIndex: 0,
    explanation: "When a pulsar's magnetic axis is tilted relative to its rotation axis, each spin sweeps its beam past Earth as periodic pulses."
  },
  {
    id: "ast-035",
    question: "Active Galactic Nuclei (AGN) ra quasars ko powerhouse energy source ma k mechanism central maninchha?",
    options: [
      "Accretion of gas/matter onto a supermassive black hole at a galaxy's center, converting gravitational potential energy efficiently into intense radiation/jets",
      "Chemical burning of coal inside a single small asteroid",
      "Earth's geothermal vents",
      "Reflection of moonlight off Saturn"
    ],
    answerIndex: 0,
    explanation: "Gravitational accretion onto supermassive black holes drives luminous AGN and quasars across cosmic distances."
  },
  {
    id: "ast-036",
    question: "Gravitational lensing (light bending around massive concentrations like galaxy clusters) le astronomers lai k garna madad garchha?",
    options: [
      "Acts as a natural cosmic lens magnifying distant background galaxies and probing total (including dark) mass distribution",
      "Turns light into sound waves inside a vacuum",
      "Stops distant stars from emitting photons",
      "Moves galaxies to Earth's orbit"
    ],
    answerIndex: 0,
    explanation: "Mass curves spacetime per General Relativity, bending light paths and producing arcs, multiple images, or magnification."
  },
  {
    id: "ast-037",
    question: "Chandrayaan-3 mission (ISRO, 2023) ko landmark achievement ma 'Vikram' lander ra 'Pragyan' rover k sanga jorinchhan?",
    options: [
      "Achieved a soft landing in the lunar south polar region (Statio Shiv Shakti) and deployed the Pragyan rover for surface measurements",
      "Landed humans on Mars in 2023",
      "Entered orbit around Jupiter's moon Ganymede",
      "Returned samples from Saturn's rings"
    ],
    answerIndex: 0,
    explanation: "Chandrayaan-3 soft-landed near the Moon's south pole in August 2023 and operated the Pragyan rover on the lunar surface."
  },
  {
    id: "ast-038",
    question: "Chang'e 6 mission (CNSA, 2024) ko historic milestone ma k famous cha?",
    options: [
      "First mission to collect and return rock/regolith samples from the lunar far side (South Pole–Aitken / Apollo Basin region) back to Earth",
      "First crewed space station built in 1960",
      "First probe to land on the surface of the Sun",
      "First telescope launched into Pluto's orbit"
    ],
    answerIndex: 0,
    explanation: "Chang'e 6 landed on the lunar far side in June 2024 (using relay support) and returned far-side samples to Earth later that month."
  },
  {
    id: "ast-039",
    question: "Voyager 1 ra Voyager 2 spacecraft ko historical outer-Solar-System legacy k ma cha?",
    options: [
      "Grand Tour planetary flybys of outer giant planets and crossing into interstellar space carrying the Golden Record",
      "Landing rovers on Mercury's lava plains",
      "Returning Moon rocks during the 1950s",
      "Operating as solar power stations in low Earth orbit"
    ],
    answerIndex: 0,
    explanation: "Launched in 1977, Voyager 1 and Voyager 2 conducted landmark outer-planet reconnaissance and entered interstellar space."
  },
  {
    id: "ast-040",
    question: "DART mission (Double Asteroid Redirection Test, NASA, 2022) ko primary engineering test k thiyo?",
    options: [
      "Kinetic impactor planetary-defense demonstration—altering the orbital period of moonlet Dimorphos around asteroid Didymos via high-speed impact",
      "Drilling an oil well into Europa's ocean",
      "Launching a crewed base to Venus",
      "Deorbiting the International Space Station into Jupiter"
    ],
    answerIndex: 0,
    explanation: "DART demonstrated kinetic deflection by impacting Dimorphos and measurably shifting its orbit around Didymos."
  },
  {
    id: "ast-041",
    question: "Asteroids (mostly rocky/metallic bodies concentrated in the main asteroid belt between Mars and Jupiter) vs comets ko typical composition/activity difference k ho?",
    options: [
      "Asteroids are predominantly rocky/metallic bodies; comets contain significant volatile ices/dust that sublimate near the Sun to form a coma and tails",
      "Comets are massive stars; asteroids are planets with 10 moons each",
      "Asteroids always orbit outside the Milky Way",
      "Comets never develop tails or comas near the Sun"
    ],
    answerIndex: 0,
    explanation: "Solar warming vaporizes volatile ices on comets, producing a glowing coma and ion/dust tails pointing away from the Sun."
  },
  {
    id: "ast-042",
    question: "Meteoroid, meteor, ra meteorite ko physical distinction k ho?",
    options: [
      "Meteoroid: small body in space; meteor ('shooting star'): bright streak/ablation as it enters/burns in Earth's atmosphere; meteorite: surviving remnant that reaches Earth's surface",
      "Meteorite is in space; meteoroid is on the Moon; meteor is a galaxy",
      "All three words mean the exact same thing in all contexts",
      "Meteor is a type of radio telescope"
    ],
    answerIndex: 0,
    explanation: "Location/stage defines the term: space object (meteoroid), atmospheric entry streak (meteor), recovered ground fragment (meteorite)."
  },
  {
    id: "ast-043",
    question: "International Space Station (ISS) low Earth orbit (~400 km altitude) ma astronauts 'weightlessness' (microgravity) kin feel garchhan?",
    options: [
      "Because spacecraft and astronauts are in continuous free fall around Earth (gravity is still strong there—around ~90% of surface g—not zero), so normal support force from a floor is absent",
      "Because Earth's gravity drops to zero at 400 km altitude",
      "Because astronauts wear heavy lead boots that cancel gravity",
      "Because the ISS is stationary above one point with zero orbital speed"
    ],
    answerIndex: 0,
    explanation: "Orbital microgravity arises from free-fall motion under gravity rather than absence of gravity."
  },
  {
    id: "ast-044",
    question: "Kepler's third law ('T^2 proportional to a^3' for a given central mass) le orbital period T ra semi-major axis a bich k relationship dinchha?",
    options: [
      "Square of orbital period is directly proportional to the cube of semi-major axis (so farther orbits take longer)",
      "Orbital period is inversely proportional to semi-major axis squared",
      "All planets at any distance have identical orbital period",
      "Semi-major axis is unrelated to orbital period"
    ],
    answerIndex: 0,
    explanation: "In Newtonian gravity around mass M, T^2 = (4 pi^2 / (G M)) a^3."
  },
  {
    id: "ast-045",
    question: "Tidal locking (synchronous rotation, like the Moon showing nearly the same near side to Earth) kasari develop hunchha?",
    options: [
      "Differential tidal gravitational torques over time dissipate rotational energy until orbital period matches spin period",
      "Because the Moon has a rocket engine firing continuously",
      "Because Earth's magnetic field glues the Moon's face in place",
      "Because the Moon does not rotate on its axis at all"
    ],
    answerIndex: 0,
    explanation: "The Moon does rotate on its axis once per sidereal orbit (~27.3 days), kept synchronized by tidal evolution."
  },
  {
    id: "ast-046",
    question: "Lagrange points (L1 through L5 in a two-body orbital system like Sun–Earth) ko dynamical significance k ho?",
    options: [
      "Positions where gravitational pulls of two large bodies and centrifugal/orbital dynamics in the co-rotating frame yield equilibrium points useful for spacecraft station-keeping (like L2 for infrared observatories)",
      "Points where light travels at 10 times speed c",
      "Craters on the surface of Mercury",
      "Magnetic poles of Jupiter"
    ],
    answerIndex: 0,
    explanation: "Lagrange points offer advantageous orbital geometry/thermal/viewing conditions (L1, L2, L3 collinear; L4, L5 triangular)."
  },
  {
    id: "ast-047",
    question: "Aurora borealis (Northern Lights) ra aurora australis (Southern Lights) ko physical origin k sanga jorinchha?",
    options: [
      "Charged solar-wind/magnetospheric particles guided along Earth's magnetic field lines colliding with upper-atmosphere gases (like oxygen and nitrogen), exciting emission lines",
      "Sunlight reflecting off polar icebergs at sea level",
      "Volcanic smoke rising from the equator",
      "Radio waves from deep-space quasars"
    ],
    answerIndex: 0,
    explanation: "Solar wind–magnetosphere interactions funnel energetic particles into high-latitude upper atmospheres, producing auroral glow."
  },
  {
    id: "ast-048",
    question: "Solar corona ko temperature (~1–3 million K) underlying photosphere (~5,500–5,800 K) bhanda higher hunu ko famous astrophysical puzzle ('coronal heating problem') k sanga jorinchha?",
    options: [
      "Magnetic field dynamics—such as magnetic reconnection, nanoflares, and magnetohydrodynamic (MHD) waves—transferring mechanical/magnetic energy into the tenuous outer corona",
      "A giant mirror reflecting sunlight back into the corona",
      "Core fusion occurring directly in the outer corona",
      "Corona being made of solid iron"
    ],
    answerIndex: 0,
    explanation: "Explaining how magnetic energy heats the low-density corona above the cooler photosphere is a central topic in solar physics."
  },
  {
    id: "ast-049",
    question: "Solar flares vs Coronal Mass Ejections (CMEs) ma k distinction cha?",
    options: [
      "Solar flares are intense bursts of electromagnetic radiation across wavelengths from magnetic reconnection; CMEs are massive expulsions of magnetized plasma/solar material into interplanetary space",
      "Both are identical solid ice boulders",
      "CMEs occur only inside Earth's mantle",
      "Solar flares happen only at midnight on Earth"
    ],
    answerIndex: 0,
    explanation: "Flares radiate photons strongly across bands, while CMEs erupt large magnetized plasma clouds that can drive geomagnetic storms."
  },
  {
    id: "ast-050",
    question: "Pluto ko 2006 International Astronomical Union (IAU) planetary reclassification ma 'dwarf planet' category ma rakhnu ko key dynamical criterion k thiyo?",
    options: [
      "While in hydrostatic equilibrium (nearly round), it had not 'cleared the neighborhood' around its orbit (sharing its orbital zone with Kuiper Belt objects and Neptune resonance)",
      "Pluto was discovered to be a star",
      "Pluto has zero moons or ice",
      "Pluto orbits inside Venus's orbit"
    ],
    answerIndex: 0,
    explanation: "Under the 2006 IAU definition, a planet in the Solar System orbits the Sun, has sufficient mass for hydrostatic equilibrium, and has cleared its orbital neighborhood."
  },
  {
    id: "ast-051",
    question: "Kuiper Belt dwarf planets ma 'Pluto', 'Eris', 'Haumea', ra 'Makemake' ko common home region kun ho?",
    options: [
      "Trans-Neptunian / Kuiper Belt region in the outer Solar System",
      "Main asteroid belt between Mars and Jupiter",
      "Inside Mercury's orbit",
      "Earth's lower atmosphere"
    ],
    answerIndex: 0,
    explanation: "Pluto, Eris, Haumea, and Makemake are icy trans-Neptunian dwarf planets."
  },
  {
    id: "ast-052",
    question: "'Ceres' ko Solar System ma distinct location k ho?",
    options: [
      "Largest object and dwarf planet in the main asteroid belt between Mars and Jupiter",
      "Moon of Saturn",
      "Closest planet to the Sun",
      "Galaxy outside the Local Group"
    ],
    answerIndex: 0,
    explanation: "Ceres is the largest body in the main asteroid belt and is classified as a dwarf planet."
  },
  {
    id: "ast-053",
    question: "Retrograde rotation ma 'Venus' ko spin direction arko majority planets bhanda kasto cha?",
    options: [
      "Rotates mostly backward (retrograde, clockwise when viewed from above Earth's north pole) with a very slow rotation period",
      "Spins once every 10 minutes at 99% speed of light",
      "Has a ring system wider than Saturn's",
      "Orbits between Earth and Mars"
    ],
    answerIndex: 0,
    explanation: "Venus has retrograde axial rotation—the Sun rises in the west and sets in the east from Venus's surface perspective."
  },
  {
    id: "ast-054",
    question: "Uranus ko axial tilt (~97.8°) le Uranus ko seasonal/rotational appearance ma k distinct feature dinchha?",
    options: [
      "Rotates nearly on its side (with its axis nearly parallel to the orbital plane), causing extreme seasonal variations near its poles",
      "Has zero axial tilt (0°)",
      "Is a solid rocky planet smaller than the Moon",
      "Has no moons or ring system"
    ],
    answerIndex: 0,
    explanation: "Uranus's ~98° obliquity makes it appear to roll nearly on its side around its orbit."
  },
  {
    id: "ast-055",
    question: "Neptune ko moon 'Triton' ko orbital motion ma k unusual feature dekhinchha?",
    options: [
      "Orbits Neptune in a retrograde direction (opposite to Neptune's rotation), pointing to capture from the Kuiper Belt",
      "Orbits around the Sun independently outside Neptune",
      "Has a molten iron surface at 2,000°C",
      "Is larger than Jupiter"
    ],
    answerIndex: 0,
    explanation: "Triton's retrograde orbit strongly indicates it formed in the outer Solar System/Kuiper Belt and was captured by Neptune."
  },
  {
    id: "ast-056",
    question: "Hertzsprung–Russell diagram ma 'red supergiants' vs 'main-sequence red dwarfs (M dwarfs)' ko size ra luminosity contrast kasto hunchha?",
    options: [
      "Red supergiants are vastly larger in radius and vastly more luminous (upper right), whereas red dwarfs are small, low-mass, faint cool stars (lower right)",
      "Both have identical radius and brightness",
      "Red dwarfs are hotter than blue O-type stars",
      "Red supergiants are smaller than a grain of sand"
    ],
    answerIndex: 0,
    explanation: "Surface luminosity scales as R^2 * T^4—so huge radius R gives red supergiants high luminosity despite cool surface temperature T."
  },
  {
    id: "ast-057",
    question: "Variable stars ma 'Cepheid variables' ra 'Type Ia supernovae' astronomy ma kin 'standard candles' ko rup ma valued chhan?",
    options: [
      "Their intrinsic luminosity can be calibrated/inferred (via period–luminosity relation for Cepheids or standardized peak brightness for Type Ia supernovae), allowing astronomers to estimate distances across galaxies/cosmology",
      "They never change brightness at any time",
      "They only exist inside Earth's oceans",
      "They measure atmospheric ozone thickness"
    ],
    answerIndex: 0,
    explanation: "Comparing calibrated intrinsic luminosity against observed flux yields distance estimates across the cosmic distance ladder."
  },
  {
    id: "ast-058",
    question: "Hubble's law / cosmic expansion ma 'redshift z' ko wavelength interpretation k ho?",
    options: [
      "Observed wavelength lambda_obs is stretched longer than emitted wavelength lambda_emit (z = (lambda_obs - lambda_emit) / lambda_emit > 0)",
      "Observed wavelength is shorter than emitted wavelength always",
      "Light changes from visible to gamma rays automatically",
      "Redshift means a star has zero temperature"
    ],
    answerIndex: 0,
    explanation: "Cosmological redshift stretches photon wavelengths as space expands while light travels from distant sources to observers."
  },
  {
    id: "ast-059",
    question: "Nebulae in astronomy ko broad astrophysical meaning k ho?",
    options: [
      "Interstellar clouds of gas (predominantly hydrogen and helium) and cosmic dust—some acting as star-forming regions (emission/reflection/dark nebulae) and others as supernova remnants or planetary nebulae",
      "Solid rocky planets orbiting Neptune",
      "Artificial space stations launched after 2020",
      "Black holes smaller than a proton"
    ],
    answerIndex: 0,
    explanation: "Nebulae are diffuse interstellar gas/dust clouds or ejected stellar shells studied across optical, infrared, and radio wavelengths."
  },
  {
    id: "ast-060",
    question: "Star formation ma 'Jeans instability' / gravitational collapse ko basic physical condition k ho?",
    options: [
      "When self-gravity of a cold, dense molecular cloud region overcomes internal thermal/turbulent/magnetic pressure support, causing collapse and protostar formation",
      "When radiation pressure blows all gas away instantaneously before any clump forms",
      "When cloud temperature reaches 100 million Kelvin before collapse",
      "Only occurs inside solid iron cores"
    ],
    answerIndex: 0,
    explanation: "Gravity must exceed outward pressure forces for a gas cloud fragment to collapse and form stars."
  },
  {
    id: "ast-061",
    question: "Protoplanetary disk around a young star ma 'planetesimals' ra 'protoplanets' kasari banchhan?",
    options: [
      "Dust grains stick and grow via coagulation/accretion and gravitational instabilities into kilometer-sized planetesimals and larger protoplanets within the circumstellar disk",
      "Pre-made planets fly in from another galaxy at 0.9c and stop instantly",
      "Stars form after planets already exist",
      "Disks contain zero dust or gas"
    ],
    answerIndex: 0,
    explanation: "Circumstellar protoplanetary disks provide the raw gas, dust, and solids from which planetesimals and planets assemble."
  },
  {
    id: "ast-062",
    question: "Solar System ko 'frost line' (snow line) beyond Mars/inside Jupiter's orbit ko planetary-formation importance k ho?",
    options: [
      "Beyond the frost line, temperatures are low enough for volatile ices (like water ice) to condense as solid grains, helping giant planet cores grow massive enough to accrete thick gas envelopes",
      "Inside the frost line, liquid water oceans freeze into solid ice on every planet",
      "Marks the edge of the Milky Way galaxy",
      "Prevents any asteroids from existing"
    ],
    answerIndex: 0,
    explanation: "Extra solid ice mass past the frost line aided rapid core growth of outer giant planets."
  },
  {
    id: "ast-063",
    question: "Magnetosphere of Earth ko space-weather importance k ma cha?",
    options: [
      "Deflects and channels much of the charged solar-wind plasma around Earth's atmosphere, protecting surface/upper-atmosphere systems from direct solar-wind stripping",
      "Stops sunlight from reaching plants on Earth",
      "Pulls the Moon into Earth every week",
      "Creates gravity on the Sun"
    ],
    answerIndex: 0,
    explanation: "Generated by convective dynamo motion in Earth's outer liquid-iron core, the geomagnetic field shapes Earth's magnetosphere."
  },
  {
    id: "ast-064",
    question: "Van Allen radiation belts around Earth k sanga related chhan?",
    options: [
      "Zones of energetic charged particles (mostly protons and electrons) trapped by Earth's geomagnetic field",
      "Bands of clouds in Jupiter's atmosphere",
      "Coral reefs in the Pacific Ocean",
      "Rings of Saturn"
    ],
    answerIndex: 0,
    explanation: "Earth's magnetic field traps energetic particles in inner and outer radiation belts, requiring radiation shielding considerations for spacecraft."
  },
  {
    id: "ast-065",
    question: "Geostationary orbit (GEO) vs Low Earth Orbit (LEO) ma altitude ra orbital period ko typical contrast kasto cha?",
    options: [
      "LEO sits roughly ~160–2,000 km up with ~90-minute orbital periods; GEO sits near ~35,786 km altitude above the equator with a ~24h (sidereal day) period",
      "GEO is at 50 km altitude; LEO is at 500,000 km altitude",
      "Both have identical ~90-minute orbital periods",
      "LEO satellites stay fixed over one single point on Earth without moving"
    ],
    answerIndex: 0,
    explanation: "Lower orbital radius in LEO means faster orbital speed and ~90-minute periods, whereas GEO requires ~35,786 km altitude to match Earth's rotation rate."
  },
  {
    id: "ast-066",
    question: "Sun-synchronous orbit (SSO) ko Earth-observation advantage k ho?",
    options: [
      "Orbital plane precesses at roughly the same rate Earth orbits the Sun (~1°/day), so the satellite passes over a given latitude at approximately consistent local solar time",
      "Keeps the satellite hovering over the exact same spot on Earth forever",
      "Moves backward around the Moon",
      "Requires zero orbital velocity"
    ],
    answerIndex: 0,
    explanation: "J2 oblateness precession in a near-polar retrograde orbit can match Earth's mean annual motion around the Sun, aiding consistent lighting/shadow conditions for imaging."
  },
  {
    id: "ast-067",
    question: "Hohmann transfer orbit between two circular coplanar orbits ko fuel-efficiency characteristic k ho?",
    options: [
      "Uses an elliptical transfer orbit tangent to both inner and outer circular orbits via two main impulsive burns (apoapsis/periapsis), minimizing delta-v for standard two-burn transfers",
      "Requires 500 rocket burns per second",
      "Travels in a straight line at infinite speed",
      "Only works inside black holes"
    ],
    answerIndex: 0,
    explanation: "A Hohmann transfer smoothly bridges two circular orbits using a tangent ellipse and two orbital maneuvers."
  },
  {
    id: "ast-068",
    question: "Gravity assist (slingshot maneuver) past a planet ko physics ma k hunchha?",
    options: [
      "In the planet's frame, a spacecraft's speed relative to the planet is unchanged (elastic-like encounter), while in the Sun's frame its heliocentric velocity/energy can gain or lose via the planet's orbital motion",
      "Violates conservation of energy and momentum in the universe",
      "Stops the planet's orbit around the Sun completely",
      "Only works if the spacecraft crashes into the planet's core"
    ],
    answerIndex: 0,
    explanation: "Deflecting a probe's velocity vector in the planet's frame alters its heliocentric speed/trajectory relative to the Sun."
  },
  {
    id: "ast-069",
    question: "Tsiolkovsky rocket equation ('Delta v = v_e * ln(m_0 / m_f)') le spacecraft propulsion ma k limit/insight dekhaunchha?",
    options: [
      "Achievable velocity change Delta v depends on exhaust velocity v_e and natural log of mass ratio (initial mass to dry/final mass)—showing exponential propellant cost for high Delta v",
      "Doubling fuel mass automatically multiplies final speed by 1,000,000x linearly",
      "Exhaust velocity has no effect on rocket performance",
      "Rockets need air to push against in vacuum"
    ],
    answerIndex: 0,
    explanation: "Because rockets carry their own propellant, the logarithmic mass-ratio term makes high-Delta-v missions demanding and motivates staging or high-Isp propulsion."
  },
  {
    id: "ast-070",
    question: "Specific impulse ('I_sp') in rocketry le k measure garchha?",
    options: [
      "Propulsive efficiency—thrust per unit weight flow rate of propellant (proportional to effective exhaust velocity)",
      "Color of the rocket paint",
      "Total number of astronauts onboard",
      "Distance from Earth to the Sun in meters"
    ],
    answerIndex: 0,
    explanation: "Higher specific impulse means more impulse/thrust per unit propellant used, corresponding to higher effective exhaust speed."
  },
  {
    id: "ast-071",
    question: "Optical telescope ma 'aperture diameter D' badhauda k duita major gains hunchhan?",
    options: [
      "Greater light-collecting area (proportional to D^2) for fainter objects AND finer angular diffraction limit (theta ~ lambda / D)",
      "Lower light gathering and wider blurry diffraction spots",
      "Ability to see through solid rock walls",
      "Elimination of gravity on Earth"
    ],
    answerIndex: 0,
    explanation: "Larger aperture collects more photons (scaling as D^2) and narrows angular diffraction spread (scaling inversely with D)."
  },
  {
    id: "ast-072",
    question: "Adaptive optics (AO) ground-based telescopes ma kin use garinchha?",
    options: [
      "Uses wavefront sensors and rapidly deformable mirrors (often with a laser guide star) to counteract atmospheric turbulence in real time, sharpening ground-based images",
      "Turns the telescope into a submarine",
      "Replaces all glass mirrors with flat paper",
      "Works only during solar eclipses"
    ],
    answerIndex: 0,
    explanation: "Adaptive optics measures and corrects atmospheric wavefront distortions rapidly so ground telescopes approach sharper angular resolution."
  },
  {
    id: "ast-073",
    question: "Radio astronomy vs X-ray astronomy ko observational scope ma k farak cha?",
    options: [
      "Radio probes cool gas, pulsars, synchrotron jets, and cosmic microwave background; X-rays probe hot/energetic plasmas (like accretion disks, supernova remnants, galaxy cluster hot gas)",
      "X-rays are used to listen to AM music stations; radio telescopes take photographs of human fingerprints",
      "Both observe only solid ice on Mars",
      "X-rays pass easily through Earth's atmosphere to ground telescopes without satellites"
    ],
    answerIndex: 0,
    explanation: "Different electromagnetic bands trace distinct astrophysical temperatures and emission mechanisms."
  },
  {
    id: "ast-074",
    question: "Spectroscopy (analyzing absorption or emission lines in starlight/galaxy light) le astronomers lai k key information dinchha?",
    options: [
      "Chemical composition, temperature/ionization states, radial velocity (Doppler shift), and magnetic/rotational broadening",
      "Exact weight of every grain of sand on Mars",
      "Future lottery numbers",
      "Color of a person's shirt on Earth"
    ],
    answerIndex: 0,
    explanation: "Atomic and molecular spectral lines act as physical fingerprints of composition, conditions, and motion across the cosmos."
  },
  {
    id: "ast-075",
    question: "Solar corona / sunspot cycle ('11-year solar cycle') ma sunspots kin darker dekhinchhan?",
    options: [
      "Strong concentrated magnetic fields inhibit convective heat transport from below, making sunspot umbrae cooler (and therefore dimmer/darker in contrast) than surrounding photosphere",
      "Sunspots are holes punched through the Sun showing black empty space behind it",
      "Sunspots are hotter than 100 million Kelvin",
      "Sunspots are planets eclipsing the Sun every 5 minutes"
    ],
    answerIndex: 0,
    explanation: "Sunspots still emit bright thermal light, but because they are cooler than the surrounding ~5,800 K photosphere, they appear dark by contrast."
  },
  {
    id: "ast-076",
    question: "Milky Way galaxy ko center ma kun supermassive black hole avasthit cha?",
    options: [
      "Sagittarius A* (Sgr A*)",
      "Andromeda X-1",
      "Titan-9",
      "Europa Prime"
    ],
    answerIndex: 0,
    explanation: "Stellar orbit tracking around the Galactic Center and Event Horizon Telescope imaging confirm Sagittarius A* as the Milky Way's central supermassive black hole."
  },
  {
    id: "ast-077",
    question: "Local Group ma Milky Way, Andromeda (M31), ra Triangulum (M33) jasta galaxies kasari bound chhan?",
    options: [
      "Gravitationally bound group of galaxies spanning millions of light-years",
      "A single star inside our Solar System",
      "Eight rocky planets orbiting Mars",
      "A cloud of gas inside Earth's stratosphere"
    ],
    answerIndex: 0,
    explanation: "The Local Group is a gravitationally bound collection of galaxies including the Milky Way and Andromeda."
  },
  {
    id: "ast-078",
    question: "Olbers's paradox in cosmology ('why is the night sky mostly dark if the universe were infinite, static, and uniformly filled with stars for infinite time?') ko modern resolution ma k factors aauchhan?",
    options: [
      "Finite age of the universe (observable horizon / limited starlight travel time and finite stellar lifetimes) plus cosmic expansion/redshift",
      "Because all stars turn off at sunset on Earth",
      "Because Earth is surrounded by a giant opaque curtain",
      "Because light travels slower than snails in space"
    ],
    answerIndex: 0,
    explanation: "A finite cosmic age, finite stellar lifespans, and cosmological redshift help resolve why the night sky is not ablaze with uniform starlight."
  },
  {
    id: "ast-079",
    question: "Big Bang nucleosynthesis (first few minutes of the early universe) le predominantly kun light elements synthesize garyo?",
    options: [
      "Primarily hydrogen and helium (plus trace deuterium and lithium), while heavier elements like carbon, oxygen, and iron formed later in stars and stellar explosions",
      "Primarily uranium, gold, and plutonium in equal amounts",
      "Only heavy organic proteins and DNA",
      "No elements were formed until 1 billion years later"
    ],
    answerIndex: 0,
    explanation: "Big Bang nucleosynthesis produced hydrogen, helium, and trace light isotopes; stellar nucleosynthesis and supernovae enriched later generations with heavier elements."
  },
  {
    id: "ast-080",
    question: "'Metallicity' in astronomy ko special definition k ho?",
    options: [
      "Proportion of a star or astronomical object's mass made up of elements heavier than helium (often denoted 'Z' or '[Fe/H]')",
      "Whether a planet has an iron-core magnet",
      "Electrical conductivity of a spaceship hull",
      "Number of moons orbiting Saturn"
    ],
    answerIndex: 0,
    explanation: "Astronomers loosely call all elements heavier than hydrogen and helium 'metals,' so higher metallicity indicates greater enrichment from prior stellar generations."
  },
  {
    id: "ast-081",
    question: "Planetary nebula ko name astronomy ma historical misnomer kin bhayo?",
    options: [
      "Early telescopes saw round/disk-like glowing shells around dying low/intermediate-mass stars that resembled planets—though they are expanding ionized gas shells, not planets",
      "Because every planet in the Solar System has a giant gas shell around it",
      "Because they are made of solid rock like Mars",
      "Because they orbit inside Mercury's atmosphere"
    ],
    answerIndex: 0,
    explanation: "Planetary nebulae are expelled outer envelopes of evolved intermediate/low-mass stars illuminated by the hot central core—unrelated to planets."
  },
  {
    id: "ast-082",
    question: "Supernova remnant vs planetary nebula ko progenitor star mass difference k ho?",
    options: [
      "Planetary nebulae form from low/intermediate-mass stars shedding outer envelopes; supernova remnants follow core-collapse or thermonuclear supernovae (such as massive stars or white dwarf explosions)",
      "Both come exclusively from comets hitting Jupiter",
      "Planetary nebulae only form from black holes merging",
      "There is no astrophysical difference at all"
    ],
    answerIndex: 0,
    explanation: "Different mass regimes and evolutionary endpoints produce planetary nebulae versus supernova remnants."
  },
  {
    id: "ast-083",
    question: "Earth ko 'equinoxes' (around March and September) ma day and night duration ko characteristic k ho?",
    options: [
      "Sun crosses the celestial equator, giving roughly balanced day and night lengths across much of the globe (affected slightly by atmospheric refraction and solar disk size)",
      "24 hours of continuous darkness at the equator",
      "24 hours of continuous sunlight at all latitudes",
      "Earth stops rotating for 12 hours"
    ],
    answerIndex: 0,
    explanation: "At equinoxes, Earth's rotational axis is neither tilted toward nor away from the Sun relative to the orbital line."
  },
  {
    id: "ast-084",
    question: "Summer solstice vs winter solstice in the Northern Hemisphere (like Nepal) ma solar noon elevation ko contrast kasto cha?",
    options: [
      "Around June solstice (summer solstice in Northern Hemisphere), noon Sun reaches its highest northern declination/elevation and longest daylight; around December solstice (winter solstice), noon Sun is lowest in the southern sky with shortest daylight",
      "Noon Sun is highest in December and lowest in June in Nepal",
      "Solar elevation at noon is identical every day of the year in Kathmandu",
      "Sun never rises in June in the Northern Hemisphere"
    ],
    answerIndex: 0,
    explanation: "Seasonal shifts in the Sun's apparent declination govern noon elevation and day length across mid-latitudes like Nepal."
  },
  {
    id: "ast-085",
    question: "Lunar phases (new moon, waxing crescent, first quarter, waxing gibbous, full moon, waning) ko primary cause k ho?",
    options: [
      "Changing fraction of the Moon's sunlit hemisphere visible from Earth as the Moon orbits Earth (~29.5-day synodic lunar month)",
      "Earth's shadow covering the Moon every night",
      "The Moon changing its physical size from a ping-pong ball to a basketball",
      "Clouds passing in front of the Sun"
    ],
    answerIndex: 0,
    explanation: "Lunar phases result from viewing geometry of the Moon's sunlit half—not Earth's shadow (which only causes lunar eclipses)."
  },
  {
    id: "ast-086",
    question: "Synodic month (~29.53 days) vs sidereal month (~27.32 days) ko ~2.2-day difference kin aauchha?",
    options: [
      "Because Earth also moves along its orbit around the Sun during the month, the Moon must travel slightly past a full 360° relative to distant stars to reach the same Sun–Moon–Earth phase alignment again",
      "Because the Moon's orbit shrinks by 100,000 km every week",
      "Because leap seconds are added every lunar cycle",
      "Because Earth spins backward in February"
    ],
    answerIndex: 0,
    explanation: "Sidereal month measures one orbit relative to background stars (~27.3 d), while synodic month measures phase-to-phase cycle (~29.5 d)."
  },
  {
    id: "ast-087",
    question: "Solar System ma 'rings' (ring systems) kun giant planets ma observe bhayeka chhan?",
    options: [
      "All four giant planets—Jupiter, Saturn, Uranus, and Neptune—have ring systems (with Saturn's icy rings being by far the most extensive and bright)",
      "Only Saturn has rings; the other seven planets have none",
      "Only Mercury and Mars have icy ring systems",
      "Only Earth's Moon has a ring system"
    ],
    answerIndex: 0,
    explanation: "Spacecraft and observations revealed ring systems around all four outer giant planets, led dramatically by Saturn."
  },
  {
    id: "ast-088",
    question: "Exoplanet 'hot Jupiters' ko orbital feature kasto hunchha?",
    options: [
      "Gas-giant exoplanets orbiting very close to their host stars (short orbital periods, often days or hours), resulting in high irradiation and temperatures",
      "Small rocky planets in the Oort Cloud 10 light-years away",
      "Cold ice moons orbiting Pluto",
      "Stars made of pure diamond"
    ],
    answerIndex: 0,
    explanation: "Hot Jupiters are Jupiter-mass gas giants on tight orbits close to their host stars, discovered prominently via radial-velocity and transit surveys."
  },
  {
    id: "ast-089",
    question: "Interstellar medium (ISM) ma 'cosmic dust' (tiny solid grains) ko visible light ma k effect dekhinchha?",
    options: [
      "Extinction (dimming) and reddening (scattering/absorbing shorter blue wavelengths more strongly than longer red/infrared wavelengths, which is why infrared penetrates dusty regions better)",
      "Makes visible blue light travel 100x faster than infrared",
      "Turns dust into solid planets in 1 second",
      "Makes stars appear larger in ultraviolet only"
    ],
    answerIndex: 0,
    explanation: "Interstellar dust reddens and dims background starlight, motivating infrared observations to peer into dusty star nurseries and galactic cores."
  },
  {
    id: "ast-090",
    question: "HII regions (ionized hydrogen emission nebulae, often glowing reddish/pink from H-alpha emission) typically k sanga associate hunchhan?",
    options: [
      "Active massive-star formation regions where ultraviolet photons from hot O/B stars ionize surrounding hydrogen gas",
      "Cold dead craters on Mercury",
      "Empty intergalactic voids with zero gas",
      "Earth's tropospheric rain clouds"
    ],
    answerIndex: 0,
    explanation: "Hot young O and B stars emit strong UV radiation that ionizes nearby hydrogen clouds into glowing HII regions."
  },
  {
    id: "ast-091",
    question: "Magnetar ko neutron-star subclass ma k extreme characteristic hunchha?",
    options: [
      "Extraordinarily strong magnetic fields (far stronger than typical pulsars/Earth's field), capable of driving high-energy X-ray/gamma-ray flares and starquakes",
      "Zero magnetic field and zero rotation",
      "Diameter of 10 million kilometers",
      "Composition of pure liquid water"
    ],
    answerIndex: 0,
    explanation: "Magnetars are neutron stars characterized by ultra-strong magnetic fields and energetic high-energy bursts."
  },
  {
    id: "ast-092",
    question: "Gravitational-wave merger of two neutron stars (kilonova / binary neutron star merger) astronomy ma kin special bhayo?",
    options: [
      "Provided multi-messenger astronomy (gravitational waves plus electromagnetic counterparts across gamma/X/optical/radio) and showed heavy r-process elements (like gold/platinum) are synthesized in such mergers",
      "Proved that General Relativity is false at all speeds",
      "Destroyed the Moon in 2017",
      "Created a new rocky planet inside Earth's orbit"
    ],
    answerIndex: 0,
    explanation: "Binary neutron star mergers link gravitational-wave detections with electromagnetic observatories and heavy-element nucleosynthesis."
  },
  {
    id: "ast-093",
    question: "Oort Cloud comets ko orbital inclination ra eccentricity distribution Kuiper Belt objects bhanda kasto hunchha?",
    options: [
      "Oort Cloud is a roughly spherical distribution with broadly distributed inclinations (often long-period comets), whereas the classical Kuiper Belt is a flatter disk near the ecliptic plane",
      "Oort Cloud is a flat circular ring inside Venus's orbit",
      "Kuiper Belt is a sphere at 50 light-years distance",
      "Both have identical circular orbits in Earth's equator"
    ],
    answerIndex: 0,
    explanation: "Sculpting by giant planets and galactic/stellar perturbations shaped a flattened Kuiper Belt disk versus a vast spherical Oort Cloud."
  },
  {
    id: "ast-094",
    question: "Perihelion vs aphelion in a planet's elliptical orbit around the Sun k point lai bhanchha?",
    options: [
      "Perihelion is the point of closest approach to the Sun; aphelion is the farthest point from the Sun in that orbit",
      "Perihelion is closest to the Moon; aphelion is farthest from Mars",
      "Both mean the exact same distance in every orbit",
      "Perihelion occurs only during solar eclipses"
    ],
    answerIndex: 0,
    explanation: "For an elliptical orbit around the Sun, perihelion is minimum solar distance and aphelion is maximum solar distance."
  },
  {
    id: "ast-095",
    question: "Perigee vs apogee in an orbit around Earth (such as the Moon or a satellite) k point lai bhanchha?",
    options: [
      "Perigee is closest approach to Earth; apogee is farthest point from Earth along the orbit",
      "Perigee is closest to the Sun; apogee is farthest from Jupiter",
      "Both apply only to stars outside the Milky Way",
      "Perigee means zero orbital speed"
    ],
    answerIndex: 0,
    explanation: "Geocentric orbits use perigee (closest to Earth) and apogee (farthest from Earth)."
  },
  {
    id: "ast-096",
    question: "Solar wind ko main composition kasto hunchha?",
    options: [
      "Continuous stream of ionized plasma—predominantly protons (hydrogen nuclei) and electrons with minor helium/heavier ions—expanding outward from the Sun's corona",
      "Dense block of solid lead moving at 1 km/h",
      "Pure neutral water vapor from Earth's oceans",
      "Static magnetic field with zero particles"
    ],
    answerIndex: 0,
    explanation: "Hot coronal gas overcomes solar gravity and streams outward as magnetized solar-wind plasma."
  },
  {
    id: "ast-097",
    question: "Zodiac constellations ko astronomical meaning k ho?",
    options: [
      "Band of constellations along the ecliptic plane (the Sun's apparent path across the background stars over the year as seen from Earth)",
      "Eight planets inside the asteroid belt",
      "Moons of Uranus",
      "Galaxies in the Andromeda constellation only"
    ],
    answerIndex: 0,
    explanation: "The ecliptic passes through the zodiacal band of constellations as Earth orbits the Sun."
  },
  {
    id: "ast-098",
    question: "Light pollution ('skyglow') ground-based optical astronomy lai kasari affect garchha?",
    options: [
      "Scatter of artificial urban/outdoor lighting in Earth's atmosphere brightens night-sky background, reducing contrast and visibility of faint stars, nebulae, and galaxies",
      "Makes distant galaxies 100 times brighter and sharper",
      "Eliminates clouds and rain in every city",
      "Stops satellites from orbiting Earth"
    ],
    answerIndex: 0,
    explanation: "Artificial skyglow raises night-sky background brightness, motivating dark-sky sites and shielded/warm-spectrum lighting practices."
  },
  {
    id: "ast-099",
    question: "Neutrinos ko astrophysical detection ma special role kin cha?",
    options: [
      "Nearly massless, uncharged particles interacting only via the weak force and gravity—allowing them to escape dense interiors (like the Sun's core or core-collapse supernovae) directly without being absorbed or scattered like photons",
      "Carry 99% of a star's mass as heavy iron chunks",
      "Move slower than a walking human",
      "Are stopped by a single sheet of thin paper"
    ],
    answerIndex: 0,
    explanation: "Because neutrinos barely interact with matter, they carry direct diagnostic information from otherwise opaque astrophysical interiors/events."
  },
  {
    id: "ast-100",
    question: "Cosmic horizon / observable universe ko 'particle horizon' radius (~46+ billion light-years comoving radius despite the universe being ~13.8 billion years old) kin larger hunchha?",
    options: [
      "Because space has expanded continuously while those distant photons traveled toward us, the present-day proper/comoving distance to the most distant observable emission exceeds light-travel time multiplied by c",
      "Because light traveled faster than c through empty space in 2020",
      "Because the universe is only 1,000 years old",
      "Because astronomers miscounted years by a factor of 10"
    ],
    answerIndex: 0,
    explanation: "In an expanding universe, comoving/proper distance today to the surface of last scattering is ~46 billion light-years even though the universe is ~13.8 billion years old."
  },
  
  {
    id: "ast-101",
    question: "सौर्य प्रणालीमा सूर्यको सबैभन्दा नजिक रहेको ग्रह (planet) कुन हो?",
    options: ["बुध (Mercury)", "शुक्र", "मङ्गल", "शनि"],
    answerIndex: 0,
    explanation: "बुध (Mercury) सूर्यको सबैभन्दा नजिक परिक्रमा गर्ने ग्रह हो।"
  },
  {
    id: "ast-102",
    question: "सौर्य प्रणालीको सबैभन्दा तातो ग्रह कुन हो?",
    options: ["शुक्र (Venus)", "बुध", "नेप्चुन", "मङ्गल"],
    answerIndex: 0,
    explanation: "बाक्लो CO2 वायुमण्डल र तीव्र greenhouse प्रभावका कारण शुक्र सबैभन्दा तातो ग्रह मानिन्छ।"
  },
  {
    id: "ast-103",
    question: "सौर्य प्रणालीको सबैभन्दा ठूलो ग्रह कुन हो?",
    options: ["बृहस्पति (Jupiter)", "शनि", "अरुण", "पृथ्वी"],
    answerIndex: 0,
    explanation: "बृहस्पति (Jupiter) पिण्ड र आकार दुवैमा सौर्य प्रणालीको सबैभन्दा ठूलो ग्रह हो।"
  },
  {
    id: "ast-104",
    question: "स्पष्ट देखिने वलय (rings) प्रणालीका लागि कुन ग्रह प्रसिद्ध छ?",
    options: ["शनि (Saturn)", "बुध", "मङ्गल", "पृथ्वी"],
    answerIndex: 0,
    explanation: "शनि (Saturn) मा बरफ र चट्टानी कणले बनेको विस्तृत वलय प्रणाली छ।"
  },
  {
    id: "ast-105",
    question: "मङ्गल ग्रह (Mars) को रातो रङ मुख्यतः के कारण देखिन्छ?",
    options: ["आइरन अक्साइड (खिया)", "तरल मिथेन", "तामाको धुलो", "ओजोन ग्यास"],
    answerIndex: 0,
    explanation: "मङ्गलको सतह र धुलोमा रहेको iron oxide ले यसलाई रातो रङ दिन्छ।"
  },
  {
    id: "ast-106",
    question: "मङ्गल ग्रहका दुई प्राकृतिक उपग्रह (moons) कुन हुन्?",
    options: ["फोबोस र डिमोस", "आइओ र युरोपा", "टाइटन र एन्सेलाडस", "ट्राइटन र प्रोटीअस"],
    answerIndex: 0,
    explanation: "मङ्गलका साना उपग्रहहरू Phobos र Deimos हुन्।"
  },
  {
    id: "ast-107",
    question: "बृहस्पतिको सबैभन्दा ठूलो चन्द्रमा कुन हो?",
    options: ["ग्यानिमेड (Ganymede)", "टाइटन", "फोबोस", "डिमोस"],
    answerIndex: 0,
    explanation: "Ganymede बृहस्पतिको मात्र होइन, सौर्य प्रणालीकै सबैभन्दा ठूलो उपग्रह हो (बुधभन्दा पनि ठूलो)।"
  },
  {
    id: "ast-108",
    question: "शनिको सबैभन्दा ठूलो उपग्रह कुन हो?",
    options: ["टाइटन (Titan)", "युरोपा", "डिमोस", "चारोन"],
    answerIndex: 0,
    explanation: "Titan शनिको सबैभन्दा ठूलो उपग्रह हो र यसमा बाक्लो नाइट्रोजन वायुमण्डल छ।"
  },
  {
    id: "ast-109",
    question: "सूर्यबाट सबैभन्दा टाढा रहेको मुख्य ग्रह (major planet) कुन हो?",
    options: ["नेप्चुन (Neptune)", "शनि", "बृहस्पति", "शुक्र"],
    answerIndex: 0,
    explanation: "आधुनिक आठ ग्रहको सूचीमा Neptune सूर्यबाट सबैभन्दा टाढा पर्छ।"
  },
  {
    id: "ast-110",
    question: "अरुण (Uranus) ग्रहको घूर्णन अक्ष कस्तो विशेषताले चिनिन्छ?",
    options: ["अत्यधिक झुकेको / छेउतिर", "लम्बवत् ०°", "स्थिर", "दुई ध्रुव मात्र"],
    answerIndex: 0,
    explanation: "Uranus को अक्ष करिब ९८° झुकेको भएकाले यो कक्षमा गुडेझैँ देखिन्छ।"
  },
  {
    id: "ast-111",
    question: "मङ्गल र बृहस्पतिको कक्षबीच के पाइन्छ?",
    options: ["क्षुद्रग्रह पेटी (Asteroid belt)", "कुइपर बेल्ट", "ओर्ट क्लाउड", "म्याग्नेटोस्फियर"],
    answerIndex: 0,
    explanation: "मुख्य क्षुद्रग्रह पेटी (main asteroid belt) मङ्गल र बृहस्पतिको कक्षबीच पर्छ।"
  },
  {
    id: "ast-112",
    question: "क्षुद्रग्रह पेटीको सबैभन्दा ठूलो पिण्ड (dwarf planet) कुन हो?",
    options: ["सेरेस (Ceres)", "प्लुटो", "एरिड", "हाउमिया"],
    answerIndex: 0,
    explanation: "Ceres मुख्य क्षुद्रग्रह पेटीको सबैभन्दा ठूलो पिण्ड र बौना ग्रह (dwarf planet) हो।"
  },
  {
    id: "ast-113",
    question: "प्लुटो (Pluto) कुन क्षेत्रमा अवस्थित बौना ग्रह हो?",
    options: ["कुइपर बेल्ट (Kuiper belt)", "एस्टरोइड बेल्ट", "सूर्यको कोरोना", "भ्यान एलेन बेल्ट"],
    answerIndex: 0,
    explanation: "Pluto नेप्चुनभन्दा पर रहेको Kuiper belt मा पर्छ।"
  },
  {
    id: "ast-114",
    question: "सूर्यको सबैभन्दा बाहिरी तातो वायुमण्डलीय तहलाई के भनिन्छ?",
    options: ["कोरोना (Corona)", "फोटोस्फियर", "क्रोमोस्फियर", "कन्भेक्टिभ कोर"],
    answerIndex: 0,
    explanation: "सूर्यको बाहिरी प्लाज्मा वायुमण्डललाई Corona भनिन्छ।"
  },
  {
    id: "ast-115",
    question: "सूर्यबाट देखिने मुख्य उज्यालो सतहलाई के भनिन्छ?",
    options: ["फोटोस्फियर (Photosphere)", "कोरोना", "एक्सोस्फियर", "सोलार विन्ड"],
    answerIndex: 0,
    explanation: "सूर्यको दृश्य प्रकाश उत्सर्जन गर्ने मुख्य सतहलाई photosphere भनिन्छ।"
  },
  {
    id: "ast-116",
    question: "सूर्यको सतहमा तुलनात्मक चिसो र गाढा देखिने चुम्बकीय क्षेत्र के हो?",
    options: ["सनस्पट (Sunspot)", "सोलार फ्लेयर", "प्रोमिनेन्स", "सोलार विन्ड"],
    answerIndex: 0,
    explanation: "तीव्र चुम्बकीय क्षेत्रले संवहन रोक्दा वरपरभन्दा चिसो देखिने भाग sunspot हो।"
  },
  {
    id: "ast-117",
    question: "सूर्यमा ऊर्जा उत्पादन गर्ने मुख्य प्रक्रिया कुन हो?",
    options: ["न्यूक्लियर फ्युजन (Fusion)", "न्यूक्लियर फिजन", "रासायनिक दहन", "रेडियोधर्मी क्षय"],
    answerIndex: 0,
    explanation: "सूर्यको कोरमा हाइड्रोजन मिलेर हिलियम बन्ने nuclear fusion बाट ऊर्जा निस्कन्छ।"
  },
  {
    id: "ast-118",
    question: "पृथ्वी र सूर्यबीचको औसत दूरीलाई के भनिन्छ?",
    options: ["१ एस्ट्रोनोमिकल युनिट (AU)", "१ प्रकाश वर्ष", "१ पार्सेक", "१० किमी"],
    answerIndex: 0,
    explanation: "1 Astronomical Unit (AU) पृथ्वी र सूर्यबीचको औसत दूरी (करिब १.४९६ × १०⁸ किमी) हो।"
  },
  {
    id: "ast-119",
    question: "प्रकाशले एक वर्षमा पार गर्ने दूरीलाई के भनिन्छ?",
    options: ["प्रकाश वर्ष (Light-year)", "सौर्य वर्ष", "अवधि", "अल्बेडो"],
    answerIndex: 0,
    explanation: "Light-year समयको एकाइ नभई प्रकाशले एक वर्षमा हिँड्ने दूरीको एकाइ हो।"
  },
  {
    id: "ast-120",
    question: "हाम्रो सौर्य प्रणाली कुन आकाशगङ्गा (galaxy) मा पर्छ?",
    options: ["मिल्की वे (Milky Way)", "एन्ड्रोमेडा", "ट्रायङ्गलम", "सोम्ब्रेरो"],
    answerIndex: 0,
    explanation: "सूर्य र सौर्य प्रणाली Milky Way आकाशगङ्गामा अवस्थित छन्।"
  },
  {
    id: "ast-121",
    question: "मिल्की वेको सबैभन्दा नजिकको ठूलो सर्पिल आकाशगङ्गा कुन हो?",
    options: ["एन्ड्रोमेडा (M31)", "सिग्नस ए", "पर्सीअस", "भर्गो ए"],
    answerIndex: 0,
    explanation: "Andromeda (M31) मिल्की वे नजिकको प्रमुख सर्पिल आकाशगङ्गा हो।"
  },
  {
    id: "ast-122",
    question: "पृथ्वी र चन्द्रमाबीचको दूरीमा सूर्य बीचमा पर्दा कुन ग्रहण लाग्छ?",
    options: ["चन्द्रग्रहण (Lunar eclipse)", "सूर्यग्रहण", "भूकम्प", "ज्वारभाटा मात्र"],
    answerIndex: 0,
    explanation: "पृथ्वीको छाया चन्द्रमामा पर्दा lunar eclipse हुन्छ।"
  },
  {
    id: "ast-123",
    question: "सूर्य र पृथ्वीबीच चन्द्रमा आउँदा कुन ग्रहण देखिन्छ?",
    options: ["सूर्यग्रहण (Solar eclipse)", "चन्द्रग्रहण", "विषुव", "अयनान्त"],
    answerIndex: 0,
    explanation: "चन्द्रमा सूर्य र पृथ्वीबीच पर्दा solar eclipse हुन्छ।"
  },
  {
    id: "ast-124",
    question: "चन्द्रमाको कक्ष पृथ्वीको कक्षसँग करिब कति डिग्री झुकेको छ?",
    options: ["करिब ५.१°", "करिब ०°", "करिब ४५°", "करिब ९०°"],
    answerIndex: 0,
    explanation: "करिब ५.१° कक्षीय झुकावका कारण हरेक औँसी/पूर्णिमामा ग्रहण लाग्दैन।"
  },
  {
    id: "ast-125",
    question: "चन्द्रमाको जुन भाग सधैँ पृथ्वीतिर फर्किएको देखिन्छ, त्यसको कारण के हो?",
    options: ["टाइडल लकिङ (Tidal locking)", "चन्द्रमा नघुम्नु", "पृथ्वी स्थिर हुनु", "सूर्यको छाया"],
    answerIndex: 0,
    explanation: "चन्द्रमाको घूर्णन र परिक्रमा अवधि बराबर भएकाले (tidal locking) एउटै अनुहार देखिन्छ।"
  },
  {
    id: "ast-126",
    question: "चन्द्रमाको सतहका अँध्यारा बासाल्टिक मैदानलाई के भनिन्छ?",
    options: ["मारिया (Maria)", "एटोल", "फियोर्ड", "कोरोना"],
    answerIndex: 0,
    explanation: "चन्द्रमाका अँध्यारा लाभा-मैदानलाई Maria (समुद्र/मैदान) भनिन्छ।"
  },
  {
    id: "ast-127",
    question: "पुछ्रेतारा (Comet) सूर्य नजिक पुग्दा पुच्छर किन बन्छ?",
    options: ["सौर्य ताप र सोलार विन्ड", "चुम्बकीय क्रेन", "पृथ्वीको गुरुत्व", "चन्द्रमाको प्रकाश"],
    answerIndex: 0,
    explanation: "सूर्य नजिक पुग्दा बरफ/ग्यास वाष्पीकरण भई coma र tail बन्छन्।"
  },
  {
    id: "ast-128",
    question: "पृथ्वीको वायुमण्डलमा प्रवेश गरी जल्ने सानो अन्तरिक्ष पिण्डलाई के भनिन्छ?",
    options: ["उल्का (Meteor)", "ग्रह", "ब्ल्याक होल", "क्वासार्"],
    answerIndex: 0,
    explanation: "वायुमण्डलमा घर्षणले चम्किने वा जल्ने पिण्ड meteor (उल्का) हो।"
  },
  {
    id: "ast-129",
    question: "पृथ्वीको सतहमा खस्न सफल उल्कापिण्डको अवशेषलाई के भनिन्छ?",
    options: ["उल्कापिण्ड (Meteorite)", "नेबुला", "पल्सर", "म्याग्नेटार"],
    answerIndex: 0,
    explanation: "पृथ्वीको सतहसम्म आइपुग्ने टुक्रालाई meteorite भनिन्छ।"
  },
  {
    id: "ast-130",
    question: "अन्तरिक्षमा ग्यास र धुलोको विशाल बादललाई के भनिन्छ?",
    options: ["नेबुला (Nebula)", "क्रेटर", "अल्बेडो", "ट्रपिक"],
    answerIndex: 0,
    explanation: "तारा निर्माण वा ताराको अवशेषसँग जोडिएको अन्तरतारकीय ग्यास/धुलो बादल nebula हो।"
  },
  {
    id: "ast-131",
    question: "मुख्य अनुक्रम (Main Sequence) तारामा कोरको मुख्य इन्धन के हुन्छ?",
    options: ["हाइड्रोजन (Hydrogen)", "फलाम", "सिसा", "युरेनियम मात्र"],
    answerIndex: 0,
    explanation: "Main sequence ताराहरूले कोरमा हाइड्रोजनलाई हिलियममा रूपान्तरण गर्छन्।"
  },
  {
    id: "ast-132",
    question: "सूर्यजस्तो मध्यम पिण्डको ताराको अन्त्यतिर कुन अवस्था आउन सक्छ?",
    options: ["रेड जायन्ट र ह्वाइट ड्वार्फ", "म्याग्नेटार मात्र", "क्वासार् मात्र", "क्षुद्रग्रह"],
    answerIndex: 0,
    explanation: "सूर्यजस्ता तारा फुलेर red giant बनेपछि बाहिरी तह उडाई white dwarf बन्न सक्छन्।"
  },
  {
    id: "ast-133",
    question: "अत्यन्त धेरै पिण्ड भएको ताराको विस्फोटलाई के भनिन्छ?",
    options: ["सुपरनोभा (Supernova)", "सोलार इक्लिप्स", "लोएस", "मोरिन"],
    answerIndex: 0,
    explanation: "विशाल ताराको अन्त्यतिर कोर ढल्दा हुने शक्तिशाली विस्फोट supernova हो।"
  },
  {
    id: "ast-134",
    question: "गुरुत्वाकर्षण यति बलियो हुने कि प्रकाशसमेत बाहिर निस्कन नसक्ने सीमा के हो?",
    options: ["इभेन्ट होराइजन (Event horizon)", "फोटोस्फियर", "इक्वेटर", "कार्मन लाइन"],
    answerIndex: 0,
    explanation: "ब्ल्याक होल वरिपरिको बाहिर निस्कन नसकिने सीमा event horizon हो।"
  },
  {
    id: "ast-135",
    question: "तीव्र घुम्ने न्यूट्रोन तारा (neutron star) जसले नियमित विकिरण स्पन्दन देखाउँछ, त्यो के हो?",
    options: ["पल्सर (Pulsar)", "कल्मिनेसन", "एटोल", "स्टेपी"],
    answerIndex: 0,
    explanation: "चुम्बकीय ध्रुवबाट बीम फाल्दै घुम्ने न्यूट्रोन तारालाई pulsar भनिन्छ।"
  },
  {
    id: "ast-136",
    question: "खगोलशास्त्रमा 'रेडशिफ्ट' (Redshift) ले सामान्यतः के जनाउँछ?",
    options: ["टाढा जाँदै गरेको प्रकाशको तरङ्गदैर्ध्य वृद्धि", "सूर्य चिसिनु", "ग्रहण लाग्नु", "बादल बढ्नु"],
    answerIndex: 0,
    explanation: "स्रोत टाढा जाँदा (वा ब्रह्माण्ड विस्तार हुँदा) प्रकाशको तरङ्गदैर्ध्य लामो/रातोतिर shift देखिन्छ।"
  },
  {
    id: "ast-137",
    question: "ब्रह्माण्डको प्राचीन अवशेष विकिरण (CMB) को पूरा रूप के हो?",
    options: ["कस्मिक माइक्रोवेभ ब्याकग्राउन्ड", "सेन्ट्रल माउन्टेन बेल्ट", "कोरोनाल मास बस्ट", "कार्बन मोनोअक्साइड"],
    answerIndex: 0,
    explanation: "Cosmic Microwave Background (CMB) प्रारम्भिक ब्रह्माण्डको तापीय अवशेष हो।"
  },
  {
    id: "ast-138",
    question: "पृथ्वीको सतहभन्दा कति उचाइलाई सामान्यतः 'कार्मन लाइन' (अन्तरिक्षको सीमा) मानिन्छ?",
    options: ["१०० किमी", "५ किमी", "१ किमी", "१०,००० किमी"],
    answerIndex: 0,
    explanation: "समुद्री सतहबाट १०० किमी उचाइलाई Karman line को मानक सन्दर्भमा लिइन्छ।"
  },
  {
    id: "ast-139",
    question: "पृथ्वीको परिक्रमा गर्ने कृत्रिम उपग्रहलाई कक्षमा राख्न के सन्तुलन चाहिन्छ?",
    options: ["गुरुत्वाकर्षण र कक्षीय गति", "हावाको चाप", "समुद्री छाल", "चुम्बकीय कम्पास"],
    answerIndex: 0,
    explanation: "उपग्रह पृथ्वीतिर खस्दै भए पनि पर्याप्त कक्षीय गतिले पृथ्वीको वक्रतासँगै घुमिरहन्छ।"
  },
  {
    id: "ast-140",
    question: "भूमध्यरेखामाथि करिब ३५,७८६ किमी उचाइमा पृथ्वीको घूर्णनसँग मिल्ने कक्ष के हो?",
    options: ["जियोस्टेशनरी / जियोसिन्क्रोनस", "लो अर्थ अर्बिट (LEO)", "सोलार अर्बिट", "चन्द्र कक्ष"],
    answerIndex: 0,
    explanation: "Geostationary कक्षामा उपग्रहको कक्षीय अवधि करिब २४ घण्टा भई सतहको एक बिन्दुमाथि अडिगझैँ देखिन्छ।"
  },
  {
    id: "ast-141",
    question: "जेम्स वेब स्पेस टेलिस्कोप (JWST) मुख्यतः कुन तरङ्ग क्षेत्रमा अवलोकन गर्छ?",
    options: ["इन्फ्रारेड (Infrared)", "एक्स-रे मात्र", "गामा मात्र", "ध्वनि तरङ्ग"],
    answerIndex: 0,
    explanation: "JWST मुख्यतः infrared खगोलशास्त्रका लागि डिजाइन गरिएको अन्तरिक्ष दूरबीन हो।"
  },
  {
    id: "ast-142",
    question: "गुरुत्वाकर्षणीय तरङ्ग (Gravitational waves) पत्ता लगाउने प्रसिद्ध वेधशाला कुन हो?",
    options: ["LIGO", "GPS", "SONAR", "RADAR"],
    answerIndex: 0,
    explanation: "Laser Interferometer Gravitational-Wave Observatory (LIGO) ले गुरुत्वाकर्षणीय तरङ्ग मापन गर्छ।"
  },
  {
    id: "ast-143",
    question: "अन्य ताराको परिक्रमा गर्ने ग्रहलाई के भनिन्छ?",
    options: ["एक्सोप्लानेट (Exoplanet)", "एस्टरोइड", "कोमेट", "नेबुला"],
    answerIndex: 0,
    explanation: "सूर्यबाहेक अन्य ताराको कक्षमा परिक्रमा गर्ने ग्रह exoplanet हो।"
  },
  {
    id: "ast-144",
    question: "ताराको सतहको तापक्रमले मुख्यतः कुन कुरा निर्धारण गर्छ?",
    options: ["रङ र स्पेक्ट्रल वर्ग", "पृथ्वीको ऋतु", "समुद्री ज्वारभाटा", "मरुभूमिको क्षेत्रफल"],
    answerIndex: 0,
    explanation: "ताता तारा नीलो/सेतो र चिसो/कम तापका तारा सुन्तला/रातो रङतिर देखिन्छन्।"
  },
  {
    id: "ast-145",
    question: "आकाशीय पिण्डहरूको गति र कक्षबारे केप्लरका नियम (Kepler's laws) ले कस्तो कक्ष जनाउँछन्?",
    options: ["दीर्घवृत्ताकार (Elliptical)", "वर्गाकार", "त्रिकोणाकार", "सिधा रेखा मात्र"],
    answerIndex: 0,
    explanation: "Kepler को पहिलो नियमअनुसार ग्रहहरू सूर्यलाई एक फोकसमा राखी elliptical कक्षमा घुम्छन्।"
  },
  {
    id: "ast-146",
    question: "सूर्यको सबैभन्दा नजिकको बिन्दुलाई के भनिन्छ?",
    options: ["पेरिहेलियन (Perihelion)", "एपेलियन", "पेरिजी", "एपोजी"],
    answerIndex: 0,
    explanation: "सूर्यको नजिकको कक्षीय बिन्दु perihelion र टाढाको बिन्दु aphelion हो।"
  },
  {
    id: "ast-147",
    question: "पृथ्वीको सबैभन्दा नजिकको चन्द्रमाको कक्षीय बिन्दुलाई के भनिन्छ?",
    options: ["पेरिजी (Perigee)", "एपोजी", "पेरिहेलियन", "एपेलियन"],
    answerIndex: 0,
    explanation: "पृथ्वीको नजिकको बिन्दु perigee र टाढाको बिन्दु apogee हो।"
  },
  {
    id: "ast-148",
    question: "सौरमण्डलमा ठोस सतह नभएका (ग्यास/बरफप्रधान) बाहिरी ग्रहहरूमा कुन पर्छ?",
    options: ["बृहस्पति, शनि, अरुण, नेप्चुन", "बुध, शुक्र, पृथ्वी, मङ्गल", "सूर्य, चन्द्रमा, सेरेस", "प्लुटो, एरिड, मङ्गल"],
    answerIndex: 0,
    explanation: "बृहस्पति र शनि ग्यास जायन्ट तथा अरुण र नेप्चुन आइस जायन्ट मानिन्छन्।"
  },
  {
    id: "ast-149",
    question: "पृथ्वीको वायुमण्डलमा उल्का जल्दा देखिने चमकदार रेखालाई के भनिन्छ?",
    options: ["शूटिङ स्टार / उल्का", "सुपरनोभा", "अरोरा", "एटोल"],
    answerIndex: 0,
    explanation: "वायुमण्डलमा घर्षणले तातेर चम्किने सानो कणलाई shooting star वा meteor भनिन्छ।"
  },
  {
    id: "ast-150",
    question: "सौर्य आँधीका कण पृथ्वीको चुम्बकीय क्षेत्रसँग ठोक्किँदा ध्रुवनजिक देखिने प्रकाश के हो?",
    options: ["अरोरा (Aurora)", "ग्रहण", "मृगतृष्णा", "ज्वारभाटा"],
    answerIndex: 0,
    explanation: "उच्च अक्षांशको वायुमण्डलमा आवेशित कणको अन्तरक्रियाबाट Aurora borealis/australis देखिन्छ।"
  },
  
  {
    id: "ast-151",
    question: "चन्द्रमाको कला (phases) परिवर्तन हुनुको मुख्य कारण के हो?",
    options: ["चन्द्रमाको कक्षीय स्थिति र सौर्य प्रकाश", "चन्द्रमाको रङ बदलिने", "पृथ्वीको छाया सधैँ पर्ने", "बादल ढाक्ने मात्र"],
    answerIndex: 0,
    explanation: "चन्द्रमा पृथ्वी वरिपरि घुम्दा सूर्यको प्रकाश पर्ने र पृथ्वीबाट देखिने भागको कोण फेरिन्छ।"
  },
  {
    id: "ast-152",
    question: "चन्द्रमाको देखिने उज्यालो भाग बढ्दै जाने अवस्थालाई के भनिन्छ?",
    options: ["व्याक्सिङ (Waxing)", "वेनिङ (Waning)", "इक्लिप्स", "पेरिजी"],
    answerIndex: 0,
    explanation: "औँसीपछि पूर्णिमातिर उज्यालो भाग बढ्दै जाने अवस्थालाई waxing भनिन्छ।"
  },
  {
    id: "ast-153",
    question: "पूर्णिमापछि चन्द्रमाको देखिने उज्यालो भाग घट्दै जाने अवस्थालाई के भनिन्छ?",
    options: ["वेनिङ (Waning)", "व्याक्सिङ (Waxing)", "सोलस्टिस", "अरोरा"],
    answerIndex: 0,
    explanation: "पूर्णिमापछि औँसीतिर उज्यालो भाग घट्दै जाने अवस्थालाई waning भनिन्छ।"
  },
  {
    id: "ast-154",
    question: "सौर्य प्रणालीमा ठोस चट्टानी सतह भएका भित्री ग्रहहरू (terrestrial) मा कुन पर्छन्?",
    options: ["बुध, शुक्र, पृथ्वी, मङ्गल", "बृहस्पति, शनि, अरुण, नेप्चुन", "प्लुटो, एरिड, सेरेस", "सूर्य, चन्द्रमा, फोबोस"],
    answerIndex: 0,
    explanation: "सूर्य नजिकका चार भित्री ग्रहहरू चट्टानी/धातुमय कोर भएका terrestrial planets हुन्।"
  },
  {
    id: "ast-155",
    question: "सौर्य प्रणालीमा सबैभन्दा लामो दिन (एक फन्को घुम्ने अवधि) कुन ग्रहको मानिन्छ?",
    options: ["शुक्र (Venus)", "बृहस्पति", "पृथ्वी", "मङ्गल"],
    answerIndex: 0,
    explanation: "शुक्र अत्यन्त ढिलो (उल्टो दिशामा) आफ्नो अक्षमा घुम्छ, जसले गर्दा यसको sidereal day धेरै लामो हुन्छ।"
  },
  {
    id: "ast-156",
    question: "सौर्य प्रणालीमा सबैभन्दा छोटो दिन (तीव्र अक्षीय घुमाइ) कुन ग्रहको छ?",
    options: ["बृहस्पति (Jupiter)", "शुक्र", "पृथ्वी", "नेप्चुन"],
    answerIndex: 0,
    explanation: "बृहस्पतिले करिब १० घण्टामै आफ्नो अक्षमा एक फन्को पूरा गर्छ।"
  },
  {
    id: "ast-157",
    question: "बृहस्पतिको प्रसिद्ध 'ग्रेट रेड स्पट' (Great Red Spot) के हो?",
    options: ["विशाल चक्रवाती आँधी", "ज्वालामुखी पहाड", "समुद्री खाडी", "चन्द्रमाको खाल्डो"],
    answerIndex: 0,
    explanation: "Great Red Spot बृहस्पतिको वायुमण्डलमा लामो समयदेखि चलिरहेको उच्च-चापको आँधी हो।"
  },
  {
    id: "ast-158",
    question: "बृहस्पतिको कुन उपग्रहमा ज्वालामुखी सक्रियता पाइन्छ?",
    options: ["आइओ (Io)", "टाइटन", "डिमोस", "फोबोस"],
    answerIndex: 0,
    explanation: "बृहस्पति र अन्य उपग्रहको गुरुत्वाकर्षण खिचाइ (tidal heating) ले Io मा ज्वालामुखी सक्रियता गराउँछ।"
  },
  {
    id: "ast-159",
    question: "बृहस्पतिको कुन हिउँ-आवरण भएको उपग्रहमा भूमिगत महासागर रहेको मानिन्छ?",
    options: ["युरोपा (Europa)", "मर्करी", "भेनुस", "नेप्चुन"],
    answerIndex: 0,
    explanation: "Europa को बाक्लो बरफको पत्रमुनि तरल नुनिलो पानीको महासागर रहेको वैज्ञानिक अनुमान छ।"
  },
  {
    id: "ast-160",
    question: "शनिको कुन उपग्रहमा सतहमा तरल हाइड्रोकार्बन (मिथेन/इथेन) का तालहरू पाइन्छन्?",
    options: ["टाइटन (Titan)", "आइओ", "फोबोस", "सेरेस"],
    answerIndex: 0,
    explanation: "Titan को सतहमा चिसो तापक्रममा तरल मिथेन र इथेनका ताल तथा नदी प्रणाली देखिन्छन्।"
  },
  {
    id: "ast-161",
    question: "नेप्चुनको सबैभन्दा ठूलो उपग्रह कुन हो?",
    options: ["ट्राइटन (Triton)", "टाइटन", "युरोपा", "ग्यानिमेड"],
    answerIndex: 0,
    explanation: "Triton नेप्चुनको सबैभन्दा ठूलो उपग्रह हो र यसको कक्ष उल्टो (retrograde) दिशामा छ।"
  },
  {
    id: "ast-162",
    question: "सूर्यको केन्द्रबाट बाहिरतिर निरन्तर बग्ने आवेशित कणको धारालाई के भनिन्छ?",
    options: ["सौर्य वायु (Solar wind)", "जेट स्ट्रिम", "ट्रेड विन्ड", "सी ब्रिज"],
    answerIndex: 0,
    explanation: "सूर्यको कोरोनाबाट निस्कने प्लाज्मा/आवेशित कणको प्रवाह solar wind हो।"
  },
  {
    id: "ast-163",
    question: "सौर्य वायुका कणबाट पृथ्वीको जीवन र उपग्रह जोगाउन कुन कवचले मद्दत गर्छ?",
    options: ["चुम्बकीय क्षेत्र र वायुमण्डल", "समुद्री नुन", "हिमाली ग्लेसियर", "मरुभूमि बालुवा"],
    answerIndex: 0,
    explanation: "पृथ्वीको magnetosphere र वायुमण्डलले सौर्य कण तथा उच्च-ऊर्जा विकिरणबाट सुरक्षा दिन्छन्।"
  },
  {
    id: "ast-164",
    question: "ह्याली पुछ्रेतारा (Halley's Comet) पृथ्वीबाट करिब कति वर्षको अन्तरमा देखिन्छ?",
    options: ["करिब ७५–७६ वर्ष", "हरेक १ वर्ष", "हरेक ५०० वर्ष", "कहिले नदेखिने"],
    answerIndex: 0,
    explanation: "Halley's Comet को कक्षीय अवधि करिब ७५–७६ वर्षको हुन्छ।"
  },
  {
    id: "ast-165",
    question: "खगोलशास्त्रमा 'पार्सेक' (Parsec) के मापन गर्ने एकाइ हो?",
    options: ["खगोलीय दूरी", "ताराको तौल", "प्रकाशको गति", "चुम्बकीय शक्ति"],
    answerIndex: 0,
    explanation: "Parsec एक खगोलीय दूरीको एकाइ हो (करिब ३.२६ प्रकाश वर्ष)।"
  },
  {
    id: "ast-166",
    question: "ताराको सतहको तापक्रम अनुसार स्पेक्ट्रल वर्ग (O, B, A, F, G, K, M) मा कुन तातो मानिन्छ?",
    options: ["O-टाइप", "M-टाइप", "K-टाइप", "सबै समान"],
    answerIndex: 0,
    explanation: "O-टाइप ताराहरू अत्यन्त ताता र नीला हुन्छन्, जबकि M-टाइप तुलनात्मक रूपमा चिसो/राता हुन्छन्।"
  },
  {
    id: "ast-167",
    question: "हाम्रो सूर्य स्पेक्ट्रल वर्गीकरणमा कुन वर्गमा पर्छ?",
    options: ["G-टाइप (G2V)", "O-टाइप", "M-टाइप", "B-टाइप"],
    answerIndex: 0,
    explanation: "सूर्य G2V मुख्य अनुक्रम (yellow dwarf) ताराका रूपमा वर्गीकृत छ।"
  },
  {
    id: "ast-168",
    question: "ताराको चमक र तापक्रम/स्पेक्ट्रमबीचको सम्बन्ध देखाउने प्रसिद्ध चित्र के हो?",
    options: ["हर्ट्जस्प्रुङ–रसेल (H–R) डाइग्राम", "भेन डाइग्राम", "पाई चार्ट", "कन्टुर नक्सा"],
    answerIndex: 0,
    explanation: "Hertzsprung–Russell diagram ले ताराको चमक (luminosity) र तापक्रम/रङबीचको सम्बन्ध देखाउँछ।"
  },
  {
    id: "ast-169",
    question: "सूर्यको कोरबाट बाहिरतिर ऊर्जा पुग्ने क्रममा कोरपछिको तह कुन हो?",
    options: ["रेडिएटिभ जोन (Radiative zone)", "कोरोना", "आयनोस्फियर", "म्यान्टल"],
    answerIndex: 0,
    explanation: "सूर्यको कोरपछि radiative zone र त्यसपछि convective zone पर्छ।"
  },
  {
    id: "ast-170",
    question: "सूर्यग्रहणमा सूर्यको डिस्क पूर्ण रूपमा नढाकी किनाराको रिङजस्तो देखिए के भनिन्छ?",
    options: ["वलयाकार सूर्यग्रहण (Annular)", "पूर्ण चन्द्रग्रहण", "आंशिक ग्रहण मात्र", "विषुव"],
    answerIndex: 0,
    explanation: "चन्द्रमा पृथ्वीबाट टाढा हुँदा (apparent size सानो हुँदा) annular solar eclipse देखिन्छ।"
  },
  {
    id: "ast-171",
    question: "पृथ्वीको छायाको सबैभन्दा गाढा केन्द्रीय भागलाई के भनिन्छ?",
    options: ["अम्ब्रा (Umbra)", "पेनम्ब्रा", "कोरोना", "फोटोस्फियर"],
    answerIndex: 0,
    explanation: "छायाको गाढा भित्री भाग umbra र आंशिक छायाको बाहिरी भाग penumbra हो।"
  },
  {
    id: "ast-172",
    question: "कुन खगोलीय पिण्डको गुरुत्वाकर्षण आफ्नै पिण्डलाई गोलाकार (hydrostatic equilibrium) बनाउन पर्याप्त हुन्छ?",
    options: ["ग्रह र बौना ग्रह", "सानो उल्का कण", "सौर्य हावा", "बादलको थोपा"],
    answerIndex: 0,
    explanation: "ग्रह र dwarf planets आफ्नै गुरुत्वाकर्षणले लगभग गोलाकार आकारमा रहन्छन्।"
  },
  {
    id: "ast-173",
    question: "कुन पिण्डलाई सन् २००६ मा IAU ले ग्रहबाट 'बौना ग्रह' (dwarf planet) मा वर्गीकृत गर्यो?",
    options: ["प्लुटो (Pluto)", "मङ्गल", "नेप्चुन", "शुक्र"],
    answerIndex: 0,
    explanation: "Pluto लाई सन् २००६ मा dwarf planet को श्रेणीमा राखियो।"
  },
  {
    id: "ast-174",
    question: "पृथ्वीको एक मात्र प्राकृतिक उपग्रह कुन हो?",
    options: ["चन्द्रमा (Moon)", "टाइटन", "फोबोस", "युरोपा"],
    answerIndex: 0,
    explanation: "पृथ्वीको एक मात्र प्राकृतिक उपग्रह चन्द्रमा हो।"
  },
  {
    id: "ast-175",
    question: "चन्द्रमाको सतहमा गुरुत्वाकर्षण पृथ्वीको तुलनामा कति हुन्छ?",
    options: ["करिब १/६ भाग", "२ गुना", "बराबर", "०"],
    answerIndex: 0,
    explanation: "चन्द्रमाको सतहमा गुरुत्वाकर्षण पृथ्वीको करिब छैटौँ भाग (~1.62 m/s²) हुन्छ।"
  },
  {
    id: "ast-176",
    question: "चन्द्रमामा वायुमण्डल लगभग नगन्य भएकाले त्यहाँ ध्वनि कसरी फैलिन्छ?",
    options: ["फैलिँदैन (माध्यम अभाव)", "पृथ्वीभन्दा छिटो", "पानीमा झैँ", "ग्यासमा झैँ"],
    answerIndex: 0,
    explanation: "ध्वनि तरङ्ग फैलिन भौतिक माध्यम चाहिन्छ; लगभग शून्य वायुमण्डल भएको चन्द्रमामा हावाबाट ध्वनि फैलिँदैन।"
  },
  {
    id: "ast-177",
    question: "सूर्यको प्रकाश पृथ्वीमा आइपुग्न औसत कति समय लाग्छ?",
    options: ["करिब ८ मिनेट २० सेकेन्ड", "१ सेकेन्ड", "२४ घण्टा", "१ वर्ष"],
    answerIndex: 0,
    explanation: "सूर्यबाट उत्सर्जित प्रकाश पृथ्वीमा पुग्न करिब ८ मिनेट २० सेकेन्ड लाग्छ।"
  },
  {
    id: "ast-178",
    question: "हाम्रो मिल्की वे आकाशगङ्गाको आकार सामान्यतः कस्तो मानिन्छ?",
    options: ["बार्ड स्पाइरल (Barred spiral)", "गोलाकार मात्र", "घनकार", "समतल डिस्क मात्र"],
    answerIndex: 0,
    explanation: "Milky Way बीचमा बार संरचना भएको barred spiral galaxy हो।"
  },
  {
    id: "ast-179",
    question: "मिल्की वे आकाशगङ्गाको केन्द्रमा कुन प्रकारको पिण्ड रहेको मानिन्छ?",
    options: ["सुपरम्यासिभ ब्ल्याक होल (Sgr A*)", "सानो क्षुद्रग्रह", "पुछ्रेतारा", "चन्द्रमा"],
    answerIndex: 0,
    explanation: "Milky Way को केन्द्रमा Sagittarius A* नामक सुपरम्यासिभ ब्ल्याक होल रहेको छ।"
  },
  {
    id: "ast-180",
    question: "ब्रह्माण्डको उत्पत्ति र विकाससम्बन्धी प्रमुख वैज्ञानिक मोडेल कुन हो?",
    options: ["बिग ब्याङ (Big Bang)", "प्लेट टेक्टोनिक्स", "जल चक्र", "कार्बन चक्र"],
    answerIndex: 0,
    explanation: "Big Bang मोडेलले ब्रह्माण्ड तातो र घना अवस्थाबाट विस्तार हुँदै आएको व्याख्या गर्छ।"
  },
  {
    id: "ast-181",
    question: "ब्रह्माण्डमा देखिने सामान्य पदार्थभन्दा बढी गुरुत्वाकर्षण प्रभाव देखाउने अदृश्य पदार्थ के हो?",
    options: ["डार्क म्याटर (Dark matter)", "सौर्य धुलो", "ओजोन ग्यास", "लाभा"],
    answerIndex: 0,
    explanation: "Dark matter ले प्रकाशसँग प्रत्यक्ष अन्तरक्रिया गर्दैन तर गुरुत्वाकर्षण प्रभावबाट अनुमान गरिन्छ।"
  },
  {
    id: "ast-182",
    question: "ब्रह्माण्डको विस्तारको गति बढाउने मानिने ऊर्जा अवधारणालाई के भनिन्छ?",
    options: ["डार्क इनर्जी (Dark energy)", "तापीय ऊर्जा", "गतिज ऊर्जा", "रासायनिक ऊर्जा"],
    answerIndex: 0,
    explanation: "ब्रह्माण्डको प्रवेगित विस्तार (accelerated expansion) व्याख्या गर्न dark energy अवधारणा प्रयोग हुन्छ।"
  },
  {
    id: "ast-183",
    question: "ताराको जन्म हुने घना ग्यास/धुलो क्षेत्रभित्र गुरुत्वले खुम्चने प्रक्रिया के हो?",
    options: ["जीन्स कोल्याप्स (Jeans collapse)", "वाष्पीकरण", "अवसादन", "फोटोसिन्थेसिस"],
    answerIndex: 0,
    explanation: "आन्तरिक चापभन्दा गुरुत्वाकर्षण बल हाबी हुँदा ग्यास बादल खुम्चिएर तारा बन्ने सुरुवात हुन्छ।"
  },
  {
    id: "ast-184",
    question: "सुपरनोभापछि बन्ने अत्यन्त घना न्यूट्रोनबाट बनेको तारा के हो?",
    options: ["न्यूट्रोन तारा (Neutron star)", "लाल ग्रह", "सौर्य कलङ्क", "मरुभूमि"],
    answerIndex: 0,
    explanation: "विशाल ताराको कोर खुम्चिँदा अत्यन्त उच्च घनत्वको neutron star बन्न सक्छ।"
  },
  {
    id: "ast-185",
    question: "अत्यन्त शक्तिशाली चुम्बकीय क्षेत्र भएको न्यूट्रोन तारालाई के भनिन्छ?",
    options: ["म्याग्नेटार (Magnetar)", "पुछ्रेतारा", "एटोल", "फियोर्ड"],
    answerIndex: 0,
    explanation: "Magnetar अत्यन्त प्रबल चुम्बकीय क्षेत्र भएको न्यूट्रोन ताराको प्रकार हो।"
  },
  {
    id: "ast-186",
    question: "ताराको वरिपरि 'बासयोग्य क्षेत्र' (Habitable zone) भन्नाले के जनाइन्छ?",
    options: ["तरल पानी रहन सक्ने तापक्रम क्षेत्र", "अत्यधिक तातो कोर", "शून्य गुरुत्व क्षेत्र", "सूर्यको भित्री भाग"],
    answerIndex: 0,
    explanation: "Circumstellar habitable zone मा ग्रहको सतहमा तरल पानी टिक्न सक्ने तापक्रम परिस्थिति सम्भव हुन्छ।"
  },
  {
    id: "ast-187",
    question: "एक्सोप्लानेट पत्ता लगाउन ताराको प्रकाशमा हुने नियमित घटबढ नाप्ने विधि के हो?",
    options: ["ट्रान्जिट विधि (Transit method)", "सिस्मोग्राफ विधि", "रेन गेज विधि", "कम्पास विधि"],
    answerIndex: 0,
    explanation: "ग्रह ताराको अगाडिबाट पार हुँदा ताराको चमकमा आउने सानो गिरावट नापेर transit method ले ग्रह पत्ता लगाउँछ।"
  },
  {
    id: "ast-188",
    question: "ताराको गति/डप्लर विस्थापनबाट ग्रहको गुरुत्वाकर्षण तान्ने प्रभाव नाप्ने विधि के हो?",
    options: ["रेडियल भेलोसिटी (Radial velocity)", "अल्बेडो विधि", "आइसोबार विधि", "कार्स्ट विधि"],
    answerIndex: 0,
    explanation: "Radial velocity विधिले ग्रहको गुरुत्वले तारामा पर्ने सानो डोलन (wobble) स्पेक्ट्रममार्फत मापन गर्छ।"
  },
  {
    id: "ast-189",
    question: "सूर्यको सबैभन्दा नजिकको तारा प्रणाली (सूर्यबाहेक) कुन हो?",
    options: ["अल्फा सेन्टौरी / प्रोक्सिमा सेन्टौरी", "सिरियस", "पोलारिस", "एन्ड्रोमेडा"],
    answerIndex: 0,
    explanation: "Proxima Centauri (Alpha Centauri प्रणालीमा) सूर्यको सबैभन्दा नजिकको तारा हो।"
  },
  {
    id: "ast-190",
    question: "उत्तरी गोलार्धमा ध्रुव नजिक देखिने प्रसिद्ध तारा कुन हो?",
    options: ["ध्रुवतारा (Polaris)", "सूर्य", "बृहस्पति", "सेरेस"],
    answerIndex: 0,
    explanation: "Polaris पृथ्वीको उत्तरी घूर्णन अक्षको दिशामा नजिक पर्ने भएकाले दिशा पत्ता लगाउन उपयोगी मानिन्छ।"
  },
  {
    id: "ast-191",
    question: "आकाशगङ्गामा ताराहरूको समूह वा तारामण्डललाई के भनिन्छ?",
    options: ["कन्स्टेलेसन (Constellation)", "अल्बेडो", "मोरिन", "प्लेया"],
    answerIndex: 0,
    explanation: "पृथ्वीबाट हेर्दा आकाशीय गोलामा ताराहरूको पहिचानयोग्य समूह/क्षेत्रलाई constellation भनिन्छ।"
  },
  {
    id: "ast-192",
    question: "रकेटको गति बढाउन न्युटनको कुन सिद्धान्त मुख्यतः लागू हुन्छ?",
    options: ["क्रिया र प्रतिक्रिया (तेस्रो नियम)", "जडत्व मात्र", "ओजोन नियम", "लवणता नियम"],
    answerIndex: 0,
    explanation: "रकेटले ग्यास पछाडि फाल्दा त्यसको प्रतिक्रिया बलले रकेटलाई अगाडि धकेल्छ।"
  },
  {
    id: "ast-193",
    question: "पृथ्वीको गुरुत्वाकर्षणबाट उम्किन आवश्यक न्यूनतम गतिलाई के भनिन्छ?",
    options: ["पलायन वेग (Escape velocity)", "हावाको गति", "ध्वनि गति", "ज्वारभाटा गति"],
    answerIndex: 0,
    explanation: "पृथ्वीको सतहबाट प्रतिरोध नमानी गुरुत्व बन्धन पार गर्न चाहिने वेग escape velocity हो।"
  },
  {
    id: "ast-194",
    question: "अन्तरिक्ष यानमा भारहीनता (weightlessness) को अनुभव मुख्यतः किन हुन्छ?",
    options: ["निरन्तर मुक्त पतन / कक्षीय गति", "गुरुत्व शून्य भएर मात्र", "हावा धेरै भएर", "चिसो भएर"],
    answerIndex: 0,
    explanation: "कक्षमा रहेको यान र यात्री सँगै पृथ्वीतिर खसिरहे पनि तेर्सो गतिले पृथ्वी छुँदैनन् (free fall) र भारहीनता महसुस हुन्छ।"
  },
  {
    id: "ast-195",
    question: "अन्तर्राष्ट्रिय अन्तरिक्ष स्टेशन (ISS) सामान्यतः कुन कक्षमा परिक्रमा गर्छ?",
    options: ["लो अर्थ अर्बिट (LEO)", "जियोस्टेशनरी अर्बिट", "सूर्यको कोरोना", "चन्द्रमाको सतह"],
    answerIndex: 0,
    explanation: "ISS पृथ्वीको सतहबाट करिब ४०० किमी आसपासको Low Earth Orbit (LEO) मा घुम्छ।"
  },
  {
    id: "ast-196",
    question: "चन्द्रमामा पहिलो मानव अवतरण कुन अन्तरिक्ष अभियान (Apollo) ले गरेको थियो?",
    options: ["अपोलो ११ (Apollo 11)", "अपोलो १", "स्पुतनिक १", "भोयाजर १"],
    answerIndex: 0,
    explanation: "सन् १९६९ मा Apollo 11 मिसनमार्फत पहिलो पटक मानिस चन्द्रमाको सतहमा उत्रिएको थियो।"
  },
  {
    id: "ast-197",
    question: "पृथ्वीबाट प्रक्षेपित पहिलो कृत्रिम उपग्रह कुन थियो?",
    options: ["स्पुतनिक १ (Sputnik 1)", "हबल", "जेम्स वेब", "जुनो"],
    answerIndex: 0,
    explanation: "सन् १९५७ मा प्रक्षेपित Sputnik 1 पृथ्वीको कक्षमा पुगेको पहिलो कृत्रिम उपग्रह थियो।"
  },
  {
    id: "ast-198",
    question: "अन्तरिक्षमा पठाइएको प्रसिद्ध अप्टिकल/अल्ट्राभायोलेट दूरबीन कुन हो?",
    options: ["हबल स्पेस टेलिस्कोप", "सिस्मोग्राफ", "रेन गेज", "ब्यारोमिटर"],
    answerIndex: 0,
    explanation: "Hubble Space Telescope सन् १९९० मा प्रक्षेपित प्रमुख अन्तरिक्ष दूरबीन हो।"
  },
  {
    id: "ast-199",
    question: "चन्द्रमाको कक्षीय अवधि (पृथ्वी वरिपरि एक फन्को) करिब कति दिनको हुन्छ?",
    options: ["करिब २७.३ दिन (Sidereal)", "१ दिन", "३६५ दिन", "१०० वर्ष"],
    answerIndex: 0,
    explanation: "ताराको सन्दर्भमा चन्द्रमाको कक्षीय अवधि करिब २७.३ दिन र कलाको चक्र (synodic) करिब २९.५ दिन हुन्छ।"
  },
  {
    id: "ast-200",
    question: "मङ्गल ग्रहमा पुगेको नासाको प्रसिद्ध रोभरमध्ये कुन पर्छ?",
    options: ["क्युरियोसिटी / पर्सिभिरेन्स", "हबल", "स्पुतनिक", "आइओ"],
    answerIndex: 0,
    explanation: "Curiosity र Perseverance मङ्गल ग्रहको सतह अनुसन्धान गर्ने रोभरहरू हुन्।"
  }
];
