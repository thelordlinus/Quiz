/**
 * 40 unique higher-education questions for Science & Technology.
 * Style: Bilingual English-Nepali mix with natural English technical terms.
 */
export const questions = [
  {
    id: "sci-01",
    question: "CRISPR-Cas9 gene editing ma 'guide RNA (gRNA)' ko core job k ho?",
    options: [
      "Directs the Cas9 endonuclease to a specific complementary target DNA sequence",
      "Synthesizes ATP energy for DNA replication",
      "Repairs double-strand breaks without any template",
      "Converts mRNA directly into lipid membranes"
    ],
    answerIndex: 0,
    explanation: "gRNA ma target DNA sanga match hune spacer sequence hunchha, jasle Cas9 protein lai exact locus ma lanchha cut garna ko lagi."
  },
  {
    id: "sci-02",
    question: "Quantum computing ma 'superposition' ra 'entanglement' ko practical difference k ho?",
    options: [
      "Superposition lets a qubit hold linear combinations of |0> and |1>; entanglement correlates multi-qubit states non-classically",
      "Superposition permanently locks a qubit to 0; entanglement deletes measurement outcomes",
      "Superposition works only in optical fibers; entanglement only in hard drives",
      "There is no difference—they are two names for classical logic gates"
    ],
    answerIndex: 0,
    explanation: "Superposition le single/multi-qubit state space expand garchha, ani entanglement le qubits bich strong quantum correlations banauchha."
  },
  {
    id: "sci-03",
    question: "Lithium-ion battery ma discharge bhairakhela electrons external circuit bata kata bata kata bagchhan?",
    options: [
      "From anode (negative electrode during discharge) to cathode (positive electrode during discharge)",
      "From cathode to anode while lithium ions move in reverse inside electrolyte",
      "Only inside the separator without passing through load",
      "From electrolyte directly to ground"
    ],
    answerIndex: 0,
    explanation: "Discharge garda anode oxidize hunchha (releasing electrons into external circuit) ra cathode reduce hunchha, while Li+ ions electrolyte through cathode tira janchhan."
  },
  {
    id: "sci-04",
    question: "mRNA vaccines haru ma lipid nanoparticles (LNPs) kina use garinchha?",
    options: [
      "To protect fragile mRNA from enzymatic degradation and help cellular uptake/endosomal escape",
      "To permanently alter the recipient's chromosomal DNA",
      "To act as live attenuated viral antigens",
      "To replace ribosomes inside human cells"
    ],
    answerIndex: 0,
    explanation: "Single-stranded mRNA easily degrade hunchha; LNPs le teslai shield garchhan ra cytoplasm vitra protein translation garna help garchhan."
  },
  {
    id: "sci-05",
    question: "Gravitational waves (LIGO/Virgo le detect garne ripples) spacetime ma k karan le generate hunchhan?",
    options: [
      "Accelerating massive asymmetric systems like merging black holes or neutron stars",
      "Static gravitational fields around a stationary planet",
      "Uniform circular motion of a perfectly spherical mass",
      "Sound waves traveling through interstellar gas"
    ],
    answerIndex: 0,
    explanation: "General relativity anusar quadrupole moment change hune gari accelerating masses (e.g., binary black hole mergers) le spacetime curvature ripples pathauchhan."
  },
  {
    id: "sci-06",
    question: "Semiconductor physics ma 'band gap' bhanna le k bujhinchha?",
    options: [
      "Energy difference between the top of the valence band and bottom of the conduction band",
      "Physical distance between two silicon wafers",
      "Voltage drop across a superconducting wire",
      "Frequency of visible green light"
    ],
    answerIndex: 0,
    explanation: "Band gap le electron lai bound valence state bata free conduction state ma jump garna kati energy chahinchha bhanera decide garchha."
  },
  {
    id: "sci-07",
    question: "James Webb Space Telescope (JWST) le mainly infrared spectrum ma kin observe garchha?",
    options: [
      "Redshifted light from early galaxies, dust-obscured star formation, ra exoplanet atmospheres",
      "High-energy gamma-ray bursts from active galactic nuclei",
      "Solar surface sunspots using unfiltered visible light",
      "Subsurface ocean currents on Earth"
    ],
    answerIndex: 0,
    explanation: "Cosmic expansion le distant early starlight lai infrared ma redshift garchha, ra infrared le cosmic dust clouds chhidincha."
  },
  {
    id: "sci-08",
    question: "Photosynthesis ko 'Calvin cycle' (light-independent reactions) chloroplast ko kun part ma hunchha?",
    options: [
      "Stroma",
      "Thylakoid lumen membrane only",
      "Outer mitochondrial matrix",
      "Cell wall cellulose layer"
    ],
    answerIndex: 0,
    explanation: "Light reactions thylakoid membranes ma hunchhan (making ATP and NADPH), whereas Calvin cycle stroma ma chalchha to fix CO2 into sugars."
  },
  {
    id: "sci-09",
    question: "Nuclear fission ra nuclear fusion bich ko main energy-release mechanism ko farak k ho?",
    options: [
      "Fission splits heavy nuclei (like U-235); fusion joins light nuclei (like deuterium and tritium)",
      "Fission combines hydrogen into helium; fusion splits plutonium",
      "Both require anti-matter annihilation to release energy",
      "Neither changes nuclear binding energy per nucleon"
    ],
    answerIndex: 0,
    explanation: "Both release energy when products have higher binding energy per nucleon than reactants—fission for very heavy nuclei, fusion for very light ones."
  },
  {
    id: "sci-10",
    question: "Solid-state physics ma 'piezoelectric effect' bhanna le k ho?",
    options: [
      "Generation of electric charge/voltage in certain crystalline materials under mechanical stress (and vice versa)",
      "Complete loss of electrical resistance near absolute zero",
      "Emission of electrons when heated above 2,000 K",
      "Magnetic attraction between two copper coils"
    ],
    answerIndex: 0,
    explanation: "Quartz jasta non-centrosymmetric crystals ma mechanical pressure parda electric polarization banchha, which is used in sensors, actuators, and oscillators."
  },
  {
    id: "sci-11",
    question: "Antibiotic resistance bacteria ma kasari chadai failinchha across different species?",
    options: [
      "Horizontal gene transfer (conjugation, transformation, transduction) via plasmids and transposons",
      "Direct UV radiation mutating human host cells",
      "Increased osmotic pressure inside viral capsids",
      "Conversion of bacteria into eukaryotic fungi"
    ],
    answerIndex: 0,
    explanation: "Resistance genes often sit on mobile genetic elements like plasmids and can jump across bacteria via horizontal gene transfer."
  },
  {
    id: "sci-12",
    question: "Thermodynamics ko Second Law ko 'entropy' concept le spontaneous processes ko direction bare k bhanchha?",
    options: [
      "Total entropy of an isolated system tends to increase (or stay constant for reversible processes)",
      "Entropy always decreases in every real physical process",
      "Energy can be converted 100% into work in a cyclic heat engine",
      "Temperature naturally flows from colder to hotter bodies without work"
    ],
    answerIndex: 0,
    explanation: "Second law sets thermodynamic arrow of time: heat flows spontaneously from hotter to colder bodies, and engine efficiency is bounded by Carnot limit."
  },
  {
    id: "sci-13",
    question: "Optical fiber communication ma light signal lamo दूरी samma loss bina kasari guide hunchha?",
    options: [
      "Total internal reflection where core refractive index is higher than cladding refractive index",
      "Magnetic levitation of infrared photons",
      "Sound wave modulation inside glass core",
      "Complete reflection off the outer plastic jacket"
    ],
    answerIndex: 0,
    explanation: "When light hits the core–cladding boundary above the critical angle (n_core > n_cladding), total internal reflection keeps it inside the core."
  },
  {
    id: "sci-14",
    question: "Epigenetics ma gene expression kasari change hunchha without altering the underlying DNA nucleotide sequence?",
    options: [
      "Through mechanisms like DNA methylation and histone modification",
      "By deleting entire chromosomes during mitosis",
      "By replacing adenine with uracil in genomic DNA",
      "By stopping all ribosomal RNA synthesis permanently"
    ],
    answerIndex: 0,
    explanation: "DNA methylation ra histone acetylation/methylation le chromatin accessibility change garchhan, turning genes up or down without changing A/T/C/G sequence."
  },
  {
    id: "sci-15",
    question: "GPS / GNSS satellites haru lai Earth surface ma meter-level accuracy dinu ko lagi kun relativity correction critical hunchha?",
    options: [
      "Both Special Relativity (orbital velocity slows clocks) and General Relativity (weaker gravity speeds clocks)",
      "Only Newtonian uniform gravity without clock relativity",
      "Only magnetic declination correction at the equator",
      "Only lunar tidal friction correction"
    ],
    answerIndex: 0,
    explanation: "Satellite clocks run slower due to orbital speed (SR) but faster due to weaker gravity at ~20,200 km altitude (GR); net relativistic drift would ruin positioning without correction."
  },
  {
    id: "sci-16",
    question: "Catalyst le chemical reaction ko equilibrium position lai k garchha?",
    options: [
      "Reaches equilibrium faster by lowering activation energy, without changing equilibrium constant K",
      "Shifts equilibrium completely to products regardless of thermodynamics",
      "Increases enthalpy change (Delta H) of the reaction",
      "Gets permanently consumed in a 1:1 stoichiometric ratio"
    ],
    answerIndex: 0,
    explanation: "Catalysts speed up both forward and reverse pathways equally via a lower-energy transition state, leaving thermodynamic equilibrium unchanged."
  },
  {
    id: "sci-17",
    question: "LIDAR (Light Detection and Ranging) le RADAR bhanda kun advantage dinchha in mapping terrain or autonomous vehicles?",
    options: [
      "Shorter laser wavelengths give higher angular/spatial resolution for fine 3D point clouds",
      "Longer radio wavelengths penetrate solid mountains better",
      "It works through thick opaque storm clouds without attenuation",
      "It requires zero optical sensors or timing circuits"
    ],
    answerIndex: 0,
    explanation: "LIDAR uses laser pulses (typically near-IR) and time-of-flight measurement to build high-resolution 3D maps, though heavy rain/fog/smoke can scatter light."
  },
  {
    id: "sci-18",
    question: "Mitochondria ma 'oxidative phosphorylation' ko electron transport chain (ETC) ko main role k ho?",
    options: [
      "Uses electron transfer energy to pump protons across inner membrane, driving ATP synthase",
      "Directly duplicates mitochondrial circular DNA",
      "Breaks down starch into glucose outside the cell",
      "Fixes atmospheric nitrogen into ammonia"
    ],
    answerIndex: 0,
    explanation: "ETC complexes build a proton-motive force (chemiosmotic gradient) across the inner mitochondrial membrane so ATP synthase can phosphorylate ADP into ATP."
  },
  {
    id: "sci-19",
    question: "Superconductivity ko 'Meissner effect' bhanna le k bujhinchha?",
    options: [
      "Expulsion of magnetic flux lines from the interior of a material as it enters the superconducting state",
      "Sudden increase in electrical resistance at high temperature",
      "Emission of X-rays when current is turned off",
      "Conversion of DC current into permanent static charge"
    ],
    answerIndex: 0,
    explanation: "A true superconductor isn't just zero-resistance—it actively expels internal magnetic fields (diamagnetism) below its critical temperature and field."
  },
  {
    id: "sci-20",
    question: "PCR (Polymerase Chain Reaction) ma 'Taq polymerase' kin essential hunchha?",
    options: [
      "It is thermostable, surviving high-temperature DNA denaturation cycles (~94–95°C)",
      "It cuts RNA into short interfering fragments",
      "It methylates cytosines in bacterial genomes",
      "It synthesizes lipid bilayers around amplified DNA"
    ],
    answerIndex: 0,
    explanation: "Isolated from Thermus aquaticus, Taq polymerase withstands repeated heating steps needed to separate DNA strands without denaturing."
  },
  {
    id: "sci-21",
    question: "Doppler effect in astronomy ('redshift') le distant galaxies ko bare k evidence dinchha?",
    options: [
      "Light wavelengths from distant galaxies are stretched toward red, indicating recession / cosmological expansion",
      "Galaxies are shrinking in physical mass every second",
      "Light travels slower in vacuum near spiral arms",
      "All stars have surface temperatures below 500 K"
    ],
    answerIndex: 0,
    explanation: "Cosmological redshift shows spectral lines shifted toward longer (redder) wavelengths, foundational to expanding-universe cosmology."
  },
  {
    id: "sci-22",
    question: "Phishing vs Man-in-the-Middle (MitM) attack bich ko core difference k ho?",
    options: [
      "Phishing deceives users via fraudulent lures; MitM secretly intercepts/relays/alters communication between two parties",
      "Phishing only targets hardware firmware; MitM only affects offline spreadsheets",
      "Phishing encrypts hard drives for ransom; MitM is a hardware firewall",
      "There is no difference in network security"
    ],
    answerIndex: 0,
    explanation: "Phishing manipulates human trust (fake logins/emails), while MitM positions an attacker on the communication path between client and server."
  },
  {
    id: "sci-23",
    question: "Ozone layer stratosphere (around 15–35 km) ma human life lai kasari protect garchha?",
    options: [
      "Absorbs harmful high-energy UV-B and UV-C radiation before it reaches Earth's surface",
      "Traps all infrared heat to prevent Earth from cooling at night",
      "Generates oxygen for ground-level breathing",
      "Blocks cosmic magnetic storms from hitting satellites"
    ],
    answerIndex: 0,
    explanation: "Stratospheric ozone filters biologically damaging UV-B/UV-C photons that otherwise cause DNA damage, cataracts, and ecosystem harm."
  },
  {
    id: "sci-24",
    question: "Blockchain ma 'consensus mechanism' (like PoW or PoS) ko fundamental purpose k ho?",
    options: [
      "Enable distributed nodes without a central authority to agree on valid transaction order and ledger state",
      "Compress video files faster on mobile GPUs",
      "Replace DNS domain name resolution on local Wi-Fi",
      "Eliminate cryptographic hashing altogether"
    ],
    answerIndex: 0,
    explanation: "Consensus protocols coordinate untrusted/distributed peers so everyone converges on a consistent append-only chain state."
  },
  {
    id: "sci-25",
    question: "Vacuums ma sound waves kin travel gardainan, whereas electromagnetic waves (like light or radio) travel garchhan?",
    options: [
      "Sound is a mechanical wave needing a material medium; EM waves propagate via oscillating electric and magnetic fields",
      "Sound moves faster than light in empty space",
      "EM waves are longitudinal pressure waves in air",
      "Vacuum creates artificial gravity that blocks sound"
    ],
    answerIndex: 0,
    explanation: "Mechanical waves require particles to transfer pressure/displacement, while EM waves are self-sustaining transverse field oscillations."
  },
  {
    id: "sci-26",
    question: "Green hydrogen vs blue hydrogen production bich ko main distinction k ho?",
    options: [
      "Green hydrogen is produced via water electrolysis powered by renewable electricity; blue uses natural gas reforming with carbon capture",
      "Green hydrogen is liquid nitrogen; blue hydrogen is coal gas",
      "Green hydrogen is mined from underground salt caves",
      "Blue hydrogen contains radioactive isotopes"
    ],
    answerIndex: 0,
    explanation: "Color labels in hydrogen distinguish production pathway and emissions profile—green uses renewable-powered electrolysis, while blue pairs steam methane reforming with CCS."
  },
  {
    id: "sci-27",
    question: "Neural network training ma 'overfitting' bhanna le k bujhinchha?",
    options: [
      "Model memorizes training noise/details and performs poorly on unseen validation/test data",
      "Model is too simple to capture basic linear trends",
      "Training stops after a single epoch with zero weight updates",
      "Dataset has fewer than ten total rows"
    ],
    answerIndex: 0,
    explanation: "Overfitting happens when a high-capacity model fits training data tightly—including noise—losing generalization on new data."
  },
  {
    id: "sci-28",
    question: "Half-life (t_1/2) of a radioactive isotope bhanna le k ho?",
    options: [
      "Time required for half of the unstable parent nuclei in a sample to decay",
      "Half of the total lifespan of a human being exposed to radiation",
      "Time taken for an isotope's atomic number to double",
      "Half the speed of emitted beta particles"
    ],
    answerIndex: 0,
    explanation: "After n half-lives, the remaining undecayed fraction of parent nuclei is (1/2)^n."
  },
  {
    id: "sci-29",
    question: "CRISPR base editors ra prime editors ko main advantage standard Cas9 nuclease bhanda k ho?",
    options: [
      "They make targeted single-base changes or small edits without creating double-strand DNA breaks",
      "They only work in plant chloroplasts",
      "They delete the entire mitochondrial genome",
      "They require no nucleic acid sequence match"
    ],
    answerIndex: 0,
    explanation: "Double-strand breaks can trigger messy indels or rearrangements; base and prime editors aim for cleaner, more precise edits."
  },
  {
    id: "sci-30",
    question: "Transformer architecture in modern AI le recurrent networks (RNNs) bhanda kun mechanism le sequence modeling ma breakthrough lyayo?",
    options: [
      "Self-attention mechanism weighing relationships across all tokens in parallel",
      "Mechanical punch-card sorting",
      "Analog vacuum-tube amplifiers",
      "Strict single-token sequential memory without context vectors"
    ],
    answerIndex: 0,
    explanation: "Self-attention lets models capture long-range token dependencies directly and train with much higher parallelization than recurrence."
  },
  {
    id: "sci-31",
    question: "Osmosis ra diffusion bich ko specific difference k ho?",
    options: [
      "Osmosis is net movement of solvent (usually water) across a semi-permeable membrane; diffusion is particle movement down a concentration gradient",
      "Diffusion only occurs across living cell membranes; osmosis only in gases",
      "Osmosis always requires ATP energy against a gradient",
      "Diffusion stops completely at room temperature"
    ],
    answerIndex: 0,
    explanation: "Osmosis specifically refers to solvent diffusion across a selectively permeable membrane, driven by chemical/water potential gradients."
  },
  {
    id: "sci-32",
    question: "Radar Doppler shift le weather radar ma k information dinchha?",
    options: [
      "Radial velocity (motion toward or away from radar) of precipitation/wind targets",
      "Exact chemical pH of rainwater",
      "Lunar eclipse timing",
      "Soil nitrogen content"
    ],
    answerIndex: 0,
    explanation: "Frequency shift of returned microwave pulses reveals how fast rain/hail/wind targets are moving radially, helping spot severe storms or wind shear."
  },
  {
    id: "sci-33",
    question: "Solid-state 'Hall effect' sensor le kun physical quantity measure garchha?",
    options: [
      "Magnetic field strength/direction via transverse voltage developed in a current-carrying conductor/semiconductor",
      "Barometric air pressure using mercury column height",
      "Optical refractive index of glass lenses",
      "Radioactive alpha-particle mass"
    ],
    answerIndex: 0,
    explanation: "Lorentz force deflects moving charge carriers sideways in a magnetic field, producing a measurable Hall voltage used in speed/position sensors."
  },
  {
    id: "sci-34",
    question: "Autoimmune disease ma immune system ko k fundamental error hunchha?",
    options: [
      "Fails to maintain self-tolerance and mounts an immune response against the body's own healthy tissues",
      "Produces zero white blood cells permanently",
      "Turns red blood cells into neurons",
      "Stops all antibody production against bacteria"
    ],
    answerIndex: 0,
    explanation: "In autoimmunity, autoreactive T cells, B cells, or autoantibodies target self-antigens, causing inflammation or tissue damage."
  },
  {
    id: "sci-35",
    question: "Edge computing vs centralized cloud computing ko main latency trade-off k ho?",
    options: [
      "Edge processes data closer to the source/device to reduce round-trip latency and bandwidth load",
      "Edge always increases network round-trip delay by 10x",
      "Edge cannot run local inference or filtering",
      "Cloud computing cannot scale across multiple servers"
    ],
    answerIndex: 0,
    explanation: "Running compute near sensors/users cuts network travel time and upstream bandwidth, useful for real-time industrial, telemetry, or AR tasks."
  },
  {
    id: "sci-36",
    question: "Avogadro's number (approx 6.022 × 10^23 mol^-1) le k define garchha?",
    options: [
      "Number of constituent particles (atoms, molecules, ions) in one mole of a substance",
      "Number of protons in a uranium atom",
      "Speed of light in water in m/s",
      "Number of elements in the periodic table"
    ],
    answerIndex: 0,
    explanation: "One mole contains ~6.022 × 10^23 elementary entities, linking microscopic atomic/molecular counts to macroscopic mass."
  },
  {
    id: "sci-37",
    question: "RNA splicing ma 'introns' ra 'exons' ko role k ho in eukaryotes?",
    options: [
      "Introns are typically spliced out (removed), while exons are joined to form mature mRNA coding sequences",
      "Exons are discarded as waste; introns always form the final protein",
      "Introns convert DNA into lipids",
      "Exons destroy transfer RNA"
    ],
    answerIndex: 0,
    explanation: "Spliceosomes excise non-coding introns from pre-mRNA and ligate exons—alternative splicing lets one gene produce multiple protein isoforms."
  },
  {
    id: "sci-38",
    question: "Lithium-sulfur or sodium-ion battery research ma sodium-ion ko main attraction k ho compared to lithium-ion?",
    options: [
      "Sodium is far more abundant and geographically widespread, lowering raw material cost/supply risk",
      "Sodium ions have a smaller ionic radius than lithium ions",
      "Sodium-ion cells require no electrolyte",
      "Sodium has higher atomic number than uranium"
    ],
    answerIndex: 0,
    explanation: "Sodium is abundant (e.g., from sodium carbonate/salt), though Na+ is heavier/larger than Li+, affecting gravimetric/volumetric energy density."
  },
  {
    id: "sci-39",
    question: "Photovoltaic solar cell ma 'p-n junction' ko key role k ho?",
    options: [
      "Built-in electric field separates photon-generated electron–hole pairs to drive current",
      "Converts sunlight into steam turbines first",
      "Stores electrical energy like a flywheel",
      "Blocks all infrared wavelengths from hitting silicon"
    ],
    answerIndex: 0,
    explanation: "Absorbed photons excite electrons across the band gap; the p-n junction field sweeps electrons and holes in opposite directions to generate photocurrent."
  },
  {
    id: "sci-40",
    question: "Zero-trust security architecture ko core principle k ho?",
    options: [
      "'Never trust, always verify'—authenticate and authorize every user, device, and request explicitly regardless of network location",
      "Trust everything inside the office Wi-Fi perimeter automatically",
      "Disable encryption on internal microservices",
      "Use a single shared root password for all staff"
    ],
    answerIndex: 0,
    explanation: "Zero-trust assumes breach/lateral movement risk even inside internal networks, enforcing least privilege, strong identity, and continuous verification."
  },
  
  {
    id: "st-041",
    question: "कम्प्युटर सञ्जालमा 'IP Address' को मुख्य काम के हो?",
    options: ["सञ्जालमा डिभाइसको पहिचान र रुटिङ ठेगाना", "ब्याट्री चार्ज गर्ने", "किबोर्ड सफा गर्ने", "स्क्रिन चम्काउने"],
    answerIndex: 0,
    explanation: "IP address ले नेटवर्कमा जोडिएका होस्ट/डिभाइस पहिचान गर्न र डेटा प्याकेट सही गन्तव्यमा पुर्याउन मद्दत गर्छ।"
  },
  {
    id: "st-042",
    question: "इन्टरनेटमा डोमेन नाम (जस्तै example.org) लाई IP address मा रूपान्तरण गर्ने प्रणाली कुन हो?",
    options: ["DNS (Domain Name System)", "BIOS", "HDMI", "SATA"],
    answerIndex: 0,
    explanation: "DNS ले मानवले पढ्न सजिलो domain name लाई मेसिनले रुटिङ गर्ने IP address मा अनुवाद गर्छ।"
  },
  {
    id: "st-043",
    question: "वेब ब्राउजर र सर्भरबीच सुरक्षित (encrypted) सञ्चारका लागि कुन प्रोटोकल प्रयोग गरिन्छ?",
    options: ["HTTPS (TLS/SSL माथि HTTP)", "FTP बिना इन्क्रिप्सन", "TELNET", "ARP"],
    answerIndex: 0,
    explanation: "HTTPS ले TLS/SSL इन्क्रिप्सनमार्फत डेटा गोपनीयता र सर्भर प्रमाणीकरण सुनिश्चित गर्छ।"
  },
  {
    id: "st-044",
    question: "कम्प्युटरको अस्थायी कार्य-स्मृति (volatile working memory) कुन हो?",
    options: ["RAM (Random Access Memory)", "ROM", "Optical disc", "Magnetic tape"],
    answerIndex: 0,
    explanation: "RAM ले सक्रिय प्रोग्राम र डेटा छिटो पहुँचका लागि राख्छ, तर बिजुली काटिएपछि यसको सामग्री मेटिन्छ।"
  },
  {
    id: "st-045",
    question: "फ्ल्यास मेमोरीमा आधारित आधुनिक भण्डारण माध्यम कुन हो?",
    options: ["SSD (Solid State Drive)", "Floppy disk", "Punch card", "Vacuum tube"],
    answerIndex: 0,
    explanation: "SSD ले NAND flash memory प्रयोग गर्ने भएकाले यान्त्रिक घुमाइ (HDD) बिना छिटो read/write गति दिन्छ।"
  },
  {
    id: "st-046",
    question: "सफ्टवेयरको स्रोत कोड (source code) हेर्न, परिमार्जन गर्न र वितरण गर्न अनुमति दिने लाइसेन्स कुन हो?",
    options: ["Open-source license (जस्तै MIT / GPL)", "Proprietary trade secret मात्र", "Hardware warranty", "Copyright expiry"],
    answerIndex: 0,
    explanation: "Open-source licenses ले प्रयोगकर्तालाई कोड अध्ययन, सुधार र शर्तअनुसार पुनःवितरण गर्ने अधिकार दिन्छन्।"
  },
  {
    id: "st-047",
    question: "क्लाउड कम्प्युटिङमा 'SaaS' को पूरा रूप के हो?",
    options: ["Software as a Service", "System as a Storage", "Server as a Security", "Signal as a Service"],
    answerIndex: 0,
    explanation: "SaaS मा प्रयोगकर्ताले ब्राउजर वा एपमार्फत तयार सफ्टवेयर सेवा प्रयोग गर्छन्, पूर्वाधार व्यवस्थापन प्रदायकले गर्छ।"
  },
  {
    id: "st-048",
    question: "क्लाउड कम्प्युटिङमा भर्चुअल मेसिन, स्टोरेज र नेटवर्किङ पूर्वाधार उपलब्ध गराउने मोडेल के हो?",
    options: ["IaaS (Infrastructure as a Service)", "PaaS मात्र", "BIOS मात्र", "LAN मात्र"],
    answerIndex: 0,
    explanation: "IaaS ले compute, storage र network जस्ता आधारभूत पूर्वाधार अन-डिमान्ड उपलब्ध गराउँछ।"
  },
  {
    id: "st-049",
    question: "साइबर सुरक्षामा 'Two-Factor Authentication (2FA)' ले सुरक्षा कसरी बढाउँछ?",
    options: ["पासवर्डसँगै अर्को प्रमाण (OTP/authenticator/hardware key) माग गरेर", "पासवर्ड हटाएर", "इमेल सार्वजनिक गरेर", "फायरवाल बन्द गरेर"],
    answerIndex: 0,
    explanation: "2FA ले कम्तीमा दुई फरक प्रमाण तह चाहिने बनाएकाले पासवर्ड चोरी भए पनि अनधिकृत पहुँच कठिन हुन्छ।"
  },
  {
    id: "st-050",
    question: "नक्कली सन्देश वा वेबसाइटमार्फत संवेदनशील विवरण चोर्ने साइबर हमला कुन हो?",
    options: ["Phishing (फिसिङ)", "Defragmentation", "Compression", "Caching"],
    answerIndex: 0,
    explanation: "Phishing मा हमलावरले विश्वसनीय संस्थाको रूप लिई पासवर्ड वा वित्तीय विवरण हात पार्न खोज्छन्।"
  },
  {
    id: "st-051",
    question: "डेटाको आकार घटाउन प्रयोग गरिने प्रविधिलाई के भनिन्छ?",
    options: ["Data compression (कम्प्रेसन)", "Encryption", "Booting", "Formatting"],
    answerIndex: 0,
    explanation: "Compression ले भण्डारण वा प्रसारण लागत घटाउन डेटाको आकार संकुचित गर्छ (lossless वा lossy)।"
  },
  {
    id: "st-052",
    question: "डेटाको अनधिकृत पढाइ रोक्न पठनीय रूपलाई सांकेतिक रूप (ciphertext) मा बदल्ने प्रक्रिया के हो?",
    options: ["Encryption (इन्क्रिप्सन)", "Parsing", "Indexing", "Rendering"],
    answerIndex: 0,
    explanation: "Encryption ले सही कुञ्जी (key) नभएका व्यक्तिले डेटा बुझ्न नसक्ने बनाउँछ।"
  },
  {
    id: "st-053",
    question: "मेसिन लर्निङमा 'Supervised learning' को मुख्य विशेषता के हो?",
    options: ["लेबल गरिएका (labeled) उदाहरणबाट ढाँचा सिक्नु", "कुनै डेटा नदिई सिक्नु", "रङ मिलाउनु मात्र", "हार्डवेयर जोड्नु"],
    answerIndex: 0,
    explanation: "Supervised learning मा इनपुट-आउटपुट जोडा (labeled data) बाट मोडेलले नयाँ इनपुटको भविष्यवाणी गर्न सिक्छ।"
  },
  {
    id: "st-054",
    question: "मेसिन लर्निङमा 'Overfitting' हुँदा मोडेलमा के समस्या देखिन्छ?",
    options: ["तालिम डेटामा अत्यन्त मिल्ने तर नयाँ (unseen) डेटामा कमजोर हुने", "सबै डेटा बिर्सिने", "तीव्र गतिमा चल्ने मात्र", "मेमोरी नचाहिने"],
    answerIndex: 0,
    explanation: "Overfitting हुँदा मोडेलले तालिम डेटाको noise समेत कण्ठ गर्छ र नयाँ डेटामा generalization घट्छ।"
  },
  {
    id: "st-055",
    question: "डेटाबेसमा 'SQL' मुख्यतः केका लागि प्रयोग गरिन्छ?",
    options: ["Relational डेटा परिभाषित, क्वेरी र व्यवस्थापन गर्न", "भिडियो सम्पादन गर्न", "सौर्य प्यानल चलाउन", "रेडियो तरङ्ग पठाउन"],
    answerIndex: 0,
    explanation: "SQL (Structured Query Language) ले तालिकामा आधारित डेटाबेसबाट डेटा खोज्ने, थप्ने, अद्यावधिक गर्ने र मेटाउने काम गर्छ।"
  },
  {
    id: "st-056",
    question: "सफ्टवेयर प्रणालीहरूबीच डेटा र कार्यक्षमता आदानप्रदान गर्ने मानकीकृत माध्यम के हो?",
    options: ["API (Application Programming Interface)", "USB cable", "Heat sink", "Motherboard"],
    answerIndex: 0,
    explanation: "API ले एक सफ्टवेयर वा सेवाले अर्को सफ्टवेयरसँग संवाद गर्न स्पष्ट इन्टरफेस र नियम प्रदान गर्छ।"
  },
  {
    id: "st-057",
    question: "सफ्टवेयर विकासमा 'Version control' (जस्तै Git) को प्रमुख फाइदा के हो?",
    options: ["कोडका परिवर्तन ट्र्याक गर्ने, शाखा (branch) बनाउने र सहकार्य सहज बनाउने", "कम्प्युटर चिसो पार्ने", "मोनिटर सफा गर्ने", "इन्टरनेट बिल तिर्ने"],
    answerIndex: 0,
    explanation: "Version control ले इतिहास सुरक्षित राख्छ, गल्ती भए अघिल्लो अवस्थामा फर्काउन दिन्छ र टिम सहकार्य सजिलो बनाउँछ।"
  },
  {
    id: "st-058",
    question: "अप्टिकल फाइबर (optical fiber) सञ्चारमा प्रकाश कसरी लामो दूरीसम्म यात्रा गर्छ?",
    options: ["पूर्ण आन्तरिक परावर्तन (Total Internal Reflection)", "ध्वनि तरङ्गबाट", "तातो हावाबाट", "चुम्बकीय बलबाट"],
    answerIndex: 0,
    explanation: "Core र cladding बीचको अपवर्तनाङ्क भिन्नताले प्रकाशलाई total internal reflection मार्फत फाइबरभित्रै मार्गदर्शन गर्छ।"
  },
  {
    id: "st-059",
    question: "मोबाइल सञ्चारमा '4G LTE' बाट '5G' तर्फ जाँदा मुख्यतः के सुधार खोजिन्छ?",
    options: ["उच्च डेटा गति, कम विलम्ब (low latency) र धेरै डिभाइस जडान क्षमता", "केवल कालो-सेतो स्क्रिन", "तार जोड्ने बाध्यता", "रेडियो बन्द गर्ने"],
    answerIndex: 0,
    explanation: "5G ले enhanced mobile broadband, ultra-low latency र massive IoT जडानलाई समर्थन गर्न डिजाइन गरिएको छ।"
  },
  {
    id: "st-060",
    question: "इन्टरनेट अफ थिङ्स (IoT) मा सेन्सर र एक्टुएटर केसँग जोडिन्छन्?",
    options: ["नेटवर्क/क्लाउड र स्मार्ट नियन्त्रण प्रणालीसँग", "समुद्री छालसँग मात्र", "हिउँको ढिस्कोसँग", "काल्पनिक संसारसँग"],
    answerIndex: 0,
    explanation: "IoT मा भौतिक वस्तुका सेन्सरले डेटा संकलन गरी नेटवर्क/प्रणालीमार्फत अनुगमन वा स्वचालित कार्य गराउँछन्।"
  },
  {
    id: "st-061",
    question: "उपग्रह नेभिगेसन प्रणाली (जस्तै GPS / NavIC) ले पृथ्वीमा स्थान कसरी पत्ता लगाउँछ?",
    options: ["उपग्रहबाट आउने समय-सङ्केत (trilateration / timing)", "समुद्री गहिराइ नापेर", "माटोको रङ हेरेर", "हावाको गन्ध सुँघेर"],
    answerIndex: 0,
    explanation: "धेरै उपग्रहबाट प्राप्त सटीक समय र सिग्नल ढिलाइका आधारमा receiver ले दूरी र स्थान गणना गर्छ।"
  },
  {
    id: "st-062",
    question: "रिमोट सेन्सिङ (remote sensing) मा उपग्रह वा सेन्सरले वस्तुलाई कसरी अवलोकन गर्छ?",
    options: ["भौतिक सम्पर्क बिना परावर्तित वा उत्सर्जित विद्युतचुम्बकीय विकिरण मापेर", "माटो खनेर", "रगत जाँचेर", "छोएर मात्र"],
    answerIndex: 0,
    explanation: "Remote sensing ले दूरीबाटै दृश्य, इन्फ्रारेड, माइक्रोवेभ वा राडार सिग्नलमार्फत सतह, वन, जल र मौसम अध्ययन गर्छ।"
  },
  {
    id: "st-063",
    question: "सौर्य फोटोभोल्टाइक (Solar PV) सेलले सूर्यको प्रकाशलाई केमा रूपान्तरण गर्छ?",
    options: ["प्रत्यक्ष विद्युत धारा (DC electricity)", "ध्वनि तरङ्ग", "कोइला", "बालुवा"],
    answerIndex: 0,
    explanation: "Photovoltaic प्रभावमार्फत अर्धचालक जंक्शनले प्रकाश ऊर्जाबाट direct current (DC) विद्युत उत्पन्न गर्छ।"
  },
  {
    id: "st-064",
    question: "ब्याट्रीको 'Lithium-ion' प्रविधिमा चार्ज र डिस्चार्ज हुँदा केको गति मुख्य हुन्छ?",
    options: ["लिथियम आयन (Li⁺) को इलेक्ट्रोडहरूबीच आवतजावत", "प्रोटोनको क्षय", "आवाजको प्रतिध्वनि", "गुरुत्व तरङ्ग"],
    answerIndex: 0,
    explanation: "Lithium-ion ब्याट्रीमा anode र cathode बीच Li⁺ आयनको स्थानान्तरण र बाह्य परिपथमा इलेक्ट्रोन प्रवाह हुन्छ।"
  },
  {
    id: "st-065",
    question: "हाइड्रोजन इन्धन सेल (Hydrogen fuel cell) मा हाइड्रोजन र अक्सिजनको प्रतिक्रियाबाट मुख्यतः के बन्छ?",
    options: ["विद्युत ऊर्जा, पानी (H₂O) र ताप", "सल्फ्युरिक एसिड", "कोइला धुलो", "पारा"],
    answerIndex: 0,
    explanation: "Fuel cell मा electrochemical प्रतिक्रियाबाट विद्युत उत्पादन हुँदा मुख्य उप-उत्पादनका रूपमा पानी बन्छ।"
  },
  {
    id: "st-066",
    question: "बायोग्यास (Biogas) उत्पादनमा मुख्य ज्वलनशील ग्यास कुन हो?",
    options: ["मिथेन (CH₄)", "हिलियम (He)", "आर्गन (Ar)", "नियोन (Ne)"],
    answerIndex: 0,
    explanation: "Anaerobic digestion (अक्सिजनविहीन विघटन) बाट बन्ने biogas मा methane (CH₄) र carbon dioxide (CO₂) प्रमुख हुन्छन्।"
  },
  {
    id: "st-067",
    question: "जैव प्रविधि (Biotechnology) मा 'CRISPR-Cas9' मुख्यतः केसँग जोडिन्छ?",
    options: ["लक्षित जीन सम्पादन (genome editing)", "सौर्य ग्रहण", "पुल निर्माण", "रेडियो प्रसारण"],
    answerIndex: 0,
    explanation: "CRISPR-Cas9 प्रणालीले DNA को विशिष्ट अनुक्रम पहिचान गरी काट्ने वा सम्पादन गर्ने जैविक प्रविधि दिन्छ।"
  },
  {
    id: "st-068",
    question: "खोप (Vaccine) ले शरीरको प्रतिरक्षा प्रणालीलाई कसरी तयार पार्छ?",
    options: ["हानिरहित/कमजोर एन्टिजेन वा सङ्केत चिनाएर प्रतिरक्षा स्मृति (immunity) बनाउँछ", "रगतको रङ फेरेर", "हड्डी पगालेर", "तापक्रम शून्य पारेर"],
    answerIndex: 0,
    explanation: "खोपले रोग ननिम्त्याई प्रतिरक्षा प्रणालीलाई विशिष्ट रोगजनक चिन्न र छिटो प्रतिक्रिया दिन तालिम दिन्छ।"
  },
  {
    id: "st-069",
    question: "चिकित्सा निदानमा 'MRI' (Magnetic Resonance Imaging) मा कुन भौतिक सिद्धान्त प्रयोग गरिन्छ?",
    options: ["बलियो चुम्बकीय क्षेत्र र रेडियो-आवृत्ति (RF) तरङ्गबाट प्रोटोन/नाभिकीय चुम्बकीय अनुनाद", "एक्स-रे विकिरण मात्र", "ध्वनि प्रतिध्वनि मात्र", "लेजर ताप"],
    answerIndex: 0,
    explanation: "MRI ले आयनीकरण विकिरण (ionizing X-ray) बिना चुम्बकीय क्षेत्र र RF पल्स प्रयोग गरी नरम तन्तुको विस्तृत छवि दिन्छ।"
  },
  {
    id: "st-070",
    question: "अल्ट्रासाउन्ड (Ultrasound / Sonography) इमेजिङ केमा आधारित हुन्छ?",
    options: ["उच्च-आवृत्ति ध्वनि तरङ्गको प्रतिध्वनि (echo)", "गामा किरण", "लेजर प्रकाश", "इलेक्ट्रोन बीम"],
    answerIndex: 0,
    explanation: "Ultrasound मा शरीरभित्र पठाइएका उच्च-आवृत्ति ध्वनि तरङ्ग विभिन्न तन्तुबाट परावर्तित भई छवि बन्दछ।"
  },
  {
    id: "st-071",
    question: "नेनोप्रविधि (Nanotechnology) मा सामान्यतः कुन स्केलको पदार्थ र संरचनाको अध्ययन/निर्माण गरिन्छ?",
    options: ["लगभग १ देखि १०० न्यानोमिटर (1–100 nm)", "१ देखि १०० किलोमिटर", "१ देखि १०० प्रकाश-वर्ष", "१ देखि १०० मिटर"],
    answerIndex: 0,
    explanation: "एक न्यानोमिटर 10⁻⁹ मिटर हो; nanoscale मा सतह क्षेत्रफल र क्वान्टम प्रभावका कारण नयाँ गुण देखिन सक्छन्।"
  },
  {
    id: "st-072",
    question: "'Graphene' केको दुई-आयामिक (2D) रूप हो जुन उच्च शक्ति र चालकताका लागि चिनिन्छ?",
    options: ["कार्बन (एकल परमाणु तहको हेक्सागोनल जाली)", "सुन", "सिलिकन डाइअक्साइड", "सोडियम क्लोराइड"],
    answerIndex: 0,
    explanation: "Graphene मा sp²-bonded कार्बन परमाणुहरूको एकल पाना हुन्छ, जसमा उच्च तन्यता शक्ति र विद्युतीय/तापीय चालकता पाइन्छ।"
  },
  {
    id: "st-073",
    question: "थ्री-डी प्रिन्टिङ (3D printing / additive manufacturing) कसरी काम गर्छ?",
    options: ["डिजिटल मोडेलअनुसार तह-तह (layer by layer) सामग्री जोडेर वस्तु बनाउँछ", "ठूलो ढुङ्गा काटेर मात्र", "तरल पगालेर फाल्छ", "चुम्बकले तान्छ"],
    answerIndex: 0,
    explanation: "Additive manufacturing ले डिजिटल CAD डिजाइनअनुसार क्रमिक तहहरू थप्दै जटिल आकृति निर्माण गर्छ।"
  },
  {
    id: "st-074",
    question: "रोबोटिक्समा 'Sensor' र 'Actuator' बीचको मुख्य भिन्नता के हो?",
    options: ["Sensor ले वातावरण बुझ्छ; Actuator ले भौतिक गति/कार्य गर्छ", "दुवै एउटै हुन्", "Sensor ले गति गर्छ; Actuator ले सुत्छ", "दुवै सफ्टवेयर मात्र हुन्"],
    answerIndex: 0,
    explanation: "Sensors ले प्रकाश, दूरी, ताप वा बल जस्ता सङ्केत नाप्छन् भने actuators (मोटर/भल्भ आदि) ले यान्त्रिक प्रतिक्रिया दिन्छन्।"
  },
  {
    id: "st-075",
    question: "क्वान्टम कम्प्युटिङमा आधारभूत जानकारी एकाइलाई के भनिन्छ?",
    options: ["Qubit (क्वान्टम बिट)", "Pixel", "Byte मात्र", "Hertz"],
    answerIndex: 0,
    explanation: "Qubit ले superposition र entanglement जस्ता क्वान्टम गुण प्रयोग गर्न सक्छ।"
  },
  {
    id: "st-076",
    question: "ब्लकचेन (Blockchain) प्रविधिको एक चिनिने विशेषता के हो?",
    options: ["वितरित (distributed) लेजर र क्रिप्टोग्राफिक लिङ्कबाट छेडछाड पत्ता लगाउन सजिलो", "केन्द्रीय सर्भर मात्र", "असीमित उचाइ", "सौर्य ताप"],
    answerIndex: 0,
    explanation: "Blockchain मा डेटा ब्लकहरू क्रिप्टोग्राफिक ह्यासले जोडिएका हुन्छन् र धेरै नोडमा वितरित रूपमा राखिन्छन्।"
  },
  {
    id: "st-077",
    question: "आधुनिक सवारीसाधनमा 'ABS' (Anti-lock Braking System) को मुख्य उद्देश्य के हो?",
    options: ["कडा ब्रेक लगाउँदा पाङ्ग्रा जाम (lock) हुन नदिई नियन्त्रण जोगाउने", "इन्धन छर्ने", "हर्न बजाउने", "सिसा सफा गर्ने"],
    answerIndex: 0,
    explanation: "ABS ले पाङ्ग्रा पूर्ण रूपमा जाम हुन नदिई चिप्लो सतहमा पनि स्टेयरिङ नियन्त्रण कायम राख्न मद्दत गर्छ।"
  },
  {
    id: "st-078",
    question: "नेपालमा जलविद्युत उत्पादनमा 'Run-of-river' परियोजनाको मुख्य विशेषता के हो?",
    options: ["विशाल जलाशय नबनाई नदीको प्राकृतिक बहावअनुसार पानी डाइभर्ट गरी विद्युत निकाल्ने", "समुद्रको पानी तान्ने", "कोइला बाल्ने", "सौर्य ऐना मात्र"],
    answerIndex: 0,
    explanation: "Run-of-river आयोजनाले नदीको प्रवाह प्रयोग गर्छ, जसले जलाशय डुबान कम गर्छ तर सुख्खा याममा प्रवाहअनुसार उत्पादन घट्न सक्छ।"
  },
  {
    id: "st-079",
    question: "भूकम्पको तीव्रता वा जमीनको कम्पन अभिलेख गर्ने यन्त्र कुन हो?",
    options: ["सिस्मोग्राफ (Seismograph / Seismometer)", "हाइग्रोमिटर", "ब्यारोमिटर", "स्पेक्ट्रोमिटर"],
    answerIndex: 0,
    explanation: "Seismograph ले भूकम्पीय तरङ्गबाट हुने जमीनको कम्पन रेकर्ड गर्छ।"
  },
  {
    id: "st-080",
    question: "मौसम पूर्वानुमानमा 'Doppler weather radar' ले के पत्ता लगाउन मद्दत गर्छ?",
    options: ["वर्षा/हिमपात/आँधीका कणको स्थान र गति", "भूमिगत खनिज", "रगतको समूह", "कम्प्युटर भाइरस"],
    answerIndex: 0,
    explanation: "Weather radar ले वायुमण्डलीय वर्षा/बादलका कणबाट परावर्तित माइक्रोवेभ सिग्नल र Doppler shift मापेर प्रणाली ट्र्याक गर्छ।"
  },
  {
    id: "st-081",
    question: "हावाको आर्द्रता (humidity) नाप्ने यन्त्र कुन हो?",
    options: ["हाइग्रोमिटर (Hygrometer)", "एनिमोमिटर", "लक्समिटर", "ओडोमिटर"],
    answerIndex: 0,
    explanation: "Hygrometer ले हावामा रहेको जलवाष्प/आर्द्रता माप्छ।"
  },
  {
    id: "st-082",
    question: "हावाको गति नाप्ने यन्त्र कुन हो?",
    options: ["एनिमोमिटर (Anemometer)", "ब्यारोमिटर", "हाइग्रोमिटर", "थर्मोमिटर"],
    answerIndex: 0,
    explanation: "Anemometer ले हावाको गति (र कहिलेकाहीँ दिशा) माप्छ।"
  },
  {
    id: "st-083",
    question: "डिजिटल क्यामेरा वा फोनमा प्रकाशलाई विद्युतीय सङ्केतमा बदल्ने सेन्सर कुन हो?",
    options: ["CMOS / CCD image sensor", "Hard disk", "Speaker", "Power supply"],
    answerIndex: 0,
    explanation: "CMOS वा CCD सेन्सरका पिक्सेलहरूले प्रकाश फोटोनलाई विद्युतीय चार्ज/भोल्टेजमा रूपान्तरण गर्छन्।"
  },
  {
    id: "st-084",
    question: "OLED डिस्प्ले र परम्परागत LCD बीचको एक प्रमुख भिन्नता के हो?",
    options: ["OLED मा प्रत्येक पिक्सेल आफैँ प्रकाश उत्सर्जन गर्छ; LCD मा ब्याकलाइट चाहिन्छ", "OLED ले ध्वनि निकाल्छ", "LCD मा पिक्सेल हुँदैन", "दुवै एउटै हुन्"],
    answerIndex: 0,
    explanation: "Organic LED (OLED) मा self-emissive पिक्सेल हुने भएकाले गहिरो कालो र उच्च contrast सम्भव हुन्छ।"
  },
  {
    id: "st-085",
    question: "नेटवर्कमा डेटा सानो-सानो प्याकेटमा विभाजन गरी पठाउँदा के फाइदा हुन्छ?",
    options: ["त्रुटि भए पुनः पठाउन र वैकल्पिक मार्गबाट छिटो पुर्याउन सजिलो", "तार काट्न सजिलो", "स्क्रिन ठूलो हुने", "ब्याट्री नचाहिने"],
    answerIndex: 0,
    explanation: "Packet switching ले सञ्जाल स्रोतको कुशल बाँडफाँट, मार्ग लचिलोपन र विश्वसनीयता बढाउँछ।"
  },
  {
    id: "st-086",
    question: "'Firewall' को सञ्जाल सुरक्षामा मुख्य भूमिका के हो?",
    options: ["पूर्वनिर्धारित नियमअनुसार आउने/जाने नेटवर्क ट्राफिक छान्ने वा रोक्ने", "भाइरस सिर्जना गर्ने", "स्क्रिन चम्काउने", "कोड कम्पाइल गर्ने"],
    answerIndex: 0,
    explanation: "Firewall ले अवाञ्छित वा असुरक्षित नेटवर्क जडानहरूलाई नियन्त्रण गरी प्रणाली जोगाउन मद्दत गर्छ।"
  },
  {
    id: "st-087",
    question: "प्रोग्रामिङमा 'Algorithm' भन्नाले के बुझिन्छ?",
    options: ["कुनै समस्या हल गर्न वा गणना गर्न बनाइएको चरणबद्ध स्पष्ट नियम/प्रक्रिया", "कम्प्युटरको बाकस", "विद्युत प्लग", "अक्षर मात्र"],
    answerIndex: 0,
    explanation: "Algorithm एक परिभाषित इनपुटबाट अपेक्षित आउटपुटमा पुग्ने सटीक र अन्त्य हुने चरणहरूको क्रम हो।"
  },
  {
    id: "st-088",
    question: "'Compiler' र 'Interpreter' बीचको आधारभूत भिन्नता के हो?",
    options: ["Compiler ले पूरै कोडलाई पहिले अनुवाद गर्छ; Interpreter ले लाइन-दर-लाइन चलाउँछ", "दुवै एउटै हुन्", "Interpreter ले हार्डवेयर बनाउँछ", "Compiler ले इन्टरनेट दिन्छ"],
    answerIndex: 0,
    explanation: "Compiler ले स्रोत कोडलाई लक्ष्य मेसिन/बाइटकोडमा रूपान्तरण गर्छ भने interpreter ले क्रमशः पढ्दै कार्यान्वयन गर्छ।"
  },
  {
    id: "st-089",
    question: "क्लाउड र सफ्टवेयर प्रणालीमा 'Backup' को मुख्य महत्व के हो?",
    options: ["डेटा हराए, बिग्रिए वा साइबर हमला भए पुनःस्थापना गर्न", "इन्टरनेट गति घटाउन", "मेमोरी भर्न मात्र", "फाइल मेटाउन"],
    answerIndex: 0,
    explanation: "नियमित र अफ-साइट/आइसोलेटेड backup ले डेटा हानिबाट व्यवसाय र प्रणालीलाई जोगाउँछ।"
  },
  {
    id: "st-090",
    question: "सौर ऊर्जा प्रणालीमा 'Inverter' को मुख्य काम के हो?",
    options: ["DC (Direct Current) लाई AC (Alternating Current) मा रूपान्तरण गर्ने", "घाम बनाउने", "पानी तताउने", "ब्याट्री फुटाउने"],
    answerIndex: 0,
    explanation: "सोलार प्यानल वा ब्याट्रीबाट आउने DC विद्युतलाई घर/ग्रिडका AC उपकरणका लागि inverter ले AC मा बदल्छ।"
  },
  {
    id: "st-091",
    question: "वायु ऊर्जा (wind turbine) मा हावाको गतिज ऊर्जा कसरी विद्युतमा बदलिन्छ?",
    options: ["ब्लेड घुमेर रोटर/जेनेरेटर चलाउँदा", "पानी उमाल्दा", "लेजर चम्काउँदा", "चुम्बक पगाल्दा"],
    answerIndex: 0,
    explanation: "हावाले ब्लेड घुमाउँदा यान्त्रिक घूर्णन ऊर्जा उत्पन्न भई जेनेरेटरमार्फत विद्युत ऊर्जामा रूपान्तरण हुन्छ।"
  },
  {
    id: "st-092",
    question: "विद्युतीय सवारीसाधन (EV) मा 'Regenerative braking' ले के गर्छ?",
    options: ["ब्रेक/ढिलो गर्दा गतिज ऊर्जाको केही अंश पुनः ब्याट्रीमा फर्काउँछ", "इन्धन बाल्छ", "हर्न बजाउँछ", "सिसा झार्छ"],
    answerIndex: 0,
    explanation: "Regenerative braking मा मोटरले जेनेरेटरको काम गरी गति घटाउँदा केही ऊर्जा पुनः संकलन गर्छ।"
  },
  {
    id: "st-093",
    question: "अन्तरिक्ष मिसनमा 'Rocket propulsion' कुन भौतिक नियममा आधारित हुन्छ?",
    options: ["न्युटनको तेस्रो गति नियम र संवेग संरक्षण", "ओमको नियम", "पास्कलको नियम", "स्नेलको नियम"],
    answerIndex: 0,
    explanation: "ग्यास/प्रोपेलन्ट उच्च वेगमा पछाडि फ्याँकिँदा रकेटमा अगाडि धकेल्ने प्रतिक्रिया बल (thrust) उत्पन्न हुन्छ।"
  },
  {
    id: "st-094",
    question: "रेडियो टेलिस्कोपले खगोलीय पिण्डबाट के ग्रहण गर्छ?",
    options: ["रेडियो तरङ्ग (radio frequency electromagnetic waves)", "ध्वनि तरङ्ग मात्र", "समुद्री छाल", "गुरुत्व बल"],
    answerIndex: 0,
    explanation: "Radio telescopes ले अन्तरिक्षका तारा, पल्सर, ग्यास बादल र आकाशगङ्गाबाट आउने रेडियो तरङ्ग संकलन गर्छन्।"
  },
  {
    id: "st-095",
    question: "कृत्रिम बुद्धिमत्ता (AI) मा 'Natural Language Processing (NLP)' केसँग सम्बन्धित छ?",
    options: ["मानव भाषा बुझ्ने, उत्पादन गर्ने र अनुवाद/विश्लेषण गर्ने प्रविधि", "समुद्र मापन", "धातु पगाल्ने", "सिँचाइ नहर"],
    answerIndex: 0,
    explanation: "NLP ले पाठ वा बोलीको संरचना, अर्थ र सन्दर्भ प्रशोधन गर्न कम्प्युटर प्रणालीलाई सक्षम बनाउँछ।"
  },
  {
    id: "st-096",
    question: "कम्प्युटर भिजन (Computer Vision) मा 'Image segmentation' भन्नाले के बुझिन्छ?",
    options: ["छविका भाग वा वस्तुहरूलाई अर्थपूर्ण क्षेत्र/पिक्सेल समूहमा विभाजन गर्नु", "क्यामेरा तोड्नु", "रङ मेटाउनु", "फाइल नाम बदल्नु"],
    answerIndex: 0,
    explanation: "Image segmentation ले छविभित्रका वस्तु, किनारा वा क्षेत्र पहिचान गरी विश्लेषण सहज बनाउँछ।"
  },
  {
    id: "st-097",
    question: "डिजिटल हस्ताक्षर (Digital Signature) मुख्यतः के सुनिश्चित गर्न प्रयोग गरिन्छ?",
    options: ["सन्देशको प्रामाणिकता (authenticity), अखण्डता (integrity) र अस्वीकार गर्न नसकिने (non-repudiation)", "फाइल ठूलो बनाउन", "रङ बदल्न", "चार्ज घटाउन"],
    answerIndex: 0,
    explanation: "Public-key cryptography प्रयोग गर्ने digital signature ले डेटा परिवर्तन भए/नभएको र पठाउनेको पहिचान जाँच्न मद्दत गर्छ।"
  },
  {
    id: "st-098",
    question: "इन्टरनेटमा 'VPN' (Virtual Private Network) ले प्रयोगकर्तालाई कस्तो सुविधा दिन्छ?",
    options: ["सार्वजनिक नेटवर्कमाथि इन्क्रिप्टेड सुरुङ (tunnel) मार्फत सुरक्षित/निजी जडान", "ब्याट्री थप्ने", "प्रोसेसर फेर्ने", "मनिटर सफा गर्ने"],
    answerIndex: 0,
    explanation: "VPN ले डेटा इन्क्रिप्ट गरी मध्यवर्ती नेटवर्कमा निगरानी वा छेडछाडको जोखिम कम गर्न मद्दत गर्छ।"
  },
  {
    id: "st-099",
    question: "हाइड्रोजन/अक्सिजन वा लिथियम जस्ता ऊर्जा भण्डारण प्रणालीमा 'Energy density' ले के जनाउँछ?",
    options: ["प्रति एकाइ पिण्ड वा आयतनमा संचित ऊर्जाको मात्रा", "ब्याट्रीको रङ", "तारको लम्बाइ", "स्क्रिनको आकार"],
    answerIndex: 0,
    explanation: "Gravimetric energy density (Wh/kg) र volumetric energy density (Wh/L) ले कति सानो/हलुका प्रणालीमा कति ऊर्जा अटाउँछ भन्ने देखाउँछन्।"
  },
  {
    id: "st-100",
    question: "वैज्ञानिक र प्राविधिक नवप्रवर्तनमा 'Peer review' प्रणालीको मुख्य उद्देश्य के हो?",
    options: ["स्वतन्त्र विज्ञबाट विधि, प्रमाण र निष्कर्षको गुणस्तर तथा विश्वसनीयता जाँच्नु", "बिक्री मूल्य बढाउनु", "तथ्याङ्क लुकाउनु", "प्रकाशन रोक्नु मात्र"],
    answerIndex: 0,
    explanation: "Peer review ले प्रकाशित अनुसन्धानको तर्क, विधि र प्रमाणको पारदर्शी तथा आलोचनात्मक मूल्याङ्कन गर्न सघाउँछ।"
  },
  {
    id: "st-101",
    question: "कम्प्युटर आर्किटेक्चरमा 'Cache memory' किन राखिन्छ?",
    options: ["CPU र मुख्य RAM बीचको गति अन्तर घटाई छिटो डेटा पहुँचका लागि", "ब्याकअप राख्न मात्र", "प्रिन्टर चलाउन", "ध्वनि निकाल्न"],
    answerIndex: 0,
    explanation: "SRAM-आधारित cache memory मुख्य RAM भन्दा छिटो हुने भएकाले बारम्बार चाहिने निर्देशन/डेटा छिटो उपलब्ध गराउँछ।"
  },
  {
    id: "st-102",
    question: "अपरेटिङ सिस्टममा 'Deadlock' अवस्था कहिले आउन सक्छ?",
    options: ["प्रक्रियाहरूले एकअर्काले समातेको स्रोत पर्खँदै चक्रीय प्रतीक्षामा अड्किँदा", "कम्प्युटर बन्द हुँदा", "इन्टरनेट छिटो चल्दा", "फाइल सेभ हुँदा"],
    answerIndex: 0,
    explanation: "Deadlock मा दुई वा बढी processes एकअर्काको स्रोत रिलिज हुने प्रतीक्षामा अनिश्चितकाल रोकिन सक्छन्।"
  },
  {
    id: "st-103",
    question: "नेटवर्कमा 'MAC Address' सामान्यतः कुन तह (layer) र हार्डवेयरसँग जोडिन्छ?",
    options: ["डेटा लिङ्क तह र Network Interface Card (NIC) को भौतिक ठेगाना", "सौर्य प्यानल", "हावाको चाप", "क्यामेरा लेन्स"],
    answerIndex: 0,
    explanation: "MAC (Media Access Control) address स्थानीय सञ्जाल (LAN) फ्रेम डेलिभरीका लागि NIC सँग जोडिएको पहिचान हो।"
  },
  {
    id: "st-104",
    question: "सफ्टवेयर प्रणालीमा 'Containerization' (जस्तै Docker) ले के सहज बनाउँछ?",
    options: ["एप्लिकेसन र त्यसका निर्भरता (dependencies) लाई फरक वातावरणमा एकरूप रूपमा चलाउन", "हार्डडिस्क मेटाउन", "चार्ज घटाउन", "किबोर्ड बदल्न"],
    answerIndex: 0,
    explanation: "Containers ले OS kernel साझा गर्दै एप्लिकेसन र आवश्यक पुस्तकालय प्याकेज गरी portability बढाउँछन्।"
  },
  {
    id: "st-105",
    question: "डेटा विश्लेषणमा 'Big Data' का सामान्य 'V' विशेषतामध्ये कुन पर्छ?",
    options: ["Volume, Velocity र Variety", "Voltage, Vacuum र Vector", "Viscosity, Vapor र Velocity मात्र", "रङ, आकार र वजन"],
    answerIndex: 0,
    explanation: "Big data लाई प्रायः ठूलो परिमाण (Volume), तीव्र गति (Velocity) र विविध प्रकार (Variety) बाट चिनिन्छ।"
  },
  {
    id: "st-106",
    question: "सेमिकन्डक्टर चिप निर्माणमा 'Lithography' प्रविधि केका लागि प्रयोग गरिन्छ?",
    options: ["वेफर सतहमा अत्यन्त सूक्ष्म सर्किट ढाँचा (patterns) कोर्न/प्रिन्ट गर्न", "सिलिकन पगाल्न मात्र", "तार बुन्न", "ब्याट्री भर्न"],
    answerIndex: 0,
    explanation: "Photolithography/EUV lithography ले प्रकाशमार्फत photoresist मा सूक्ष्म ट्रान्जिस्टर/सर्किट ढाँचा स्थानान्तरण गर्छ।"
  },
  {
    id: "st-107",
    question: "वायरलेस सञ्चारमा 'Bluetooth' र 'Wi-Fi' सामान्यतः कुन रेडियो फ्रिक्वेन्सी ब्यान्डमा पनि काम गर्छन्?",
    options: ["2.4 GHz (र Wi-Fi मा 5 GHz / 6 GHz पनि)", "1 Hz मात्र", "समुद्री गहिराइमा मात्र", "एक्स-रे ब्यान्ड"],
    answerIndex: 0,
    explanation: "धेरै Bluetooth र Wi-Fi मानकहरूले unlicensed ISM ब्यान्ड (जस्तै 2.4 GHz तथा आधुनिक Wi-Fi मा 5/6 GHz) प्रयोग गर्छन्।"
  },
  {
    id: "st-108",
    question: "प्रयोगशाला परीक्षणमा 'PCR' मा तापक्रम चक्र (thermal cycling) किन गरिन्छ?",
    options: ["DNA denaturation, annealing र extension चरणहरू दोहोर्याउन", "पानी उमाल्न मात्र", "रङ छान्न", "रगत जमाउन"],
    answerIndex: 0,
    explanation: "PCR मा फरक तापक्रम चक्रले double-stranded DNA छुट्ट्याउने, primers जोड्ने र polymerase बाट नयाँ strand बनाउने काम गर्छ।"
  },
  {
    id: "st-109",
    question: "चिकित्सा तथा जैविक अनुसन्धानमा 'mRNA vaccine' को कार्यप्रणालीको आधार के हो?",
    options: ["कोषलाई विशिष्ट एन्टिजेन प्रोटिन बनाउन अस्थायी mRNA निर्देशन दिने", "जीवित भाइरस छोड्ने", "डीएनए स्थायी रूपमा बदल्ने", "रगत सुकाउने"],
    answerIndex: 0,
    explanation: "mRNA ले कोषका राइबोसोमलाई लक्षित प्रोटिन बनाउन अस्थायी सन्देश दिन्छ र त्यसपछि mRNA विघटित हुन्छ।"
  },
  {
    id: "st-110",
    question: "जलवायु र मौसम अनुगमनमा 'Greenhouse gases' ले वायुमण्डलमा के असर गर्छन्?",
    options: ["पृथ्वीबाट निस्कने इन्फ्रारेड ताप विकिरण केही हदसम्म रोकी सतह तापक्रम सन्तुलनमा असर पार्छन्", "सौर्य प्रकाश पूर्ण रूपमा रोक्छन्", "गुरुत्वाकर्षण हटाउँछन्", "अक्सिजन शून्य पार्छन्"],
    answerIndex: 0,
    explanation: "CO₂, CH₄, N₂O र जलवाष्प जस्ता ग्यासहरूले outgoing infrared radiation सोसी/पुनः उत्सर्जन गरी greenhouse प्रभाव बढाउँछन्।"
  },
  {
    id: "st-111",
    question: "वायु गुणस्तर मापनमा 'PM2.5' भन्नाले के बुझिन्छ?",
    options: ["२.५ माइक्रोमिटर वा सोभन्दा सानो व्यास भएका सूक्ष्म कण (particulate matter)", "२.५ मिटर लामो तार", "२.५ घण्टा", "२.५ लिटर"],
    answerIndex: 0,
    explanation: "PM2.5 साना कणहरू हुन् जुन श्वासप्रश्वास नली हुँदै फोक्सोको गहिराइसम्म पुग्न सक्छन्।"
  },
  {
    id: "st-112",
    question: "पानी शुद्धीकरणमा 'Reverse Osmosis (RO)' प्रविधिमा के प्रयोग गरिन्छ?",
    options: ["अर्ध-पारगम्य झिल्ली (semipermeable membrane) मार्फत दाब दिएर घुलित लवण/अशुद्धता अलग गर्ने", "उमाल्ने मात्र", "चुम्बक तान्ने", "बालुवा छर्ने"],
    answerIndex: 0,
    explanation: "RO मा osmotic pressure भन्दा बढी बाह्य दाब दिएर पानीलाई membrane पार गराइन्छ र धेरै घुलेका आयन/अशुद्धता रोकिन्छन्।"
  },
  {
    id: "st-113",
    question: "अन्तरिक्ष दूरबीन 'James Webb Space Telescope (JWST)' मुख्यतः कुन स्पेक्ट्रममा अवलोकन गर्न बनाइएको हो?",
    options: ["इन्फ्रारेड (Infrared)", "रेडियो मात्र", "गामा मात्र", "ध्वनि"],
    answerIndex: 0,
    explanation: "JWST को ठूलो सुनौलो ऐना र उपकरणहरू infrared प्रकाश अवलोकन गर्न अनुकूलित छन्, जसले धुलो छिचोल्न र टाढाका संरचना हेर्न मद्दत गर्छ।"
  },
  {
    id: "st-114",
    question: "भू-उपग्रह (Earth observation satellite) को 'Sun-synchronous orbit' को एक फाइदा के हो?",
    options: ["सूर्यको प्रकाश कोणअनुसार लगभग उही स्थानीय सौर्य समयमा उही स्थानमाथि गुज्रिने", "सधैँ एकै ठाउँमा स्थिर रहने", "चन्द्रमामा उत्रने", "सूर्यमा खस्ने"],
    answerIndex: 0,
    explanation: "Sun-synchronous orbit ले समयक्रममा छवि तुलना गर्न प्रकाशको अवस्था तुलनात्मक रूपमा एकरूप राख्न मद्दत गर्छ।"
  },
  {
    id: "st-115",
    question: "कम्प्युटर सुरक्षामा 'Zero-day vulnerability' भन्नाले के जनाइन्छ?",
    options: ["सफ्टवेयर विक्रेता/समुदायलाई थाहा भई प्याच (patch) आउनुअगावै पत्ता लागेको वा प्रयोग गरिएको कमजोरी", "शून्य दिनको तालिम", "नयाँ किबोर्ड", "खाली फाइल"],
    answerIndex: 0,
    explanation: "Zero-day flaw मा सुधार/प्याच उपलब्ध नहुँदै कमजोरीको जोखिम रहन्छ।"
  },
  {
    id: "st-116",
    question: "एन्टिभाइरस वा सुरक्षा प्रणालीमा 'Sandbox' को प्रयोग किन गरिन्छ?",
    options: ["शंकास्पद फाइल वा कोडलाई मुख्य प्रणालीबाट अलग सुरक्षित वातावरणमा परीक्षण गर्न", "ब्याट्री सुकाउन", "पर्दा चम्काउन", "ध्वनि रेकर्ड गर्न"],
    answerIndex: 0,
    explanation: "Sandboxing ले अज्ञात कोडको व्यवहार मुख्य होस्ट प्रणालीलाई हानि नपुर्याई जाँच्न मद्दत गर्छ।"
  },
  {
    id: "st-117",
    question: "डेटा विज्ञानमा 'Correlation' र 'Causation' बीचको आधारभूत भिन्नता के हो?",
    options: ["Correlation ले सँगै परिवर्तन हुने सम्बन्ध देखाउँछ; Causation ले एकले अर्कोलाई निम्त्याउने प्रमाण माग्छ", "दुवै सधैँ एउटै हुन्", "Causation केवल चित्र हो", "Correlation केवल गणित होइन"],
    answerIndex: 0,
    explanation: "दुई चरबीच statistical correlation देखिए पनि तेस्रो कारक वा संयोगले गर्दा ती जोडिएका हुन सक्छन्।"
  },
  {
    id: "st-118",
    question: "आधुनिक सफ्टवेयर आर्किटेक्चरमा 'Microservices' दृष्टिकोणको एक विशेषता के हो?",
    options: ["ठूलो एप्लिकेसनलाई स्वतन्त्र रूपमा विकास, परीक्षण र स्केल गर्न सकिने साना सेवामा बाँड्ने", "सबै कोड एउटै फाइलमा राख्ने", "हार्डवेयर मात्र बनाउने", "इन्टरनेट नचलाउने"],
    answerIndex: 0,
    explanation: "Microservices ले प्रत्येक सेवाको छुट्टै तैनाथी, प्रविधि छनोट र दोष पृथकीकरण (fault isolation) सहज बनाउन सक्छ।"
  },
  {
    id: "st-119",
    question: "भौगोलिक सूचना प्रणाली (GIS) मा 'Raster' र 'Vector' डेटाको मुख्य भिन्नता के हो?",
    options: ["Raster पिक्सेल/ग्रिडमा आधारित हुन्छ; Vector बिन्दु, रेखा र बहुभुजमा आधारित हुन्छ", "दुवै एउटै हुन्", "Raster केवल आवाज हो", "Vector केवल तापक्रम हो"],
    answerIndex: 0,
    explanation: "Raster डेटा (जस्तै स्याटेलाइट छवि, DEM) ग्रिड सेलमा हुन्छ भने vector डेटा ज्यामितीय आकृति र एट्रिब्युटमा आधारित हुन्छ।"
  },
  {
    id: "st-120",
    question: "प्रविधि र विज्ञानको जिम्मेवार प्रयोगमा 'Ethics and Governance' किन आवश्यक मानिन्छ?",
    options: ["गोपनीयता, निष्पक्षता, सुरक्षा र सामाजिक प्रभाव सन्तुलनमा राख्न", "नवप्रवर्तन रोक्न मात्र", "खर्च बढाउन मात्र", "डेटा मेटाउन मात्र"],
    answerIndex: 0,
    explanation: "प्रविधिले समाज, गोपनीयता र वातावरणमा पार्ने प्रभावको मूल्याङ्कन र उत्तरदायित्व सुनिश्चित गर्न सुशासन आवश्यक हुन्छ।"
  },

  {
    id: "st-121",
    question: "डेटाबेसमा प्राथमिक कुञ्जी (Primary Key) को मुख्य विशेषता के हो?",
    options: ["प्रत्येक रेकर्डलाई विशिष्ट रूपमा चिनाउने (unique र non-null)", "तस्बिर मात्र राख्ने", "पासवर्ड लुकाउने", "फाइल मेटाउने"],
    answerIndex: 0,
    explanation: "Primary key ले तालिकाको प्रत्येक row लाई अद्वितीय रूपमा पहिचान गर्न मद्दत गर्छ र सामान्यतः NULL हुँदैन।"
  },
  {
    id: "st-122",
    question: "वेब एप्लिकेसनमा 'REST API' मा सामान्यतः कुन HTTP विधिले स्रोत (resource) सिर्जना गर्छ?",
    options: ["POST", "DELETE", "HEAD", "OPTIONS"],
    answerIndex: 0,
    explanation: "RESTful APIs मा GET ले डेटा पढ्छ, POST ले नयाँ स्रोत बनाउँछ, PUT/PATCH ले अद्यावधिक गर्छ र DELETE ले हटाउँछ।"
  },
  {
    id: "st-123",
    question: "सफ्टवेयर विकासमा 'CI/CD' (Continuous Integration / Continuous Deployment) को मुख्य फाइदा के हो?",
    options: ["कोड परिवर्तन स्वचालित परीक्षण र छिटो/भरपर्दो तैनाथी", "इन्टरनेट बन्द गर्ने", "हार्डवेयर तौल घटाउने", "डेटाबेस मेटाउने"],
    answerIndex: 0,
    explanation: "CI/CD pipeline ले कोड एकीकृत गर्दा र तैनाथ गर्दा स्वचालित परीक्षणमार्फत त्रुटि छिटो पत्ता लगाउन र रिलिज गति बढाउन सघाउँछ।"
  },
  {
    id: "st-124",
    question: "डेटा संरचना (Data structure) मा 'FIFO' (First-In, First-Out) सिद्धान्तमा कुन संरचना काम गर्छ?",
    options: ["Queue (कतार)", "Stack", "Binary tree", "Graph"],
    answerIndex: 0,
    explanation: "Queue मा पहिले प्रवेश गरेको तत्व पहिले बाहिर निस्कन्छ (FIFO), जबकि stack मा LIFO (Last-In, First-Out) हुन्छ।"
  },
  {
    id: "st-125",
    question: "खोज एल्गोरिदममा 'Binary Search' प्रयोग गर्न डेटा कस्तो अवस्थामा हुनुपर्छ?",
    options: ["क्रमबद्ध (sorted) अवस्थामा", "अनियमित अव्यवस्थित", "रिक्त मात्र", "तस्बिर मात्र"],
    answerIndex: 0,
    explanation: "Binary search ले sorted सूचीलाई हरेक चरणमा आधामा विभाजन गरी O(log n) समयमा तत्व खोज्न सक्छ।"
  },
  {
    id: "st-126",
    question: "क्रिप्टोग्राफीमा 'Hashing' (जस्तै SHA-256) को एक चिनिने गुण के हो?",
    options: ["निश्चित आकारको डाइजेस्ट दिने र सजिलै उल्ट्याउन नसकिने (one-way)", "मूल डेटा सधैँ फिर्ता दिने", "असीमित लामो हुने", "रङ बदल्ने"],
    answerIndex: 0,
    explanation: "Cryptographic hash functions ले जुनसुकै आकारको इनपुटबाट fixed-length आउटपुट दिन्छन् र pre-image उल्ट्याउन कठिन हुन्छ।"
  },
  {
    id: "st-127",
    question: "वेब सुरक्षामा 'SQL Injection' केबाट बच्न रोक्नुपर्छ?",
    options: ["प्रयोगकर्ता इनपुटलाई सिधै क्वेरी स्ट्रिङमा जोड्ने (Parameterized queries / prepared statements प्रयोग गरेर)", "ब्राउजर बन्द गरेर", "मोनिटर निभाएर", "इन्टरनेट काटेर"],
    answerIndex: 0,
    explanation: "Parameterized queries ले इनपुटलाई SQL कमाण्डका रूपमा होइन डेटाका रूपमा मात्र प्रशोधन गर्न मद्दत गर्छन्।"
  },
  {
    id: "st-128",
    question: "आधुनिक सफ्टवेयर सञ्जालमा 'Load Balancer' को मुख्य काम के हो?",
    options: ["आउने ट्राफिकलाई धेरै सर्भरहरूमा सन्तुलित रूपमा बाँड्ने", "भाइरस लेख्ने", "ब्याट्री चार्ज गर्ने", "किबोर्ड टाइप गर्ने"],
    answerIndex: 0,
    explanation: "Load balancer ले कुनै एक सर्भरमा अत्यधिक भार पर्न नदिई उपलब्ध सर्भरहरूमा अनुरोध वितरण गरी availability बढाउँछ।"
  },
  {
    id: "st-129",
    question: "सञ्जालमा 'Latency' र 'Bandwidth' बीचको भिन्नता के हो?",
    options: ["Latency संकेत पुग्न लाग्ने समय हो; Bandwidth प्रति समय डेटा क्षमता हो", "दुवै एउटै हुन्", "Bandwidth केवल तारको लम्बाइ हो", "Latency केवल बिजुली हो"],
    answerIndex: 0,
    explanation: "Bandwidth ले channel को अधिकतम डेटा दर (जस्तै Mbps/Gbps) जनाउँछ भने latency ले राउन्ड-ट्रिप वा प्रसारण ढिलाइ जनाउँछ।"
  },
  {
    id: "st-130",
    question: "अपरेटिङ सिस्टममा 'Virtual Memory' ले के सुविधा दिन्छ?",
    options: ["भौतिक RAM सीमित भए पनि डिस्क/स्व्याप सहायताले ठेगाना स्थान विस्तार र पृथकीकरण", "सौर्य ऊर्जा उत्पादन", "स्क्रिन सफा गर्ने", "आवाज बढाउने"],
    answerIndex: 0,
    explanation: "Virtual memory ले प्रत्येक प्रक्रियालाई छुट्टै logical address space दिन्छ र कम प्रयोग हुने पेजहरू secondary storage मा राख्न सक्छ।"
  },
  {
    id: "st-131",
    question: "कम्प्युटर ग्राफिक्स र गेम/सिमुलेसनमा 'GPU' (Graphics Processing Unit) किन प्रभावकारी मानिन्छ?",
    options: ["हजारौँ समानान्तर गणना (parallel cores) छिटो गर्न सक्ने भएकाले", "कागज प्रिन्ट गर्ने भएकाले", "हावा नाप्ने भएकाले", "तातो पानी तताउने भएकाले"],
    answerIndex: 0,
    explanation: "GPU मा धेरै समानान्तर arithmetic units हुने भएकाले matrix/vector गणना, rendering र neural network तालिममा छिटो हुन्छ।"
  },
  {
    id: "st-132",
    question: "अन्तरिक्ष विज्ञानमा 'Geostationary orbit' को उचाइ भूमध्यरेखामाथि लगभग कति हुन्छ?",
    options: ["लगभग ३५,७८६ किमी (≈ 36,000 km)", "लगभग १०० मिटर", "१,०००,००० किमी", "१ किमी"],
    answerIndex: 0,
    explanation: "पृथ्वीको २४-घण्टे घूर्णन अवधि बराबर कक्षीय अवधि पाउन geostationary कक्ष भूमध्यरेखामाथि करिब ३५,७८६ किमी उचाइमा पर्छ।"
  },
  {
    id: "st-133",
    question: "अन्तरिक्ष कक्षमा उपग्रहलाई खस्न नदिई घुमाइरहने सन्तुलन केसँग जोडिन्छ?",
    options: ["क्षैतिज कक्षीय गति र पृथ्वीको गुरुत्वाकर्षण बल", "हावाको चाप", "चुम्बकीय डोरी", "सौर्य ताप"],
    answerIndex: 0,
    explanation: "उपग्रहले पर्याप्त tangential velocity पाउँदा खस्दै जाँदा पृथ्वीको वक्रता (curvature) सँगै परिक्रमा गरिरहन्छ।"
  },
  {
    id: "st-134",
    question: "राडार (RADAR) प्रविधिमा दूरी पत्ता लगाउन के मापन गरिन्छ?",
    options: ["विद्युतचुम्बकीय पल्स पठाई फर्केर आउन लाग्ने समय र प्रतिध्वनि", "ध्वनि तरङ्गको रङ", "हावाको गन्ध", "माटोको तापक्रम"],
    answerIndex: 0,
    explanation: "रेडियो/माइक्रोवेभ पल्स लक्ष्यमा ठोक्किएर फर्किन लाग्ने समय (Δt) बाट दूरी d = c·Δt/2 अनुमान गरिन्छ।"
  },
  {
    id: "st-135",
    question: "समुद्री गहिराइ वा पानीमुनिका वस्तु पत्ता लगाउन 'SONAR' मा कुन तरङ्ग प्रयोग गरिन्छ?",
    options: ["ध्वनि तरङ्ग (sound / acoustic waves)", "एक्स-रे मात्र", "पराबैजनी किरण", "लेजर ताप"],
    answerIndex: 0,
    explanation: "पानीमा रेडियो तरङ्ग छिटो क्षीण हुने भएकाले sonar ले acoustic/sound pulses प्रयोग गर्छ।"
  },
  {
    id: "st-136",
    question: "लेजर (LASER) मा 'Stimulated emission' को अर्थ के हो?",
    options: ["उत्तेजित परमाणुले उपयुक्त फोटोनको प्रभावमा उही कला र दिशाको अर्को फोटोन उत्सर्जन गर्नु", "प्रकाश पूर्ण रूपमा शोषण हुनु", "चिसो पानी जम्नु", "चुम्बक बन्नु"],
    answerIndex: 0,
    explanation: "Stimulated emission बाट coherent र monochromatic प्रकाश प्रवर्द्धन सम्भव हुन्छ।"
  },
  {
    id: "st-137",
    question: "परमाणु ऊर्जा उत्पादनमा 'Control rods' (जस्तै boron वा cadmium) को मुख्य भूमिका के हो?",
    options: ["अतिरिक्त न्युट्रोन सोसेर चेन प्रतिक्रियाको दर नियन्त्रण गर्ने", "पानी तान्ने", "बिजुली बाल्ने", "हवा चलाउने"],
    answerIndex: 0,
    explanation: "Control rods भित्र/बाहिर सार्दा fission गराउने thermal neutrons को संख्या नियन्त्रण गरी प्रतिक्रिया स्थिर राखिन्छ।"
  },
  {
    id: "st-138",
    question: "परमाणु रिएक्टरमा 'Moderator' (जस्तै साधारण पानी, भारी पानी वा ग्राफाइट) किन प्रयोग गरिन्छ?",
    options: ["तीव्र न्युट्रोनको गति घटाई (thermalize गरी) विखण्डन सम्भावना बढाउन", "फलाम पगाल्न", "रेडियो सुन्न", "हावा छाँट्न"],
    answerIndex: 0,
    explanation: "Moderator ले fast neutrons सँग ठोक्किएर तिनको ऊर्जा घटाउँछ, जसले U-235 मा fission दक्षता बढाउन सक्छ।"
  },
  {
    id: "st-139",
    question: "सौर तापीय ऊर्जा (Solar thermal power) मा 'Concentrator' ऐना/लेन्सले के गर्छ?",
    options: ["सौर्य किरण केन्द्रित गरी तरल/बाष्प उच्च तापक्रममा तताउँछ", "विद्युत सीधै DC बनाउँछ", "हावा चिसो पार्छ", "बादल हटाउँछ"],
    answerIndex: 0,
    explanation: "Solar thermal concentrators ले घामको ताप केन्द्रित गरी बाष्प उत्पादन वा औद्योगिक ताप प्रक्रियामा प्रयोग गर्छन्।"
  },
  {
    id: "st-140",
    question: "स्मार्ट ग्रिड (Smart Grid) प्रविधिको एक प्रमुख विशेषता के हो?",
    options: ["डिजिटल सेन्सर, दुई-तर्फी सञ्चार र माग/उत्पादनअनुसार सन्तुलित व्यवस्थापन", "केवल एकतर्फी पुरानो तार", "बिजुली बन्द गर्ने मात्र", "ब्याट्री नराख्ने"],
    answerIndex: 0,
    explanation: "Smart grids ले वास्तविक-समय डेटा, renewable ऊर्जा एकीकरण र fault detection मार्फत ग्रिड दक्षता र विश्वसनीयता बढाउँछन्।"
  },
  {
    id: "st-141",
    question: "विद्युतीय सवारीसाधनमा 'Lithium Iron Phosphate (LFP)' ब्याट्रीको एक सामान्य फाइदा के हो?",
    options: ["राम्रो तापीय स्थिरता र लामो चक्र जीवन (cycle life)", "अत्यन्त भारी मात्र", "पानीमा घुल्ने", "चार्ज नहुने"],
    answerIndex: 0,
    explanation: "LFP cathodes सामान्यतः उच्च thermal stability, सुरक्षा र लामो चार्ज-डिस्चार्ज चक्रका लागि चिनिन्छन्।"
  },
  {
    id: "st-142",
    question: "जैव प्रविधिमा 'Polymerase Chain Reaction (PCR)' को आविष्कार/प्रयोग मुख्यतः केका लागि गरिन्छ?",
    options: ["डीएनएको विशिष्ट खण्डको लाखौँ प्रतिलिपि छिटो बनाउन", "प्रोटिन पगाल्न", "पानी उमालेर नुन निकाल्न", "माटो जोत्न"],
    answerIndex: 0,
    explanation: "PCR ले थोरै मात्रामा रहेको लक्षित DNA लाई amplification मार्फत सजिलै पहिचान वा विश्लेषण गर्न मिल्ने बनाउँछ।"
  },
  {
    id: "st-143",
    question: "चिकित्सा तथा जैविक विज्ञानमा 'Monoclonal antibodies' कसरी उपयोगी हुन्छन्?",
    options: ["विशिष्ट एन्टिजेन/लक्षित अणुमा सटीक रूपमा बाँधिएर निदान वा उपचारमा सघाउन", "हड्डी काट्न", "रगतको रङ फेर्न", "ज्वरो नाप्न"],
    answerIndex: 0,
    explanation: "Monoclonal antibodies एकै प्रकारको B-cell क्लोनबाट बनेका एन्टिबडी हुन्, जसले लक्षित पहिचान वा थेरापीमा भूमिका खेल्छन्।"
  },
  {
    id: "st-144",
    question: "चिकित्सा निदानमा 'CT Scan' (Computed Tomography) ले के प्रयोग गर्छ?",
    options: ["विभिन्न कोणबाट लिइएका एक्स-रे डेटाबाट कम्प्युटरमार्फत क्रस-सेक्सनल छवि", "चुम्बकीय तरङ्ग मात्र", "ध्वनि प्रतिध्वनि मात्र", "तातो पानी"],
    answerIndex: 0,
    explanation: "CT scan ले rotating X-ray source र detectors बाट प्राप्त डेटा tomographic reconstruction बाट आन्तरिक छवि बनाउँछ।"
  },
  {
    id: "st-145",
    question: "चिकित्सा इमेजिङमा 'PET Scan' (Positron Emission Tomography) मुख्यतः के अध्ययन गर्न उपयोगी हुन्छ?",
    options: ["तन्तुको मेटाबोलिक/जैविक गतिविधि (रेडियोट्रेसरमार्फत)", "बाहिरी छालाको रङ", "दाँतको लम्बाइ", "कपालको संख्या"],
    answerIndex: 0,
    explanation: "PET scan ले पोजिट्रोन उत्सर्जक ट्रेसर प्रयोग गरी कोष/तन्तुको metabolic activity (जस्तै ग्लुकोज उपभोग) देखाउँछ।"
  },
  {
    id: "st-146",
    question: "नेनोप्रविधिमा 'Quantum dot' को एक विशिष्ट गुण के हो?",
    options: ["आकारअनुसार प्रकाश उत्सर्जन/अवशोषण तरङ्गदैर्ध्य (quantum confinement) बदलिने", "फलामभन्दा भारी हुने", "बिजुली नचल्ने", "तरल नहुने"],
    answerIndex: 0,
    explanation: "Quantum dots न्यानो-अर्धचालक क्रिस्टल हुन् जसको optical गुण तिनीहरूको आकारमा निर्भर गर्छ।"
  },
  {
    id: "st-147",
    question: "सामग्री विज्ञान (Materials Science) मा 'Composite material' भन्नाले के बुझिन्छ?",
    options: ["फरक भौतिक/रासायनिक गुण भएका दुई वा बढी सामग्री मिलाई बनेको नयाँ संरचना", "शुद्ध तामा मात्र", "पानी मात्र", "प्लास्टिक मात्र"],
    answerIndex: 0,
    explanation: "Composite सामग्री (जस्तै fiberglass वा carbon-fiber reinforced polymer) ले matrix र reinforcement को गुण जोडेर उच्च शक्ति/हल्कापन दिन्छ।"
  },
  {
    id: "st-148",
    question: "सेन्सर प्रविधिमा 'Piezoelectric sensor' कुन सिद्धान्तमा काम गर्छ?",
    options: ["यान्त्रिक दबाब/विकृति पर्दा निश्चित क्रिस्टल/सामग्रीमा विद्युत आवेश वा भोल्टेज उत्पन्न हुने", "सौर्य तापबाट", "रेडियो तरङ्गबाट", "चुम्बकीय घर्षणबाट"],
    answerIndex: 0,
    explanation: "Piezoelectric effect ले force, pressure वा vibration लाई विद्युतीय सङ्केतमा बदल्न सेन्सर र एक्चुएटरमा काम गर्छ।"
  },
  {
    id: "st-149",
    question: "नियन्त्रण प्रणाली (Control Systems) मा 'Feedback loop' को मुख्य उद्देश्य के हो?",
    options: ["आउटपुट मापन गरी लक्ष्य (setpoint) सँग तुलना गर्दै त्रुटि घटाउने", "प्रणाली बन्द गर्ने", "डेटा हराउने", "गति शून्य पार्ने"],
    answerIndex: 0,
    explanation: "Closed-loop feedback ले वास्तविक अवस्थाअनुसार नियन्त्रण सङ्केत समायोजन गरी स्थिरता र शुद्धता बढाउँछ।"
  },
  {
    id: "st-150",
    question: "कृत्रिम बुद्धिमत्तामा 'Reinforcement Learning' कसरी सिक्ने विधि हो?",
    options: ["वातावरणसँग अन्तरक्रिया गर्दै पुरस्कार (reward) र दण्ड/संकेतबाट नीति (policy) सुधार्ने", "कण्ठ पारेर मात्र", "तस्बिर कोरेर मात्र", "कम्प्युटर निभाएर"],
    answerIndex: 0,
    explanation: "Reinforcement learning मा agent ले कार्य (action) लिन्छ, अवस्था (state) र reward पाउँछ र दीर्घकालीन प्रतिफल बढाउने रणनीति सिक्छ।"
  },
  {
    id: "st-151",
    question: "न्युरल नेटवर्कमा 'Activation function' (जस्तै ReLU वा Sigmoid) को भूमिका के हो?",
    options: ["अ-रैखिकता (non-linearity) ल्याई जटिल ढाँचा सिक्न सक्षम बनाउने", "डेटा मेटाउने", "हार्डवेयर तताउने", "इन्टरनेट जोड्ने"],
    answerIndex: 0,
    explanation: "Activation functions बिना धेरै तहका linear रूपान्तरण पनि एकल linear रूपान्तरणसरह हुने भएकाले non-linearity अत्यावश्यक हुन्छ।"
  },
  {
    id: "st-152",
    question: "मेसिन लर्निङमा 'Gradient Descent' केका लागि प्रयोग गरिन्छ?",
    options: ["Loss/cost function क्रमशः घटाउँदै मोडेलका प्यारामिटर अनुकूलन गर्न", "डेटाबेस सफा गर्न", "मोनिटर चम्काउन", "ब्याट्री भर्न"],
    answerIndex: 0,
    explanation: "Gradient descent ले उद्देश्य फलनको gradient को विपरीत दिशामा कदम चाल्दै न्यूनतम मानतर्फ पुग्न मद्दत गर्छ।"
  },
  {
    id: "st-153",
    question: "डेटा व्यवस्थापनमा 'Data normalization' वा 'scaling' किन गरिन्छ?",
    options: ["फरक स्केलका फिचरलाई तुलनायोग्य दायरामा ल्याई मोडेल तालिम स्थिर/छिटो बनाउन", "डेटा घटाउन मात्र", "फाइल नाम फेर्न", "रङ बदल्न"],
    answerIndex: 0,
    explanation: "Feature scaling ले ठूलो संख्यात्मक दायरा भएका फिचरको असन्तुलित प्रभाव कम गरी gradient-based तालिमलाई सहज बनाउँछ।"
  },
  {
    id: "st-154",
    question: "डेटा विज्ञानमा 'Precision' र 'Recall' बीचको सन्तुलन कुन सन्दर्भमा महत्वपूर्ण हुन्छ?",
    options: ["वर्गीकरण (classification) मा false positives र false negatives को लागत मूल्याङ्कन गर्दा", "कम्प्युटर किन्दा", "तार जोड्दा", "प्रिन्टर चलाउँदा"],
    answerIndex: 0,
    explanation: "Precision ले सकारात्मक भविष्यवाणी कति सही छ भन्ने देखाउँछ भने recall ले वास्तविक सकारात्मकमध्ये कति समातिए भन्ने देखाउँछ।"
  },
  {
    id: "st-155",
    question: "सफ्टवेयर गुणस्तर आश्वासनमा 'Unit testing' भन्नाले के बुझिन्छ?",
    options: ["कोडको सानो एकाइ (जस्तै function/module) छुट्टै रूपमा अपेक्षाअनुसार काम गरे/नगरेको जाँच्नु", "प्रयोगकर्ता सर्वेक्षण गर्नु", "कम्प्युटर सफा गर्नु", "बिल बनाउनु"],
    answerIndex: 0,
    explanation: "Unit tests ले साना कोड एकाइहरूमा बग छिटो पत्ता लगाउन र refactoring गर्दा regression रोक्न सघाउँछन्।"
  },
  {
    id: "st-156",
    question: "नेटवर्क प्रोटोकलमा 'TCP' र 'UDP' बीचको एक प्रमुख भिन्नता के हो?",
    options: ["TCP जडान-आधारित र विश्वसनीय (क्रम/पुनःप्रेषण) हुन्छ; UDP कम-ओभरहेड र छिटो तर कम विश्वसनीय", "दुवै एउटै हुन्", "UDP केवल तारमा चल्छ", "TCP केवल आवाज हो"],
    answerIndex: 0,
    explanation: "TCP ले reliable ordered delivery सुनिश्चित गर्छ भने UDP ले वास्तविक-समय स्ट्रिमिङ/गेमिङजस्ता कम ढिलाइ चाहिने काममा प्रयोग हुन्छ।"
  },
  {
    id: "st-157",
    question: "सञ्जालमा 'Subnetting' को एक व्यावहारिक फाइदा के हो?",
    options: ["ठूलो सञ्जाललाई साना तार्किक खण्डमा बाँडी व्यवस्थापन, सुरक्षा र ब्रोडकास्ट नियन्त्रण सुधार", "केबल छोट्याउने", "स्क्रिन ठूलो बनाउने", "चार्ज घटाउने"],
    answerIndex: 0,
    explanation: "Subnetting ले IP ठेगाना व्यवस्थित गर्छ, broadcast domain सीमित गर्छ र सञ्जाल सुरक्षा/दक्षता बढाउँछ।"
  },
  {
    id: "st-158",
    question: "इन्टरनेटमा 'CDN' (Content Delivery Network) ले प्रयोगकर्ताको अनुभव कसरी सुधार्छ?",
    options: ["प्रयोगकर्ताको नजिकैका edge सर्भरबाट सामग्री डेलिभर गरी ढिलाइ र मूल सर्भरको भार घटाउँछ", "पासवर्ड मेटाउँछ", "ब्याट्री बढाउँछ", "भाइरस फैलाउँछ"],
    answerIndex: 0,
    explanation: "CDN ले static/media सामग्री भौगोलिक रूपमा नजिकका सर्भरमा cache गरेर छिटो लोड हुन मद्दत गर्छ।"
  },
  {
    id: "st-159",
    question: "क्रिप्टोग्राफीमा 'Asymmetric (Public-Key) cryptography' मा के प्रयोग गरिन्छ?",
    options: ["जोडा कुञ्जी — सार्वजनिक कुञ्जी (public key) र निजी कुञ्जी (private key)", "एउटै पासवर्ड मात्र", "कुनै कुञ्जी नचाहिने", "रङ कोडिङ"],
    answerIndex: 0,
    explanation: "Public key ले इन्क्रिप्ट वा signature प्रमाणित गर्न सकिन्छ भने private key गोप्य राखी decryption वा signing मा प्रयोग हुन्छ।"
  },
  {
    id: "st-160",
    question: "प्रणाली सुरक्षामा 'Principle of Least Privilege' ले के निर्देश गर्छ?",
    options: ["प्रयोगकर्ता वा प्रक्रियालाई आफ्नो कामका लागि आवश्यक न्यूनतम अधिकार मात्र दिने", "सबैलाई सधैँ admin दिने", "सबै फाइल खुला राख्ने", "फायरवाल हटाउने"],
    answerIndex: 0,
    explanation: "Least privilege ले खाता वा सेवा सम्झौता (compromise) भए पनि सम्भावित क्षतिको दायरा सीमित राख्न मद्दत गर्छ।"
  },
  {
    id: "st-161",
    question: "कम्प्युटर हार्डवेयरमा 'BIOS' वा 'UEFI' को मुख्य भूमिका के हो?",
    options: ["पावर अन भएपछि हार्डवेयर प्रारम्भिक जाँच (POST) गरी अपरेटिङ सिस्टम लोड गर्ने", "इमेल पठाउने", "भिडियो रेकर्ड गर्ने", "माटो जाँच्ने"],
    answerIndex: 0,
    explanation: "UEFI/BIOS ले firmware तहमा हार्डवेयर initialisation र bootloader/OS सुरु गर्ने प्रक्रिया व्यवस्थापन गर्छ।"
  },
  {
    id: "st-162",
    question: "अपरेटिङ सिस्टममा 'Thread' र 'Process' बीचको एक सामान्य भिन्नता के हो?",
    options: ["एक process भित्र धेरै threads ले मेमोरी/स्रोत साझा गर्न सक्छन्; processes तुलनात्मक रूपमा पृथक हुन्छन्", "दुवै सधैँ एउटै हुन्", "Thread हार्डवेयर मात्र हो", "Process केवल फाइल हो"],
    answerIndex: 0,
    explanation: "Threads ले एउटै process को address space साझा गर्दा context switching र साझा डेटामा सहकार्य छिटो हुन सक्छ।"
  },
  {
    id: "st-163",
    question: "डेटाबेसमा 'Index' बनाउँदा सामान्यतः के फाइदा हुन्छ?",
    options: ["क्वेरी/खोजको गति तीव्र हुन्छ (तर लेखन/अद्यावधिकमा केही अतिरिक्त लागत पर्न सक्छ)", "डेटा स्वतः हराउँछ", "सर्भर बन्द हुन्छ", "कुनै फरक पर्दैन"],
    answerIndex: 0,
    explanation: "Index (जस्तै B-tree) ले पूर्ण तालिका स्क्यान नगरी छिटो रेकर्ड खोज्न सघाउँछ तर insert/update मा index अद्यावधिक गर्नुपर्छ।"
  },
  {
    id: "st-164",
    question: "डेटाबेसमा 'ACID' गुणमध्ये 'Atomicity' ले के जनाउँछ?",
    options: ["लेनदेन (transaction) का सबै चरण पूर्ण रूपमा सफल हुने वा कुनै पनि लागू नहुने ('all or nothing')", "डेटा सधैँ हरियो हुने", "नेटवर्क छिटो हुने", "फाइल संकुचित हुने"],
    answerIndex: 0,
    explanation: "Atomicity ले आंशिक रूपमा अद्यावधिक भएको असंगत अवस्था रहन नदिई transaction अखण्डता जोगाउँछ।"
  },
  {
    id: "st-165",
    question: "सफ्टवेयर विकासमा 'Agile' विधिले केलाई प्राथमिकता दिन्छ?",
    options: ["पुनरावृत्तीय विकास (iterative cycles), निरन्तर प्रतिक्रिया र परिवर्तनमा अनुकूलन", "एकैपटक अन्त्यमा मात्र परीक्षण", "कागजी प्रक्रिया मात्र", "अवश्यकता नबुझी कोडिङ"],
    answerIndex: 0,
    explanation: "Agile ले साना increments मा काम डेलिभर गर्दै प्रयोगकर्ता/सरोकारवालाको प्रतिक्रियाअनुसार छिटो सुधार गर्न जोड दिन्छ।"
  },
  {
    id: "st-166",
    question: "रिमोट सेन्सिङ र भूगोलमा 'LiDAR' प्रविधिले के प्रयोग गर्छ?",
    options: ["लेजर पल्स पठाई फर्किने समय/सङ्केतबाट सतह वा संरचनाको ३D दूरी/उचाइ नाप्ने", "ध्वनि प्रतिध्वनि", "चुम्बकीय सुई", "सौर्य ताप"],
    answerIndex: 0,
    explanation: "Light Detection and Ranging (LiDAR) ले लेजर समय मापनबाट terrain, वनस्पति वा शहरी संरचनाको उच्च-विस्तृत नक्सा बनाउन सघाउँछ।"
  },
  {
    id: "st-167",
    question: "जलवायु र वातावरण विज्ञानमा 'Carbon sequestration' भन्नाले के बुझिन्छ?",
    options: ["वायुमण्डलबाट कार्बन डाइअक्साइड सोसी बोटबिरुवा, माटो, महासागर वा भण्डारणमा दीर्घकालीन राख्ने प्रक्रिया", "कार्बन बाल्ने", "हावा सुकाउने", "हिउँ पगाल्ने"],
    answerIndex: 0,
    explanation: "Natural र technological carbon sequestration ले वायुमण्डलीय CO₂ घटाउन वा स्थिर राख्न मद्दत गर्छ।"
  },
  {
    id: "st-168",
    question: "विद्युत उत्पादनमा 'Pumped hydro storage' प्रणालीले कसरी ऊर्जा भण्डारण गर्छ?",
    options: ["अतिरिक्त बिजुली हुँदा तल्लो जलाशयबाट माथिल्लो जलाशयमा पानी तान्ने र चाहिँदा टर्बाइनबाट बिजुली निकाल्ने", "ब्याट्री पगालेर", "सौर्य ऐना छोपेर", "हावा थुनेर"],
    answerIndex: 0,
    explanation: "Pumped storage hydropower ले सम्भावित ऊर्जा (potential energy) का रूपमा ठूलो परिमाणमा ग्रिड ऊर्जा भण्डारण गर्न सक्छ।"
  },
  {
    id: "st-169",
    question: "आधुनिक टेलिफोन/ब्रडब्यान्डमा 'DSL / Fiber / Cable' मध्ये कुनले प्रकाश पल्सबाट उच्च गति दिन्छ?",
    options: ["अप्टिकल फाइबर (Optical Fiber)", "पुरानो तामाको लामो टेलिफोन जोडी मात्र", "मोमबत्ती", "फ्लपी"],
    answerIndex: 0,
    explanation: "Optical fiber ले प्रकाश सङ्केत प्रयोग गर्ने भएकाले लामो दूरीमा कम क्षय र उच्च bandwidth प्रदान गर्छ।"
  },
  {
    id: "st-170",
    question: "इन्टरनेट प्रोटोकलमा 'IPv6' किन ल्याइएको हो?",
    options: ["IPv4 को सीमित ठेगाना भण्डार विस्तार गरी धेरै डिभाइसलाई ठेगाना दिन", "इन्टरनेट बन्द गर्न", "किबोर्ड फेर्न", "रङ हटाउन"],
    answerIndex: 0,
    explanation: "IPv6 ले १२८-बिट ठेगाना स्पेस प्रयोग गर्ने भएकाले IPv4 (३२-बिट) को ठेगाना अभाव दीर्घकालीन रूपमा समाधान गर्न मद्दत गर्छ।"
  },
  {
    id: "st-171",
    question: "वेबमा 'Cookie' र 'Session' सामान्यतः केका लागि प्रयोग हुन्छन्?",
    options: ["स्टेटलेस (stateless) HTTP मा प्रयोगकर्ताको अवस्था, प्राथमिकता वा लगइन सत्र कायम राख्न", "ब्याट्री चार्ज गर्न", "स्क्रिन काट्न", "भाइरस बन्न"],
    answerIndex: 0,
    explanation: "Cookies र server-side sessions ले ब्राउजर अनुरोधहरूबीच निरन्तरता वा पहिचान कायम राख्न मद्दत गर्छन्।"
  },
  {
    id: "st-172",
    question: "प्रोग्रामिङमा 'Recursion' भन्नाले के बुझिन्छ?",
    options: ["कुनै फंक्सनले सानो उप-समस्यातर्फ जाँदै आफैँलाई कल गर्ने प्रविधि", "कम्प्युटर रिस्टार्ट गर्ने", "फाइल मेटाउने", "प्रिन्टर जोड्ने"],
    answerIndex: 0,
    explanation: "Recursion मा base case (रोकिने अवस्था) हुनुपर्छ ताकि अनन्त लुप नबनोस्।"
  },
  {
    id: "st-173",
    question: "एल्गोरिदम विश्लेषणमा 'Time complexity' के जनाउँछ?",
    options: ["इनपुट आकार (n) बढ्दा एल्गोरिदमले लिने चरण वा समयको वृद्धिदर", "कम्प्युटरको तौल", "मोनिटरको चौडाइ", "बिजुली बिल"],
    answerIndex: 0,
    explanation: "Big-O notation ले इनपुट ठूलो हुँदा समय वा मेमोरी आवश्यकताको asymptotic वृद्धिदर व्यक्त गर्छ।"
  },
  {
    id: "st-174",
    question: "सफ्टवेयर प्रणालीमा 'Microcontroller' (जस्तै Arduino/ESP32 सन्दर्भमा) केका लागि उपयुक्त हुन्छ?",
    options: ["एम्बेडेड डिभाइस, सेन्सर पढाइ र हार्डवेयर नियन्त्रणका लागि", "ठूलो डेटा सेन्टर चलाउन मात्र", "मौसम पूर्वानुमान गर्न मात्र", "समुद्र मापन गर्न मात्र"],
    answerIndex: 0,
    explanation: "Microcontroller मा CPU, memory र I/O peripherals एउटै चिपमा एकीकृत हुने भएकाले embedded नियन्त्रणमा उपयोगी हुन्छ।"
  },
  {
    id: "st-175",
    question: "अन्तरिक्षमा 'Solar sail' प्रविधिले कसरी धक्का (thrust) प्राप्त गर्छ?",
    options: ["सौर्य प्रकाशका फोटोनले परावर्तक पानामा पार्ने विकिरण दाब (radiation pressure) बाट", "पेट्रोल बालेर", "हावा तान्ने पंखाबाट", "चुम्बकीय रेलबाट"],
    answerIndex: 0,
    explanation: "Photon momentum स्थानान्तरणबाट हल्का परावर्तक sail मा निरन्तर सानो तर दीर्घकालीन acceleration प्राप्त गर्न सकिन्छ।"
  },
  {
    id: "st-176",
    question: "खगोलशास्त्रमा 'Exoplanet' भन्नाले के बुझिन्छ?",
    options: ["हाम्रो सौर्यमण्डल बाहिरको कुनै अन्य तारालाई परिक्रमा गर्ने ग्रह", "चन्द्रमाको खाल्डो", "पृथ्वीको उपग्रह", "धूमकेतु मात्र"],
    answerIndex: 0,
    explanation: "Exoplanets (extrasolar planets) transit वा radial velocity जस्ता विधिबाट पत्ता लगाइन्छन्।"
  },
  {
    id: "st-177",
    question: "जैव प्रविधिमा 'ELISA' परीक्षण मुख्यतः के पत्ता लगाउन प्रयोग गरिन्छ?",
    options: ["विशिष्ट एन्टिबडी, एन्टिजेन वा प्रोटिनको उपस्थिति/मात्रा (रङ/अवशोषण संकेतबाट)", "खनिजको कठोरता", "हावाको गति", "भूकम्पको गहिराइ"],
    answerIndex: 0,
    explanation: "Enzyme-Linked Immunosorbent Assay (ELISA) ले antigen-antibody प्रतिक्रिया र enzyme-substrate रङ परिवर्तनबाट लक्ष्य अणु मापन गर्छ।"
  },
  {
    id: "st-178",
    question: "चिकित्सा तथा जैविक विज्ञानमा 'Antibiotic resistance' को एक प्रमुख कारण के हो?",
    options: ["एन्टिबायोटिकको अनुचित वा अत्यधिक प्रयोगले प्रतिरोधी जीवाणु (bacteria) छनोट हुनु", "पानी उमालेर पिउनु", "खोप लगाउनु", "व्यायाम गर्नु"],
    answerIndex: 0,
    explanation: "Antibiotics ले संवेदनशील ब्याक्टेरिया मार्दा प्रतिरोधी तनावहरू बाँच्न र फैलिन सक्ने भएकाले antimicrobial resistance बढ्छ।"
  },
  {
    id: "st-179",
    question: "औद्योगिक उत्पादनमा 'Automation' र 'Digital Twin' ले केमा सहयोग गर्छन्?",
    options: ["भौतिक प्रणालीको भर्चुअल मोडेलमार्फत अनुगमन, सिमुलेसन र पूर्वानुमानित मर्मत", "कच्चा पदार्थ नष्ट गर्न", "सुरक्षा हटाउन", "डेटा रोक्न"],
    answerIndex: 0,
    explanation: "Digital twin ले वास्तविक सेन्सर डेटा जोडेर प्रणालीको अवस्था सिमुलेट गर्न र अवरोध आउनुअघि सुधार गर्न सघाउँछ।"
  },
  {
    id: "st-180",
    question: "वैज्ञानिक अनुसन्धानमा 'Reproducibility' (पुनरुत्पादनशीलता) किन महत्वपूर्ण मानिन्छ?",
    options: ["उही डेटा र विधि प्रयोग गर्दा अर्को पटक वा अर्को शोधकर्ताले उस्तै नतिजा जाँच्न सकून्", "नतिजा सधैँ लुकाउन", "प्रयोग नगर्न", "खर्च बढाउन मात्र"],
    answerIndex: 0,
    explanation: "Reproducibility र replicability ले वैज्ञानिक निष्कर्षको विश्वसनीयता, पारदर्शिता र आत्म-सुधार प्रक्रिया बलियो बनाउँछन्।"
  },
  {
    id: "st-181",
    question: "वेब विकासमा 'HTTPS' मा 'TLS' को मुख्य काम के हो?",
    options: ["डेटा इन्क्रिप्ट गर्ने, सर्भर प्रमाणित गर्ने र ट्रान्जिटमा छेडछाड रोक्ने", "तस्बिरको आकार घटाउने", "ब्याट्री चार्ज गर्ने", "किबोर्ड मिलाउने"],
    answerIndex: 0,
    explanation: "Transport Layer Security (TLS) ले क्लाइन्ट र सर्भरबीच सुरक्षित सत्र स्थापना गरी डेटा गोपनीयता र अखण्डता जोगाउँछ।"
  },
  {
    id: "st-182",
    question: "कम्प्युटर सुरक्षामा 'Malware' भन्नाले के बुझिन्छ?",
    options: ["प्रणालीमा क्षति पुर्याउने, जासुसी गर्ने वा अनधिकृत नियन्त्रण लिने दुर्भावनापूर्ण सफ्टवेयर", "राम्रो एन्टिभाइरस", "सौर्य प्यानल", "हावाको चाप"],
    answerIndex: 0,
    explanation: "Ransomware, trojans, spyware र worms जस्ता सफ्टवेयरहरू malware श्रेणीमा पर्छन्।"
  },
  {
    id: "st-183",
    question: "प्रणाली व्यवस्थापनमा 'RAID' (Redundant Array of Independent Disks) को मुख्य उद्देश्य के हो?",
    options: ["भण्डारण विश्वसनीयता (redundancy) वा कार्यसम्पादन (performance) सुधार गर्ने", "स्क्रिन सफा गर्ने", "आवाज रेकर्ड गर्ने", "इमेल पठाउने"],
    answerIndex: 0,
    explanation: "RAID स्तरअनुसार striping, mirroring वा parity प्रयोग गरी गति बढाउन वा ड्राइभ बिग्रँदा डेटा जोगाउन सकिन्छ।"
  },
  {
    id: "st-184",
    question: "इमेल प्रमाणीकरणमा 'SPF, DKIM र DMARC' केसँग सम्बन्धित छन्?",
    options: ["इमेल स्पुफिङ/फिसिङ रोक्ने र प्रेषकको प्रामाणिकता जाँच्ने मानक", "सौर्य ऊर्जा मानक", "रेलवे समयतालिका", "समुद्री नक्सा"],
    answerIndex: 0,
    explanation: "SPF, DKIM र DMARC ले डोमेनको नाममा नक्कली इमेल पठाइने जोखिम घटाउन मद्दत गर्छन्।"
  },
  {
    id: "st-185",
    question: "डेटा विज्ञानमा 'Missing values' (हराएका डेटा) लाई व्यवहार गर्दा ध्यान दिनुपर्ने कुरा के हो?",
    options: ["हराउने कारण बुझी उपयुक्त imputation वा विश्लेषण विधि छान्ने र पूर्वाग्रह जाँच्ने", "जहिले पनि मेटाउने मात्र", "अनुमानै नगरी बेवास्ता गर्ने", "डेटा दोब्बर बनाउने"],
    answerIndex: 0,
    explanation: "Missingness (MCAR, MAR, MNAR) बुझेर उपयुक्त उपचार गर्दा मोडेल वा निष्कर्षको विकृति कम गर्न सकिन्छ।"
  },
  {
    id: "st-186",
    question: "मेसिन लर्निङमा 'Cross-validation' (जस्तै k-fold) किन गरिन्छ?",
    options: ["फरक डेटा विभाजनमा मोडेलको सामान्यीकरण क्षमता (generalization) भरपर्दो रूपमा आकलन गर्न", "तालिका मेटाउन", "स्क्रिन चम्काउन", "ब्याट्री बचाउन"],
    answerIndex: 0,
    explanation: "k-fold cross-validation ले एउटै train/test विभाजनमा निर्भर नपरी मोडेलको कार्यसम्पादनको स्थिर अनुमान दिन्छ।"
  },
  {
    id: "st-187",
    question: "आधुनिक भाषा मोडेल (LLM) मा 'Tokenization' भन्नाले के बुझिन्छ?",
    options: ["पाठलाई स-साना एकाइ (tokens — शब्द, उप-शब्द वा अक्षर टुक्रा) मा विभाजन गर्ने प्रक्रिया", "तस्बिर छाप्ने", "तार काट्ने", "ब्याट्री फेर्ने"],
    answerIndex: 0,
    explanation: "Tokenization ले पाठलाई संख्यात्मक token IDs मा रूपान्तरण गर्छ ताकि मोडेलले अनुक्रम प्रशोधन गर्न सकोस्।"
  },
  {
    id: "st-188",
    question: "क्लाउड पूर्वाधारमा 'Serverless computing' (जस्तै FaaS) को एक विशेषता के हो?",
    options: ["विकासकर्ताले सर्भर OS/पूर्वाधार व्यवस्थापन नगरी घटना (event) अनुसार फंक्सन/कोड चलाउँछन्", "कुनै सर्भर नै नहुने", "इन्टरनेट नचाहिने", "कोड नलेखिने"],
    answerIndex: 0,
    explanation: "Serverless मा underlying servers को व्यवस्थापन क्लाउड प्रदायकले गर्छ र प्रयोगअनुसार scaling/billing हुन सक्छ।"
  },
  {
    id: "st-189",
    question: "सञ्जालमा 'DNS poisoning / spoofing' ले कस्तो खतरा निम्त्याउन सक्छ?",
    options: ["प्रयोगकर्तालाई गलत/नक्कली सर्भरको IP ठेगानातर्फ पठाउने", "ब्याट्री फुटाउने", "किबोर्ड बिगार्ने", "मोनिटर निभाउने"],
    answerIndex: 0,
    explanation: "DNS spoofing वा cache poisoning भए प्रयोगकर्ता सही डोमेन खोज्दा पनि गलत गन्तव्यमा पुग्न सक्छन्।"
  },
  {
    id: "st-190",
    question: "विद्युतीय परिपथमा 'Oscilloscope' मुख्यतः केका लागि प्रयोग गरिन्छ?",
    options: ["समयअनुसार भोल्टेज/सङ्केतको तरङ्ग रूप (waveform) अवलोकन र मापन गर्न", "हावाको चाप नाप्न", "माटो तौलिन", "पानी तताउन"],
    answerIndex: 0,
    explanation: "Oscilloscope ले AC/DC वा डिजिटल सिग्नलको amplitude, frequency र समय परिवर्तन ग्राफमा देखाउँछ।"
  },
  {
    id: "st-191",
    question: "मेकाट्रोनिक्स र रोबोटिक्समा 'PID controller' को P, I र D ले के जनाउँछन्?",
    options: ["Proportional, Integral र Derivative नियन्त्रण घटक", "Power, Input, Drain", "Phase, Impedance, Duty", "Pulse, Index, Diode"],
    answerIndex: 0,
    explanation: "PID control ले वर्तमान त्रुटि (P), संचित त्रुटि (I) र त्रुटि परिवर्तन दर (D) मिलाई प्रणाली नियन्त्रण गर्छ।"
  },
  {
    id: "st-192",
    question: "पर्यावरण अनुगमनमा 'Eutrophication' सामान्यतः केसँग जोडिन्छ?",
    options: ["जलाशयमा पोषक तत्व (नाइट्रोजन/फस्फोरस) को अधिकताले शैवाल वृद्धि र अक्सिजन सन्तुलनमा असर", "हिमाली हिमपात", "सौर्य ग्रहण", "रेडियो प्रसारण"],
    answerIndex: 0,
    explanation: "अत्यधिक nutrients ले algal bloom निम्त्याई विघटन हुँदा dissolved oxygen घट्न र जलीय जीवमा असर पर्न सक्छ।"
  },
  {
    id: "st-193",
    question: "सौर्य तथा नवीकरणीय ऊर्जामा 'Capacity factor' ले के जनाउँछ?",
    options: ["कुनै अवधिमा वास्तविक ऊर्जा उत्पादन र पूर्ण क्षमतामा लगातार चलेको भए हुने अधिकतम उत्पादनको अनुपात", "सोलार प्यानलको चौडाइ", "तारको रङ", "भोल्टेज मात्र"],
    answerIndex: 0,
    explanation: "Capacity factor ले स्रोतको उपलब्धता र व्यावहारिक उत्पादन दक्षता बुझ्न मद्दत गर्छ।"
  },
  {
    id: "st-194",
    question: "अन्तरिक्ष मिसनमा 'Lagrange points' (जस्तै L1, L2) को एक विशेष महत्व के हो?",
    options: ["दुई ठूला पिण्ड (जस्तै सूर्य-पृथ्वी) को गुरुत्व र कक्षीय गति सन्तुलनले उपग्रह राख्न उपयोगी स्थान", "ब्ल्याक होल", "समुद्री किनार", "हिमाली गुफा"],
    answerIndex: 0,
    explanation: "Lagrange points मा सानो पिण्डले कम इन्धनमा सापेक्षिक स्थान कायम राख्न वा निरन्तर अवलोकन (जस्तै JWST मा L2) गर्न सक्छ।"
  },
  {
    id: "st-195",
    question: "जैव सूचना विज्ञान (Bioinformatics) मा 'DNA sequencing' ले के पत्ता लगाउन मद्दत गर्छ?",
    options: ["DNA अणुमा न्युक्लियोटाइड आधार (A, T, C, G) को क्रम", "रगतको चाप", "हड्डीको लम्बाइ", "हावाको गति"],
    answerIndex: 0,
    explanation: "Sequencing ले आनुवंशिक अनुक्रम पत्ता लगाउन, तुलना गर्न र जैविक/चिकित्सा अध्ययनमा प्रयोग गर्न सघाउँछ।"
  },
  {
    id: "st-196",
    question: "औषधि विज्ञानमा 'Clinical trial' को 'Double-blind' डिजाइन किन अपनाइन्छ?",
    options: ["सहभागी र अनुसन्धानकर्ता दुवैलाई कसले कुन उपचार/प्लेसिबो पायो भन्ने थाहा नहुँदा पूर्वाग्रह कम गर्न", "खर्च बढाउन मात्र", "समय लम्ब्याउन मात्र", "डेटा लुकाउन"],
    answerIndex: 0,
    explanation: "Double-blind randomization ले expectation वा observer bias घटाई नतिजाको विश्वसनीयता बढाउँछ।"
  },
  {
    id: "st-197",
    question: "सफ्टवेयर प्रणालीमा 'Observability' (Logging, Metrics, Tracing) को मुख्य फाइदा के हो?",
    options: ["वितरित प्रणालीमा समस्या कहाँ र किन भयो भनेर छिटो पहिचान र विश्लेषण गर्न", "कोड मेटाउन", "ब्याट्री सुकाउन", "इन्टरनेट बन्द गर्न"],
    answerIndex: 0,
    explanation: "Logs, metrics र distributed traces ले जटिल प्रणालीको आन्तरिक अवस्था बुझ्न र debugging छिटो बनाउन मद्दत गर्छन्।"
  },
  {
    id: "st-198",
    question: "प्रविधि र डेटा गोपनीयतामा 'Anonymization' को उद्देश्य के हो?",
    options: ["डेटासेटबाट व्यक्तिको प्रत्यक्ष/अप्रत्यक्ष पहिचान खुल्ने विवरण हटाई वा अस्पष्ट पारी गोपनीयता जोगाउने", "डेटा सार्वजनिक लिलाम गर्ने", "पासवर्ड राख्ने", "फाइल मेटाउने"],
    answerIndex: 0,
    explanation: "Anonymization ले विश्लेषणका लागि डेटा उपयोगी राख्दै व्यक्तिगत पहिचान (re-identification) जोखिम घटाउन खोज्छ।"
  },
  {
    id: "st-199",
    question: "नेपालमा दूरसञ्चार तथा डिजिटल सेवा विस्तारमा 'E-governance' को एक प्रमुख लाभ के हो?",
    options: ["सार्वजनिक सेवामा पहुँच, पारदर्शिता र प्रक्रियागत छिटोपन सुधार", "कागजको प्रयोग बढाउने", "सेवा बन्द गर्ने", "डेटा हराउने"],
    answerIndex: 0,
    explanation: "डिजिटल प्रणालीले सेवा प्रवाह सहज, ट्र्याक गर्न सकिने र नागरिक-मैत्री बनाउन सघाउँछ।"
  },
  {
    id: "st-200",
    question: "विज्ञान र प्रविधिको दिगो विकासमा 'Lifecycle assessment (LCA)' केका लागि गरिन्छ?",
    options: ["कुनै उत्पादन/प्रविधिको कच्चा पदार्थदेखि अन्त्यसम्मको वातावरणीय प्रभाव आकलन गर्न", "बिक्री मूल्य तोक्न मात्र", "रङ छान्न", "नाम राख्न"],
    answerIndex: 0,
    explanation: "LCA ले extraction, manufacturing, उपयोग र disposal चरणमा ऊर्जा, उत्सर्जन र स्रोतको समग्र प्रभाव मूल्याङ्कन गर्छ।"
  }
];
