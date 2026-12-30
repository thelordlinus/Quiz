/**
 * 100 unique higher-education questions for Biology.
 * Style: Bilingual English-Nepali mix with natural English biological terms.
 */
export const questions = [
  {
    id: "bio-001",
    question: "Eukaryotic cell ma 'mitochondria' ko main metabolic role k ho?",
    options: [
      "Oxidative phosphorylation and cellular respiration (generating ATP via TCA cycle and electron transport chain)",
      "Photosynthesis converting CO2 and water into glucose using chlorophyll",
      "Digesting extracellular whole proteins into amino acids outside the cell",
      "Storing genetic DNA in double-stranded chromosomes inside the nucleolus"
    ],
    answerIndex: 0,
    explanation: "Mitochondria drive aerobic ATP synthesis via the citric acid (TCA) cycle and oxidative phosphorylation across the inner membrane."
  },
  {
    id: "bio-002",
    question: "Chloroplast ma 'light-dependent reactions' vs 'Calvin cycle (light-independent reactions)' kaha hunchhan?",
    options: [
      "Light-dependent reactions occur on thylakoid membranes (producing ATP and NADPH); Calvin cycle occurs in the stroma (fixing CO2 into sugars)",
      "Both occur inside the mitochondrial matrix",
      "Calvin cycle occurs on the plasma membrane; light reactions occur inside the nucleus",
      "Both require oxygen gas as a direct reactant in the dark"
    ],
    answerIndex: 0,
    explanation: "Thylakoid membranes house photosystems and ATP synthase, while the surrounding stroma hosts Calvin-cycle carbon fixation."
  },
  {
    id: "bio-003",
    question: "Prokaryotic cells (like bacteria) vs eukaryotic cells ko structural difference ma k feature key cha?",
    options: [
      "Prokaryotes lack a membrane-bound nucleus and membrane-enclosed organelles (like mitochondria or ER), whereas eukaryotes have a membrane-bound nucleus and organelles",
      "Prokaryotes have a true nuclear envelope; eukaryotes have no ribosomes",
      "Eukaryotes lack any plasma membrane or genetic material",
      "Prokaryotes are multicellular animals with tissues and organs"
    ],
    answerIndex: 0,
    explanation: "Absence of a membrane-bound nucleus and internal membrane-bound organelles distinguishes prokaryotes from eukaryotes."
  },
  {
    id: "bio-004",
    question: "Phospholipid bilayer ko 'amphipathic' nature le plasma membrane ko structure ma k role khelchha?",
    options: [
      "Hydrophilic phosphate heads face aqueous exteriors/cytoplasm while hydrophobic fatty-acid tails cluster inward, driving spontaneous bilayer formation and selective permeability",
      "Hydrophobic tails dissolve freely in pure water while heads repel water",
      "Membrane becomes a rigid immovable brick wall with zero fluidity",
      "Phospholipids turn into cellulose fibers"
    ],
    answerIndex: 0,
    explanation: "Amphipathic lipids self-assemble into bilayers that shield hydrophobic tails from water and form a selective barrier."
  },
  {
    id: "bio-005",
    question: "Sodium–potassium pump ('Na+/K+-ATPase') active transport ma each ATP hydrolysis cycle le k ion movement garchha?",
    options: [
      "Pumps 3 Na+ out of the cell and 2 K+ into the cell against their electrochemical gradients using ATP energy",
      "Pumps 2 Na+ in and 3 K+ out using zero energy",
      "Moves water molecules by simple osmosis only",
      "Exports glucose out of red blood cells without proteins"
    ],
    answerIndex: 0,
    explanation: "Na+/K+-ATPase is an electrogenic primary active transporter moving 3 Na+ outward and 2 K+ inward per ATP hydrolyzed."
  },
  {
    id: "bio-006",
    question: "Osmosis ma hypertonic solution ma rakheko animal cell (jasto red blood cell) ma k hunchha?",
    options: [
      "Water moves out of the cell by osmosis (from higher water potential / lower solute concentration to lower water potential / higher solute concentration), causing the cell to shrink (crenate)",
      "Water rushes in so fast the cell swells and bursts (lyses)",
      "No water crosses the membrane at all",
      "Cell turns into a plant cell wall"
    ],
    answerIndex: 0,
    explanation: "In a hypertonic medium, net water efflux shrinks animal cells."
  },
  {
    id: "bio-007",
    question: "DNA replication ko 'semiconservative' mechanism ko experimental proof ma kun scientists famous chhan?",
    options: [
      "Matthew Meselson and Franklin Stahl (using heavy 15N and light 14N isotope density-gradient centrifugation in E. coli)",
      "Gregor Mendel and Thomas Hunt Morgan",
      "Charles Darwin and Alfred Russel Wallace",
      "Alexander Fleming and Howard Florey"
    ],
    answerIndex: 0,
    explanation: "Meselson and Stahl (1958) showed each daughter DNA duplex retains one parental strand and synthesizes one new complementary strand."
  },
  {
    id: "bio-008",
    question: "DNA polymerase synthesize garda new strand kun direction ma elongate hunchha, ra lagging strand ma k banchha?",
    options: [
      "Synthesizes in the 5' -> 3' direction (reading template 3' -> 5'); lagging strand forms discontinuous Okazaki fragments",
      "Synthesizes in the 3' -> 5' direction on both strands continuously",
      "Reads RNA only without any template",
      "Joins nucleotides in random order without base pairing"
    ],
    answerIndex: 0,
    explanation: "DNA polymerases add nucleotides only to a free 3'-OH group, making elongation 5' -> 3' and requiring Okazaki fragments on the antiparallel lagging strand."
  },
  {
    id: "bio-009",
    question: "Transcription vs translation in molecular gene expression ma k farak cha?",
    options: [
      "Transcription synthesizes an RNA copy (such as mRNA) from a DNA template; translation decodes mRNA codons at ribosomes into a polypeptide amino-acid chain",
      "Translation makes DNA from protein; transcription makes lipids from starch",
      "Both occur exclusively inside lysosomes",
      "Transcription uses tRNA anticodons to build glucose"
    ],
    answerIndex: 0,
    explanation: "Central dogma flow moves from DNA -> RNA (transcription) -> protein (translation)."
  },
  {
    id: "bio-010",
    question: "Genetic code ko 'degenerate (redundant)' property bhanna le k bujhinchha?",
    options: [
      "Multiple different 3-nucleotide codons can specify the same amino acid (especially at the third 'wobble' position)",
      "A single codon codes for 50 different amino acids randomly",
      "Stop codons code for methionine in all organisms",
      "DNA uses uracil instead of thymine"
    ],
    answerIndex: 0,
    explanation: "With 64 codons and 20 standard amino acids (plus stop signals), most amino acids are encoded by more than one codon."
  },
  {
    id: "bio-011",
    question: "Eukaryotic pre-mRNA processing ma 'splicing' le k remove garchha?",
    options: [
      "Introns (non-coding intervening sequences) are excised and exons (coding segments) are joined together (plus 5' capping and poly(A) tailing)",
      "Exons are deleted and only introns are translated into proteins",
      "Ribosomes are destroyed after one codon",
      "Histone proteins are converted into carbohydrates"
    ],
    answerIndex: 0,
    explanation: "Spliceosomes remove introns and ligate exons to form mature mRNA for translation."
  },
  {
    id: "bio-012",
    question: "Lac operon in E. coli ma 'inducible' regulation kasari kaam garchha?",
    options: [
      "In the absence of lactose, lac repressor binds the operator and blocks transcription; when lactose (via allolactose) binds the repressor, repressor releases and allows transcription of structural genes (lacZ, lacY, lacA)",
      "Lactose permanently turns off all bacterial metabolism forever",
      "Operon is active only when glucose is high and lactose is zero",
      "DNA helicase cuts the operon into pieces every second"
    ],
    answerIndex: 0,
    explanation: "Allolactose acts as an inducer relieving lac repressor inhibition, while catabolite repression (CAP/cAMP) also modulates response to glucose."
  },
  {
    id: "bio-013",
    question: "Mitosis vs meiosis ko chromosome-number outcome ma k main difference cha?",
    options: [
      "Mitosis produces two genetically similar diploid (2n) daughter cells from a 2n parent cell; meiosis produces four haploid (n) cells with genetic variation (via crossing over and independent assortment) from a diploid germ cell",
      "Meiosis produces identical diploid cells; mitosis halves chromosome number every time",
      "Both produce eight identical haploid cells from one cell",
      "Neither involves chromosome separation"
    ],
    answerIndex: 0,
    explanation: "Mitosis preserves ploidy for growth/repair, whereas meiosis halves chromosome number for sexual reproduction and generates diversity."
  },
  {
    id: "bio-014",
    question: "Meiosis I ko Prophase I ma 'crossing over (homologous recombination)' le k garchha?",
    options: [
      "Exchanges genetic segments between non-sister chromatids of homologous chromosomes, creating new allele combinations",
      "Duplicates all mitochondria inside the cell",
      "Dissolves the cell membrane permanently",
      "Stops fertilization from ever occurring"
    ],
    answerIndex: 0,
    explanation: "Homologous synapsis and crossing over in Prophase I shuffle linked alleles on chromosomes."
  },
  {
    id: "bio-015",
    question: "Mendelian monohybrid cross ('Aa x Aa' with complete dominance) ko F2 phenotype ratio kasto hunchha?",
    options: [
      "3 dominant phenotype : 1 recessive phenotype (with genotypic ratio 1 AA : 2 Aa : 1 aa)",
      "1 dominant : 3 recessive always",
      "9 : 3 : 3 : 1 always",
      "100% aa recessive always"
    ],
    answerIndex: 0,
    explanation: "Under complete dominance in a single-gene heterozygous cross, three-quarters show the dominant trait and one-quarter show the homozygous recessive trait."
  },
  {
    id: "bio-016",
    question: "'Codominance' vs 'incomplete dominance' ko phenotypic pattern ma k farak cha?",
    options: [
      "Codominance expresses both alleles distinctly in heterozygotes (e.g., AB blood group antigens); incomplete dominance produces an intermediate blended phenotype (e.g., pink flowers from red and white parents)",
      "Both mean the recessive allele completely hides the dominant allele",
      "Incomplete dominance occurs only in viruses",
      "Codominance changes chromosome count to 100"
    ],
    answerIndex: 0,
    explanation: "Codominance displays both allele products concurrently, while incomplete dominance yields an intermediate heterozygote phenotype."
  },
  {
    id: "bio-017",
    question: "X-linked recessive traits (like classic hemophilia or red-green color blindness) human males ma females bhanda often kin manifest hunchhan?",
    options: [
      "Males have only one X chromosome (hemizygous—XY), so a single recessive X-linked allele is expressed without a second X allele to mask it; females need two recessive X alleles to express it",
      "Males have three Y chromosomes",
      "X chromosome never carries any genes",
      "Females have zero X chromosomes"
    ],
    answerIndex: 0,
    explanation: "Hemizygosity in XY males means a single X-linked recessive allele determines the phenotype directly."
  },
  {
    id: "bio-018",
    question: "Hardy–Weinberg equilibrium ('p^2 + 2pq + q^2 = 1') ma allele frequencies stay constant when which conditions hold?",
    options: [
      "No mutation, random mating, very large population size (no genetic drift), no gene flow/migration, and no natural selection",
      "Strong natural selection and tiny population of 2 individuals",
      "Constant high mutation rate every generation",
      "Non-random assortative mating with heavy migration"
    ],
    answerIndex: 0,
    explanation: "Hardy–Weinberg acts as a null model showing allele/genotype frequencies remain unchanged unless evolutionary forces act."
  },
  {
    id: "bio-019",
    question: "'Genetic drift' vs 'natural selection' ko evolutionary mechanism ma k farak cha?",
    options: [
      "Genetic drift is random chance fluctuation in allele frequencies (especially strong in small populations or bottlenecks/founder effects); natural selection is non-random differential survival/reproduction tied to fitness",
      "Genetic drift always selects the fittest trait intentionally; natural selection is purely random luck",
      "Both require artificial laboratory breeding",
      "Neither alters allele frequencies over time"
    ],
    answerIndex: 0,
    explanation: "Drift reflects sampling/chance events, while selection reflects differential reproductive success."
  },
  {
    id: "bio-020",
    question: "'Homologous structures' vs 'analogous structures' in evolutionary biology ma k difference cha?",
    options: [
      "Homologous structures share common evolutionary ancestry (even if functions differ, like vertebrate forelimbs); analogous structures serve similar functions via convergent evolution from different ancestral origins (like bird and insect wings)",
      "Analogous structures prove identical DNA sequences across all kingdoms; homologous structures never share ancestry",
      "Both mean vestigial teeth in birds only",
      "Neither is studied in evolutionary biology"
    ],
    answerIndex: 0,
    explanation: "Homology reflects shared ancestry; analogy reflects convergent adaptation to similar ecological roles."
  },
  {
    id: "bio-021",
    question: "Three domains of life classification system ma kun tin domains chhan?",
    options: [
      "Bacteria, Archaea, and Eukarya",
      "Plants, Animals, and Fungi",
      "Viruses, Prions, and Viroids",
      "Mammals, Reptiles, and Amphibians"
    ],
    answerIndex: 0,
    explanation: "Molecular phylogenetics (such as rRNA comparisons) organized cellular life into Bacteria, Archaea, and Eukarya."
  },
  {
    id: "bio-022",
    question: "Viruses cellular organisms bhanda kin distinct maninchhan?",
    options: [
      "Viruses are acellular obligate intracellular entities (having DNA or RNA genome and protein coat, sometimes envelope) that lack independent cellular metabolism/ribosomes and rely on host cells to replicate",
      "Viruses are large multicellular plants with roots and leaves",
      "Viruses divide independently on agar plates without any host cells",
      "Viruses have a true nucleus and mitochondria"
    ],
    answerIndex: 0,
    explanation: "Viruses lack cellular machinery for independent metabolism or reproduction outside host cells."
  },
  {
    id: "bio-023",
    question: "Plant vascular tissues ma 'xylem' vs 'phloem' ko transport function k ho?",
    options: [
      "Xylem transports water and dissolved minerals upward from roots to shoots (largely via transpiration pull/cohesion-tension); phloem transports organic nutrients/sugars (such as sucrose) bidirectionally/from sources to sinks",
      "Phloem transports water only; xylem transports sugars only",
      "Both transport oxygen gas like human arteries",
      "Neither exists in flowering plants (angiosperms)"
    ],
    answerIndex: 0,
    explanation: "Xylem moves water/minerals upward; phloem translocates photosynthates from sources (like mature leaves) to sinks (like roots, fruits, growing tips)."
  },
  {
    id: "bio-024",
    question: "Transpiration in plants ma 'stomata' (guard cells) open ra close huna ma kun environmental/physiological factors role khelchhan?",
    options: [
      "Light, CO2 levels, water availability/turgor pressure, and circadian/hormonal signals (like abscisic acid during water stress closing stomata to conserve water)",
      "Stomata stay permanently locked shut from seed germination to death",
      "Stomata open only when the plant is completely dried out",
      "Stomata pump blood through leaves"
    ],
    answerIndex: 0,
    explanation: "Guard-cell turgor regulates stomatal aperture to balance CO2 uptake for photosynthesis against water loss via transpiration."
  },
  {
    id: "bio-025",
    question: "Human heart ma 'right atrium/ventricle' vs 'left atrium/ventricle' ko blood circulation path kasto hunchha?",
    options: [
      "Right side receives deoxygenated blood from systemic veins and pumps it via pulmonary artery to lungs (pulmonary circuit); left side receives oxygenated blood from pulmonary veins and pumps it via aorta to the body (systemic circuit)",
      "Left side pumps deoxygenated blood to lungs; right side pumps oxygenated blood to brain",
      "Both sides mix oxygenated and deoxygenated blood in one single chamber in normal adult humans",
      "Blood flows backward from aorta into vena cava"
    ],
    answerIndex: 0,
    explanation: "A four-chambered mammalian heart separates pulmonary and systemic circulation cleanly."
  },
  {
    id: "bio-026",
    question: "Arteries vs veins ko structural/functional distinction ma k general rule apply hunchha?",
    options: [
      "Arteries typically carry blood away from the heart under higher pressure with thicker muscular/elastic walls; veins typically return blood toward the heart under lower pressure and often contain valves (especially in limbs) to prevent backflow",
      "Veins always carry blood away from the heart at 200 psi; arteries have valves every millimeter",
      "All arteries carry deoxygenated blood and all veins carry oxygenated blood",
      "Capillaries have 10-centimeter-thick muscle walls"
    ],
    answerIndex: 0,
    explanation: "Direction relative to the heart defines arteries (away) vs veins (toward), while thin-walled capillaries handle gas/nutrient exchange."
  },
  {
    id: "bio-027",
    question: "Red blood cells (erythrocytes) ma 'hemoglobin' ko oxygen-binding role k ho?",
    options: [
      "Iron-containing (heme) protein that binds O2 reversibly in high-PO2 lungs and releases O2 in lower-PO2 metabolizing tissues",
      "Digests starch into maltose inside the stomach",
      "Produces antibodies against bacteria",
      "Forms bone calcium crystals"
    ],
    answerIndex: 0,
    explanation: "Each hemoglobin molecule has four heme groups with ferrous iron (Fe2+) capable of cooperative oxygen binding."
  },
  {
    id: "bio-028",
    question: "Human kidney ko functional unit 'nephron' ma blood filtration first kaha hunchha?",
    options: [
      "Glomerulus (into Bowman's capsule), followed by selective reabsorption and secretion along the renal tubule and collecting duct",
      "Inside the urinary bladder wall",
      "Inside the liver gallbladder",
      "Inside the trachea"
    ],
    answerIndex: 0,
    explanation: "Blood pressure across glomerular capillaries drives ultrafiltration into Bowman's capsule before tubular processing."
  },
  {
    id: "bio-029",
    question: "Neuron ma 'action potential' propagate huda depolarization phase ma kun ion rapid influx hunchha?",
    options: [
      "Rapid opening of voltage-gated Na+ channels lets Na+ rush into the axon, depolarizing membrane potential toward positive values",
      "Rapid influx of negatively charged chloride ions only",
      "Permanent stoppage of all ion channels",
      "Cell splits into two neurons"
    ],
    answerIndex: 0,
    explanation: "Fast Na+ influx drives depolarization, followed by K+ efflux for repolarization and restoration of resting potential."
  },
  {
    id: "bio-030",
    question: "Synaptic transmission ma electrical signal axon terminal ma puuge pachi 'neurotransmitters' kaha release hunchhan?",
    options: [
      "Into the synaptic cleft (from synaptic vesicles via exocytosis) to bind receptors on the postsynaptic membrane",
      "Directly into the bloodstream of the big toe",
      "Into the cell nucleus of a liver cell",
      "Outside the body through sweat glands"
    ],
    answerIndex: 0,
    explanation: "Chemical synapses convert electrical action potentials into neurotransmitter release across the synaptic cleft."
  },
  {
    id: "bio-031",
    question: "Human endocrine system ma 'pancreas' ko 'insulin' vs 'glucagon' hormones ko blood-glucose role k ho?",
    options: [
      "Insulin lowers elevated blood glucose (promoting cellular uptake and glycogenesis); glucagon raises low blood glucose (stimulating glycogenolysis/gluconeogenesis)",
      "Both raise blood glucose to dangerous levels simultaneously",
      "Insulin digests proteins in the small intestine; glucagon digests fats in bile",
      "Neither hormone relates to blood sugar"
    ],
    answerIndex: 0,
    explanation: "Insulin and glucagon act antagonistically to maintain blood glucose homeostasis."
  },
  {
    id: "bio-032",
    question: "Immune system ma 'innate immunity' vs 'adaptive immunity' ko core difference k ho?",
    options: [
      "Innate immunity provides rapid, non-specific first-line defenses (barriers, phagocytes, complement); adaptive immunity is slower to mount initially, antigen-specific, and builds immunological memory (via B and T lymphocytes)",
      "Adaptive immunity has no memory and attacks every harmless food protein with zero specificity",
      "Innate immunity exists only in vaccines; adaptive immunity exists only in rocks",
      "Both are identical single proteins"
    ],
    answerIndex: 0,
    explanation: "Adaptive responses recognize specific antigens and form memory cells for faster secondary responses upon re-exposure."
  },
  {
    id: "bio-033",
    question: "Ecology ma 'trophic pyramid' / energy transfer across trophic levels ma roughly kati energy typically transfer hunchha ('~10% rule' rule-of-thumb)?",
    options: [
      "Only a small fraction (often around ~10% as a rough ecological rule of thumb) of biomass/energy at one trophic level transfers to the next level, as most is used in respiration, heat, or waste",
      "100% of energy transfers with zero loss at every step",
      "Energy multiplies by 10x at each higher predator level",
      "Top carnivores have 1,000 times more total biomass than primary producers"
    ],
    answerIndex: 0,
    explanation: "Metabolic heat/respiration and incomplete consumption/assimilation limit energy transfer between trophic levels."
  },
  {
    id: "bio-034",
    question: "Ecosystem ma 'primary producers (autotrophs)' vs 'decomposers (saprotrophs/detritivores)' ko ecological role k ho?",
    options: [
      "Primary producers fix inorganic carbon/energy (via photosynthesis or chemosynthesis) into organic matter; decomposers break down dead organic matter and recycle inorganic nutrients back into the ecosystem",
      "Decomposers perform photosynthesis using sunlight; producers eat dead animals only",
      "Both eat only live lions",
      "Neither plays any role in nutrient cycling"
    ],
    answerIndex: 0,
    explanation: "Energy flows through ecosystems while matter/nutrients cycle continuously between producers, consumers, and decomposers."
  },
  {
    id: "bio-035",
    question: "Ecological succession ma 'primary succession' vs 'secondary succession' ko starting point difference k ho?",
    options: [
      "Primary succession begins on lifeless/bare substrate with no pre-existing soil (such as bare rock or cooled lava); secondary succession begins where soil/organic remnants remain after disturbance (such as fire or abandoned farmland)",
      "Secondary succession starts on bare volcanic lava; primary starts on a paved highway",
      "Both take exactly 3 minutes to reach a climax forest",
      "Succession never involves plant or microbial communities"
    ],
    answerIndex: 0,
    explanation: "Presence or absence of existing soil distinguishes secondary succession from primary succession."
  },
  {
    id: "bio-036",
    question: "Symbiosis ma 'mutualism', 'commensalism', ra 'parasitism' ko fitness/interaction pattern kasto hunchha?",
    options: [
      "Mutualism: both species benefit (+/+); commensalism: one benefits and the other is largely unaffected (+/0); parasitism: parasite benefits at the host's expense (+/-)",
      "Parasitism helps both species (+/+); mutualism harms both (-/-)",
      "Commensalism kills both species immediately",
      "All three mean two species compete for identical food with zero effect"
    ],
    answerIndex: 0,
    explanation: "Sign combinations (+/+, +/0, +/-) summarize basic symbiotic interaction outcomes."
  },
  {
    id: "bio-037",
    question: "Enzyme catalysis ma 'active site' ra 'activation energy' sanga enzyme ko function kasto hunchha?",
    options: [
      "Enzymes bind substrates at the active site and lower the activation energy barrier of a reaction (without being permanently consumed or changing overall equilibrium free energy Delta G)",
      "Enzymes raise activation energy to infinity and get destroyed after one reaction",
      "Enzymes change Delta G from negative to positive",
      "Enzymes work only at 1,000°C in all organisms"
    ],
    answerIndex: 0,
    explanation: "Enzymes accelerate reaction rates by lowering activation energy while leaving thermodynamic equilibrium (Delta G) unchanged."
  },
  {
    id: "bio-038",
    question: "Competitive inhibition vs non-competitive (allosteric) inhibition of an enzyme ma k farak cha?",
    options: [
      "Competitive inhibitor competes with substrate for the active site (can often be overcome at high substrate concentration); non-competitive/allosteric inhibitor binds elsewhere/alters conformation, reducing V_max",
      "Competitive inhibitor permanently destroys the entire cell; non-competitive inhibitor adds extra ATP",
      "Both bind exclusively to DNA bases",
      "Neither affects enzyme activity"
    ],
    answerIndex: 0,
    explanation: "Active-site competition differs kinetically from non-competitive/allosteric modulation."
  },
  {
    id: "bio-039",
    question: "Glycolysis cell ko kaha hunchha, ra glucose (6-carbon) bata net kati ATP ra pyruvate banchha?",
    options: [
      "Occurs in the cytosol/cytoplasm, splitting 1 glucose into 2 pyruvate molecules with net 2 ATP (substrate-level phosphorylation) and 2 NADH",
      "Occurs inside the nucleus and produces 100 ATP with zero pyruvate",
      "Occurs inside cell walls and requires light",
      "Consumes 20 ATP with zero net ATP gain"
    ],
    answerIndex: 0,
    explanation: "Glycolysis takes place in the cytoplasm and yields 2 pyruvate, net 2 ATP, and 2 NADH per glucose."
  },
  {
    id: "bio-040",
    question: "Fermentation (anaerobic respiration/fermentation pathway when oxygen is absent) ko main metabolic purpose k ho?",
    options: [
      "Regenerates NAD+ from NADH so glycolysis can continue producing ATP when terminal electron acceptors like O2 are unavailable",
      "Synthesizes full cellulose cell walls from sunlight",
      "Converts carbon dioxide into pure oxygen gas",
      "Replaces all DNA with RNA"
    ],
    answerIndex: 0,
    explanation: "Regenerating NAD+ keeps glycolytic ATP production running under anaerobic conditions (yielding e.g. lactate or ethanol + CO2)."
  },
  {
    id: "bio-041",
    question: "Nucleotide building blocks ma DNA ra RNA bich ko nitrogenous base ra sugar ko main difference k ho?",
    options: [
      "DNA uses deoxyribose sugar and bases A, T, C, G; RNA uses ribose sugar and bases A, U (uracil instead of thymine), C, G",
      "RNA uses deoxyribose and thymine; DNA uses ribose and uracil",
      "DNA is made of amino acids; RNA is made of fatty acids",
      "Both use identical sugars and identical four bases"
    ],
    answerIndex: 0,
    explanation: "Deoxyribose vs ribose and thymine vs uracil are classic structural distinctions between DNA and RNA."
  },
  {
    id: "bio-042",
    question: "Chargaff's rules in double-stranded DNA ('%A ≈ %T' and '%G ≈ %C') ko structural meaning k ho?",
    options: [
      "Adenine pairs specifically with thymine (2 hydrogen bonds) and guanine pairs specifically with cytosine (3 hydrogen bonds) in complementary antiparallel strands",
      "A pairs with G and T pairs with C in single-stranded RNA",
      "DNA has equal amounts of all 20 amino acids",
      "Purines never bond with pyrimidines"
    ],
    answerIndex: 0,
    explanation: "Complementary base pairing (A=T, G≡C) underlies base ratios and DNA duplex stability."
  },
  {
    id: "bio-043",
    question: "Biotechnology ma 'Polymerase Chain Reaction (PCR)' ko three core thermal-cycling steps kun kun hun?",
    options: [
      "Denaturation (separating double-stranded DNA at high heat), annealing (primers binding complementary targets at lower temperature), and extension (thermostable DNA polymerase synthesizing new strands)",
      "Transcription, translation, and apoptosis",
      "Osmosis, diffusion, and exocytosis",
      "Photosynthesis, glycolysis, and transpiration"
    ],
    answerIndex: 0,
    explanation: "Repeated cycles of denaturation, primer annealing, and polymerase extension amplify targeted DNA exponentially."
  },
  {
    id: "bio-044",
    question: "Restriction endonucleases (restriction enzymes) molecular cloning ma kin useful chhan?",
    options: [
      "Recognize and cleave specific double-stranded DNA sequences (often palindromic recognition sites), allowing cutting and ligation of DNA fragments into vectors",
      "Synthesize human insulin directly from starch without DNA",
      "Pump calcium ions across muscle fibers",
      "Carry oxygen in human blood"
    ],
    answerIndex: 0,
    explanation: "Restriction enzymes act as sequence-specific molecular scissors for recombinant DNA construction."
  },
  {
    id: "bio-045",
    question: "Antibiotics (like penicillin or streptomycin) typically kun pathogens against effective hunchhan, ra viruses against kin effective hudainan?",
    options: [
      "Antibiotics target specific bacterial structures/processes (like peptidoglycan cell-wall synthesis or bacterial ribosomes); viruses lack those bacterial targets and replicate inside host cells",
      "Antibiotics kill all viruses instantly; vaccines only treat bacteria",
      "Antibiotics work only on oak trees and mushrooms",
      "Viruses have thick bacterial peptidoglycan cell walls"
    ],
    answerIndex: 0,
    explanation: "Because viruses do not carry bacterial metabolic/structural targets, antibacterial drugs do not treat viral infections."
  },
  {
    id: "bio-046",
    question: "Plant hormones ma 'auxins', 'gibberellins', 'cytokinins', 'ethylene', ra 'abscisic acid (ABA)' ma kun hormone fruit ripening / senescence sanga closely jorinchha?",
    options: [
      "Ethylene (a gaseous plant hormone closely associated with fruit ripening, abscission, and senescence)",
      "Insulin",
      "Adrenaline",
      "Melatonin"
    ],
    answerIndex: 0,
    explanation: "Ethylene regulates fruit ripening and organ abscission/senescence in many plants."
  },
  {
    id: "bio-047",
    question: "Human digestive system ma 'pepsin' (in stomach) ra 'amylase' (salivary/pancreatic) kun macromolecules break down garchhan?",
    options: [
      "Pepsin begins protein digestion into smaller peptides in acidic gastric juice; amylase breaks down starches/polysaccharides into simpler sugars",
      "Pepsin digests cellulose; amylase digests DNA into lipids",
      "Both break down only saturated triglycerides",
      "Neither acts in the human gastrointestinal tract"
    ],
    answerIndex: 0,
    explanation: "Pepsin is a gastric endopeptidase active at low pH, while amylases hydrolyze alpha-1,4 glycosidic bonds in starch."
  },
  {
    id: "bio-048",
    question: "Human respiratory system ma 'alveoli' ko gas-exchange structure kin efficient hunchha?",
    options: [
      "Huge combined surface area across millions of tiny air sacs, extremely thin alveolar-capillary walls for short diffusion distance, and rich capillary blood supply maintaining diffusion gradients",
      "Thick 10-cm bone walls with zero blood capillaries",
      "Filled with solid wax instead of air",
      "Located inside the femur bone"
    ],
    answerIndex: 0,
    explanation: "Fick's law of diffusion favors large surface area, thin barriers, and steep partial-pressure gradients across alveoli."
  },
  {
    id: "bio-049",
    question: "Skeletal muscle contraction ma 'sarcomere' ko sliding-filament model ma kun two main contractile/regulatory proteins prominent chhan?",
    options: [
      "Actin (thin filaments) and myosin (thick filaments), regulated via Ca2+ binding to troponin/tropomyosin",
      "Keratin and collagen only",
      "Hemoglobin and chlorophyll",
      "Chitin and pectin"
    ],
    answerIndex: 0,
    explanation: "Myosin cross-bridges pull actin filaments inward during sarcomere shortening in an ATP- and Ca2+-regulated cycle."
  },
  {
    id: "bio-050",
    question: "Biodiversity conservation ma 'keystone species' ko ecological role k ho?",
    options: [
      "Species whose ecological impact on community structure and biodiversity is disproportionately large relative to its abundance",
      "Species that is always the most numerous organism in every ocean on Earth",
      "An invasive weed with zero effect on any other organism",
      "A fossil found only on the Moon"
    ],
    answerIndex: 0,
    explanation: "Removing a keystone species can trigger cascading trophic or community changes even if its biomass/count is modest."
  },
  {
    id: "bio-051",
    question: "Nitrogen cycle ma 'nitrogen fixation' (converting atmospheric N2 into ammonia/ammonium NH3/NH4+) kun microorganisms le garna sakchhan?",
    options: [
      "Certain nitrogen-fixing bacteria and archaea (including free-living microbes and symbiotic Rhizobium in legume root nodules)",
      "All human skin cells without bacteria",
      "Green algae only via photosynthesis without nitrogenase",
      "Earthworms alone without microbes"
    ],
    answerIndex: 0,
    explanation: "Biological nitrogen fixation relies on the nitrogenase enzyme complex found in specific prokaryotes."
  },
  {
    id: "bio-052",
    question: "Cell cycle ma 'S phase (synthesis phase)' ko main event k ho?",
    options: [
      "Replication of nuclear DNA so each chromosome has two sister chromatids before cell division",
      "Complete cytokinesis splitting into four haploid gametes",
      "Programmed cell death via caspase cascade",
      "Conversion of glucose into starch inside chloroplasts"
    ],
    answerIndex: 0,
    explanation: "Interphase consists of G1, S (DNA synthesis), and G2 prior to M phase (mitosis and cytokinesis)."
  },
  {
    id: "bio-053",
    question: "'Apoptosis' vs 'necrosis' in cell death ma k farak cha?",
    options: [
      "Apoptosis is regulated, programmed cell death (with controlled cell shrinkage/blebbing and minimal inflammation); necrosis is typically acute/uncontrolled cell injury/death often accompanied by swelling and inflammation",
      "Necrosis is orderly programmed development of fingers in embryos; apoptosis is accidental boiling",
      "Both mean cell division into two healthy cells",
      "Apoptosis occurs only in viruses"
    ],
    answerIndex: 0,
    explanation: "Apoptosis is an orderly genetically regulated process, whereas necrosis involves acute cellular damage/lysis."
  },
  {
    id: "bio-054",
    question: "Stem cells ko 'totipotent', 'pluripotent', ra 'multipotent' potency gradient kasto hunchha?",
    options: [
      "Totipotent can form an entire organism (including extraembryonic tissues like placenta); pluripotent can differentiate into cell types of all three germ layers (ectoderm, mesoderm, endoderm); multipotent is restricted to a narrower lineage/tissue family",
      "Multipotent forms whole organisms; totipotent forms only one single hair cell",
      "All three mean identical differentiated red blood cells",
      "Stem cells exist only in dead fossils"
    ],
    answerIndex: 0,
    explanation: "Developmental potential narrows from totipotent -> pluripotent -> multipotent as cells specialize."
  },
  {
    id: "bio-055",
    question: "Embryonic development ma 'ectoderm', 'mesoderm', ra 'endoderm' (three germ layers in triploblastic animals) bata kun tissues/organs banchhan?",
    options: [
      "Ectoderm: epidermis and nervous system; mesoderm: muscle, skeleton, circulatory/renal systems; endoderm: lining of digestive/respiratory tracts and associated organs",
      "Endoderm forms brain and skin; ectoderm forms heart and bones",
      "Mesoderm forms only plant leaves",
      "Germ layers exist only in single-celled amoebae"
    ],
    answerIndex: 0,
    explanation: "Classic triploblastic germ-layer fates map ectoderm, mesoderm, and endoderm to distinct organ systems."
  },
  {
    id: "bio-056",
    question: "Epigenetics (such as DNA methylation and histone modifications) le gene expression lai kasari affect garchha?",
    options: [
      "Modulates chromatin accessibility and transcription without altering the underlying DNA nucleotide sequence itself",
      "Rewrites A, T, C, G letters into completely new amino acids permanently",
      "Removes all chromosomes from every somatic cell",
      "Works only outside living cells"
    ],
    answerIndex: 0,
    explanation: "Epigenetic marks regulate how DNA is packaged and transcribed while keeping the primary DNA sequence intact."
  },
  {
    id: "bio-057",
    question: "CRISPR-Cas9 genome editing ma 'sgRNA (single guide RNA)' ra 'Cas9 endonuclease' ko role k ho?",
    options: [
      "sgRNA guides the Cas9 complex via base-pairing to a specific target DNA sequence (adjacent to a PAM sequence), where Cas9 introduces a double-strand break (or nick/base edit in variants)",
      "Cas9 translates mRNA into insulin in the cytoplasm",
      "sgRNA pumps water out of plant roots",
      "Cas9 creates new chromosomes from air"
    ],
    answerIndex: 0,
    explanation: "Programmable RNA targeting directs Cas9 cleavage/editing to a chosen genomic locus."
  },
  {
    id: "bio-058",
    question: "Evolutionary biology ma 'speciation' (formation of new species) ko 'allopatric speciation' vs 'sympatric speciation' ko difference k ho?",
    options: [
      "Allopatric speciation involves geographic isolation/barriers separating populations; sympatric speciation occurs without geographic separation (e.g., via polyploidy in plants or ecological/behavioral divergence)",
      "Sympatric requires a 5,000-km ocean separating two islands; allopatric happens inside one single flower",
      "Neither ever produces reproductively isolated groups",
      "Both require artificial cloning in a lab"
    ],
    answerIndex: 0,
    explanation: "Geographic separation characterizes allopatry, whereas speciation without geographic barrier is sympatric."
  },
  {
    id: "bio-059",
    question: "Phylogenetic trees ma 'clade (monophyletic group)' bhanna le k bujhinchha?",
    options: [
      "A common ancestor and ALL of its descendants",
      "A random collection of unrelated species picked by color",
      "Only extinct dinosaurs with zero living relatives",
      "A group missing its most recent common ancestor deliberately"
    ],
    answerIndex: 0,
    explanation: "A monophyletic group (clade) includes an ancestral lineage and every descendant branching from it."
  },
  {
    id: "bio-060",
    question: "Biomes ma 'tropical rainforest', 'temperate deciduous forest', 'desert', ra 'tundra' ko distribution primary k duita climatic variables le shape garchhan?",
    options: [
      "Temperature and precipitation (moisture availability) regimes, shaped by latitude, elevation, and atmospheric/oceanic circulation",
      "Stock market prices and smartphone sales",
      "Number of moons orbiting Jupiter",
      "Soil pH alone with zero climate effect"
    ],
    answerIndex: 0,
    explanation: "Temperature and precipitation patterns strongly govern terrestrial biome distribution globally."
  },
  {
    id: "bio-061",
    question: "Freshwater/marine 'eutrophication' (nutrient enrichment—especially nitrogen and phosphorus—from runoff/fertilizers) ko ecological consequence k ho?",
    options: [
      "Stimulates rapid algal blooms; when algae die and decompose, aerobic microbes consume dissolved oxygen ('hypoxia / dead zones'), harming fish and aquatic life",
      "Increases dissolved oxygen to 100% and eliminates all algae forever",
      "Turns freshwater lakes into solid salt blocks",
      "Stops all bacterial decomposition in water"
    ],
    answerIndex: 0,
    explanation: "Excess nutrients drive algal overgrowth followed by microbial oxygen depletion during decay."
  },
  {
    id: "bio-062",
    question: "'Bioaccumulation' vs 'biomagnification' in food webs ma k farak cha?",
    options: [
      "Bioaccumulation is buildup of a persistent substance (like mercury or certain POPs) within an organism over time; biomagnification is increasing concentration along successive higher trophic levels in a food chain",
      "Biomagnification shrinks pollutants to zero in top predators; bioaccumulation happens only in rocks",
      "Both mean essential vitamins getting digested and excreted immediately",
      "Neither applies to persistent fat-soluble pollutants"
    ],
    answerIndex: 0,
    explanation: "Lipophilic, persistent contaminants can concentrate upward through trophic levels (biomagnification)."
  },
  {
    id: "bio-063",
    question: "Plant photosynthesis ma 'C3', 'C4', ra 'CAM' carbon-fixation pathways ma C4 and CAM plants hot/dry environments ma kin advantage paauchhan?",
    options: [
      "They use spatial (C4 bundle-sheath concentration) or temporal (CAM nocturnal CO2 uptake/malate storage) mechanisms to concentrate CO2 near RuBisCO and reduce photorespiration/water loss",
      "They never use sunlight or chlorophyll at any time",
      "They do not absorb carbon dioxide at all",
      "They convert roots into animal lungs"
    ],
    answerIndex: 0,
    explanation: "Concentrating CO2 around RuBisCO suppresses wasteful oxygenation (photorespiration) under warm, arid conditions."
  },
  {
    id: "bio-064",
    question: "Human nervous system ma 'central nervous system (CNS)' vs 'peripheral nervous system (PNS)' ma kun structures parthhan?",
    options: [
      "CNS consists of the brain and spinal cord; PNS consists of cranial nerves, spinal nerves, and ganglia connecting CNS to limbs/organs",
      "PNS is the brain; CNS is the fingernails",
      "CNS consists only of skeletal muscles",
      "PNS is located inside the stomach acid"
    ],
    answerIndex: 0,
    explanation: "Brain and spinal cord form the CNS, while nerves and ganglia outside them form the PNS."
  },
  {
    id: "bio-065",
    question: "Autonomic nervous system ma 'sympathetic' vs 'parasympathetic' divisions ko typical physiological balance kasto hunchha?",
    options: [
      "Sympathetic supports rapid stress/arousal ('fight-or-flight'—e.g., raising heart rate, dilating pupils, inhibiting routine digestion); parasympathetic supports rest/recovery ('rest-and-digest'—e.g., slowing heart rate, promoting digestion)",
      "Parasympathetic triggers adrenaline panic; sympathetic puts the body to sleep",
      "Both act solely on voluntary skeletal eye blink muscles",
      "Neither uses neurotransmitters"
    ],
    answerIndex: 0,
    explanation: "Sympathetic and parasympathetic pathways provide opposing or complementary autonomic control over visceral organs."
  },
  {
    id: "bio-066",
    question: "Human eye ma 'rods' vs 'cones' photoreceptor cells ko visual function difference k ho?",
    options: [
      "Rods are highly sensitive to dim/low light (night/scotopic vision, achromatic); cones function in brighter light and mediate color vision and high visual acuity",
      "Cones work only in pitch-black caves; rods distinguish red from green in bright sunlight",
      "Both are located in the outer ear canal",
      "Neither is found in the retina"
    ],
    answerIndex: 0,
    explanation: "Rod cells detect low-light levels sensitively, while cone cells (three opsin types in typical humans) support color and fine detail."
  },
  {
    id: "bio-067",
    question: "Human ear ma 'cochlea' (inner ear) vs 'semicircular canals/vestibular system' ko sensory role k ho?",
    options: [
      "Cochlea transduces sound vibrations into auditory nerve signals (hearing); vestibular apparatus/semicircular canals sense head rotation, linear acceleration, and balance/equilibrium",
      "Cochlea senses smell; semicircular canals taste sugar",
      "Both pump blood through the neck",
      "Neither has hair cells"
    ],
    answerIndex: 0,
    explanation: "Mechanosensory hair cells in the cochlea serve hearing, while vestibular hair cells serve balance and spatial orientation."
  },
  {
    id: "bio-068",
    question: "Vaccines ko primary immunological mechanism k ho?",
    options: [
      "Safely exposes the immune system to weakened/inactivated pathogen, subunit antigen, or genetic instructions so adaptive B and T cells generate memory cells without causing full-blown disease",
      "Replaces all human red blood cells with plastic beads permanently",
      "Acts as a painkiller only after a bone fracture",
      "Eliminates the need for white blood cells"
    ],
    answerIndex: 0,
    explanation: "Vaccines train adaptive immune memory safely so subsequent real pathogen exposure triggers a faster, stronger response."
  },
  {
    id: "bio-069",
    question: "Antibodies (immunoglobulins) ko basic structure ma 'antigen-binding site (Fab)' ra 'constant region (Fc)' ko role k ho?",
    options: [
      "Variable antigen-binding regions recognize/bind specific antigens; constant (Fc) regions mediate effector functions (such as complement activation or binding phagocyte/immune receptors)",
      "Fc region digests sugar into alcohol; Fab region makes bones hard",
      "Antibodies are single-stranded DNA molecules",
      "Antibodies never bind any foreign antigen"
    ],
    answerIndex: 0,
    explanation: "Y-shaped immunoglobulins pair specific antigen binding with immune effector signaling."
  },
  {
    id: "bio-070",
    question: "Cell membrane ma 'cholesterol' ko animal cell fluidity ma k role hunchha?",
    options: [
      "Acts as a bidirectional fluidity buffer—restraining excessive phospholipid movement at higher temperatures and preventing tight packing/solidification at lower temperatures",
      "Turns the cell membrane into pure crystalline diamond",
      "Replaces all proteins in every neuron",
      "Causes cells to explode at 10°C"
    ],
    answerIndex: 0,
    explanation: "Cholesterol moderates membrane fluidity across temperature ranges in animal cells."
  },
  {
    id: "bio-071",
    question: "Rough endoplasmic reticulum (RER) vs smooth endoplasmic reticulum (SER) ko main function difference k ho?",
    options: [
      "RER has ribosomes and assists synthesis/folding/sorting of secretory, membrane, and lysosomal proteins; SER lacks ribosomes and participates in lipid/steroid synthesis, carbohydrate metabolism, and Ca2+ storage/detoxification",
      "SER makes proteins with ribosomes; RER makes only table salt",
      "Both are identical empty holes with no membranes",
      "RER performs photosynthesis in animals"
    ],
    answerIndex: 0,
    explanation: "Ribosome association gives RER its 'rough' appearance and protein-secretion role, while SER handles lipids, calcium, and metabolic tasks."
  },
  {
    id: "bio-072",
    question: "Golgi apparatus ko eukaryotic cell ma main trafficking role k ho?",
    options: [
      "Modifies, sorts, and packages proteins and lipids received from the ER for delivery to lysosomes, plasma membrane, or secretion",
      "Replicates chromosomal DNA during S phase",
      "Generates ATP via oxidative phosphorylation",
      "Forms cellulose cell walls in animal cells"
    ],
    answerIndex: 0,
    explanation: "The Golgi acts as a sorting and modification hub along the secretory/endomembrane pathway."
  },
  {
    id: "bio-073",
    question: "'Lysosomes' animal cells ma k hydrolytic function garchhan?",
    options: [
      "Contain acid hydrolase enzymes (active at acidic lumenal pH) to break down worn-out organelles (autophagy), macromolecules, and engulfed pathogens",
      "Synthesize chlorophyll in sunlight",
      "Store oxygen gas like a balloon",
      "Conduct electrical nerve impulses along axons"
    ],
    answerIndex: 0,
    explanation: "Lysosomal hydrolases degrade cellular waste and ingested material under controlled acidic conditions."
  },
  {
    id: "bio-074",
    question: "Cytoskeleton ko tin major protein filament systems—microtubules, microfilaments (actin), ra intermediate filaments—ma kun k sanga jorinchhan?",
    options: [
      "Microtubules (tubulin): tracks for organelle transport and spindle/cilia/flagella; microfilaments (actin): cell cortex, motility, cleavage furrow; intermediate filaments: mechanical/tensile structural support",
      "Microtubules are made of starch; actin is made of calcium carbonate",
      "All three are identical single sugar molecules",
      "Intermediate filaments conduct electricity like copper wires"
    ],
    answerIndex: 0,
    explanation: "Each cytoskeletal filament family has distinct subunit proteins and mechanical/transport roles."
  },
  {
    id: "bio-075",
    question: "Plant cell wall ko primary structural polysaccharide kun ho, ra fungi cell wall ma kun polymer common hunchha?",
    options: [
      "Plant cell walls feature cellulose (beta-1,4-linked glucose polymer); fungal cell walls feature chitin",
      "Plants use chitin; fungi use hemoglobin",
      "Both use pure liquid mercury",
      "Neither has any structural polymer"
    ],
    answerIndex: 0,
    explanation: "Cellulose characterizes plant cell walls, while chitin is a major structural polymer in fungal cell walls and arthropod exoskeletons."
  },
  {
    id: "bio-076",
    question: "Meiosis ma 'nondisjunction' (failure of homologous chromosomes or sister chromatids to separate properly) le k chromosomal condition hunchha?",
    options: [
      "Produces gametes with abnormal chromosome numbers (aneuploidy—extra or missing chromosomes), which upon fertilization can cause trisomy or monosomy conditions",
      "Always produces healthy cells with exact double-perfect DNA",
      "Stops mitosis in skin cells permanently",
      "Converts diploid cells into bacteria"
    ],
    answerIndex: 0,
    explanation: "Nondisjunction leads to aneuploid gametes with extra or missing chromosomes."
  },
  {
    id: "bio-077",
    question: "Point mutations ma 'silent', 'missense', ra 'nonsense' mutations ko codon/protein impact difference k ho?",
    options: [
      "Silent: nucleotide change does not alter the encoded amino acid; missense: substitutes a different amino acid; nonsense: introduces a premature stop codon, truncating translation",
      "Nonsense adds 1,000 extra amino acids; silent destroys the whole chromosome",
      "Missense never changes any codon or amino acid",
      "All three mean deleting the entire nucleus"
    ],
    answerIndex: 0,
    explanation: "Codon degeneracy allows silent changes, whereas missense alters amino-acid identity and nonsense terminates synthesis early."
  },
  {
    id: "bio-078",
    question: "Frameshift mutation typically kasto genetic change bata hunchha?",
    options: [
      "Insertion or deletion of a number of nucleotides not divisible by three in a coding sequence, shifting the reading frame of downstream codons",
      "Replacing one single nucleotide with another single nucleotide cleanly",
      "Adding exactly 300 nucleotides at the end of a gene",
      "Changing room temperature in a lab"
    ],
    answerIndex: 0,
    explanation: "Because codons are read in triplets, non-multiple-of-three indels shift the downstream reading frame."
  },
  {
    id: "bio-079",
    question: "Homeostasis in biology bhanna le k bujhinchha?",
    options: [
      "Regulation of internal physiological variables (such as body temperature, blood pH, osmolarity, or glucose) within viable ranges despite external/internal changes, often via negative feedback loops",
      "Keeping external desert weather at 25°C all year round",
      "Letting body temperature rise until proteins denature completely",
      "Stopping all metabolic reactions"
    ],
    answerIndex: 0,
    explanation: "Negative feedback loops typically sense deviations from a setpoint and drive corrective responses back toward stability."
  },
  {
    id: "bio-080",
    question: "Blood clotting (coagulation) cascade ma 'platelets (thrombocytes)' ra 'fibrinogen -> fibrin' ko role k ho?",
    options: [
      "Platelets aggregate to form a temporary plug and release clotting factors, while thrombin converts soluble fibrinogen into insoluble fibrin threads that stabilize the clot mesh",
      "Platelets carry oxygen like red blood cells; fibrin dissolves all blood into water",
      "Clotting happens only when blood is frozen into ice",
      "Fibrin is a hormone secreted by the thyroid gland"
    ],
    answerIndex: 0,
    explanation: "Primary platelet aggregation and the coagulation cascade forming a fibrin mesh work together to stop bleeding."
  },
  {
    id: "bio-081",
    question: "Human lymphatic system ko duita important functions kun kun hun?",
    options: [
      "Returns excess interstitial fluid/proteins back to blood circulation and supports immune surveillance/lymphocyte trafficking (plus dietary lipid transport via lacteals)",
      "Pumps oxygenated blood at high arterial pressure to the brain and digests starch in the mouth",
      "Makes bones grow 10 meters tall in one day",
      "Replaces the kidneys in filtering urea"
    ],
    answerIndex: 0,
    explanation: "Lymphatic vessels drain interstitial fluid back toward venous blood, host immune cells/lymph nodes, and absorb absorbed fats via intestinal lacteals."
  },
  {
    id: "bio-082",
    question: "Human lungs ma 'diaphragm' contract garda (inhaling / inspiration) thoracic cavity volume ra intrapulmonary pressure ma k hunchha?",
    options: [
      "Diaphragm contracts and flattens downward, increasing thoracic volume and lowering intrapulmonary pressure below atmospheric pressure so air flows into the lungs",
      "Thoracic volume shrinks to zero and air is pushed out of the nose",
      "Diaphragm turns into a solid bone",
      "Atmospheric pressure drops to zero inside the room"
    ],
    answerIndex: 0,
    explanation: "Boyle's law underpins ventilation: expanding thoracic volume lowers air pressure inside the lungs below ambient pressure, drawing air in."
  },
  {
    id: "bio-083",
    question: "Microbiology ma 'Gram-positive' vs 'Gram-negative' bacteria ko cell-wall structural difference k ho?",
    options: [
      "Gram-positive bacteria have a thick peptidoglycan layer (with teichoic acids) and lack an outer lipid membrane; Gram-negative bacteria have a thinner peptidoglycan layer sandwiched between an inner plasma membrane and an outer lipopolysaccharide (LPS)-containing membrane",
      "Gram-negative bacteria have 50-meter-thick walls; Gram-positive bacteria have no cell wall or DNA",
      "Both have identical outer LPS membranes and zero peptidoglycan",
      "Gram staining is used only for viruses"
    ],
    answerIndex: 0,
    explanation: "Differences in peptidoglycan thickness and presence of an outer membrane explain Gram-stain retention and antibiotic susceptibility differences."
  },
  {
    id: "bio-084",
    question: "Botany ma 'gymnosperms' (like pines/conifers) vs 'angiosperms (flowering plants)' ko reproduction/seed feature ma k main difference cha?",
    options: [
      "Gymnosperms typically bear 'naked' seeds (often on cone scales, without enclosed ovary fruits); angiosperms produce flowers and enclosed seeds within fruit (and typically show double fertilization)",
      "Angiosperms never produce seeds or flowers; gymnosperms produce only bananas",
      "Both are single-celled algae in oceans",
      "Gymnosperms reproduce exclusively by human blood transfusion"
    ],
    answerIndex: 0,
    explanation: "Enclosed seeds within fruits, flowers, and double fertilization are hallmarks of angiosperms compared with gymnosperms."
  },
  {
    id: "bio-085",
    question: "Mycorrhizae (symbiotic association between fungi and plant roots) ko mutual benefit k ho?",
    options: [
      "Fungal hyphae extend root absorptive surface area—especially enhancing uptake of mineral nutrients like phosphorus and water—while receiving carbon sugars/photosynthates from the host plant",
      "Fungus eats the entire plant alive in 5 minutes while plant gives zero sugars",
      "Occurs only inside human kidneys",
      "Prevents any water from entering plant roots"
    ],
    answerIndex: 0,
    explanation: "Mycorrhizal fungi boost mineral/water foraging for plants in exchange for organic carbon compounds."
  },
  {
    id: "bio-086",
    question: "Lichens ko composite biological nature kun duita partners bata banchha?",
    options: [
      "Symbiotic association between a fungus (mycobiont, typically an ascomycete or basidiomycete) and photosynthetic partner(s) (photobiont—green algae and/or cyanobacteria)",
      "A fish and a bird living inside a volcano",
      "Two identical rocks glued by wind",
      "A virus and a human red blood cell"
    ],
    answerIndex: 0,
    explanation: "Photobionts supply photosynthates while the fungal partner provides structure and microhabitat protection."
  },
  {
    id: "bio-087",
    question: "Animal kingdom ma 'vertebrates' vs 'invertebrates' ko anatomical distinction k ho?",
    options: [
      "Vertebrates possess a vertebral column (backbone) enclosing/supporting the spinal cord (within phylum Chordata); invertebrates lack a vertebral column (comprising the vast majority of animal species, such as arthropods, mollusks, annelids, cnidarians)",
      "Invertebrates have a backbone; vertebrates have no skeleton or nervous system",
      "All invertebrates are plants",
      "Vertebrates include insects and earthworms"
    ],
    answerIndex: 0,
    explanation: "Presence of a vertebral column distinguishes vertebrates from invertebrates."
  },
  {
    id: "bio-088",
    question: "Arthropods (insects, arachnids, crustaceans) ko successful evolutionary traits ma kun characteristics prominent chhan?",
    options: [
      "Jointed appendages, segmented body plan, and a chitinous exoskeleton that must be molted (ecdysis) as the animal grows",
      "Soft jelly bodies with zero joints or exoskeleton",
      "Internal iron-core bones like whales",
      "Photosynthetic leaves on their backs"
    ],
    answerIndex: 0,
    explanation: "Jointed limbs, segmentation, and a jointed chitinous exoskeleton characterize Arthropoda."
  },
  {
    id: "bio-089",
    question: "Population ecology ma 'carrying capacity (K)' in logistic population growth ('dN/dt = r N (1 - N/K)') le k represent garchha?",
    options: [
      "Maximum population size of a species that a given environment can sustain indefinitely given available limiting resources",
      "Minimum possible population size of zero individuals",
      "Population growing exponentially to infinity forever with zero limits",
      "Number of stars in the sky"
    ],
    answerIndex: 0,
    explanation: "As population size N approaches carrying capacity K, per-capita growth slows toward zero in the logistic model."
  },
  {
    id: "bio-090",
    question: "'r-selected' vs 'K-selected' life-history traits in ecology ma k general contrast dekhinchha?",
    options: [
      "r-selected species often produce many offspring with lower per-offspring investment and thrive in fluctuating/early environments; K-selected species often produce fewer offspring with greater parental care/investment near carrying capacity in more stable environments",
      "K-selected species lay 10 million eggs and abandon them immediately; r-selected species care for 1 offspring for 80 years",
      "Both mean identical reproductive strategies in all species",
      "Neither is related to population ecology"
    ],
    answerIndex: 0,
    explanation: "r/K concepts capture trade-offs between offspring quantity/fecundity versus per-offspring investment and competitive/stable habitats."
  },
  {
    id: "bio-091",
    question: "Protein folding ma 'primary', 'secondary', 'tertiary', ra 'quaternary' structure levels ma kun bonding/interaction primary role khelchha?",
    options: [
      "Primary: linear amino-acid sequence linked by peptide bonds; secondary: local folding (like alpha-helices and beta-sheets) stabilized by backbone hydrogen bonds; tertiary: 3D folding of a polypeptide via R-group interactions; quaternary: assembly of multiple polypeptide subunits",
      "Primary is 3D quaternary folding; quaternary is a single amino acid",
      "Proteins have only one flat structure with zero 3D shape",
      "Peptide bonds join glucose molecules into starch"
    ],
    answerIndex: 0,
    explanation: "Hierarchical protein structure progresses from amino-acid sequence to local secondary motifs, 3D tertiary fold, and multi-subunit quaternary assemblies."
  },
  {
    id: "bio-092",
    question: "Lipids ma 'saturated' vs 'unsaturated' fatty acids ko hydrocarbon chain ma k structural difference cha?",
    options: [
      "Saturated fatty acids have only single C–C bonds (maximally saturated with hydrogens, often packing straighter/more solid at room temp); unsaturated fatty acids contain one or more C=C double bonds (introducing kinks, especially in cis isomers)",
      "Unsaturated fatty acids have zero carbon atoms; saturated fatty acids are sugars",
      "Both have identical triple bonds between every carbon",
      "Saturated fats are always liquid helium"
    ],
    answerIndex: 0,
    explanation: "Presence and geometry (cis vs trans) of C=C double bonds affect chain packing and melting behavior of fatty acids."
  },
  {
    id: "bio-093",
    question: "Carbohydrates ma 'monosaccharides', 'disaccharides', ra 'polysaccharides' ko example ma kun pair milchha?",
    options: [
      "Monosaccharide: glucose; disaccharide: sucrose (glucose + fructose); polysaccharide: starch, glycogen, or cellulose",
      "Monosaccharide: DNA; disaccharide: hemoglobin; polysaccharide: cholesterol",
      "Polysaccharide: single water molecule; monosaccharide: granite rock",
      "Disaccharide: insulin protein"
    ],
    answerIndex: 0,
    explanation: "Simple sugars (monosaccharides) link via glycosidic bonds into disaccharides and polysaccharides."
  },
  {
    id: "bio-094",
    question: "Gel electrophoresis ma DNA fragments ko separation k basis ma hunchha?",
    options: [
      "Negatively charged DNA migrates through a porous gel matrix toward the positive anode, with smaller fragments moving faster/farther than larger fragments",
      "Positively charged DNA moves toward the negative cathode based on color paint",
      "DNA fragments separate by weight of gold attached to each base",
      "Gel electrophoresis works only on sound waves"
    ],
    answerIndex: 0,
    explanation: "Under an electric field, gel matrix sieving separates DNA fragments primarily by size/length."
  },
  {
    id: "bio-095",
    question: "Ecological niche ma 'fundamental niche' vs 'realized niche' ko difference k ho?",
    options: [
      "Fundamental niche is the full range of environmental conditions/resources a species could potentially use; realized niche is the actual subset it occupies in nature due to interactions like competition, predation, or mutualism",
      "Realized niche is larger than the entire planet Earth; fundamental niche is zero",
      "Both mean only the inside of a single tree bark",
      "Neither involves ecological resources or species interactions"
    ],
    answerIndex: 0,
    explanation: "Biotic interactions (such as competitive exclusion) often restrict a species's realized niche compared with its fundamental niche."
  },
  {
    id: "bio-096",
    question: "Biochemistry ma 'allosteric regulation' ko key feature k ho?",
    options: [
      "Binding of an effector molecule at a regulatory site distinct from the active site induces a conformational change that alters enzyme/protein activity",
      "Destroys all enzymes in the organism permanently",
      "Occurs only in non-living glass beakers",
      "Converts enzymes into carbohydrates"
    ],
    answerIndex: 0,
    explanation: "Allosteric activators or inhibitors tune protein activity via conformational coupling from a regulatory site."
  },
  {
    id: "bio-097",
    question: "Plant seed germination ma 'dormancy' (seed dormancy) ko adaptive value k ho?",
    options: [
      "Prevents germination during unfavorable conditions (such as winter cold or drought) until cues signal suitable conditions for seedling survival",
      "Causes seeds to sprout underground in solid concrete without water",
      "Turns seeds into adult trees in 2 seconds",
      "Destroys the embryo inside every seed"
    ],
    answerIndex: 0,
    explanation: "Dormancy times germination to favorable seasonal/environmental conditions, improving seedling establishment."
  },
  {
    id: "bio-098",
    question: "Human circulation ma 'sinoatrial (SA) node' ko cardiac role k ho?",
    options: [
      "Acts as the natural cardiac pacemaker, initiating electrical impulses that set normal heart rate and coordinate atrial-to-ventricular contraction",
      "Pumps digestive bile into the small intestine",
      "Filters urine out of blood in the kidney",
      "Produces red blood cells inside the femur"
    ],
    answerIndex: 0,
    explanation: "Pacemaker cells in the SA node generate rhythmic depolarization impulses that drive the cardiac conduction system."
  },
  {
    id: "bio-099",
    question: "Genetics ma 'pleiotropy' vs 'epistasis' ko gene-interaction difference k ho?",
    options: [
      "Pleiotropy: one single gene affects multiple seemingly unrelated phenotypic traits; epistasis: expression/phenotype of one gene locus is masked or modified by alleles at another gene locus",
      "Epistasis means one gene controls zero traits; pleiotropy means two identical twins",
      "Both mean three extra chromosomes on pair 21 only",
      "Neither occurs in plants or animals"
    ],
    answerIndex: 0,
    explanation: "Pleiotropy is one gene influencing multiple traits; epistasis is gene-by-gene interaction affecting a trait's expression."
  },
  {
    id: "bio-100",
    question: "Evolutionary biology ma 'adaptive radiation' bhanna le k bujhinchha?",
    options: [
      "Rapid diversification of an ancestral lineage into multiple species adapted to different ecological niches/habitats (such as finches or island/lake radiations)",
      "Radioactive decay of uranium inside a fossil",
      "Sudden extinction of every living organism on Earth in one afternoon",
      "A plant growing toward a flashlight in 5 minutes"
    ],
    answerIndex: 0,
    explanation: "Ecological opportunity and varied niches can drive adaptive radiation from a common ancestor into diverse forms."
  },
  

  {
    id: "bio-101",
    question: "कोशिकाको 'पावरहाउस' (powerhouse) भनेर सामान्यतः कुन अङ्गकलाई चिनिन्छ?",
    options: ["माइटोकोन्ड्रिया", "राइबोसोम", "लाइसोसोम", "भ्याकुओल"],
    answerIndex: 0,
    explanation: "माइटोकोन्ड्रिया (mitochondria) मा एरोबिक श्वसनमार्फत ATP ऊर्जा उत्पादन हुन्छ।"
  },
  {
    id: "bio-102",
    question: "वनस्पतिमा प्रकाशसंश्लेषण (photosynthesis) मुख्यतः कुन अङ्गकमा हुन्छ?",
    options: ["क्लोरोप्लास्ट", "माइटोकोन्ड्रिया", "लाइसोसोम", "गल्जी बडी"],
    answerIndex: 0,
    explanation: "क्लोरोप्लास्ट (chloroplast) भित्र क्लोरोफिल हुन्छ जसले सौर्य ऊर्जा सोस्छ।"
  },
  {
    id: "bio-103",
    question: "प्रोटिन संश्लेषण (protein synthesis) को मुख्य स्थल कुन कोशिका अङ्गक हो?",
    options: ["राइबोसोम (Ribosome)", "सेन्ट्रोसोम", "पेरॉक्सिसोम", "टोनोप्लास्ट"],
    answerIndex: 0,
    explanation: "राइबोसोमले mRNA को कोडेन पढी एमाइनो एसिड जोडेर प्रोटिन बनाउँछ।"
  },
  {
    id: "bio-104",
    question: "कोशिकाभित्र पाचक इन्जाइम (hydrolytic enzymes) हुने थैली के हो?",
    options: ["लाइसोसोम (Lysosome)", "राइबोसोम", "क्लोरोप्लास्ट", "थाइलाकोइड"],
    answerIndex: 0,
    explanation: "लाइसोसोमले अनावश्यक पदार्थ वा क्षतिग्रस्त अङ्गक विघटन गर्न मद्दत गर्छ।"
  },
  {
    id: "bio-105",
    question: "प्रोटीनको प्याकेजिङ, परिमार्जन र ढुवानीमा कुन अङ्गक मुख्य भूमिका खेल्छ?",
    options: ["गल्जी उपकरण (Golgi)", "माइटोकोन्ड्रिया", "सेल वाल", "न्यूक्लियोलस"],
    answerIndex: 0,
    explanation: "गल्जी उपकरणले प्रोटिन र लिपिडलाई भण्डारण, परिमार्जन र गन्तव्यतिर पठाउँछ।"
  },
  {
    id: "bio-106",
    question: "यूकेरियोटिक कोशिकामा आनुवंशिक पदार्थ (DNA) मुख्यतः कहाँ रहन्छ?",
    options: ["न्यूक्लियस (Nucleus)", "सेल मेम्ब्रेन", "स्टोमाटा", "जाइलम"],
    answerIndex: 0,
    explanation: "यूकेरियोटिक कोशिकामा क्रोमोजोम र DNA न्यूक्लियसभित्र सुरक्षित हुन्छन्।"
  },
  {
    id: "bio-107",
    question: "प्रोकैरियोट (Prokaryote) र यूकेरियोट (Eukaryote) बीचको मुख्य भिन्नता के हो?",
    options: ["झिल्लीयुक्त न्यूक्लियस र अङ्गक", "DNA नहुनु", "पानी नचाहिने", "एककोशिकीय मात्र"],
    answerIndex: 0,
    explanation: "यूकेरियोटमा झिल्लीयुक्त nucleus र organelles हुन्छन्, जबकि प्रोकैरियोटमा हुँदैनन्।"
  },
  {
    id: "bio-108",
    question: "कोशिका झिल्ली (plasma membrane) को प्रमुख संरचनात्मक घटक कुन हो?",
    options: ["फस्फोलिपिड बाइलेयर र प्रोटिन", "सेलुलोज मात्र", "काइटिन मात्र", "लिग्निन मात्र"],
    answerIndex: 0,
    explanation: "कोशिका झिल्ली फस्फोलिपिडको दोहोरो तह र त्यसमा धसिएका/जोडिएका प्रोटिनबाट बनेको हुन्छ।"
  },
  {
    id: "bio-109",
    question: "अर्धपारगम्य झिल्लीबाट पानीको उच्च सांद्रताबाट न्यून सांद्रतातर्फको बहाव के हो?",
    options: ["अस्मोसिस (Osmosis)", "ट्रान्सपिरेशन", "इभ्यापोरेशन", "डिफ्युजन मात्र"],
    answerIndex: 0,
    explanation: "अर्धपारगम्य झिल्ली (semi-permeable membrane) पार गर्ने विलायक/पानीको गति osmosis हो।"
  },
  {
    id: "bio-110",
    question: "ऊर्जा (ATP) खर्च गरी कम सांद्रताबाट बढी सांद्रतातर्फ पदार्थ सार्ने प्रक्रिया के हो?",
    options: ["एक्टिभ ट्रान्सपोर्ट", "प्यासिभ डिफ्युजन", "अस्मोसिस मात्र", "ग्लाइकोलाइसिस"],
    answerIndex: 0,
    explanation: "सांद्रता ढालविपरीत पदार्थ लैजान ATP खर्च हुने प्रक्रिया active transport हो।"
  },
  {
    id: "bio-111",
    question: "माइटोसिस (Mitosis) कोशिका विभाजनले सामान्यतः कस्ता सन्तान कोशिका बनाउँछ?",
    options: ["दुई समान डिप्लोइड कोशिका", "चार ह्याप्लोइड कोशिका", "आधा DNA भएका", "न्यूक्लियसविहीन मात्र"],
    answerIndex: 0,
    explanation: "माइटोसिसबाट जनक कोशिकासँग समान क्रोमोजोम सङ्ख्या भएका दुई कोशिका बन्छन्।"
  },
  {
    id: "bio-112",
    question: "लैङ्गिक प्रजननमा युग्मक (gametes) बनाउने विभाजन कुन हो?",
    options: ["मियोसिस (Meiosis)", "माइटोसिस", "बाइनरी फिजन मात्र", "बडिङ"],
    answerIndex: 0,
    explanation: "मियोसिसले क्रोमोजोम सङ्ख्या आधा (haploid) भएका कोशिका बनाउँछ।"
  },
  {
    id: "bio-113",
    question: "DNA को द्वि-कुण्डलीय (double helix) संरचनाको मोडेल कसले प्रस्तुत गरेका थिए?",
    options: ["वाट्सन र क्रिक", "डार्विन र वालेस", "पाश्चर र कोख", "मेन्डल र मोर्गन"],
    answerIndex: 0,
    explanation: "जेम्स वाटसन र फ्रान्सिस क्रिकले (रोsalind Franklin आदिका एक्स-रे तथ्याङ्कको पृष्ठभूमिमा) DNA double helix मोडेल प्रस्तुत गरे।"
  },
  {
    id: "bio-114",
    question: "DNA मा एडेनिन (A) सामान्यतः कुन नाइट्रोजन बेससँग जोडिन्छ?",
    options: ["थाइमिन (T)", "साइटोसिन (C)", "ग्वानिन (G)", "युरेसिल (U)"],
    answerIndex: 0,
    explanation: "DNA मा A सँग T (दुई हाइड्रोजन बन्ध) र G सँग C (तीन हाइड्रोजन बन्ध) जोडिन्छन्।"
  },
  {
    id: "bio-115",
    question: "RNA मा थाइमिन (T) को सट्टा कुन बेस पाइन्छ?",
    options: ["युरेसिल (U)", "एडेनिन", "ग्वानिन", "साइटोसिन"],
    answerIndex: 0,
    explanation: "RNA मा थाइमिनको स्थानमा uracil (U) हुन्छ।"
  },
  {
    id: "bio-116",
    question: "DNA बाट mRNA बन्ने प्रक्रियालाई के भनिन्छ?",
    options: ["ट्रान्सक्रिप्सन (Transcription)", "ट्रान्सलेसन", "रेप्लिकेसन", "म्युटेसन"],
    answerIndex: 0,
    explanation: "DNA टेम्प्लेटबाट RNA संश्लेषण हुने प्रक्रिया transcription हो।"
  },
  {
    id: "bio-117",
    question: "mRNA को जानकारीअनुसार प्रोटिन बन्ने प्रक्रिया के हो?",
    options: ["ट्रान्सलेसन (Translation)", "ट्रान्सक्रिप्सन", "अस्मोसिस", "माइटोसिस"],
    answerIndex: 0,
    explanation: "राइबोसोममा mRNA कोडेनअनुसार प्रोटिन शृङ्खला बन्ने प्रक्रिया translation हो।"
  },
  {
    id: "bio-118",
    question: "आनुवंशिकी (Genetics) का पिता भनेर कसलाई चिनिन्छ?",
    options: ["ग्रेगर मेन्डल", "चार्ल्स डार्विन", "लुई पाश्चर", "अलेक्जेन्डर फ्लेमिङ"],
    answerIndex: 0,
    explanation: "मटरका बिरुवामा वंशाणुगत प्रयोग गरेका Gregor Mendel लाई आनुवंशिकीको पिता मानिन्छ।"
  },
  {
    id: "bio-119",
    question: "प्राकृतिक चयन (Natural selection) द्वारा क्रमविकासको सिद्धान्त कसले दिए?",
    options: ["चार्ल्स डार्विन", "ग्रेगर मेन्डल", "रबर्ट हुक", "एडवर्ड जेनर"],
    answerIndex: 0,
    explanation: "Charles Darwin ले 'On the Origin of Species' मा प्राकृतिक चयनको अवधारणा प्रस्तुत गरे।"
  },
  {
    id: "bio-120",
    question: "वनस्पतिमा पानी र खनिज जराबाट माथि पुर्याउने संवहनी तन्तु कुन हो?",
    options: ["जाइलम (Xylem)", "फ्लोएम", "स्टोमाटा", "क्युटीकल"],
    answerIndex: 0,
    explanation: "जाइलमले जराबाट पातसम्म पानी र घुलित खनिज ढुवानी गर्छ।"
  },
  {
    id: "bio-121",
    question: "वनस्पतिमा पातमा बनेको खाना (शर्करा) अन्य भागमा पुर्याउने तन्तु के हो?",
    options: ["फ्लोएम (Phloem)", "जाइलम", "एपिडर्मिस", "पेरिसिन्कल"],
    answerIndex: 0,
    explanation: "फ्लोएमले प्रकाशसंश्लेषणबाट बनेका पोषक/शर्करा वनस्पतिका विभिन्न भागमा पुर्याउँछ।"
  },
  {
    id: "bio-122",
    question: "पातमा ग्यास आदानप्रदान र वाष्पोत्सर्जन नियन्त्रण गर्ने सानो छिद्र के हो?",
    options: ["स्टोमाटा (Stomata)", "लेन्टिसेल", "रुट हेयर", "एन्थर"],
    answerIndex: 0,
    explanation: "गार्ड कोशिकाहरूले घेरिएको stomata बाट ग्यास आदानप्रदान र transpiration हुन्छ।"
  },
  {
    id: "bio-123",
    question: "क्लोरोफिल अणुको केन्द्रमा सामान्यतः कुन धातु आयन पाइन्छ?",
    options: ["म्याग्नेसियम (Mg)", "फलाम", "तामा", "सोडियम"],
    answerIndex: 0,
    explanation: "क्लोरोफिल संरचनाको पोरफाइरिन वलय केन्द्रमा magnesium (Mg2+) आयन हुन्छ।"
  },
  {
    id: "bio-124",
    question: "प्रकाशसंश्लेषणको 'लाइट रिएक्सन' (light reactions) कहाँ हुन्छ?",
    options: ["थाइलाकोइड झिल्ली", "स्ट्रोमा मात्र", "न्यूक्लियस", "राइबोसोम"],
    answerIndex: 0,
    explanation: "क्लोरोप्लास्टको thylakoid झिल्लीमा प्रकाश ऊर्जा सोसी ATP र NADPH बन्छन्।"
  },
  {
    id: "bio-125",
    question: "क्याल्भिन चक्र (Calvin cycle) क्लोरोप्लास्टको कुन भागमा चल्छ?",
    options: ["स्ट्रोमा (Stroma)", "कोरोना", "माइटोकोन्ड्रिया", "लाइसोसोम"],
    answerIndex: 0,
    explanation: "Calvin cycle क्लोरोप्लास्टको stroma मा भई कार्बन फिक्सेसन र शर्करा निर्माण गर्छ।"
  },
  {
    id: "bio-126",
    question: "ग्लाइकोलाइसिस (Glycolysis) कोशिकाको कुन भागमा हुन्छ?",
    options: ["साइटोप्लाजम / साइटोसोल", "न्यूक्लियस मात्र", "सेल वाल मात्र", "फ्लोएम"],
    answerIndex: 0,
    explanation: "ग्लुकोज टुक्रिएर पाइरुभेट बन्ने glycolysis प्रक्रिया कोशिकाको cytoplasm मा हुन्छ।"
  },
  {
    id: "bio-127",
    question: "मानव मुटुमा कतिवटा कोठा (chambers) हुन्छन्?",
    options: ["४", "२", "३", "६"],
    answerIndex: 0,
    explanation: "मानव मुटुमा दुई अलिन्द (atria) र दुई निलय (ventricles) गरी ४ कोठा हुन्छन्।"
  },
  {
    id: "bio-128",
    question: "रगतमा अक्सिजन बोक्ने प्रोटिन कुन हो?",
    options: ["हेमोग्लोबिन (Hemoglobin)", "इन्सुलिन", "केराटिन", "कोलाजेन"],
    answerIndex: 0,
    explanation: "रातो रक्तकोशिका (RBC) मा रहेको hemoglobin ले फोक्सोबाट अक्सिजन बोक्छ।"
  },
  {
    id: "bio-129",
    question: "शरीरबाट अक्सिजनयुक्त रगत अन्य अङ्गमा लैजाने रक्तनलीलाई के भनिन्छ?",
    options: ["धमनी (Artery)", "शिरा", "क्यापिलरी मात्र", "लिम्फ"],
    answerIndex: 0,
    explanation: "सामान्यतः मुटुबाट टाढा अङ्गतिर रगत लैजाने नली artery हो (फोक्सोको धमनीबाहेक अधिकांशमा अक्सिजनयुक्त रगत)।"
  },
  {
    id: "bio-130",
    question: "अङ्गबाट रगत मुटुतर्फ फर्काउने रक्तनलीलाई के भनिन्छ?",
    options: ["शिरा (Vein)", "धमनी", "न्यूरोन", "नेफ्रोन"],
    answerIndex: 0,
    explanation: "शिरा (vein) ले रगतलाई मुटुतर्फ फर्काउँछ।"
  },
  {
    id: "bio-131",
    question: "मृगौला (Kidney) को संरचनात्मक र कार्यात्मक एकाइ के हो?",
    options: ["नेफ्रोन (Nephron)", "न्यूरोन", "अल्भिओलस", "सारकोमियर"],
    answerIndex: 0,
    explanation: "मृगौलाको फिल्ट्रेसन र पिसाब निर्माण गर्ने सूक्ष्म एकाइ nephron हो।"
  },
  {
    id: "bio-132",
    question: "स्नायु प्रणाली (Nervous system) को मुख्य सन्देशवाहक कोशिका के हो?",
    options: ["न्यूरोन (Neuron)", "नेफ्रोन", "एरिथ्रोसाइट", "ओस्टियोसाइट"],
    answerIndex: 0,
    explanation: "न्यूरोनले विद्युतीय र रासायनिक सङ्केतमार्फत स्नायु सन्देश प्रसार गर्छ।"
  },
  {
    id: "bio-133",
    question: "दुई न्यूरोनबीच सङ्केत आदानप्रदान हुने सन्धिस्थललाई के भनिन्छ?",
    options: ["सिनाप्स (Synapse)", "अस्मोसिस", "ट्रान्सपिरेशन", "मोरिन"],
    answerIndex: 0,
    explanation: "न्यूरोनहरूबीचको जडान/सन्धिस्थललाई synapse भनिन्छ।"
  },
  {
    id: "bio-134",
    question: "रगतमा ग्लुकोजको मात्रा घटाउन मद्दत गर्ने हार्मोन कुन हो?",
    options: ["इन्सुलिन (Insulin)", "थाइरोक्सिन", "एड्रेनालिन", "मेलाटोनिन"],
    answerIndex: 0,
    explanation: "अग्न्याशय (pancreas) को बिटा कोशिकाले बनाउने insulin ले रगतको ग्लुकोज नियन्त्रणमा सघाउँछ।"
  },
  {
    id: "bio-135",
    question: "मस्तिष्क र सुषुम्ना (spinal cord) मिलेर के बन्छ?",
    options: ["केन्द्रीय स्नायु प्रणाली (CNS)", "पाचन प्रणाली", "कङ्काल प्रणाली", "उत्सर्जन प्रणाली"],
    answerIndex: 0,
    explanation: "Central Nervous System (CNS) मा मस्तिष्क र spinal cord पर्छन्।"
  },
  {
    id: "bio-136",
    question: "फोक्सोमा ग्यास विनिमय हुने ससाना हावाका थैलीलाई के भनिन्छ?",
    options: ["अल्भिओली (Alveoli)", "नेफ्रोन", "भिल्ली", "क्रोमोसोम"],
    answerIndex: 0,
    explanation: "Alveoli को पातलो भित्ता र रक्तकेसिकाबीच अक्सिजन र कार्बन डाइअक्साइड विनिमय हुन्छ।"
  },
  {
    id: "bio-137",
    question: "ससाना आन्द्रामा पोषक तत्त्व सोस्न सतह बढाउने औँलाजस्ता संरचना के हुन्?",
    options: ["भिल्ली (Villi)", "स्टोमाटा", "सिलिया", "फ्ल्याजेला"],
    answerIndex: 0,
    explanation: "ससाना आन्द्राको भित्री सतहमा रहेका villi र microvilli ले पोषक तत्त्व शोषण बढाउँछन्।"
  },
  {
    id: "bio-138",
    question: "पारिस्थितिक प्रणाली (ecosystem) मा सौर्य ऊर्जा प्रयोग गरी खाना बनाउने जीव के हुन्?",
    options: ["उत्पादक (Producers)", "अपघटक", "मांसाहारी मात्र", "परजीवी मात्र"],
    answerIndex: 0,
    explanation: "हरिया वनस्पति र प्रकाशसंश्लेषी जीवहरू उत्पादक (autotrophs/producers) हुन्।"
  },
  {
    id: "bio-139",
    question: "मरेका जैविक पदार्थ विघटन गरी पोषक तत्त्व चक्रमा फर्काउने जीव के हुन्?",
    options: ["अपघटक (Decomposers)", "उत्पादक", "प्राथमिक उपभोक्ता", "शीर्ष शिकारी"],
    answerIndex: 0,
    explanation: "ढुसी र जीवाणु जस्ता decomposers ले जैविक अवशेष विघटन गर्छन्।"
  },
  {
    id: "bio-140",
    question: "दुवै जीवलाई फाइदा पुग्ने सहजीवी सम्बन्धलाई के भनिन्छ?",
    options: ["म्युचुअलिज्म (Mutualism)", "प्यारासिटिज्म", "कम्मनसालिज्म", "प्रिडेसन"],
    answerIndex: 0,
    explanation: "अन्तरक्रियामा संलग्न दुवै प्रजातिलाई लाभ पुग्ने सम्बन्ध mutualism हो।"
  },
  {
    id: "bio-141",
    question: "एक जीवलाई फाइदा र अर्को होस्टलाई हानि पुग्ने सम्बन्ध कुन हो?",
    options: ["प्यारासिटिज्म (Parasitism)", "म्युचुअलिज्म", "फोटोसिन्थेसिस", "अस्मोसिस"],
    answerIndex: 0,
    explanation: "परजीवी (parasite) ले होस्टबाट पोषण लिई होस्टलाई हानि पुर्याउने सम्बन्ध parasitism हो।"
  },
  {
    id: "bio-142",
    question: "आहार शृङ्खला (food chain) मा ऊर्जा एक तहबाट अर्को तहमा जाँदा प्रायः के हुन्छ?",
    options: ["धेरै ऊर्जा ताप/गतिविधिमा खर्च भई घट्छ", "सधैँ दोब्बर हुन्छ", "शून्य हुँदैन", "बढ्दै जान्छ"],
    answerIndex: 0,
    explanation: "प्रत्येक trophic तहमा उपापचय र तापका रूपमा ऊर्जा खर्च हुने भएकाले उपलब्ध ऊर्जा घट्दै जान्छ।"
  },
  {
    id: "bio-143",
    question: "ससाना जीवबाट माथिल्ला पोषण तहमा विषालु पदार्थको सांद्रता बढ्दै जाने प्रक्रिया के हो?",
    options: ["बायोम्याग्निफिकेसन", "ट्रान्सपिरेशन", "रेप्लिकेसन", "फर्टिलाइजेसन"],
    answerIndex: 0,
    explanation: "आहार शृङ्खलामा माथिल्ला जीवहरूमा स्थायी प्रदूषक जम्मा भई गाढा हुने प्रक्रिया biomagnification हो।"
  },
  {
    id: "bio-144",
    question: "जलाशयमा पोषक तत्त्व (नाइट्रेट/फस्फेट) अधिक भई शैवाल वृद्धि हुने अवस्थालाई के भनिन्छ?",
    options: ["युट्रोफिकेसन (Eutrophication)", "सोलस्टिस", "सबडक्सन", "म्युटेसन"],
    answerIndex: 0,
    explanation: "अधिक पोषक तत्त्वले algal bloom भई पछि अक्सिजन घट्ने अवस्था eutrophication हो।"
  },
  {
    id: "bio-145",
    question: "एन्टिबायोटिक (Antibiotic) मुख्यतः कुन प्रकारका सङ्क्रमणविरुद्ध प्रभावकारी हुन्छ?",
    options: ["जीवाणु (Bacteria)", "भाइरस मात्र", "मलेरिया लामखुट्टे", "भाँच्चिएको हड्डी"],
    answerIndex: 0,
    explanation: "Antibiotics जीवाणु (bacterial) सङ्क्रमणमा काम गर्छन्, भाइरसजन्य रोगमा होइन।"
  },
  {
    id: "bio-146",
    question: "खोप (Vaccine) ले शरीरको प्रतिरक्षा प्रणालीलाई कसरी तयार पार्छ?",
    options: ["एन्टिजेन/दुर्बल वा निष्क्रिय रूप चिनाएर", "रगत पतला पारेर", "पाचन रोकेर", "तापक्रम घटाएर"],
    answerIndex: 0,
    explanation: "खोपले रोग ननिम्त्याई प्रतिरक्षा कोष र स्मृति (immune memory) विकास गर्न मद्दत गर्छ।"
  },
  {
    id: "bio-147",
    question: "मानव शरीरमा रगत जमाउन (blood clotting) मद्दत गर्ने कोशिका/कण कुन हो?",
    options: ["प्लेटलेट्स (Platelets)", "अल्भिओली", "न्यूरोन", "स्टोमाटा"],
    answerIndex: 0,
    explanation: "रक्तस्राव रोक्न र थक्का बनाउन platelets (thrombocytes) र clotting factors संलग्न हुन्छन्।"
  },
  {
    id: "bio-148",
    question: "वनस्पतिमा फूलको परागकण (pollen) उत्पादन गर्ने अङ्ग कुन हो?",
    options: ["एन्थर / पुंकेसर (Stamen)", "जाइलम", "क्युटीकल", "पर्माफ्रोस्ट"],
    answerIndex: 0,
    explanation: "फूलको भाले प्रजनन अङ्ग stamen (एन्थर र फिलामेन्ट) मा परागकण बन्छ।"
  },
  {
    id: "bio-149",
    question: "परागण (Pollination) पछि निषेचन (fertilization) भई बिरुवाको के बन्छ?",
    options: ["बीउ र फल", "बादल र वर्षा", "चट्टान र लाभा", "नदी र डेल्टा"],
    answerIndex: 0,
    explanation: "आवृतबीजी (angiosperms) मा निषेचनपछि बीजाण्ड (ovule) बाट बीउ र अण्डाशयबाट फल बन्छ।"
  },
  {
    id: "bio-150",
    question: "जीवहरूको तीन डोमेन (Three Domains) प्रणालीमा कुन पर्छ?",
    options: ["ब्याक्टेरिया, आर्किया, यूकेरिया", "वनस्पति, जनावर, ढुसी", "ठोस, तरल, ग्यास", "क्रस्ट, म्यान्टल, कोर"],
    answerIndex: 0,
    explanation: "कार्ल वोजको वर्गीकरणअनुसार जीवनलाई Bacteria, Archaea र Eukarya गरी तीन डोमेनमा बाँडिन्छ।"
  },
  
  {
    id: "bio-151",
    question: "इन्जाइम (Enzyme) ले रासायनिक प्रतिक्रियाको गति कसरी बढाउँछ?",
    options: ["सक्रियण ऊर्जा (activation energy) घटाएर", "तापक्रम १,०००°C पुर्याएर", "उत्पादन नष्ट गरेर", "DNA काटेर"],
    answerIndex: 0,
    explanation: "इन्जाइमले सक्रियण ऊर्जाको अवरोध घटाएर प्रतिक्रिया छिटो गराउँछ तर सन्तुलन (ΔG) परिवर्तन गर्दैन।"
  },
  {
    id: "bio-152",
    question: "इन्जाइमको कुन भागमा सब्सट्रेट (substrate) जोडिन्छ?",
    options: ["एक्टिभ साइट (Active site)", "सेल वाल", "फ्लोएम", "अल्भिओलस"],
    answerIndex: 0,
    explanation: "सब्सट्रेट इन्जाइमको विशिष्ट active site मा जोडिएर enzyme-substrate complex बनाउँछ।"
  },
  {
    id: "bio-153",
    question: "अक्सिजनको अनुपस्थितिमा ग्लुकोज अपूर्ण विघटन भई लैक्टिक एसिड वा इथानोल बन्ने प्रक्रिया के हो?",
    options: ["किण्वन / एनारोबिक श्वसन", "प्रकाशसंश्लेषण", "वाष्पोत्सर्जन", "पोलिनेसन"],
    answerIndex: 0,
    explanation: "अक्सिजन नहुँदा fermentation मार्गले NAD+ पुनःचक्रण गरी ग्लाइकोलाइसिस जारी राख्छ।"
  },
  {
    id: "bio-154",
    question: "एरोबिक सेलुलर श्वसनमा सिट्रिक एसिड चक्र (TCA / Krebs cycle) कहाँ हुन्छ?",
    options: ["माइटोकोन्ड्रियल म्याट्रिक्स", "क्लोरोप्लास्ट स्ट्रोमा", "सेल मेम्ब्रेन", "स्टोमाटा"],
    answerIndex: 0,
    explanation: "TCA चक्र माइटोकोन्ड्रियाको भित्री म्याट्रिक्समा सम्पन्न हुन्छ।"
  },
  {
    id: "bio-155",
    question: "इलेक्ट्रोन ट्रान्सपोर्ट चेन (ETC) र अक्सिडेटिभ फस्फोरिलेसन कहाँ हुन्छ?",
    options: ["माइटोकोन्ड्रियाको भित्री झिल्ली", "राइबोसोम", "लाइसोसोम", "जाइलम"],
    answerIndex: 0,
    explanation: "यूकेरियोटमा ETC प्रोटिन कम्प्लेक्सहरू माइटोकोन्ड्रियाको inner membrane मा अवस्थित हुन्छन्।"
  },
  {
    id: "bio-156",
    question: "कोशिका विभाजनको कुन चरणमा क्रोमोजोमहरू कोशिकाको मध्यरेखा (equator) मा लाइन लाग्छन्?",
    options: ["मेटाफेज (Metaphase)", "प्रोफेज", "एनाफेज", "टेलोफेज"],
    answerIndex: 0,
    explanation: "Metaphase मा क्रोमोजोमहरू metaphase plate मा पंक्तिबद्ध हुन्छन्।"
  },
  {
    id: "bio-157",
    question: "सिस्टर क्रोम्याटिडहरू छुट्टिएर विपरीत ध्रुवतर्फ तानिने चरण कुन हो?",
    options: ["एनाफेज (Anaphase)", "मेटाफेज", "इन्टरफेज", "प्रोफेज"],
    answerIndex: 0,
    explanation: "Anaphase मा स्पिन्डल तन्तुको खिचाइले सिस्टर क्रोम्याटिडहरू विपरीत ध्रुवतर्फ सर्छन्।"
  },
  {
    id: "bio-158",
    question: "DNA प्रतिकृति (replication) सुरु हुनुअघि DNA का दुई रज्जु (strands) छुट्याउने इन्जाइम के हो?",
    options: ["हेलिकेज (Helicase)", "लाइगेज", "पेप्सिन", "एमाइलेज"],
    answerIndex: 0,
    explanation: "DNA helicase ले बेस जोडीबीचको हाइड्रोजन बन्ध तोडेर replication fork खोल्न मद्दत गर्छ।"
  },
  {
    id: "bio-159",
    question: "ल्यागिङ स्ट्र्यान्डका ओकाजाकी खण्ड (Okazaki fragments) जोड्ने इन्जाइम कुन हो?",
    options: ["DNA लाइगेज (Ligase)", "क्लोरोफिल", "इन्सुलिन", "अल्भिओली"],
    answerIndex: 0,
    explanation: "DNA ligase ले DNA खण्डहरूबीच फस्फोडाइस्टर बन्ध जोडेर निरन्तर रज्जु बनाउँछ।"
  },
  {
    id: "bio-160",
    question: "प्रोटिन संश्लेषणमा एमाइनो एसिडलाई राइबोसोमसम्म ल्याउने RNA प्रकार कुन हो?",
    options: ["tRNA (ट्रान्सफर RNA)", "rRNA मात्र", "DNA प्लाज्मिड", "सेलुलोज"],
    answerIndex: 0,
    explanation: "tRNA को एन्टिकोडेनले mRNA कोडेन चिनी उपयुक्त amino acid राइबोसोममा ल्याउँछ।"
  },
  {
    id: "bio-161",
    question: "mRNA मा कतिवटा न्यूक्लियोटाइड मिलेर एक कोडेन (codon) बन्छ?",
    options: ["३", "१", "१०", "२०"],
    answerIndex: 0,
    explanation: "जेनेटिक कोडमा ३ वटा बेस मिलेर एक codon बन्छ।"
  },
  {
    id: "bio-162",
    question: "युकेरियोटिक pre-mRNA बाट हटाइने गैर-कोडिङ अनुक्रमलाई के भनिन्छ?",
    options: ["इन्ट्रोन (Intron)", "एक्सोन", "राइबोसोम", "जाइलम"],
    answerIndex: 0,
    explanation: "स्प्लाइसिङ प्रक्रियामा introns हटाइन्छन् र exons जोडिन्छन्।"
  },
  {
    id: "bio-163",
    question: "मटरको बिरुवामा हाइब्रिड सन्तानमा देखिने तर अर्कोमा लुक्ने गुणलाई मेन्डलले के भने?",
    options: ["प्रभावी (Dominant) र अप्रभावी (Recessive)", "म्युटेसन", "अस्मोसिस", "ट्रान्सपिरेशन"],
    answerIndex: 0,
    explanation: "हेटेरोजाइगस अवस्थामा अभिव्यक्त हुने गुण dominant र लुक्ने गुण recessive हुन्छ।"
  },
  {
    id: "bio-164",
    question: "मानवको सामान्य शारीरिक (somatic) कोशिकामा क्रोमोजोमको कुल सङ्ख्या कति हुन्छ?",
    options: ["४६ (२३ जोडी)", "२३ मात्र", "१००", "१२"],
    answerIndex: 0,
    explanation: "सामान्य मानव सोम्याटिक कोशिकामा ४६ क्रोमोजोम (२२ जोडी अटोसोम र १ जोडी सेक्स क्रोमोजोम) हुन्छन्।"
  },
  {
    id: "bio-165",
    question: "मानवमा महिलाको सामान्य सेक्स क्रोमोजोम जोडी कुन हो?",
    options: ["XX", "XY", "YY", "OO"],
    answerIndex: 0,
    explanation: "सामान्य मानव महिलामा XX र पुरुषमा XY सेक्स क्रोमोजोम जोडी हुन्छ।"
  },
  {
    id: "bio-166",
    question: "DNA अनुक्रममा अचानक हुने स्थायी परिवर्तनलाई के भनिन्छ?",
    options: ["उत्परिवर्तन (Mutation)", "वाष्पोत्सर्जन", "अल्बेडो", "डेल्टा"],
    answerIndex: 0,
    explanation: "आनुवंशिक पदार्थको अनुक्रममा आउने परिवर्तनलाई mutation भनिन्छ।"
  },
  {
    id: "bio-167",
    question: "समान पूर्वजबाट फरक कार्यका लागि विकसित अङ्गलाई के भनिन्छ?",
    options: ["समजात (Homologous) अङ्ग", "समवृत्ति अङ्ग", "मोरिन", "प्लेया"],
    answerIndex: 0,
    explanation: "साझा विकासवादी मूल भएका अङ्गहरू homologous structures हुन्।"
  },
  {
    id: "bio-168",
    question: "फरक मूल भए पनि समान कार्य गर्ने अङ्गलाई के भनिन्छ?",
    options: ["समवृत्ति (Analogous) अङ्ग", "होमोलोगस अङ्ग", "न्यूक्लियस", "जाइलम"],
    answerIndex: 0,
    explanation: "अभिसारी क्रमविकास (convergent evolution) बाट समान कामका लागि बनेका अङ्ग analogous हुन्छन्।"
  },
  {
    id: "bio-169",
    question: "जीवाश्म (fossils) को अध्ययन गर्ने विज्ञानलाई के भनिन्छ?",
    options: ["जीवाश्म विज्ञान (Paleontology)", "कार्टोग्राफी", "हाइड्रोलजी", "मेट्रोलोजी"],
    answerIndex: 0,
    explanation: "प्राचीन जीवनका जीवाश्म अध्ययन गर्ने शास्त्र paleontology हो।"
  },
  {
    id: "bio-170",
    question: "भाइरस (Virus) को मूल संरचनामा मुख्यतः के हुन्छ?",
    options: ["न्यूक्लिक एसिड (DNA वा RNA) र प्रोटिन कोट", "माइटोकोन्ड्रिया र सेल वाल", "जाइलम र फ्लोएम", "हड्डी र मांसपेशी"],
    answerIndex: 0,
    explanation: "भाइरस कोशिकाविहीन हुन्छ र यसमा DNA वा RNA आनुवंशिक पदार्थ तथा capsid प्रोटिन हुन्छ।"
  },
  {
    id: "bio-171",
    question: "ढुसी (Fungi) को कोशिका भित्तामा सामान्यतः कुन पोलिस्याकराइड पाइन्छ?",
    options: ["काइटिन (Chitin)", "सेलुलोज मात्र", "हेमोग्लोबिन", "इन्सुलिन"],
    answerIndex: 0,
    explanation: "ढुसीको कोशिका भित्तामा chitin प्रमुख संरचनात्मक बहुलकका रूपमा पाइन्छ।"
  },
  {
    id: "bio-172",
    question: "वनस्पति कोशिकाको भित्तामा प्रमुख संरचनात्मक फाइबर कुन हो?",
    options: ["सेलुलोज (Cellulose)", "काइटिन", "केराटिन", "मायोसिन"],
    answerIndex: 0,
    explanation: "वनस्पति कोशिका भित्ताको मुख्य घटक cellulose हो।"
  },
  {
    id: "bio-173",
    question: "बिरुवाको जरामा हुने राइजोबियम (Rhizobium) जीवाणुले मुख्यतः केमा मद्दत गर्छ?",
    options: ["नाइट्रोजन फिक्सेसन", "सूर्यग्रहण", "रगत जमाउने", "वायुचाप घटाउने"],
    answerIndex: 0,
    explanation: "कोसेबाली (legumes) को जराको गाँठमा रहने Rhizobium ले वायुमण्डलीय नाइट्रोजन स्थिर गर्न सघाउँछ।"
  },
  {
    id: "bio-174",
    question: "ढुसी र शैवाल/सायनोब्याक्टेरियाको सहजीवी संयोजन के हो?",
    options: ["लाइकेन (Lichen)", "मोरिन", "एटोल", "फियोर्ड"],
    answerIndex: 0,
    explanation: "Lichen फङ्गाई र प्रकाशसंश्लेषी photobiont बीचको सहजीवी रूप हो।"
  },
  {
    id: "bio-175",
    question: "मेरुदण्ड (backbone) भएका जनावरहरूलाई के भनिन्छ?",
    options: ["कशेरुकी (Vertebrates)", "अकशेरुकी", "ब्रायोफाइटा", "शैवाल"],
    answerIndex: 0,
    explanation: "मेरुदण्ड भएका प्राणीहरू vertebrates मा पर्छन्।"
  },
  {
    id: "bio-176",
    question: "कीरा, माकुरा र क्रस्टासियन कुन सङ्घ (phylum) मा पर्छन्?",
    options: ["आर्थ्रोपोडा (Arthropoda)", "मोलुस्का", "एनेलिडा", "पोरीफेरा"],
    answerIndex: 0,
    explanation: "जोडिएका उपाङ्ग र काइटिनयुक्त बाह्य कङ्काल भएका प्राणी Arthropoda मा पर्छन्।"
  },
  {
    id: "bio-177",
    question: "उभयचर (Amphibians) को एक विशिष्ट विशेषता के हो?",
    options: ["जल र स्थल दुवै वातावरण अनुकूल जीवन", "पखेटा उडान मात्र", "बिरुवाको पात", "ज्वालामुखी बास"],
    answerIndex: 0,
    explanation: "भ्यागुता जस्ता amphibians को जीवनचक्र प्रायः पानी र जमिन दुवैसँग जोडिन्छ।"
  },
  {
    id: "bio-178",
    question: "स्तनधारी (Mammals) को विशिष्ट पहिचानमध्ये कुन पर्छ?",
    options: ["स्तन ग्रन्थि (mammary glands) र शरीरमा रौँ", "क्लोरोफिल", "गिल्स मात्र", "सेलुलोज भित्ता"],
    answerIndex: 0,
    explanation: "स्तन ग्रन्थिबाट दूध खुवाउने र सामान्यतः रौँ/कपाल हुनु स्तनधारीको विशेषता हो।"
  },
  {
    id: "bio-179",
    question: "कङ्काल मांसपेशी (skeletal muscle) को सङ्कुचनमा मुख्य प्रोटिन कुन हुन्?",
    options: ["एक्टिन (Actin) र मायोसिन (Myosin)", "हेमोग्लोबिन र क्लोरोफिल", "अल्बुमिन र सुक्रोज", "सेलुलोज र लिग्निन"],
    answerIndex: 0,
    explanation: "Actin र myosin फिलामेन्टको स्लाइडिङ अन्तरक्रियाबाट मांसपेशी सङ्कुचित हुन्छ।"
  },
  {
    id: "bio-180",
    question: "मानव शरीरको सबैभन्दा ठूलो आन्तरिक ग्रन्थि (organ/gland) कुन हो?",
    options: ["कलेजो (Liver)", "थाइरोइड", "पिट्युटरी", "एड्रेनल"],
    answerIndex: 0,
    explanation: "कलेजो (liver) मानव शरीरको सबैभन्दा ठूलो आन्तरिक ग्रन्थि/अङ्गमध्ये एक हो जसले पित्त (bile) र अनेक उपापचय कार्य गर्छ।"
  },
  {
    id: "bio-181",
    question: "पित्त (Bile) कहाँ बन्छ र कहाँ अस्थायी रूपमा भण्डार हुन्छ?",
    options: ["कलेजोमा बन्छ, पित्ताशयमा भण्डार हुन्छ", "फोक्सोमा बन्छ", "मृगौलामा बन्छ", "मुटुमा बन्छ"],
    answerIndex: 0,
    explanation: "Bile कलेजोमा उत्पादन भई gallbladder मा भण्डार हुन्छ र बोसो पाचनमा सघाउँछ।"
  },
  {
    id: "bio-182",
    question: "आमाशय (Stomach) मा प्रोटिन पचाउन सघाउने प्रमुख इन्जाइम कुन हो?",
    options: ["पेप्सिन (Pepsin)", "एमाइलेज", "लाइगेज", "क्लोरोफिल"],
    answerIndex: 0,
    explanation: "अम्लीय वातावरणमा pepsin ले प्रोटिनलाई साना पेप्टाइडमा टुक्र्याउन मद्दत गर्छ।"
  },
  {
    id: "bio-183",
    question: "मानव रक्तचाप (blood pressure) मा 'सिस्टोलिक' (systolic) चाप के जनाउँछ?",
    options: ["मुटु सङ्कुचित हुँदाको चाप", "मुटु विश्रामको चाप", "श्वास दर", "मृगौला आकार"],
    answerIndex: 0,
    explanation: "निलय सङ्कुचन (systole) हुँदा धमनीमा पर्ने उच्च चाप systolic pressure हो।"
  },
  {
    id: "bio-184",
    question: "मुटुको प्राकृतिक पेसमेकर (pacemaker) भनेर कुन संरचनालाई चिनिन्छ?",
    options: ["SA नोड (Sinoatrial node)", "अल्भिओलस", "नेफ्रोन", "भिल्ली"],
    answerIndex: 0,
    explanation: "SA node ले नियमित विद्युतीय आवेग उत्पन्न गरी मुटुको धड्कनको लय सुरु गर्छ।"
  },
  {
    id: "bio-185",
    question: "मानव आँखाको कुन भागमा प्रकाश संवेदनशील कोशिका (rods र cones) हुन्छन्?",
    options: ["रेटिना (Retina)", "इयरड्रम", "नाखको प्वाल", "जिब्रो"],
    answerIndex: 0,
    explanation: "आँखाको पछाडिको retina मा rods र cones प्रकाश ग्रहण गर्छन्।"
  },
  {
    id: "bio-186",
    question: "कम प्रकाश वा रातिको दृष्टिमा संवेदनशील रेटिना कोशिका कुन हो?",
    options: ["रड कोशिका (Rods)", "कोन कोशिका", "प्लेटलेट्स", "नेफ्रोन"],
    answerIndex: 0,
    explanation: "Rods कम उज्यालोमा संवेदनशील हुन्छन्, जबकि cones रङ र स्पष्टतासँग जोडिन्छन्।"
  },
  {
    id: "bio-187",
    question: "भित्री कानको कुन अङ्गले ध्वनि कम्पनलाई स्नायु सङ्केतमा रूपान्तरण गर्छ?",
    options: ["कोक्लिया (Cochlea)", "रेटिना", "स्टोमाटा", "जाइलम"],
    answerIndex: 0,
    explanation: "Cochlea भित्रका हेयर कोशिकाहरूले ध्वनि कम्पनलाई श्रवण स्नायु सङ्केतमा बदल्छन्।"
  },
  {
    id: "bio-188",
    question: "शरीरको सन्तुलन (equilibrium) सँग भित्री कानको कुन भाग मुख्यतः जोडिन्छ?",
    options: ["सेमिसर्कुलर क्यानल / भेस्टिबुलर", "कोक्लिया मात्र", "पुतली", "भिल्ली"],
    answerIndex: 0,
    explanation: "Vestibular प्रणाली र semicircular canals ले टाउकोको गति र सन्तुलन अनुभूतिमा सघाउँछन्।"
  },
  {
    id: "bio-189",
    question: "शरीरको आन्तरिक वातावरण सन्तुलित राख्ने प्रक्रियालाई के भनिन्छ?",
    options: ["होमियोस्टासिस (Homeostasis)", "सबडक्सन", "अल्बेडो", "डेल्टा"],
    answerIndex: 0,
    explanation: "तापक्रम, pH र ग्लुकोज जस्ता आन्तरिक अवस्था सन्तुलित राख्ने प्रक्रिया homeostasis हो।"
  },
  {
    id: "bio-190",
    question: "अन्जानमा हुने छिटो स्वचालित प्रतिक्रिया (जस्तै तातो छुँदा हात तान्नु) के हो?",
    options: ["रिफ्लेक्स एक्सन (Reflex action)", "मियोसिस", "ट्रान्सपिरेशन", "मोरिन"],
    answerIndex: 0,
    explanation: "बाह्य उत्तेजनामा छिटो हुने स्वचालित स्नायु प्रतिक्रिया reflex action हो।"
  },
  {
    id: "bio-191",
    question: "बिरुवामा फल पाक्ने वा पात झर्ने प्रक्रियासँग कुन वनस्पति हार्मोन जोडिन्छ?",
    options: ["इथाइलिन (Ethylene)", "इन्सुलिन", "थाइरोक्सिन", "एड्रेनालिन"],
    answerIndex: 0,
    explanation: "Ethylene एक ग्यासयुक्त वनस्पति हार्मोन हो जो फल पाक्ने र senescence/abscission सँग सम्बन्धित छ।"
  },
  {
    id: "bio-192",
    question: "बिरुवामा प्रकाशतिर मोड्ने (phototropism) वृद्धिमा कुन हार्मोन भूमिका खेल्छ?",
    options: ["अक्सिन (Auxin)", "इन्सुलिन", "एड्रेनालिन", "पेप्सिन"],
    answerIndex: 0,
    explanation: "Auxin ले कोष लम्बाइ र वृद्धि नियमन गर्दै phototropism तथा tropic वृद्धिमा सघाउँछ।"
  },
  {
    id: "bio-193",
    question: "जीवित प्राणीमा कार्बन, हाइड्रोजन, अक्सिजन, नाइट्रोजनसँगै जैविक अणुमा के पाइन्छ?",
    options: ["फस्फोरस र सल्फर", "सुन र चाँदी मात्र", "पारा मात्र", "रेडन मात्र"],
    answerIndex: 0,
    explanation: "न्यूक्लिक एसिड/ATP मा phosphorus र कतिपय एमाइनो एसिड/प्रोटिनमा sulfur पाइन्छ।"
  },
  {
    id: "bio-194",
    question: "प्रोटिनका आधारभूत एकाइ (monomers) के हुन्?",
    options: ["एमाइनो एसिड (Amino acids)", "मोनोस्याकराइड मात्र", "फ्याटी एसिड मात्र", "न्यूक्लियोटाइड मात्र"],
    answerIndex: 0,
    explanation: "पेप्टाइड बन्धबाट जोडिएका amino acids बाट प्रोटिन बन्छ।"
  },
  {
    id: "bio-195",
    question: "स्टार्च, ग्लाइकोजेन र सेलुलोज कस्ता जैविक अणु हुन्?",
    options: ["पोलिस्याकराइड (Polysaccharides)", "लिपिड", "हार्मोन", "भिटामिन"],
    answerIndex: 0,
    explanation: "यी सबै शर्करा एकाइहरू जोडिएर बनेका polysaccharides हुन्।"
  },
  {
    id: "bio-196",
    question: "जीवको समुदायमा सङ्ख्या वा प्रभावको आधारमा असाधारण भूमिका खेल्ने प्रजाति के हो?",
    options: ["किस्टोन प्रजाति (Keystone)", "मरुभूमि", "गर्ज", "एटोल"],
    answerIndex: 0,
    explanation: "आफ्नो सङ्ख्याभन्दा बढी पारिस्थितिक प्रभाव पार्ने प्रजातिलाई keystone species भनिन्छ।"
  },
  {
    id: "bio-197",
    question: "वातावरणमा प्रजातिले ओगट्ने भूमिका र स्रोत प्रयोगको दायरा के हो?",
    options: ["निक (Ecological niche)", "अक्षांश", "आइसोबार", "कन्टुर"],
    answerIndex: 0,
    explanation: "पारिस्थितिक प्रणालीमा जीवको स्थान, स्रोत र अन्तरक्रियात्मक भूमिकालाई niche भनिन्छ।"
  },
  {
    id: "bio-198",
    question: "दिएको वातावरणले धान्न सक्ने अधिकतम जनसङ्ख्या आकार के हो?",
    options: ["क्यारिङ क्यापासिटी (K)", "अल्बेडो", "पेरिजी", "इक्वेटर"],
    answerIndex: 0,
    explanation: "स्रोत सीमितताबीच वातावरणले दिगो रूपमा धान्न सक्ने जनसङ्ख्या सीमा carrying capacity (K) हो।"
  },
  {
    id: "bio-199",
    question: "DNA खण्डलाई प्रयोगशालामा छिटो प्रतिलिपि (amplify) गर्ने प्रविधि के हो?",
    options: ["PCR (पोलिमरेज चेन रिएक्सन)", "ECG", "SONAR", "BAROMETER"],
    answerIndex: 0,
    explanation: "Polymerase Chain Reaction (PCR) ले लक्षित DNA अनुक्रमलाई छिटो गुणात्मक रूपमा बढाउँछ।"
  },
  {
    id: "bio-200",
    question: "विशिष्ट DNA अनुक्रममा जीनोम सम्पादन गर्न प्रयोग हुने चर्चित प्रणाली कुन हो?",
    options: ["CRISPR-Cas9", "GPS", "LIGO", "RAIN GAUGE"],
    answerIndex: 0,
    explanation: "CRISPR-Cas9 ले गाइड RNA को सहायताले लक्षित DNA स्थान पहिचान र सम्पादन गर्न सघाउँछ।"
  }
];
