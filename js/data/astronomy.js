/**
 * 100 unique higher-education questions for Astronomy & Space.
 * Style: Bilingual English-Nepali mix with natural English astronomy/space terms.
 */
export const questions = [
{
    id: "ast-001",
    question: "सूर्यको core मा nuclear fusion le hydrogen लाई helium मा convert garda kun primary chain reaction main-sequence stars (~Sun mass) ma dominate garchha?",
    options: [
      "Lithium-to-gold chemical combustion",
      "Uranium-235 spontaneous fission chain",
      "Proton–proton (p–p) chain (भारी तारामा CNO cycle)",
      "Carbon-to-iron cold collapse"
    ],
    answerIndex: 2,
    explanation: "सूर्यजस्ता ताराहरूले मुख्यतया proton–proton chain मार्फत hydrogen लाई helium मा fuse गर्छन्, जबकि भारी main-sequence stars ले CNO cycle मा बढी भर पर्छन्।"
  },
  {
    id: "ast-002",
    question: "Hertzsprung–Russell (H–R) diagram ma 'main sequence' stars ko position le k physical balance represent garchha?",
    options: [
      "Hydrostatic equilibrium (gravity vs fusion/radiation pressure)",
      "Zero mass and zero luminosity",
      "A black hole evaporating in one second",
      "A planet outside all galaxies"
    ],
    answerIndex: 0,
    explanation: "Main-sequence stars ले आफ्नो कोरमा hydrogen fusion गरी स्थिर hydrostatic balance मा रहन्छन् र temperature तथा luminosity अनुसार diagonal band बनाउँछन्।"
  },
  {
    id: "ast-003",
    question: "Sun jasto low/intermediate-mass star ko late evolutionary stages ma core hydrogen sakie pachi k hunchha?",
    options: [
      "Instant neutron star without radius change",
      "Red giant मा फैलिन्छ, planetary nebula फाल्छ, र white dwarf बन्छ",
      "Main-sequence blue O-type star",
      "Supermassive galaxy cluster"
    ],
    answerIndex: 1,
    explanation: "सूर्यजस्ता ताराहरूले carbon/oxygen भन्दा भारी तत्व fuse गर्न चाहिने core temperature पुर्‍याउन सक्दैनन्; तिनले बाहिरी तह फालेर white dwarf छोड्छन्।"
  },
  {
    id: "ast-004",
    question: "High-mass stars (सामान्यतया ~8 solar masses भन्दा बढी) ko core fusion end stages ma iron/nickel accumulation pachi kun catastrophic event hunchha?",
    options: [
      "Cooling into an ice comet",
      "Stopping gravity across the Milky Way",
      "Turning into a rocky planet",
      "Core-collapse supernova (iron fusion endothermic हुँदा), neutron star वा black hole बन्छ"
    ],
    answerIndex: 3,
    explanation: "Iron-56 मा प्रति nucleon उच्च binding energy हुन्छ, त्यसैले iron भन्दा अगाडिको fusion endothermic हुन्छ र core collapse तथा supernova निम्त्याउँछ।"
  },
  {
    id: "ast-005",
    question: "Neutron star ma matter ko density kasto extreme hunchha?",
    options: [
      "Equal to liquid water at 20°C",
      "Spread across 10 light-years",
      "~10^17 kg/m^3 वा बढी (~1.4–2+ solar masses ~10–15 km मा)",
      "Less dense than air at sea level"
    ],
    answerIndex: 2,
    explanation: "Gravity ले electrons र protons लाई neutrons मा दबाउँछ, जुन अत्यधिक density मा neutron degeneracy pressure र strong nuclear forces द्वारा धानिएको हुन्छ।"
  },
  {
    id: "ast-006",
    question: "Black hole ko 'event horizon' (non-rotating Schwarzschild black hole का लागि Schwarzschild radius r_s = 2GM / c^2) ko physical boundary meaning k ho?",
    options: [
      "Escape speed c भन्दा बढी हुने सीमा; भित्रबाट signal वा matter बाहिर जान नसक्ने",
      "A solid metallic shell above singularity",
      "Point where gravity becomes zero",
      "A neon sign at a galaxy center"
    ],
    answerIndex: 0,
    explanation: "Event horizon भित्र सबै future-directed timelike र null path हरू बाहिरतिर नभई भित्री केन्द्रीय क्षेत्रतिर मोडिन्छन्।"
  },
  {
    id: "ast-007",
    question: "Solar System ma 'terrestrial (rocky) planets' vs 'gas/ice giants' ko orbital order Sun bata tadha jada kasto cha?",
    options: [
      "Neptune, Uranus, Saturn, Jupiter, Earth, Mars, Venus, Mercury",
      "All eight planets have identical composition",
      "Mercury, Venus, Earth, Mars; asteroid belt; Jupiter, Saturn; Uranus, Neptune",
      "Mars, Jupiter, Earth, Saturn, Mercury, Venus, Uranus, Neptune"
    ],
    answerIndex: 2,
    explanation: "चार भित्री चट्टानी ग्रहहरू frost/ice line भित्र orbit गर्छन्, जबकि Jupiter, Saturn, Uranus, र Neptune अझ टाढा orbit गर्छन्।"
  },
  {
    id: "ast-008",
    question: "Venus ko surface temperature (~460°C+) Mercury bhanda pani hot hunu ko main atmospheric reason k ho?",
    options: [
      "Orbits closer to the Sun than Mercury",
      "बाक्लो CO2 र sulfuric-acid clouds को runaway greenhouse effect",
      "Venus has zero atmosphere",
      "Liquid-water ocean covering 99% of surface"
    ],
    answerIndex: 1,
    explanation: "सूर्यबाट Mercury भन्दा टाढा भए पनि Venus को बाक्लो CO2 atmosphere ले ताप मज्जाले थुनेर राख्छ, जसले यसको सतहलाई Mercury भन्दा तातो बनाउँछ।"
  },
  {
    id: "ast-009",
    question: "Mars ko thin atmosphere ma dominant gas kun ho, ra Mars ko 'Olympus Mons' k type ko volcano ho?",
    options: [
      "Oxygen-nitrogen atmosphere; coral reef",
      "Argon-only atmosphere; ice glacier",
      "Pure hydrogen atmosphere; impact crater",
      "CO2-dominated thin atmosphere; विशाल shield volcano"
    ],
    answerIndex: 3,
    explanation: "Mars को वायुमण्डलमा मुख्यतया carbon dioxide (~95%+) छ, र Olympus Mons सौर्य प्रणालीको सबैभन्दा ठूलो shield volcano हो।"
  },
  {
    id: "ast-010",
    question: "Jupiter ko 'Great Red Spot' ra 'Galilean moons' ma Europa ko subsurface ocean astrobiology ma kin interesting maninchha?",
    options: [
      "बरफमुनि tidal-heated global liquid-water ocean (प्रमुख ocean-world लक्ष्य)",
      "Zero water or ice anywhere",
      "Great Red Spot is a rocky mountain",
      "Europa is a star hotter than the Sun"
    ],
    answerIndex: 0,
    explanation: "Jupiter र छिमेकी चन्द्रमाहरूबाट हुने tidal heating ले Europa को बरफको पत्रमुनि तरल पानी रहन मद्दत गर्छ।"
  },
  {
    id: "ast-011",
    question: "Saturn ko moon 'Titan' Solar System ma k unique planetary feature le chininchha?",
    options: [
      "Boiling molten lava oceans at 1,500°C",
      "बाक्लो nitrogen atmosphere र सतहमा स्थिर liquid methane/ethane lakes/seas",
      "Rings larger than Saturn itself",
      "Complete absence of any atmosphere"
    ],
    answerIndex: 1,
    explanation: "Titan बाक्लो वायुमण्डल भएको एक मात्र चन्द्रमा हो र पृथ्वीबाहेक सतहमा स्थिर liquid seas/lakes (methane/ethane) भएको चिनिएको एक मात्र संसार हो।"
  },
  {
    id: "ast-012",
    question: "Kuiper Belt vs Oort Cloud ko Solar System ma location ra scale ko farak k ho?",
    options: [
      "Between Earth and Venus; inside Sun's core",
      "Rocky asteroid belt between Mars and Jupiter",
      "Kuiper Belt Neptune पछि (~30–50+ AU) disk मा; Oort Cloud टाढा spherical shell मा",
      "Both lie inside Mercury's orbit"
    ],
    answerIndex: 2,
    explanation: "Kuiper Belt ले Neptune पछि चेप्टो बाहिरी disk बनाउँछ, जबकि Oort Cloud लामो अवधिका comets को टाढाको spherical भण्डार हो।"
  },
  {
    id: "ast-013",
    question: "Exoplanet detection ma 'transit method' ra 'radial velocity (Doppler wobble) method' le k measure garchhan?",
    options: [
      "Galaxy magnetic fields; Mars ocean tides",
      "Neither works for orbiting planets",
      "Both require direct optical photos only",
      "Transit: ताराको प्रकाशमा periodic dip; radial velocity: gravitational tug बाट Doppler shift"
    ],
    answerIndex: 3,
    explanation: "Transits ले planet-to-star radius ratio र orbital period देखाउँछन् (edge-on alignment मा), जबकि radial velocity ले mass वा minimum-mass dynamics पत्ता लगाउँछ।"
  },
  {
    id: "ast-014",
    question: "'Habitable zone' (Goldilocks zone) around a star ko baseline astrophysical definition k ho?",
    options: [
      "उपयुक्त atmosphere भए चट्टानी ग्रहको सतहमा liquid water रहन सक्ने orbital दायरा",
      "Guaranteed intelligent aliens and oceans",
      "Orbit inside the star's photosphere",
      "Any orbit beyond 500 light-years"
    ],
    answerIndex: 0,
    explanation: "Habitable zone सतहको liquid water का लागि पहिलो radiative/climate मापदण्ड हो—वास्तविक habitability atmosphere, greenhouse gases, र geodynamics मा पनि भर पर्छ।"
  },
  {
    id: "ast-015",
    question: "Milky Way galaxy ko structural morphology ma 'barred spiral galaxy' bhanna le k bujhinchha?",
    options: [
      "Spherical star cluster with no disk",
      "केन्द्रमा ताराहरूको elongated bar भएको spiral galaxy, जसबाट arms निस्कन्छन्",
      "Single solitary star with no companions",
      "Irregular dark cloud with zero stars"
    ],
    answerIndex: 1,
    explanation: "अवलोकनहरूले Milky Way मा galactic disk, bulge, र dark-matter halo भित्र केन्द्रीय stellar bar र spiral arm संरचना रहेको पुष्टि गर्छन्।"
  },
  {
    id: "ast-016",
    question: "Andromeda Galaxy (M31) ra Milky Way ko relative motion ma 'blueshift' vs cosmological 'redshift' ko k meaning cha?",
    options: [
      "Blueshift means 100 billion light-years away",
      "All galaxies move toward Milky Way at c",
      "Andromeda नजिक आउँदा blueshift; space expansion बाट टाढाका galaxies मा redshift",
      "Redshift means shrinking to zero size"
    ],
    answerIndex: 2,
    explanation: "स्थानीय gravity बाट आउने peculiar velocities ले blueshift दिन सक्छन् (Andromeda जस्तै), जबकि ठूलो स्केलको Hubble expansion ले cosmological redshift दिन्छ।"
  },
  {
    id: "ast-017",
    question: "Cosmology ko standard Lambda-CDM model ma ordinary 'baryonic matter' (atoms, stars, planets, gas) ko cosmic energy budget share kasto cha?",
    options: [
      "Around 95% of total cosmic energy density",
      "100% dark energy with zero matter",
      "Exactly 0%—atoms do not exist",
      "सानो अंश (~5%), जबकि dark matter (~25%+) र dark energy (~68%+) प्रमुख हुन्छन्"
    ],
    answerIndex: 3,
    explanation: "अवलोकनहरूले (CMB anisotropies, large-scale structure, supernovae) साधारण baryonic matter ब्रह्माण्डको energy budget को करिब ~5% मात्र रहेको देखाउँछन्।"
  },
  {
    id: "ast-018",
    question: "'Dark matter' ko existence astrophysicists le kin infer garchhan?",
    options: [
      "Rotation curves, cluster velocity dispersions, र lensing जस्ता gravitational प्रभावबाट",
      "Bright green visible light at midnight",
      "Photographed as a solid black sphere in 1950",
      "Strong X-rays from every rock on Earth"
    ],
    answerIndex: 0,
    explanation: "Dark matter लाई gravitationally infer गरिन्छ र यो सामान्य तरङ्गदैर्ध्यमा non-luminous वा electromagnetically dark रहन्छ।"
  },
  {
    id: "ast-019",
    question: "'Dark energy' ko cosmological role k sanga jorinchha?",
    options: [
      "Slowing Earth's rotation to 1 day/year",
      "ब्रह्माण्डको accelerated expansion सँग (Lambda-CDM मा cosmological constant Lambda वा equation of state)",
      "Causing weekly lunar eclipses",
      "Holding Jupiter's rings via magnetic cables"
    ],
    answerIndex: 1,
    explanation: "Type Ia supernova distance मापन र cosmological probes ले ब्रह्माण्डको विस्तार accelerated भइरहेको देखाए, जसले dark energy को अवधारणालाई अघि बढायो।"
  },
  {
    id: "ast-020",
    question: "Cosmic Microwave Background (CMB) radiation kun epoch ko 'surface of last scattering' bata aauchha?",
    options: [
      "Sun's radiative zone 10 minutes ago",
      "Formation of the Moon 100 million years ago",
      "Recombination era (~380,000 वर्षपछि), जब neutral atoms बने र photons स्वतन्त्र भए",
      "Present-day Earth's magnetic poles"
    ],
    answerIndex: 2,
    explanation: "Recombination अघि free electrons ले photons लाई कडा scatter गर्थे; neutral atoms बनेपछि ब्रह्माण्ड ती photons का लागि पारदर्शी बन्यो, जुन अहिले redshifted भएर microwaves मा देखिन्छन्।"
  },
  {
    id: "ast-021",
    question: "James Webb Space Telescope (JWST) ko primary scientific strength infrared wavelengths ma kin cha, ra yo kun orbital point ma operated hunchha?",
    options: [
      "Low Earth orbit 100 km above Kathmandu",
      "Radio observation from Venus surface",
      "X-ray observation inside Moon's core",
      "धुलो छिचोल्न र early galaxies हेर्न infrared; Sun–Earth L2 Lagrange point नजिक orbit"
    ],
    answerIndex: 3,
    explanation: "JWST ले segmented ~6.5 m infrared-optimized mirror र multi-layer sunshield प्रयोग गरी L2 नजिक चिसो रहेर infrared astronomy गर्छ।"
  },
  {
    id: "ast-022",
    question: "Hubble Space Telescope (HST) ko low Earth orbit advantage ground-based optical telescopes bhanda k ma cha?",
    options: [
      "वायुमण्डलीय blur, turbulence, र UV/visible/IR absorption बाट जोगिन्छ",
      "Has a 100-meter wide single mirror",
      "Can observe through solid lead walls",
      "Never needs maintenance or pointing"
    ],
    answerIndex: 0,
    explanation: "पृथ्वीको अशान्त र प्रकाश सोस्ने वायुमण्डलभन्दा माथि Hubble ले तीखो angular resolution र सफा UV/optical पहुँच पाउँछ।"
  },
  {
    id: "ast-023",
    question: "Gravitational waves (ripples in spacetime curvature predicted by General Relativity) ko first direct detection (2015) kun observatory le gareko thiyo?",
    options: [
      "Hubble Space Telescope",
      "LIGO (Laser Interferometer Gravitational-Wave Observatory, merging black holes)",
      "Voyager 1 plasma probe",
      "Arecibo radar dish"
    ],
    answerIndex: 1,
    explanation: "LIGO को laser interferometers ले सेप्टेम्बर 2015 मा binary black hole mergers बाट आएका gravitational waves लाई सिधै पत्ता लगाए।"
  },
  {
    id: "ast-024",
    question: "Event Horizon Telescope (EHT) le supermassive black holes (like M87* and Sagittarius A*) ko shadow image kasari banayeko thiyo?",
    options: [
      "Probe sent inside event horizon",
      "UV X-ray film from Antarctica",
      "Very-Long-Baseline Interferometry (VLBI) मार्फत पृथ्वीभरका radio dishes जोडेर",
      "Single small smartphone camera"
    ],
    answerIndex: 2,
    explanation: "VLBI ले atomic clocks को मद्दतले विभिन्न महादेशका radio telescopes लाई synchronize गरी horizon-scale black hole shadows मा ultra-high angular resolution दिन्छ।"
  },
  {
    id: "ast-025",
    question: "Solar eclipse (Surya Grahan) vs lunar eclipse (Chandra Grahan) ma Sun, Earth, ra Moon ko alignment kasto hunchha?",
    options: [
      "Lunar eclipse when Sun is between Moon and Earth",
      "Every month without orbital tilt",
      "Solar eclipse only at full moon",
      "Solar (new moon): Moon बीचमा; Lunar (full moon): Earth बीचमा"
    ],
    answerIndex: 3,
    explanation: "Ecliptic plane सँग चन्द्रमाको ~5° orbital inclination भएकाले orbital nodes नजिकको alignment (syzygies) मा मात्र eclipses लाग्छन्।"
  },
  {
    id: "ast-026",
    question: "Earth ko seasons (summer/winter) ko primary cause k ho?",
    options: [
      "Earth को orbital plane सँगको ~23.4° axial tilt (elevation angle र day length बदल्छ)",
      "Sun distance changing by 50% monthly",
      "Earth stopping rotation every December",
      "Sun turning off core fusion in winter"
    ],
    answerIndex: 0,
    explanation: "Axial tilt ले गोलार्धहरूमा घामको incidence angle र दिनको उज्यालो रहने समय बदल्छ (वास्तवमा पृथ्वी जनवरीको सुरुतिर perihelion मा पुग्छ)।"
  },
  {
    id: "ast-027",
    question: "Spring tides vs neap tides in Earth's oceans kun Sun–Moon–Earth geometry ma hunchhan?",
    options: [
      "Spring only in spring; neap only in winter",
      "Spring: new/full moon मा aligned bulges (ठूलो range); Neap: quarter moons मा offset (सानो range)",
      "Tides caused purely by wind",
      "Neap when Sun, Moon, Earth form a line"
    ],
    answerIndex: 1,
    explanation: "Syzygy मा alignment ले tidal range बढाउँछ (spring tides), जबकि quadrature मा tidal amplitude आंशिक रूपमा घट्छ (neap tides)।"
  },
  {
    id: "ast-028",
    question: "Sidereal day (~23h 56m) vs solar day (~24h mean) ma ~4 minutes ko difference kin aauchha?",
    options: [
      "Distant stars orbit Earth every 24 hours",
      "Earth core slows 4 minutes daily",
      "एक rotation (~23h 56m) मा पृथ्वी कक्षमा ~1° अघि बढ्ने भएकाले सूर्य उही meridian मा फर्कन ~4 मिनेट बढी लाग्छ",
      "Leap years add 4 minutes per day"
    ],
    answerIndex: 2,
    explanation: "Axial rotation र orbital revolution एउटै दिशामा हुँदा solar day पूरा गर्न हरेक दिन करिब ~1° (~4 मिनेट) अतिरिक्त rotation थपिन्छ।"
  },
  {
    id: "ast-029",
    question: "Astronomical Unit ('AU') ra 'Light-Year' ko physical definition ma k farak cha?",
    options: [
      "1 AU equals 100 light-years",
      "Both measure star brightness",
      "Light-year is time; AU is mass",
      "1 AU औसत Earth–Sun दूरी (~1.496×10^11 m); 1 light-year एक वर्षमा प्रकाशले तय गर्ने दूरी (~9.46×10^15 m)"
    ],
    answerIndex: 3,
    explanation: "नाममा 'year' भए पनि light-year ले दूरी (~63,241 AU) नाप्छ।"
  },
  {
    id: "ast-030",
    question: "Parsec ('pc') distance unit ko astronomical origin k sanga jorinchha?",
    options: [
      "1 AU ले 1 arcsecond parallax बनाउने दूरी (~3.26 light-years)",
      "Pluto orbital period",
      "Moon temperature in Kelvin",
      "Neutron star diameter"
    ],
    answerIndex: 0,
    explanation: "'Parsec' शब्द 'parallax of one arcsecond' बाट आएको हो (1 pc = 1 AU / tan(1'') ≈ 206,265 AU ≈ 3.26 ly)।"
  },
  {
    id: "ast-031",
    question: "Apparent magnitude vs absolute magnitude of a star ma k farak cha?",
    options: [
      "Depends only on Earth cloud cover",
      "Apparent: पृथ्वीबाट देखिने brightness; Absolute: 10 parsecs मा मानकीकृत intrinsic luminosity",
      "Larger number always means brighter",
      "Apparent measures star mass in kg"
    ],
    answerIndex: 1,
    explanation: "Magnitude उल्टो logarithmic brightness scale हो; absolute magnitude ले 10 pc मा normalize गरेर दूरीको dimming हटाउँछ।"
  },
  {
    id: "ast-032",
    question: "Spectral classification sequence 'O, B, A, F, G, K, M' stars ko surface temperature order ma kasto cha?",
    options: [
      "Alphabetical by mass with O coolest",
      "Random order with no temperature link",
      "तातो (O, blue) बाट बीचको (G, Sun) हुँदै चिसो (M, red) तिर",
      "From coolest (O) to hottest (M)"
    ],
    answerIndex: 2,
    explanation: "O ताराहरूको photospheric temperature सबैभन्दा उच्च हुन्छ, जबकि M ताराहरू चिसो red dwarfs वा giants हुन्छन्।"
  },
  {
    id: "ast-033",
    question: "White dwarf stars ko collapse against gravity k quantum pressure le rokchha?",
    options: [
      "Magnetic repulsion of iron nails",
      "Air pressure inside a balloon",
      "Nuclear fusion of lead into gold",
      "Electron degeneracy pressure (Chandrasekhar limit ~1.44 solar masses सम्म)"
    ],
    answerIndex: 3,
    explanation: "Electron degeneracy pressure ले Chandrasekhar limit नाघेसम्म white dwarfs लाई धान्छ, र त्यो नाघेपछि थप collapse हुन्छ।"
  },
  {
    id: "ast-034",
    question: "Pulsar ko radio lighthouse beam k sanga related hunchha?",
    options: [
      "तीव्र घुम्ने neutron star को misaligned magnetic field ले beams घुमाउँदा",
      "Stationary cold hydrogen cloud",
      "Comet tail near Mars",
      "Giant spinning glass mirror"
    ],
    answerIndex: 0,
    explanation: "Pulsar को magnetic axis र rotation axis कोणमा रहँदा हरेक घुमाइमा beam पृथ्वीतिर पार हुँदा नियमित pulses देखिन्छन्।"
  },
  {
    id: "ast-035",
    question: "Active Galactic Nuclei (AGN) ra quasars ko powerhouse energy source ma k mechanism central maninchha?",
    options: [
      "Coal burning inside a small asteroid",
      "केन्द्रीय supermassive black hole मा matter को accretion बाट निस्कने ऊर्जा",
      "Earth geothermal vents",
      "Moonlight reflected off Saturn"
    ],
    answerIndex: 1,
    explanation: "Supermassive black holes मा हुने gravitational accretion ले ब्रह्माण्डीय दूरीसम्म चम्किला AGN र quasars चलाउँछ।"
  },
  {
    id: "ast-036",
    question: "Gravitational lensing (light bending around massive concentrations like galaxy clusters) le astronomers lai k garna madad garchha?",
    options: [
      "Stops distant stars from emitting light",
      "Turns light into sound in vacuum",
      "टाढाका galaxies magnify गर्छ र (dark matter सहितको) कुल mass देखाउँछ",
      "Moves galaxies to Earth's orbit"
    ],
    answerIndex: 2,
    explanation: "General Relativity अनुसार mass ले spacetime curved बनाउँछ, जसले प्रकाशको बाटो मोडेर arcs, multiple images, वा magnification दिन्छ।"
  },
  {
    id: "ast-037",
    question: "Chandrayaan-3 mission (ISRO, 2023) ko landmark achievement ma 'Vikram' lander ra 'Pragyan' rover k sanga jorinchhan?",
    options: [
      "Landed humans on Mars in 2023",
      "Returned samples from Saturn's rings",
      "Orbited Jupiter's moon Ganymede",
      "चन्द्रमाको south polar क्षेत्रमा soft landing र Pragyan rover तैनाथ"
    ],
    answerIndex: 3,
    explanation: "Chandrayaan-3 ले अगस्ट 2023 मा चन्द्रमाको south pole नजिक soft-land गरी lunar surface मा Pragyan rover सञ्चालन गर्‍यो।"
  },
  {
    id: "ast-038",
    question: "Chang'e 6 mission (CNSA, 2024) ko historic milestone ma k famous cha?",
    options: [
      "चन्द्रमाको far side बाट rock/regolith samples पृथ्वीमा ल्याउने पहिलो mission",
      "First crewed station in 1960",
      "First telescope in Pluto's orbit",
      "First probe on the Sun's surface"
    ],
    answerIndex: 0,
    explanation: "Chang'e 6 जुन 2024 मा (relay सहयोगमा) lunar far side मा अवतरण गरी सोही महिनाको अन्त्यतिर far-side samples पृथ्वीमा ल्यायो।"
  },
  {
    id: "ast-039",
    question: "Voyager 1 ra Voyager 2 spacecraft ko historical outer-Solar-System legacy k ma cha?",
    options: [
      "Landing rovers on Mercury",
      "बाहिरी giant planets को Grand Tour flybys र interstellar space प्रवेश",
      "Returning Moon rocks in 1950s",
      "Solar power stations in LEO"
    ],
    answerIndex: 1,
    explanation: "1977 मा प्रक्षेपण गरिएका Voyager 1 र Voyager 2 ले बाहिरी ग्रहहरूको ऐतिहासिक अवलोकन गरी interstellar space मा प्रवेश गरे।"
  },
  {
    id: "ast-040",
    question: "DART mission (Double Asteroid Redirection Test, NASA, 2022) ko primary engineering test k thiyo?",
    options: [
      "Crewed base on Venus",
      "Drilling into Europa's ocean",
      "Kinetic impactor ले Dimorphos को orbital period बदल्ने planetary-defense परीक्षण",
      "Deorbiting ISS into Jupiter"
    ],
    answerIndex: 2,
    explanation: "DART ले Dimorphos मा ठोक्किएर Didymos वरिपरिको यसको orbit मा नाप्न सकिने परिवर्तन ल्याई kinetic deflection देखायो।"
  },
  {
    id: "ast-041",
    question: "Asteroids (mostly rocky/metallic bodies concentrated in the main asteroid belt between Mars and Jupiter) vs comets ko typical composition/activity difference k ho?",
    options: [
      "Comets are massive stars; asteroids are planets",
      "Comets never form tails near Sun",
      "Asteroids orbit outside Milky Way",
      "Asteroids rocky/metallic हुन्छन्; comets मा volatile ices र dust भई coma/tails बन्छ"
    ],
    answerIndex: 3,
    explanation: "सूर्यको तापले comets का volatile ices लाई वाष्पीकरण गर्छ र चम्किलो coma तथा सूर्यको विपरीत दिशामा ion र dust tails बनाउँछ।"
  },
  {
    id: "ast-042",
    question: "Meteoroid, meteor, ra meteorite ko physical distinction k ho?",
    options: [
      "Meteoroid: अन्तरिक्षमा; meteor: वायुमण्डलमा जल्दाको धर्को; meteorite: जमिनमा पुगेको अवशेष",
      "Meteorite in space; meteoroid on Moon",
      "Meteor is a radio telescope",
      "All three mean the exact same thing"
    ],
    answerIndex: 0,
    explanation: "अवस्थान वा चरणले शब्द तय गर्छ: अन्तरिक्षको पिण्ड (meteoroid), वायुमण्डलमा प्रवेश गर्दाको धर्को (meteor), जमिनमा भेटिएको टुक्रा (meteorite)।"
  },
  {
    id: "ast-043",
    question: "International Space Station (ISS) low Earth orbit (~400 km altitude) ma astronauts 'weightlessness' (microgravity) kin feel garchhan?",
    options: [
      "Gravity drops to zero at 400 km",
      "पृथ्वी वरिपरि निरन्तर free fall मा भएकाले normal support force नहुँदा",
      "ISS is stationary with zero speed",
      "Heavy lead boots cancel gravity"
    ],
    answerIndex: 1,
    explanation: "कक्षीय microgravity गुरुत्वाकर्षण नभएर होइन, गुरुत्वाकर्षणअन्तर्गत हुने free-fall motion ले गर्दा हुन्छ।"
  },
  {
    id: "ast-044",
    question: "Kepler's third law ('T^2 proportional to a^3' for a given central mass) le orbital period T ra semi-major axis a bich k relationship dinchha?",
    options: [
      "All planets have identical period",
      "Semi-major axis unrelated to period",
      "T^2, a^3 सँग directly proportional हुन्छ (टाढाको orbit मा बढी समय लाग्छ)",
      "Period inversely proportional to a^2"
    ],
    answerIndex: 2,
    explanation: "Mass M वरिपरिको Newtonian gravity मा T^2 = (4 pi^2 / (G M)) a^3 हुन्छ।"
  },
  {
    id: "ast-045",
    question: "Tidal locking (synchronous rotation, like the Moon showing nearly the same near side to Earth) kasari develop hunchha?",
    options: [
      "Moon has a continuous rocket engine",
      "Moon does not rotate on axis",
      "Earth magnetic field glues Moon",
      "Tidal gravitational torques ले rotational energy घटाई orbital र spin period बराबर बनाउँछन्"
    ],
    answerIndex: 3,
    explanation: "चन्द्रमा आफ्नो axis मा प्रति sidereal orbit (~27.3 दिन) एक पटक घुम्छ, र tidal evolution ले त्यसलाई synchronized राख्छ।"
  },
  {
    id: "ast-046",
    question: "Lagrange points (L1 through L5 in a two-body orbital system like Sun–Earth) ko dynamical significance k ho?",
    options: [
      "दुई पिण्डको gravity र co-rotating orbital dynamics बाट बन्ने equilibrium स्थान (जस्तै L2)",
      "Craters on Mercury surface",
      "Magnetic poles of Jupiter",
      "Light moves 10x faster than c"
    ],
    answerIndex: 0,
    explanation: "Lagrange points ले orbital geometry, thermal, वा viewing का लागि अनुकूल अवस्था दिन्छन् (L1, L2, L3 collinear; L4, L5 triangular)।"
  },
  {
    id: "ast-047",
    question: "Aurora borealis (Northern Lights) ra aurora australis (Southern Lights) ko physical origin k sanga jorinchha?",
    options: [
      "Sunlight reflecting off polar icebergs",
      "Magnetic field lines पछ्याउने charged particles माथिल्लो वायुमण्डलका ग्याँससँग ठोक्किँदा",
      "Radio waves from distant quasars",
      "Volcanic smoke from equator"
    ],
    answerIndex: 1,
    explanation: "Solar wind र magnetosphere को अन्तरक्रियाले energetic particles लाई उच्च अक्षांशको माथिल्लो वायुमण्डलमा पुर्‍याउँछ र auroral glow बनाउँछ।"
  },
  {
    id: "ast-048",
    question: "Solar corona ko temperature (~1–3 million K) underlying photosphere (~5,500–5,800 K) bhanda higher hunu ko famous astrophysical puzzle ('coronal heating problem') k sanga jorinchha?",
    options: [
      "Core fusion in the outer corona",
      "Corona made of solid iron",
      "Magnetic reconnection, nanoflares, र MHD waves बाट corona मा ऊर्जा पुग्ने प्रक्रिया",
      "Giant mirror reflecting sunlight"
    ],
    answerIndex: 2,
    explanation: "चिसो photosphere भन्दा माथि कम density भएको corona कसरी magnetic energy बाट तात्छ भन्ने व्याख्या गर्नु solar physics को मुख्य विषय हो।"
  },

  {
    id: "ast-049",
    question: "Solar flares र Coronal Mass Ejections (CMEs) मा के distinction छ?",
    options: [
      "Both are identical solid ice boulders",
      "CMEs occur only inside Earth's mantle",
      "Solar flares: magnetic reconnection बाट तीव्र electromagnetic radiation; CMEs: अन्तरिक्षमा magnetized plasma को विशाल विस्फोट",
      "Solar flares happen only at midnight on Earth"
    ],
    answerIndex: 2,
    explanation: "Flares ले विभिन्न तरङ्गदैर्ध्यमा तीव्र photons विकिरण गर्छन्, जबकि CMEs ले ठूला magnetized plasma बादल फाल्छन् जसले geomagnetic storms ल्याउन सक्छन्।"
  },
  {
    id: "ast-050",
    question: "Pluto को 2006 International Astronomical Union (IAU) planetary reclassification मा 'dwarf planet' category मा राख्नुको key dynamical criterion के थियो?",
    options: [
      "Hydrostatic equilibrium मा भए पनि आफ्नो orbit वरपर 'cleared the neighborhood' नगरेको (Kuiper Belt र Neptune resonance सँग क्षेत्र साझा)",
      "Pluto was discovered to be a star",
      "Pluto has zero moons or ice",
      "Pluto orbits inside Venus's orbit"
    ],
    answerIndex: 0,
    explanation: "2006 को IAU परिभाषाअनुसार सौर्य प्रणालीको ग्रह हुन सूर्यको परिक्रमा गर्ने, hydrostatic equilibrium का लागि पर्याप्त पिण्ड भएको, र orbital neighborhood सफा गरेको हुनुपर्छ।"
  },
  {
    id: "ast-051",
    question: "Kuiper Belt dwarf planets मा 'Pluto', 'Eris', 'Haumea', र 'Makemake' को common home region कुन हो?",
    options: [
      "Main asteroid belt between Mars and Jupiter",
      "बाहिरी सौर्य प्रणालीको Trans-Neptunian / Kuiper Belt क्षेत्र",
      "Inside Mercury's orbit",
      "Earth's lower atmosphere"
    ],
    answerIndex: 1,
    explanation: "Pluto, Eris, Haumea, र Makemake बरफिला trans-Neptunian dwarf planets हुन्।"
  },
  {
    id: "ast-052",
    question: "'Ceres' को Solar System मा distinct location के हो?",
    options: [
      "Moon of Saturn",
      "Closest planet to the Sun",
      "Mars र Jupiter बीचको main asteroid belt मा रहेको सबैभन्दा ठूलो पिण्ड र dwarf planet",
      "Galaxy outside the Local Group"
    ],
    answerIndex: 2,
    explanation: "Ceres मुख्य asteroid belt को सबैभन्दा ठूलो पिण्ड हो र यसलाई dwarf planet मानिन्छ।"
  },
  {
    id: "ast-053",
    question: "Retrograde rotation मा 'Venus' को spin direction अर्को majority planets भन्दा कस्तो छ?",
    options: [
      "Spins once every 10 minutes at 99% speed of light",
      "Has a ring system wider than Saturn's",
      "Orbits between Earth and Mars",
      "प्रायः उल्टो (retrograde, उत्तर ध्रुवमाथिबाट हेर्दा घडीको दिशामा) र अति ढिलो rotation period"
    ],
    answerIndex: 3,
    explanation: "Venus मा retrograde axial rotation हुन्छ—Venus को सतहबाट हेर्दा सूर्य पश्चिममा उदाउँछ र पूर्वमा अस्ताउँछ।"
  },
  {
    id: "ast-054",
    question: "Uranus को axial tilt (~97.8°) ले Uranus को seasonal र rotational appearance मा के distinct feature दिन्छ?",
    options: [
      "प्रायः ढल्केर (axis orbital plane सँग करिब समानान्तर भई) घुम्छ, जसले ध्रुवतिर चरम seasonal परिवर्तन ल्याउँछ",
      "Has zero axial tilt (0°)",
      "Is a solid rocky planet smaller than Moon",
      "Has no moons or ring system"
    ],
    answerIndex: 0,
    explanation: "Uranus को ~98° obliquity ले गर्दा यो आफ्नो कक्षमा छेउतिर लड्केर गुडेजस्तो देखिन्छ।"
  },
  {
    id: "ast-055",
    question: "Neptune को चन्द्रमा 'Triton' को orbital motion मा के unusual feature देखिन्छ?",
    options: [
      "Orbits around the Sun independently outside Neptune",
      "Neptune को rotation भन्दा विपरीत retrograde दिशामा orbit गर्छ (Kuiper Belt बाट capture भएको सङ्केत)",
      "Has a molten iron surface at 2,000°C",
      "Is larger than Jupiter"
    ],
    answerIndex: 1,
    explanation: "Triton को retrograde orbit ले यो बाहिरी सौर्य प्रणाली वा Kuiper Belt मा बनेर Neptune द्वारा capture भएको बलियो सङ्केत दिन्छ।"
  },
  {
    id: "ast-056",
    question: "Hertzsprung–Russell diagram मा 'red supergiants' र 'main-sequence red dwarfs (M dwarfs)' को size र luminosity contrast कस्तो हुन्छ?",
    options: [
      "Both have identical radius and brightness",
      "Red dwarfs are hotter than blue O-type stars",
      "Red supergiants: अत्यन्त ठूलो radius र उच्च luminosity (माथि दायाँ); Red dwarfs: साना, कम पिण्ड, मधुरो चिसो तारा (तल दायाँ)",
      "Red supergiants are smaller than a grain of sand"
    ],
    answerIndex: 2,
    explanation: "Surface luminosity, R^2 * T^4 सँग समानुपातिक हुन्छ—त्यसैले कम surface temperature T भए पनि विशाल radius R ले red supergiants लाई उच्च luminosity दिन्छ।"
  },
  {
    id: "ast-057",
    question: "Variable stars मा 'Cepheid variables' र 'Type Ia supernovae' astronomy मा किन 'standard candles' को रूपमा valued छन्?",
    options: [
      "They never change brightness at any time",
      "They only exist inside Earth's oceans",
      "They measure atmospheric ozone thickness",
      "Intrinsic luminosity calibrate/अनुमान गर्न सकिने भएकाले galaxies र cosmology मा दूरी नाप्न मद्दत गर्छन्"
    ],
    answerIndex: 3,
    explanation: "Calibrated intrinsic luminosity र observed flux दाँजेर cosmic distance ladder मा दूरी अनुमान गरिन्छ।"
  },
  {
    id: "ast-058",
    question: "Hubble's law र cosmic expansion मा 'redshift z' को wavelength interpretation के हो?",
    options: [
      "Observed wavelength lambda_obs उत्सर्जित lambda_emit भन्दा लामो तन्किएको हुन्छ (z = (lambda_obs - lambda_emit) / lambda_emit > 0)",
      "Observed wavelength shorter than emitted always",
      "Light shifts visible to gamma automatically",
      "Redshift means star has zero temperature"
    ],
    answerIndex: 0,
    explanation: "टाढाका स्रोतबाट प्रकाश आउँदा space विस्तार हुँदै जाँदा cosmological redshift ले photon को तरङ्गदैर्ध्य तन्काउँछ।"
  },
  {
    id: "ast-059",
    question: "Nebulae in astronomy को broad astrophysical meaning के हो?",
    options: [
      "Solid rocky planets orbiting Neptune",
      "अन्तरतारकीय gas (मुख्यतया hydrogen र helium) र cosmic dust का बादलहरू (तारा बन्ने क्षेत्र वा supernova/planetary shells)",
      "Artificial space stations after 2020",
      "Black holes smaller than a proton"
    ],
    answerIndex: 1,
    explanation: "Nebulae भनेका फैलिएका अन्तरतारकीय gas/dust बादल वा बाहिर निस्किएका stellar shells हुन्, जुन optical, infrared, र radio मा अध्ययन गरिन्छन्।"
  },
  {
    id: "ast-060",
    question: "Star formation मा 'Jeans instability' वा gravitational collapse को basic physical condition के हो?",
    options: [
      "Radiation pressure blows gas away instantly",
      "Cloud hits 100 million Kelvin before collapse",
      "चिसो बाक्लो molecular cloud को self-gravity ले भित्री thermal/turbulent/magnetic pressure लाई जित्दा collapse र protostar बन्छ",
      "Only inside solid iron cores"
    ],
    answerIndex: 2,
    explanation: "Gas cloud को टुक्रा collapse भई तारा बन्न gravity बाहिर धकेल्ने pressure बलभन्दा बढी हुनुपर्छ।"
  },
  {
    id: "ast-061",
    question: "नवजात तारा वरिपरिको protoplanetary disk मा 'planetesimals' र 'protoplanets' कसरी बन्छन्?",
    options: [
      "Pre-made planets fly in at 0.9c",
      "Stars form after planets already exist",
      "Disks contain zero dust or gas",
      "Dust कणहरू जोडिएर र accretion/instabilities बाट circumstellar disk भित्र km-आकारका planetesimals र protoplanets बन्छन्"
    ],
    answerIndex: 3,
    explanation: "Circumstellar protoplanetary disks ले planetesimals र planets बन्न चाहिने कच्चा gas, dust, र solids दिन्छन्।"
  },
  {
    id: "ast-062",
    question: "Mars र Jupiter बीच/भित्र पर्ने Solar System को 'frost line' (snow line) को planetary-formation importance के हो?",
    options: [
      "Frost line पछि तापक्रम कम भएकाले volatile ices (जस्तै पानीको बरफ) ठोस रूपमा जम्छन् र giant planet cores लाई बाक्लो gas तान्न पर्याप्त ठूलो बन्न सघाउँछन्",
      "Inside frost line, all oceans freeze solid",
      "Marks edge of the Milky Way galaxy",
      "Prevents any asteroids from existing"
    ],
    answerIndex: 0,
    explanation: "Frost line पछि थप ठोस बरफको पिण्डले बाहिरी giant planets का cores छिटो बढ्न मद्दत गर्‍यो।"
  },
  {
    id: "ast-063",
    question: "Magnetosphere of Earth को space-weather importance के मा छ?",
    options: [
      "Stops sunlight from reaching Earth plants",
      "Solar-wind plasma लाई वायुमण्डल वरपर मोडेर सतह र माथिल्लो वायुमण्डललाई सिधा solar-wind stripping बाट जोगाउँछ",
      "Pulls Moon into Earth every week",
      "Creates gravity on the Sun"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको बाहिरी तरल-iron core मा convective dynamo गतिबाट बन्ने geomagnetic field ले magnetosphere बनाउँछ।"
  },
  {
    id: "ast-064",
    question: "पृथ्वी वरिपरिका Van Allen radiation belts के सँग related छन्?",
    options: [
      "Bands of clouds in Jupiter atmosphere",
      "Coral reefs in the Pacific Ocean",
      "पृथ्वीको geomagnetic field मा फसेका energetic charged particles (मुख्यतया protons र electrons) का क्षेत्रहरू",
      "Rings of Saturn"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीको magnetic field ले inner र outer radiation belts मा energetic particles थुनेर राख्छ, जसले spacecraft shielding मा ध्यान दिनुपर्छ।"
  },
  {
    id: "ast-065",
    question: "Geostationary orbit (GEO) र Low Earth Orbit (LEO) मा altitude र orbital period को typical contrast कस्तो छ?",
    options: [
      "GEO at 50 km; LEO at 500,000 km",
      "Both have identical ~90-minute periods",
      "LEO stays fixed over one Earth spot",
      "LEO: ~160–2,000 km उचाइ र ~90 मिनेट period; GEO: equator माथि ~35,786 km उचाइ र ~24h (sidereal) period"
    ],
    answerIndex: 3,
    explanation: "LEO मा कम orbital radius ले छिटो गति र ~90 मिनेट period दिन्छ, जबकि GEO मा पृथ्वीको rotation दरसँग मिल्न ~35,786 km उचाइ चाहिन्छ।"
  },
  {
    id: "ast-066",
    question: "Sun-synchronous orbit (SSO) को Earth-observation advantage के हो?",
    options: [
      "Orbital plane पृथ्वीको सूर्य परिक्रमा दर (~1°/दिन) सँगै precession गर्छ, जसले निश्चित latitude मा लगभग उही local solar time मा satellite पार गराउँछ",
      "Hovers over exact same spot forever",
      "Moves backward around the Moon",
      "Requires zero orbital velocity"
    ],
    answerIndex: 0,
    explanation: "Near-polar retrograde orbit मा J2 oblateness precession ले वार्षिक सौर्य गतिसँग मेल खाई imaging मा उस्तै प्रकाश/छाया अवस्था राख्न सघाउँछ।"
  },
  {
    id: "ast-067",
    question: "दुई circular coplanar orbits बीचको Hohmann transfer orbit को fuel-efficiency characteristic के हो?",
    options: [
      "Requires 500 rocket burns per second",
      "भित्री र बाहिरी circular orbits सँग tangent हुने elliptical transfer orbit र दुई मुख्य impulsive burns बाट सामान्य two-burn transfer मा delta-v घटाउँछ",
      "Travels straight at infinite speed",
      "Only works inside black holes"
    ],
    answerIndex: 1,
    explanation: "Hohmann transfer ले tangent ellipse र दुई orbital maneuvers मार्फत दुई circular orbits लाई सहजै जोड्छ।"
  },
  {
    id: "ast-068",
    question: "ग्रह नजिकबाट गरिने Gravity assist (slingshot maneuver) को physics मा के हुन्छ?",
    options: [
      "Violates energy and momentum conservation",
      "Stops planet orbit around the Sun",
      "ग्रहको frame मा spacecraft को speed उही रहन्छ, तर Sun को frame मा ग्रहको orbital गतिबाट heliocentric velocity/energy बढ्न वा घट्न सक्छ",
      "Only works by crashing into planet core"
    ],
    answerIndex: 2,
    explanation: "ग्रहको frame मा probe को velocity vector मोडिँदा Sun को सापेक्षमा यसको heliocentric गति वा trajectory बदलिन्छ।"
  },
  {
    id: "ast-069",
    question: "Tsiolkovsky rocket equation ('Delta v = v_e * ln(m_0 / m_f)') ले spacecraft propulsion मा के insight देखाउँछ?",
    options: [
      "Doubling fuel multiplies speed 1,000,000x linearly",
      "Exhaust velocity has no effect",
      "Rockets need air in vacuum to push",
      "प्राप्त गर्न सकिने Delta v exhaust velocity v_e र mass ratio को natural log मा भर पर्छ—उच्च Delta v मा propellant खर्च exponential हुन्छ"
    ],
    answerIndex: 3,
    explanation: "Rockets ले आफ्नै propellant बोक्ने भएकाले logarithmic mass-ratio ले उच्च Delta v missions लाई चुनौतीपूर्ण बनाउँछ र staging वा उच्च Isp चाहिन्छ।"
  },
  {
    id: "ast-070",
    question: "Rocketry मा Specific impulse ('I_sp') ले के measure गर्छ?",
    options: [
      "Propulsive efficiency—प्रति एकाइ propellant weight flow rate बाट पाउने thrust (effective exhaust velocity सँग समानुपातिक)",
      "Color of the rocket paint",
      "Total number of astronauts onboard",
      "Distance from Earth to Sun in meters"
    ],
    answerIndex: 0,
    explanation: "उच्च specific impulse ले कम propellant प्रयोगमा बढी impulse वा thrust दिन्छ, जुन उच्च effective exhaust speed सँग मिल्छ।"
  },
  {
    id: "ast-071",
    question: "Optical telescope मा 'aperture diameter D' बढाउँदा के दुईटा major gains हुन्छन्?",
    options: [
      "Lower light gathering and wider blur",
      "बढी light-collecting area (D^2 सँग समानुपातिक) र अझ सूक्ष्म angular diffraction limit (theta ~ lambda / D)",
      "Ability to see through solid rock walls",
      "Elimination of gravity on Earth"
    ],
    answerIndex: 1,
    explanation: "ठूलो aperture ले बढी photons बटुल्छ (D^2 अनुसार) र angular diffraction spread घटाउँछ (D को उल्टो अनुपातमा)।"
  },
  {
    id: "ast-072",
    question: "Ground-based telescopes मा Adaptive optics (AO) किन use गरिन्छ?",
    options: [
      "Turns telescope into a submarine",
      "Replaces glass mirrors with flat paper",
      "Wavefront sensors र छिटो deform हुने mirrors बाट real time मा atmospheric turbulence सच्याई तस्बिर तीखो बनाउँछ",
      "Works only during solar eclipses"
    ],
    answerIndex: 2,
    explanation: "Adaptive optics ले वायुमण्डलीय wavefront विकृति छिटो नापी सच्याउँछ, जसले ground telescopes लाई तीखो angular resolution दिन्छ।"
  },
  {
    id: "ast-073",
    question: "Radio astronomy र X-ray astronomy को observational scope मा के फरक छ?",
    options: [
      "X-rays listen to AM music stations",
      "Both observe only solid Mars ice",
      "X-rays pass easily through atmosphere to ground",
      "Radio ले चिसो gas, pulsars, र CMB अध्ययन गर्छ; X-rays ले तातो/energetic plasmas (accretion disks, supernova remnants) अध्ययन गर्छ"
    ],
    answerIndex: 3,
    explanation: "विभिन्न electromagnetic bands ले फरक astrophysical तापक्रम र emission प्रक्रिया देखाउँछन्।"
  },
  {
    id: "ast-074",
    question: "Spectroscopy (तारा वा galaxy को प्रकाशमा absorption वा emission lines विश्लेषण) ले astronomers लाई के key information दिन्छ?",
    options: [
      "Chemical composition, तापक्रम/ionization अवस्था, radial velocity (Doppler shift), र magnetic वा rotational broadening",
      "Exact weight of every Mars sand grain",
      "Future lottery numbers",
      "Color of a person's shirt on Earth"
    ],
    answerIndex: 0,
    explanation: "Atomic र molecular spectral lines ले ब्रह्माण्डभर composition, अवस्था, र गतिको भौतिक प्रमाण दिन्छन्।"
  },
  {
    id: "ast-075",
    question: "Solar corona वा sunspot cycle ('11-year solar cycle') मा sunspots किन darker देखिन्छन्?",
    options: [
      "Holes punched through Sun showing empty space",
      "बलियो magnetic fields ले तलबाट convective heat रोक्ने भएकाले sunspot umbra वरपरको photosphere भन्दा चिसो (र contrast मा गाढा) हुन्छ",
      "Sunspots hotter than 100 million Kelvin",
      "Planets eclipsing Sun every 5 minutes"
    ],
    answerIndex: 1,
    explanation: "Sunspots ले पनि उज्यालो thermal light निकाल्छन्, तर वरपरको ~5,800 K photosphere भन्दा चिसो भएकाले contrast मा गाढा देखिन्छन्।"
  },
  {
    id: "ast-076",
    question: "Milky Way galaxy को center मा कुन supermassive black hole अवस्थित छ?",
    options: [
      "Andromeda X-1",
      "Titan-9",
      "Sagittarius A* (Sgr A*)",
      "Europa Prime"
    ],
    answerIndex: 2,
    explanation: "Galactic Center वरपरका ताराहरूको orbit tracking र Event Horizon Telescope imaging ले Sagittarius A* लाई Milky Way को केन्द्रीय supermassive black hole पुष्टि गर्छन्।"
  },
  {
    id: "ast-077",
    question: "Local Group मा Milky Way, Andromeda (M31), र Triangulum (M33) जस्ता galaxies कसरी bound छन्?",
    options: [
      "Single star inside our Solar System",
      "Eight rocky planets orbiting Mars",
      "Cloud of gas in Earth stratosphere",
      "लाखौँ light-years मा फैलिएको gravitationally bound galaxies को समूह"
    ],
    answerIndex: 3,
    explanation: "Local Group भनेको Milky Way र Andromeda सहितको gravitationally bound galaxies को सङ्ग्रह हो।"
  },
  {
    id: "ast-078",
    question: "Olbers's paradox in cosmology ('ब्रह्माण्ड अनन्त, स्थिर र ताराहरूले समान रूपमा भरिएको भए रातको आकाश किन प्रायः अँध्यारो हुन्छ?') को modern resolution मा के factors आउँछन्?",
    options: [
      "ब्रह्माण्डको finite उमेर (observable horizon, सीमित प्रकाश यात्रा समय र ताराको आयु) तथा cosmic expansion र redshift",
      "All stars turn off at Earth sunset",
      "Giant opaque curtain around Earth",
      "Light travels slower than snails in space"
    ],
    answerIndex: 0,
    explanation: "Finite cosmic age, सीमित stellar lifespans, र cosmological redshift ले रातको आकाश एकनासको ताराको उज्यालोले किन भरिँदैन भन्ने बुझाउन मद्दत गर्छन्।"
  },
  {
    id: "ast-079",
    question: "Big Bang nucleosynthesis (प्रारम्भिक ब्रह्माण्डका सुरुका केही मिनेट) ले predominantly कुन light elements synthesize गर्‍यो?",
    options: [
      "Primarily uranium, gold, and plutonium",
      "मुख्यतया hydrogen र helium (साथै थोरै deuterium र lithium); भारी तत्वहरू पछि तारा र विस्फोटमा बने",
      "Only heavy organic proteins and DNA",
      "No elements formed until 1 billion years later"
    ],
    answerIndex: 1,
    explanation: "Big Bang nucleosynthesis ले hydrogen, helium, र थोरै light isotopes बनायो; पछिका stellar nucleosynthesis र supernovae ले भारी तत्व थपे।"
  },
  {
    id: "ast-080",
    question: "'Metallicity' in astronomy को special definition के हो?",
    options: [
      "Whether a planet has an iron-core magnet",
      "Electrical conductivity of spaceship hull",
      "तारा वा खगोलीय पिण्डको पिण्डमा helium भन्दा भारी तत्वहरूको अनुपात (प्रायः 'Z' वा '[Fe/H]')",
      "Number of moons orbiting Saturn"
    ],
    answerIndex: 2,
    explanation: "Astronomers ले hydrogen र helium भन्दा भारी सबै तत्वलाई 'metals' भन्छन्, त्यसैले उच्च metallicity ले अघिल्ला तारा पुस्ताबाट बढी enrichment देखाउँछ।"
  },
  {
    id: "ast-081",
    question: "Planetary nebula को नाम astronomy मा historical misnomer किन भयो?",
    options: [
      "Every planet has a giant gas shell",
      "Made of solid rock like Mars",
      "Orbits inside Mercury atmosphere",
      "सुरुका telescopes मा मर्न लागेका तारा वरिपरिको गोलो खोल ग्रहजस्तो देखिए पनि यी फैलिँदै गएका ionized gas shells हुन्, ग्रह होइनन्"
    ],
    answerIndex: 3,
    explanation: "Planetary nebulae भनेका विकसित ताराहरूले फालेका बाहिरी तह हुन् जुन तातो core ले चम्काउँछ—ग्रहहरूसँग कुनै सम्बन्ध छैन।"
  },
  {
    id: "ast-082",
    question: "Supernova remnant र planetary nebula को progenitor star mass difference के हो?",
    options: [
      "Planetary nebula: कम/मध्यम पिण्डका ताराबाट; Supernova remnant: core-collapse वा thermonuclear supernovae बाट",
      "Both come only from comets hitting Jupiter",
      "Planetary nebula only from black hole mergers",
      "No astrophysical difference at all"
    ],
    answerIndex: 0,
    explanation: "फरक mass regimes र evolutionary endpoints ले planetary nebulae र supernova remnants बनाउँछन्।"
  },
  {
    id: "ast-083",
    question: "पृथ्वीका 'equinoxes' (लगभग March र September तिर) मा day र night duration को characteristic के हो?",
    options: [
      "24 hours continuous darkness at equator",
      "सूर्य celestial equator पार गर्छ र विश्वका धेरै भागमा दिन र रात लगभग बराबर हुन्छन् (refraction र solar disk आकारले थोरै फरक पार्छ)",
      "24 hours continuous sunlight at all latitudes",
      "Earth stops rotating for 12 hours"
    ],
    answerIndex: 1,
    explanation: "Equinoxes मा पृथ्वीको rotational axis कक्षीय रेखाको सापेक्षमा सूर्यतिर वा टाढातिर ढल्केको हुँदैन।"
  },
  {
    id: "ast-084",
    question: "Northern Hemisphere (जस्तै Nepal) मा summer solstice र winter solstice मा solar noon elevation को contrast कस्तो छ?",
    options: [
      "Noon Sun highest in December in Nepal",
      "Solar noon elevation identical all year",
      "June solstice तिर मध्याह्नको सूर्य सबैभन्दा माथि (लामो दिन); December solstice तिर सबैभन्दा तल (छोटो दिन)",
      "Sun never rises in June in North"
    ],
    answerIndex: 2,
    explanation: "सूर्यको apparent declination मा आउने मौसमी परिवर्तनले नेपालजस्ता मध्य-अक्षांशमा मध्याह्नको elevation र दिनको लम्बाइ तय गर्छ।"
  },
  {
    id: "ast-085",
    question: "Lunar phases (new moon, crescent, quarter, gibbous, full moon, waning) को primary cause के हो?",
    options: [
      "Earth shadow covering Moon every night",
      "Moon changing physical size like a ball",
      "Clouds passing in front of the Sun",
      "पृथ्वीबाट देखिने चन्द्रमाको घाम लागेको गोलार्धको फेरिने अंश (~29.5-दिन synodic महिनामा)"
    ],
    answerIndex: 3,
    explanation: "Lunar phases चन्द्रमाको उज्यालो भाग हेर्ने geometry बाट हुन्छन्—पृथ्वीको छायाले होइन (छायाले lunar eclipses मात्र हुन्छन्)।"
  },
  {
    id: "ast-086",
    question: "Synodic month (~29.53 days) र sidereal month (~27.32 days) को ~2.2-day difference किन आउँछ?",
    options: [
      "महिनाभरि पृथ्वी पनि सूर्य वरिपरि कक्षमा अघि बढ्ने भएकाले उही phase alignment मा पुग्न चन्द्रमाले ताराहरूको सापेक्षमा 360° भन्दा अलि बढी यात्रा गर्नुपर्छ",
      "Moon orbit shrinks 100,000 km weekly",
      "Leap seconds added every lunar cycle",
      "Earth spins backward in February"
    ],
    answerIndex: 0,
    explanation: "Sidereal month ले पृष्ठभूमि ताराहरूको सापेक्षमा एक फन्को (~27.3 दिन) नाप्छ, जबकि synodic month ले phase-to-phase चक्र (~29.5 दिन) नाप्छ।"
  },
  {
    id: "ast-087",
    question: "Solar System मा 'rings' (ring systems) कुन giant planets मा observe भएका छन्?",
    options: [
      "Only Saturn has rings; seven others none",
      "चारै giant planets (Jupiter, Saturn, Uranus, Neptune) मा rings छन् (Saturn का बरफिला rings सबैभन्दा ठूला र चम्किला)",
      "Only Mercury and Mars have icy rings",
      "Only Earth's Moon has a ring system"
    ],
    answerIndex: 1,
    explanation: "Spacecraft र अवलोकनहरूले चारै बाहिरी giant planets वरपर rings रहेको देखाए, जसमा Saturn सबैभन्दा उल्लेखनीय छ।"
  },
  {
    id: "ast-088",
    question: "Exoplanet 'hot Jupiters' को orbital feature कस्तो हुन्छ?",
    options: [
      "Small rocky planets in Oort Cloud",
      "Cold ice moons orbiting Pluto",
      "आफ्नो host star को अति नजिक (छोटो orbital period, प्रायः दिन वा घण्टामा) orbit गर्ने gas giants, जसले उच्च तापक्रम पाउँछन्",
      "Stars made of pure diamond"
    ],
    answerIndex: 2,
    explanation: "Hot Jupiters भनेका host star नजिक साँघुरो orbit मा रहेका Jupiter-पिण्डका gas giants हुन्।"
  },
  {
    id: "ast-089",
    question: "Interstellar medium (ISM) मा 'cosmic dust' को visible light मा के effect देखिन्छ?",
    options: [
      "Visible blue travels 100x faster than IR",
      "Turns dust into planets in 1 second",
      "Stars look larger in UV only",
      "Extinction र reddening (छोटो blue तरङ्गभन्दा लामो red/infrared बढी छिचोल्छ, त्यसैले IR ले धुलो छिचोल्न सक्छ)"
    ],
    answerIndex: 3,
    explanation: "Interstellar dust ले टाढाको प्रकाश मधुरो र रातो बनाउँछ, त्यसैले धुलो भरिएका तारा-क्षेत्र र galactic cores हेर्न infrared प्रयोग गरिन्छ।"
  },
  {
    id: "ast-090",
    question: "HII regions (ionized hydrogen emission nebulae, प्रायः H-alpha बाट रातो/गुलाबी देखिने) सामान्यतया के सँग associate हुन्छन्?",
    options: [
      "ताता O/B ताराहरूबाट आउने UV photons ले वरपरको hydrogen ग्याँस ionize गर्ने सक्रिय massive-star formation क्षेत्रहरूसँग",
      "Cold dead craters on Mercury",
      "Empty intergalactic voids with zero gas",
      "Earth tropospheric rain clouds"
    ],
    answerIndex: 0,
    explanation: "ताता युवा O र B ताराहरूले तीव्र UV radiation दिन्छन्, जसले नजिकैको hydrogen बादललाई ionize गरी HII regions चम्काउँछ।"
  },
  {
    id: "ast-091",
    question: "Magnetar को neutron-star subclass मा के extreme characteristic हुन्छ?",
    options: [
      "Zero magnetic field and zero rotation",
      "अत्यन्त शक्तिशाली magnetic fields, जसले उच्च-ऊर्जा X-ray/gamma-ray flares र starquakes निम्त्याउन सक्छन्",
      "Diameter of 10 million kilometers",
      "Composition of pure liquid water"
    ],
    answerIndex: 1,
    explanation: "Magnetars भनेका ultra-strong magnetic fields र तीव्र उच्च-ऊर्जा विस्फोट देखाउने neutron stars हुन्।"
  },
  {
    id: "ast-092",
    question: "दुई neutron stars को gravitational-wave merger (kilonova) astronomy मा किन special भयो?",
    options: [
      "Proved General Relativity false at all speeds",
      "Destroyed the Moon in 2017",
      "Multi-messenger astronomy (gravitational waves र electromagnetic प्रकाश) दियो र भारी r-process तत्वहरू (जस्तै gold/platinum) यस्ता mergers मा बन्ने देखायो",
      "Created a new rocky planet in Earth orbit"
    ],
    answerIndex: 2,
    explanation: "Binary neutron star mergers ले gravitational-wave पत्ता लगाउने काम, electromagnetic अवलोकन, र भारी तत्व निर्माणलाई जोड्छन्।"
  },
  {
    id: "ast-093",
    question: "Oort Cloud comets को orbital inclination र eccentricity distribution, Kuiper Belt objects भन्दा कस्तो हुन्छ?",
    options: [
      "Oort Cloud is a flat ring inside Venus",
      "Kuiper Belt is a sphere at 50 light-years",
      "Both have identical circular equatorial orbits",
      "Oort Cloud लगभग spherical र विविध inclinations मा फैलिएको हुन्छ (लामो अवधिका comets); Kuiper Belt ecliptic नजिक चेप्टो disk हो"
    ],
    answerIndex: 3,
    explanation: "Giant planets र galactic वा stellar perturbations ले चेप्टो Kuiper Belt disk र विशाल spherical Oort Cloud बनाए।"
  },
  {
    id: "ast-094",
    question: "सूर्य वरिपरिको elliptical orbit मा Perihelion र aphelion कुन point लाई भनिन्छ?",
    options: [
      "Perihelion: सूर्यको सबैभन्दा नजिकको बिन्दु; aphelion: सूर्यको सबैभन्दा टाढाको बिन्दु",
      "Perihelion closest to Moon; aphelion Mars",
      "Both mean exact same distance always",
      "Perihelion only during solar eclipses"
    ],
    answerIndex: 0,
    explanation: "सूर्य वरिपरिको elliptical orbit मा perihelion न्यूनतम सौर्य दूरी र aphelion अधिकतम सौर्य दूरी हो।"
  },
  {
    id: "ast-095",
    question: "पृथ्वी वरिपरिको orbit (जस्तै चन्द्रमा वा satellite) मा Perigee र apogee कुन point लाई भनिन्छ?",
    options: [
      "Perigee closest to Sun; apogee Jupiter",
      "Perigee: पृथ्वीको सबैभन्दा नजिकको बिन्दु; apogee: पृथ्वीको सबैभन्दा टाढाको बिन्दु",
      "Both apply only outside Milky Way",
      "Perigee means zero orbital speed"
    ],
    answerIndex: 1,
    explanation: "Geocentric orbits मा perigee (पृथ्वीको सबैभन्दा नजिक) र apogee (पृथ्वीको सबैभन्दा टाढा) प्रयोग गरिन्छ।"
  },
  {
    id: "ast-096",
    question: "Solar wind को main composition कस्तो हुन्छ?",
    options: [
      "Dense solid lead block moving at 1 km/h",
      "Pure neutral water vapor from Earth",
      "सूर्यको corona बाट बाहिर बहने ionized plasma को निरन्तर धारा—मुख्यतया protons र electrons तथा थोरै helium/भारी ions",
      "Static magnetic field with zero particles"
    ],
    answerIndex: 2,
    explanation: "तातो coronal gas ले सौर्य gravity जितेर बाहिरतिर magnetized solar-wind plasma को रूपमा बग्छ।"
  },
 {
    id: "ast-097",
    question: "Zodiac constellations ko astronomical meaning k ho?",
    options: [
      "Eight planets inside asteroid belt",
      "Moons of Uranus",
      "Ecliptic plane (सूर्यको वार्षिक आभासी मार्ग) सँगै पर्ने तारामण्डलको पेटी",
      "Galaxies in Andromeda only"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीले सूर्यको परिक्रमा गर्दा ecliptic तारामण्डलहरूको zodiacal पेटी हुँदै जान्छ।"
  },
  {
    id: "ast-098",
    question: "Light pollution ('skyglow') ground-based optical astronomy lai kasari affect garchha?",
    options: [
      "कृत्रिम प्रकाश वायुमण्डलमा छरिँदा आकाशको पृष्ठभूमि चम्किलो भई मधुरो तारा/galaxy को contrast घट्छ",
      "Makes distant galaxies 100x sharper",
      "Eliminates clouds and city rain",
      "Stops satellites orbiting Earth"
    ],
    answerIndex: 0,
    explanation: "Artificial skyglow ले रातको आकाशको पृष्ठभूमि उज्यालो बनाउँछ, जसले अवलोकनमा बाधा पुर्‍याउँछ।"
  },
  {
    id: "ast-099",
    question: "Neutrinos ko astrophysical detection ma special role kin cha?",
    options: [
      "Carry 99% of star mass as iron chunks",
      "Weak force र gravity बाट मात्र अन्तरक्रिया गर्ने भएकाले ताराको कोर वा supernova भित्रबाट सिधै बाहिर निस्कन सक्छन्",
      "Move slower than a walking human",
      "Stopped by a single sheet of paper"
    ],
    answerIndex: 1,
    explanation: "Neutrinos पदार्थसँग विरलै अन्तरक्रिया गर्ने भएकाले photons नपुग्ने भित्री खगोलीय घटनाको सिधा जानकारी दिन्छन्।"
  },
  {
    id: "ast-100",
    question: "Cosmic horizon / observable universe ko 'particle horizon' radius (~46+ billion light-years comoving radius despite the universe being ~13.8 billion years old) kin larger hunchha?",
    options: [
      "Light traveled faster than c in 2020",
      "Universe is only 1,000 years old",
      "प्रकाश यात्रा गर्दा अन्तरिक्ष निरन्तर विस्तार भइरहेकाले आजको comoving दूरी ~13.8B light-years भन्दा बढी (~46B+) हुन्छ",
      "Astronomers miscounted years by 10x"
    ],
    answerIndex: 2,
    explanation: "विस्तार भइरहेको ब्रह्माण्डमा उमेर ~13.8 अर्ब वर्ष भए पनि last scattering सतहको आजको comoving दूरी ~46 अर्ब light-years हुन्छ।"
  },
  {
    id: "ast-101",
    question: "सौर्य प्रणालीमा सूर्यको सबैभन्दा नजिक रहेको ग्रह (planet) कुन हो?",
    options: [
      "शुक्र",
      "मङ्गल",
      "शनि",
      "बुध (Mercury)"
    ],
    answerIndex: 3,
    explanation: "बुध (Mercury) सूर्यको सबैभन्दा नजिक परिक्रमा गर्ने ग्रह हो।"
  },
  {
    id: "ast-102",
    question: "सौर्य प्रणालीको सबैभन्दा तातो ग्रह कुन हो?",
    options: [
      "शुक्र (Venus)",
      "बुध",
      "नेप्चुन",
      "मङ्गल"
    ],
    answerIndex: 0,
    explanation: "बाक्लो CO2 वायुमण्डल र तीव्र greenhouse प्रभावका कारण शुक्र सबैभन्दा तातो ग्रह मानिन्छ।"
  },
  {
    id: "ast-103",
    question: "सौर्य प्रणालीको सबैभन्दा ठूलो ग्रह कुन हो?",
    options: [
      "शनि",
      "बृहस्पति (Jupiter)",
      "अरुण",
      "पृथ्वी"
    ],
    answerIndex: 1,
    explanation: "बृहस्पति (Jupiter) पिण्ड र आकार दुवैमा सौर्य प्रणालीको सबैभन्दा ठूलो ग्रह हो।"
  },
  {
    id: "ast-104",
    question: "स्पष्ट देखिने वलय (rings) प्रणालीका लागि कुन ग्रह प्रसिद्ध छ?",
    options: [
      "बुध",
      "मङ्गल",
      "शनि (Saturn)",
      "पृथ्वी"
    ],
    answerIndex: 2,
    explanation: "शनि (Saturn) मा बरफ र चट्टानी कणले बनेको विस्तृत वलय प्रणाली छ।"
  },
  {
    id: "ast-105",
    question: "मङ्गल ग्रह (Mars) को रातो रङ मुख्यतः के कारण देखिन्छ?",
    options: [
      "तरल मिथेन",
      "तामाको धुलो",
      "ओजोन ग्यास",
      "आइरन अक्साइड (खिया)"
    ],
    answerIndex: 3,
    explanation: "मङ्गलको सतह र धुलोमा रहेको iron oxide ले यसलाई रातो रङ दिन्छ।"
  },
  {
    id: "ast-106",
    question: "मङ्गल ग्रहका दुई प्राकृतिक उपग्रह (moons) कुन हुन्?",
    options: [
      "फोबोस र डिमोस",
      "आइओ र युरोपा",
      "टाइटन र एन्सेलाडस",
      "ट्राइटन र प्रोटीअस"
    ],
    answerIndex: 0,
    explanation: "मङ्गलका साना उपग्रहहरू Phobos र Deimos हुन्।"
  },
  {
    id: "ast-107",
    question: "बृहस्पतिको सबैभन्दा ठूलो चन्द्रमा कुन हो?",
    options: [
      "टाइटन",
      "ग्यानिमेड (Ganymede)",
      "फोबोस",
      "डिमोस"
    ],
    answerIndex: 1,
    explanation: "Ganymede बृहस्पतिको मात्र होइन, सौर्य प्रणालीकै सबैभन्दा ठूलो उपग्रह हो (बुधभन्दा पनि ठूलो)।"
  },
  {
    id: "ast-108",
    question: "शनिको सबैभन्दा ठूलो उपग्रह कुन हो?",
    options: [
      "युरोपा",
      "डिमोस",
      "टाइटन (Titan)",
      "चारोन"
    ],
    answerIndex: 2,
    explanation: "Titan शनिको सबैभन्दा ठूलो उपग्रह हो र यसमा बाक्लो नाइट्रोजन वायुमण्डल छ।"
  },
  {
    id: "ast-109",
    question: "सूर्यबाट सबैभन्दा टाढा रहेको मुख्य ग्रह (major planet) कुन हो?",
    options: [
      "शनि",
      "बृहस्पति",
      "शुक्र",
      "नेप्चुन (Neptune)"
    ],
    answerIndex: 3,
    explanation: "आधुनिक आठ ग्रहको सूचीमा Neptune सूर्यबाट सबैभन्दा टाढा पर्छ।"
  },
  {
    id: "ast-110",
    question: "अरुण (Uranus) ग्रहको घूर्णन अक्ष कस्तो विशेषताले चिनिन्छ?",
    options: [
      "अत्यधिक झुकेको / छेउतिर",
      "लम्बवत् ०°",
      "स्थिर",
      "दुई ध्रुव मात्र"
    ],
    answerIndex: 0,
    explanation: "Uranus को अक्ष करिब ९८° झुकेको भएकाले यो कक्षमा गुडेझैँ देखिन्छ।"
  },
  {
    id: "ast-111",
    question: "मङ्गल र बृहस्पतिको कक्षबीच के पाइन्छ?",
    options: [
      "कुइपर बेल्ट",
      "क्षुद्रग्रह पेटी (Asteroid belt)",
      "ओर्ट क्लाउड",
      "म्याग्नेटोस्फियर"
    ],
    answerIndex: 1,
    explanation: "मुख्य क्षुद्रग्रह पेटी (main asteroid belt) मङ्गल र बृहस्पतिको कक्षबीच पर्छ।"
  },
  {
    id: "ast-112",
    question: "क्षुद्रग्रह पेटीको सबैभन्दा ठूलो पिण्ड (dwarf planet) कुन हो?",
    options: [
      "प्लुटो",
      "एरिड",
      "सेरेस (Ceres)",
      "हाउमिया"
    ],
    answerIndex: 2,
    explanation: "Ceres मुख्य क्षुद्रग्रह पेटीको सबैभन्दा ठूलो पिण्ड र बौना ग्रह (dwarf planet) हो।"
  },
  {
    id: "ast-113",
    question: "प्लुटो (Pluto) कुन क्षेत्रमा अवस्थित बौना ग्रह हो?",
    options: [
      "एस्टरोइड बेल्ट",
      "सूर्यको कोरोना",
      "भ्यान एलेन बेल्ट",
      "कुइपर बेल्ट (Kuiper belt)"
    ],
    answerIndex: 3,
    explanation: "Pluto नेप्चुनभन्दा पर रहेको Kuiper belt मा पर्छ।"
  },
  {
    id: "ast-114",
    question: "सूर्यको सबैभन्दा बाहिरी तातो वायुमण्डलीय तहलाई के भनिन्छ?",
    options: [
      "कोरोना (Corona)",
      "फोटोस्फियर",
      "क्रोमोस्फियर",
      "कन्भेक्टिभ कोर"
    ],
    answerIndex: 0,
    explanation: "सूर्यको बाहिरी प्लाज्मा वायुमण्डललाई Corona भनिन्छ।"
  },
  {
    id: "ast-115",
    question: "सूर्यबाट देखिने मुख्य उज्यालो सतहलाई के भनिन्छ?",
    options: [
      "कोरोना",
      "फोटोस्फियर (Photosphere)",
      "एक्सोस्फियर",
      "सोलार विन्ड"
    ],
    answerIndex: 1,
    explanation: "सूर्यको दृश्य प्रकाश उत्सर्जन गर्ने मुख्य सतहलाई photosphere भनिन्छ।"
  },
  {
    id: "ast-116",
    question: "सूर्यको सतहमा तुलनात्मक चिसो र गाढा देखिने चुम्बकीय क्षेत्र के हो?",
    options: [
      "सोलार फ्लेयर",
      "प्रोमिनेन्स",
      "सनस्पट (Sunspot)",
      "सोलार विन्ड"
    ],
    answerIndex: 2,
    explanation: "तीव्र चुम्बकीय क्षेत्रले संवहन रोक्दा वरपरभन्दा चिसो देखिने भाग sunspot हो।"
  },
  {
    id: "ast-117",
    question: "सूर्यमा ऊर्जा उत्पादन गर्ने मुख्य प्रक्रिया कुन हो?",
    options: [
      "न्यूक्लियर फिजन",
      "रासायनिक दहन",
      "रेडियोधर्मी क्षय",
      "न्यूक्लियर फ्युजन (Fusion)"
    ],
    answerIndex: 3,
    explanation: "सूर्यको कोरमा हाइड्रोजन मिलेर हिलियम बन्ने nuclear fusion बाट ऊर्जा निस्कन्छ।"
  },
  {
    id: "ast-118",
    question: "पृथ्वी र सूर्यबीचको औसत दूरीलाई के भनिन्छ?",
    options: [
      "१ एस्ट्रोनोमिकल युनिट (AU)",
      "१ प्रकाश वर्ष",
      "१ पार्सेक",
      "१० किमी"
    ],
    answerIndex: 0,
    explanation: "1 Astronomical Unit (AU) पृथ्वी र सूर्यबीचको औसत दूरी (करिब १.४९६ × १०⁸ किमी) हो।"
  },
  {
    id: "ast-119",
    question: "प्रकाशले एक वर्षमा पार गर्ने दूरीलाई के भनिन्छ?",
    options: [
      "सौर्य वर्ष",
      "प्रकाश वर्ष (Light-year)",
      "अवधि",
      "अल्बेडो"
    ],
    answerIndex: 1,
    explanation: "Light-year समयको एकाइ नभई प्रकाशले एक वर्षमा हिँड्ने दूरीको एकाइ हो।"
  },
  {
    id: "ast-120",
    question: "हाम्रो सौर्य प्रणाली कुन आकाशगङ्गा (galaxy) मा पर्छ?",
    options: [
      "एन्ड्रोमेडा",
      "ट्रायङ्गलम",
      "मिल्की वे (Milky Way)",
      "सोम्ब्रेरो"
    ],
    answerIndex: 2,
    explanation: "सूर्य र सौर्य प्रणाली Milky Way आकाशगङ्गामा अवस्थित छन्।"
  },
  {
    id: "ast-121",
    question: "मिल्की वेको सबैभन्दा नजिकको ठूलो सर्पिल आकाशगङ्गा कुन हो?",
    options: [
      "सिग्नस ए",
      "पर्सीअस",
      "भर्गो ए",
      "एन्ड्रोमेडा (M31)"
    ],
    answerIndex: 3,
    explanation: "Andromeda (M31) मिल्की वे नजिकको प्रमुख सर्पिल आकाशगङ्गा हो।"
  },
  {
    id: "ast-122",
    question: "पृथ्वी र चन्द्रमाबीचको दूरीमा सूर्य बीचमा पर्दा कुन ग्रहण लाग्छ?",
    options: [
      "चन्द्रग्रहण (Lunar eclipse)",
      "सूर्यग्रहण",
      "भूकम्प",
      "ज्वारभाटा मात्र"
    ],
    answerIndex: 0,
    explanation: "पृथ्वीको छाया चन्द्रमामा पर्दा lunar eclipse हुन्छ।"
  },
  {
    id: "ast-123",
    question: "सूर्य र पृथ्वीबीच चन्द्रमा आउँदा कुन ग्रहण देखिन्छ?",
    options: [
      "चन्द्रग्रहण",
      "सूर्यग्रहण (Solar eclipse)",
      "विषुव",
      "अयनान्त"
    ],
    answerIndex: 1,
    explanation: "चन्द्रमा सूर्य र पृथ्वीबीच पर्दा solar eclipse हुन्छ।"
  },
  {
    id: "ast-124",
    question: "चन्द्रमाको कक्ष पृथ्वीको कक्षसँग करिब कति डिग्री झुकेको छ?",
    options: [
      "करिब ०°",
      "करिब ४५°",
      "करिब ५.१°",
      "करिब ९०°"
    ],
    answerIndex: 2,
    explanation: "करिब ५.१° कक्षीय झुकावका कारण हरेक औँसी/पूर्णिमामा ग्रहण लाग्दैन।"
  },
  {
    id: "ast-125",
    question: "चन्द्रमाको जुन भाग सधैँ पृथ्वीतिर फर्किएको देखिन्छ, त्यसको कारण के हो?",
    options: [
      "चन्द्रमा नघुम्नु",
      "पृथ्वी स्थिर हुनु",
      "सूर्यको छाया",
      "टाइडल लकिङ (Tidal locking)"
    ],
    answerIndex: 3,
    explanation: "चन्द्रमाको घूर्णन र परिक्रमा अवधि बराबर भएकाले (tidal locking) एउटै अनुहार देखिन्छ।"
  },
  {
    id: "ast-126",
    question: "चन्द्रमाको सतहका अँध्यारा बासाल्टिक मैदानलाई के भनिन्छ?",
    options: [
      "मारिया (Maria)",
      "एटोल",
      "फियोर्ड",
      "कोरोना"
    ],
    answerIndex: 0,
    explanation: "चन्द्रमाका अँध्यारा लाभा-मैदानलाई Maria (समुद्र/मैदान) भनिन्छ।"
  },
  {
    id: "ast-127",
    question: "पुछ्रेतारा (Comet) सूर्य नजिक पुग्दा पुच्छर किन बन्छ?",
    options: [
      "चुम्बकीय क्रेन",
      "सौर्य ताप र सोलार विन्ड",
      "पृथ्वीको गुरुत्व",
      "चन्द्रमाको प्रकाश"
    ],
    answerIndex: 1,
    explanation: "सूर्य नजिक पुग्दा बरफ/ग्यास वाष्पीकरण भई coma र tail बन्छन्।"
  },
  {
    id: "ast-128",
    question: "पृथ्वीको वायुमण्डलमा प्रवेश गरी जल्ने सानो अन्तरिक्ष पिण्डलाई के भनिन्छ?",
    options: [
      "ग्रह",
      "ब्ल्याक होल",
      "उल्का (Meteor)",
      "क्वासार्"
    ],
    answerIndex: 2,
    explanation: "वायुमण्डलमा घर्षणले चम्किने वा जल्ने पिण्ड meteor (उल्का) हो।"
  },
  {
    id: "ast-129",
    question: "पृथ्वीको सतहमा खस्न सफल उल्कापिण्डको अवशेषलाई के भनिन्छ?",
    options: [
      "नेबुला",
      "पल्सर",
      "म्याग्नेटार",
      "उल्कापिण्ड (Meteorite)"
    ],
    answerIndex: 3,
    explanation: "पृथ्वीको सतहसम्म आइपुग्ने टुक्रालाई meteorite भनिन्छ।"
  },
  {
    id: "ast-130",
    question: "अन्तरिक्षमा ग्यास र धुलोको विशाल बादललाई के भनिन्छ?",
    options: [
      "नेबुला (Nebula)",
      "क्रेटर",
      "अल्बेडो",
      "ट्रपिक"
    ],
    answerIndex: 0,
    explanation: "तारा निर्माण वा ताराको अवशेषसँग जोडिएको अन्तरतारकीय ग्यास/धुलो बादल nebula हो।"
  },
  {
    id: "ast-131",
    question: "मुख्य अनुक्रम (Main Sequence) तारामा कोरको मुख्य इन्धन के हुन्छ?",
    options: [
      "फलाम",
      "हाइड्रोजन (Hydrogen)",
      "सिसा",
      "युरेनियम मात्र"
    ],
    answerIndex: 1,
    explanation: "Main sequence ताराहरूले कोरमा हाइड्रोजनलाई हिलियममा रूपान्तरण गर्छन्।"
  },
  {
    id: "ast-132",
    question: "सूर्यजस्तो मध्यम पिण्डको ताराको अन्त्यतिर कुन अवस्था आउन सक्छ?",
    options: [
      "म्याग्नेटार मात्र",
      "क्वासार् मात्र",
      "रेड जायन्ट र ह्वाइट ड्वार्फ",
      "क्षुद्रग्रह"
    ],
    answerIndex: 2,
    explanation: "सूर्यजस्ता तारा फुलेर red giant बनेपछि बाहिरी तह उडाई white dwarf बन्न सक्छन्।"
  },
  {
    id: "ast-133",
    question: "अत्यन्त धेरै पिण्ड भएको ताराको विस्फोटलाई के भनिन्छ?",
    options: [
      "सोलार इक्लिप्स",
      "लोएस",
      "मोरिन",
      "सुपरनोभा (Supernova)"
    ],
    answerIndex: 3,
    explanation: "विशाल ताराको अन्त्यतिर कोर ढल्दा हुने शक्तिशाली विस्फोट supernova हो।"
  },
  {
    id: "ast-134",
    question: "गुरुत्वाकर्षण यति बलियो हुने कि प्रकाशसमेत बाहिर निस्कन नसक्ने सीमा के हो?",
    options: [
      "इभेन्ट होराइजन (Event horizon)",
      "फोटोस्फियर",
      "इक्वेटर",
      "कार्मन लाइन"
    ],
    answerIndex: 0,
    explanation: "ब्ल्याक होल वरिपरिको बाहिर निस्कन नसकिने सीमा event horizon हो।"
  },
  {
    id: "ast-135",
    question: "तीव्र घुम्ने न्यूट्रोन तारा (neutron star) जसले नियमित विकिरण स्पन्दन देखाउँछ, त्यो के हो?",
    options: [
      "कल्मिनेसन",
      "पल्सर (Pulsar)",
      "एटोल",
      "स्टेपी"
    ],
    answerIndex: 1,
    explanation: "चुम्बकीय ध्रुवबाट बीम फाल्दै घुम्ने न्यूट्रोन तारालाई pulsar भनिन्छ।"
  },
  {
    id: "ast-136",
    question: "खगोलशास्त्रमा 'रेडशिफ्ट' (Redshift) ले सामान्यतः के जनाउँछ?",
    options: [
      "सूर्य चिसिनु",
      "ग्रहण लाग्नु",
      "टाढा जाँदै गरेको प्रकाशको तरङ्गदैर्ध्य वृद्धि",
      "बादल बढ्नु"
    ],
    answerIndex: 2,
    explanation: "स्रोत टाढा जाँदा (वा ब्रह्माण्ड विस्तार हुँदा) प्रकाशको तरङ्गदैर्ध्य लामो/रातोतिर shift देखिन्छ।"
  },
  {
    id: "ast-137",
    question: "ब्रह्माण्डको प्राचीन अवशेष विकिरण (CMB) को पूरा रूप के हो?",
    options: [
      "सेन्ट्रल माउन्टेन बेल्ट",
      "कोरोनाल मास बस्ट",
      "कार्बन मोनोअक्साइड",
      "कस्मिक माइक्रोवेभ ब्याकग्राउन्ड"
    ],
    answerIndex: 3,
    explanation: "Cosmic Microwave Background (CMB) प्रारम्भिक ब्रह्माण्डको तापीय अवशेष हो।"
  },
  {
    id: "ast-138",
    question: "पृथ्वीको सतहभन्दा कति उचाइलाई सामान्यतः 'कार्मन लाइन' (अन्तरिक्षको सीमा) मानिन्छ?",
    options: [
      "१०० किमी",
      "५ किमी",
      "१ किमी",
      "१०,००० किमी"
    ],
    answerIndex: 0,
    explanation: "समुद्री सतहबाट १०० किमी उचाइलाई Karman line को मानक सन्दर्भमा लिइन्छ।"
  },
  {
    id: "ast-139",
    question: "पृथ्वीको परिक्रमा गर्ने कृत्रिम उपग्रहलाई कक्षमा राख्न के सन्तुलन चाहिन्छ?",
    options: [
      "हावाको चाप",
      "गुरुत्वाकर्षण र कक्षीय गति",
      "समुद्री छाल",
      "चुम्बकीय कम्पास"
    ],
    answerIndex: 1,
    explanation: "उपग्रह पृथ्वीतिर खस्दै भए पनि पर्याप्त कक्षीय गतिले पृथ्वीको वक्रतासँगै घुमिरहन्छ।"
  },
  {
    id: "ast-140",
    question: "भूमध्यरेखामाथि करिब ३५,७८६ किमी उचाइमा पृथ्वीको घूर्णनसँग मिल्ने कक्ष के हो?",
    options: [
      "लो अर्थ अर्बिट (LEO)",
      "सोलार अर्बिट",
      "जियोस्टेशनरी / जियोसिन्क्रोनस",
      "चन्द्र कक्ष"
    ],
    answerIndex: 2,
    explanation: "Geostationary कक्षामा उपग्रहको कक्षीय अवधि करिब २४ घण्टा भई सतहको एक बिन्दुमाथि अडिगझैँ देखिन्छ।"
  },
  {
    id: "ast-141",
    question: "जेम्स वेब स्पेस टेलिस्कोप (JWST) मुख्यतः कुन तरङ्ग क्षेत्रमा अवलोकन गर्छ?",
    options: [
      "एक्स-रे मात्र",
      "गामा मात्र",
      "ध्वनि तरङ्ग",
      "इन्फ्रारेड (Infrared)"
    ],
    answerIndex: 3,
    explanation: "JWST मुख्यतः infrared खगोलशास्त्रका लागि डिजाइन गरिएको अन्तरिक्ष दूरबीन हो।"
  },
  {
    id: "ast-142",
    question: "गुरुत्वाकर्षणीय तरङ्ग (Gravitational waves) पत्ता लगाउने प्रसिद्ध वेधशाला कुन हो?",
    options: [
      "LIGO",
      "GPS",
      "SONAR",
      "RADAR"
    ],
    answerIndex: 0,
    explanation: "Laser Interferometer Gravitational-Wave Observatory (LIGO) ले गुरुत्वाकर्षणीय तरङ्ग मापन गर्छ।"
  },
  {
    id: "ast-143",
    question: "अन्य ताराको परिक्रमा गर्ने ग्रहलाई के भनिन्छ?",
    options: [
      "एस्टरोइड",
      "एक्सोप्लानेट (Exoplanet)",
      "कोमेट",
      "नेबुला"
    ],
    answerIndex: 1,
    explanation: "सूर्यबाहेक अन्य ताराको कक्षमा परिक्रमा गर्ने ग्रह exoplanet हो।"
  },
  {
    id: "ast-144",
    question: "ताराको सतहको तापक्रमले मुख्यतः कुन कुरा निर्धारण गर्छ?",
    options: [
      "पृथ्वीको ऋतु",
      "समुद्री ज्वारभाटा",
      "रङ र स्पेक्ट्रल वर्ग",
      "मरुभूमिको क्षेत्रफल"
    ],
    answerIndex: 2,
    explanation: "ताता तारा नीलो/सेतो र चिसो/कम तापका तारा सुन्तला/रातो रङतिर देखिन्छन्।"
  },
  {
    id: "ast-145",
    question: "आकाशीय पिण्डहरूको गति र कक्षबारे केप्लरका नियम (Kepler's laws) ले कस्तो कक्ष जनाउँछन्?",
    options: [
      "दीर्घवृत्ताकार (Elliptical)",
      "वर्गाकार",
      "त्रिकोणाकार",
      "सिधा रेखा मात्र"
    ],
    answerIndex: 0,
    explanation: "Kepler को पहिलो नियमअनुसार ग्रहहरू सूर्यलाई एक फोकसमा राखी elliptical कक्षमा घुम्छन्।"
  },
  {
    id: "ast-146",
    question: "सूर्यको सबैभन्दा नजिकको बिन्दुलाई के भनिन्छ?",
    options: [
      "एपेलियन",
      "पेरिहेलियन (Perihelion)",
      "पेरिजी",
      "एपोजी"
    ],
    answerIndex: 1,
    explanation: "सूर्यको नजिकको कक्षीय बिन्दु perihelion र टाढाको बिन्दु aphelion हो।"
  },
  {
    id: "ast-147",
    question: "पृथ्वीको सबैभन्दा नजिकको चन्द्रमाको कक्षीय बिन्दुलाई के भनिन्छ?",
    options: [
      "एपोजी",
      "पेरिहेलियन",
      "पेरिजी (Perigee)",
      "एपेलियन"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीको नजिकको बिन्दु perigee र टाढाको बिन्दु apogee हो।"
  },
  {
    id: "ast-148",
    question: "सौरमण्डलमा ठोस सतह नभएका (ग्यास/बरफप्रधान) बाहिरी ग्रहहरूमा कुन पर्छ?",
    options: [
      "बुध, शुक्र, पृथ्वी, मङ्गल",
      "सूर्य, चन्द्रमा, सेरेस",
      "प्लुटो, एरिड, मङ्गल",
      "बृहस्पति, शनि, अरुण, नेप्चुन"
    ],
    answerIndex: 3,
    explanation: "बृहस्पति र शनि ग्यास जायन्ट तथा अरुण र नेप्चुन आइस जायन्ट मानिन्छन्।"
  },
  {
    id: "ast-149",
    question: "पृथ्वीको वायुमण्डलमा उल्का जल्दा देखिने चमकदार रेखालाई के भनिन्छ?",
    options: [
      "शूटिङ स्टार / उल्का",
      "सुपरनोभा",
      "अरोरा",
      "एटोल"
    ],
    answerIndex: 0,
    explanation: "वायुमण्डलमा घर्षणले तातेर चम्किने सानो कणलाई shooting star वा meteor भनिन्छ।"
  },
  {
    id: "ast-150",
    question: "सौर्य आँधीका कण पृथ्वीको चुम्बकीय क्षेत्रसँग ठोक्किँदा ध्रुवनजिक देखिने प्रकाश के हो?",
    options: [
      "ग्रहण",
      "अरोरा (Aurora)",
      "मृगतृष्णा",
      "ज्वारभाटा"
    ],
    answerIndex: 1,
    explanation: "उच्च अक्षांशको वायुमण्डलमा आवेशित कणको अन्तरक्रियाबाट Aurora borealis/australis देखिन्छ।"
  },
  {
    id: "ast-151",
    question: "चन्द्रमाको कला (phases) परिवर्तन हुनुको मुख्य कारण के हो?",
    options: [
      "चन्द्रमाको रङ बदलिने",
      "पृथ्वीको छाया सधैँ पर्ने",
      "चन्द्रमाको कक्षीय स्थिति र सौर्य प्रकाश",
      "बादल ढाक्ने मात्र"
    ],
    answerIndex: 2,
    explanation: "चन्द्रमा पृथ्वी वरिपरि घुम्दा सूर्यको प्रकाश पर्ने र पृथ्वीबाट देखिने भागको कोण फेरिन्छ।"
  },
  {
    id: "ast-152",
    question: "चन्द्रमाको देखिने उज्यालो भाग बढ्दै जाने अवस्थालाई के भनिन्छ?",
    options: [
      "वेनिङ (Waning)",
      "इक्लिप्स",
      "पेरिजी",
      "व्याक्सिङ (Waxing)"
    ],
    answerIndex: 3,
    explanation: "औँसीपछि पूर्णिमातिर उज्यालो भाग बढ्दै जाने अवस्थालाई waxing भनिन्छ।"
  },
  {
    id: "ast-153",
    question: "पूर्णिमापछि चन्द्रमाको देखिने उज्यालो भाग घट्दै जाने अवस्थालाई के भनिन्छ?",
    options: [
      "वेनिङ (Waning)",
      "व्याक्सिङ (Waxing)",
      "सोलस्टिस",
      "अरोरा"
    ],
    answerIndex: 0,
    explanation: "पूर्णिमापछि औँसीतिर उज्यालो भाग घट्दै जाने अवस्थालाई waning भनिन्छ।"
  },
  {
    id: "ast-154",
    question: "सौर्य प्रणालीमा ठोस चट्टानी सतह भएका भित्री ग्रहहरू (terrestrial) मा कुन पर्छन्?",
    options: [
      "बृहस्पति, शनि, अरुण, नेप्चुन",
      "बुध, शुक्र, पृथ्वी, मङ्गल",
      "प्लुटो, एरिड, सेरेस",
      "सूर्य, चन्द्रमा, फोबोस"
    ],
    answerIndex: 1,
    explanation: "सूर्य नजिकका चार भित्री ग्रहहरू चट्टानी/धातुमय कोर भएका terrestrial planets हुन्।"
  },
  {
    id: "ast-155",
    question: "सौर्य प्रणालीमा सबैभन्दा लामो दिन (एक फन्को घुम्ने अवधि) कुन ग्रहको मानिन्छ?",
    options: [
      "बृहस्पति",
      "पृथ्वी",
      "शुक्र (Venus)",
      "मङ्गल"
    ],
    answerIndex: 2,
    explanation: "शुक्र अत्यन्त ढिलो (उल्टो दिशामा) आफ्नो अक्षमा घुम्छ, जसले गर्दा यसको sidereal day धेरै लामो हुन्छ।"
  },
  {
    id: "ast-156",
    question: "सौर्य प्रणालीमा सबैभन्दा छोटो दिन (तीव्र अक्षीय घुमाइ) कुन ग्रहको छ?",
    options: [
      "शुक्र",
      "पृथ्वी",
      "नेप्चुन",
      "बृहस्पति (Jupiter)"
    ],
    answerIndex: 3,
    explanation: "बृहस्पतिले करिब १० घण्टामै आफ्नो अक्षमा एक फन्को पूरा गर्छ।"
  },
  {
    id: "ast-157",
    question: "बृहस्पतिको प्रसिद्ध 'ग्रेट रेड स्पट' (Great Red Spot) के हो?",
    options: [
      "विशाल चक्रवाती आँधी",
      "ज्वालामुखी पहाड",
      "समुद्री खाडी",
      "चन्द्रमाको खाल्डो"
    ],
    answerIndex: 0,
    explanation: "Great Red Spot बृहस्पतिको वायुमण्डलमा लामो समयदेखि चलिरहेको उच्च-चापको आँधी हो।"
  },
  {
    id: "ast-158",
    question: "बृहस्पतिको कुन उपग्रहमा ज्वालामुखी सक्रियता पाइन्छ?",
    options: [
      "टाइटन",
      "आइओ (Io)",
      "डिमोस",
      "फोबोस"
    ],
    answerIndex: 1,
    explanation: "बृहस्पति र अन्य उपग्रहको गुरुत्वाकर्षण खिचाइ (tidal heating) ले Io मा ज्वालामुखी सक्रियता गराउँछ।"
  },
  {
    id: "ast-159",
    question: "बृहस्पतिको कुन हिउँ-आवरण भएको उपग्रहमा भूमिगत महासागर रहेको मानिन्छ?",
    options: [
      "मर्करी",
      "भेनुस",
      "युरोपा (Europa)",
      "नेप्चुन"
    ],
    answerIndex: 2,
    explanation: "Europa को बाक्लो बरफको पत्रमुनि तरल नुनिलो पानीको महासागर रहेको वैज्ञानिक अनुमान छ।"
  },
  {
    id: "ast-160",
    question: "शनिको कुन उपग्रहमा सतहमा तरल हाइड्रोकार्बन (मिथेन/इथेन) का तालहरू पाइन्छन्?",
    options: [
      "आइओ",
      "फोबोस",
      "सेरेस",
      "टाइटन (Titan)"
    ],
    answerIndex: 3,
    explanation: "Titan को सतहमा चिसो तापक्रममा तरल मिथेन र इथेनका ताल तथा नदी प्रणाली देखिन्छन्।"
  },
  {
    id: "ast-161",
    question: "नेप्चुनको सबैभन्दा ठूलो उपग्रह कुन हो?",
    options: [
      "ट्राइटन (Triton)",
      "टाइटन",
      "युरोपा",
      "ग्यानिमेड"
    ],
    answerIndex: 0,
    explanation: "Triton नेप्चुनको सबैभन्दा ठूलो उपग्रह हो र यसको कक्ष उल्टो (retrograde) दिशामा छ।"
  },
  {
    id: "ast-162",
    question: "सूर्यको केन्द्रबाट बाहिरतिर निरन्तर बग्ने आवेशित कणको धारालाई के भनिन्छ?",
    options: [
      "जेट स्ट्रिम",
      "सौर्य वायु (Solar wind)",
      "ट्रेड विन्ड",
      "सी ब्रिज"
    ],
    answerIndex: 1,
    explanation: "सूर्यको कोरोनाबाट निस्कने प्लाज्मा/आवेशित कणको प्रवाह solar wind हो।"
  },
  {
    id: "ast-163",
    question: "सौर्य वायुका कणबाट पृथ्वीको जीवन र उपग्रह जोगाउन कुन कवचले मद्दत गर्छ?",
    options: [
      "समुद्री नुन",
      "हिमाली ग्लेसियर",
      "चुम्बकीय क्षेत्र र वायुमण्डल",
      "मरुभूमि बालुवा"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीको magnetosphere र वायुमण्डलले सौर्य कण तथा उच्च-ऊर्जा विकिरणबाट सुरक्षा दिन्छन्।"
  },
  {
    id: "ast-164",
    question: "ह्याली पुछ्रेतारा (Halley's Comet) पृथ्वीबाट करिब कति वर्षको अन्तरमा देखिन्छ?",
    options: [
      "हरेक १ वर्ष",
      "हरेक ५०० वर्ष",
      "कहिले नदेखिने",
      "करिब ७५–७६ वर्ष"
    ],
    answerIndex: 3,
    explanation: "Halley's Comet को कक्षीय अवधि करिब ७५–७६ वर्षको हुन्छ।"
  },
  {
    id: "ast-165",
    question: "खगोलशास्त्रमा 'पार्सेक' (Parsec) के मापन गर्ने एकाइ हो?",
    options: [
      "खगोलीय दूरी",
      "ताराको तौल",
      "प्रकाशको गति",
      "चुम्बकीय शक्ति"
    ],
    answerIndex: 0,
    explanation: "Parsec एक खगोलीय दूरीको एकाइ हो (करिब ३.२६ प्रकाश वर्ष)।"
  },
  {
    id: "ast-166",
    question: "ताराको सतहको तापक्रम अनुसार स्पेक्ट्रल वर्ग (O, B, A, F, G, K, M) मा कुन तातो मानिन्छ?",
    options: [
      "M-टाइप",
      "O-टाइप",
      "K-टाइप",
      "सबै समान"
    ],
    answerIndex: 1,
    explanation: "O-टाइप ताराहरू अत्यन्त ताता र नीला हुन्छन्, जबकि M-टाइप तुलनात्मक रूपमा चिसो/राता हुन्छन्।"
  },
  {
    id: "ast-167",
    question: "हाम्रो सूर्य स्पेक्ट्रल वर्गीकरणमा कुन वर्गमा पर्छ?",
    options: [
      "O-टाइप",
      "M-टाइप",
      "G-टाइप (G2V)",
      "B-टाइप"
    ],
    answerIndex: 2,
    explanation: "सूर्य G2V मुख्य अनुक्रम (yellow dwarf) ताराका रूपमा वर्गीकृत छ।"
  },
  {
    id: "ast-168",
    question: "ताराको चमक र तापक्रम/स्पेक्ट्रमबीचको सम्बन्ध देखाउने प्रसिद्ध चित्र के हो?",
    options: [
      "भेन डाइग्राम",
      "पाई चार्ट",
      "कन्टुर नक्सा",
      "हर्ट्जस्प्रुङ–रसेल (H–R) डाइग्राम"
    ],
    answerIndex: 3,
    explanation: "Hertzsprung–Russell diagram ले ताराको चमक (luminosity) र तापक्रम/रङबीचको सम्बन्ध देखाउँछ।"
  },
  {
    id: "ast-169",
    question: "सूर्यको कोरबाट बाहिरतिर ऊर्जा पुग्ने क्रममा कोरपछिको तह कुन हो?",
    options: [
      "रेडिएटिभ जोन (Radiative zone)",
      "कोरोना",
      "आयनोस्फियर",
      "म्यान्टल"
    ],
    answerIndex: 0,
    explanation: "सूर्यको कोरपछि radiative zone र त्यसपछि convective zone पर्छ।"
  },
  {
    id: "ast-170",
    question: "सूर्यग्रहणमा सूर्यको डिस्क पूर्ण रूपमा नढाकी किनाराको रिङजस्तो देखिए के भनिन्छ?",
    options: [
      "पूर्ण चन्द्रग्रहण",
      "वलयाकार सूर्यग्रहण (Annular)",
      "आंशिक ग्रहण मात्र",
      "विषुव"
    ],
    answerIndex: 1,
    explanation: "चन्द्रमा पृथ्वीबाट टाढा हुँदा (apparent size सानो हुँदा) annular solar eclipse देखिन्छ।"
  },
  {
    id: "ast-171",
    question: "पृथ्वीको छायाको सबैभन्दा गाढा केन्द्रीय भागलाई के भनिन्छ?",
    options: [
      "पेनम्ब्रा",
      "कोरोना",
      "अम्ब्रा (Umbra)",
      "फोटोस्फियर"
    ],
    answerIndex: 2,
    explanation: "छायाको गाढा भित्री भाग umbra र आंशिक छायाको बाहिरी भाग penumbra हो।"
  },
  {
    id: "ast-172",
    question: "कुन खगोलीय पिण्डको गुरुत्वाकर्षण आफ्नै पिण्डलाई गोलाकार (hydrostatic equilibrium) बनाउन पर्याप्त हुन्छ?",
    options: [
      "सानो उल्का कण",
      "सौर्य हावा",
      "बादलको थोपा",
      "ग्रह र बौना ग्रह"
    ],
    answerIndex: 3,
    explanation: "ग्रह र dwarf planets आफ्नै गुरुत्वाकर्षणले लगभग गोलाकार आकारमा रहन्छन्।"
  },
  {
    id: "ast-173",
    question: "कुन पिण्डलाई सन् २००६ मा IAU ले ग्रहबाट 'बौना ग्रह' (dwarf planet) मा वर्गीकृत गर्यो?",
    options: [
      "प्लुटो (Pluto)",
      "मङ्गल",
      "नेप्चुन",
      "शुक्र"
    ],
    answerIndex: 0,
    explanation: "Pluto लाई सन् २००६ मा dwarf planet को श्रेणीमा राखियो।"
  },
  {
    id: "ast-174",
    question: "पृथ्वीको एक मात्र प्राकृतिक उपग्रह कुन हो?",
    options: [
      "टाइटन",
      "चन्द्रमा (Moon)",
      "फोबोस",
      "युरोपा"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको एक मात्र प्राकृतिक उपग्रह चन्द्रमा हो।"
  },
  {
    id: "ast-175",
    question: "चन्द्रमाको सतहमा गुरुत्वाकर्षण पृथ्वीको तुलनामा कति हुन्छ?",
    options: [
      "२ गुना",
      "बराबर",
      "करिब १/६ भाग",
      "०"
    ],
    answerIndex: 2,
    explanation: "चन्द्रमाको सतहमा गुरुत्वाकर्षण पृथ्वीको करिब छैटौँ भाग (~1.62 m/s²) हुन्छ।"
  },
  {
    id: "ast-176",
    question: "चन्द्रमामा वायुमण्डल लगभग नगन्य भएकाले त्यहाँ ध्वनि कसरी फैलिन्छ?",
    options: [
      "पृथ्वीभन्दा छिटो",
      "पानीमा झैँ",
      "ग्यासमा झैँ",
      "फैलिँदैन (माध्यम अभाव)"
    ],
    answerIndex: 3,
    explanation: "ध्वनि तरङ्ग फैलिन भौतिक माध्यम चाहिन्छ; लगभग शून्य वायुमण्डल भएको चन्द्रमामा हावाबाट ध्वनि फैलिँदैन।"
  },
  {
    id: "ast-177",
    question: "सूर्यको प्रकाश पृथ्वीमा आइपुग्न औसत कति समय लाग्छ?",
    options: [
      "करिब ८ मिनेट २० सेकेन्ड",
      "१ सेकेन्ड",
      "२४ घण्टा",
      "१ वर्ष"
    ],
    answerIndex: 0,
    explanation: "सूर्यबाट उत्सर्जित प्रकाश पृथ्वीमा पुग्न करिब ८ मिनेट २० सेकेन्ड लाग्छ।"
  },
  {
    id: "ast-178",
    question: "हाम्रो मिल्की वे आकाशगङ्गाको आकार सामान्यतः कस्तो मानिन्छ?",
    options: [
      "गोलाकार मात्र",
      "बार्ड स्पाइरल (Barred spiral)",
      "घनकार",
      "समतल डिस्क मात्र"
    ],
    answerIndex: 1,
    explanation: "Milky Way बीचमा बार संरचना भएको barred spiral galaxy हो।"
  },
  {
    id: "ast-179",
    question: "मिल्की वे आकाशगङ्गाको केन्द्रमा कुन प्रकारको पिण्ड रहेको मानिन्छ?",
    options: [
      "सानो क्षुद्रग्रह",
      "पुछ्रेतारा",
      "सुपरम्यासिभ ब्ल्याक होल (Sgr A*)",
      "चन्द्रमा"
    ],
    answerIndex: 2,
    explanation: "Milky Way को केन्द्रमा Sagittarius A* नामक सुपरम्यासिभ ब्ल्याक होल रहेको छ।"
  },
  {
    id: "ast-180",
    question: "ब्रह्माण्डको उत्पत्ति र विकाससम्बन्धी प्रमुख वैज्ञानिक मोडेल कुन हो?",
    options: [
      "प्लेट टेक्टोनिक्स",
      "जल चक्र",
      "कार्बन चक्र",
      "बिग ब्याङ (Big Bang)"
    ],
    answerIndex: 3,
    explanation: "Big Bang मोडेलले ब्रह्माण्ड तातो र घना अवस्थाबाट विस्तार हुँदै आएको व्याख्या गर्छ।"
  },
{
    id: "ast-181",
    question: "ब्रह्माण्डमा देखिने सामान्य पदार्थभन्दा बढी गुरुत्वाकर्षण प्रभाव देखाउने अदृश्य पदार्थ के हो?",
    options: [
      "सौर्य धुलो",
      "डार्क म्याटर (Dark matter)",
      "ओजोन ग्यास",
      "लाभा"
    ],
    answerIndex: 1,
    explanation: "Dark matter ले प्रकाशसँग प्रत्यक्ष अन्तरक्रिया गर्दैन तर गुरुत्वाकर्षण प्रभावबाट अनुमान गरिन्छ।"
  },
  {
    id: "ast-182",
    question: "ब्रह्माण्डको विस्तारको गति बढाउने मानिने ऊर्जा अवधारणालाई के भनिन्छ?",
    options: [
      "तापीय ऊर्जा",
      "गतिज ऊर्जा",
      "डार्क इनर्जी (Dark energy)",
      "रासायनिक ऊर्जा"
    ],
    answerIndex: 2,
    explanation: "ब्रह्माण्डको प्रवेगित विस्तार (accelerated expansion) व्याख्या गर्न dark energy अवधारणा प्रयोग हुन्छ।"
  },
  {
    id: "ast-183",
    question: "ताराको जन्म हुने घना ग्यास/धुलो क्षेत्रभित्र गुरुत्वले खुम्चने प्रक्रिया के हो?",
    options: [
      "वाष्पीकरण",
      "अवसादन",
      "फोटोसिन्थेसिस",
      "जीन्स कोल्याप्स (Jeans collapse)"
    ],
    answerIndex: 3,
    explanation: "आन्तरिक चापभन्दा गुरुत्वाकर्षण बल हाबी हुँदा ग्यास बादल खुम्चिएर तारा बन्ने सुरुवात हुन्छ।"
  },
  {
    id: "ast-184",
    question: "सुपरनोभापछि बन्ने अत्यन्त घना न्यूट्रोनबाट बनेको तारा के हो?",
    options: [
      "न्यूट्रोन तारा (Neutron star)",
      "लाल ग्रह",
      "सौर्य कलङ्क",
      "मरुभूमि"
    ],
    answerIndex: 0,
    explanation: "विशाल ताराको कोर खुम्चिँदा अत्यन्त उच्च घनत्वको neutron star बन्न सक्छ।"
  },
  {
    id: "ast-185",
    question: "अत्यन्त शक्तिशाली चुम्बकीय क्षेत्र भएको न्यूट्रोन तारालाई के भनिन्छ?",
    options: [
      "पुछ्रेतारा",
      "म्याग्नेटार (Magnetar)",
      "एटोल",
      "फियोर्ड"
    ],
    answerIndex: 1,
    explanation: "Magnetar अत्यन्त प्रबल चुम्बकीय क्षेत्र भएको न्यूट्रोन ताराको प्रकार हो।"
  },
  {
    id: "ast-186",
    question: "ताराको वरिपरि 'बासयोग्य क्षेत्र' (Habitable zone) भन्नाले के जनाइन्छ?",
    options: [
      "अत्यधिक तातो कोर",
      "शून्य गुरुत्व क्षेत्र",
      "तरल पानी रहन सक्ने तापक्रम क्षेत्र",
      "सूर्यको भित्री भाग"
    ],
    answerIndex: 2,
    explanation: "Circumstellar habitable zone मा ग्रहको सतहमा तरल पानी टिक्न सक्ने तापक्रम परिस्थिति सम्भव हुन्छ।"
  },
  {
    id: "ast-187",
    question: "एक्सोप्लानेट पत्ता लगाउन ताराको प्रकाशमा हुने नियमित घटबढ नाप्ने विधि के हो?",
    options: [
      "सिस्मोग्राफ विधि",
      "रेन गेज विधि",
      "कम्पास विधि",
      "ट्रान्जिट विधि (Transit method)"
    ],
    answerIndex: 3,
    explanation: "ग्रह ताराको अगाडिबाट पार हुँदा ताराको चमकमा आउने सानो गिरावट नापेर transit method ले ग्रह पत्ता लगाउँछ।"
  },
  {
    id: "ast-188",
    question: "ताराको गति/डप्लर विस्थापनबाट ग्रहको गुरुत्वाकर्षण तान्ने प्रभाव नाप्ने विधि के हो?",
    options: [
      "रेडियल भेलोसिटी (Radial velocity)",
      "अल्बेडो विधि",
      "आइसोबार विधि",
      "कार्स्ट विधि"
    ],
    answerIndex: 0,
    explanation: "Radial velocity विधिले ग्रहको गुरुत्वले तारामा पर्ने सानो डोलन (wobble) स्पेक्ट्रममार्फत मापन गर्छ।"
  },
  {
    id: "ast-189",
    question: "सूर्यको सबैभन्दा नजिकको तारा प्रणाली (सूर्यबाहेक) कुन हो?",
    options: [
      "सिरियस",
      "अल्फा सेन्टौरी / प्रोक्सिमा सेन्टौरी",
      "पोलारिस",
      "एन्ड्रोमेडा"
    ],
    answerIndex: 1,
    explanation: "Proxima Centauri (Alpha Centauri प्रणालीमा) सूर्यको सबैभन्दा नजिकको तारा हो।"
  },
  {
    id: "ast-190",
    question: "उत्तरी गोलार्धमा ध्रुव नजिक देखिने प्रसिद्ध तारा कुन हो?",
    options: [
      "सूर्य",
      "बृहस्पति",
      "ध्रुवतारा (Polaris)",
      "सेरेस"
    ],
    answerIndex: 2,
    explanation: "Polaris पृथ्वीको उत्तरी घूर्णन अक्षको दिशामा नजिक पर्ने भएकाले दिशा पत्ता लगाउन उपयोगी मानिन्छ।"
  },
  {
    id: "ast-191",
    question: "आकाशगङ्गामा ताराहरूको समूह वा तारामण्डललाई के भनिन्छ?",
    options: [
      "अल्बेडो",
      "मोरिन",
      "प्लेया",
      "कन्स्टेलेसन (Constellation)"
    ],
    answerIndex: 3,
    explanation: "पृथ्वीबाट हेर्दा आकाशीय गोलामा ताराहरूको पहिचानयोग्य समूह/क्षेत्रलाई constellation भनिन्छ।"
  },
  {
    id: "ast-192",
    question: "रकेटको गति बढाउन न्युटनको कुन सिद्धान्त मुख्यतः लागू हुन्छ?",
    options: [
      "क्रिया र प्रतिक्रिया (तेस्रो नियम)",
      "जडत्व मात्र",
      "ओजोन नियम",
      "लवणता नियम"
    ],
    answerIndex: 0,
    explanation: "रकेटले ग्यास पछाडि फाल्दा त्यसको प्रतिक्रिया बलले रकेटलाई अगाडि धकेल्छ।"
  },
  {
    id: "ast-193",
    question: "पृथ्वीको गुरुत्वाकर्षणबाट उम्किन आवश्यक न्यूनतम गतिलाई के भनिन्छ?",
    options: [
      "हावाको गति",
      "पलायन वेग (Escape velocity)",
      "ध्वनि गति",
      "ज्वारभाटा गति"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको सतहबाट प्रतिरोध नमानी गुरुत्व बन्धन पार गर्न चाहिने वेग escape velocity हो।"
  },
  {
    id: "ast-194",
    question: "अन्तरिक्ष यानमा भारहीनता (weightlessness) को अनुभव मुख्यतः किन हुन्छ?",
    options: [
      "गुरुत्व शून्य भएर मात्र",
      "हावा धेरै भएर",
      "निरन्तर मुक्त पतन / कक्षीय गति",
      "चिसो भएर"
    ],
    answerIndex: 2,
    explanation: "कक्षमा रहेको यान र यात्री सँगै पृथ्वीतिर खसिरहे पनि तेर्सो गतिले पृथ्वी छुँदैनन् (free fall) र भारहीनता महसुस हुन्छ।"
  },
  {
    id: "ast-195",
    question: "अन्तर्राष्ट्रिय अन्तरिक्ष स्टेशन (ISS) सामान्यतः कुन कक्षमा परिक्रमा गर्छ?",
    options: [
      "जियोस्टेशनरी अर्बिट",
      "सूर्यको कोरोना",
      "चन्द्रमाको सतह",
      "लो अर्थ अर्बिट (LEO)"
    ],
    answerIndex: 3,
    explanation: "ISS पृथ्वीको सतहबाट करिब ४०० किमी आसपासको Low Earth Orbit (LEO) मा घुम्छ।"
  },
  {
    id: "ast-196",
    question: "चन्द्रमामा पहिलो मानव अवतरण कुन अन्तरिक्ष अभियान (Apollo) ले गरेको थियो?",
    options: [
      "अपोलो ११ (Apollo 11)",
      "अपोलो १",
      "स्पुतनिक १",
      "भोयाजर १"
    ],
    answerIndex: 0,
    explanation: "सन् १९६९ मा Apollo 11 मिसनमार्फत पहिलो पटक मानिस चन्द्रमाको सतहमा उत्रिएको थियो।"
  },
  {
    id: "ast-197",
    question: "पृथ्वीबाट प्रक्षेपित पहिलो कृत्रिम उपग्रह कुन थियो?",
    options: [
      "हबल",
      "स्पुतनिक १ (Sputnik 1)",
      "जेम्स वेब",
      "जुनो"
    ],
    answerIndex: 1,
    explanation: "सन् १९५७ मा प्रक्षेपित Sputnik 1 पृथ्वीको कक्षमा पुगेको पहिलो कृत्रिम उपग्रह थियो।"
  },
  {
    id: "ast-198",
    question: "अन्तरिक्षमा पठाइएको प्रसिद्ध अप्टिकल/अल्ट्राभायोलेट दूरबीन कुन हो?",
    options: [
      "सिस्मोग्राफ",
      "रेन गेज",
      "हबल स्पेस टेलिस्कोप",
      "ब्यारोमिटर"
    ],
    answerIndex: 2,
    explanation: "Hubble Space Telescope सन् १९९० मा प्रक्षेपित प्रमुख अन्तरिक्ष दूरबीन हो।"
  },
  {
    id: "ast-199",
    question: "चन्द्रमाको कक्षीय अवधि (पृथ्वी वरिपरि एक फन्को) करिब कति दिनको हुन्छ?",
    options: [
      "१ दिन",
      "३६५ दिन",
      "१०० वर्ष",
      "करिब २७.३ दिन (Sidereal)"
    ],
    answerIndex: 3,
    explanation: "ताराको सन्दर्भमा चन्द्रमाको कक्षीय अवधि करिब २७.३ दिन र कलाको चक्र (synodic) करिब २९.५ दिन हुन्छ।"
  },
  {
    id: "ast-200",
    question: "मङ्गल ग्रहमा पुगेको नासाको प्रसिद्ध रोभरमध्ये कुन पर्छ?",
    options: [
      "क्युरियोसिटी / पर्सिभिरेन्स",
      "हबल",
      "स्पुतनिक",
      "आइओ"
    ],
    answerIndex: 0,
    explanation: "Curiosity र Perseverance मङ्गल ग्रहको सतह अनुसन्धान गर्ने रोभरहरू हुन्।"
  },

  {
    id: "ast-201",
    question: "पृथ्वीको घूर्णन अक्षको झुकाव (axial obliquity) ले कुन खगोलीय अवधारणालाई प्रत्यक्ष असर गर्छ?",
    options: [
      "ऋतु परिवर्तन र सूर्यको मध्याह्न उचाइ",
      "प्रकाशको निर्वात गति",
      "ताराको स्पेक्ट्रल वर्ग",
      "ब्ल्याक होलको इभेन्ट होराइजन"
    ],
    answerIndex: 0,
    explanation: "पृथ्वीको करिब २३.४° झुकावले वर्षभरि सौर्य किरण पर्ने कोण र दिन-रातको लम्बाइमा ऋतुअनुसार परिवर्तन ल्याउँछ।"
  },
  {
    id: "ast-202",
    question: "पृथ्वीको कक्षमा सूर्यको सबैभन्दा टाढाको बिन्दुलाई के भनिन्छ?",
    options: [
      "पेरिहेलियन",
      "एपेलियन (Aphelion)",
      "पेरिजी",
      "एपोजी"
    ],
    answerIndex: 1,
    explanation: "सूर्यको सबैभन्दा नजिकको बिन्दु perihelion र सबैभन्दा टाढाको बिन्दु aphelion हो।"
  },
  {
    id: "ast-203",
    question: "पृथ्वीको कक्षमा चन्द्रमाको सबैभन्दा टाढाको बिन्दुलाई के भनिन्छ?",
    options: [
      "पेरिजी",
      "पेरिहेलियन",
      "एपोजी (Apogee)",
      "एपेलियन"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीको सबैभन्दा नजिकको चन्द्र-बिन्दु perigee र सबैभन्दा टाढाको बिन्दु apogee हो।"
  },
  {
    id: "ast-204",
    question: "खगोलशास्त्रमा 'अल्बेडो' (Albedo) ले के जनाउँछ?",
    options: [
      "कक्षीय झुकाव कोण",
      "ताराको आन्तरिक तापक्रम",
      "सौर्य हावाको गति",
      "सतहले परावर्तन गर्ने प्रकाशको अनुपात"
    ],
    answerIndex: 3,
    explanation: "Albedo ले कुनै ग्रह, चन्द्रमा वा पिण्डको सतहले आपतित प्रकाश कति प्रतिशत परावर्तन गर्छ भन्ने जनाउँछ।"
  },
  {
    id: "ast-205",
    question: "सौर्य प्रणालीका ग्रहहरूमध्ये कुन ग्रहको घनत्व पानीभन्दा कम मानिन्छ?",
    options: [
      "शनि (Saturn)",
      "बुध",
      "पृथ्वी",
      "मङ्गल"
    ],
    answerIndex: 0,
    explanation: "हाइड्रोजन र हिलियमप्रधान ग्यास जायन्ट भएकाले शनि को औसत घनत्व (~0.69 g/cm³) तरल पानीभन्दा कम छ।"
  },
  {
    id: "ast-206",
    question: "सौर्य प्रणालीका ग्रहहरूमध्ये सबैभन्दा बाक्लो र उच्च-चापको CO2 वायुमण्डल कुन ग्रहमा छ?",
    options: [
      "मङ्गल",
      "शुक्र (Venus)",
      "अरुण",
      "बुध"
    ],
    answerIndex: 1,
    explanation: "शुक्र को वायुमण्डल मुख्यतया CO2 बाट बनेको छ र सतहमा पृथ्वीको करिब ९० गुणाभन्दा बढी चाप हुन्छ।"
  },
  {
    id: "ast-207",
    question: "सौर्य प्रणालीको सबैभन्दा सानो (आठ मुख्य ग्रहमध्ये) ग्रह कुन हो?",
    options: [
      "मङ्गल",
      "शुक्र",
      "बुध (Mercury)",
      "नेप्चुन"
    ],
    answerIndex: 2,
    explanation: "आठ मुख्य ग्रहमध्ये बुध (Mercury) आकार र पिण्ड दुवैमा सबैभन्दा सानो छ।"
  },
  {
    id: "ast-208",
    question: "मङ्गल ग्रहको सबैभन्दा अग्लो ज्वालामुखी पर्वत कुन हो?",
    options: [
      "माउन्ट एभरेस्ट",
      "म्याक्सवेल मोन्टेस",
      "कल्भेरिस",
      "ओलम्पस मोन्स (Olympus Mons)"
    ],
    answerIndex: 3,
    explanation: "Olympus Mons मङ्गलको विशाल shield volcano हो र सौर्य प्रणालीकै सबैभन्दा अग्लो ज्ञात ज्वालामुखी हो।"
  },
  {
    id: "ast-209",
    question: "बृहस्पतिका चार ठूला चन्द्रमालाई सामूहिक रूपमा के भनिन्छ?",
    options: [
      "ग्यालिलियन चन्द्रमा (Galilean moons)",
      "आर्टेमिस चन्द्रमा",
      "ट्रोजन चन्द्रमा",
      "शेफर्ड चन्द्रमा"
    ],
    answerIndex: 0,
    explanation: "सन् १६१० मा ग्यालिलियोले अवलोकन गरेका Io, Europa, Ganymede, र Callisto लाई Galilean moons भनिन्छ।"
  },
  {
    id: "ast-210",
    question: "शनिको कुन बरफिला उपग्रहमा दक्षिणी ध्रुवनजिकबाट पानीको वाष्प/बरफका फाउन्टेन (plumes) निस्किएको पाइन्छ?",
    options: [
      "फोबोस",
      "एन्सेलाडस (Enceladus)",
      "आइओ",
      "डिमोस"
    ],
    answerIndex: 1,
    explanation: "Enceladus को बरफको पत्रमुनि तरल महासागर रहेको र त्यहाँबाट cryo-volcanic plumes निस्कने Cassini मिसनले पत्ता लगायो।"
  },
  {
    id: "ast-211",
    question: "सूर्यको फोटोस्फियर र कोरोनाबीचको पातलो वायुमण्डलीय तहलाई के भनिन्छ?",
    options: [
      "कोर",
      "रेडिएटिभ जोन",
      "क्रोमोस्फियर (Chromosphere)",
      "म्याग्नेटोपाज"
    ],
    answerIndex: 2,
    explanation: "Chromosphere फोटोस्फियरभन्दा माथि र कोरोनाभन्दा तल रहने सौर्य वायुमण्डलको तह हो।"
  },
  {
    id: "ast-212",
    question: "सूर्यको सतहमा चुम्बकीय ऊर्जा अचानक मुक्त हुँदा हुने तीव्र विकिरण विस्फोट के हो?",
    options: [
      "सोलार इक्लिप्स",
      "सनस्पट",
      "सोलार विन्ड",
      "सोलार फ्लेयर (Solar flare)"
    ],
    answerIndex: 3,
    explanation: "Solar flare मा चुम्बकीय पुनर्संयोजन (magnetic reconnection) बाट एक्स-रे, अल्ट्राभायोलेट र अन्य विकिरण तीव्र रूपमा निस्कन्छन्।"
  },
  {
    id: "ast-213",
    question: "सूर्यको कोरोनाबाट करोडौँ टन चुम्बकीय प्लाज्मा अन्तरिक्षमा हुत्तिने घटनालाई के भनिन्छ?",
    options: [
      "कोरोनाल मास इजेक्सन (CME)",
      "लुनार इक्लिप्स",
      "पेरिजी",
      "सोलार कन्स्ट्यान्ट"
    ],
    answerIndex: 0,
    explanation: "Coronal Mass Ejection (CME) ले विशाल magnetized plasma बादल अन्तरिक्षमा फाल्छ।"
  },
  {
    id: "ast-214",
    question: "सूर्यको करिब ११ वर्षको चुम्बकीय गतिविधि चक्रलाई के भनिन्छ?",
    options: [
      "सिडेरियल चक्र",
      "सोलार साइकल (Solar cycle)",
      "प्रीसेसन चक्र",
      "स्यारोस चक्र"
    ],
    answerIndex: 1,
    explanation: "सनस्पट, फ्लेयर र चुम्बकीय ध्रुव उल्टिने प्रक्रिया करिब ११ वर्षको solar cycle सँग जोडिएको छ।"
  },
  {
    id: "ast-215",
    question: "ग्रहण लाग्ने समयको भविष्यवाणी गर्न प्राचीन कालदेखि प्रयोग हुने करिब १८ वर्ष ११ दिनको चक्र के हो?",
    options: [
      "हबल चक्र",
      "केप्लर चक्र",
      "स्यारोस चक्र (Saros cycle)",
      "ओर्ट चक्र"
    ],
    answerIndex: 2,
    explanation: "Saros cycle करिब १८ वर्ष ११ दिन (~२२३ synodic महिना) को हुन्छ र यसपछि उस्तै सूर्य/चन्द्र ग्रहण दोहोरिने क्रम देखिन्छ।"
  },
  {
    id: "ast-216",
    question: "पृथ्वीको घूर्णन अक्ष लट्टाईझैँ बिस्तारै घुम्ने (करिब २६,००० वर्षको) गतिलाई के भनिन्छ?",
    options: [
      "एक्लिप्स",
      "इक्विनक्स",
      "सोलस्टिस",
      "अक्षीय प्रीसेसन (Axial precession)"
    ],
    answerIndex: 3,
    explanation: "सूर्य र चन्द्रमाको गुरुत्वाकर्षण बलले पृथ्वीको घूर्णन अक्षलाई बिस्तारै शङ्कु आकारमा घुमाउँछ, जसलाई precession भनिन्छ।"
  },
  {
    id: "ast-217",
    question: "ताराको दूरी नाप्न पृथ्वीको कक्षको दुई विपरीत बिन्दुबाट देखिने कोण परिवर्तन के हो?",
    options: [
      "स्टेलर प्यारल्याक्स (Stellar parallax)",
      "रेडशिफ्ट",
      "अल्बेडो",
      "एक्लिप्सन"
    ],
    answerIndex: 0,
    explanation: "पृथ्वी सूर्य वरिपरि घुम्दा नजिकका ताराहरूको पृष्ठभूमि सापेक्ष स्थितिमा देखिने कोण परिवर्तन parallax हो।"
  },
  {
    id: "ast-218",
    question: "पृथ्वीबाट हेर्दा ताराको देखिने चमक (brightness) लाई के भनिन्छ?",
    options: [
      "एब्सोल्युट म्याग्निच्युड",
      "एपेरेन्ट म्याग्निच्युड (Apparent magnitude)",
      "बोलोमेट्रिक लुमिनोसिटी",
      "रेडियल भेलोसिटी"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीबाट अवलोकन गर्दा देखिने चमक apparent magnitude हो, जबकि १० पार्सेक दूरीमा मानकीकृत चमक absolute magnitude हो।"
  },
  {
    id: "ast-219",
    question: "सेतो ड्वार्फ (White dwarf) तारालाई गुरुत्वाकर्षणले थप खुम्चिनबाट रोक्ने सीमा पिण्ड के हो?",
    options: [
      "हबल सीमा",
      "कार्मन सीमा",
      "चन्द्रशेखर सीमा (Chandrasekhar limit)",
      "रोश सीमा"
    ],
    answerIndex: 2,
    explanation: "इलेक्ट्रोन degeneracy pressure ले धान्न सक्ने अधिकतम पिण्ड (करिब १.४४ सौर्य पिण्ड) लाई Chandrasekhar limit भनिन्छ।"
  },
  {
    id: "ast-220",
    question: "कुनै उपग्रह वा सानो पिण्ड ठूलो पिण्डको गुरुत्वाकर्षणले टुक्रिन सक्ने न्यूनतम कक्षीय दूरी के हो?",
    options: [
      "स्क्वार्त्जशिल्ड त्रिज्या",
      "एस्ट्रोनोमिकल युनिट",
      "जीन्स लम्बाइ",
      "रोश सीमा (Roche limit)"
    ],
    answerIndex: 3,
    explanation: "Roche limit भित्र tidal बलले पिण्डको आफ्नै गुरुत्वभन्दा बढी खिचाइ पैदा गर्न सक्छ (जसले वलय बन्न सघाउँछ)।"
  },
  {
    id: "ast-221",
    question: "मिल्की वे आकाशगङ्गाको डिस्क र केन्द्रीय बल्जलाई घेरेर रहेको विशाल गोलाकार क्षेत्र के हो?",
    options: [
      "ग्यालेक्टिक हेलो (Galactic halo)",
      "फोटोस्फियर",
      "ट्रपिक जोन",
      "ओर्ट क्लाउड"
    ],
    answerIndex: 0,
    explanation: "Galactic halo मा globular clusters, पुराना ताराहरू र डार्क म्याटर वितरण फैलिएको हुन्छ।"
  },
  {
    id: "ast-222",
    question: "हजारौँ ताराहरू गुरुत्वाकर्षणले कसिलो गोलाकार समूहमा बाँधिएको संरचना के हो?",
    options: [
      "ओपन क्लस्टर",
      "ग्लोबुलर क्लस्टर (Globular cluster)",
      "एस्टरोइड बेल्ट",
      "प्लेनेटरी नेबुला"
    ],
    answerIndex: 1,
    explanation: "Globular clusters मा पुराना ताराहरूको घना गोलाकार समूह हुन्छ, जुन आकाशगङ्गाको halo मा पाइन्छन्।"
  },
  {
    id: "ast-223",
    question: "अत्यन्त चम्किलो र टाढा रहेको सक्रिय आकाशगङ्गा केन्द्र (AGN) को एक प्रकार के हो?",
    options: [
      "एस्टरोइड",
      "कोमेट",
      "क्वासार् (Quasar)",
      "सनस्पट"
    ],
    answerIndex: 2,
    explanation: "Quasar भनेको supermassive black hole मा पदार्थ खस्दा अत्यन्त तीव्र ऊर्जा उत्सर्जन गर्ने सक्रिय आकाशगङ्गा केन्द्र हो।"
  },
  {
    id: "ast-224",
    question: "सक्रिय आकाशगङ्गा केन्द्रबाट विपरीत दिशामा निस्कने उच्च-गतिका प्लाज्मा धारा के हुन्?",
    options: [
      "ज्वारभाटा",
      "सोलार विन्ड",
      "ट्रेड विन्ड",
      "एस्ट्रोफिजिकल जेट्स (Relativistic jets)"
    ],
    answerIndex: 3,
    explanation: "ब्ल्याक होल वरिपरिको accretion disk र चुम्बकीय क्षेत्रबाट उच्च गतिमा प्लाज्मा जेट्स बाहिर निस्कन सक्छन्।"
  },
  {
    id: "ast-225",
    question: "केप्लरको दोस्रो नियम (Equal areas in equal times) कुन भौतिक संरक्षणसँग सम्बन्धित छ?",
    options: [
      "कोणीय संवेग संरक्षण (Angular momentum)",
      "विद्युत आवेश संरक्षण",
      "तापगतिको शून्य नियम",
      "प्रकाशको परावर्तन"
    ],
    answerIndex: 0,
    explanation: "केन्द्रीय गुरुत्वाकर्षण बलमा angular momentum संरक्षित रहने भएकाले ग्रह सूर्य नजिक छिटो र टाढा ढिलो घुम्छ।"
  },
  {
    id: "ast-226",
    question: "सूर्यको परिक्रमा गर्ने दीर्घवृत्ताकार कक्षको आधा लामो अक्षलाई के भनिन्छ?",
    options: [
      "इन्ट्रिसिटी",
      "सेमी-मेजर एक्सिस (Semi-major axis)",
      "इन्क्लिनेसन",
      "पेरीहेलियन"
    ],
    answerIndex: 1,
    explanation: "दीर्घवृत्तको सबैभन्दा लामो व्यासको आधा भागलाई semi-major axis भनिन्छ, जसले औसत कक्षीय दूरी जनाउँछ।"
  },
  {
    id: "ast-227",
    question: "कुनै कक्ष कति वृत्ताकार वा चेप्टो छ भन्ने नाप्ने गणितीय मान के हो?",
    options: [
      "म्याग्निच्युड",
      "अल्बेडो",
      "इन्ट्रिसिटी (Orbital eccentricity)",
      "प्यारल्याक्स"
    ],
    answerIndex: 2,
    explanation: "Eccentricity 0 भए पूर्ण वृत्ताकार र 0 र 1 बीच भए दीर्घवृत्ताकार कक्ष जनाउँछ।"
  },
  {
    id: "ast-228",
    question: "ग्रहको कक्षमा बृहस्पतिको अग्रभाग वा पछिल्तिर करिब ६०° कोणमा रहने क्षुद्रग्रह समूह के हो?",
    options: [
      "ओर्ट पुछ्रेतारा",
      "आर्टेमिस पिण्ड",
      "ह्याली समूह",
      "ट्रोजन क्षुद्रग्रह (Trojan asteroids)"
    ],
    answerIndex: 3,
    explanation: "Trojan asteroids ग्रह र सूर्यको L4 र L5 Lagrange बिन्दु वरपर स्थिर कक्षमा रहन्छन्।"
  },
  {
    id: "ast-229",
    question: "खगोलशास्त्रमा 'ट्रान्जिट' (Transit) भन्नाले के बुझिन्छ?",
    options: [
      "कुनै सानो पिण्ड ठूलो पिण्डको अगाडिबाट पार हुनु",
      "तारा विस्फोट हुनु",
      "चन्द्रमा हराउनु",
      "आकाशगङ्गा ठोक्किनु"
    ],
    answerIndex: 0,
    explanation: "जस्तै ग्रह ताराको अगाडिबाट वा बुध/शुक्र सूर्यको अगाडिबाट पार हुँदा देखिने अवस्थालाई transit भनिन्छ।"
  },
  {
    id: "ast-230",
    question: "ग्रह वा चन्द्रमाको पछाडि अर्को खगोलीय पिण्ड छोपिनुलाई के भनिन्छ?",
    options: [
      "ट्रान्जिट",
      "अकल्टेसन (Occultation)",
      "इक्विनक्स",
      "पेरिजी"
    ],
    answerIndex: 1,
    explanation: "अगाडिको पिण्ड ठूलो भई पछाडिको तारा वा ग्रहलाई ढाक्ने अवस्थालाई occultation भनिन्छ।"
  },
  {
    id: "ast-231",
    question: "सूर्यको प्रकाश पृथ्वीको वायुमण्डलमा छरिँदा आकाश नीलो देखिने प्रक्रिया के हो?",
    options: [
      "डप्लर प्रभाव",
      "न्यूक्लियर फ्युजन",
      "रेले स्क्याटरिङ (Rayleigh scattering)",
      "ग्रेभिटेसनल लेन्सिङ"
    ],
    answerIndex: 2,
    explanation: "छोटो तरङ्गदैर्ध्यको नीलो प्रकाश वायुमण्डलका अणुहरूबाट अन्य रङभन्दा बढी छरिने भएकाले आकाश नीलो देखिन्छ।"
  },
  {
    id: "ast-232",
    question: "सूर्योदय र सूर्यास्तका बेला क्षितिज नजिक सूर्य रातो देखिनुको मुख्य कारण के हो?",
    options: [
      "सूर्यको कोर चिसिनु",
      "पृथ्वी घुम्न रोकिनु",
      "चन्द्रमाको छाया पर्नु",
      "प्रकाशले बाक्लो वायुमण्डल पार गर्दा नीलो प्रकाश बढी छरिनु"
    ],
    answerIndex: 3,
    explanation: "क्षितिजमा प्रकाशले लामो वायुमण्डलीय बाटो तय गर्दा छोटो तरङ्ग छरिन्छन् र लामो रातो/सुन्तला तरङ्ग बढी पुग्छन्।"
  },
  {
    id: "ast-233",
    question: "नेपालको समय (NPT) ग्रीनविच मानक समय (UTC/GMT) भन्दा कति घण्टा अगाडि छ?",
    options: [
      "+५ घण्टा ४५ मिनेट",
      "+५ घण्टा",
      "-५ घण्टा ४५ मिनेट",
      "+६ घण्टा"
    ],
    answerIndex: 0,
    explanation: "नेपाल प्रमाणिक समय (UTC+05:45) ग्रीनविच समयभन्दा ५ घण्टा ४५ मिनेट अगाडि छ।"
  },
  {
    id: "ast-234",
    question: "सौर्य घडी (Sundial) ले समय मापन गर्न मुख्यतः के प्रयोग गर्छ?",
    options: [
      "रेडियो तरङ्ग",
      "सूर्यको प्रकाशबाट बन्ने छायाको दिशा र कोण",
      "चुम्बकीय ध्रुव",
      "चन्द्रमाको कला"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको घूर्णनसँगै सूर्यको आभासी स्थिति बदलिँदा gnomon को छायाको कोण फेरिन्छ, जसबाट समय अनुमान गरिन्छ।"
  },
  {
    id: "ast-235",
    question: "दूरबीनको लेन्स वा ऐनामा प्रकाश फरक तरङ्गदैर्ध्यमा फरक बिन्दुमा केन्द्रित हुने दोष के हो?",
    options: [
      "टाइडल लकिङ",
      "रेडशिफ्ट",
      "क्रोम्याटिक एबेरेसन (Chromatic aberration)",
      "प्यारल्याक्स"
    ],
    answerIndex: 2,
    explanation: "लेन्समा अपवर्तन रङअनुसार फरक हुँदा फरक रङको फोकस फरक ठाउँमा पर्ने दोष chromatic aberration हो।"
  },
  {
    id: "ast-236",
    question: "धेरै रेडियो दूरबीनको डाटालाई समय-सिङ्क्रोनाइज गरी विशाल दूरबीनजस्तै काम गराउने प्रविधि के हो?",
    options: [
      "फोटोमेट्री",
      "कोरोनोग्राफी",
      "स्पेक्ट्रोस्कोपी",
      "रेडियो इन्टरफेरोमेट्री (VLBI)"
    ],
    answerIndex: 3,
    explanation: "Very-Long-Baseline Interferometry (VLBI) ले टाढाका रेडियो एन्टेना जोडेर अत्यन्त उच्च angular resolution दिन्छ।"
  },
  {
    id: "ast-237",
    question: "चम्किलो ताराको प्रकाश छोपेर वरपरका मधुरो ग्रह वा कोरोना हेर्न दूरबीनमा प्रयोग गरिने यन्त्र के हो?",
    options: [
      "कोरोनोग्राफ (Coronagraph)",
      "सिस्मोग्राफ",
      "अल्बेडोमिटर",
      "ब्यारोमिटर"
    ],
    answerIndex: 0,
    explanation: "Coronagraph ले केन्द्रीय उज्यालो स्रोतको प्रत्यक्ष प्रकाश रोकेर वरपरको मधुरो संरचना देख्न मद्दत गर्छ।"
  },
  {
    id: "ast-238",
    question: "खगोलशास्त्रमा 'स्पेक्ट्रल लाइन' (Absorption वा Emission) ले ताराको के देखाउँछ?",
    options: [
      "ताराको उमेर मात्र",
      "रासायनिक तत्व, तापक्रम र गतिको जानकारी",
      "ग्रहको संख्या",
      "उपग्रहको आकार"
    ],
    answerIndex: 1,
    explanation: "विभिन्न रासायनिक तत्वले निश्चित तरङ्गदैर्ध्यमा प्रकाश सोस्ने वा उत्सर्जन गर्ने भएकाले स्पेक्ट्रमबाट तत्व र अवस्था थाहा पाइन्छ।"
  },
  {
    id: "ast-239",
    question: "ताराको स्पेक्ट्रममा रातोतिर हुने 'ब्लूशिफ्ट' को विपरीत अवस्था के हो?",
    options: [
      "प्यारल्याक्स",
      "अकल्टेसन",
      "रेडशिफ्ट (Redshift)",
      "अल्बेडो"
    ],
    answerIndex: 2,
    explanation: "स्रोत नजिक आउँदा प्रकाश छोटो तरङ्गतिर (blueshift) र टाढा जाँदा लामो तरङ्गतिर (redshift) देखिन्छ।"
  },
  {
    id: "ast-240",
    question: "ब्रह्माण्डको विस्तार दर जनाउने विश्वव्यापी खगोलीय स्थिराङ्कलाई के भनिन्छ?",
    options: [
      "ग्यालेक्सी स्थिराङ्क",
      "केप्लर स्थिराङ्क",
      "अल्बेडो स्थिराङ्क",
      "हबल स्थिराङ्क (Hubble constant)"
    ],
    answerIndex: 3,
    explanation: "Hubble's law मा दूरी र टाढा जाने वेगको सम्बन्ध जनाउने मानलाई Hubble constant भनिन्छ।"
  },
  {
    id: "ast-241",
    question: "सौर्य प्रणाली बनेको सुरुवाती घुम्ने ग्यास र धुलोको डिस्कलाई के भनिन्छ?",
    options: [
      "प्रोटोप्लानेटरी डिस्क (Protoplanetary disk)",
      "ग्लोबुलर क्लस्टर",
      "क्वासार् डिस्क",
      "आयोनोस्फियर"
    ],
    answerIndex: 0,
    explanation: "नवजात तारा वरिपरि ग्रहहरू बन्ने ग्यास र धुलोको डिस्कलाई protoplanetary disk भनिन्छ।"
  },
  {
    id: "ast-242",
    question: "सौर्य प्रणालीमा नेप्चुनभन्दा पर रहेको बरफिला पिण्डहरूको विस्तृत क्षेत्र कुन हो?",
    options: [
      "एस्टरोइड बेल्ट",
      "कुइपर बेल्ट (Kuiper belt)",
      "भ्यान एलेन बेल्ट",
      "फोटोस्फियर"
    ],
    answerIndex: 1,
    explanation: "Neptune भन्दा बाहिर रहेको बरफिला पिण्डहरूको क्षेत्र Kuiper belt हो।"
  },
  {
    id: "ast-243",
    question: "लामो अवधिका पुछ्रेताराहरूको टाढाको गोलाकार भण्डार मानिने क्षेत्र कुन हो?",
    options: [
      "फोटोस्फियर",
      "रेडिएटिभ जोन",
      "ओर्ट क्लाउड (Oort cloud)",
      "ग्यालेक्टिक बल्ज"
    ],
    answerIndex: 2,
    explanation: "Oort cloud सौर्य प्रणालीको निकै बाहिरी भागमा रहेको परिकल्पित गोलाकार बरफिला पिण्डहरूको क्षेत्र हो।"
  },
  {
    id: "ast-244",
    question: "पृथ्वीको वायुमण्डलमा उल्कावर्षा (Meteor shower) प्रायः केसँग सम्बन्धित हुन्छ?",
    options: [
      "ब्ल्याक होलको विलय",
      "सुपरनोभा विस्फोट",
      "ग्यालेक्सी टक्कर",
      "पुछ्रेताराको कक्षमा छोडिएका धुलोका कण"
    ],
    answerIndex: 3,
    explanation: "पुछ्रेताराको कक्षमा रहेका धुलोका कणको बाटो हुँदै पृथ्वी गुज्रिँदा निश्चित समयमा meteor shower देखिन्छ।"
  },
  {
    id: "ast-245",
    question: "अन्तरिक्षमा रहेको सानो चट्टानी वा धातुमय पिण्डलाई के भनिन्छ?",
    options: [
      "मेटियोरोइड (Meteoroid)",
      "मेटियोराइट",
      "नेबुला",
      "क्वासार्"
    ],
    answerIndex: 0,
    explanation: "वायुमण्डलमा प्रवेश गर्नुअघि अन्तरिक्षमा रहेको सानो पिण्डलाई meteoroid भनिन्छ।"
  },
  {
    id: "ast-246",
    question: "बृहस्पतिको कक्षमा बृहस्पतिकै अगाडि-पछाडि घुम्ने क्षुद्रग्रहहरू कुन समूहमा पर्छन्?",
    options: [
      "मुख्य बेल्ट क्षुद्रग्रह",
      "ट्रोजन क्षुद्रग्रह (Trojans)",
      "ओर्ट पिण्ड",
      "सोलार फ्लेयर"
    ],
    answerIndex: 1,
    explanation: "बृहस्पतिको L4 र L5 Lagrange बिन्दुमा रहने क्षुद्रग्रहहरूलाई Trojans भनिन्छ।"
  },
  {
    id: "ast-247",
    question: "पृथ्वीको सतहबाट हेर्दा सूर्यको वार्षिक आभासी मार्गलाई के भनिन्छ?",
    options: [
      "सेलेस्टियल इक्वेटर",
      "ग्यालेक्टिक प्लेन",
      "एक्लिप्टिक (Ecliptic)",
      "मेरिडियन"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीको कक्षीय समतललाई आकाशीय गोलामा प्रक्षेपण गर्दा बन्ने मार्ग ecliptic हो।"
  },
  {
    id: "ast-248",
    question: "पृथ्वीको भूमध्यरेखालाई आकाशीय गोलामा विस्तार गर्दा बन्ने काल्पनिक रेखा के हो?",
    options: [
      "एक्लिप्टिक",
      "प्राइम मेरिडियन",
      "ट्रपिक अफ क्यान्सर",
      "सेलेस्टियल इक्वेटर (Celestial equator)"
    ],
    answerIndex: 3,
    explanation: "पृथ्वीको भूमध्यरेखाको समतल आकाशीय गोलामा काटिँदा बन्ने वृत्तलाई celestial equator भनिन्छ।"
  },
  {
    id: "ast-249",
    question: "प्रत्यक्ष फोटो वा ट्रान्जिट/रेडियल भेलोसिटीबाट पत्ता लगाइने सौर्य प्रणालीबाहिरका ग्रह के हुन्?",
    options: [
      "एक्सोप्लानेट्स (Exoplanets)",
      "ड्वार्फ प्लानेट्स",
      "ग्यालिलियन मुन्स",
      "सनस्पट्स"
    ],
    answerIndex: 0,
    explanation: "अन्य ताराहरूको परिक्रमा गर्ने ग्रहहरूलाई exoplanets भनिन्छ।"
  },
  {
    id: "ast-250",
    question: "अन्तरिक्षमा रहेको दूरबीनले वायुमण्डलको अवरोधबिना अवलोकन गर्दा कुन मुख्य फाइदा मिल्छ?",
    options: [
      "रकेट इन्धन बचत हुन्छ",
      "वायुमण्डलीय विचलन र अवशोषणबिनै स्पष्ट अवलोकन हुन्छ",
      "गुरुत्वाकर्षण शून्य हुन्छ",
      "प्रकाशको गति दोब्बर हुन्छ"
    ],
    answerIndex: 1,
    explanation: "वायुमण्डलमाथि रहँदा seeing blur र वायुमण्डलले सोस्ने तरङ्गदैर्ध्यको समस्या नपरी सफा अवलोकन गर्न सकिन्छ।"
  },
{
    id: "ast-251",
    question: "कुन खगोलीय घटनामा चन्द्रमाको कक्षीय गतिले टाढाको तारा वा ग्रहलाई अस्थायी रूपमा ढाक्छ?",
    options: [
      "सोलार फ्लेयर",
      "रेडशिफ्ट",
      "लुनार अकल्टेसन (Lunar occultation)",
      "सोलार विन्ड"
    ],
    answerIndex: 2,
    explanation: "चन्द्रमा अगाडिबाट पार हुँदा पछाडिको तारा वा ग्रह केही समय ढाकिने घटना occultation हो।"
  },
  {
    id: "ast-252",
    question: "सूर्यको कोरबाट बाहिरतिर निस्कने फोटोनहरू (प्रकाश कण) घना प्लाज्मामा ठोक्किँदै बाहिर आउन कति समय लाग्न सक्छ?",
    options: [
      "हजारौँदेखि लाखौँ वर्ष (random walk)",
      "केवल १ सेकेन्ड",
      "१ मिनेट",
      "१ घण्टा"
    ],
    answerIndex: 0,
    explanation: "कोरमा बनेका फोटोनहरू घना radiative zone मा बारम्बार absorption र scattering हुँदै बाहिर पुग्न धेरै लामो समय लिन्छन्।"
  },
  {
    id: "ast-253",
    question: "सूर्यको चुम्बकीय क्षेत्रले बनाउने 'हेलियोस्फियर' (Heliosphere) को बाहिरी सीमा जहाँ सौर्य वायु अन्तरतारकीय माध्यमसँग मिल्छ, त्यो के हो?",
    options: [
      "फोटोस्फियर",
      "इभेन्ट होराइजन",
      "रोश सीमा",
      "हेलिओपज (Heliopause)"
    ],
    answerIndex: 3,
    explanation: "Heliopause त्यो सीमा हो जहाँ सौर्य वायुको चाप र अन्तरतारकीय ग्याँस/प्लाज्माको चाप सन्तुलनमा आउँछन्।"
  },
  {
    id: "ast-254",
    question: "पृथ्वीको कक्षीय समतललाई आकाशीय गोलामा विस्तार गर्दा बन्ने रेखामा कुन अवधारणा आधारित छ?",
    options: [
      "सेलेस्टियल इक्वेटर",
      "एक्लिप्टिक (Ecliptic) र राशिचक्र",
      "प्राइम मेरिडियन",
      "समुद्री ज्वारभाटा"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको कक्षीय समतलले आकाशीय गोलामा काट्ने रेखा ecliptic हो, जससँगै राशिचक्रका तारामण्डल पर्छन्।"
  },
  {
    id: "ast-255",
    question: "बृहस्पतिको कुन बरफिला चन्द्रमामा पुरानो, धेरै खाल्डा भएको सतह र बाक्लो बरफको पत्र पाइन्छ?",
    options: [
      "आइओ",
      "कलिस्टो (Callisto)",
      "टाइटन",
      "ट्राइटन"
    ],
    answerIndex: 1,
    explanation: "Callisto ग्यालिलियन चन्द्रमाहरूमध्ये सबैभन्दा धेरै impact craters भएको र कम भूगर्भीय पुनर्सक्रियता भएको चन्द्रमा हो।"
  },
  {
    id: "ast-256",
    question: "अरुण (Uranus) ग्रहको निलो-हरियो रङ मुख्यतः कुन वायुमण्डलीय ग्यासले गर्दा देखिन्छ?",
    options: [
      "अक्सिजन",
      "नाइट्रोजन",
      "क्लोरोफ्लोरोकार्बन",
      "मिथेन (Methane)"
    ],
    answerIndex: 3,
    explanation: "अरुणको माथिल्लो वायुमण्डलमा रहेको मिथेनले रातो प्रकाश सोस्ने भएकाले यो निलो-हरियो देखिन्छ।"
  },
  {
    id: "ast-257",
    question: "नेप्चुन ग्रहको वायुमण्डलमा देखिने तीव्र हावा र गाढा दागहरू केसँग सम्बन्धित छन्?",
    options: [
      "तीव्र वायुमण्डलीय गति र आँधी प्रणाली",
      "ठोस चट्टानी पहाड",
      "समुद्री छाल",
      "सौर्य ग्रहण"
    ],
    answerIndex: 0,
    explanation: "नेप्चुनमा सौर्य प्रणालीकै तीव्र गतिमा चल्ने वायुमण्डलीय हावा र अस्थायी गाढा आँधी प्रणाली अवलोकन गरिएका छन्।"
  },
  {
    id: "ast-258",
    question: "सूर्य र ग्रहको दुई-पिण्ड प्रणालीमा साझा पिण्ड केन्द्र (center of mass) लाई के भनिन्छ?",
    options: [
      "एपेलियन",
      "पेरिजी",
      "ब्यारिसेन्टर (Barycenter)",
      "अम्ब्रा"
    ],
    answerIndex: 2,
    explanation: "दुई वा बढी पिण्ड एक-अर्काको साझा पिण्ड केन्द्र (barycenter) वरिपरि घुम्छन् (सूर्यको पिण्ड धेरै भएकाले त्यो केन्द्र सूर्यभित्रै वा नजिक पर्छ)।"
  },
  {
    id: "ast-259",
    question: "पृथ्वीमा दैनिक दुई पटक जस्तो उच्च ज्वारभाटा (high tide) आउनुको मुख्य कारण के हो?",
    options: [
      "पृथ्वीको वायुमण्डलीय चाप मात्र",
      "हावाको दिशा मात्र",
      "हिमाल पग्लनु",
      "चन्द्रमा र सूर्यको differential गुरुत्वाकर्षण तथा पृथ्वीको घूर्णन"
    ],
    answerIndex: 3,
    explanation: "चन्द्रमाको गुरुत्वाकर्षण खिचाइ र कक्षीय/घूर्णन गतिमा बन्ने tidal bulges ले दिनमा प्रायः दुई पटक उच्च ज्वारभाटा गराउँछन्।"
  },
  {
    id: "ast-260",
    question: "चन्द्रमाको जुन भाग पृथ्वीबाट कहिल्यै सिधा देखिँदैन, त्यसलाई के भनिन्छ?",
    options: [
      "चन्द्रमाको सुदूर भाग (Far side)",
      "उत्तरी ध्रुव मात्र",
      "इक्वेटर",
      "पेनम्ब्रा"
    ],
    answerIndex: 0,
    explanation: "Tidal locking का कारण चन्द्रमाको करिब ५९% भाग विभिन्न कोणबाट देखिए पनि बाँकी far side पृथ्वीबाट सिधा देखिँदैन।"
  },
  {
    id: "ast-261",
    question: "सूर्यको प्रकाश वा विकिरणको चापले सानो कण वा सौर्य पाल (solar sail) मा बल पार्ने घटना के हो?",
    options: [
      "चुम्बकीय प्रेरण",
      "रेडिएसन प्रेसर (Radiation pressure)",
      "डप्लर विस्थापन",
      "अल्बेडो वृद्धि"
    ],
    answerIndex: 1,
    explanation: "फोटोनहरूले संवेग बोक्ने भएकाले सतहमा ठोक्किँदा वा परावर्तन हुँदा radiation pressure बल सिर्जना गर्छन्।"
  },
  {
    id: "ast-262",
    question: "ताराको जन्म हुने चिसो र घना ग्यास/धुलो बादललाई सामान्यतः के भनिन्छ?",
    options: [
      "रेड जायन्ट",
      "ह्वाइट ड्वार्फ",
      "मोलिकुलर क्लाउड (Molecular cloud)",
      "पल्सर"
    ],
    answerIndex: 2,
    explanation: "चिसो र घना molecular clouds (जस्तै giant molecular clouds) भित्र गुरुत्वले खुम्चिएर नयाँ ताराहरू बन्छन्।"
  },
  {
    id: "ast-263",
    question: "तारा बन्ने प्रक्रियामा हाइड्रोजन फ्युजन सुरु हुनुअघिको तातो, खुम्चिँदै गरेको पिण्ड के हो?",
    options: [
      "ब्ल्याक होल",
      "न्यूट्रोन तारा",
      "क्वासार्",
      "प्रोटोस्टार (Protostar)"
    ],
    answerIndex: 3,
    explanation: "ग्यास बादल खुम्चिएर कोरको तापक्रम फ्युजन तहमा नपुगेसम्मको प्रारम्भिक तारा-अवस्थालाई protostar भनिन्छ।"
  },
  {
    id: "ast-264",
    question: "H–R डाइग्राममा ताराको मुख्य अनुक्रम (Main sequence) मा रहँदा ताराको पिण्ड बढेसँगै सामान्यतः के बढ्छ?",
    options: [
      "चमक (Luminosity) र सतहको तापक्रम",
      "घूर्णन अवधि मात्र",
      "पृथ्वीको दूरी",
      "चन्द्रमाको संख्या"
    ],
    answerIndex: 0,
    explanation: "मुख्य अनुक्रममा बढी पिण्ड भएका ताराहरूको कोर चाप र तापक्रम उच्च हुने भएकाले ती बढी चम्किला र ताता हुन्छन्।"
  },
  {
    id: "ast-265",
    question: "राता बौना तारा (Red dwarfs / M-dwarfs) को आयु सूर्यजस्ता ताराको तुलनामा किन धेरै लामो हुन्छ?",
    options: [
      "तिनीहरूमा फ्युजन नै हुँदैन",
      "कम पिण्ड, कम चमक र कोरमा इन्धनको ढिलो खपतले",
      "तिनीहरू आकाशगङ्गाबाहिर रहन्छन्",
      "तिनीहरूमा गुरुत्वाकर्षण हुँदैन"
    ],
    answerIndex: 1,
    explanation: "Red dwarfs ले थोरै इन्धन बिस्तारै खर्च गर्छन् र गहिरो संवहनले कोरको हाइड्रोजन प्रयोग गर्न सक्ने भएकाले खरबौँ वर्ष टिक्न सक्छन्।"
  },
  {
    id: "ast-266",
    question: "सुपरनोभा विस्फोट हुँदा ताराको बाहिरी तह अन्तरिक्षमा फैलिँदा के बन्छ?",
    options: [
      "एस्टरोइड बेल्ट",
      "प्रोटोप्लानेट",
      "सुपरनोभा रेम्नेन्ट (Supernova remnant)",
      "सोलार घडी"
    ],
    answerIndex: 2,
    explanation: "विस्फोटबाट उछिट्टिएको ग्यास र धुलोको फैलिँदो खोल तथा आघात तरङ्ग क्षेत्रलाई supernova remnant भनिन्छ।"
  },
  {
    id: "ast-267",
    question: "ब्ल्याक होलको केन्द्रमा रहेको अनन्त वा अत्यन्त उच्च घनत्व/वक्रताको गणितीय अवस्था के हो?",
    options: [
      "इभेन्ट होराइजन",
      "अक्रिसन डिस्क",
      "हेलियोपज",
      "सिंगुलारिटी (Singularity)"
    ],
    answerIndex: 3,
    explanation: "General Relativity को शास्त्रीय वर्णनअनुसार ब्ल्याक होलको केन्द्रमा spacetime वक्रता चरम हुने क्षेत्रलाई singularity भनिन्छ।"
  },
  {
    id: "ast-268",
    question: "ब्ल्याक होल वरिपरि घुम्दै खस्ने ग्यास र धुलोको तातो चक्रलाई के भनिन्छ?",
    options: [
      "अक्रिसन डिस्क (Accretion disk)",
      "ओर्ट क्लाउड",
      "कुइपर बेल्ट",
      "म्याग्नेटोजोन"
    ],
    answerIndex: 0,
    explanation: "कोणीय संवेगका कारण पदार्थ सिधै नखसी ब्ल्याक होल वरिपरि घुम्ने accretion disk बनाउँछ र घर्षणले तात्छ।"
  },
  {
    id: "ast-269",
    question: "आकाशगङ्गाको घुमाइ वक्र (Galaxy rotation curve) समतल देखिनुले के संकेत गर्छ?",
    options: [
      "ताराहरू गुरुत्वबिना उड्छन्",
      "बाहिरी भागमा पनि अदृश्य पिण्ड (Dark matter halo) रहेको",
      "आकाशगङ्गा स्थिर छ",
      "प्रकाशको गति घट्छ"
    ],
    answerIndex: 1,
    explanation: "देखिने तारा र ग्याँसको पिण्डभन्दा बढी गुरुत्व बाहिरी कक्षमा रहेकाले ताराहरूको कक्षीय गति अपेक्षाभन्दा बढी रहन्छ।"
  },
  {
    id: "ast-270",
    question: "धेरै आकाशगङ्गाहरू गुरुत्वाकर्षणले बाँधिएर बनेको विशाल संरचना के हो?",
    options: [
      "क्षुद्रग्रह समूह",
      "उल्का समूह",
      "ग्यालेक्सी क्लस्टर (Galaxy cluster)",
      "सौर्य प्रणाली"
    ],
    answerIndex: 2,
    explanation: "सयौँ वा हजारौँ आकाशगङ्गाहरू गुरुत्वाकर्षणले बाँधिएर बनेको समूहलाई galaxy cluster भनिन्छ।"
  },
  {
    id: "ast-271",
    question: "ब्रह्माण्डको ठूलो संरचना (Large-scale structure) मा ग्यालेक्सी क्लस्टरहरूबीच प्रायः खाली देखिने विशाल क्षेत्र के हो?",
    options: [
      "फोटोस्फियर",
      "कोरोना",
      "प्रोटोस्टार",
      "कस्मिक भ्वाइड (Cosmic void)"
    ],
    answerIndex: 3,
    explanation: "ग्यालेक्सीहरू तन्तु (filaments) र पर्खालजस्ता संरचनामा बाँडिएका हुन्छन्, जसबीच विशाल कम-घनत्वका cosmic voids पर्छन्।"
  },
  {
    id: "ast-272",
    question: "हबलको नियम (Hubble's law) अनुसार टाढा रहेका आकाशगङ्गाहरूको टाढा जाने गति तिनीहरूको केसँग समानुपातिक हुन्छ?",
    options: [
      "पृथ्वीबाटको दूरीसँग",
      "चन्द्रमाको कलासँग",
      "सौर्य कलङ्कसँग",
      "दिनको लम्बाइसँग"
    ],
    answerIndex: 0,
    explanation: "Hubble's law (v = H_0 × d) अनुसार टाढाका आकाशगङ्गाहरू दूरीअनुसार समानुपातिक रूपमा टाढा जाँदै गरेको देखिन्छन्।"
  },
  {
    id: "ast-273",
    question: "कस्मिक माइक्रोवेभ ब्याकग्राउन्ड (CMB) मा देखिने अत्यन्त सानो तापक्रम भिन्नता (anisotropies) ले के देखाउँछ?",
    options: [
      "पृथ्वीको मौसम",
      "प्रारम्भिक ब्रह्माण्डमा पदार्थको सानो घनत्व भिन्नता",
      "मङ्गलको ज्वालामुखी",
      "चन्द्रमाको खाल्डो"
    ],
    answerIndex: 1,
    explanation: "CMB का स-साना तापक्रम उतारचढावले प्रारम्भिक ब्रह्माण्डका बीज-असमानता देखाउँछन्, जसबाट पछि तारा र आकाशगङ्गा बने।"
  },
  {
    id: "ast-274",
    question: "ब्रह्माण्डको इतिहासमा तटस्थ परमाणु (neutral atoms) बन्न थालेको र प्रकाश स्वतन्त्र हुन थालेको युग के हो?",
    options: [
      "सुपरनोभा युग",
      "इक्विनक्स युग",
      "रिकम्बिनेसन युग (Recombination era)",
      "सोलस्टिस युग"
    ],
    answerIndex: 2,
    explanation: "बिग ब्याङको करिब ३,८०,००० वर्षपछि तापक्रम घट्दा इलेक्ट्रोन र प्रोटोन मिलेर तटस्थ परमाणु बने र फोटोनहरू स्वतन्त्र रूपमा हिँड्न थाले।"
  },
  {
    id: "ast-275",
    question: "खगोलशास्त्रमा 'सिन्क्रोट्रोन विकिरण' (Synchrotron radiation) मुख्यतः कसरी उत्पन्न हुन्छ?",
    options: [
      "बरफ पग्लिँदा",
      "हावा चल्दा",
      "चट्टान खिइँदा",
      "चुम्बकीय क्षेत्र वरिपरि सापेक्षिक गतिमा घुम्ने आवेशित कणबाट"
    ],
    answerIndex: 3,
    explanation: "शक्तिशाली चुम्बकीय क्षेत्रमा उच्च गतिमा घुम्ने इलेक्ट्रोन जस्ता आवेशित कणले synchrotron radiation उत्सर्जन गर्छन्।"
  },
  {
    id: "ast-276",
    question: "सूर्यको चुम्बकीय लुपमा अड्किएको चम्किलो तातो ग्याँस (प्लाज्मा) को संरचनालाई के भनिन्छ?",
    options: [
      "सोलार प्रोमिनेन्स (Solar prominence)",
      "लुनार मारिया",
      "कस्मिक भ्वाइड",
      "रोश सीमा"
    ],
    answerIndex: 0,
    explanation: "सूर्यको क्रोमोस्फियर र कोरोनामा चुम्बकीय क्षेत्रले धानेर राखेको विशाल प्लाज्मा चापलाई prominence भनिन्छ।"
  },
  {
    id: "ast-277",
    question: "सूर्यग्रहणको पूर्ण चरणमा (totality) सूर्यको फोटोस्फियर छोपिएपछि देखिने गुलाबी/रातो तह कुन हो?",
    options: [
      "कोर",
      "क्रोमोस्फियर (Chromosphere)",
      "हेलियोपज",
      "एस्टरोइड बेल्ट"
    ],
    answerIndex: 1,
    explanation: "पूर्ण सूर्यग्रहणका बेला उज्यालो फोटोस्फियर ढाकिँदा chromosphere र corona सजिलै अवलोकन गर्न सकिन्छ।"
  },
  {
    id: "ast-278",
    question: "पृथ्वीको कक्षीय गति करिब कति छ (सूर्य वरिपरि औसत कक्षीय वेग)?",
    options: [
      "करिब १ किमी/घण्टा",
      "प्रकाशको गति बराबर",
      "करिब ३० किमी/सेकेन्ड",
      "शून्य"
    ],
    answerIndex: 2,
    explanation: "पृथ्वीले सूर्य वरिपरि करिब ३६५.२५ दिनमा एक फन्को मार्दा यसको औसत कक्षीय गति करिब ३० किमी/सेकेन्ड हुन्छ।"
  },
  {
    id: "ast-279",
    question: "सौर्य प्रणालीमा 'हिलियोसेन्ट्रिक मोडेल' (Heliocentric model) ले के मान्छ?",
    options: [
      "पृथ्वी ब्रह्माण्डको स्थिर केन्द्र हो",
      "सूर्य केन्द्रमा रहन्छ र ग्रहहरू सूर्य वरिपरि परिक्रमा गर्छन्",
      "चन्द्रमा केन्द्रमा रहन्छ",
      "ताराहरू स्थिर हुँदैनन् र ग्रह हुँदैनन्"
    ],
    answerIndex: 1,
    explanation: "Heliocentric मोडेलले सौर्य प्रणालीको केन्द्रमा सूर्य रहने र पृथ्वीसहितका ग्रहहरूले सूर्यको परिक्रमा गर्ने बताउँछ।"
  },
  {
    id: "ast-280",
    question: "सौर्य प्रणालीको सुरुवाती गठनमा भित्री चट्टानी ग्रहहरू किन मुख्यतः चट्टान र धातुबाट बने?",
    options: [
      "त्यहाँ हाइड्रोजन नै थिएन",
      "गुरुत्वाकर्षण उल्टो दिशामा थियो",
      "पृथ्वीले सबै ग्यास सोस्यो",
      "सूर्य नजिक तापक्रम उच्च भएकाले वाष्पशील ग्यास/बरफ कम जमे"
    ],
    answerIndex: 3,
    explanation: "सूर्य नजिक तातो तापक्रममा हल्का ग्यास र वाष्पशील पदार्थ सजिलै जम्न नसक्दा चट्टानी र धातुमय पदार्थ बढी एकत्रित भए।"
  },
  {
    id: "ast-281",
    question: "सौर्य प्रणालीको कुन ग्रहमा सबैभन्दा बढी ज्ञात प्राकृतिक उपग्रहहरू (moons) सूचीबद्ध छन्?",
    options: [
      "शनि वा बृहस्पति (आधुनिक अवलोकनअनुसार)",
      "बुध मात्र",
      "शुक्र मात्र",
      "मङ्गल मात्र"
    ],
    answerIndex: 0,
    explanation: "नयाँ साना उपग्रहहरू पत्ता लाग्ने क्रमसँगै शनि र बृहस्पति दुवैमा दर्जनौँ/सयौँ प्राकृतिक उपग्रह अभिलेख गरिएका छन्।"
  },
  {
    id: "ast-282",
    question: "मङ्गल ग्रहमा ऋतु परिवर्तन हुनुको मुख्य कारण के हो?",
    options: [
      "मङ्गलमा महासागर हुनु",
      "मङ्गलको घूर्णन अक्ष पृथ्वीको जस्तै करिब २५° झुकेको हुनु",
      "मङ्गलमा सूर्यग्रहण लाग्नु",
      "मङ्गलमा रिंग प्रणाली हुनु"
    ],
    answerIndex: 1,
    explanation: "मङ्गलको अक्षीय झुकाव करिब २५.२° भएकाले त्यहाँ पनि उत्तरी र दक्षिणी गोलार्धमा ऋतु परिवर्तन हुन्छ।"
  },
  {
    id: "ast-283",
    question: "सौर्य प्रणालीमा क्षुद्रग्रहहरू (Asteroids) को आकार सामान्यतः पुछ्रेतारा वा ग्रहको तुलनामा कस्तो हुन्छ?",
    options: [
      "सधैँ सूर्यभन्दा ठूला",
      "अधिकांश सानादेखि मध्यम (केही मिटरदेखि सयौँ किमीसम्म)",
      "सधैँ तारासरह चम्किला",
      "केवल १ मिलिमिटर"
    ],
    answerIndex: 1,
    explanation: "धेरैजसो क्षुद्रग्रहहरू केही मिटर वा किमीदेखि केही सय किमी व्याससम्मका चट्टानी/धातुमय पिण्ड हुन्छन्।"
  },
  {
    id: "ast-284",
    question: "कुनै उपग्रह वा ग्रह आफ्नो कक्षमा परिक्रमा गर्दा आफ्नो अक्षमा पनि एकै अवधिमा घुम्ने अवस्थालाई के भनिन्छ?",
    options: [
      "रेट्रोग्रेड गति",
      "डप्लर प्रभाव",
      "सिन्क्रोनस रोटेसन (Synchronous rotation)",
      "रेले स्क्याटरिङ"
    ],
    answerIndex: 2,
    explanation: "कक्षीय परिक्रमा अवधि र अक्षीय घूर्णन अवधि बराबर हुँदा synchronous rotation हुन्छ।"
  },
  {
    id: "ast-285",
    question: "कुनै पिण्ड आफ्नो सामान्य कक्षीय दिशाको उल्टो दिशामा घुम्ने वा परिक्रमा गर्ने अवस्थालाई के भनिन्छ?",
    options: [
      "प्रोग्रेड गति",
      "इक्विनक्स",
      "सोलस्टिस",
      "रेट्रोग्रेड (Retrograde)"
    ],
    answerIndex: 3,
    explanation: "सौर्य प्रणालीका अधिकांश ग्रहको परिक्रमा/घूर्णन दिशाभन्दा विपरीत अवस्थालाई retrograde भनिन्छ।"
  },
  {
    id: "ast-286",
    question: "ताराको स्पेक्ट्रल वर्गीकरणमा 'ड्वार्फ' (V) र 'जायन्ट/सुपरजायन्ट' (III/I) ले के फरक देखाउँछन्?",
    options: [
      "Luminosity class (आकार र चमक वर्ग)",
      "रङ मात्र",
      "पृथ्वीको दूरी मात्र",
      "ग्रहको संख्या"
    ],
    answerIndex: 0,
    explanation: "Yerkes (MK) luminosity class ले उस्तै तापक्रमका ताराहरूबीच आकार र चमक (जस्तै main-sequence V, giant III, supergiant I) छुट्याउँछ।"
  },
  {
    id: "ast-287",
    question: "ताराको जीवनचक्रमा 'प्लेनेटरी नेबुला' बनेपछि केन्द्रमा बाँकी रहने तातो कोर के बन्छ?",
    options: [
      "सुपरम्यासिभ ब्ल्याक होल",
      "ह्वाइट ड्वार्फ (White dwarf)",
      "ग्यालेक्सी क्लस्टर",
      "मोलिकुलर क्लाउड"
    ],
    answerIndex: 1,
    explanation: "बाहिरी ग्यास तह फैलिँदै जाँदा केन्द्रमा रहेको कार्बन-अक्सिजन (वा हिलियम) कोर सेतो ड्वार्फका रूपमा चिसिँदै जान्छ।"
  },
  {
    id: "ast-288",
    question: "ताराको केन्द्रमा हाइड्रोजन सकिएपछि हिलियम मिलेर कार्बन/अक्सिजन बन्ने प्रक्रिया के हो?",
    options: [
      "रेडियोधर्मी क्षय",
      "न्यूक्लियर फिजन",
      "हिलियम फ्युजन (Helium fusion)",
      "वाष्पीकरण"
    ],
    answerIndex: 2,
    explanation: "कोरको तापक्रम पर्याप्त उच्च पुगेपछि हिलियम न्युक्लियसहरू जोडिएर भारी तत्व बन्ने fusion सुरु हुन्छ।"
  },
  {
    id: "ast-289",
    question: "विशाल ताराको अन्त्यतिर फलाम (Iron) कोर बनेपछि फ्युजन किन ऊर्जा दिने प्रक्रिया रहँदैन?",
    options: [
      "फलाम ग्यास भएकाले",
      "फलामको तापक्रम शून्य भएकाले",
      "फलाममा न्युक्लियस नहुने भएकाले",
      "फलामको binding energy per nucleon उच्च भएकाले फ्युजन endothermic बन्छ"
    ],
    answerIndex: 3,
    explanation: "फलाम-५६ वरिपरिका न्युक्लियसको binding energy उच्च भएकाले तिनलाई fuse गर्दा ऊर्जा निस्कनुको सट्टा सोसिन्छ।"
  },
  {
    id: "ast-290",
    question: "खगोलशास्त्रमा 'ग्रेभिटेसनल वेभ्स' (गुरुत्वाकर्षणीय तरङ्ग) केको गतिमा यात्रा गर्छन्?",
    options: [
      "प्रकाशको गति (c) बराबर",
      "ध्वनि गति बराबर",
      "१ किमी/सेकेन्ड",
      "स्थिर रहन्छन्"
    ],
    answerIndex: 0,
    explanation: "General Relativity अनुसार spacetime को वक्रतामा आउने तरङ्गहरू प्रकाशको गति c मा फैलिन्छन्।"
  },
  {
    id: "ast-291",
    question: "सौर्य प्रणालीमा 'ट्रान्स-नेप्चुनियन वस्तु' (TNOs) भन्नाले कस्ता पिण्ड जनाइन्छ?",
    options: [
      "बुधभन्दा भित्री पिण्ड",
      "नेप्चुनको औसत कक्षभन्दा टाढा परिक्रमा गर्ने पिण्ड",
      "पृथ्वीको वायुमण्डलका बादल",
      "सूर्यका सनस्पट"
    ],
    answerIndex: 1,
    explanation: "Neptune भन्दा टाढा रहने कुइपर बेल्टका पिण्ड र बौना ग्रहहरू Trans-Neptunian Objects मा पर्छन्।"
  },
  {
    id: "ast-292",
    question: "पुछ्रेताराको केन्द्रमा रहेको बरफ, धुलो र चट्टानको ठोस भागलाई के भनिन्छ?",
    options: [
      "कोमा",
      "आयन टेल",
      "न्यूक्लियस (Nucleus)",
      "हेलियोपज"
    ],
    answerIndex: 2,
    explanation: "Comet को भित्री ठोस भाग nucleus हो, जुन सूर्य नजिक तात्दा ग्यास र धुलोको coma ले घेरिन्छ।"
  },
  {
    id: "ast-293",
    question: "पुछ्रेताराको न्यूक्लियस वरिपरि ग्यास र धुलोले बनेको अस्थायी चमकदार आवरण के हो?",
    options: [
      "अम्ब्रा",
      "पेरिजी",
      "ब्यारिसेन्टर",
      "कोमा (Coma)"
    ],
    answerIndex: 3,
    explanation: "सूर्य नजिक पुग्दा volatile पदार्थ वाष्पीकरण भई nucleus वरिपरि बन्ने बादललाई coma भनिन्छ।"
  },
  {
    id: "ast-294",
    question: "पृथ्वीको वायुमण्डलमा प्रवेश गर्ने ठूला उल्कापिण्ड कहिलेकाहीँ जमिनमा पुग्नुअघि नै किन फुट्न सक्छन्?",
    options: [
      "वायुमण्डलीय घर्षण, चाप र तापीय तनावले (airburst)",
      "चन्द्रमाको चुम्बकले",
      "समुद्री ज्वारभाटाले",
      "ओजोनले तान्ने भएकाले"
    ],
    answerIndex: 0,
    explanation: "तीव्र गतिमा वायुमण्डल पस्दा हुने aerodynamic pressure र तातोले पिण्ड टुक्रिन वा विस्फोट हुन सक्छ।"
  },
  {
    id: "ast-295",
    question: "पृथ्वीको सतहमा उल्कापिण्ड ठोक्किँदा बन्ने खाल्डोलाई के भनिन्छ?",
    options: [
      "ग्यालेक्सी",
      "इम्प्याक्ट क्रेटर (Impact crater)",
      "नेबुला",
      "एक्लिप्टिक"
    ],
    answerIndex: 1,
    explanation: "अन्तरिक्षको पिण्ड सतहमा ठोक्किँदा बनेको खाल्डो impact crater हो।"
  },
  {
    id: "ast-296",
    question: "अन्तरिक्ष यानलाई पृथ्वीको कक्षबाट चन्द्रमा वा अन्य ग्रहतिर पठाउन गरिने प्रवेगलाई के भनिन्छ?",
    options: [
      "ब्रेकिङ फायर",
      "ट्रान्सफर / एस्केप बर्न (Trans-lunar / escape injection)",
      "डि-अर्बिट मात्र",
      "प्यारल्याक्स शिफ्ट"
    ],
    answerIndex: 1,
    explanation: "कक्षीय वेग बढाएर चन्द्रमा वा ग्रहको बाटोमा पठाउन आवश्यक velocity change (delta-v) दिइन्छ।"
  },
  {
    id: "ast-297",
    question: "अन्तरिक्ष यानको कक्षीय गति घटाएर पृथ्वीको वायुमण्डलमा प्रवेश गराउने प्रक्रिया के हो?",
    options: [
      "लिफ्ट-अफ",
      "ट्रान्जिट",
      "डि-अर्बिट (De-orbit)",
      "स्लिंगशट"
    ],
    answerIndex: 2,
    explanation: "कक्षीय गति घटाउँदा यान तल झरेर वायुमण्डलमा प्रवेश गर्छ, जसलाई de-orbit भनिन्छ।"
  },
  {
    id: "ast-298",
    question: "अन्तरिक्षयान पृथ्वीको वायुमण्डलमा तीव्र गतिमा पुनः प्रवेश गर्दा बाहिरी भाग किन तात्छ?",
    options: [
      "सूर्यको कोर छुने भएकाले",
      "समुद्रमा डुब्ने भएकाले",
      "चुम्बकीय ध्रुव छेड्ने भएकाले",
      "बाक्लो हावासँगको घर्षण र अगाडि हावा संकुचित हुँदा (shock heating)"
    ],
    answerIndex: 3,
    explanation: "पुनः प्रवेशका बेला उच्च गतिमा हावा संकुचित हुँदा र घर्षणले तातो उत्पन्न हुन्छ, जसलाई heat shield ले सहन्छ।"
  },
  {
    id: "ast-299",
    question: "खगोलशास्त्रमा 'एस्ट्रोनोमी' (Astronomy) र 'एस्ट्रोलोजी' (Astrology) बीचको मूल भिन्नता के हो?",
    options: [
      "Astronomy अवलोकन, गणित र भौतिकशास्त्रमा आधारित विज्ञान हो; Astrology परम्परागत विश्वास/भविष्यवाणी प्रणाली हो",
      "दुवै एउटै वैज्ञानिक प्रयोगशाला हुन्",
      "Astrology ले दूरबीन बनाउँछ",
      "Astronomy मा ग्रह हुँदैनन्"
    ],
    answerIndex: 0,
    explanation: "Astronomy खगोलीय पिण्ड र घटनाको वैज्ञानिक अध्ययन हो, जबकि astrology गैर-वैज्ञानिक विश्वास प्रणाली हो।"
  },
  {
    id: "ast-300",
    question: "नेपालमा खगोल विज्ञान र अन्तरिक्ष शिक्षाको अध्ययन/प्रसारमा कुन क्षेत्रले विशेष रुचि जगाउँछ?",
    options: [
      "समुद्री माछापालन",
      "आकाशीय पिण्ड, ग्रहण र दूरबीन अवलोकन",
      "भूमिगत कोइला खानी",
      "मरुभूमि सिँचाइ"
    ],
    answerIndex: 1,
    explanation: "ग्रहण, तारा अवलोकन, सौर्य प्रणाली र अन्तरिक्ष मिसनहरूले विद्यार्थी र सर्वसाधारणमा खगोल विज्ञानप्रति चासो बढाउँछन्।"
  },

  {
    id: "ast-301",
    question: "अहिलेसम्म ज्ञात विशाल रेडियो लोब/संरचनाका लागि चर्चित 'Alcyoneus' (अल्सिओनियस) केसँग सम्बन्धित छ?",
    options: [
      "विशाल रेडियो ग्यालेक्सी (Giant radio galaxy)",
      "सौर्य प्रणालीको क्षुद्रग्रह",
      "पृथ्वीको चन्द्रमा",
      "सानो रातो बौना तारा"
    ],
    answerIndex: 0,
    explanation: "Alcyoneus ले विशाल रेडियो प्लाज्मा लोबहरू फैलाउने giant radio galaxy का रूपमा चिनिन्छ।"
  },
  {
    id: "ast-302",
    question: "अत्यन्त विशाल सुपरम्यासिभ ब्ल्याक होलहरूको सूचीमा प्रायः चर्चा हुने 'TON 618' के प्रकारको पिण्ड हो?",
    options: [
      "सौर्य प्रणालीको पुछ्रेतारा",
      "अत्यन्त भारी सुपरम्यासिभ ब्ल्याक होल (क्वासार् केन्द्रमा)",
      "सानो सेतो ड्वार्फ तारा",
      "पृथ्वीको कृत्रिम उपग्रह"
    ],
    answerIndex: 1,
    explanation: "TON 618 एक अत्यन्त चम्किलो quasar हो, जसमा अर्बौँ सौर्य पिण्ड बराबरको supermassive black hole रहेको मानिन्छ।"
  },
  {
    id: "ast-303",
    question: "आकार/त्रिज्याका आधारमा सबैभन्दा ठूला ज्ञात ताराहरूमध्ये चर्चित 'Stephenson 2-18' (St2-18) कस्तो तारा हो?",
    options: [
      "न्यूट्रोन तारा",
      "पृथ्वीको छिमेकी ग्रह",
      "रेड सुपरजायन्ट (Red supergiant) तारा",
      "सानो एक्सोप्लानेट"
    ],
    answerIndex: 2,
    explanation: "Stephenson 2-18 (Stephenson 2 DFK 1) सूर्यभन्दा हजारौँ गुणा ठूलो त्रिज्या भएको red supergiant तारा हो।"
  },
  {
    id: "ast-304",
    question: "हाम्रो सौर्य प्रणालीमा सबैभन्दा ठूलो ग्रह 'Jupiter' भए पनि ब्रह्माण्डमा 'सबैभन्दा ठूलो ग्रह' छुट्याउँदा कुन सीमा विचार गरिन्छ?",
    options: [
      "समुद्रको गहिराइ",
      "चन्द्रमाको संख्या",
      "वायुमण्डलीय चाप मात्र",
      "ग्रह र brown dwarf (खैरो बौना तारा) बीचको deuterium/पिण्ड सीमा"
    ],
    answerIndex: 3,
    explanation: "अत्यन्त ठूला gas-giant exoplanets को पिण्ड बढ्दै जाँदा brown dwarfs सँग छुट्याउने खगोलीय मापदण्ड विचार गरिन्छ।"
  },
  {
    id: "ast-305",
    question: "ब्रह्माण्डको ठूलो संरचना (Large-scale structure) मा ज्ञात सबैभन्दा ठूला सुपर-संरचनामध्ये 'Hercules–Corona Borealis Great Wall' के हो?",
    options: [
      "ग्यालेक्सीहरूको विशाल फिलामेन्ट/सुपर-संरचना",
      "मङ्गल ग्रहको पहाड",
      "सूर्यको कोर",
      "चन्द्रमाको खाल्डो"
    ],
    answerIndex: 0,
    explanation: "Hercules–Corona Borealis Great Wall अर्बौँ light-years स्केलमा फैलिएको विशाल ग्यालेक्सी संरचना मानिन्छ।"
  },
  {
    id: "ast-306",
    question: "ब्रह्माण्डको ठूलो स्केलमा ग्यालेक्सी क्लस्टरहरू, फिलामेन्टहरू र भ्वाइडहरूले बनेको जालोजस्तो संरचनालाई के भनिन्छ?",
    options: [
      "सोलार डिस्क",
      "कस्मिक वेब (Cosmic web)",
      "एस्टरोइड रिंग",
      "ओजोन तह"
    ],
    answerIndex: 1,
    explanation: "गुरुत्वाकर्षण र डार्क म्याटर संरचनासँगै ब्रह्माण्डमा ग्यालेक्सीहरू तन्तु र नोडहरूमा फैलिएको जालोलाई cosmic web भनिन्छ।"
  },
  {
    id: "ast-307",
    question: "विशाल ताराको अन्त्यतिर वा बाइनरी तारा/ब्ल्याक होल घटनामा निस्कने अत्यन्त तीव्र गामा-किरण विस्फोट के हो?",
    options: [
      "सौर्य ग्रहण",
      "ज्वारभाटा",
      "गामा-रे बर्स्ट (Gamma-ray burst / GRB)",
      "मृगतृष्णा"
    ],
    answerIndex: 2,
    explanation: "Gamma-ray bursts ब्रह्माण्डमा अवलोकन हुने सबैभन्दा ऊर्जावान विद्युतचुम्बकीय विस्फोटहरूमध्ये पर्छन्।"
  },
  {
    id: "ast-308",
    question: "ब्रह्माण्डको जन्मको अत्यन्त सुरुवाती क्षणमा स्थान (space) अत्यन्त तीव्र गतिमा फैलिएको सिद्धान्त के हो?",
    options: [
      "टाइडल लकिङ",
      "क्रोम्याटिक एबेरेसन",
      "अकल्टेसन",
      "कस्मिक इन्फ्लेसन (Cosmic inflation)"
    ],
    answerIndex: 3,
    explanation: "Cosmic inflation सिद्धान्तले प्रारम्भिक ब्रह्माण्डमा भएको घातांकीय (exponential) विस्तार व्याख्या गर्छ, जसले समरूपता र संरचना बीज बुझाउन सघाउँछ।"
  },
  {
    id: "ast-309",
    question: "ताराको कोरमा हिलियम सकिएपछि भारी ताराहरूमा कार्बन, नियोन, अक्सिजन, सिलिकन हुँदै फलामसम्म बन्ने चरणलाई के भनिन्छ?",
    options: [
      "एडभान्स्ड न्यूक्लियर बर्निङ (Advanced fusion stages)",
      "वाष्पीकरण चरण",
      "कोल्ड डिफ्युजन",
      "सर्फेस कूलिङ"
    ],
    answerIndex: 0,
    explanation: "पर्याप्त तातो र चाप भएका विशाल ताराहरूले क्रमिक रूपमा भारी तत्व fuse गर्दै iron core सम्म पुग्छन्।"
  },
  {
    id: "ast-310",
    question: "सौर्य प्रणालीमा नेप्चुन र कुइपर बेल्टभन्दा पर रहेको 'Scattered disc' क्षेत्र केसँग सम्बन्धित छ?",
    options: [
      "भित्री चट्टानी ग्रहहरू",
      "सूर्यको कोरोना",
      "पृथ्वीको वायुमण्डल",
      "उच्च eccentricity भएका बाहिरी बरफिला पिण्डहरू"
    ],
    answerIndex: 3,
    explanation: "Scattered disc मा नेप्चुनको गुरुत्वाकर्षण अन्तरक्रियाले टाढा र ढल्केका कक्षमा पुगेका बरफिला पिण्डहरू पर्छन्।"
  },
  {
    id: "ast-311",
    question: "खगोलशास्त्रमा 'हाइपरनोभा' (Hypernova) वा अत्यन्त ऊर्जावान सुपरनोभा केसँग जोडिन सक्छ?",
    options: [
      "सानो पुछ्रेतारा पग्लनु",
      "अत्यन्त विशाल ताराको पतन र लामो GRB",
      "चन्द्रमाको कला फेरिनु",
      "पृथ्वीको घूर्णन"
    ],
    answerIndex: 1,
    explanation: "अत्यधिक पिण्ड भएका केही ताराको विस्फोट (hypernova) लामो अवधि रहने gamma-ray bursts सँग सम्बन्धित मानिन्छ।"
  },
  {
    id: "ast-312",
    question: "ब्रह्माण्डमा देखिने 'ग्रेभिटेसनल लेन्सिङ' मा टाढाको स्रोतको प्रकाश चारैतिर ताराजस्तै चार छविमा देखिए के भनिन्छ?",
    options: [
      "सोलार रिंग",
      "सनस्पट क्लस्टर",
      "आइन्स्टाइन क्रस (Einstein cross)",
      "लुनार मारिया"
    ],
    answerIndex: 2,
    explanation: "अगाडिको ग्यालेक्सीले गुरुत्वाकर्षण लेन्सको काम गर्दा पछाडिको quasar वा galaxy को चार छवि बन्ने अवस्थालाई Einstein cross भनिन्छ।"
  },
  {
    id: "ast-313",
    question: "ग्रेभिटेसनल लेन्सिङमा स्रोत, लेन्स र पर्यवेक्षक लगभग एउटै सीधा रेखामा पर्दा बन्ने गोलाकार/चाप आकार के हो?",
    options: [
      "आइन्स्टाइन रिंग (Einstein ring)",
      "पेरिहेलियन चाप",
      "कार्मन वलय",
      "म्याग्नेटोपाज"
    ],
    answerIndex: 0,
    explanation: "सटीक संरेखण (alignment) मा पृष्ठभूमिको प्रकाश मोडिएर गोलाकार वा चाप आकारको Einstein ring बन्न सक्छ।"
  },
  {
    id: "ast-314",
    question: "हाम्रो मिल्की वे र छिमेकी ग्यालेक्सी समूहहरू समेटिएको विशाल प्रवाह/सुपरक्लस्टर संरचना के हो?",
    options: [
      "ओलम्पस प्रणाली",
      "लानिआकेआ सुपरक्लस्टर (Laniakea supercluster)",
      "फोबोस बेल्ट",
      "ट्रोजन समूह"
    ],
    answerIndex: 1,
    explanation: "Laniakea भनेको मिल्की वे सहित हजारौँ ग्यालेक्सीहरू गुरुत्वाकर्षण प्रवाहमा जोडिएको विशाल supercluster हो।"
  },
  {
    id: "ast-315",
    question: "सौर्य प्रणालीमा 'एस्टरोइड बेल्ट' का क्षुद्रग्रहहरू किन एउटै ठूलो ग्रह बन्न सकेनन्?",
    options: [
      "त्यहाँ चट्टान नै थिएन",
      "सूर्यको प्रकाशले जलाएर",
      "बृहस्पतिको प्रबल गुरुत्वाकर्षण अनुनाद र विघटनले",
      "पृथ्वीले तानेर"
    ],
    answerIndex: 2,
    explanation: "बृहस्पतिको गुरुत्वाकर्षण प्रभाव र orbital resonances ले पिण्डहरूलाई जोडेर ग्रह बन्न नदिएर क्षुद्रग्रह पेटीका रूपमा राखे।"
  },
  {
    id: "ast-316",
    question: "खगोलशास्त्रमा 'फोटोमेट्री' (Photometry) ले मुख्यतः के नाप्छ?",
    options: [
      "खगोलीय पिण्डको रासायनिक सूत्र",
      "चुम्बकीय ध्रुवको कोण",
      "हावाको चाप",
      "तारा वा पिण्डबाट आउने प्रकाशको तीव्रता/चमक"
    ],
    answerIndex: 3,
    explanation: "Photometry ले निश्चित तरङ्गदैर्ध्य वा फिल्टरमा खगोलीय वस्तुको चमक (flux/magnitude) सटीक रूपमा मापन गर्छ।"
  },
  {
    id: "ast-317",
    question: "रेडियो खगोलशास्त्रमा हाइड्रोजन परमाणुको '२१-सेन्टिमिटर लाइन' (HI line) किन महत्त्वपूर्ण छ?",
    options: [
      "चिसो तटस्थ हाइड्रोजन ग्याँस नक्साङ्कन गर्न",
      "सूर्यग्रहण रोक्न",
      "पृथ्वीको भूकम्प नाप्न",
      "चन्द्रमाको माटो पगाल्न"
    ],
    answerIndex: 0,
    explanation: "२१-सेन्टिमिटर रेडियो तरङ्गले धुलो छिचोल्दै आकाशगङ्गाको चिसो neutral hydrogen वितरण देखाउन मद्दत गर्छ।"
  },
  {
    id: "ast-318",
    question: "अत्यन्त छिटो घुम्ने र छोटो अवधिको (millisecond) पल्सेस दिने न्यूट्रोन तारालाई के भनिन्छ?",
    options: [
      "रेड जायन्ट",
      "मिलिसेकेन्ड पल्सर (Millisecond pulsar)",
      "एस्टरोइड",
      "कोमा"
    ],
    answerIndex: 1,
    explanation: "केही millisecond पल्सरहरूले प्रति सेकेन्ड सयौँ पटक घुम्दै अत्यन्त नियमित रेडियो पल्सेस पठाउँछन्।"
  },
  {
    id: "ast-319",
    question: "सौर्य प्रणालीबाहिर 'प्रोक्सिमा सेन्टौरी' तारा वरिपरि पत्ता लागेको 'Proxima Centauri b' कस्तो प्रकारको पिण्ड हो?",
    options: [
      "ग्यास जायन्ट",
      "पुछ्रेतारा",
      "चट्टानी एक्सोप्लानेट (बासयोग्य क्षेत्र नजिक)",
      "न्यूट्रोन तारा"
    ],
    answerIndex: 2,
    explanation: "Proxima Centauri b सूर्यको सबैभन्दा नजिकको तारा प्रणालीमा रहेको चट्टानी exoplanet हो।"
  },
  {
    id: "ast-320",
    question: "आफ्नो host star को अगाडिबाट ग्रह पार हुँदा ग्रहको वायुमण्डलले ताराको प्रकाशको अंश सोस्ने विधि के हो?",
    options: [
      "प्यारल्याक्स विधि",
      "सोलार विन्ड विधि",
      "स्यारोस विधि",
      "ट्रान्समिसन स्पेक्ट्रोस्कोपी (Transmission spectroscopy)"
    ],
    answerIndex: 3,
    explanation: "Transit का बेला ताराको प्रकाश ग्रहको वायुमण्डल हुँदै आउँदा अवशोषण रेखाबाट वायुमण्डलीय ग्याँसको संकेत अध्ययन गर्न सकिन्छ।"
  },
  {
    id: "ast-321",
    question: "कुनै ताराको कक्षमा ताराको गुरुत्वाकर्षणले ग्रहमा र ग्रहको गुरुत्वाकर्षणले तारामा पर्ने सन्तुलन बिन्दुलाई के भनिन्छ?",
    options: [
      "ब्यारिसेन्टर (Barycenter)",
      "अम्ब्रा",
      "पेनम्ब्रा",
      "इक्विनक्स"
    ],
    answerIndex: 0,
    explanation: "तारा र ग्रह दुवै आफ्नो साझा center of mass (barycenter) वरिपरि परिक्रमा गर्छन्।"
  },
  {
    id: "ast-322",
    question: "ब्रह्माण्डको विस्तारमा 'रेडशिफ्ट z' बढ्दै जाँदा हामी सामान्यतः ब्रह्माण्डको कुन अवस्था अवलोकन गरिरहेका हुन्छौँ?",
    options: [
      "भविष्यको १०० अर्ब वर्षपछिको अवस्था",
      "अधिक पुरानो (अतीतको) ब्रह्माण्डीय अवस्था",
      "पृथ्वीको भित्री कोर",
      "चन्द्रमाको सतह"
    ],
    answerIndex: 1,
    explanation: "प्रकाशको गति सीमित भएकाले टाढाका र उच्च redshift भएका वस्तुबाट आएको प्रकाशले ब्रह्माण्डको अतीतको अवस्था देखाउँछ।"
  },
  {
    id: "ast-323",
    question: "सौर्य प्रणालीको सुरुवातमा सूर्य बन्दै गर्दा त्यसको बाहिरी भागमा ग्यास/धुलो जम्मा भई बनेका ठूला पिण्डलाई के भनिन्छ?",
    options: [
      "सोलार फ्लेयर",
      "सनस्पट",
      "प्रोटोप्लानेट्स (Protoplanets)",
      "एक्लिप्टिक"
    ],
    answerIndex: 2,
    explanation: "Planetesimals जोडिएर बनेका ठूला ग्रह-पूर्व पिण्डहरूलाई protoplanets भनिन्छ।"
  },
  {
    id: "ast-324",
    question: "पृथ्वीको घूर्णन अक्ष सूर्यतिर वा सूर्यबाट टाढा नढल्किने वर्षका दुई विशेष दिन कुन हुन्?",
    options: [
      "सोलस्टिस",
      "पेरिजी र एपोजी",
      "अम्ब्रा र पेनम्ब्रा",
      "इक्विनक्स (Equinoxes — वसन्त र शरद विषुव)"
    ],
    answerIndex: 3,
    explanation: "Equinoxes का बेला घूर्णन अक्ष सौर्य दिशाको सापेक्षमा तटस्थ रहन्छ र दिन-रात प्रायः सन्तुलित हुन्छन्।"
  },
  {
    id: "ast-325",
    question: "सूर्यको apparent declination उत्तरी वा दक्षिणी चरममा पुग्ने वर्षका दुई दिनलाई के भनिन्छ?",
    options: [
      "सोलस्टिस (Solstices — ग्रीष्म र शिशिर अयनान्त)",
      "इक्विनक्स",
      "अकल्टेसन",
      "ट्रान्जिट"
    ],
    answerIndex: 0,
    explanation: "Solstices मा मध्याह्नको सूर्य उत्तरी वा दक्षिणी चरम उचाइमा पुग्छ र दिन-रातको लम्बाइमा चरम अवस्था देखिन्छ।"
  },
  {
    id: "ast-326",
    question: "खगोलशास्त्रमा 'सिडेरियल अवधि' (Sidereal period) केको सापेक्षमा नापिन्छ?",
    options: [
      "पृथ्वीको समुद्री छालको सापेक्षमा",
      "टाढाका स्थिर पृष्ठभूमि ताराहरूको सापेक्षमा",
      "बादलको गतिको सापेक्षमा",
      "चुम्बकीय कम्पासको सापेक्षमा"
    ],
    answerIndex: 1,
    explanation: "Sidereal period ले पृष्ठभूमि ताराहरूको सापेक्षमा एक पूर्ण कक्षीय वा घूर्णन चक्र पूरा गर्न लाग्ने समय नाप्छ।"
  },
  {
    id: "ast-327",
    question: "खगोलशास्त्रमा 'सिनोडिक अवधि' (Synodic period) केको सापेक्षमा नापिन्छ?",
    options: [
      "चन्द्रमाको रङको सापेक्षमा",
      "पृथ्वीको भूकम्पको सापेक्षमा",
      "सूर्य वा ग्रहसँगको पुनरावृत्त सापेक्षिक स्थिति/कलाको सापेक्षमा",
      "ध्वनिको गतिको सापेक्षमा"
    ],
    answerIndex: 2,
    explanation: "Synodic period ले सूर्य र पृथ्वीको सापेक्षिक स्थितिमा उही कला वा संरेखण दोहोरिन लाग्ने समय जनाउँछ।"
  },
  {
    id: "ast-328",
    question: "कुनै ग्रह सूर्यको विपरीत दिशामा (पृथ्वी बीचमा परेर) देखिने कक्षीय अवस्थालाई के भनिन्छ?",
    options: [
      "कन्जन्सन",
      "क्वाड्रेचर",
      "इक्लिप्स",
      "अपोजिसन (Opposition)"
    ],
    answerIndex: 3,
    explanation: "बाहिरी ग्रह (जस्तै Mars वा Jupiter) सूर्यको ठ्याक्कै विपरीत दिशामा आकाशमा देखिँदा opposition मा हुन्छ।"
  },
  {
    id: "ast-329",
    question: "सूर्य र अर्को खगोलीय पिण्ड पृथ्वीबाट हेर्दा एउटै दिशामा नजिक वा संरेखित देखिने अवस्थालाई के भनिन्छ?",
    options: [
      "कन्जन्सन (Conjunction)",
      "अपोजिसन",
      "अम्ब्रा",
      "प्यारल्याक्स"
    ],
    answerIndex: 0,
    explanation: "आकाशमा सूर्यसँग उही right ascension वा ecliptic longitude मा देखिने अवस्थालाई conjunction भनिन्छ।"
  },
  {
    id: "ast-330",
    question: "ब्रह्माण्डको विस्तार हुँदै जाँदा 'हबल टेन्सन' (Hubble tension) के विषयसँग सम्बन्धित छ?",
    options: [
      "पृथ्वीको वायुमण्डलीय चाप",
      "प्रारम्भिक ब्रह्माण्ड र स्थानीय ब्रह्माण्डबाट मापन गरिएका विस्तार दर (H_0) बीचको भिन्नता",
      "चन्द्रमाको ज्वारभाटा",
      "सूर्यको सनस्पट संख्या"
    ],
    answerIndex: 1,
    explanation: "CMB/प्रारम्भिक ब्रह्माण्ड मोडेल र Cepheids/supernovae जस्ता स्थानीय दूरी मापनबाट आउने Hubble constant मानबीचको फरकलाई Hubble tension भनिन्छ।"
  },
  {
    id: "ast-331",
    question: "सौर्य प्रणालीमा 'ग्यास जायन्ट' भनिने ग्रहहरू मुख्यतः कुन तत्वहरूले बनेका छन्?",
    options: [
      "फलाम र सिसा मात्र",
      "सोडियम र क्लोरिन मात्र",
      "हाइड्रोजन र हिलियम",
      "क्याल्सियम र कार्बन"
    ],
    answerIndex: 2,
    explanation: "बृहस्पति र शनि जस्ता gas giants को मुख्य पिण्ड हाइड्रोजन र हिलियममा आधारित छ।"
  },
  {
    id: "ast-332",
    question: "सौर्य प्रणालीमा 'आइस जायन्ट' (Ice giants) भनिने ग्रहहरू कुन हुन्?",
    options: [
      "बुध र शुक्र",
      "पृथ्वी र मङ्गल",
      "बृहस्पति र शनि",
      "अरुण (Uranus) र नेप्चुन (Neptune)"
    ],
    answerIndex: 3,
    explanation: "Uranus र Neptune मा हाइड्रोजन/हिलियमसँगै पानी, अमोनिया र मिथेनजस्ता बरफिला/वाष्पशील यौगिकको बाक्लो आवरण हुन्छ।"
  },
  {
    id: "ast-333",
    question: "खगोलशास्त्रमा 'रोश लोब' (Roche lobe) बाइनरी तारा प्रणालीमा किन महत्त्वपूर्ण छ?",
    options: [
      "एउटा ताराको पदार्थ अर्को तारामा स्थानान्तरण (mass transfer) हुने सीमा देखाउने भएकाले",
      "सूर्यग्रहणको समय नाप्न",
      "पृथ्वीको ऋतु बदल्न",
      "चन्द्रमाको खाल्डो गन्न"
    ],
    answerIndex: 0,
    explanation: "बाइनरी प्रणालीमा तारा आफ्नो Roche lobe भरिँदा पदार्थ साथी तारामा बग्न सक्छ, जसले nova वा accretion घटना निम्त्याउन सक्छ।"
  },
  {
    id: "ast-334",
    question: "सेतो ड्वार्फ (White dwarf) ताराले साथी ताराबाट पदार्थ तानेर चन्द्रशेखर सीमा पार गर्दा हुन सक्ने विस्फोट के हो?",
    options: [
      "सोलार विन्ड",
      "टाइप Ia सुपरनोभा (Type Ia supernova)",
      "लुनार इक्लिप्स",
      "अरोरा"
    ],
    answerIndex: 1,
    explanation: "बाइनरी प्रणालीमा सेतो ड्वार्फको पिण्ड सीमा नाघ्दा हुने thermonuclear विस्फोटलाई Type Ia supernova भनिन्छ।"
  },
  {
    id: "ast-335",
    question: "ब्रह्माण्डको ठूलो ग्यालेक्सी क्लस्टरहरूमध्ये अत्यन्त भारी क्लस्टरका रूपमा चिनिने 'El Gordo' के हो?",
    options: [
      "सौर्य प्रणालीको पुछ्रेतारा",
      "पृथ्वीको उपग्रह",
      "विशाल ग्यालेक्सी क्लस्टर",
      "सानो क्षुद्रग्रह"
    ],
    answerIndex: 2,
    explanation: "El Gordo (ACT-CL J0102-4915) अत्यन्त ठूलो पिण्ड र तातो एक्स-रे ग्याँस भएको टाढाको galaxy cluster हो।"
  },
  {
    id: "ast-336",
    question: "खगोलशास्त्रमा 'आयोनाइज्ड ग्याँस' र 'प्लाज्मा' बीचको साझा विशेषता के हो?",
    options: [
      "तिनीहरूमा परमाणु हुँदैनन्",
      "तिनीहरू सधैँ चिसो ठोस हुन्छन्",
      "तिनीहरू चुम्बकीय हुँदैनन्",
      "तिनीहरूमा स्वतन्त्र इलेक्ट्रोन र आयनहरू रहने भएकाले विद्युत/चुम्बकीय क्षेत्रसँग प्रतिक्रिया गर्छन्"
    ],
    answerIndex: 3,
    explanation: "आयनित ग्याँस/प्लाज्मामा स्वतन्त्र आवेशित कण रहने भएकाले चुम्बकीय क्षेत्र र विद्युत प्रवाहसँग सशक्त रूपमा अन्तरक्रिया गर्छ।"
  },
  {
    id: "ast-337",
    question: "खगोलशास्त्रमा 'एन्टीम्याटर' (Antimatter) को प्रोटोनको विपरीत कण के हो?",
    options: [
      "एन्टीप्रोटोन (Antiproton)",
      "न्यूट्रिनो",
      "फोटोन",
      "क्वार्क"
    ],
    answerIndex: 0,
    explanation: "Antiproton को पिण्ड प्रोटोनजस्तै भए पनि विद्युत आवेश विपरीत (ऋणात्मक) हुन्छ।"
  },
  {
    id: "ast-338",
    question: "इलेक्ट्रोनको एन्टीपार्टिकल (विपरीत आवेश भएको कण) लाई के भनिन्छ?",
    options: [
      "न्यूट्रोन",
      "पोजिट्रोन (Positron)",
      "ग्लुअन",
      "ग्र्याभिटोन"
    ],
    answerIndex: 1,
    explanation: "Positron इलेक्ट्रोनको antimatter साथी हो, जसको आवेश धनात्मक (+1e) हुन्छ।"
  },
  {
    id: "ast-339",
    question: "ब्ल्याक होलको इभेन्ट होराइजन नजिक क्वान्टम प्रभावबाट अत्यन्त मन्द विकिरण निस्कने सैद्धान्तिक अवधारणा के हो?",
    options: [
      "केप्लर विकिरण",
      "सोलार विकिरण",
      "हकिङ विकिरण (Hawking radiation)",
      "रेले विकिरण"
    ],
    answerIndex: 2,
    explanation: "Stephen Hawking ले प्रस्ताव गरेको Hawking radiation अनुसार ब्ल्याक होलले अत्यन्त ढिलो तापीय विकिरण गुमाउन सक्छ।"
  },
  {
    id: "ast-340",
    question: "सौर्य प्रणालीको उत्पत्ति सम्बन्धी 'नेबुलर हाइपोथेसिस' (Nebular hypothesis) को मूल विचार के हो?",
    options: [
      "ग्रहहरू पहिले बनेर सूर्य बाहिरबाट आयो",
      "पृथ्वीको ज्वालामुखीबाट सूर्य बन्यो",
      "ब्रह्माण्ड एकै दिनमा स्थिर भयो",
      "घुम्ने ग्यास र धुलोको नेबुला खुम्चिएर केन्द्रमा तारा र डिस्कमा ग्रह बने"
    ],
    answerIndex: 3,
    explanation: "Nebular hypothesis अनुसार घुम्ने आणविक बादल/डिस्कको गुरुत्वाकर्षणीय खुम्चाइबाट तारा र ग्रह प्रणाली विकसित हुन्छ।"
  },
  {
    id: "ast-341",
    question: "ताराको स्पेक्ट्रममा हिलियम अवशोषण रेखाहरू स्पष्ट देखिने स्पेक्ट्रल वर्ग कुन हो?",
    options: [
      "O र B वर्ग",
      "M र K वर्ग मात्र",
      "पृथ्वीको वर्ग",
      "चन्द्रमाको वर्ग"
    ],
    answerIndex: 0,
    explanation: "उच्च सतह तापक्रम भएका O र B ताराहरूमा neutral वा ionized helium का स्पष्ट spectral lines देखिन्छन्।"
  },
  {
    id: "ast-342",
    question: "सूर्यको चुम्बकीय ध्रुवहरू प्रत्येक करिब कति वर्षमा उल्टिने (polarity reversal) क्रम देखिन्छ?",
    options: [
      "प्रत्येक १ दिनमा",
      "प्रत्येक करिब ११ वर्षको सोलार चक्रमा",
      "प्रत्येक १,०००,००० वर्षमा",
      "कहिले नउल्टिने"
    ],
    answerIndex: 1,
    explanation: "सूर्यको करिब ११ वर्षे चुम्बकीय चक्रको अधिकतम चरण वरिपरि सौर्य चुम्बकीय ध्रुव उल्टिने प्रक्रिया हुन्छ।"
  },
  {
    id: "ast-343",
    question: "सौर्य प्रणालीमा 'जोभियन ग्रह' (Jovian planets) भन्नाले कस्ता ग्रह जनाइन्छ?",
    options: [
      "बुध र मङ्गल",
      "पृथ्वी र शुक्र",
      "बृहस्पति र शनि (तथा कहिलेकाहीँ बाहिरी जायन्टहरू)",
      "सेरेस र प्लुटो"
    ],
    answerIndex: 2,
    explanation: "Jovian भन्ने शब्द बृहस्पति (Jupiter) सँग सम्बन्धित छ र विशाल ग्यास/बाहिरी ग्रहहरूलाई जनाउन प्रयोग हुन्छ।"
  },
  {
    id: "ast-344",
    question: "कुनै ताराको जीवनमा सबैभन्दा लामो समय (मुख्य अनुक्रममा) के प्रक्रिया चलिरहन्छ?",
    options: [
      "फलाम फ्युजन",
      "ब्ल्याक होल बन्ने प्रक्रिया",
      "सुपरनोभा विस्फोट",
      "कोरमा हाइड्रोजन फ्युजन गरी हिलियम बनाउने प्रक्रिया"
    ],
    answerIndex: 3,
    explanation: "ताराको कुल जीवनको अधिकांश समय कोरमा हाइड्रोजनलाई हिलियममा fuse गर्दै main sequence मा बित्छ।"
  },
  {
    id: "ast-345",
    question: "खगोलशास्त्रमा 'सुपरनोभा' बाट बनेका भारी तत्वहरू (जस्तै अक्सिजन, फलाम आदि) ले ब्रह्माण्डमा के भूमिका खेल्छन्?",
    options: [
      "पछिल्ला तारा, ग्रह र चट्टानी संसार बन्न कच्चा पदार्थ दिन्छन्",
      "प्रकाशलाई रोक्छन्",
      "गुरुत्वाकर्षण शून्य बनाउँछन्",
      "दिन-रात हटाउँछन्"
    ],
    answerIndex: 0,
    explanation: "Supernovae र stellar winds ले अन्तरतारकीय माध्यममा भारी तत्व फैलाउँछन्, जसबाट नयाँ तारा र ग्रहहरू बन्छन्।"
  },
  {
    id: "ast-346",
    question: "खगोलशास्त्रमा 'एस्ट्रोनोमिकल युनिट' (1 AU) कसरी परिभाषित गरिन्छ?",
    options: [
      "चन्द्रमाको व्यास बराबर",
      "पृथ्वी र सूर्यबीचको औसत दूरी (~१.४९६ × १०⁸ किमी)",
      "मिल्की वेको व्यास बराबर",
      "प्रकाशले एक वर्षमा हिँड्ने दूरी"
    ],
    answerIndex: 1,
    explanation: "1 AU सौर्य प्रणालीभित्र दूरी नाप्न प्रयोग हुने मानक एकाइ हो, जुन औसत Earth–Sun दूरीसँग मिल्छ।"
  },
  {
    id: "ast-347",
    question: "खगोलशास्त्रमा 'हाइड्रोस्ट्याटिक इक्विलिब्रियम' (Hydrostatic equilibrium) ले ताराको भित्र के सन्तुलन देखाउँछ?",
    options: [
      "सौर्य हावा र समुद्री छालको सन्तुलन",
      "चन्द्रमाको कला र ग्रहणको सन्तुलन",
      "भित्री तहको तौल/गुरुत्वाकर्षण र बाहिरी थर्मल/रेडिएसन चापको सन्तुलन",
      "दिन र रातको सन्तुलन"
    ],
    answerIndex: 2,
    explanation: "ताराको प्रत्येक तहमा गुरुत्वाकर्षणले भित्र तान्ने बल र ग्याँस/विकिरण चापले बाहिर धकेल्ने बल सन्तुलित रहन्छ।"
  },
  {
    id: "ast-348",
    question: "ब्रह्माण्डको अवलोकनयोग्य भागमा सामान्य पदार्थ, डार्क म्याटर र डार्क इनर्जीमध्ये कुन घटकले सबैभन्दा ठूलो हिस्सा ओगट्छ?",
    options: [
      "सामान्य बारियोनिक पदार्थ (~५%)",
      "डार्क म्याटर (~२५%+)",
      "सौर्य धुलो (~५०%)",
      "डार्क इनर्जी (~६८%+)"
    ],
    answerIndex: 3,
    explanation: "Standard ΛCDM cosmology अनुसार ब्रह्माण्डको कुल ऊर्जा घनत्वमा dark energy को हिस्सा सबैभन्दा ठूलो (~६८%+) छ।"
  },
  {
    id: "ast-349",
    question: "विशाल रेडियो ग्यालेक्सी 'Alcyoneus' को रेडियो लोबहरू किन लाखौँ light-years टाढासम्म फैलिएका हुन्छन्?",
    options: [
      "केन्द्रीय सुपरम्यासिभ ब्ल्याक होलबाट निस्कने प्लाज्मा जेट्सले बाहिरी माध्यममा ऊर्जा पुर्‍याउने भएकाले",
      "ती लोबहरू ठोस ग्रह भएकाले",
      "सूर्यको गुरुत्वले तानेर",
      "पृथ्वीको वायुमण्डलले फैलाएर"
    ],
    answerIndex: 0,
    explanation: "सक्रिय ब्ल्याक होलबाट निस्कने उच्च-ऊर्जा जेट्सले अन्तरग्यालेक्टिक माध्यममा विशाल रेडियो लोबहरू बनाउँछन्।"
  },
  {
    id: "ast-350",
    question: "अत्यन्त भारी सुपरम्यासिभ ब्ल्याक होलहरूको इभेन्ट होराइजन (Schwarzschild radius) किन अत्यन्त विशाल हुन सक्छ?",
    options: [
      "तिनीहरूमा भित्रबाट बाहिर निस्कने प्रकाश हुन्छ",
      "Schwarzschild radius पिण्ड (M) सँग सिधा समानुपातिक हुने भएकाले",
      "तिनीहरू पृथ्वीको नजिक हुन्छन्",
      "तिनीहरूमा गुरुत्वाकर्षण कम हुन्छ"
    ],
    answerIndex: 1,
    explanation: "r_s = 2GM/c² अनुसार पिण्ड जति ठूलो हुन्छ, event horizon को त्रिज्या पनि त्यति नै ठूलो हुन्छ।"
  },
  {
    id: "ast-351",
    question: "सूर्यको कोरबाट बाहिरतिर ताप स्थानान्तरण हुने क्रममा 'कन्भेक्टिभ जोन' (Convective zone) मा के प्रक्रिया चल्छ?",
    options: [
      "चिसो प्लाज्मा खस्ने र तातो प्लाज्मा माथि उठ्ने संवहन धारा",
      "ठोस चट्टानको प्लेट टेक्टोनिक्स",
      "आणविक विखण्डन (fission)",
      "रासायनिक अक्सिडेसन"
    ],
    answerIndex: 0,
    explanation: "Convective zone मा तातो ग्याँस/प्लाज्मा माथि उठ्छ, सेलाउँछ र तल खस्छ, जसले सतहतिर ऊर्जा पुर्‍याउँछ।"
  },
  {
    id: "ast-352",
    question: "पृथ्वीको वायुमण्डलमा ओजोन तह (Ozone layer) मुख्यतः कुन तहमा पाइन्छ?",
    options: [
      "थर्मोस्फियर",
      "स्ट्र्याटोस्फियर (Stratosphere)",
      "एक्सोस्फियर",
      "मेसोस्फियर मात्र"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको अधिकांश ओजोन stratosphere मा रहन्छ र हानिकारक सौर्य अल्ट्राभायोलेट विकिरण सोस्न मद्दत गर्छ।"
  },
  {
    id: "ast-353",
    question: "कुनै खगोलीय पिण्डको सतहमा गुरुत्वाकर्षण नभएको अवस्था भएमा (शून्य गुरुत्व) त्यहाँ के हुँदैन?",
    options: [
      "फोटोनको गति",
      "परमाणुको संख्या",
      "वस्तुको तौल (mg) र गुरुत्वाकर्षणजन्य दबाव",
      "इलेक्ट्रोनको आवेश"
    ],
    answerIndex: 2,
    explanation: "गुरुत्वाकर्षण शून्य हुँदा पिण्ड (mass) कायम रहे पनि गुरुत्वाकर्षणजन्य तौल र दबाव रहँदैन।"
  },
  {
    id: "ast-354",
    question: "खगोलशास्त्रमा 'बाइनरी स्टार' (Binary star) प्रणाली भन्नाले के बुझिन्छ?",
    options: [
      "दुई फरक आकाशगङ्गाको टक्कर",
      "सूर्यको दुईवटा छाया",
      "पृथ्वीका दुई चन्द्रमा",
      "साझा गुरुत्व केन्द्र वरिपरि परिक्रमा गर्ने दुई ताराको जोडी"
    ],
    answerIndex: 3,
    explanation: "Binary stars गुरुत्वाकर्षणले बाँधिएर आफ्नो साझा barycenter वरिपरि घुम्ने दुई ताराको प्रणाली हो।"
  },
  {
    id: "ast-355",
    question: "पृथ्वीबाट हेर्दा दुई तारा नजिक देखिए पनि वास्तवमा गुरुत्वले नबाँधिएका भए तिनलाई के भनिन्छ?",
    options: [
      "अप्टिकल डबल (Optical double)",
      "सुपरनोभा जोडी",
      "मिलिसेकेन्ड पल्सर",
      "क्वासार् जोडी"
    ],
    answerIndex: 0,
    explanation: "दृष्टिरेखामा एउटै दिशामा देखिए पनि फरक दूरीमा रहेका र गुरुत्वले नबाँधिएका ताराहरूलाई optical double भनिन्छ।"
  },
  {
    id: "ast-356",
    question: "पृथ्वीबाट हेर्दा सबैभन्दा चम्किलो देखिने रातको तारा (सूर्यबाहेक) कुन हो?",
    options: [
      "बेटेलज्युज",
      "सिरियस (Sirius / Dog Star)",
      "रिगेल",
      "अन्टारेस"
    ],
    answerIndex: 1,
    explanation: "Sirius पृथ्वीको रातको आकाशमा देखिने सबैभन्दा चम्किलो तारा हो (आंशिक रूपमा यसको नजिकको दूरी र उच्च चमकले)।"
  },
  {
    id: "ast-357",
    question: "ओरायन (Orion) तारामण्डलमा देखिने रातो सुपरजायन्ट तारा कुन हो?",
    options: [
      "सिरियस",
      "पोलारिस",
      "बेटेलज्युज (Betelgeuse)",
      "भेगा"
    ],
    answerIndex: 2,
    explanation: "Betelgeuse ओरायन तारामण्डलको प्रसिद्ध रातो सुपरजायन्ट तारा हो।"
  },
  {
    id: "ast-358",
    question: "सौर्य प्रणालीमा 'रिंग प्रणाली' भएका चार ग्रहमध्ये सबैभन्दा कम घनत्व र सबैभन्दा चम्किलो रिंग कुन ग्रहको छ?",
    options: [
      "बृहस्पति",
      "अरुण",
      "नेप्चुन",
      "शनि (Saturn)"
    ],
    answerIndex: 3,
    explanation: "शनि को रिंग प्रणाली विशाल र अत्यन्त स्पष्ट छ, जुन मुख्यतः बरफका कण र चट्टानी अवशेषबाट बनेको छ।"
  },
  {
    id: "ast-359",
    question: "सौर्य प्रणालीमा 'मङ्गल' ग्रहमा देखिने ऋतुअनुसार फेरिने ध्रुवीय बरफका टोपी (polar ice caps) केबाट बनेका हुन्छन्?",
    options: [
      "पानीको बरफ र सुक्खा बरफ (ठोस CO2)",
      "तरल फलाम",
      "सल्फ्युरिक एसिडको समुद्र",
      "तामाको पाता"
    ],
    answerIndex: 0,
    explanation: "मङ्गलको उत्तरी र दक्षिणी ध्रुवमा पानीको बरफसँगै जमा भएको कार्बन डाइअक्साइड (dry ice) को पत्र पाइन्छ।"
  },
  {
    id: "ast-360",
    question: "सौर्य प्रणालीको कुन ग्रहमा अत्यन्त पातलो वायुमण्डल र ठूला impact craters (जस्तै Caloris Basin) देखिन्छन्?",
    options: [
      "शनि",
      "बुध (Mercury)",
      "नेप्चुन",
      "बृहस्पति"
    ],
    answerIndex: 1,
    explanation: "बुध (Mercury) मा बाक्लो वायुमण्डल र मौसम चक्र नभएकाले प्राचीन impact craters राम्ररी संरक्षित छन्।"
  },
  {
    id: "ast-361",
    question: "अन्तरिक्षमा 'स्लिंगशट' (Slingshot / Gravity assist) गर्दा यानको ऊर्जा परिवर्तन केबाट आउँछ?",
    options: [
      "यानको रङ बदलिएर",
      "पृथ्वीको चुम्बकले मात्र",
      "ग्रहको कक्षीय गति र गुरुत्वाकर्षण अन्तरक्रियाबाट",
      "सूर्यको ग्रहणबाट"
    ],
    answerIndex: 2,
    explanation: "यान ग्रहको गुरुत्व क्षेत्रमा मोडिँदा ग्रहको कक्षीय गतिको सापेक्षमा यानको सौर्य वेग/ऊर्जा बढ्न वा घट्न सक्छ।"
  },
  {
    id: "ast-362",
    question: "रकेट प्रक्षेपणमा 'मल्टी-स्टेज रकेट' (Multi-stage rocket) किन प्रयोग गरिन्छ?",
    options: [
      "रकेटको लम्बाइ बढाउन मात्र",
      "रकेटलाई पानीमा डुबाउन",
      "वायुमण्डलको चाप घटाउन",
      "सकिएको इन्धन ट्याङ्की र इन्जिनको मृत भार फालेर बाँकी पिण्डको गति बढाउन"
    ],
    answerIndex: 3,
    explanation: "रकेट समीकरणअनुसार खाली ट्याङ्की र अतिरिक्त संरचना छुट्याउँदा बाँकी चरणले कम पिण्डसहित उच्च velocity change पाउन सक्छ।"
  },
  {
    id: "ast-363",
    question: "खगोलशास्त्रमा 'इन्फ्रारेड' (Infrared) तरङ्गले धुलो भरिएको नेबुला किन सजिलै छिचोल्न सक्छ?",
    options: [
      "लामो तरङ्गदैर्ध्य भएकाले साना धुलोका कणबाट कम छरिन्छ (less scattering)",
      "इन्फ्रारेडमा प्रकाशको गति अनन्त हुन्छ",
      "धुलोले इन्फ्रारेडलाई धकेल्छ",
      "इन्फ्रारेडमा गुरुत्वाकर्षण हुँदैन"
    ],
    answerIndex: 0,
    explanation: "अन्तरतारकीय धुलोका कणको आकारको तुलनामा इन्फ्रारेड तरङ्गदैर्ध्य लामो हुने भएकाले scattering कम हुन्छ र भित्री संरचना देखिन्छ।"
  },
  {
    id: "ast-364",
    question: "गामा-रे (Gamma-ray) खगोलशास्त्रले ब्रह्माण्डका कस्ता घटना अध्ययन गर्न मद्दत गर्छ?",
    options: [
      "कोठाको तापक्रमको पानी",
      "पल्सर, ब्ल्याक होल जेट्स, सुपरनोभा र गामा-रे बर्स्ट जस्ता उच्च-ऊर्जा घटना",
      "बादलको आकार",
      "दिनको समय"
    ],
    answerIndex: 1,
    explanation: "Gamma rays अत्यन्त उच्च ऊर्जा भएका फोटोन हुन्, जसले ब्रह्माण्डका अति-ऊर्जावान कण र विस्फोट प्रक्रिया देखाउँछन्।"
  },
  {
    id: "ast-365",
    question: "एक्स-रे (X-ray) खगोलशास्त्रले कुन अवस्थाको खगोलीय पदार्थ पत्ता लगाउन उपयोगी छ?",
    options: [
      "अत्यन्त चिसो बरफको ढिक्का",
      "बालुवाको मरुभूमि",
      "लाखौँ केल्भिन तापक्रमका ताता ग्याँस र accretion disks",
      "सामान्य हावा"
    ],
    answerIndex: 2,
    explanation: "ब्ल्याक होल वरिपरिको accretion disk वा galaxy clusters भित्रको तातो ग्याँस लाखौँ डिग्रीमा तातेर X-rays उत्सर्जन गर्छ।"
  },
  {
    id: "ast-366",
    question: "अन्तरिक्षमा 'सोलार पाल' (Solar sail) ले कसरी प्रणोदन (propulsion) प्राप्त गर्छ?",
    options: [
      "डिजेल इन्जिन चलाएर",
      "समुद्रको हावा तान्दै",
      "पृथ्वीको कक्षबाट धकेलेर",
      "सौर्य प्रकाशका फोटोनहरूको संवेग स्थानान्तरण (radiation pressure) बाट"
    ],
    answerIndex: 3,
    explanation: "हल्का र परावर्तक पालमा सौर्य फोटोन ठोक्किँदा निरन्तर सानो बल लाग्छ, जसले लामो समयमा गति बढाउन सक्छ।"
  },
  {
    id: "ast-367",
    question: "पृथ्वीको कक्षमा 'एपोजी' र 'पेरिजी' बीचको औसत दूरीलाई के भनिन्छ?",
    options: [
      "चन्द्रमाको कक्षको सेमी-मेजर एक्सिस (~३८४,४०० किमी)",
      "एक प्रकाश वर्ष",
      "१० एस्ट्रोनोमिकल युनिट",
      "सूर्यको व्यास"
    ],
    answerIndex: 0,
    explanation: "दीर्घवृत्ताकार कक्षमा perigee र apogee को औसतले semi-major axis जनाउँछ, जुन पृथ्वी-चन्द्रमा दूरीमा करिब ३८४,४०० किमी छ।"
  },
  {
    id: "ast-368",
    question: "सौर्य प्रणालीमा 'कन्जन्सन' हुँदा ग्रह पृथ्वीबाट हेर्दा सूर्यको नजिक पर्ने भएकाले किन प्रायः अवलोकन गर्न कठिन हुन्छ?",
    options: [
      "ग्रह गायब हुने भएकाले",
      "सूर्यको तीव्र उज्यालो र चमकले ग्रहको प्रकाश ढाकिने भएकाले",
      "ग्रह रकेट बनेर उड्ने भएकाले",
      "पृथ्वीको रात नहुने भएकाले"
    ],
    answerIndex: 1,
    explanation: "Conjunction नजिक ग्रह सूर्यको दिशामा पर्ने भएकाले सूर्यको चमक र दिउँसोको उज्यालोले देख्न गाह्रो हुन्छ।"
  },
  {
    id: "ast-369",
    question: "बाहिरी ग्रह (जस्तै मङ्गल वा बृहस्पति) 'अपोजिसन' (Opposition) मा हुँदा पृथ्वीका लागि के विशेष अवस्था बन्छ?",
    options: [
      "ग्रह दिउँसो मात्र देखिन्छ",
      "ग्रह सूर्यग्रहणमा पर्छ",
      "ग्रह पृथ्वीको तुलनात्मक नजिक पर्छ र रातभरि आकाशमा देखिन सक्छ",
      "ग्रहको गुरुत्वाकर्षण शून्य हुन्छ"
    ],
    answerIndex: 2,
    explanation: "Opposition मा ग्रह सूर्यको विपरीत दिशामा हुँदा सूर्यास्तसँगै उदाउँछ, मध्यराततिर उच्च हुन्छ र पृथ्वीसँग तुलनात्मक नजिक पर्छ।"
  },
  {
    id: "ast-370",
    question: "सौर्य प्रणालीमा 'प्राइम मेरिडियन' वा 'लङ्जिट्युड' खगोलीय पिण्डहरूमा किन परिभाषित गरिन्छ?",
    options: [
      "सूर्यको ताप नाप्न",
      "चन्द्रमाको कला गन्न",
      "ब्ल्याक होल बनाउन",
      "सतहका स्थान, क्रेटर र भू-संरचनाको सटीक निर्देशाङ्क (coordinates) तोक्न"
    ],
    answerIndex: 3,
    explanation: "ग्रह, चन्द्रमा र क्षुद्रग्रहका नक्साङ्कन र ल्यान्डर/रोभर स्थान तोक्न cartographic coordinate प्रणाली प्रयोग गरिन्छ।"
  },
  {
    id: "ast-371",
    question: "खगोलशास्त्रमा 'एक्लिप्स सिजन' (Eclipse season) वर्षमा कति पटक आउँछ?",
    options: [
      "प्रायः वर्षमा दुई पटक (चन्द्रमाको कक्षीय nodes सूर्यतिर संरेखित हुँदा)",
      "हरेक १०० वर्षमा एक पटक",
      "हरेक दिन दुई पटक",
      "कहिले नआउने"
    ],
    answerIndex: 0,
    explanation: "चन्द्रमाको कक्षीय nodes पृथ्वी-सूर्य रेखामा परेका बेला eclipse season बन्छ, जसले गर्दा वर्षमा करिब दुई पटक ग्रहण-अवसर आउँछ।"
  },
  {
    id: "ast-372",
    question: "चन्द्रग्रहणमा चन्द्रमा पूर्ण रूपमा पृथ्वीको अम्ब्रामा पस्दा पनि किन प्रायः गाढा रातो वा तामा रङको देखिन्छ?",
    options: [
      "चन्द्रमा आफैँ तातेर",
      "पृथ्वीको वायुमण्डलबाट अपवर्तित रातो प्रकाश चन्द्रमामा पुग्ने भएकाले",
      "सूर्य पहेँलोबाट रातो बनेर",
      "बादलले रङ पोतेर"
    ],
    answerIndex: 1,
    explanation: "पृथ्वीको वायुमण्डलले छोटो तरङ्ग छर्छ र लामो रातो प्रकाशलाई अम्ब्रातिर मोडेर चन्द्रमामा पुर्‍याउँछ (blood moon प्रभाव)।"
  },
  {
    id: "ast-373",
    question: "सौर्य प्रणालीको कुन ग्रहमा अत्यन्त तीव्र हावा र 'ग्रेट डार्क स्पट' जस्ता वायुमण्डलीय संरचना अवलोकन गरिएका थिए?",
    options: [
      "बुध",
      "शुक्र",
      "नेप्चुन (Neptune)",
      "मङ्गल"
    ],
    answerIndex: 2,
    explanation: "Voyager 2 र पछिल्ला अवलोकनहरूले Neptune मा अत्यन्त उच्च-गतिका वायु धारा र गाढा वायुमण्डलीय आँधी देखाए।"
  },
  {
    id: "ast-374",
    question: "सौर्य प्रणालीको कुन चन्द्रमामा नाइट्रोजन-प्रधान बाक्लो वायुमण्डल, बादल र मिथेन/इथेनका तालहरू छन्?",
    options: [
      "फोबोस",
      "डिमोस",
      "आइओ",
      "टाइटन (Titan)"
    ],
    answerIndex: 3,
    explanation: "Titan शनिको सबैभन्दा ठूलो चन्द्रमा हो, जहाँ बाक्लो वायुमण्डल र सतहमा तरल हाइड्रोकार्बन प्रणाली पाइन्छ।"
  },
  {
    id: "ast-375",
    question: "खगोलशास्त्रमा 'लुनार रेगोलिथ' (Lunar regolith) भन्नाले के बुझिन्छ?",
    options: [
      "चन्द्रमाको सतहमा रहेको धुलो, चट्टानका टुक्रा र इम्प्याक्ट-जनित तह",
      "चन्द्रमाको तातो कोर",
      "चन्द्रमाको महासागर",
      "चन्द्रमाको वायुमण्डलीय बादल"
    ],
    answerIndex: 0,
    explanation: "अर्बौँ वर्षका उल्कापिण्ड ठक्करबाट बनेको धुलो र चट्टानी अवशेषको तहलाई lunar regolith भनिन्छ।"
  },
  {
    id: "ast-376",
    question: "सौर्य प्रणालीमा 'कुइपर बेल्ट' का पिण्डहरू मुख्यतः केबाट बनेका हुन्छन्?",
    options: [
      "शुद्ध पग्लिएको फलाम",
      "बरफ, जमेका वाष्पशील पदार्थ (मिथेन, अमोनिया, पानी) र चट्टान",
      "तातो प्लाज्मा",
      "ग्याँस मात्र"
    ],
    answerIndex: 1,
    explanation: "सूर्यबाट टाढा चिसो क्षेत्रमा रहेका Kuiper belt objects मा बरफ र चट्टानी पदार्थको मिश्रण पाइन्छ।"
  },
  {
    id: "ast-377",
    question: "सौर्य प्रणालीबाहिरको 'एक्सोप्लानेट' पत्ता लगाउने 'माइक्रोलेन्सिङ' (Gravitational microlensing) विधि केमा आधारित छ?",
    options: [
      "ताराको रङ गन्ने काममा",
      "ग्रहको सतहको फोटो खिच्ने काममा",
      "अगाडिको तारा/ग्रहको गुरुत्वले पछाडिको ताराको प्रकाश अस्थायी रूपमा magnify गर्ने प्रभावमा",
      "सूर्यग्रहणको समय नाप्ने काममा"
    ],
    answerIndex: 2,
    explanation: "Microlensing मा लामो दूरीका ताराहरू पनि पत्ता लगाउन सकिन्छ जब अगाडिको तारा-ग्रह प्रणालीले पछाडिको ताराको प्रकाश मोडेर बढाउँछ।"
  },
  {
    id: "ast-378",
    question: "खगोलशास्त्रमा 'ह्याबिटेबल जोन' भित्र पर्ने ग्रह भए पनि जीवन वा तरल पानीका लागि अरू कुन कुरा महत्त्वपूर्ण हुन्छ?",
    options: [
      "ग्रहको रङ",
      "चन्द्रमाको नाम",
      "तारामण्डलको आकार",
      "वायुमण्डलीय चाप, हरितगृह प्रभाव र भू-गर्भीय गतिविधि"
    ],
    answerIndex: 3,
    explanation: "ताराबाट दूरी मात्र होइन, वायुमण्डलको संरचना/चाप र सतहको ताप सन्तुलनले तरल पानी रहन सक्छ कि सक्दैन भन्ने तय गर्छ।"
  },
  {
    id: "ast-379",
    question: "ब्रह्माण्डको ठूलो संरचनामा 'सुपरक्लस्टर' (Supercluster) भन्नाले के जनाइन्छ?",
    options: [
      "ग्यालेक्सी क्लस्टर र समूहहरूको विशाल संग्रह",
      "एउटा मात्र क्षुद्रग्रह",
      "सूर्यको कोर",
      "पृथ्वीको वायुमण्डल"
    ],
    answerIndex: 0,
    explanation: "Supercluster भनेको धेरै galaxy clusters र groups गुरुत्वाकर्षण प्रवाहमा जोडिएर बनेको विशाल संरचना हो।"
  },
  {
    id: "ast-380",
    question: "ताराको जीवनचक्रमा 'सुपरनोभा' विस्फोटपछि कोरको पिण्ड अत्यन्त धेरै भए के बन्न सक्छ?",
    options: [
      "सानो पुछ्रेतारा",
      "ब्ल्याक होल (Black hole)",
      "पृथ्वीको चन्द्रमा",
      "प्लेनेटरी नेबुला मात्र"
    ],
    answerIndex: 1,
    explanation: "न्यूट्रोन degeneracy pressure ले समेत धान्न नसक्ने अत्यधिक कोर पिण्ड भएमा त्यो थप खुम्चिएर black hole बन्न सक्छ।"
  },
  {
    id: "ast-381",
    question: "ब्रह्माण्डको विकासमा 'डार्क म्याटर' ले संरचना निर्माण (structure formation) मा के भूमिका खेलेको मानिन्छ?",
    options: [
      "प्रकाशलाई पूर्ण रूपमा रोक्ने",
      "गुरुत्वाकर्षण खाल्डा/सञ्जाल बनाएर ग्याँस र तारा एकत्रित हुन सघाउने",
      "सूर्यलाई चिसो बनाउने",
      "पृथ्वीको घूर्णन उल्ट्याउने"
    ],
    answerIndex: 1,
    explanation: "डार्क म्याटरको गुरुत्वाकर्षण प्रभावले प्रारम्भिक ग्याँसलाई तान्न सघाई ग्यालेक्सी र क्लस्टरहरू बन्ने संरचना तयार पार्‍यो।"
  },
  {
    id: "ast-382",
    question: "ब्रह्माण्डको विस्तारमा 'डार्क इनर्जी' को प्रभाव मुख्यतः कुन समयदेखि बढी प्रभावी देखिएको मानिन्छ?",
    options: [
      "बिग ब्याङको पहिलो १ सेकेन्डमा मात्र",
      "सूर्यग्रहण हुँदा मात्र",
      "ब्रह्माण्डको इतिहासको पछिल्ला अर्बौँ वर्षमा (विस्तारसँगै पदार्थको घनत्व घट्दै जाँदा)",
      "मिल्की वे बन्नुअघि मात्र"
    ],
    answerIndex: 2,
    explanation: "ब्रह्माण्ड फैलिँदै जाँदा पदार्थ र विकिरणको घनत्व घट्दै गयो र dark energy ले विस्तारको गति बढाउने प्रभाव प्रमुख बन्यो।"
  },
  {
    id: "ast-383",
    question: "खगोलशास्त्रमा 'ल्युमिनोसिटी' (Luminosity) र 'ब्राइटनेस' (Brightness/Flux) बीचको मुख्य भिन्नता के हो?",
    options: [
      "दुवै एउटै दूरीमा सधैँ बराबर हुन्छन्",
      "ल्युमिनोसिटी ताराको रङ हो र ब्राइटनेस पिण्ड हो",
      "ब्राइटनेस सधैँ केल्भिनमा नापिन्छ",
      "ल्युमिनोसिटी ताराको कुल उत्सर्जित ऊर्जा दर (आन्तरिक शक्ति) हो, जबकि ब्राइटनेस/फ्लक्स दूरीअनुसार घट्ने देखिने चमक हो"
    ],
    answerIndex: 3,
    explanation: "Luminosity ताराको वास्तविक ऊर्जा उत्सर्जन हो, जबकि दूरी बढ्दा inverse-square नियमअनुसार देखिने brightness घट्छ।"
  },
  {
    id: "ast-384",
    question: "कुनै बिन्दु स्रोतबाट आउने विकिरणको तीव्रता (flux) दूरी 'd' सँग कुन नियमअनुसार घट्छ?",
    options: [
      "Inverse-square law (1 / d² सँग समानुपातिक)",
      "दूरीको वर्गसँग सिधा बढ्छ",
      "दूरीसँग कहिल्यै बदलिँदैन",
      "दूरीको घनमूलसँग घट्छ"
    ],
    answerIndex: 0,
    explanation: "गोलाकार सतहको क्षेत्रफल 4πd² ले बढ्ने भएकाले स्रोतबाट दूरी d बढ्दा प्रति एकाइ क्षेत्रफल पुग्ने प्रकाश 1/d² अनुसार घट्छ।"
  },
  {
    id: "ast-385",
    question: "सूर्यको प्रकाशमा देखिने 'फ्रौनहोफर रेखाहरू' (Fraunhofer lines) के हुन्?",
    options: [
      "चन्द्रमाका खाल्डाहरू",
      "सौर्य स्पेक्ट्रममा रहेका गाढा अवशोषण रेखाहरू (absorption lines)",
      "पृथ्वीका अक्षांश रेखाहरू",
      "सूर्यका सनस्पटहरू"
    ],
    answerIndex: 1,
    explanation: "सूर्यको बाहिरी तहका विभिन्न तत्वहरूले निश्चित तरङ्गदैर्ध्य सोस्दा सौर्य स्पेक्ट्रममा गाढा absorption lines देखिन्छन्।"
  },
  {
    id: "ast-386",
    question: "खगोलशास्त्रमा 'एस्ट्रोनोमिकल सिइङ' (Astronomical seeing) ले के जनाउँछ?",
    options: [
      "अन्तरिक्ष यानको गति",
      "पृथ्वीको वायुमण्डलीय अशान्तिले ताराको छवि धमिलो वा झिलिमिली हुने अवस्था",
      "सूर्यको कोर तापक्रम",
      "चन्द्रमाको पिण्ड"
    ],
    answerIndex: 1,
    explanation: "वायुमण्डलका विभिन्न तहमा हावाको तापक्रम र घनत्वको उतारचढावले प्रकाश मोड्दा तारा झिलिमिली हुन्छ र seeing प्रभावित हुन्छ।"
  },
  {
    id: "ast-387",
    question: "अन्तरिक्षमा पठाइएका दूरबीनहरूले 'एस्ट्रोनोमिकल सिइङ' को समस्या किन सामना गर्दैनन्?",
    options: [
      "तिनीहरू सूर्यभन्दा ताता हुन्छन्",
      "तिनीहरूमा लेन्स हुँदैन",
      "पृथ्वीको वायुमण्डलभन्दा माथि भएकाले",
      "प्रकाश शून्य गतिमा हिँड्ने भएकाले"
    ],
    answerIndex: 2,
    explanation: "वायुमण्डलीय turbulence बाहिर रहेकाले अन्तरिक्ष दूरबीनहरूले वायुमण्डलीय blur बिना अवलोकन गर्न सक्छन्।"
  },
  {
    id: "ast-388",
    question: "खगोलशास्त्रमा 'पल्सार टाइमिङ' (Pulsar timing) किन अत्यन्त सटीक मानिन्छ?",
    options: [
      "पल्सरहरू रङ बदल्ने भएकाले",
      "पल्सरहरू पृथ्वी नजिक हुने भएकाले",
      "पल्सरहरूमा रकेट इन्जिन हुने भएकाले",
      "तीव्र र स्थिर घूर्णन गर्ने पल्सरहरूले अत्यन्त नियमित पल्सेस पठाउने भएकाले"
    ],
    answerIndex: 3,
    explanation: "पल्सरको घूर्णन कोणीय संवेग अत्यन्त स्थिर हुने भएकाले पल्सेस आउने समयमा सानो विचलनबाट पनि गुरुत्वाकर्षणीय तरङ्ग वा कक्षीय प्रभाव अध्ययन गर्न सकिन्छ।"
  },
  {
    id: "ast-389",
    question: "सौर्य प्रणालीमा 'हिलियोपज' पार गरेर अन्तरतारकीय माध्यममा प्रवेश गरेका दुई प्रसिद्ध नासा यान कुन हुन्?",
    options: [
      "Voyager 1 र Voyager 2",
      "Apollo 11 र Apollo 17",
      "Sputnik 1 र Sputnik 2",
      "Hubble र Kepler"
    ],
    answerIndex: 0,
    explanation: "Voyager 1 (२०१२) र Voyager 2 (२०१८) ले heliopause पार गरी interstellar space मा पुगेका ऐतिहासिक यान हुन्।"
  },
  {
    id: "ast-390",
    question: "सौर्य प्रणालीको अन्वेषणमा 'जुनो' (Juno) मिसन मुख्यतः कुन ग्रहको अध्ययनसँग सम्बन्धित छ?",
    options: [
      "मङ्गल",
      "बृहस्पति (Jupiter)",
      "बुध",
      "शुक्र"
    ],
    answerIndex: 1,
    explanation: "NASA को Juno यान बृहस्पतिको ध्रुवीय कक्षमा रही यसको गुरुत्वाकर्षण, चुम्बकीय क्षेत्र र भित्री संरचना अध्ययन गर्छ।"
  },
  {
    id: "ast-391",
    question: "सौर्य प्रणालीमा 'क्यासिनी' (Cassini) अन्तरिक्ष यान मुख्यतः कुन प्रणालीको अध्ययनका लागि प्रसिद्ध रह्यो?",
    options: [
      "बुध प्रणाली",
      "मङ्गल प्रणाली",
      "शनि (Saturn) र यसका वलय तथा चन्द्रमा (जस्तै Titan र Enceladus)",
      "अल्फा सेन्टौरी"
    ],
    answerIndex: 2,
    explanation: "Cassini-Huygens मिसनले शनि, यसको वलय प्रणाली र टाइटन तथा एन्सेलाडसजस्ता चन्द्रमाहरूको विस्तृत अध्ययन गर्‍यो।"
  },
  {
    id: "ast-392",
    question: "खगोलशास्त्रमा 'म्याग्नेटिक रिकनेक्सन' (Magnetic reconnection) ले के प्रक्रिया जनाउँछ?",
    options: [
      "चट्टान पग्लने प्रक्रिया",
      "पानी जम्ने प्रक्रिया",
      "दिन-रात बदलिने प्रक्रिया",
      "विपरीत चुम्बकीय क्षेत्र रेखाहरू टुक्रिएर पुनः जोडिँदा चुम्बकीय ऊर्जा तातो र कण गतिमा रूपान्तरण हुने प्रक्रिया"
    ],
    answerIndex: 3,
    explanation: "Solar flares, coronal heating र magnetospheric substorms मा magnetic reconnection ले तीव्र रूपमा ऊर्जा मुक्त गर्छ।"
  },
  {
    id: "ast-393",
    question: "ब्रह्माण्डको सबैभन्दा ठूला ज्ञात संरचनाहरूमध्ये 'Hercules–Corona Borealis Great Wall' के आधारमा पहिचान गरिएको थियो?",
    options: [
      "टाढाका गामा-रे बर्स्ट (GRBs) को खगोलीय वितरणबाट",
      "पृथ्वीको भूकम्पबाट",
      "चन्द्रमाको खाल्डोबाट",
      "सूर्यको सनस्पटबाट"
    ],
    answerIndex: 0,
    explanation: "Gamma-ray bursts को स्थान र redshift वितरण अध्ययन गर्दा अर्बौँ light-years स्केलको विशाल संरचनाको संकेत देखियो।"
  },
  {
    id: "ast-394",
    question: "विशाल ताराहरूमध्ये 'Stephenson 2-18' को असाधारण विशेषता के हो?",
    options: [
      "सबैभन्दा सानो तारा हुनु",
      "अत्यन्त विशाल त्रिज्या भएको रातो सुपरजायन्ट तारा हुनु",
      "पृथ्वीको वायुमण्डलमा हुनु",
      "चिसो बरफको ग्रह हुनु"
    ],
    answerIndex: 1,
    explanation: "Stephenson 2-18 सूर्यभन्दा अत्यन्त ठूलो व्यास भएको red supergiant ताराका रूपमा सूचीकृत छ।"
  },
  {
    id: "ast-395",
    question: "ब्ल्याक होलहरूमध्ये 'TON 618' किन खगोलशास्त्रीहरूको विशेष चासोमा पर्छ?",
    options: [
      "पृथ्वीको सबैभन्दा नजिक भएकाले",
      "रङ नीलो भएकाले",
      "अत्यन्त विशाल (अर्बौँ सौर्य पिण्ड स्तरको) सुपरम्यासिभ ब्ल्याक होल भएको क्वासार् भएकाले",
      "चन्द्रमाको कक्षमा घुम्ने भएकाले"
    ],
    answerIndex: 2,
    explanation: "TON 618 को केन्द्रीय supermassive black hole अत्यन्त ठूलो पिण्डको मानिन्छ, जसले तीव्र quasar विकिरण दिन्छ।"
  },
  {
    id: "ast-396",
    question: "विशाल रेडियो ग्यालेक्सी 'Alcyoneus' किन खगोलशास्त्रमा उल्लेखनीय छ?",
    options: [
      "सबैभन्दा सानो तारा भएकाले",
      "पृथ्वीको उपग्रह भएकाले",
      "सौर्य प्रणालीको ग्रह भएकाले",
      "अत्यन्त लामो रेडियो लोब संरचना फैलाउने विशाल ग्यालेक्सी भएकाले"
    ],
    answerIndex: 3,
    explanation: "Alcyoneus मा लाखौँ light-years सम्म फैलिएका विशाल रेडियो लोबहरू अवलोकन गरिएका छन्।"
  },
  {
    id: "ast-397",
    question: "ब्रह्माण्डको ठूलो संरचनामा 'लाक्स-टाइप' (Laniakea जस्ता) सुपरक्लस्टरहरूले के देखाउँछन्?",
    options: [
      "ग्यालेक्सीहरू गुरुत्वाकर्षण प्रवाहमा जोडिएर विशाल क्षेत्र बनाउँछन्",
      "ग्यालेक्सीहरू स्थिर बिन्दुमा अडिग हुन्छन्",
      "गुरुत्वाकर्षण हुँदैन",
      "सूर्य सबै ग्यालेक्सीको केन्द्र हो"
    ],
    answerIndex: 0,
    explanation: "ग्यालेक्सीहरूको peculiar velocity र गुरुत्वाकर्षण प्रवाह नक्साङ्कन गर्दा ठूला supercluster क्षेत्रहरू पहिचान गरिन्छन्।"
  },
  {
    id: "ast-398",
    question: "ब्रह्माण्डको सुरुवाती 'कस्मिक इन्फ्लेसन' (Cosmic inflation) सिद्धान्तले के समस्या समाधान गर्न मद्दत गर्छ?",
    options: [
      "समुद्री नुनको मात्रा",
      "Horizon problem र flatness problem जस्ता प्रारम्भिक ब्रह्माण्डका प्रश्नहरू",
      "मङ्गलको ज्वालामुखीको उचाइ",
      "चन्द्रमाको कला"
    ],
    answerIndex: 1,
    explanation: "प्रारम्भिक ब्रह्माण्डमा भएको तीव्र विस्तारले टाढाका क्षेत्रहरू किन उस्तै तापक्रमका देखिन्छन् (horizon problem) र स्थान किन लगभग समतल देखिन्छ (flatness problem) भन्ने व्याख्या गर्न सघाउँछ।"
  },
  {
    id: "ast-399",
    question: "खगोलशास्त्रमा 'बाइनरी न्यूट्रोन स्टार मर्जर' बाट देखिने 'किलोनोभा' (Kilonova) केसँग सम्बन्धित छ?",
    options: [
      "सूर्यको सनस्पट",
      "पृथ्वीको ज्वारभाटा",
      "दुई न्यूट्रोन ताराको टक्कर/विलय र भारी r-process तत्व निर्माण",
      "चन्द्रमाको ग्रहण"
    ],
    answerIndex: 2,
    explanation: "दुई न्यूट्रोन तारा मिल्दा गुरुत्वाकर्षणीय तरङ्गसँगै चमकदार kilonova देखिन्छ र भारी तत्वहरू संश्लेषित हुन्छन्।"
  },
  {
    id: "ast-400",
    question: "अवलोकनयोग्य ब्रह्माण्डमा 'पार्टिकल होराइजन' (Particle horizon) ले के सीमा जनाउँछ?",
    options: [
      "पृथ्वीको वायुमण्डलको माथिल्लो सीमा",
      "सूर्यको फोटोस्फियरको सीमा",
      "चन्द्रमाको अम्ब्राको सीमा",
      "बिग ब्याङदेखि हालसम्म प्रकाशले यात्रा गर्न भ्याएको अधिकतम दूरीको खगोलीय सीमा"
    ],
    answerIndex: 3,
    explanation: "Particle horizon ले ब्रह्माण्डको सुरुवातदेखि अहिलेसम्म हामीसम्म प्रकाश आइपुग्न सक्ने अवलोकनयोग्य सीमा जनाउँछ।"
  }
];
