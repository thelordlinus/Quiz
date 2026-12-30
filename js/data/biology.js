/**
 * 100 unique higher-education questions for Biology.
 * Style: Bilingual English-Nepali mix with natural English biological terms.
 */
export const questions = [
{
    id: "bio-001",
    question: "युक्यारियोटिक कोशिका (eukaryotic cell) मा माइटोकोन्ड्रिया (mitochondria) को मुख्य काम के हो?",
    options: ["प्रकाश संश्लेषण", "DNA भण्डारण", "ATP उत्पादन र श्वसन", "प्रोटीन पाचन"],
    answerIndex: 2,
    explanation: "माइटोकोन्ड्रिया (mitochondria) मा TCA cycle र oxidative phosphorylation बाट ATP बन्छ।"
  },
  {
    id: "bio-002",
    question: "क्लोरोप्लास्ट (chloroplast) मा light-dependent reactions र Calvin cycle कहाँ हुन्छन्?",
    options: ["दुवै माइटोकोन्ड्रियामा", "थाइलाकोइड र स्ट्रोमामा", "दुवै न्यूक्लियसमा", "कोशिका भित्तामा"],
    answerIndex: 1,
    explanation: "Light reactions थाइलाकोइड (thylakoid) मा र Calvin cycle स्ट्रोमा (stroma) मा हुन्छ।"
  },
  {
    id: "bio-003",
    question: "प्रोक्यारियोटिक (prokaryotic) र युक्यारियोटिक कोशिकाको मुख्य भिन्नता के हो?",
    options: ["राइबोसोम नहुनु", "कोशिका झिल्ली नहुनु", "एककोशिकीय बिरुवा हुनु", "झिल्लीयुक्त न्यूक्लियस नहुनु"],
    answerIndex: 3,
    explanation: "प्रोक्यारियोटिक (prokaryotic) कोशिकामा झिल्लीयुक्त न्यूक्लियस (nucleus) र organelles हुँदैनन्।"
  },
  {
    id: "bio-004",
    question: "फस्फोलिपिड बाइलेयर (phospholipid bilayer) को amphipathic गुणले के गर्छ?",
    options: ["बाइलेयर संरचना बनाउँछ", "सेलुलोजमा बदलिन्छ", "झिल्लीलाई स्थिर बनाउँछ", "पानीमा पूर्ण घुलिन्छ"],
    answerIndex: 0,
    explanation: "Hydrophilic टाउको र hydrophobic पुच्छरले बाइलेयर (bilayer) र छनौटपूर्ण पारगम्यता दिन्छ।"
  },
  {
    id: "bio-005",
    question: "Na+/K+-ATPase पम्पको एक ATP चक्रमा कति आयन (ions) ओसारिन्छन्?",
    options: ["३ K+ बाहिर, २ Na+ भित्र", "केवल पानी मात्र", "३ Na+ बाहिर, २ K+ भित्र", "ऊर्जाबिना २ Na+ भित्र"],
    answerIndex: 2,
    explanation: "Na+/K+-ATPase ले ATP खर्च गरी ३ Na+ बाहिर र २ K+ भित्र पठाउँछ।"
  },
  {
    id: "bio-006",
    question: "Hypertonic घोलमा राखेको जनावरको कोशिका (animal cell) मा के हुन्छ?",
    options: ["फुलेर फुट्छ", "पानी बाहिर गई खुम्चिन्छ", "कुनै असर पर्दैन", "कोशिका भित्ता बन्छ"],
    answerIndex: 1,
    explanation: "Osmosis बाट पानी बाहिर निस्कँदा कोशिका खुम्चिन्छ (crenation)।"
  },
  {
    id: "bio-007",
    question: "DNA को semiconservative प्रतिकृति (replication) प्रमाणित गर्ने वैज्ञानिक को हुन्?",
    options: ["मेन्डेल र मोर्गन", "डार्विन र वालेस", "फ्लेमिङ र फ्लोरे", "मेसेल्सन र स्टाल"],
    answerIndex: 3,
    explanation: "Meselson र Stahl (1958) ले 15N र 14N प्रयोगबाट semiconservative replication प्रमाणित गरे।"
  },
  {
    id: "bio-008",
    question: "DNA polymerase ले नयाँ रेशा (strand) कुन दिशामा बनाउँछ?",
    options: ["5' -> 3' दिशामा", "3' -> 5' दिशामा", "RNA टेम्प्लेटबिना", "अनियमित क्रममा"],
    answerIndex: 0,
    explanation: "नयाँ रेशा 5' -> 3' दिशामा बन्छ र lagging strand मा Okazaki fragments बन्छन्।"
  },
  {
    id: "bio-009",
    question: "Transcription र translation बीच मुख्य भिन्नता के हो?",
    options: ["दुवै लाइसोसोममा हुन्छन्", "प्रोटीनबाट DNA बन्छ", "DNA बाट RNA र RNA बाट प्रोटीन", "ग्लुकोज संश्लेषण हुन्छ"],
    answerIndex: 2,
    explanation: "Transcription मा DNA बाट RNA र translation मा mRNA बाट प्रोटीन बन्छ।"
  },
  {
    id: "bio-010",
    question: "जेनेटिक कोड (genetic code) को degenerate गुणले के जनाउँछ?",
    options: ["एक कोडनले ५० amino acid", "एउटै amino acid का धेरै codons", "सबै stop codon मेथिओनाइन", "DNA मा uracil हुनु"],
    answerIndex: 1,
    explanation: "एउटै amino acid एकभन्दा बढी codons बाट कोडिङ हुन सक्नु degenerate गुण हो।"
  },
  {
    id: "bio-011",
    question: "प्री-mRNA (pre-mRNA) splicing मा के हटाइन्छ?",
    options: ["Exons मात्र", "राइबोसोम", "हिस्टोन प्रोटीन", "Introns हटाइन्छन्"],
    answerIndex: 3,
    explanation: "Splicing मा non-coding introns हटाइ coding exons जोडिन्छन्।"
  },
  {
    id: "bio-012",
    question: "E. coli को lac operon मा lactose हुँदा के हुन्छ?",
    options: ["Repressor हटी transcription हुन्छ", "मेटाबोलिज्म सधैँ बन्द हुन्छ", "ग्लुकोज धेरै हुँदा मात्र चल्छ", "DNA टुक्रिँदै जान्छ"],
    answerIndex: 0,
    explanation: "Allolactose ले repressor सँग जोडिँदा operator खुल्छ र transcription सुरु हुन्छ।"
  },
  {
    id: "bio-013",
    question: "Mitosis र meiosis बीच क्रोमोजोम (chromosome) सङ्ख्याको नतिजा के हो?",
    options: ["दुवैमा ८ ह्याप्लोइड कोशिका", "Mitosis diploid, meiosis haploid", "Meiosis diploid, mitosis आधा", "क्रोमोजोम विभाजन हुँदैन"],
    answerIndex: 1,
    explanation: "Mitosis ले 2n र meiosis ले n क्रोमोजोम भएका कोशिका बनाउँछ।"
  },
  {
    id: "bio-014",
    question: "Meiosis I को Prophase I मा crossing over ले के गर्छ?",
    options: ["माइटोकोन्ड्रिया दोब्बर बनाउँछ", "झिल्ली नष्ट गर्छ", "निषेचन रोक्छ", "Allele संयोजन फेरबदल गर्छ"],
    answerIndex: 3,
    explanation: "Crossing over मा homologous chromosomes बीच खण्ड साटिँदा नयाँ विविधता बन्छ।"
  },
  {
    id: "bio-015",
    question: "Monohybrid cross (Aa x Aa) मा पूर्ण प्रभुत्व हुँदा F2 phenotype अनुपात कति हुन्छ?",
    options: ["1 : 3 सधैँ", "9 : 3 : 3 : 1", "3 : 1 अनुपात", "100% aa मात्र"],
    answerIndex: 2,
    explanation: "पूर्ण प्रभुत्वमा F2 phenotype अनुपात 3 dominant : 1 recessive हुन्छ।"
  },
  {
    id: "bio-016",
    question: "Codominance र incomplete dominance बीच के फरक छ?",
    options: ["दुवै allele स्पष्ट vs मिश्रित रूप", "अप्रभावी allele सधैँ लुक्छ", "भाइरसमा मात्र हुन्छ", "क्रोमोजोम १०० हुन्छ"],
    answerIndex: 0,
    explanation: "Codominance मा दुवै allele देखिन्छन्; incomplete dominance मा मध्यवर्ती रूप देखिन्छ।"
  },
  {
    id: "bio-017",
    question: "X-linked recessive गुण पुरुषमा किन छिटो देखिन्छ?",
    options: ["तीनवटा Y क्रोमोजोम भएकाले", "X क्रोमोजोममा जीन नहुने भएकाले", "महिलामा X नहुने भएकाले", "एउटै X (hemizygous) भएकाले"],
    answerIndex: 3,
    explanation: "XY पुरुषमा एउटै X allele हुँदा अर्को X ले त्यसलाई छोप्न सक्दैन।"
  },
  {
    id: "bio-018",
    question: "Hardy–Weinberg सन्तुलनमा allele आवृत्ति स्थिर रहन के चाहिन्छ?",
    options: ["तीव्र प्राकृतिक छनोट", "Mutation, drift, selection नहुनु", "हरेक पुस्तामा उच्च mutation", "अत्यधिक बसाइँसराइ"],
    answerIndex: 1,
    explanation: "Mutation, drift, migration र selection नहुँदा allele आवृत्ति स्थिर रहन्छ।"
  },
  {
    id: "bio-019",
    question: "Genetic drift र natural selection बीच मुख्य भिन्नता के हो?",
    options: ["दुवै प्रयोगशालामा मात्र हुन्छन्", "आवृत्ति फेरबदल नै हुँदैन", "संयोगजन्य प्रभाव vs अनुकूलन छनोट", "Drift सधैँ सचेत छनोट हो"],
    answerIndex: 2,
    explanation: "Genetic drift संयोग (chance) मा आधारित हुन्छ भने natural selection fitness सँग जोडिएको हुन्छ।"
  },
  {
    id: "bio-020",
    question: "Homologous र analogous संरचना बीच के भिन्नता छ?",
    options: ["समान पुर्खा vs समान कार्य", "DNA सधैँ समान हुन्छ", "चराको दाँत मात्र जनाउँछ", "विकासवादमा पढिँदैन"],
    answerIndex: 0,
    explanation: "Homologous ले साझा पुर्खा र analogous ले convergent evolution बाट समान कार्य जनाउँछ।"
  },
  {
    id: "bio-021",
    question: "जीवनका तीन domains मा कुन पर्दैन?",
    options: ["Bacteria", "Archaea", "Eukarya", "Viruses"],
    answerIndex: 3,
    explanation: "तीन domains मा Bacteria, Archaea र Eukarya पर्छन्; viruses कोशीय जीव होइनन्।"
  },
  {
    id: "bio-022",
    question: "Viruses कोशीय जीवभन्दा किन फरक मानिन्छन्?",
    options: ["बोटबिरुवा जस्ता भएकाले", "आफ्नै कोशीय मेटाबोलिज्म नहुने भएकाले", "अगार प्लेटमा आफैँ बढ्ने भएकाले", "सच्चा न्यूक्लियस भएकाले"],
    answerIndex: 1,
    explanation: "Viruses लाई गुणन (replication) गर्न होस्ट कोशिका (host cell) चाहिन्छ।"
  },
  {
    id: "bio-023",
    question: "बिरुवामा xylem र phloem को मुख्य काम के हो?",
    options: ["दुवैले अक्सिजन लैजान्छन्", "अँगेरी बिरुवामा हुँदैनन्", "Xylem ले पानी र phloem ले खाना", "Phloem ले पानी र xylem ले खाना"],
    answerIndex: 2,
    explanation: "Xylem ले जराबाट पानी/खनिज माथि लैजान्छ; phloem ले पोषक तत्व ओसार्छ।"
  },
  {
    id: "bio-024",
    question: "बिरुवामा stomata खुल्ने र बन्द हुने प्रक्रियामा केको भूमिका हुन्छ?",
    options: ["प्रकाश, CO2, पानी र ABA", "सधैँ बन्द रहन्छ", "सुख्खा हुँदा सधैँ खुल्छ", "रगत पम्प गर्छ"],
    answerIndex: 0,
    explanation: "Guard cells को turgor pressure ले प्रकाश, पानी र हर्मोन अनुसार stomata नियन्त्रण गर्छ।"
  },
  {
    id: "bio-025",
    question: "मानव मुटुको दायाँ र बायाँ भागको रक्तसञ्चार कस्तो हुन्छ?",
    options: ["बायाँले फोक्सो, दायाँले शरीर", "दायाँले फोक्सो र बायाँले शरीर", "दुवैमा रगत मिसिन्छ", "Aorta बाट vena cava मा जान्छ"],
    answerIndex: 1,
    explanation: "दायाँ भागले अक्सिजनरहित रगत फोक्सोमा र बायाँले अक्सिजनयुक्त रगत शरीरमा पठाउँछ।"
  },
  {
    id: "bio-026",
    question: "Arteries र veins बीच सामान्य संरचनागत भिन्नता के हो?",
    options: ["Veins मा २०० psi चाप हुन्छ", "सबै artery मा अक्सिजनरहित रगत", "Capillaries १० सेमी मोटा हुन्छन्", "Artery मोटो भित्ता, vein मा valves"],
    answerIndex: 3,
    explanation: "Arteries ले रगत मुटुबाट टाढा लैजान्छन्; veins ले फर्काउँछन् र प्रायः valves हुन्छन्।"
  },
  {
    id: "bio-027",
    question: "रातो रक्तकोशिका (RBC) को hemoglobin को मुख्य काम के हो?",
    options: ["स्टार्च पचाउने", "अक्सिजन (O2) बोक्ने र छोड्ने", "एन्टिबडी बनाउने", "हड्डी कडा बनाउने"],
    answerIndex: 1,
    explanation: "Hemoglobin को heme समूहले फोक्सोमा O2 बाँध्छ र तन्तुमा छोड्छ।"
  },
  {
    id: "bio-028",
    question: "मृगौलाको nephron मा रगत छान्ने (filtration) काम कहाँ सुरु हुन्छ?",
    options: ["Glomerulus मा", "मूत्राशयको भित्तामा", "पित्तथलीमा", "श्वासनलीमा"],
    answerIndex: 0,
    explanation: "Glomerulus बाट Bowman's capsule मा ultrafiltration सुरु हुन्छ।"
  },
  {
    id: "bio-029",
    question: "Neuron को action potential मा depolarization कसरी हुन्छ?",
    options: ["Cl- भित्र पसेर", "Na+ च्यानल खुली Na+ भित्र पसेर", "सबै च्यानल बन्द भएर", "कोशिका दुई भागमा बाँडिएर"],
    answerIndex: 1,
    explanation: "Voltage-gated Na+ च्यानल खुलेपछि Na+ भित्र पस्दा depolarization हुन्छ।"
  },
  {
    id: "bio-030",
    question: "Synaptic transmission मा neurotransmitters कहाँ निस्किन्छन्?",
    options: ["खुट्टाको रगतमा", "कलेजोको न्यूक्लियसमा", "Synaptic cleft मा", "पसिना ग्रन्थिबाट बाहिर"],
    answerIndex: 2,
    explanation: "Axon terminal बाट neurotransmitters निस्केर synaptic cleft पार गर्दै receptors मा जोडिन्छन्।"
  },
  {
    id: "bio-031",
    question: "प्यान्क्रियाज (pancreas) का insulin र glucagon हर्मोनले के गर्छन्?",
    options: ["दुवैले रगतमा चिनी बढाउँछन्", "रगतको ग्लुकोज सन्तुलन राख्छन्", "प्रोटीन र बोसो पचाउँछन्", "रगतको चिनीसँग सम्बन्ध छैन"],
    answerIndex: 1,
    explanation: "Insulin ले रगतको ग्लुकोज घटाउँछ भने glucagon ले बढाउँछ।"
  },
  {
    id: "bio-032",
    question: "Innate immunity र adaptive immunity बीच मुख्य भिन्नता के हो?",
    options: ["Adaptive मा स्मृति हुँदैन", "Innate खोपमा मात्र हुन्छ", "दुवै एउटै प्रोटीन हुन्", "गैर-विशिष्ट vs विशिष्ट र स्मृतियुक्त"],
    answerIndex: 3,
    explanation: "Adaptive immunity ले विशिष्ट antigen चिन्छ र memory cells मार्फत स्मृति राख्छ।"
  },
  {
    id: "bio-033",
    question: "Trophic level मा ऊर्जा स्थानान्तरणको सामान्य अनुमान (~10% नियम) के हो?",
    options: ["१००% ऊर्जा सर्छ", "माथि जाँदा १० गुना बढ्छ", "करिब ~10% मात्र सर्छ", "उत्पादकभन्दा सिकारी धेरै भारी"],
    answerIndex: 2,
    explanation: "श्वसन, ताप र अपशिष्टका कारण करिब ~10% ऊर्जा मात्र अर्को trophic level मा पुग्छ।"
  },
  {
    id: "bio-034",
    question: "Primary producers र decomposers को पारिस्थितिक भूमिका के हो?",
    options: ["दुवैले बाघ मात्र खान्छन्", "खाना बनाउने र पोषक तत्व फर्काउने", "Decomposers ले प्रकाश संश्लेषण गर्छन्", "पोषक चक्रमा भूमिका हुँदैन"],
    answerIndex: 1,
    explanation: "Producers ले जैविक पदार्थ बनाउँछन्; decomposers ले कुहाएर पोषक तत्व फर्काउँछन्।"
  },
  {
    id: "bio-035",
    question: "Primary र secondary succession को सुरुवात कसरी फरक हुन्छ?",
    options: ["Secondary चट्टानबाट सुरु हुन्छ", "३ मिनेटमा जङ्गल बन्छ", "माटोबिना vs माटो बाँकी रहँदा", "सूक्ष्मजीव संलग्न हुँदैनन्"],
    answerIndex: 2,
    explanation: "Primary succession खाली सतहमा र secondary succession माटो बाँकी रहेको ठाउँमा सुरु हुन्छ।"
  },
  {
    id: "bio-036",
    question: "Mutualism, commensalism र parasitism को असर क्रमशः कस्तो हुन्छ?",
    options: ["+/+, +/0 र +/-", "+/+ र -/- मात्र", "दुवै तुरुन्त मर्छन्", "समान प्रतिस्पर्धा मात्र"],
    answerIndex: 0,
    explanation: "Mutualism (+/+), commensalism (+/0) र parasitism (+/-) अन्तरक्रिया जनाउँछन्।"
  },
  {
    id: "bio-037",
    question: "Enzymes ले रासायनिक प्रतिक्रियामा के प्रभाव पार्छन्?",
    options: ["Activation energy अनन्त बनाउँछन्", "Delta G उल्ट्याउँछन्", "१,०००°C मा मात्र काम गर्छन्", "Activation energy घटाउँछन्"],
    answerIndex: 3,
    explanation: "Enzymes ले activation energy घटाएर प्रतिक्रिया छिटो गराउँछन्; Delta G बदलिँदैन।"
  },
  {
    id: "bio-038",
    question: "Competitive र non-competitive inhibition बीच के फरक छ?",
    options: ["दुवैले DNA नष्ट गर्छन्", "Active site प्रतिस्पर्धा vs अन्यत्र बन्धन", "दुवैले कोशिका मार्छन्", "कुनै असर पर्दैन"],
    answerIndex: 1,
    explanation: "Competitive inhibitor ले active site मा प्रतिस्पर्धा गर्छ; non-competitive ले अन्यत्र जोडिन्छ।"
  },
  {
    id: "bio-039",
    question: "Glycolysis कहाँ हुन्छ र ग्लुकोजबाट कति net ATP बन्छ?",
    options: ["न्यूक्लियसमा र १०० ATP", "कोशिका भित्तामा र प्रकाश चाहिन्छ", "Cytoplasm मा र net 2 ATP", "२० ATP खर्च हुन्छ"],
    answerIndex: 2,
    explanation: "Glycolysis cytoplasm मा हुन्छ र १ ग्लुकोजबाट २ pyruvate, net 2 ATP र 2 NADH बन्छ।"
  },
  {
    id: "bio-040",
    question: "Fermentation को मुख्य जैविक उद्देश्य के हो?",
    options: ["NAD+ पुनः उत्पादन गर्नु", "सेलुलोज भित्ता बनाउनु", "CO2 बाट अक्सिजन बनाउनु", "DNA लाई RNA मा फेर्नु"],
    answerIndex: 0,
    explanation: "अक्सिजन नहुँदा NAD+ पुनः बनाएर glycolysis निरन्तर चलाउन fermentation हुन्छ।"
  },
  {
    id: "bio-041",
    question: "DNA र RNA को चिनी (sugar) र नाइट्रोजन क्षार (base) मा के फरक छ?",
    options: ["दुवैमा एउटै चिनी र base हुन्छन्", "Deoxyribose/T vs ribose/U", "RNA मा deoxyribose र T हुन्छ", "DNA amino acid र RNA fatty acid"],
    answerIndex: 1,
    explanation: "DNA मा deoxyribose र thymine (T) तथा RNA मा ribose र uracil (U) हुन्छन्।"
  },
  {
    id: "bio-042",
    question: "Chargaff's rules (%A ≈ %T, %G ≈ %C) ले के देखाउँछ?",
    options: ["A सँग G र T सँग C जोडिन्छ", "२० वटै amino acid बराबर हुन्छन्", "Purine र pyrimidine जोडिँदैनन्", "A=T र G=C पूरक जोडी"],
    answerIndex: 3,
    explanation: "Double-stranded DNA मा A सँग T र G सँग C पूरक रूपमा जोडिन्छन्।"
  },
  {
    id: "bio-043",
    question: "PCR का तीन मुख्य चरण कुन कुन हुन्?",
    options: ["Transcription, translation, apoptosis", "Osmosis, diffusion, exocytosis", "Denaturation, annealing, extension", "Photosynthesis, glycolysis, transpiration"],
    answerIndex: 2,
    explanation: "PCR मा तापक्रम चक्र अनुसार denaturation, primer annealing र extension हुन्छ।"
  },
  {
    id: "bio-044",
    question: "Restriction endonucleases क्लोनिङमा किन उपयोगी छन्?",
    options: ["विशिष्ट DNA क्रम काट्न", "स्टार्चबाट सिधै इन्सुलिन बनाउन", "क्याल्सियम आयन पम्प गर्न", "रगतमा अक्सिजन बोक्न"],
    answerIndex: 0,
    explanation: "Restriction enzymes ले खास DNA sequences काटेर recombinant DNA बनाउन सघाउँछन्।"
  },
  {
    id: "bio-045",
    question: "Antibiotics किन भाइरस विरुद्ध प्रभावकारी हुँदैनन्?",
    options: ["खोपले ब्याक्टेरिया मात्र मार्छ", "भाइरसमा ब्याक्टेरियाका लक्ष्य हुँदैनन्", "बिरुवा र च्याउमा मात्र चल्छ", "भाइरसमा peptidoglycan हुन्छ"],
    answerIndex: 1,
    explanation: "Antibiotics ले ब्याक्टेरियाको संरचना/प्रक्रिया लक्षित गर्छन्; भाइरस होस्ट कोशिकाभित्र गुणन गर्छन्।"
  },
  {
    id: "bio-046",
    question: "बिरुवाको कुन हर्मोन फल पाक्ने प्रक्रियासँग नजिकबाट जोडिन्छ?",
    options: ["Insulin", "Adrenaline", "Melatonin", "Ethylene"],
    answerIndex: 3,
    explanation: "Ethylene ग्यासिय हर्मोन हो जसले फल पाक्ने र पात/फल झर्ने प्रक्रियामा भूमिका खेल्छ।"
  },
{
    id: "bio-047",
    question: "पाचन प्रणालीमा pepsin र amylase ले कुन macromolecules टुक्र्याउँछन्?",
    options: ["Cellulose र DNA", "Saturated fats मात्र", "Protein र starch", "पाचन नलीमा काम गर्दैनन्"],
    answerIndex: 2,
    explanation: "Pepsin ले gastric रसको अम्लीय वातावरणमा protein र amylase ले starch टुक्र्याउँछ।"
  },
  {
    id: "bio-048",
    question: "फोक्सोका alveoli ग्यास आदानप्रदानमा किन अत्यन्त प्रभावकारी हुन्छन्?",
    options: ["१० सेमी मोटो हड्डी भित्ता", "ठूलो सतह, पातलो भित्ता र रगत", "हावाको सट्टा मैन भरिएको", "Femur हड्डीभित्र रहने"],
    answerIndex: 1,
    explanation: "धेरै alveoli को ठूलो क्षेत्रफल, पातलो झिल्ली र capillary सञ्जालले diffusion छिटो बनाउँछ।"
  },
  {
    id: "bio-049",
    question: "कङ्काल मांसपेशी (skeletal muscle) को sarcomere खुम्चँदा कुन दुई मुख्य proteins सक्रिय हुन्छन्?",
    options: ["Keratin र collagen मात्र", "Hemoglobin र chlorophyll", "Chitin र pectin", "Actin र myosin"],
    answerIndex: 3,
    explanation: "Ca2+ र ATP को मद्दतले myosin ले actin तान्दा sarcomere खुम्चिन्छ।"
  },
  {
    id: "bio-050",
    question: "पारिस्थितिक प्रणालीमा keystone species को मुख्य भूमिका के हो?",
    options: ["सङ्ख्या सानो भए पनि ठूलो असर", "सबै समुद्रमा सबैभन्दा धेरै", "कुनै असर नपार्ने झार", "चन्द्रमामा पाइने जीवाश्म"],
    answerIndex: 0,
    explanation: "Keystone species घटे वा हराए समुदायको संरचना र biodiversity मा ठूलो परिवर्तन आउन सक्छ।"
  },
  {
    id: "bio-051",
    question: "नाइट्रोजन चक्रमा nitrogen fixation कसले गर्न सक्छ?",
    options: ["ब्याक्टेरियाबिना छालाका कोशिका", "Nitrogenase बिना green algae", "Nitrogen-fixing microbes र Rhizobium", "गँड्यौला मात्र"],
    answerIndex: 2,
    explanation: "Nitrogenase इन्जाइम भएका bacteria र archaea (जस्तै Rhizobium) ले N2 लाई NH3/NH4+ मा बदल्छन्।"
  },
  {
    id: "bio-052",
    question: "कोशिका चक्र (cell cycle) को S phase मा मुख्य रूपमा के हुन्छ?",
    options: ["चार ह्याप्लोइड कोशिका बन्छन्", "DNA replication हुन्छ", "Apoptosis सुरु हुन्छ", "ग्लुकोजबाट स्टार्च बन्छ"],
    answerIndex: 1,
    explanation: "S phase (synthesis phase) मा DNA को प्रतिकृति भई प्रत्येक chromosome मा दुई chromatids बन्छन्।"
  },
  {
    id: "bio-053",
    question: "Apoptosis र necrosis बीच कोशिका मृत्युको मुख्य भिन्नता के हो?",
    options: ["दुवै सामान्य कोशिका विभाजन हुन्", "Apoptosis भाइरसमा मात्र हुन्छ", "Necrosis भ्रूणको औँला बन्ने क्रम", "नियन्त्रित मृत्यु vs आकस्मिक क्षति"],
    answerIndex: 3,
    explanation: "Apoptosis नियन्त्रित (programmed) प्रक्रिया हो भने necrosis चोट वा क्षतिले हुने अनियन्त्रित मृत्यु हो।"
  },
  {
    id: "bio-054",
    question: "Stem cells को totipotent, pluripotent र multipotent क्षमताको क्रम कस्तो हुन्छ?",
    options: ["Totipotent -> pluripotent -> multipotent", "Multipotent ले पूरै जीव बनाउँछ", "सबै एउटै रातो रक्तकोशिका हुन्", "मृत जीवाश्ममा मात्र हुन्छन्"],
    answerIndex: 0,
    explanation: "Totipotent ले पूरै जीव, pluripotent ले तीनै germ layers र multipotent ले सीमित तन्तु बनाउन सक्छ।"
  },
  {
    id: "bio-055",
    question: "भ्रूण विकासका तीन germ layers (ectoderm, mesoderm, endoderm) बाट के बन्छ?",
    options: ["Endoderm बाट मस्तिष्क र छाला", "Mesoderm बाट बिरुवाको पात", "छाला/स्नायु, मांसपेशी/हड्डी, पाचन", "अमिबामा मात्र पाइन्छन्"],
    answerIndex: 2,
    explanation: "Ectoderm बाट छाला/स्नायु, mesoderm बाट मांसपेशी/परिसञ्चरण र endoderm बाट पाचन/श्वास नली बन्छ।"
  },
  {
    id: "bio-056",
    question: "Epigenetics ले DNA sequence नबदली gene expression मा कसरी असर गर्छ?",
    options: ["A, T, C, G स्थायी रूपमा फेर्छ", "Chromatin र transcription नियन्त्रण", "सबै chromosomes हटाउँछ", "कोशिकाबाहिर मात्र काम गर्छ"],
    answerIndex: 1,
    explanation: "DNA methylation र histone परिवर्तनले DNA क्रम नफेरिकनै gene सक्रियता घटाउन वा बढाउन सक्छ।"
  },
  {
    id: "bio-057",
    question: "CRISPR-Cas9 मा sgRNA र Cas9 को काम के हो?",
    options: ["Cytoplasm मा इन्सुलिन बनाउँछ", "जराबाट पानी बाहिर पठाउँछ", "हावाबाट नयाँ chromosome बनाउँछ", "लक्षित DNA पत्ता लगाई काट्ने"],
    answerIndex: 3,
    explanation: "sgRNA ले Cas9 लाई लक्षित DNA स्थलमा पुर्‍याउँछ र Cas9 ले DNA काट्छ वा सम्पादन गर्छ।"
  },
  {
    id: "bio-058",
    question: "Allopatric र sympatric speciation बीच मुख्य भिन्नता के हो?",
    options: ["भौगोलिक अवरोध vs अवरोधबिना", "५,००० किमी समुद्र अनिवार्य", "प्रजनन पृथकीकरण कहिल्यै हुँदैन", "प्रयोगशाला क्लोनिङ चाहिन्छ"],
    answerIndex: 0,
    explanation: "Allopatric speciation भौगोलिक अलगावमा र sympatric speciation एउटै भौगोलिक क्षेत्रमा हुन्छ।"
  },
  {
    id: "bio-059",
    question: "Phylogenetic tree मा clade (monophyletic group) भन्नाले के बुझिन्छ?",
    options: ["रङअनुसार छानिएका प्रजाति", "एक साझा पुर्खा र सबै सन्तान", "लोप भएका डायनासोर मात्र", "साझा पुर्खा छुटेको समूह"],
    answerIndex: 1,
    explanation: "Clade मा एक पुर्खा र त्यसबाट विकसित भएका सबै सन्तति प्रजाति समावेश हुन्छन्।"
  },
  {
    id: "bio-060",
    question: "स्थलीय biomes को वितरण मुख्य रूपमा कुन दुई जलवायु तत्वले निर्धारण गर्छन्?",
    options: ["सेयर मूल्य र फोन बिक्री", "बृहस्पति र शनि ग्रह", "तापक्रम र वर्षा", "माटोको pH मात्र"],
    answerIndex: 2,
    explanation: "तापक्रम र वर्षाको मात्रा (precipitation) ले विश्वभरका biomes को स्वरूप निर्धारण गर्छ।"
  },
  {
    id: "bio-061",
    question: "जलाशयमा eutrophication हुँदा पारिस्थितिक प्रणालीमा के असर पर्छ?",
    options: ["Algal bloom पछि अक्सिजन घट्छ", "अक्सिजन १००% भई शैवाल हट्छ", "ताल पूरै नुनको ढिक्का बन्छ", "ब्याक्टेरिया कुहाउने काम रोकिन्छ"],
    answerIndex: 0,
    explanation: "पोषक तत्व बढ्दा शैवाल (algae) धेरै उम्रिन्छ र कुहिँदा dissolved oxygen घटेर जलचरलाई हानि पुग्छ।"
  },
  {
    id: "bio-062",
    question: "Bioaccumulation र biomagnification बीच के फरक छ?",
    options: ["शीर्ष सिकारीमा विषादी शून्य हुन्छ", "जीवमा जम्मा vs खाद्य शृङ्खलामा वृद्धि", "भिटामिन तुरुन्त बाहिर जान्छ", "चट्टानमा मात्र हुने प्रक्रिया"],
    answerIndex: 1,
    explanation: "Bioaccumulation जीवभित्र जम्मा हुनु हो भने biomagnification माथिल्लो trophic level मा गाढा हुँदै जानु हो।"
  },
  {
    id: "bio-063",
    question: "तातो र सुख्खा ठाउँमा C4 तथा CAM बिरुवालाई के फाइदा हुन्छ?",
    options: ["सूर्यको प्रकाश प्रयोग गर्दैनन्", "CO2 सोस्दै सोस्दैनन्", "जरालाई फोक्सोमा बदल्छन्", "RuBisCO नजिक CO2 गाढा बनाउँछन्"],
    answerIndex: 3,
    explanation: "C4 र CAM पथले CO2 गाढा बनाएर photorespiration घटाउँछन् र पानी जोगाउन मद्दत गर्छन्।"
  },
  {
    id: "bio-064",
    question: "CNS र PNS मा कुन अङ्गहरू पर्छन्?",
    options: ["PNS मस्तिष्क र CNS नङ हो", "मस्तिष्क/मेरुदण्ड र स्नायु/ganglia", "CNS मा कङ्काल मांसपेशी मात्र", "PNS पेटको अम्लभित्र हुन्छ"],
    answerIndex: 1,
    explanation: "मस्तिष्क र spinal cord मिलेर CNS बन्छ भने बाहिरका nerves र ganglia मिलेर PNS बन्छन्।"
  },
  {
    id: "bio-065",
    question: "Sympathetic र parasympathetic स्नायु प्रणालीको सन्तुलन कस्तो हुन्छ?",
    options: ["Parasympathetic ले त्रास जगाउँछ", "ऐच्छिक आँखा झिम्काइमा मात्र", "तनाव/सक्रियता vs आराम/पाचन", "दुवैमा neurotransmitters हुँदैनन्"],
    answerIndex: 2,
    explanation: "Sympathetic ले आपत्कालीन सक्रियता ('fight-or-flight') र parasympathetic ले आराम ('rest-and-digest') बढाउँछ।"
  },
  {
    id: "bio-066",
    question: "आँखाका rods र cones कोशिकाको मुख्य काम के हो?",
    options: ["कम प्रकाश vs रङ र स्पष्ट दृष्टि", "Cones अँध्यारो गुफामा मात्र चल्छन्", "दुवै बाहिरी कान नलीमा हुन्छन्", "Retina मा पाइँदैनन्"],
    answerIndex: 0,
    explanation: "Rods कम प्रकाशमा संवेदनशील हुन्छन् भने cones ले रङ र तीक्ष्ण दृष्टि (acuity) दिन्छन्।"
  },
  {
    id: "bio-067",
    question: "कानको cochlea र semicircular canals को काम के हो?",
    options: ["सुँघ्ने र गुलियो चिन्ने", "श्रवण र सन्तुलन (balance)", "घाँटीमा रगत पम्प गर्ने", "दुवैमा hair cells हुँदैनन्"],
    answerIndex: 1,
    explanation: "Cochlea ले ध्वनि तरङ्गलाई श्रवण सङ्केतमा बदल्छ र semicircular canals ले सन्तुलन राख्न सघाउँछ।"
  },
  {
    id: "bio-068",
    question: "खोप (vaccine) ले प्रतिरक्षा प्रणालीमा मुख्य रूपमा के गर्छ?",
    options: ["रातो रक्तकोशिका प्लास्टिकमा फेर्छ", "भाँचिएको हड्डीको दुखाइ घटाउँछ", "सेतो रक्तकोशिकाको आवश्यकता हटाउँछ", "स्मृति कोशिका (memory cells) बनाउँछ"],
    answerIndex: 3,
    explanation: "Vaccine ले रोग ननिम्त्याई B र T memory cells तयार गर्छ ताकि पछि छिटो प्रतिरक्षा होस्।"
  },
  {
    id: "bio-069",
    question: "Antibody को Fab र Fc भागको मुख्य काम के हो?",
    options: ["Fc ले चिनी पचाउँछ, Fab हड्डी", "Antigen जोड्ने र effector कार्य", "एकल-रेशा DNA अणु हुन्", "विदेशी antigen कहिल्यै जोड्दैनन्"],
    answerIndex: 1,
    explanation: "Fab क्षेत्रले विशिष्ट antigen बाँध्छ भने Fc क्षेत्रले complement वा phagocyte सँग जोडिन्छ।"
  },
  {
    id: "bio-070",
    question: "जनावरको कोशिका झिल्लीमा cholesterol ले के काम गर्छ?",
    options: ["तापक्रमअनुसार तरलता सन्तुलन", "झिल्लीलाई हीरामा बदल्छ", "स्नायुका सबै प्रोटीन हटाउँछ", "१०°C मा कोशिका फुट्छ"],
    answerIndex: 0,
    explanation: "Cholesterol ले उच्च तापक्रममा बढी तरल हुन नदिई र कम तापक्रममा जम्न नदिई सन्तुलन राख्छ।"
  },
  {
    id: "bio-071",
    question: "RER र SER बीच मुख्य कार्यगत भिन्नता के हो?",
    options: ["SER मा ribosome र RER मा नुन", "प्रोटीन संश्लेषण vs लिपिड/Ca2+", "दुवै खाली प्वाल मात्र हुन्", "RER ले जनावरमा प्रकाश संश्लेषण"],
    answerIndex: 1,
    explanation: "Ribosome भएको RER ले प्रोटीन र ribosome नभएको SER ले lipids, steroid र Ca2+ भण्डारणमा काम गर्छ।"
  },
  {
    id: "bio-072",
    question: "Golgi apparatus को मुख्य काम के हो?",
    options: ["S phase मा DNA बनाउँछ", "ATP उत्पादन गर्छ", "प्रोटीन/लिपिड परिमार्जन र प्याकेजिङ", "जनावरमा सेलुलोज भित्ता बनाउँछ"],
    answerIndex: 2,
    explanation: "Golgi apparatus ले ER बाट आएका प्रोटीन र लिपिड परिमार्जन, छँटनी र सही गन्तव्यमा पठाउँछ।"
  },
  {
    id: "bio-073",
    question: "Lysosomes ले कोशिकाभित्र के काम गर्छन्?",
    options: ["अम्लीय इन्जाइमले फोहोर/अणु पचाउने", "घाममा chlorophyll बनाउँछन्", "बेलुनजस्तै अक्सिजन राख्छन्", "स्नायु आवेग बोक्छन्"],
    answerIndex: 0,
    explanation: "Lysosomes भित्रका acid hydrolases ले पुराना organelles, macromolecules र रोगाणु टुक्र्याउँछन्।"
  },
  {
    id: "bio-074",
    question: "Cytoskeleton का microtubules, microfilaments र intermediate filaments केसँग जोडिन्छन्?",
    options: ["सबै स्टार्चबाट बनेका हुन्छन्", "ओसारपसार, सङ्कुचन र तनन सहारा", "सबै एउटै चिनी अणु हुन्", "तामाको तारजस्तै बिजुली बोक्छन्"],
    answerIndex: 1,
    explanation: "Microtubules ले ट्र्याक/spindle, microfilaments ले गति/सङ्कुचन र intermediate filaments ले यान्त्रिक सहारा दिन्छन्।"
  },
  {
    id: "bio-075",
    question: "बिरुवा र ढुसी (fungi) को कोशिका भित्तामा कुन मुख्य polymer हुन्छ?",
    options: ["बिरुवामा chitin र ढुसीमा hemoglobin", "दुवैमा तरल पारो हुन्छ", "दुवैमा संरचनात्मक polymer हुँदैन", "बिरुवामा cellulose र ढुसीमा chitin"],
    answerIndex: 3,
    explanation: "बिरुवाको कोशिका भित्तामा cellulose र ढुसीको कोशिका भित्तामा chitin प्रमुख संरचनात्मक polymer हो।"
  },
  {
    id: "bio-076",
    question: "Meiosis मा nondisjunction हुँदा कस्तो अवस्था आउन सक्छ?",
    options: ["असामान्य chromosome सङ्ख्या (aneuploidy)", "सधैँ स्वस्थ दोब्बर DNA कोशिका", "छालाको mitosis स्थायी बन्द", "ब्याक्टेरियामा परिवर्तन"],
    answerIndex: 0,
    explanation: "Nondisjunction ले chromosome कम वा बढी भएका gametes बनाउँछ र निषेचनपछि aneuploidy हुन सक्छ।"
  },
  {
    id: "bio-077",
    question: "Silent, missense र nonsense point mutations मा के फरक छ?",
    options: ["Nonsense मा १,००० amino acid थपिन्छ", "समान amino acid, फरक, stop codon", "Missense ले codon नै फेर्दैन", "सबैले पूरै nucleus मेटाउँछन्"],
    answerIndex: 1,
    explanation: "Silent ले amino acid नफेर्ने, missense ले अर्को amino acid राख्ने र nonsense ले समयअगावै stop बनाउँछ।"
  },
  {
    id: "bio-078",
    question: "Frameshift mutation सामान्यतः कसरी हुन्छ?",
    options: ["एउटा nucleotide मात्र साटिएर", "३ ले भाग नजाने indel बाट", "अन्त्यमा ठीक ३०० nucleotides थपिएर", "कोठाको तापक्रम फेरिएर"],
    answerIndex: 1,
    explanation: "तीन-तीन base को reading frame मा ३ ले भाग नजाने insertion वा deletion भए frame सर्छ।"
  },
  {
    id: "bio-079",
    question: "जीवविज्ञानमा homeostasis भन्नाले के बुझिन्छ?",
    options: ["मरुभूमिको मौसम २५°C राख्नु", "प्रोटीन नष्ट हुने गरी ताप बढाउनु", "आन्तरिक अवस्था सन्तुलनमा राख्नु", "सबै मेटाबोलिज्म रोक्नु"],
    answerIndex: 2,
    explanation: "Homeostasis ले तापक्रम, pH र रक्त शर्करा जस्ता आन्तरिक अवस्थालाई स्थिर सीमामा राख्छ।"
  },
  {
    id: "bio-080",
    question: "रगत जम्ने प्रक्रियामा platelets र fibrinogen -> fibrin को भूमिका के हो?",
    options: ["अस्थायी डाट र fibrin जालो बनाउने", "Platelets ले अक्सिजन बोक्छन्", "रगत बरफ बन्दा मात्र जम्छ", "Fibrin थाइरोइडको हर्मोन हो"],
    answerIndex: 0,
    explanation: "Platelets ले अस्थायी रोकावट र thrombin मार्फत बनेको fibrin ले रगत जम्ने जालो बलियो बनाउँछ।"
  },
  {
    id: "bio-081",
    question: "मानव lymphatic प्रणालीका दुई महत्त्वपूर्ण काम कुन हुन्?",
    options: ["उच्च चापमा मस्तिष्कमा रगत पठाउने", "तरल फिर्ता र प्रतिरक्षा/बोसो सोसाइ", "एकै दिनमा १० मिटर लामो हड्डी", "युरिया छान्ने काममा मृगौलाको साटो"],
    answerIndex: 1,
    explanation: "Lymphatic प्रणालीले अतिरिक्त interstitial तरल र बोसो ओसार्छ तथा प्रतिरक्षामा सघाउँछ।"
  },
  {
    id: "bio-082",
    question: "सास तान्दा diaphragm खुम्चिँदा छातीको आयतन र भित्री चापमा के हुन्छ?",
    options: ["आयतन शून्य भई हावा बाहिर जान्छ", "Diaphragm कडा हड्डीमा बदलिन्छ", "बाहिरी वायुमण्डलीय चाप शून्य हुन्छ", "आयतन बढ्छ र भित्री चाप घट्छ"],
    answerIndex: 3,
    explanation: "Diaphragm तल सर्दा thoracic volume बढ्छ, भित्री चाप घट्छ र हावा फोक्सोभित्र पस्छ।"
  },
  {
    id: "bio-083",
    question: "Gram-positive र Gram-negative ब्याक्टेरियाको भित्तामा के फरक छ?",
    options: ["Gram-negative मा ५० मिटर भित्ता", "बाक्लो peptidoglycan vs पातलो + बाहिरी झिल्ली", "दुवैमा बाहिरी LPS झिल्ली हुन्छ", "भाइरसमा मात्र Gram staining"],
    answerIndex: 1,
    explanation: "Gram-positive मा बाक्लो peptidoglycan हुन्छ भने Gram-negative मा पातलो तह र बाहिरी झिल्ली हुन्छ।"
  },
  {
    id: "bio-084",
    question: "Gymnosperms र angiosperms बीच बीउ र प्रजननमा के मुख्य फरक छ?",
    options: ["Angiosperms मा बीउ वा फूल हुँदैन", "दुवै एककोशिकीय समुद्री शैवाल हुन्", "नाङ्गो बीउ vs फूल र फलभित्रको बीउ", "रगत स्थानान्तरणबाट प्रजनन"],
    answerIndex: 2,
    explanation: "Gymnosperms मा खुला/नाङ्गो बीउ र angiosperms मा फूल तथा फलभित्र सुरक्षित बीउ हुन्छन्।"
  },
  {
    id: "bio-085",
    question: "Mycorrhizae सहजीवी सम्बन्धमा बिरुवा र ढुसीले के लाभ पाउँछन्?",
    options: ["खनिज/पानी र जैविक चिनी आदानप्रदान", "५ मिनेटमै बिरुवा पूरै खाइन्छ", "मानव मृगौलामा मात्र हुन्छ", "जरामा पानी पस्नै दिँदैन"],
    answerIndex: 0,
    explanation: "ढुसीले पानी र खनिज (जस्तै phosphorus) लिन सघाउँछ र बिरुवाले ढुसीलाई कार्बन/चिनी दिन्छ।"
  },
  {
    id: "bio-086",
    question: "Lichens कुन दुई साझेदार मिलेर बनेका हुन्छन्?",
    options: ["माछा र चरा ज्वालामुखीभित्र", "ढुसी र photosynthetic साझेदार", "हावाले जोडिएका दुई ढुङ्गा", "भाइरस र रातो रक्तकोशिका"],
    answerIndex: 1,
    explanation: "Lichens मा ढुसी (mycobiont) र शैवाल वा cyanobacteria (photobiont) सँगै रहन्छन्।"
  },
  {
    id: "bio-087",
    question: "Vertebrates र invertebrates बीच शारीरिक आधारभूत भिन्नता के हो?",
    options: ["Invertebrates मा मेरुदण्ड हुन्छ", "सबै invertebrates बिरुवा हुन्", "कीरा र गँड्यौला vertebrates हुन्", "मेरुदण्ड (vertebral column) हुनु वा नहुनु"],
    answerIndex: 3,
    explanation: "Vertebrates मा मेरुदण्ड हुन्छ भने invertebrates (जस्तै कीरा, mollusks) मा मेरुदण्ड हुँदैन।"
  },
  {
    id: "bio-088",
    question: "Arthropods का प्रमुख विशेषतामा कुन पर्छन्?",
    options: ["नरम शरीर र कङ्काल नभएको", "जोडिएका अङ्ग, खण्डित शरीर र chitin", "ह्वेलको जस्तो फलामको हड्डी", "ढाडमा प्रकाश संश्लेषक पात"],
    answerIndex: 1,
    explanation: "Arthropods मा jointed appendages, segmented शरीर र chitin युक्त exoskeleton हुन्छ।"
  },
  {
    id: "bio-089",
    question: "Logistic वृद्धिमा carrying capacity (K) ले के जनाउँछ?",
    options: ["शून्य जीवको सङ्ख्या", "अनन्त घाताङ्कीय वृद्धि", "वातावरणले धान्न सक्ने अधिकतम सङ्ख्या", "आकाशका ताराको सङ्ख्या"],
    answerIndex: 2,
    explanation: "स्रोत सीमित हुँदा वातावरणले दिगो रूपमा धान्न सक्ने अधिकतम जनसङ्ख्या नै carrying capacity (K) हो।"
  },
  {
    id: "bio-090",
    question: "r-selected र K-selected जीवन-इतिहास रणनीतिमा के फरक देखिन्छ?",
    options: ["धेरै सन्तान/कम हेरचाह vs थोरै/धेरै हेरचाह", "K-selected ले करोडौँ अण्डा त्यागी हिँड्छ", "सबै प्रजातिमा एउटै रणनीति हुन्छ", "जनसङ्ख्या पारिस्थितिकीसँग सम्बन्धित छैन"],
    answerIndex: 0,
    explanation: "r-selected रणनीतिमा धेरै सन्तान र K-selected रणनीतिमा कम सन्तान तर बढी लगानी/हेरचाह देखिन्छ।"
  },
 {
    id: "bio-091",
    question: "प्रोटिन तहहरू (primary, secondary, tertiary, quaternary) मा केको भूमिका हुन्छ?",
    options: ["Primary त्रिआयामिक, quaternary एक अणु", "एउटै समतल संरचना मात्र", "क्रम, स्थानीय मोड, 3D र subunits", "ग्लुकोज जोडेर स्टार्च बनाउँछ"],
    answerIndex: 2,
    explanation: "Primary ले amino-acid क्रम, secondary ले helices/sheets, tertiary ले 3D आकार र quaternary ले subunits जनाउँछ।"
  },
  {
    id: "bio-092",
    question: "Saturated र unsaturated fatty acids को hydrocarbon चेनमा के फरक छ?",
    options: ["Unsaturated मा कार्बन हुँदैन", "एकल बन्ध vs दोहोरो (C=C) बन्ध", "दुवैमा तेहेरो बन्ध हुन्छ", "Saturated सधैँ तरल हिलियम हो"],
    answerIndex: 1,
    explanation: "Saturated fatty acids मा एकल C–C बन्ध र unsaturated मा एक वा बढी C=C double bonds हुन्छन्।"
  },
  {
    id: "bio-093",
    question: "Monosaccharide, disaccharide र polysaccharide को सही जोडी कुन हो?",
    options: ["DNA, hemoglobin, cholesterol", "पानीको अणु र ग्रेनाइट", "Insulin प्रोटिन", "Glucose, sucrose र starch/glycogen"],
    answerIndex: 3,
    explanation: "Glucose monosaccharide, sucrose disaccharide र starch/glycogen/cellulose polysaccharides हुन्।"
  },
  {
    id: "bio-094",
    question: "Gel electrophoresis मा DNA टुक्राहरू कुन आधारमा छुट्टिन्छन्?",
    options: ["ऋणात्मक DNA र आकार/लम्बाइ", "धनात्मक DNA र रङ", "जोडिएको सुनको तौल", "ध्वनि तरङ्गको गति"],
    answerIndex: 0,
    explanation: "विद्युतीय क्षेत्रमा gel matrix ले सानो DNA टुक्रालाई छिटो र ठूलोलाई ढिलो अघि बढ्न दिन्छ।"
  },
  {
    id: "bio-095",
    question: "Fundamental niche र realized niche बीच के भिन्नता छ?",
    options: ["Realized पृथ्वीभन्दा ठूलो हुन्छ", "एउटै रूखको बोक्राभित्र मात्र", "सम्भावित क्षमता vs वास्तविक अन्तरक्रिया", "पारिस्थितिकीसँग सम्बन्ध छैन"],
    answerIndex: 2,
    explanation: "Competition वा predation जस्ता अन्तरक्रियाले प्रजातिलाई fundamental बाट realized niche मा सीमित गर्छ।"
  },
  {
    id: "bio-096",
    question: "Allosteric regulation को मुख्य विशेषता के हो?",
    options: ["सबै इन्जाइम स्थायी नष्ट हुन्छन्", "अन्यत्र जोडिई आकार र गति फेर्छ", "निर्जीव सिसामा मात्र हुन्छ", "इन्जाइमलाई carbohydrate मा फेर्छ"],
    answerIndex: 1,
    explanation: "Regulatory site मा effector जोडिँदा conformational परिवर्तन भई इन्जाइमको गति घटबढ हुन्छ।"
  },
  {
    id: "bio-097",
    question: "बीउको dormancy ले बिरुवालाई के फाइदा दिन्छ?",
    options: ["कङ्क्रिटभित्र पानीबिना उम्रिन्छ", "२ सेकेन्डमै ठूलो रूख बन्छ", "भ्रूण नष्ट गर्छ", "प्रतिकूल समयमा उम्रन रोक्छ"],
    answerIndex: 3,
    explanation: "Dormancy ले जाडो वा सुख्खाजस्ता प्रतिकूल समयमा बीउ उम्रन नदिई उपयुक्त समय पर्खिन सघाउँछ।"
  },
  {
    id: "bio-098",
    question: "मुटुको sinoatrial (SA) node ले के काम गर्छ?",
    options: ["प्राकृतिक pacemaker भई लय सुरु गर्छ", "सानो आन्द्रामा पित्त पठाउँछ", "मृगौलामा पिसाब छान्छ", "Femur हड्डीमा RBC बनाउँछ"],
    answerIndex: 0,
    explanation: "SA node ले विद्युतीय आवेग उत्पन्न गरी मुटुको चाल (heart rate) र सङ्कुचन समन्वय गर्छ।"
  },
  {
    id: "bio-099",
    question: "Pleiotropy र epistasis बीच जीन अन्तरक्रियामा के फरक छ?",
    options: ["Epistasis मा शून्य गुण हुन्छ", "२१ औँ जोडीमा तीन chromosome", "एक जीनले धेरै गुण vs अर्कोले असर", "बिरुवा वा जनावरमा हुँदैन"],
    answerIndex: 2,
    explanation: "Pleiotropy मा एउटै जीनले धेरै गुण र epistasis मा अर्को locus को alleles ले अभिव्यक्तिमा असर पार्छ।"
  },
  {
    id: "bio-100",
    question: "Adaptive radiation भन्नाले के बुझिन्छ?",
    options: ["जीवाश्ममा युरेनियम क्षय", "फरक niche मा छिटो विविधता", "एकै दिउँसो सबै जीव लोप", "५ मिनेटमा बिरुवा बत्तीतिर ढल्नु"],
    answerIndex: 1,
    explanation: "साझा पुर्खाबाट विभिन्न ecological niches अनुकूल धेरै प्रजाति छिटो बन्ने प्रक्रिया adaptive radiation हो।"
  },
  {
    id: "bio-101",
    question: "कोशिकाको 'पावरहाउस' (powerhouse) भनेर कुन अङ्गकलाई चिनिन्छ?",
    options: ["राइबोसोम", "लाइसोसोम", "भ्याकुओल", "माइटोकोन्ड्रिया (Mitochondria)"],
    answerIndex: 3,
    explanation: "माइटोकोन्ड्रिया (mitochondria) मा श्वसनमार्फत ATP ऊर्जा बन्ने भएकाले यसलाई powerhouse भनिन्छ।"
  },
  {
    id: "bio-102",
    question: "वनस्पतिमा प्रकाशसंश्लेषण (photosynthesis) मुख्यतः कहाँ हुन्छ?",
    options: ["क्लोरोप्लास्ट (Chloroplast)", "माइटोकोन्ड्रिया", "लाइसोसोम", "गल्जी बडी"],
    answerIndex: 0,
    explanation: "क्लोरोप्लास्ट (chloroplast) भित्रको chlorophyll ले प्रकाश सोसेर photosynthesis गर्छ।"
  },
  {
    id: "bio-103",
    question: "प्रोटिन संश्लेषण (protein synthesis) को मुख्य स्थल कुन हो?",
    options: ["सेन्ट्रोसोम", "राइबोसोम (Ribosome)", "पेरॉक्सिसोम", "टोनोप्लास्ट"],
    answerIndex: 1,
    explanation: "राइबोसोम (ribosome) मा mRNA को सूचनाअनुसार amino acids जोडेर प्रोटिन बन्छ।"
  },
  {
    id: "bio-104",
    question: "कोशिकाभित्र पाचक इन्जाइम (hydrolytic enzymes) हुने थैली के हो?",
    options: ["राइबोसोम", "क्लोरोप्लास्ट", "थाइलाकोइड", "लाइसोसोम (Lysosome)"],
    answerIndex: 3,
    explanation: "लाइसोसोम (lysosome) भित्रका hydrolytic enzymes ले अनावश्यक अणु र अङ्गक पचाउँछन्।"
  },
  {
    id: "bio-105",
    question: "प्रोटिन प्याकेजिङ, परिमार्जन र ढुवानीमा कुन अङ्गक मुख्य हुन्छ?",
    options: ["गल्जी उपकरण (Golgi)", "माइटोकोन्ड्रिया", "सेल वाल", "न्यूक्लियोलस"],
    answerIndex: 0,
    explanation: "गल्जी उपकरण (Golgi) ले प्रोटिन तथा लिपिड परिमार्जन, प्याकेज र सही ठाउँमा पठाउँछ।"
  },
  {
    id: "bio-106",
    question: "यूकेरियोटिक कोशिकामा DNA मुख्यतः कहाँ रहन्छ?",
    options: ["सेल मेम्ब्रेन", "न्यूक्लियस (Nucleus)", "स्टोमाटा", "जाइलम"],
    answerIndex: 1,
    explanation: "यूकेरियोटिक कोशिकामा मुख्य आनुवंशिक DNA झिल्लीयुक्त nucleus भित्र रहन्छ।"
  },
  {
    id: "bio-107",
    question: "Prokaryote र Eukaryote बीचको मुख्य भिन्नता के हो?",
    options: ["DNA नहुनु", "पानी नचाहिने", "एककोशिकीय मात्र", "झिल्लीयुक्त nucleus र organelles"],
    answerIndex: 3,
    explanation: "Eukaryote मा झिल्लीयुक्त nucleus र organelles हुन्छन् भने prokaryote मा हुँदैनन्।"
  },
  {
    id: "bio-108",
    question: "कोशिका झिल्ली (plasma membrane) को मुख्य घटक कुन हो?",
    options: ["Phospholipid bilayer र प्रोटिन", "सेलुलोज मात्र", "काइटिन मात्र", "लिग्निन मात्र"],
    answerIndex: 0,
    explanation: "Plasma membrane मुख्यतः phospholipid bilayer र त्यसमा रहेका प्रोटिनबाट बनेको हुन्छ।"
  },
  {
    id: "bio-109",
    question: "अर्धपारगम्य झिल्लीबाट पानीको गतिलाई के भनिन्छ?",
    options: ["ट्रान्सपिरेशन", "अस्मोसिस (Osmosis)", "इभ्यापोरेशन", "डिफ्युजन मात्र"],
    answerIndex: 1,
    explanation: "अर्धपारगम्य झिल्ली (semi-permeable membrane) पार गर्ने पानीको बहावलाई osmosis भनिन्छ।"
  },
  {
    id: "bio-110",
    question: "ATP खर्च गरी कम सांद्रताबाट बढी सांद्रतातर्फ लैजाने प्रक्रिया के हो?",
    options: ["प्यासिभ डिफ्युजन", "अस्मोसिस मात्र", "एक्टिभ ट्रान्सपोर्ट", "ग्लाइकोलाइसिस"],
    answerIndex: 2,
    explanation: "ऊर्जा (ATP) प्रयोग गरी सांद्रता ढालविपरीत पदार्थ सार्ने प्रक्रिया active transport हो।"
  },
  {
    id: "bio-111",
    question: "Mitosis विभाजनले सामान्यतः कस्ता सन्तान कोशिका बनाउँछ?",
    options: ["चार ह्याप्लोइड कोशिका", "आधा DNA भएका", "न्यूक्लियसविहीन मात्र", "दुई समान diploid कोशिका"],
    answerIndex: 3,
    explanation: "Mitosis बाट जनक कोशिकासँग समान chromosome सङ्ख्या भएका दुई diploid कोशिका बन्छन्।"
  },
  {
    id: "bio-112",
    question: "लैङ्गिक प्रजननमा gametes बनाउने विभाजन कुन हो?",
    options: ["मियोसिस (Meiosis)", "माइटोसिस", "बाइनरी फिजन मात्र", "बडिङ"],
    answerIndex: 0,
    explanation: "Meiosis ले chromosome सङ्ख्या आधा (haploid) भएका gametes वा spores बनाउँछ।"
  },
  {
    id: "bio-113",
    question: "DNA को double helix मोडेल कसले प्रस्तुत गरेका थिए?",
    options: ["डार्विन र वालेस", "वाट्सन र क्रिक", "पाश्चर र कोख", "मेन्डल र मोर्गन"],
    answerIndex: 1,
    explanation: "Watson र Crick ले DNA को double helix संरचना मोडेल प्रस्तुत गरे।"
  },
  {
    id: "bio-114",
    question: "DNA मा एडेनिन (A) सामान्यतः कुन बेससँग जोडिन्छ?",
    options: ["साइटोसिन (C)", "ग्वानिन (G)", "थाइमिन (T)", "युरेसिल (U)"],
    answerIndex: 2,
    explanation: "DNA मा adenine (A) सँग thymine (T) र guanine (G) सँग cytosine (C) जोडिन्छन्।"
  },
  {
    id: "bio-115",
    question: "RNA मा थाइमिन (T) को सट्टा कुन बेस पाइन्छ?",
    options: ["एडेनिन", "ग्वानिन", "साइटोसिन", "युरेसिल (U)"],
    answerIndex: 3,
    explanation: "RNA मा थाइमिनको सट्टा uracil (U) नाइट्रोजन बेस पाइन्छ।"
  },
  {
    id: "bio-116",
    question: "DNA बाट mRNA बन्ने प्रक्रियालाई के भनिन्छ?",
    options: ["ट्रान्सक्रिप्सन (Transcription)", "ट्रान्सलेसन", "रेप्लिकेसन", "म्युटेसन"],
    answerIndex: 0,
    explanation: "DNA बाट RNA प्रतिलिपि बन्ने प्रक्रियालाई transcription भनिन्छ।"
  },
  {
    id: "bio-117",
    question: "mRNA को जानकारीअनुसार प्रोटिन बन्ने प्रक्रिया के हो?",
    options: ["ट्रान्सक्रिप्सन", "ट्रान्सलेसन (Translation)", "अस्मोसिस", "माइटोसिस"],
    answerIndex: 1,
    explanation: "Ribosome मा mRNA कोडअनुसार प्रोटिन बन्ने प्रक्रियालाई translation भनिन्छ।"
  },
  {
    id: "bio-118",
    question: "आनुवंशिकी (Genetics) का पिता भनेर कसलाई चिनिन्छ?",
    options: ["चार्ल्स डार्विन", "लुई पाश्चर", "ग्रेगर मेन्डल", "अलेक्जेन्डर फ्लेमिङ"],
    answerIndex: 2,
    explanation: "मटरका बिरुवामा वंशाणुगत नियम पत्ता लगाएका Gregor Mendel लाई genetics का पिता मानिन्छ।"
  },
  {
    id: "bio-119",
    question: "Natural selection द्वारा क्रमविकासको सिद्धान्त कसले दिए?",
    options: ["ग्रेगर मेन्डल", "रबर्ट हुक", "एडवर्ड जेनर", "चार्ल्स डार्विन"],
    answerIndex: 3,
    explanation: "Charles Darwin ले natural selection मार्फत क्रमविकासको सिद्धान्त दिए।"
  },
  {
    id: "bio-120",
    question: "वनस्पतिमा पानी र खनिज जराबाट माथि लैजाने तन्तु कुन हो?",
    options: ["जाइलम (Xylem)", "फ्लोएम", "स्टोमाटा", "क्युटीकल"],
    answerIndex: 0,
    explanation: "Xylem ले जराबाट वनस्पतिका माथिल्ला भागमा पानी र खनिज पुर्‍याउँछ।"
  },
  {
    id: "bio-121",
    question: "पातमा बनेको खाना (शर्करा) अन्य भागमा लैजाने तन्तु के हो?",
    options: ["जाइलम", "फ्लोएम (Phloem)", "एपिडर्मिस", "पेरिसिन्कल"],
    answerIndex: 1,
    explanation: "Phloem ले photosynthesis बाट बनेका पोषक तत्व र शर्करा विभिन्न भागमा लैजान्छ।"
  },
  {
    id: "bio-122",
    question: "पातमा ग्यास आदानप्रदान र transpiration नियन्त्रण गर्ने छिद्र के हो?",
    options: ["लेन्टिसेल", "रुट हेयर", "स्टोमाटा (Stomata)", "एन्थर"],
    answerIndex: 2,
    explanation: "Stomata बाट ग्यास आदानप्रदान र वाष्पोत्सर्जन (transpiration) नियन्त्रण हुन्छ।"
  },
  {
    id: "bio-123",
    question: "Chlorophyll अणुको केन्द्रमा सामान्यतः कुन धातु आयन हुन्छ?",
    options: ["फलाम", "तामा", "सोडियम", "म्याग्नेसियम (Mg)"],
    answerIndex: 3,
    explanation: "Chlorophyll को केन्द्रमा magnesium (Mg2+) आयन रहेको हुन्छ।"
  },
  {
    id: "bio-124",
    question: "प्रकाशसंश्लेषणको light reactions कहाँ हुन्छन्?",
    options: ["थाइलाकोइड झिल्ली", "स्ट्रोमा मात्र", "न्यूक्लियस", "राइबोसोम"],
    answerIndex: 0,
    explanation: "Chloroplast को thylakoid झिल्लीमा light reactions भई ATP र NADPH बन्छन्।"
  },
  {
    id: "bio-125",
    question: "Calvin cycle क्लोरोप्लास्टको कुन भागमा चल्छ?",
    options: ["कोरोना", "स्ट्रोमा (Stroma)", "माइटोकोन्ड्रिया", "लाइसोसोम"],
    answerIndex: 1,
    explanation: "Calvin cycle क्लोरोप्लास्टको stroma मा भई कार्बन फिक्सेसन गर्छ।"
  },
  {
    id: "bio-126",
    question: "Glycolysis कोशिकाको कुन भागमा हुन्छ?",
    options: ["न्यूक्लियस मात्र", "सेल वाल मात्र", "साइटोप्लाजम / cytosol", "फ्लोएम"],
    answerIndex: 2,
    explanation: "Glycolysis प्रक्रिया कोशिकाको cytoplasm (cytosol) मा हुन्छ।"
  },
  {
    id: "bio-127",
    question: "मानव मुटुमा कतिवटा कोठा (chambers) हुन्छन्?",
    options: ["२", "३", "६", "४"],
    answerIndex: 3,
    explanation: "मानव मुटुमा दुई atrium र दुई ventricle गरी ४ chambers हुन्छन्।"
  },
  {
    id: "bio-128",
    question: "रगतमा अक्सिजन बोक्ने प्रोटिन कुन हो?",
    options: ["हेमोग्लोबिन (Hemoglobin)", "इन्सुलिन", "केराटिन", "कोलाजेन"],
    answerIndex: 0,
    explanation: "रातो रक्तकोशिका (RBC) मा पाइने hemoglobin ले अक्सिजन ओसार्छ।"
  },
  {
    id: "bio-129",
    question: "मुटुबाट अङ्गतिर रगत लैजाने रक्तनलीलाई के भनिन्छ?",
    options: ["शिरा", "धमनी (Artery)", "क्यापिलरी मात्र", "लिम्फ"],
    answerIndex: 1,
    explanation: "सामान्यतः मुटुबाट टाढा अङ्गतिर रगत लैजाने नलीलाई artery भनिन्छ।"
  },
  {
    id: "bio-130",
    question: "अङ्गबाट रगत मुटुतर्फ फर्काउने रक्तनलीलाई के भनिन्छ?",
    options: ["धमनी", "न्यूरोन", "शिरा (Vein)", "नेफ्रोन"],
    answerIndex: 2,
    explanation: "रगतलाई मुटुतर्फ फर्काउने रक्तनलीलाई vein भनिन्छ।"
  },
  {
    id: "bio-131",
    question: "मृगौला (Kidney) को संरचनात्मक र कार्यात्मक एकाइ के हो?",
    options: ["न्यूरोन", "अल्भिओलस", "सारकोमियर", "नेफ्रोन (Nephron)"],
    answerIndex: 3,
    explanation: "मृगौलाको छान्ने र पिसाब बनाउने एकाइ nephron हो।"
  },
  {
    id: "bio-132",
    question: "स्नायु प्रणाली (Nervous system) को मुख्य सन्देशवाहक कोशिका के हो?",
    options: ["न्यूरोन (Neuron)", "नेफ्रोन", "एरिथ्रोसाइट", "ओस्टियोसाइट"],
    answerIndex: 0,
    explanation: "Neuron ले सङ्केत प्रसार गरी स्नायु प्रणालीको मुख्य काम गर्छ।"
  },
  {
    id: "bio-133",
    question: "दुई न्यूरोनबीच सङ्केत आदानप्रदान हुने सन्धिस्थल के हो?",
    options: ["अस्मोसिस", "सिनाप्स (Synapse)", "ट्रान्सपिरेशन", "मोरिन"],
    answerIndex: 1,
    explanation: "दुई neurons बीच सङ्केत सार्ने सन्धिस्थललाई synapse भनिन्छ।"
  },
  {
    id: "bio-134",
    question: "रगतमा ग्लुकोज घटाउन मद्दत गर्ने हार्मोन कुन हो?",
    options: ["थाइरोक्सिन", "एड्रेनालिन", "इन्सुलिन (Insulin)", "मेलाटोनिन"],
    answerIndex: 2,
    explanation: "Pancreas ले बनाउने insulin ले रगतको ग्लुकोज स्तर घटाउन मद्दत गर्छ।"
  },
  {
    id: "bio-135",
    question: "मस्तिष्क र सुषुम्ना (spinal cord) मिलेर के बन्छ?",
    options: ["पाचन प्रणाली", "कङ्काल प्रणाली", "उत्सर्जन प्रणाली", "केन्द्रीय स्नायु प्रणाली (CNS)"],
    answerIndex: 3,
    explanation: "मस्तिष्क र spinal cord मिलेर Central Nervous System (CNS) बन्छ।"
  },
 {
    id: "bio-136",
    question: "फोक्सोमा ग्यास विनिमय हुने ससाना हावाका थैलीलाई के भनिन्छ?",
    options: ["नेफ्रोन", "भिल्ली", "अल्भिओली (Alveoli)", "क्रोमोजोम"],
    answerIndex: 2,
    explanation: "Alveoli को पातलो भित्ता र रक्तकेसिकाबीच अक्सिजन र कार्बन डाइअक्साइड विनिमय हुन्छ।"
  },
  {
    id: "bio-137",
    question: "ससाना आन्द्रामा पोषक तत्त्व सोस्न सतह बढाउने औँलाजस्ता संरचना के हुन्?",
    options: ["स्टोमाटा", "भिल्ली (Villi)", "सिलिया", "फ्ल्याजेला"],
    answerIndex: 1,
    explanation: "ससाना आन्द्राको भित्री सतहमा रहेका villi र microvilli ले पोषक तत्त्व शोषण बढाउँछन्।"
  },
  {
    id: "bio-138",
    question: "पारिस्थितिक प्रणाली (ecosystem) मा सौर्य ऊर्जा प्रयोग गरी खाना बनाउने जीव के हुन्?",
    options: ["अपघटक", "मांसाहारी मात्र", "परजीवी मात्र", "उत्पादक (Producers)"],
    answerIndex: 3,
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
    options: ["प्यारासिटिज्म", "कम्मनसालिज्म", "म्युचुअलिज्म (Mutualism)", "प्रिडेसन"],
    answerIndex: 2,
    explanation: "अन्तरक्रियामा संलग्न दुवै प्रजातिलाई लाभ पुग्ने सम्बन्ध mutualism हो।"
  },
  {
    id: "bio-141",
    question: "एक जीवलाई फाइदा र अर्को होस्टलाई हानि पुग्ने सम्बन्ध कुन हो?",
    options: ["म्युचुअलिज्म", "प्यारासिटिज्म (Parasitism)", "फोटोसिन्थेसिस", "अस्मोसिस"],
    answerIndex: 1,
    explanation: "परजीवी (parasite) ले होस्टबाट पोषण लिई होस्टलाई हानि पुर्याउने सम्बन्ध parasitism हो।"
  },
  {
    id: "bio-142",
    question: "आहार शृङ्खला (food chain) मा ऊर्जा एक तहबाट अर्को तहमा जाँदा प्रायः के हुन्छ?",
    options: ["सधैँ दोब्बर हुन्छ", "शून्य हुँदैन", "बढ्दै जान्छ", "ऊर्जा ताप/गतिविधिमा घट्छ"],
    answerIndex: 3,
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
    options: ["सोलस्टिस", "सबडक्सन", "युट्रोफिकेसन (Eutrophication)", "म्युटेसन"],
    answerIndex: 2,
    explanation: "अधिक पोषक तत्त्वले algal bloom भई पछि अक्सिजन घट्ने अवस्था eutrophication हो।"
  },
  {
    id: "bio-145",
    question: "एन्टिबायोटिक (Antibiotic) मुख्यतः कुन प्रकारका सङ्क्रमणविरुद्ध प्रभावकारी हुन्छ?",
    options: ["भाइरस मात्र", "जीवाणु (Bacteria)", "मलेरिया लामखुट्टे", "भाँच्चिएको हड्डी"],
    answerIndex: 1,
    explanation: "Antibiotics जीवाणु (bacterial) सङ्क्रमणमा काम गर्छन्, भाइरसजन्य रोगमा होइन।"
  },
  {
    id: "bio-146",
    question: "खोप (Vaccine) ले शरीरको प्रतिरक्षा प्रणालीलाई कसरी तयार पार्छ?",
    options: ["रगत पतला पारेर", "पाचन रोकेर", "तापक्रम घटाएर", "एन्टिजेन/स्मृति चिनाएर"],
    answerIndex: 3,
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
    options: ["जाइलम", "एन्थर / पुंकेसर (Stamen)", "क्युटीकल", "पर्माफ्रोस्ट"],
    answerIndex: 1,
    explanation: "फूलको भाले प्रजनन अङ्ग stamen (एन्थर र फिलामेन्ट) मा परागकण बन्छ।"
  },
  {
    id: "bio-149",
    question: "परागण (Pollination) पछि निषेचन (fertilization) भई बिरुवाको के बन्छ?",
    options: ["बादल र वर्षा", "चट्टान र लाभा", "बीउ र फल", "नदी र डेल्टा"],
    answerIndex: 2,
    explanation: "आवृतबीजी (angiosperms) मा निषेचनपछि बीजाण्ड (ovule) बाट बीउ र अण्डाशयबाट फल बन्छ।"
  },
  {
    id: "bio-150",
    question: "जीवहरूको तीन डोमेन (Three Domains) प्रणालीमा कुन पर्छ?",
    options: ["वनस्पति, जनावर, ढुसी", "ठोस, तरल, ग्यास", "क्रस्ट, म्यान्टल, कोर", "Bacteria, Archaea, Eukarya"],
    answerIndex: 3,
    explanation: "कार्ल वोजको वर्गीकरणअनुसार जीवनलाई Bacteria, Archaea र Eukarya गरी तीन डोमेनमा बाँडिन्छ।"
  },
  {
    id: "bio-151",
    question: "इन्जाइम (Enzyme) ले रासायनिक प्रतिक्रियाको गति कसरी बढाउँछ?",
    options: ["Activation energy घटाएर", "तापक्रम १,०००°C पुर्याएर", "उत्पादन नष्ट गरेर", "DNA काटेर"],
    answerIndex: 0,
    explanation: "इन्जाइमले सक्रियण ऊर्जाको अवरोध घटाएर प्रतिक्रिया छिटो गराउँछ तर सन्तुलन (ΔG) परिवर्तन गर्दैन।"
  },
  {
    id: "bio-152",
    question: "इन्जाइमको कुन भागमा सब्सट्रेट (substrate) जोडिन्छ?",
    options: ["सेल वाल", "एक्टिभ साइट (Active site)", "फ्लोएम", "अल्भिओलस"],
    answerIndex: 1,
    explanation: "सब्सट्रेट इन्जाइमको विशिष्ट active site मा जोडिएर enzyme-substrate complex बनाउँछ।"
  },
  {
    id: "bio-153",
    question: "अक्सिजनको अनुपस्थितिमा ग्लुकोज अपूर्ण विघटन भई लैक्टिक एसिड वा इथानोल बन्ने प्रक्रिया के हो?",
    options: ["प्रकाशसंश्लेषण", "वाष्पोत्सर्जन", "किण्वन / anaerobic श्वसन", "पोलिनेसन"],
    answerIndex: 2,
    explanation: "अक्सिजन नहुँदा fermentation मार्गले NAD+ पुनःचक्रण गरी ग्लाइकोलाइसिस जारी राख्छ।"
  },
  {
    id: "bio-154",
    question: "एरोबिक सेलुलर श्वसनमा सिट्रिक एसिड चक्र (TCA / Krebs cycle) कहाँ हुन्छ?",
    options: ["क्लोरोप्लास्ट स्ट्रोमा", "सेल मेम्ब्रेन", "स्टोमाटा", "माइटोकोन्ड्रियल म्याट्रिक्स"],
    answerIndex: 3,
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
    options: ["प्रोफेज", "मेटाफेज (Metaphase)", "एनाफेज", "टेलोफेज"],
    answerIndex: 1,
    explanation: "Metaphase मा क्रोमोजोमहरू metaphase plate मा पंक्तिबद्ध हुन्छन्।"
  },
  {
    id: "bio-157",
    question: "सिस्टर क्रोम्याटिडहरू छुट्टिएर विपरीत ध्रुवतर्फ तानिने चरण कुन हो?",
    options: ["मेटाफेज", "इन्टरफेज", "एनाफेज (Anaphase)", "प्रोफेज"],
    answerIndex: 2,
    explanation: "Anaphase मा स्पिन्डल तन्तुको खिचाइले सिस्टर क्रोम्याटिडहरू विपरीत ध्रुवतर्फ सर्छन्।"
  },
  {
    id: "bio-158",
    question: "DNA प्रतिकृति (replication) सुरु हुनुअघि DNA का दुई रज्जु (strands) छुट्याउने इन्जाइम के हो?",
    options: ["लाइगेज", "पेप्सिन", "एमाइलेज", "हेलिकेज (Helicase)"],
    answerIndex: 3,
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
    options: ["rRNA मात्र", "tRNA (ट्रान्सफर RNA)", "DNA प्लाज्मिड", "सेलुलोज"],
    answerIndex: 1,
    explanation: "tRNA को एन्टिकोडेनले mRNA कोडेन चिनी उपयुक्त amino acid राइबोसोममा ल्याउँछ।"
  },
  {
    id: "bio-161",
    question: "mRNA मा कतिवटा न्यूक्लियोटाइड मिलेर एक कोडेन (codon) बन्छ?",
    options: ["१", "१०", "३", "२०"],
    answerIndex: 2,
    explanation: "जेनेटिक कोडमा ३ वटा बेस मिलेर एक codon बन्छ।"
  },
  {
    id: "bio-162",
    question: "युकेरियोटिक pre-mRNA बाट हटाइने गैर-कोडिङ अनुक्रमलाई के भनिन्छ?",
    options: ["एक्सोन", "राइबोसोम", "जाइलम", "इन्ट्रोन (Intron)"],
    answerIndex: 3,
    explanation: "स्प्लाइसिङ प्रक्रियामा introns हटाइन्छन् र exons जोडिन्छन्।"
  },
  {
    id: "bio-163",
    question: "मटरको बिरुवामा हाइब्रिड सन्तानमा देखिने तर अर्कोमा लुक्ने गुणलाई मेन्डलले के भने?",
    options: ["Dominant र Recessive", "म्युटेसन", "अस्मोसिस", "ट्रान्सपिरेशन"],
    answerIndex: 0,
    explanation: "हेटेरोजाइगस अवस्थामा अभिव्यक्त हुने गुण dominant र लुक्ने गुण recessive हुन्छ।"
  },
  {
    id: "bio-164",
    question: "मानवको सामान्य शारीरिक (somatic) कोशिकामा क्रोमोजोमको कुल सङ्ख्या कति हुन्छ?",
    options: ["२३ मात्र", "४६ (२३ जोडी)", "१००", "१२"],
    answerIndex: 1,
    explanation: "सामान्य मानव सोम्याटिक कोशिकामा ४६ क्रोमोजोम (२२ जोडी अटोसोम र १ जोडी सेक्स क्रोमोजोम) हुन्छन्।"
  },
  {
    id: "bio-165",
    question: "मानवमा महिलाको सामान्य सेक्स क्रोमोजोम जोडी कुन हो?",
    options: ["XY", "YY", "XX", "OO"],
    answerIndex: 2,
    explanation: "सामान्य मानव महिलामा XX र पुरुषमा XY सेक्स क्रोमोजोम जोडी हुन्छ।"
  },
  {
    id: "bio-166",
    question: "DNA अनुक्रममा अचानक हुने स्थायी परिवर्तनलाई के भनिन्छ?",
    options: ["वाष्पोत्सर्जन", "अल्बेडो", "डेल्टा", "उत्परिवर्तन (Mutation)"],
    answerIndex: 3,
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
    options: ["होमोलोगस अङ्ग", "समवृत्ति (Analogous) अङ्ग", "न्यूक्लियस", "जाइलम"],
    answerIndex: 1,
    explanation: "अभिसारी क्रमविकास (convergent evolution) बाट समान कामका लागि बनेका अङ्ग analogous हुन्छन्।"
  },
  {
    id: "bio-169",
    question: "जीवाश्म (fossils) को अध्ययन गर्ने विज्ञानलाई के भनिन्छ?",
    options: ["कार्टोग्राफी", "हाइड्रोलजी", "Paleontology", "मेट्रोलोजी"],
    answerIndex: 2,
    explanation: "प्राचीन जीवनका जीवाश्म अध्ययन गर्ने शास्त्र paleontology हो।"
  },
  {
    id: "bio-170",
    question: "भाइरस (Virus) को मूल संरचनामा मुख्यतः के हुन्छ?",
    options: ["माइटोकोन्ड्रिया र सेल वाल", "जाइलम र फ्लोएम", "हड्डी र मांसपेशी", "DNA/RNA र प्रोटिन कोट"],
    answerIndex: 3,
    explanation: "भाइरस कोशिकाविहीन हुन्छ र यसमा DNA वा RNA आनुवंशिक पदार्थ तथा capsid प्रोटिन हुन्छ।"
  },
 {
    id: "bio-171",
    question: "ढुसी (Fungi) को कोशिका भित्तामा सामान्यतः कुन पोलिस्याकराइड पाइन्छ?",
    options: ["सेलुलोज मात्र", "हेमोग्लोबिन", "काइटिन (Chitin)", "इन्सुलिन"],
    answerIndex: 2,
    explanation: "ढुसीको कोशिका भित्तामा chitin प्रमुख संरचनात्मक बहुलकका रूपमा पाइन्छ।"
  },
  {
    id: "bio-172",
    question: "वनस्पति कोशिकाको भित्तामा प्रमुख संरचनात्मक फाइबर कुन हो?",
    options: ["काइटिन", "सेलुलोज (Cellulose)", "केराटिन", "मायोसिन"],
    answerIndex: 1,
    explanation: "वनस्पति कोशिका भित्ताको मुख्य घटक cellulose हो।"
  },
  {
    id: "bio-173",
    question: "बिरुवाको जरामा हुने राइजोबियम (Rhizobium) जीवाणुले मुख्यतः केमा मद्दत गर्छ?",
    options: ["सूर्यग्रहण", "रगत जमाउने", "वायुचाप घटाउने", "नाइट्रोजन फिक्सेसन"],
    answerIndex: 3,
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
    options: ["अकशेरुकी", "ब्रायोफाइटा", "कशेरुकी (Vertebrates)", "शैवाल"],
    answerIndex: 2,
    explanation: "मेरुदण्ड भएका प्राणीहरू vertebrates मा पर्छन्।"
  },
  {
    id: "bio-176",
    question: "कीरा, माकुरा र क्रस्टासियन कुन सङ्घ (phylum) मा पर्छन्?",
    options: ["मोलुस्का", "आर्थ्रोपोडा (Arthropoda)", "एनेलिडा", "पोरीफेरा"],
    answerIndex: 1,
    explanation: "जोडिएका उपाङ्ग र काइटिनयुक्त बाह्य कङ्काल भएका प्राणी Arthropoda मा पर्छन्।"
  },
  {
    id: "bio-177",
    question: "उभयचर (Amphibians) को एक विशिष्ट विशेषता के हो?",
    options: ["पखेटा उडान मात्र", "बिरुवाको पात", "ज्वालामुखी बास", "जल र स्थल अनुकूल जीवन"],
    answerIndex: 3,
    explanation: "भ्यागुता जस्ता amphibians को जीवनचक्र प्रायः पानी र जमिन दुवैसँग जोडिन्छ।"
  },
  {
    id: "bio-178",
    question: "स्तनधारी (Mammals) को विशिष्ट पहिचानमध्ये कुन पर्छ?",
    options: ["Mammary glands र रौँ", "क्लोरोफिल", "गिल्स मात्र", "सेलुलोज भित्ता"],
    answerIndex: 0,
    explanation: "स्तन ग्रन्थिबाट दूध खुवाउने र सामान्यतः रौँ/कपाल हुनु स्तनधारीको विशेषता हो।"
  },
  {
    id: "bio-179",
    question: "कङ्काल मांसपेशी (skeletal muscle) को सङ्कुचनमा मुख्य प्रोटिन कुन हुन्?",
    options: ["हेमोग्लोबिन र क्लोरोफिल", "अल्बुमिन र सुक्रोज", "एक्टिन र मायोसिन", "सेलुलोज र लिग्निन"],
    answerIndex: 2,
    explanation: "Actin र myosin फिलामेन्टको स्लाइडिङ अन्तरक्रियाबाट मांसपेशी सङ्कुचित हुन्छ।"
  },
  {
    id: "bio-180",
    question: "मानव शरीरको सबैभन्दा ठूलो आन्तरिक ग्रन्थि (organ/gland) कुन हो?",
    options: ["थाइरोइड", "कलेजो (Liver)", "पिट्युटरी", "एड्रेनल"],
    answerIndex: 1,
    explanation: "कलेजो (liver) मानव शरीरको सबैभन्दा ठूलो आन्तरिक ग्रन्थि/अङ्गमध्ये एक हो जसले पित्त (bile) र अनेक उपापचय कार्य गर्छ।"
  },
  {
    id: "bio-181",
    question: "पित्त (Bile) कहाँ बन्छ र कहाँ अस्थायी रूपमा भण्डार हुन्छ?",
    options: ["फोक्सोमा बन्छ", "मृगौलामा बन्छ", "मुटुमा बन्छ", "कलेजोमा, पित्ताशयमा भण्डार"],
    answerIndex: 3,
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
    options: ["मुटु विश्रामको चाप", "मुटु सङ्कुचित हुँदाको चाप", "श्वास दर", "मृगौला आकार"],
    answerIndex: 1,
    explanation: "निलय सङ्कुचन (systole) हुँदा धमनीमा पर्ने उच्च चाप systolic pressure हो।"
  },
  {
    id: "bio-184",
    question: "मुटुको प्राकृतिक पेसमेकर (pacemaker) भनेर कुन संरचनालाई चिनिन्छ?",
    options: ["अल्भिओलस", "नेफ्रोन", "SA नोड (Sinoatrial node)", "भिल्ली"],
    answerIndex: 2,
    explanation: "SA node ले नियमित विद्युतीय आवेग उत्पन्न गरी मुटुको धड्कनको लय सुरु गर्छ।"
  },
  {
    id: "bio-185",
    question: "मानव आँखाको कुन भागमा प्रकाश संवेदनशील कोशिका (rods र cones) हुन्छन्?",
    options: ["इयरड्रम", "नाखको प्वाल", "जिब्रो", "रेटिना (Retina)"],
    answerIndex: 3,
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
    options: ["रेटिना", "कोक्लिया (Cochlea)", "स्टोमाटा", "जाइलम"],
    answerIndex: 1,
    explanation: "Cochlea भित्रका हेयर कोशिकाहरूले ध्वनि कम्पनलाई श्रवण स्नायु सङ्केतमा बदल्छन्।"
  },
  {
    id: "bio-188",
    question: "शरीरको सन्तुलन (equilibrium) सँग भित्री कानको कुन भाग मुख्यतः जोडिन्छ?",
    options: ["कोक्लिया मात्र", "पुतली", "Semicircular / vestibular", "भिल्ली"],
    answerIndex: 2,
    explanation: "Vestibular प्रणाली र semicircular canals ले टाउकोको गति र सन्तुलन अनुभूतिमा सघाउँछन्।"
  },
  {
    id: "bio-189",
    question: "शरीरको आन्तरिक वातावरण सन्तुलित राख्ने प्रक्रियालाई के भनिन्छ?",
    options: ["सबडक्सन", "अल्बेडो", "डेल्टा", "होमियोस्टासिस (Homeostasis)"],
    answerIndex: 3,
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
    options: ["इन्सुलिन", "इथाइलिन (Ethylene)", "थाइरोक्सिन", "एड्रेनालिन"],
    answerIndex: 1,
    explanation: "Ethylene एक ग्यासयुक्त वनस्पति हार्मोन हो जो फल पाक्ने र senescence/abscission सँग सम्बन्धित छ।"
  },
  {
    id: "bio-192",
    question: "बिरुवामा प्रकाशतिर मोड्ने (phototropism) वृद्धिमा कुन हार्मोन भूमिका खेल्छ?",
    options: ["इन्सुलिन", "एड्रेनालिन", "अक्सिन (Auxin)", "पेप्सिन"],
    answerIndex: 2,
    explanation: "Auxin ले कोष लम्बाइ र वृद्धि नियमन गर्दै phototropism तथा tropic वृद्धिमा सघाउँछ।"
  },
  {
    id: "bio-193",
    question: "जीवित प्राणीमा कार्बन, हाइड्रोजन, अक्सिजन, नाइट्रोजनसँगै जैविक अणुमा के पाइन्छ?",
    options: ["सुन र चाँदी मात्र", "पारा मात्र", "रेडन मात्र", "फस्फोरस र सल्फर"],
    answerIndex: 3,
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
    options: ["लिपिड", "पोलिस्याकराइड", "हार्मोन", "भिटामिन"],
    answerIndex: 1,
    explanation: "यी सबै शर्करा एकाइहरू जोडिएर बनेका polysaccharides हुन्।"
  },
  {
    id: "bio-196",
    question: "जीवको समुदायमा सङ्ख्या वा प्रभावको आधारमा असाधारण भूमिका खेल्ने प्रजाति के हो?",
    options: ["मरुभूमि", "गर्ज", "किस्टोन प्रजाति (Keystone)", "एटोल"],
    answerIndex: 2,
    explanation: "आफ्नो सङ्ख्याभन्दा बढी पारिस्थितिक प्रभाव पार्ने प्रजातिलाई keystone species भनिन्छ।"
  },
  {
    id: "bio-197",
    question: "वातावरणमा प्रजातिले ओगट्ने भूमिका र स्रोत प्रयोगको दायरा के हो?",
    options: ["अक्षांश", "आइसोबार", "कन्टुर", "निक (Ecological niche)"],
    answerIndex: 3,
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
    options: ["ECG", "PCR (पोलिमरेज चेन रिएक्सन)", "SONAR", "BAROMETER"],
    answerIndex: 1,
    explanation: "Polymerase Chain Reaction (PCR) ले लक्षित DNA अनुक्रमलाई छिटो गुणात्मक रूपमा बढाउँछ।"
  },
  {
    id: "bio-200",
    question: "विशिष्ट DNA अनुक्रममा जीनोम सम्पादन गर्न प्रयोग हुने चर्चित प्रणाली कुन हो?",
    options: ["GPS", "LIGO", "CRISPR-Cas9", "RAIN GAUGE"],
    answerIndex: 2,
    explanation: "CRISPR-Cas9 ले गाइड RNA को सहायताले लक्षित DNA स्थान पहिचान र सम्पादन गर्न सघाउँछ।"
  },

  {
    id: "bio-201",
    question: "कोशिकाका भित्री अणु/अङ्गक आफैँमा जीवित नभए पनि सिङ्गो कोशिका जीवित हुने गुणलाई के भनिन्छ?",
    options: ["Emergent property", "Osmosis", "Diffusion", "Mutation"],
    answerIndex: 0,
    explanation: "भागहरू मिलेर नयाँ स्तरको गुण देखापर्ने अवस्थालाई emergent property भनिन्छ।"
  },
  {
    id: "bio-202",
    question: "एकल न्यूरोनमा नभई मस्तिष्क र स्नायु प्रणालीको सञ्जालमा देखिने चेतना र विचार कस्तो गुण हो?",
    options: ["Homeostasis", "Emergent property", "Catabolism", "Transpiration"],
    answerIndex: 1,
    explanation: "स्नायु प्रणाली र मस्तिष्कका जटिल सञ्जालबाट चेतना तथा व्यवहारजस्ता emergent properties देखा पर्छन्।"
  },
  {
    id: "bio-203",
    question: "मानव मस्तिष्कको सोच्ने, योजना बनाउने र चेतनासँग जोडिएको सबैभन्दा ठूलो भाग कुन हो?",
    options: ["Cerebellum", "Medulla oblongata", "Cerebrum", "Pons"],
    answerIndex: 2,
    explanation: "Cerebrum मस्तिष्कको सबैभन्दा ठूलो भाग हो जसले उच्च संज्ञानात्मक कार्य गर्छ।"
  },
  {
    id: "bio-204",
    question: "शरीरको सन्तुलन, मुद्रा र ऐच्छिक चालको समन्वय गर्ने मस्तिष्कको भाग कुन हो?",
    options: ["Hypothalamus", "Thalamus", "Pineal gland", "Cerebellum"],
    answerIndex: 3,
    explanation: "Cerebellum ले गति समन्वय र सन्तुलन कायम राख्न प्रमुख भूमिका खेल्छ।"
  },
  {
    id: "bio-205",
    question: "श्वासप्रश्वास, मुटुको चाल र रक्तचाप जस्ता अनैच्छिक कार्य नियन्त्रण गर्ने भाग कुन हो?",
    options: ["Medulla oblongata", "Cerebral cortex", "Corpus callosum", "Olfactory bulb"],
    answerIndex: 0,
    explanation: "Brainstem को medulla oblongata ले श्वास र मुटुको चालजस्ता अत्यावश्यक अनैच्छिक क्रिया नियन्त्रण गर्छ।"
  },
  {
    id: "bio-206",
    question: "शरीरको तापक्रम, भोक, प्यास र पिट्युटरी ग्रन्थी नियन्त्रण गर्ने मस्तिष्क क्षेत्र कुन हो?",
    options: ["Cerebellum", "Hypothalamus", "Medulla", "Sclera"],
    answerIndex: 1,
    explanation: "Hypothalamus ले homeostasis र endocrine प्रणालीको समन्वयमा मुख्य भूमिका खेल्छ।"
  },
  {
    id: "bio-207",
    question: "संवेदी सङ्केत (दृष्टि, श्रवण, स्पर्श आदि) लाई cerebral cortex तर्फ पठाउने रिले केन्द्र के हो?",
    options: ["Hippocampus", "Amygdala", "Thalamus", "Cerebellum"],
    answerIndex: 2,
    explanation: "Thalamus ले अधिकांश संवेदी सूचना प्रशोधन गरी cerebral cortex मा पठाउँछ।"
  },
  {
    id: "bio-208",
    question: "नयाँ सम्झना (memory) बन्ने र सिकाइसँग जोडिएको मस्तिष्क संरचना कुन हो?",
    options: ["Pons", "Hypothalamus", "Medulla", "Hippocampus"],
    answerIndex: 3,
    explanation: "Hippocampus स्मृति गठन र spatial navigation सँग नजिकबाट सम्बन्धित छ।"
  },
  {
    id: "bio-209",
    question: "डर, रिस र भावनात्मक प्रतिक्रियासँग नजिकबाट जोडिँदै limbic प्रणालीमा रहने भाग के हो?",
    options: ["Amygdala", "Cochlea", "Retina", "Nephron"],
    answerIndex: 0,
    explanation: "Amygdala ले भावनात्मक मूल्याङ्कन र डर/सजगता प्रतिक्रियामा भूमिका खेल्छ।"
  },
  {
    id: "bio-210",
    question: "मस्तिष्कका बायाँ र दायाँ गोलार्ध (hemispheres) जोड्ने स्नायु तन्तुको पुल के हो?",
    options: ["Spinal cord", "Corpus callosum", "Optic nerve", "Vagus nerve"],
    answerIndex: 1,
    explanation: "Corpus callosum ले बायाँ र दायाँ cerebral hemispheres बीच सूचना आदानप्रदान गराउँछ।"
  },
  {
    id: "bio-211",
    question: "अङ्गहरूबाट CNS तर्फ संवेदी (sensory) सूचना लैजाने स्नायु तन्तुलाई के भनिन्छ?",
    options: ["Motor neurons", "Efferent fibers", "Afferent neurons", "Glial cells"],
    answerIndex: 2,
    explanation: "Afferent (sensory) neurons ले बाह्य वा आन्तरिक सङ्केत CNS तर्फ पुर्याउँछन्।"
  },
  {
    id: "bio-212",
    question: "CNS बाट मांसपेशी वा ग्रन्थीतिर आदेश लैजाने स्नायु तन्तुलाई के भनिन्छ?",
    options: ["Sensory neurons", "Afferent fibers", "Dendrites", "Motor (efferent) neurons"],
    answerIndex: 3,
    explanation: "Motor (efferent) neurons ले CNS बाट effectors (मांसपेशी वा ग्रन्थी) मा सङ्केत लैजान्छन्।"
  },
  {
    id: "bio-213",
    question: "CNS भित्र दुई वा बढी neurons बीच सङ्केत जोड्ने मध्यवर्ती neuron के हो?",
    options: ["Interneuron", "Schwann cell", "Oligodendrocyte", "Erythrocyte"],
    answerIndex: 0,
    explanation: "Interneurons ले मस्तिष्क र spinal cord भित्र reflex तथा जटिल सर्किट बनाउँछन्।"
  },
  {
    id: "bio-214",
    question: "Axon वरिपरि myelin sheath बनाइ विद्युतीय सङ्केत छिटो सार्न मद्दत गर्ने कोष के हुन्?",
    options: ["Neurons मात्र", "Glial cells (Myelin)", "Platelets", "Osteoblasts"],
    answerIndex: 1,
    explanation: "CNS मा oligodendrocytes र PNS मा Schwann cells ले myelin sheath बनाई conduction छिटो बनाउँछन्।"
  },
  {
    id: "bio-215",
    question: "Myelinated axon मा action potential एक Node of Ranvier बाट अर्कोमा उफ्रने गतिलाई के भनिन्छ?",
    options: ["Passive diffusion", "Synaptic delay", "Saltatory conduction", "Endocytosis"],
    answerIndex: 2,
    explanation: "Saltatory conduction मा आवेग Nodes of Ranvier बीच छिटो अघि बढ्दा ऊर्जा पनि बचत हुन्छ।"
  },
  {
    id: "bio-216",
    question: "विश्राम अवस्थामा रहेको neuron को झिल्लीको भित्री भाग बाहिरको तुलनामा सामान्यतः कस्तो हुन्छ?",
    options: ["धनात्मक (+70 mV)", "शून्य (0 mV)", "अत्यधिक धनात्मक", "ऋणात्मक (करिब -70 mV)"],
    answerIndex: 3,
    explanation: "Resting membrane potential मा झिल्लीभित्र ऋणात्मक चार्ज (करिब -70 mV) रहन्छ।"
  },
  {
    id: "bio-217",
    question: "Depolarization पछि झिल्लीको विभव पुनः ऋणात्मक विश्रामतर्फ फर्किने अवस्थालाई के भनिन्छ?",
    options: ["Repolarization", "Depolarization", "Threshold", "Synapsis"],
    answerIndex: 0,
    explanation: "K+ आयन बाहिर निस्कँदा झिल्ली विभव पुनः ऋणात्मक दिशामा फर्कने प्रक्रिया repolarization हो।"
  },
  {
    id: "bio-218",
    question: "मस्तिष्क र spinal cord लाई घेरेर सुरक्षा दिने तीन झिल्ली तहलाई के भनिन्छ?",
    options: ["Pleura", "Meninges", "Pericardium", "Periosteum"],
    answerIndex: 1,
    explanation: "Dura mater, arachnoid र pia mater मिलेर meninges बन्छ।"
  },
  {
    id: "bio-219",
    question: "मस्तिष्क र spinal cord वरिपरि रही आघात सोस्ने तरल के हो?",
    options: ["Bile", "Lymph", "Cerebrospinal fluid (CSF)", "Synovial fluid"],
    answerIndex: 2,
    explanation: "Cerebrospinal fluid (CSF) ले CNS लाई कुसन सुरक्षा र पोषण/आयन सन्तुलन दिन्छ।"
  },
  {
    id: "bio-220",
    question: "मस्तिष्कबाट सिधै निस्किने स्नायुहरूलाई के भनिन्छ?",
    options: ["Spinal nerves", "Enteric nerves", "Lymphatics", "Cranial nerves"],
    answerIndex: 3,
    explanation: "मानवमा १२ जोडी cranial nerves मस्तिष्कबाट सिधै निस्किन्छन्।"
  },
  {
    id: "bio-221",
    question: "पाचन नलीको आफ्नै स्नायु सञ्जाल जसले आन्द्राको चाल नियमन गर्छ, त्यसलाई के भनिन्छ?",
    options: ["Enteric nervous system", "Somatic system", "Vestibular system", "Lymphatic system"],
    answerIndex: 0,
    explanation: "Enteric nervous system ले पाचन नलीको peristalsis र स्रावलाई स्थानीय रूपमा नियन्त्रण गर्छ।"
  },
  {
    id: "bio-222",
    question: "Parasympathetic स्नायु प्रणालीको मुख्य neurotransmitter कुन हो?",
    options: ["Adrenaline", "Acetylcholine", "Dopamine", "Histamine"],
    answerIndex: 1,
    explanation: "Parasympathetic postganglionic तन्तुहरूले मुख्यतः acetylcholine प्रयोग गर्छन्।"
  },
  {
    id: "bio-223",
    question: "मांसपेशी खुम्च्याउने संकेतमा motor neuron ले neuromuscular junction मा कुन neurotransmitter छोड्छ?",
    options: ["GABA", "Serotonin", "Acetylcholine", "Melatonin"],
    answerIndex: 2,
    explanation: "Neuromuscular junction मा acetylcholine ले मांसपेशी झिल्लीमा depolarization सुरु गर्छ।"
  },
  {
    id: "bio-224",
    question: "CNS मा मुख्य अवरोधक (inhibitory) neurotransmitter कुन हो?",
    options: ["Glutamate", "ATP", "Nitric oxide", "GABA"],
    answerIndex: 3,
    explanation: "GABA (gamma-aminobutyric acid) मस्तिष्कको प्रमुख inhibitory neurotransmitter हो।"
  },
  {
    id: "bio-225",
    question: "CNS मा मुख्य उत्तेजक (excitatory) neurotransmitter कुन हो?",
    options: ["Glutamate", "Glycine", "Melatonin", "Bilirubin"],
    answerIndex: 0,
    explanation: "Glutamate मस्तिष्कमा सबैभन्दा व्यापक पाइने excitatory neurotransmitter हो।"
  },
  {
    id: "bio-226",
    question: "इनाम (reward), प्रेरणा र गति नियन्त्रणसँग सम्बन्धित neurotransmitter कुन हो?",
    options: ["Cortisol", "Dopamine", "Thyroxine", "Oxytocin"],
    answerIndex: 1,
    explanation: "Dopamine reward pathways र motor नियन्त्रणमा महत्त्वपूर्ण भूमिका खेल्छ।"
  },
  {
    id: "bio-227",
    question: "मुड, निद्रा र पाचनसँग जोडिएको monoamine neurotransmitter कुन हो?",
    options: ["Insulin", "Pepsin", "Serotonin", "Amylase"],
    answerIndex: 2,
    explanation: "Serotonin मस्तिष्क र आन्द्रा दुवैमा पाइने महत्त्वपूर्ण neurotransmitter हो।"
  },
  {
    id: "bio-228",
    question: "स्नायु प्रणालीमा action potential सुरु हुन आवश्यक न्यूनतम झिल्ली विभवलाई के भनिन्छ?",
    options: ["Resting potential", "Hyperpolarization", "Osmotic potential", "Threshold potential"],
    answerIndex: 3,
    explanation: "Threshold potential पुगेपछि voltage-gated Na+ च्यानल खुली action potential सुरु हुन्छ।"
  },
  {
    id: "bio-229",
    question: "एक action potential लगत्तै अर्को action potential तुरुन्तै नबन्ने छोटो अवधिलाई के भनिन्छ?",
    options: ["Refractory period", "Lag phase", "Dormancy", "Metaphase"],
    answerIndex: 0,
    explanation: "Refractory period ले आवेगलाई एकै दिशामा अघि बढ्न र पुनः तयार हुन मद्दत गर्छ।"
  },
  {
    id: "bio-230",
    question: "प्राकृतिक पेप्टाइड जसले दुखाइ कम गर्न मद्दत गर्छ, त्यसलाई के भनिन्छ?",
    options: ["Adrenaline", "Endorphins", "Histamine", "Renin"],
    answerIndex: 1,
    explanation: "Endorphins ले opioid receptors सँग जोडिई दुखाइको अनुभूति घटाउन सघाउँछन्।"
  },
  {
    id: "bio-231",
    question: "अनुभव र सिकाइअनुसार स्नायु सञ्जाल परिवर्तन हुने मस्तिष्कको गुणलाई के भनिन्छ?",
    options: ["Atrophy", "Neuroplasticity", "Necrosis", "Calcification"],
    answerIndex: 2,
    explanation: "Neuroplasticity ले synaptic strength र सञ्जाल पुनर्गठन गरी सिकाइ र अनुकूलन सम्भव बनाउँछ।"
  },
  {
    id: "bio-232",
    question: "अन्तःस्रावी (Endocrine) ग्रन्थीहरूले हार्मोन कहाँ छोड्छन्?",
    options: ["डक्टमार्फत छालामा", "आमाशयको गुहामा", "श्वास नलीमा", "सिधै रगतमा"],
    answerIndex: 3,
    explanation: "Endocrine ग्रन्थीहरू डक्टविहीन हुन्छन् र हार्मोन सिधै रक्तप्रवाहमा छोड्छन्।"
  },
  {
    id: "bio-233",
    question: "आफ्ना र अन्य धेरै अन्तःस्रावी ग्रन्थीको नियमनमा जोडिएकाले 'मास्टर ग्रन्थी' भनिने ग्रन्थी कुन हो?",
    options: ["Pituitary gland", "Parotid gland", "Sweat gland", "Spleen"],
    answerIndex: 0,
    explanation: "Pituitary gland ले वृद्धि, थाइरोइड, एड्रेनल र प्रजननसम्बन्धी हार्मोन नियमनमा सघाउँछ।"
  },
  {
    id: "bio-234",
    question: "चयापचय (metabolic rate) नियन्त्रण गर्ने थाइरोक्सिन हार्मोन बनाउने ग्रन्थी कुन हो?",
    options: ["Pineal gland", "Thyroid gland", "Thymus", "Pancreas"],
    answerIndex: 1,
    explanation: "Thyroid gland ले थाइरोक्सिन (T4) र T3 हार्मोन बनाई आधारभूत चयापचय दर नियमन गर्छ।"
  },
  {
    id: "bio-235",
    question: "तत्काल तनाव वा संकटमा 'fight-or-flight' प्रतिक्रिया बढाउने एड्रेनल भागको हार्मोन के हो?",
    options: ["Melatonin", "Oxytocin", "Adrenaline (Epinephrine)", "Calcitonin"],
    answerIndex: 2,
    explanation: "Adrenal medulla बाट निस्कने adrenaline ले मुटुको चाल र सतर्कता बढाउँछ।"
  },
  {
    id: "bio-236",
    question: "रगतमा क्याल्सियम (Ca2+) स्तर बढाउन मद्दत गर्ने हार्मोन कुन हो?",
    options: ["Insulin", "Melatonin", "Oxytocin", "Parathyroid hormone (PTH)"],
    answerIndex: 3,
    explanation: "Parathyroid hormone ले हड्डी, मृगौला र आन्द्राको मार्गबाट रगतमा Ca2+ स्तर बढाउँछ।"
  },
  {
    id: "bio-237",
    question: "निद्रा-जागृत चक्र (circadian rhythm) सँग जोडिएको melatonin हार्मोन बनाउने ग्रन्थी के हो?",
    options: ["Pineal gland", "Thyroid gland", "Adrenal cortex", "Gallbladder"],
    answerIndex: 0,
    explanation: "अँध्यारोमा pineal gland ले melatonin स्राव बढाएर निद्रा चक्र नियमनमा सघाउँछ।"
  },
  {
    id: "bio-238",
    question: "प्रसव सङ्कुचन र दूध निष्कासनसँग जोडिएको हार्मोन कुन हो?",
    options: ["Thyroxine", "Oxytocin", "Glucagon", "Aldosterone"],
    answerIndex: 1,
    explanation: "Oxytocin ले पाठेघरको सङ्कुचन र स्तन ग्रन्थिबाट दूध निष्कासनमा भूमिका खेल्छ।"
  },
  {
    id: "bio-239",
    question: "मृगौलाबाट पानी पुनः सोसेर शरीरमा पानी सन्तुलन राख्ने हार्मोन (ADH) के हो?",
    options: ["Cortisol", "Insulin", "Vasopressin (ADH)", "Testosterone"],
    answerIndex: 2,
    explanation: "Antidiuretic hormone (vasopressin) ले मृगौलाको collecting duct मा पानी सोस्न बढाउँछ।"
  },
  {
    id: "bio-240",
    question: "टी-लिम्फोसाइट (T-cells) परिपक्व हुने प्रतिरक्षा अङ्ग कुन हो?",
    options: ["Spleen", "Gallbladder", "Appendix", "Thymus"],
    answerIndex: 3,
    explanation: "Thymus मा T-lymphocytes परिपक्व र चयन भई अनुकूल प्रतिरक्षाका लागि तयार हुन्छन्।"
  },
  {
    id: "bio-241",
    question: "पुराना रातो रक्तकोशिका हटाउने र रगतको भण्डार/प्रतिरक्षामा सघाउने अङ्ग के हो?",
    options: ["Spleen", "Thyroid", "Cochlea", "Trachea"],
    answerIndex: 0,
    explanation: "Spleen ले रक्तकोशिका गुणस्तर जाँच, पुराना RBC हटाउने र प्रतिरक्षा कार्य गर्छ।"
  },
  {
    id: "bio-242",
    question: "बाह्य रोगजनकलाई निल्ने (phagocytosis) सेतो रक्तकोशिका समूहमा कुन पर्छ?",
    options: ["Erythrocytes", "Macrophages र neutrophils", "Platelets", "Osteocytes"],
    answerIndex: 1,
    explanation: "Neutrophils र macrophages ले जीवाणु र कोषीय अवशेष निल्ने phagocytosis गर्छन्।"
  },
  {
    id: "bio-243",
    question: "एन्टिबडी (antibodies) उत्पादन गर्ने प्लाज्मा कोष कुन लिम्फोसाइटबाट बन्छ?",
    options: ["T-cells मात्र", "Red blood cells", "B-cells", "Neurons"],
    answerIndex: 2,
    explanation: "सक्रिय भएका B-lymphocytes plasma cells मा परिणत भई antibodies बनाउँछन्।"
  },
  {
    id: "bio-244",
    question: "अणुको आकार मिल्दा प्रतिरक्षा प्रणालीले आफ्नै तन्तुलाई विदेशी ठानी आक्रमण गर्ने अवस्थालाई के भनिन्छ?",
    options: ["Vaccination", "Symbiosis", "Homeostasis", "Autoimmunity"],
    answerIndex: 3,
    explanation: "Autoimmunity मा प्रतिरक्षा प्रणालीले आफ्नै स्वस्थ कोशिका वा तन्तुविरुद्ध प्रतिक्रिया दिन्छ।"
  },
  {
    id: "bio-245",
    question: "सामान्यतः हानिरहित पदार्थप्रति प्रतिरक्षा प्रणालीको अति-प्रतिक्रिया के हो?",
    options: ["Allergy", "Mitosis", "Transpiration", "Phototropism"],
    answerIndex: 0,
    explanation: "Allergy मा पराग, धुलो वा खानाजस्ता पदार्थप्रति IgE र mast cells सक्रिय भई लक्षण देखिन्छन्।"
  },
  {
    id: "bio-246",
    question: "कङ्काल मांसपेशीलाई हड्डीसँग जोड्ने कडा संयोजी तन्तुलाई के भनिन्छ?",
    options: ["Ligament", "Tendon", "Cartilage", "Meniscus"],
    answerIndex: 1,
    explanation: "Tendon ले मांसपेशीलाई हड्डीसँग जोड्छ; ligament ले हड्डीलाई हड्डीसँग जोड्छ।"
  },
  {
    id: "bio-247",
    question: "जोर्नीमा हड्डीलाई हड्डीसँग जोड्ने र स्थिरता दिने तन्तु के हो?",
    options: ["Tendon", "Myelin", "Ligament", "Epidermis"],
    answerIndex: 2,
    explanation: "Ligaments ले जोर्नीका हड्डीहरू बाँधेर अत्यधिक अनावश्यक चाल रोक्न सघाउँछन्।"
  },
  {
    id: "bio-248",
    question: "जोर्नीको सतहमा घर्षण घटाउने लचिलो संयोजी तन्तु के हो?",
    options: ["Tendon", "Ligament", "Enamel", "Cartilage"],
    answerIndex: 3,
    explanation: "Articular cartilage ले जोर्नीमा हड्डीबीच घर्षण कम गरी सजिलो चाल दिन्छ।"
  },
  {
    id: "bio-249",
    question: "क्याल्सियम र फस्फेट भण्डार गर्ने तथा रक्तकोशिका बन्ने अस्थि मज्जा (marrow) कहाँ हुन्छ?",
    options: ["हड्डी (Bone)", "फोक्सो", "कलेजो", "मुटु"],
    answerIndex: 0,
    explanation: "Bone ले संरचना, खनिज भण्डार र red marrow मार्फत रक्तकोशिका उत्पादनमा सघाउँछ।"
  },
  {
    id: "bio-250",
    question: "मुटुको मांसपेशी (cardiac muscle) को एक विशिष्ट गुण के हो?",
    options: ["स्वैच्छिक नियन्त्रण मात्र", "लगातार लयबद्ध र थकानरहित चाल", "हड्डीमा मात्र जोडिने", "कोशिका झिल्ली नहुने"],
    answerIndex: 1,
    explanation: "Cardiac muscle कोषहरू intercalated discs बाट जोडिई जीवनभर लयबद्ध रूपमा सङ्कुचित हुन्छन्।"
  },
  {
    id: "bio-251",
    question: "आन्द्रा र रक्तनलीको भित्तामा पाइने गैर-धारीदार (non-striated) मांसपेशी के हो?",
    options: ["Skeletal muscle", "Cardiac muscle", "Smooth muscle", "Tendon"],
    answerIndex: 2,
    explanation: "Smooth muscle अनैच्छिक हुन्छ र आन्तरिक अङ्ग तथा रक्तनलीको व्यास नियमन गर्छ।"
  },
  {
    id: "bio-252",
    question: "नवजात शिशुको निषेचित अण्डा (zygote) बाट बनेको पहिलो कोष के हो?",
    options: ["Gamete", "Blastocyst", "Placenta", "Zygote"],
    answerIndex: 3,
    explanation: "भाले र पोथी युग्मक (gametes) मिलेर बन्ने प्रथम diploid कोशिका zygote हो।"
  },
  {
    id: "bio-253",
    question: "गर्भावस्थामा भ्रूणलाई पोषण, ग्यास विनिमय र फोहोर निष्कासनमा जोड्ने अङ्ग के हो?",
    options: ["Placenta", "Thymus", "Spleen", "Gallbladder"],
    answerIndex: 0,
    explanation: "Placenta ले आमा र भ्रूणबीच पदार्थ विनिमय र गर्भावस्थाका हार्मोन सन्तुलनमा सघाउँछ।"
  },
  {
    id: "bio-254",
    question: "गर्भाशयमा भ्रूण सुरक्षित तरलमा रहने थैली (amniotic sac) को मुख्य काम के हो?",
    options: ["पोषण भण्डारण", "आघातबाट सुरक्षा र ताप सन्तुलन", "रगत पम्प गर्ने", "युरिया छान्ने"],
    answerIndex: 1,
    explanation: "Amniotic fluid ले भ्रूणलाई भौतिक आघातबाट जोगाउँछ र स्वतन्त्र चालमा सघाउँछ।"
  },
  {
    id: "bio-255",
    question: "वनस्पतिमा पानीको अणुहरू एक-आपसमा हाइड्रोजन बन्धबाट टाँसिने गुणलाई के भनिन्छ?",
    options: ["Adhesion", "Transpiration", "Cohesion", "Guttation"],
    answerIndex: 2,
    explanation: "Cohesion (पानीका अणुबीच आकर्षण) र adhesion (भित्तासँग टाँसिने गुण) ले xylem मा पानी तान्न सघाउँछन्।"
  },
  {
    id: "bio-256",
    question: "बिरुवाको जराबाट पानी सोस्न क्षेत्रफल बढाउने सूक्ष्म संरचना के हुन्?",
    options: ["Lenticels", "Stomata", "Guard cells", "Root hairs"],
    answerIndex: 3,
    explanation: "Root hairs ले माटोको पानी र खनिज सोस्न सतह क्षेत्रफल निकै बढाउँछन्।"
  },
  {
    id: "bio-257",
    question: "कुन खनिज तत्त्वको कमीले बिरुवामा chlorosis (पात पहेँलो हुने) र chlorophyll कमी देखिन सक्छ?",
    options: ["Nitrogen वा Magnesium", "Gold", "Lead", "Mercury"],
    answerIndex: 0,
    explanation: "Magnesium chlorophyll को केन्द्रमा र nitrogen प्रोटिन/chlorophyll निर्माणमा आवश्यक हुन्छ।"
  },
  {
    id: "bio-258",
    question: "बिरुवाको वृद्धि, कोष विभाजन र जरा/काण्ड विकास नियन्त्रण गर्ने हार्मोन समूहमा के पर्छ?",
    options: ["Insulin", "Auxins र cytokinins", "Adrenaline", "Thyroxine"],
    answerIndex: 1,
    explanation: "Auxins र cytokinins ले कोष विस्तार, विभाजन र बिरुवाको संरचना विकासमा भूमिका खेल्छन्।"
  },
  {
    id: "bio-259",
    question: "पानीको अभावमा stomata बन्द गराई पानी जोगाउन सघाउने वनस्पति हार्मोन कुन हो?",
    options: ["Gibberellin", "Auxin", "Abscisic acid (ABA)", "Cytokinin"],
    answerIndex: 2,
    explanation: "Abscisic acid (ABA) तनाव प्रतिक्रिया र seed dormancy तथा stomatal closure सँग जोडिन्छ।"
  },
  {
    id: "bio-260",
    question: "बीउ अङ्कुरण र काण्ड लम्बाइ बढाउन सघाउने वनस्पति हार्मोन समूह कुन हो?",
    options: ["ABA", "Ethylene", "Insulin", "Gibberellins"],
    answerIndex: 3,
    explanation: "Gibberellins ले बीउ अङ्कुरण, stem elongation र फूल/फल विकासमा भूमिका खेल्छन्।"
  },
  {
    id: "bio-261",
    question: "ब्रायोफाइटा (mosses आदि) को जीवनचक्रमा कुन पुस्ता (generation) प्रमुख देखिन्छ?",
    options: ["Gametophyte (ह्याप्लोइड)", "Sporophyte मात्र", "Seed coat", "Flower"],
    answerIndex: 0,
    explanation: "Mosses जस्ता bryophytes मा haploid gametophyte प्रमुख र स्पष्ट देखिन्छ।"
  },
  {
    id: "bio-262",
    question: "फर्न (ferns) जस्ता vascular बिरुवामा कुन पुस्ता प्रमुख देखिन्छ?",
    options: ["Gametophyte मात्र", "Sporophyte (डिप्लोइड)", "Mycelium", "Capsid"],
    answerIndex: 1,
    explanation: "Ferns तथा seed plants मा diploid sporophyte प्रमुख पुस्ता हो।"
  },
  {
    id: "bio-263",
    question: "बिरुवामा बीजाण्ड (ovule) भित्र भ्रूण र पोषक तन्तु (endosperm) सँगै रहने संरचना के हो?",
    options: ["Spore", "Seed (बीउ)", "Pollen grain", "Stigma"],
    answerIndex: 2,
    explanation: "Seed मा भ्रूण, पोषक भण्डार र सुरक्षात्मक आवरण (seed coat) रहन्छ।"
  },
  {
    id: "bio-264",
    question: "बीउ नबनाई spore बाट प्रजनन गर्ने समूहमा कुन पर्छ?",
    options: ["Angiosperms", "Gymnosperms", "Apple tree", "Ferns र mosses"],
    answerIndex: 3,
    explanation: "Ferns र mosses ले बीउको सट्टा spores मार्फत जीवनचक्र अघि बढाउँछन्।"
  },
  {
    id: "bio-265",
    question: "प्रोटिस्ट (protists) समूहमा कस्ता जीवहरू सामान्यतः समावेश हुन्छन्?",
    options: ["युक्यारियोटिक एककोशिकीय/सरल जीव", "प्रोक्यारियोटिक ब्याक्टेरिया", "भाइरस मात्र", "केवल स्तनधारी"],
    answerIndex: 0,
    explanation: "Protists युक्यारियोटिक हुन्छन् (जस्तै amoeba, paramecium, कतिपय algae) र जनावर, बिरुवा वा ढुसीमा नपर्ने सरल रूप समेट्छन्।"
  },
  {
    id: "bio-266",
    question: "अमिबा (Amoeba) मा चाल र खाना समात्न मद्दत गर्ने अस्थायी प्रवर्धनलाई के भनिन्छ?",
    options: ["Cilia", "Pseudopodia", "Flagella", "Stomata"],
    answerIndex: 1,
    explanation: "Pseudopodia ('झूटा खुट्टा') actin फिलामेन्टको गतिले बनेर चाल र phagocytosis मा सघाउँछ।"
  },
  {
    id: "bio-267",
    question: "ढुसीको शरीर बनाउने धागोजस्ता सूक्ष्म तन्तुहरूलाई के भनिन्छ?",
    options: ["Rhizoids", "Villi", "Hyphae", "Axons"],
    answerIndex: 2,
    explanation: "Hyphae मिलेर mycelium बन्छ जसले पोषक सोस्ने र जैविक पदार्थ विघटन गर्ने काम गर्छ।"
  },
  {
    id: "bio-268",
    question: "ब्रेड वा मदिरा बनाउन प्रयोग हुने एककोशिकीय ढुसी के हो?",
    options: ["Amoeba", "Paramecium", "Diatom", "Yeast"],
    answerIndex: 3,
    explanation: "Yeast एककोशिकीय fungus हो जसले fermentation बाट CO2 र ethanol उत्पादन गर्छ।"
  },
  {
    id: "bio-269",
    question: "समुद्री जैविक कार्बन चक्रमा सिलिका भित्ता हुने एककोशिकीय शैवाल के हुन्?",
    options: ["Diatoms", "Tapeworms", "Earthworms", "Sponges"],
    answerIndex: 0,
    explanation: "Diatoms प्रकाशसंश्लेषी unicellular algae हुन् र यिनको भित्ता silica बाट बनेको हुन्छ।"
  },
  {
    id: "bio-270",
    question: "खण्डीकृत शरीर भएका गँड्यौला (earthworms) र जुका कुन सङ्घमा पर्छन्?",
    options: ["Arthropoda", "Annelida", "Mollusca", "Cnidaria"],
    answerIndex: 1,
    explanation: "Annelida सङ्घका जीवहरूमा स्पष्ट खण्डित शरीर (metamerism) पाइन्छ।"
  },
  {
    id: "bio-271",
    question: "शङ्खेकिरा, अक्टोपस र सिपी कुन सङ्घमा पर्छन्?",
    options: ["Annelida", "Porifera", "Mollusca", "Echinodermata"],
    answerIndex: 2,
    explanation: "Mollusca मा नरम शरीर, visceral mass, mantle र प्रायः calcium carbonate को खोल पाइन्छ।"
  },
  {
    id: "bio-272",
    question: "तारामाछा (starfish) र sea urchin कुन सङ्घमा पर्छन्?",
    options: ["Mollusca", "Cnidaria", "Arthropoda", "Echinodermata"],
    answerIndex: 3,
    explanation: "Echinodermata मा water vascular प्रणाली र वयस्कमा radial symmetry देखिन्छ।"
  },
  {
    id: "bio-273",
    question: "जेलीफिस र कोरल कुन सङ्घमा पर्छन् र यिनमा के विशिष्ट कोष हुन्छ?",
    options: ["Cnidaria र cnidocytes", "Annelida र nephrons", "Chordata र alveoli", "Mollusca र villi"],
    answerIndex: 0,
    explanation: "Cnidaria मा शिकार समात्न र सुरक्षा गर्न cnidocytes (nematocysts) कोष हुन्छन्।"
  },
  {
    id: "bio-274",
    question: "छिद्रयुक्त शरीर र पानी छान्ने प्रणाली हुने सरल जलीय जीव कुन सङ्घमा पर्छन्?",
    options: ["Cnidaria", "Porifera (Sponges)", "Arthropoda", "Chordata"],
    answerIndex: 1,
    explanation: "Porifera का sponges मा choanocytes को मद्दतले पानी छान्ने प्रणाली हुन्छ।"
  },
  {
    id: "bio-275",
    question: "कशेरुकी (vertebrates) को भ्रूण विकासमा मेरुदण्डको पूर्ववर्ती लचिलो संरचना के हो?",
    options: ["Xylem", "Cellulose", "Notochord", "Chitin"],
    answerIndex: 2,
    explanation: "Chordates को विशेषतामध्ये notochord पर्छ जुन धेरै vertebrates मा vertebral column सँग जोडिन्छ।"
  },
  {
    id: "bio-276",
    question: "पानीमा गिल्सबाट श्वास लिने र पखेटा हुने कशेरुकी समूह के हो?",
    options: ["Amphibians", "Reptiles", "Mammals", "Fishes"],
    answerIndex: 3,
    explanation: "Fishes जलीय कशेरुकी हुन् जसले सामान्यतः gills बाट अक्सिजन लिन्छन्।"
  },
  {
    id: "bio-277",
    question: "कत्ला (scales) भएका छेपारो, सर्प र कछुवा कुन समूहमा पर्छन्?",
    options: ["Reptiles", "Amphibians", "Mosses", "Fungi"],
    answerIndex: 0,
    explanation: "Reptiles मा keratin युक्त कत्ला र सुख्खा वातावरणमा पानी जोगाउने छाला पाइन्छ।"
  },
  {
    id: "bio-278",
    question: "पखेटा (feathers) र हावा भरिएका हल्का हड्डी हुने समूह के हो?",
    options: ["Amphibians", "Birds (Aves)", "Mollusks", "Insects"],
    answerIndex: 1,
    explanation: "Birds मा feathers, चुच्चो र उडान अनुकूल शारीरिक संरचना पाइन्छ।"
  },
  {
    id: "bio-279",
    question: "आनुवंशिक रूपले फरक दुई प्रजाति एउटै स्रोतका लागि प्रतिस्पर्धा गर्दा niche कसरी फेरिन सक्छ?",
    options: ["सधैँ लोप हुन्छ", "कुनै असर पर्दैन", "Character displacement वा niche partitioning", "DNA हट्छ"],
    answerIndex: 2,
    explanation: "प्रतिस्पर्धा कम गर्न प्रजातिहरू स्रोत वा समय/स्थान बाँडफाँट (resource partitioning) तर्फ ढल्न सक्छन्।"
  },
  {
    id: "bio-280",
    question: "आफ्नो मूल बासस्थानभन्दा बाहिर पुगी स्थानीय पारिस्थितिकी वा प्रजातिलाई हानि पुर्याउने जीव के हो?",
    options: ["Endemic species", "Keystone species", "Pollinator", "Invasive species"],
    answerIndex: 3,
    explanation: "Invasive species छिटो फैलिएर स्थानीय प्रजाति र पारिस्थितिक सन्तुलनमा नकारात्मक असर पार्न सक्छ।"
  },
  {
    id: "bio-281",
    question: "कुनै निश्चित भौगोलिक क्षेत्रमा मात्र प्राकृतिक रूपमा पाइने प्रजातिलाई के भनिन्छ?",
    options: ["Endemic species", "Cosmopolitan", "Migratory", "Saprophyte"],
    answerIndex: 0,
    explanation: "Endemic species सीमित क्षेत्रमै पाइने भएकाले बासस्थान संरक्षणमा विशेष ध्यान चाहिन्छ।"
  },
  {
    id: "bio-282",
    question: "पारिस्थितिक प्रणालीमा कुनै अवरोधपछि पुनः पुरानै वा सन्तुलित अवस्थामा फर्कने क्षमता के हो?",
    options: ["Eutrophication", "Resilience", "Mutation", "Subduction"],
    answerIndex: 1,
    explanation: "Ecological resilience ले अवरोध वा परिवर्तनपछि प्रणालीको कार्य र संरचना पुनः सम्हाल्ने क्षमता जनाउँछ।"
  },
  {
    id: "bio-283",
    question: "वायुमण्डलीय कार्बन डाइअक्साइड (CO2) सोसेर जैविक अणुमा रूपान्तरण गर्ने मुख्य प्रक्रिया के हो?",
    options: ["Respiration", "Fermentation", "Photosynthesis", "Transpiration"],
    answerIndex: 2,
    explanation: "Photosynthesis ले CO2 लाई जैविक शर्करामा बदली वैश्विक कार्बन चक्रमा प्रमुख भूमिका खेल्छ।"
  },
  {
    id: "bio-284",
    question: "माटोका नाइट्रेट (NO3-) लाई नाइट्रोजन ग्यास (N2) मा बदली वायुमण्डलमा फर्काउने प्रक्रिया के हो?",
    options: ["Fixation", "Assimilation", "Transpiration", "Denitrification"],
    answerIndex: 3,
    explanation: "Denitrifying bacteria ले नाइट्रेटलाई N2 ग्यासमा बदल्दै नाइट्रोजन चक्र पूरा गर्छन्।"
  },
  {
    id: "bio-285",
    question: "नाइट्रोजनयुक्त फोहोर (युरिया वा युरिक एसिड) रगतबाट छानी शरीरबाहिर निकाल्ने प्रणाली कुन हो?",
    options: ["Excretory system (मृगौला)", "Digestive system", "Skeletal system", "Integumentary"],
    answerIndex: 0,
    explanation: "Excretory प्रणालीले मेटाबोलिक फोहोर र जल/इलेक्ट्रोलाइट सन्तुलन कायम राख्छ।"
  },
  {
    id: "bio-286",
    question: "मानव शरीरको सबैभन्दा ठूलो बाह्य अङ्ग जसले सुरक्षा र ताप नियमन गर्छ, त्यो के हो?",
    options: ["Liver", "Skin (छाला)", "Spleen", "Pancreas"],
    answerIndex: 1,
    explanation: "Skin ले भौतिक अवरोध, रोगजनक सुरक्षा, पसिनाबाट ताप नियमन र स्पर्श संवेदना दिन्छ।"
  },
  {
    id: "bio-287",
    question: "छालाको बाहिरी तह जसले जलरोधी सुरक्षा दिन्छ, त्यसलाई के भनिन्छ?",
    options: ["Dermis", "Hypodermis", "Epidermis", "Endodermis"],
    answerIndex: 2,
    explanation: "Epidermis छालाको बाहिरी तह हो जहाँ keratin युक्त कोषहरूले सुरक्षा दिन्छन्।"
  },
  {
    id: "bio-288",
    question: "पराबैजनी (UV) किरणबाट छालाका कोषलाई जोगाउने रङद्रव्य (pigment) कुन हो?",
    options: ["Chlorophyll", "Hemoglobin", "Bilirubin", "Melanin"],
    answerIndex: 3,
    explanation: "Melanin ले UV विकिरण सोसेर छालाका कोशिकाको DNA लाई क्षति हुनबाट जोगाउन मद्दत गर्छ।"
  },
  {
    id: "bio-289",
    question: "सामान्य मानव शरीरको भित्री तापक्रम करिब कति सेल्सियस हुन्छ?",
    options: ["37°C (करिब 98.6°F)", "0°C", "100°C", "15°C"],
    answerIndex: 0,
    explanation: "सामान्य मानव core body temperature करिब 37°C वरिपरि स्थिर रहन्छ।"
  },
  {
    id: "bio-290",
    question: "रगतको सामान्य pH मानव शरीरमा कति साँघुरो सीमामा रहन्छ?",
    options: ["2.0–3.0", "7.35–7.45", "10.0–11.0", "5.0–5.5"],
    answerIndex: 1,
    explanation: "मानव रगत हल्का क्षारीय (करिब pH 7.35–7.45) रहन्छ र इन्जाइम तथा कोषीय कार्यका लागि अत्यावश्यक छ।"
  },
  {
    id: "bio-291",
    question: "फोक्सोले CO2 फाल्दा र मृगौलाले acid/bicarbonate सन्तुलन राख्दा शरीरको के स्थिर रहन्छ?",
    options: ["रगतको चिनी मात्र", "रगतको pH (Acid-base)", "हड्डीको लम्बाइ", "कपालको रङ"],
    answerIndex: 2,
    explanation: "श्वासप्रश्वास र मृगौलाले मिलेर रगतको acid-base सन्तुलन जोगाउँछन्।"
  },
  {
    id: "bio-292",
    question: "खानेकुराको पोषणमा 'essential amino acids' भन्नाले के बुझिन्छ?",
    options: ["कार्बोहाइड्रेटबाट मात्र बन्ने", "बोसोमा घुलिने भिटामिन", "DNA मा पाइने बेस", "शरीरले आफैँ नबनाई खानाबाट लिनुपर्ने"],
    answerIndex: 3,
    explanation: "Essential amino acids मानव शरीरले संश्लेषण गर्न नसक्ने भएकाले आहारबाट लिनुपर्छ।"
  },
  {
    id: "bio-293",
    question: "भिटामिन A, D, E र K कस्ता भिटामिनमा पर्छन्?",
    options: ["Fat-soluble vitamins", "Water-soluble मात्र", "Mineral salts", "Amino acids"],
    answerIndex: 0,
    explanation: "भिटामिन A, D, E र K बोसोमा घुलनशील (fat-soluble) भिटामिन हुन्।"
  },
  {
    id: "bio-294",
    question: "भिटामिन C र B-complex भिटामिनहरू सामान्यतः कुन समूहमा पर्छन्?",
    options: ["Fat-soluble मात्र", "Water-soluble vitamins", "Steroid hormones", "Nucleic acids"],
    answerIndex: 1,
    explanation: "भिटामिन C र B समूहका भिटामिनहरू पानीमा घुलनशील (water-soluble) हुन्छन्।"
  },
  {
    id: "bio-295",
    question: "हड्डी र दाँतको संरचना तथा स्नायु/मांसपेशी कार्यमा अत्यावश्यक खनिज के हो?",
    options: ["Iodine", "Sodium", "Calcium (Ca)", "Zinc"],
    answerIndex: 2,
    explanation: "Calcium हड्डी/दाँतको मुख्य खनिज हो र मांसपेशी सङ्कुचन तथा स्नायु कार्यमा चाहिन्छ।"
  },
  {
    id: "bio-296",
    question: "थाइरोइड हार्मोन निर्माणमा अत्यावश्यक सूक्ष्म खनिज (trace element) कुन हो?",
    options: ["Iron", "Copper", "Fluorine", "Iodine"],
    answerIndex: 3,
    explanation: "Thyroxine (T4) र T3 हार्मोन बन्न पर्याप्त iodine आवश्यक हुन्छ।"
  },
  {
    id: "bio-297",
    question: "आनुवंशिक परीक्षण वा अपराध अनुसन्धानमा व्यक्तिको DNA पहिचान गर्न के प्रयोग गरिन्छ?",
    options: ["DNA profiling / fingerprinting", "X-ray मात्र", "Blood pressure cuff", "Stethoscope"],
    answerIndex: 0,
    explanation: "DNA profiling ले व्यक्तिपिच्छे फरक हुने DNA खण्डहरूको विश्लेषण गर्छ।"
  },
  {
    id: "bio-298",
    question: "बिरुवा वा जनावरमा इच्छित गुण सार्न बाहिरी DNA जोडेर बनाइने जीव के हो?",
    options: ["Fossil", "Transgenic / GMO जीव", "Parasite", "Isotope"],
    answerIndex: 1,
    explanation: "Recombinant DNA प्रविधिबाट बाहिरी जीन समावेश गरिएका जीव transgenic वा GMO कहलाउँछन्।"
  },
  {
    id: "bio-299",
    question: "डबल-स्ट्र्यान्डेड RNA बाट लक्षित mRNA निष्क्रिय पार्ने कोषीय प्रक्रिया के हो?",
    options: ["Glycolysis", "Mitosis", "RNA interference (RNAi)", "Transpiration"],
    answerIndex: 2,
    explanation: "RNAi (जस्तै siRNA/miRNA मार्फत) ले विशिष्ट mRNA लक्षित गरी gene expression घटाउँछ।"
  },
  {
    id: "bio-300",
    question: "एकल कोशिकाको जीनोम अनुक्रम (sequencing) गर्दा कुन फाइदा मिल्छ?",
    options: ["सबै कोष एउटै मानिन्छ", "कोशिका नष्ट हुन्छ", "DNA हराउँछ", "तन्तुभित्रका कोषबीचको भिन्नता देखिन्छ"],
    answerIndex: 3,
    explanation: "Single-cell sequencing ले मिश्रित तन्तुमा रहेका प्रत्येक कोशिकाको आनुवंशिक/अभिव्यक्ति भिन्नता स्पष्ट देखाउँछ।"
  },

  {
    id: "bio-301",
    question: "कोशिकाको आकार र सतह-आयतन अनुपात (surface-area-to-volume ratio) सानो हुँदा पदार्थ आदानप्रदानमा के फाइदा हुन्छ?",
    options: ["Diffusion छिटो र सहज हुन्छ", "कोशिका फुट्ने सम्भावना बढ्छ", "DNA आफैँ हराउँछ", "ATP बिल्कुल बन्द हुन्छ"],
    answerIndex: 0,
    explanation: "कोशिका सानो हुँदा सतह क्षेत्रफलको तुलनामा आयतन कम भई nutrient र waste को diffusion छिटो हुन्छ।"
  },
  {
    id: "bio-302",
    question: "कोशिकाको भित्री अङ्गक/अणुलाई छान्ने र नष्ट गर्ने ubiquitin-proteasome प्रणालीको मुख्य काम के हो?",
    options: ["Chlorophyll संश्लेषण", "अनावश्यक/क्षतिग्रस्त protein विघटन", "पानीको अस्मोसिस", "Spindle तन्तु बनाउने"],
    answerIndex: 1,
    explanation: "Ubiquitin जोडिई चिह्नित गरिएका proteins लाई proteasome ले टुक्र्याई कोषीय गुणस्तर जोगाउँछ।"
  },
  {
    id: "bio-303",
    question: "कोशिका चक्रको G1/S र G2/M checkpoints को मुख्य जैविक उद्देश्य के हो?",
    options: ["रगतमा ग्लुकोज घटाउने", "परागकण उत्पादन गर्ने", "क्षतिग्रस्त DNA/विभाजन त्रुटि रोक्ने", "अल्भिओली फुलाउने"],
    answerIndex: 2,
    explanation: "Cell cycle checkpoints ले DNA क्षति वा अपूर्ण तयारी हुँदा विभाजन रोकेर मर्मत गर्न मद्दत गर्छन्।"
  },
  {
    id: "bio-304",
    question: "कोशिका विभाजनमा नपसी विश्राम वा विशेष कार्यमा रहने अवस्थालाई के भनिन्छ?",
    options: ["Metaphase", "Anaphase", "Telophase", "G0 phase (Quiescent)"],
    answerIndex: 3,
    explanation: "धेरै परिपक्व कोशिकाहरू (जस्तै कतिपय neurons) G0 चरणमा रही आफ्नो विशिष्ट कार्य गर्छन्।"
  },
  {
    id: "bio-305",
    question: "एउटै जीवमा फरक-फरक प्रकारका कोशिका (जस्तै स्नायु र मांसपेशी) बन्न के प्रक्रिया जिम्मेवार हुन्छ?",
    options: ["Cell differentiation", "Osmosis", "Transpiration", "Sedimentation"],
    answerIndex: 0,
    explanation: "DNA समान भए पनि फरक genes सक्रिय वा निष्क्रिय हुँदा cell differentiation हुन्छ।"
  },
  {
    id: "bio-306",
    question: "प्रयोगशालामा वयस्क कोशिकाको genes पुनः प्रोग्राम गरी pluripotent बनाइने कोष के हो?",
    options: ["Gamete", "Induced pluripotent stem cell (iPSC)", "Erythrocyte", "Osteoclast"],
    answerIndex: 1,
    explanation: "iPSCs ले विशिष्ट वयस्क कोशिकालाई pluripotent stem cell जस्तो बहुमुखी अवस्थामा फर्काउँछन्।"
  },
  {
    id: "bio-307",
    question: "प्रोटीनमा amino acids जोडिने सहसंयोजक बन्ध (covalent bond) लाई के भनिन्छ?",
    options: ["Glycosidic bond", "Phosphodiester bond", "Peptide bond", "Hydrogen bond"],
    answerIndex: 2,
    explanation: "एक amino acid को carboxyl समूह र अर्कोको amino समूहबीच peptide bond बन्छ।"
  },
  {
    id: "bio-308",
    question: "उच्च तापक्रम वा चरम pH ले प्रोटिनको त्रिआयामिक आकार बिग्रने अवस्थालाई के भनिन्छ?",
    options: ["Replication", "Transcription", "Translation", "Denaturation"],
    answerIndex: 3,
    explanation: "Denaturation मा प्रोटिनको secondary र tertiary संरचना खलबलिँदा यसको जैविक कार्य घट्न वा रोकिन सक्छ।"
  },
  {
    id: "bio-309",
    question: "न्यक्लियोटाइड शृङ्खलामा एक न्यक्लियोटाइडको phosphate र अर्कोको sugar जोड्ने बन्ध के हो?",
    options: ["Phosphodiester bond", "Peptide bond", "Ionic bond", "Disulfide bridge"],
    answerIndex: 0,
    explanation: "DNA र RNA को sugar-phosphate backbone मा phosphodiester bonds हुन्छन्।"
  },
  {
    id: "bio-310",
    question: "रगतमा कोलेस्ट्रोल र लिपिड ढुवानी गर्ने कणहरूमा HDL र LDL के हुन्?",
    options: ["Nucleotides", "Lipoproteins", "Polysaccharides", "Neurotransmitters"],
    answerIndex: 1,
    explanation: "HDL र LDL रगतमा lipids तथा cholesterol ओसार्ने lipoprotein कण हुन्।"
  },
  {
    id: "bio-311",
    question: "श्वसन शृङ्खलामा इलेक्ट्रोनको अन्तिम ग्राही (final electron acceptor) अक्सिजन हुँदा के बन्छ?",
    options: ["Methane", "Ammonia", "Water (H2O)", "Lactic acid"],
    answerIndex: 2,
    explanation: "Aerobic ETC को अन्त्यमा electrons, protons र O2 मिलेर water (H2O) बन्छ।"
  },
  {
    id: "bio-312",
    question: "Photosynthesis मा पानी टुक्रिएर अक्सिजन ग्यास निस्कने प्रक्रियालाई के भनिन्छ?",
    options: ["Glycolysis", "Fermentation", "Transpiration", "Photolysis (Water splitting)"],
    answerIndex: 3,
    explanation: "Light reactions मा photosystem II सँग जोडिएको प्रक्रियाबाट पानी टुक्रिई O2 मुक्त हुन्छ।"
  },
  {
    id: "bio-313",
    question: "Calvin cycle मा वायुमण्डलीय CO2 लाई RuBP सँग जोड्ने प्रमुख इन्जाइम कुन हो?",
    options: ["RuBisCO", "Pepsin", "Amylase", "Helicase"],
    answerIndex: 0,
    explanation: "RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) ले कार्बन फिक्सेसन सुरु गर्छ।"
  },
  {
    id: "bio-314",
    question: "एकल-रेशा RNA अणु जसले microRNA संगै मिलेर gene नियमनमा सघाउँछ, त्यसमा के पर्छ?",
    options: ["Peptidoglycan", "miRNA (microRNA)", "Chitin", "Collagen"],
    answerIndex: 1,
    explanation: "miRNAs ले mRNA को अनुवाद रोक्ने वा विघटन गराउने post-transcriptional नियमन गर्छन्।"
  },
  {
    id: "bio-315",
    question: "प्रोक्यारियोटमा DNA प्याकेजिङ र जीन नियमनमा सघाउने प्रोटिनहरूमा के पर्छ?",
    options: ["Histones मात्र", "Myosin", "Nucleoid-associated proteins", "Hemoglobin"],
    answerIndex: 2,
    explanation: "Bacteria मा DNA nucleoid क्षेत्रमा रहन्छ र nucleoid-associated proteins ले कम्प्याक्सनमा सघाउँछन्।"
  },
  {
    id: "bio-316",
    question: "यूकेरियोटमा DNA बेरिने प्रोटिनको मुख्य समूह कुन हो?",
    options: ["Keratin", "Actin", "Albumin", "Histones"],
    answerIndex: 3,
    explanation: "DNA histone octamer वरिपरि बेरिँदा nucleosome बन्छ जसले chromatin प्याकेजिङ सुरु गर्छ।"
  },
  {
    id: "bio-317",
    question: "क्रोमोजोमको अन्त्यतिर रहने दोहोरिएको DNA अनुक्रम जसले सुरक्षा दिन्छ, त्यो के हो?",
    options: ["Telomere", "Centromere", "Codon", "Intron"],
    answerIndex: 0,
    explanation: "Telomeres ले प्रत्येक replication चक्रमा कोडिङ DNA गुम्नबाट जोगाउन मद्दत गर्छन्।"
  },
  {
    id: "bio-318",
    question: "क्रोमोजोममा स्पिन्डल तन्तु जोडिने संकुचित क्षेत्र (kinetochore स्थान) के हो?",
    options: ["Telomere", "Centromere", "Plasmid", "Ribosome"],
    answerIndex: 1,
    explanation: "Centromere क्षेत्रमा kinetochore बन्छ जहाँ विभाजनका बेला spindle microtubules जोडिन्छन्।"
  },
  {
    id: "bio-319",
    question: "ब्याक्टेरियामा मुख्य क्रोमोजोमबाहेक रहने सानो गोलाकार DNA अणु के हो?",
    options: ["Mitochondrion", "Chloroplast", "Plasmid", "Golgi"],
    answerIndex: 2,
    explanation: "Plasmids स्वतन्त्र रूपमा replicate हुन सक्ने extra-chromosomal DNA अणु हुन्।"
  },
  {
    id: "bio-320",
    question: "ब्याक्टेरियामा बाह्य DNA ग्रहण गरी नयाँ गुण प्राप्त गर्ने प्रक्रिया के हो?",
    options: ["Mitosis", "Meiosis", "Apoptosis", "Transformation"],
    answerIndex: 3,
    explanation: "Transformation मा ब्याक्टेरियाले वरपरको वातावरणबाट मुक्त DNA भित्र लिई अभिव्यक्त गर्न सक्छ।"
  },
  {
    id: "bio-321",
    question: "ब्याक्टेरियालाई सङ्क्रमण गर्ने भाइरसलाई के भनिन्छ?",
    options: ["Bacteriophage", "Viroid", "Prion", "Lichen"],
    answerIndex: 0,
    explanation: "Bacteriophages (phages) ब्याक्टेरियालाई होस्ट बनाउने भाइरस हुन्।"
  },
  {
    id: "bio-322",
    question: "प्रोटिन कोट नभएको एकल-रेशा गोलाकार RNA मात्र हुने संक्रामक कण के हो?",
    options: ["Bacteriophage", "Viroid", "Prion", "Erythrocyte"],
    answerIndex: 1,
    explanation: "Viroids साना नग्न RNA अणु हुन् जसले मुख्यतः बिरुवामा सङ्क्रमण गर्छन्।"
  },
  {
    id: "bio-323",
    question: "आनुवंशिक न्यूक्लिक एसिड नभई गलत रूपमा मोडिएको प्रोटिन मात्र हुने संक्रामक कारक के हो?",
    options: ["Viroid", "Plasmid", "Prion", "Transposon"],
    answerIndex: 2,
    explanation: "Prions असामान्य प्रोटिन संरचना हुन् जसले सामान्य प्रोटिनलाई गलत आकारमा बदल्न सक्छन्।"
  },
  {
    id: "bio-324",
    question: "जीनोमभित्र एक स्थानबाट अर्को स्थानमा सर्न सक्ने DNA खण्डलाई के भनिन्छ?",
    options: ["Operon", "Anticodon", "Exon", "Transposon"],
    answerIndex: 3,
    explanation: "Transposons ('jumping genes') जीनोमभित्र स्थान परिवर्तन गरी उत्परिवर्तन वा नियमनमा असर पार्छन्।"
  },
  {
    id: "bio-325",
    question: "प्रारम्भिक पृथ्वीको अवस्था र जैविक अणुको उत्पत्ति परीक्षण गर्ने प्रसिद्ध प्रयोग कुन हो?",
    options: ["Miller–Urey experiment", "Gram stain", "ELISA", "Western blot"],
    answerIndex: 0,
    explanation: "Miller र Urey को प्रयोगले आदिम परिस्थितिसँग मिल्दो वातावरणमा amino acids जस्ता जैविक अणु बन्न सक्ने देखायो।"
  },
  {
    id: "bio-326",
    question: "माइटोकोन्ड्रिया र क्लोरोप्लास्ट प्राचीन प्रोक्यारियोटबाट आएको सिद्धान्त के हो?",
    options: ["Germ theory", "Endosymbiotic theory", "Cell theory", "Hardy–Weinberg"],
    answerIndex: 1,
    explanation: "Endosymbiotic theory अनुसार पूर्वज युक्यारियोटले engulf गरेका aerobic/photosynthetic prokaryotes बाट यी organelles विकसित भए।"
  },
  {
    id: "bio-327",
    question: "पृथ्वीको इतिहासमा सामूहिक विलुप्तता (mass extinction) को अर्थ के हो?",
    options: ["एउटा मात्र बिरुवा झर्नु", "मौसमी पात झर्नु", "छोटो समयमा धेरै प्रजाति लोप", "नयाँ ग्रह बन्नु"],
    answerIndex: 2,
    explanation: "Mass extinction मा भौगोलिक समयमा तुलनात्मक रूपमा छोटो अवधिमा व्यापक जैविक विविधता लोप हुन्छ।"
  },
  {
    id: "bio-328",
    question: "आणविक घडी (molecular clock) को आधारभूत अवधारणा के हो?",
    options: ["सूर्यको उमेर मापन", "आँखाको लेन्स घुमाउने गति", "अस्थि मज्जाको घनत्व", "समयसँगै DNA/protein परिवर्तन दर"],
    answerIndex: 3,
    explanation: "Molecular clock ले आनुवंशिक अनुक्रममा हुने परिवर्तनको दरलाई divergence समय अनुमान गर्न प्रयोग गर्छ।"
  },
  {
    id: "bio-329",
    question: "दुई फरक प्रजातिबीच संकरण (hybridization) र chromosome सङ्ख्या दोब्बर भई बन्ने speciation के हो?",
    options: ["Allopolyploidy", "Asexual budding", "Binary fission", "Osmoregulation"],
    answerIndex: 0,
    explanation: "Allopolyploidy वनस्पति speciation मा देखिने महत्त्वपूर्ण संयन्त्र हो जसले तुरुन्त प्रजनन पृथकीकरण ल्याउन सक्छ।"
  },
  {
    id: "bio-330",
    question: "कुनै गुणको आनुवंशिक विविधता र वातावरणीय विविधताको अनुपात देखाउने अवधारणा के हो?",
    options: ["Phenotype", "Heritability", "Mutagenesis", "Glycolysis"],
    answerIndex: 1,
    explanation: "Heritability ले जनसङ्ख्यामा देखिने phenotypic भिन्नताको कति हिस्सा आनुवंशिक भिन्नतासँग जोडिन्छ भन्ने देखाउँछ।"
  },
  {
    id: "bio-331",
    question: "बहु-जीन (polygenes) र वातावरण दुवैले निर्धारण गर्ने गुण (जस्तै मानव उचाइ) कस्तो हुन्छ?",
    options: ["केवल एकल allele को", "एकल जीन मात्र", "निरन्तर (Continuous variation)", "केवल रङ मात्र"],
    answerIndex: 2,
    explanation: "Polygenic र वातावरणीय प्रभाव मिलेर उचाइ वा छालाको रङजस्ता continuous traits बन्छन्।"
  },
  {
    id: "bio-332",
    question: "प्राकृतिक चयनमा मध्यवर्ती (intermediate) गुणलाई फाइदा पुग्ने छनोटलाई के भनिन्छ?",
    options: ["Disruptive selection", "Directional selection", "Artificial selection", "Stabilizing selection"],
    answerIndex: 3,
    explanation: "Stabilizing selection ले चरम रूप घटाई मध्यवर्ती विशेषतालाई अनुकूल बनाउँछ (जस्तै औसत जन्म तौल)।"
  },
  {
    id: "bio-333",
    question: "प्राकृतिक चयनमा दुवै चरम (extremes) रूपलाई फाइदा पुग्ने छनोट कुन हो?",
    options: ["Disruptive selection", "Stabilizing selection", "Neutral drift", "Inbreeding"],
    answerIndex: 0,
    explanation: "Disruptive selection ले बीचको साटो दुवै चरम रूपलाई लाभ दिई विविधता बढाउन सक्छ।"
  },
  {
    id: "bio-334",
    question: "प्राकृतिक चयनमा एक चरम गुणतर्फ जनसङ्ख्या सर्ने छनोटलाई के भनिन्छ?",
    options: ["Stabilizing selection", "Directional selection", "Disruptive selection", "Bottleneck"],
    answerIndex: 1,
    explanation: "Directional selection मा वातावरण अनुकूल एक दिशाको trait बढ्दै जान्छ।"
  },
  {
    id: "bio-335",
    question: "जनसङ्ख्या अचानक सानो भएपछि केही alleles मात्र बाँकी रहने अवस्थालाई के भनिन्छ?",
    options: ["Founder effect", "Gene flow", "Bottleneck effect", "Mutualism"],
    answerIndex: 2,
    explanation: "विपद् वा शिकारले जनसङ्ख्या ह्वात्तै घट्दा bottleneck effect भई आनुवंशिक विविधता घट्न सक्छ।"
  },
  {
    id: "bio-336",
    question: "सानो समूहले नयाँ स्थानमा बस्ती बसाउँदा मूल जनसङ्ख्याभन्दा फरक allele आवृत्ति देखिने के हो?",
    options: ["Natural selection", "Symbiosis", "Polyploidy", "Founder effect"],
    answerIndex: 3,
    explanation: "Founder effect एक प्रकारको genetic drift हो जहाँ सानो संस्थापक समूहको जीनले नयाँ पुस्ताको रूप तय गर्छ।"
  },
  {
    id: "bio-337",
    question: "जनसङ्ख्याबीच व्यक्तिको बसाइँसराइ वा प्रजननबाट alleles सर्ने प्रक्रिया के हो?",
    options: ["Gene flow (Migration)", "Mutation", "Apoptosis", "Photosynthesis"],
    answerIndex: 0,
    explanation: "Gene flow ले फरक जनसङ्ख्याबीच आनुवंशिक समानता ल्याउन वा नयाँ alleles भित्र्याउन सक्छ।"
  },
  {
    id: "bio-338",
    question: "सह-क्रमविकास (Coevolution) मा एक प्रजातिको परिवर्तनले अर्को प्रजातिलाई कसरी प्रभावित गर्छ?",
    options: ["कुनै असर गर्दैन", "आपसी अनुकूलनको चक्र चलाउँछ", "DNA नष्ट गर्छ", "प्रकाश रोक्छ"],
    answerIndex: 1,
    explanation: "Predator–prey, pollinator–flower वा host–parasite बीच coevolution बाट आपसी अनुकूलन विकास हुन्छ।"
  },
  {
    id: "bio-339",
    question: "जीवको व्यवहार, रङ वा आकृतिले सिकारीलाई चेतावनी दिने अनुकूलनलाई के भनिन्छ?",
    options: ["Camouflage", "Hibernation", "Aposematism (चेतावनी रङ)", "Estivation"],
    answerIndex: 2,
    explanation: "Aposematism मा विषालु वा नमिठो जीवले चम्किलो रङमार्फत सिकारीलाई सचेत गराउँछ।"
  },
  {
    id: "bio-340",
    question: "एक जीवले अर्को खतरनाक वा विषालु जीवको रूप/रङ नक्कल गर्ने अनुकूलन के हो?",
    options: ["Dormancy", "Guttation", "Transpiration", "Mimicry"],
    answerIndex: 3,
    explanation: "Mimicry (जस्तै Batesian mimicry) मा हानिरहित जीवले खतरनाक जीवजस्तो रूप देखाई सुरक्षा पाउँछ।"
  },
  {
    id: "bio-341",
    question: "जाडोको अत्यधिक चिसो र कम खानामा जीव सुषुप्त अवस्थामा जाने अनुकूलन के हो?",
    options: ["Hibernation", "Estivation", "Migration", "Phototropism"],
    answerIndex: 0,
    explanation: "Hibernation मा चयापचय दर र तापक्रम घटाई जाडो अवधिमा ऊर्जा जोगाइन्छ।"
  },
  {
    id: "bio-342",
    question: "गर्मी वा सुख्खा मौसममा जीव निष्क्रिय/सुषुप्त अवस्थामा रहने अनुकूलन के हो?",
    options: ["Hibernation", "Estivation", "Mitosis", "Glycolysis"],
    answerIndex: 1,
    explanation: "Estivation गर्मी र सुख्खामा पानी तथा ऊर्जा जोगाउन अपनाइने निष्क्रिय अवस्था हो।"
  },
  {
    id: "bio-343",
    question: "बिरुवामा प्रकाशको अवधि (दिन/रातको लम्बाइ) प्रति हुने प्रतिक्रियालाई के भनिन्छ?",
    options: ["Geotropism", "Thigmotropism", "Photoperiodism", "Hydrotropism"],
    answerIndex: 2,
    explanation: "Photoperiodism ले धेरै बिरुवामा फूल फुल्ने वा सुषुप्त हुने समय निर्धारणमा सघाउँछ।"
  },
  {
    id: "bio-344",
    question: "गुरुत्वाकर्षणको दिशाअनुसार जरा तल र काण्ड माथि बढ्ने बिरुवाको प्रतिक्रिया के हो?",
    options: ["Phototropism", "Thigmotropism", "Chemotropism", "Gravitropism"],
    answerIndex: 3,
    explanation: "Gravitropism (geotropism) ले जरामा positive र काण्डमा negative प्रतिक्रिया देखाउँछ।"
  },
  {
    id: "bio-345",
    question: "छुवाइ वा भौतिक सम्पर्कका आधारमा लहरा बेरिने बिरुवाको प्रतिक्रिया के हो?",
    options: ["Thigmotropism", "Phototropism", "Gravitropism", "Transpiration"],
    answerIndex: 0,
    explanation: "Thigmotropism मा स्पर्श उत्तेजनाले tendrils वा सहारा बेरिने वृद्धिमा सघाउँछ।"
  },
  {
    id: "bio-346",
    question: "बिरुवाको पातको किनाराबाट बिहान वा उच्च आर्द्रतामा तरल पानीका थोपा निस्कने प्रक्रिया के हो?",
    options: ["Transpiration", "Guttation", "Osmosis", "Sublimation"],
    answerIndex: 1,
    explanation: "Guttation मा hydathodes मार्फत तरल पानी निस्किन्छ, जबकि transpiration वाष्पका रूपमा हुन्छ।"
  },
  {
    id: "bio-347",
    question: "वनस्पतिमा पानी र खनिज ओसार्ने मृत कोषीय नलीहरूमा tracheids र के पर्छन्?",
    options: ["Sieve tubes", "Companion cells", "Vessel elements", "Guard cells"],
    answerIndex: 2,
    explanation: "Xylem मा tracheids र vessel elements पानी ढुवानीका प्रमुख अङ्ग हुन्।"
  },
  {
    id: "bio-348",
    question: "Phloem मा शर्करा बोक्ने sieve-tube elements को मेटाबोलिक कार्यमा सघाउने कोष के हो?",
    options: ["Tracheid", "Vessel element", "Endodermis", "Companion cell"],
    answerIndex: 3,
    explanation: "Companion cells ले sieve-tube elements सँग plasmodesmata मार्फत जोडिई पोषक र नियमन सहयोग गर्छन्।"
  },
  {
    id: "bio-349",
    question: "जराको endodermis मा पानीलाई कोशिका भित्ताबाटै छिर्न नदिई कोशिका झिल्ली पार गराउने पट्टी के हो?",
    options: ["Casparian strip", "Cuticle", "Stoma", "Lenticel"],
    answerIndex: 0,
    explanation: "Suberin युक्त Casparian strip ले पानी र खनिजलाई selective cytoplasm मार्गबाट xylem मा पठाउँछ।"
  },
  {
    id: "bio-350",
    question: "बिरुवाको काण्ड र जरा मोटाउने (secondary growth) काममा कुन meristem मुख्य हुन्छ?",
    options: ["Apical meristem", "Vascular cambium", "Root cap", "Epidermis"],
    answerIndex: 1,
    explanation: "Vascular cambium ले secondary xylem र phloem बनाएर काण्ड तथा जराको मोटाइ बढाउँछ।"
  },
  {
    id: "bio-351",
    question: "फूलको स्त्री प्रजनन अङ्ग (pistil / carpel) को माथिल्लो भाग जहाँ परागकण पर्छ, त्यो के हो?",
    options: ["Anther", "Filament", "Stigma", "Sepal"],
    answerIndex: 2,
    explanation: "Stigma मा परागकण अड्किएर pollen tube बन्ने प्रक्रिया सुरु हुन्छ।"
  },
  {
    id: "bio-352",
    question: "आवृतबीजी (angiosperms) मा देखिने 'double fertilization' मा के बन्छ?",
    options: ["दुई बीउ मात्र", "दुई फूल मात्र", "दुई जरा मात्र", "Zygote (2n) र endosperm (3n)"],
    answerIndex: 3,
    explanation: "एक sperm ले egg सँग मिली zygote र अर्कोले polar nuclei सँग मिली endosperm बनाउँछ।"
  },
  {
    id: "bio-353",
    question: "निषेचनबिना नै फल बन्ने प्रक्रिया (जस्तै कतिपय बीउरहित फल) लाई के भनिन्छ?",
    options: ["Parthenocarpy", "Transpiration", "Photolysis", "Mitosis"],
    answerIndex: 0,
    explanation: "Parthenocarpy मा fertilization नभई अण्डाशय विकसित भई बीउरहित फल बन्न सक्छ।"
  },
  {
    id: "bio-354",
    question: "एकबीजपत्री (monocots) र द्विबीजपत्री (dicots/eudicots) को बीउमा के भिन्नता देखिन्छ?",
    options: ["बीजपत्रमा फरक हुँदैन", "एक cotyledon vs दुई cotyledons", "Monocot मा बीउ नै हुँदैन", "Dicot मा जरा हुँदैन"],
    answerIndex: 1,
    explanation: "Monocots मा सामान्यतः एक cotyledon र dicots मा दुई cotyledons हुन्छन्।"
  },
  {
    id: "bio-355",
    question: "मानव पाचन प्रणालीमा सानो आन्द्राको कुन भागमा पित्त र अग्न्याशयको रस मिसिन्छ?",
    options: ["Ileum", "Jejunum", "Duodenum", "Cecum"],
    answerIndex: 2,
    explanation: "Duodenum मा bile र pancreatic enzymes आएर पाचन अघि बढाउँछन्।"
  },
  {
    id: "bio-356",
    question: "सानो आन्द्राको सबैभन्दा लामो अन्तिम भाग जहाँ भिटामिन B12 र पित्त लवण सोसिन्छ, त्यो के हो?",
    options: ["Duodenum", "Jejunum", "Pylorus", "Ileum"],
    answerIndex: 3,
    explanation: "Ileum सानो आन्द्राको अन्तिम खण्ड हो जहाँ पोषक तत्त्व र bile salts को अवशोषण हुन्छ।"
  },
  {
    id: "bio-357",
    question: "ठूलो आन्द्रा (large intestine / colon) को मुख्य कार्यमा के पर्छ?",
    options: ["पानी र इलेक्ट्रोलाइट सोस्ने", "पहिलो प्रोटिन पाचन", "अक्सिजन बोक्ने", "इन्सुलिन बनाउने"],
    answerIndex: 0,
    explanation: "Large intestine ले बाँकी पानी र ions सोसेर ठोस मल बनाउँछ र gut microbiome सँग जोडिन्छ।"
  },
  {
    id: "bio-358",
    question: "आन्द्रामा खानालाई अगाडि धकेल्ने मांसपेशीको लयबद्ध सङ्कुचनलाई के भनिन्छ?",
    options: ["Osmosis", "Peristalsis", "Filtration", "Synapsis"],
    answerIndex: 1,
    explanation: "Peristalsis ले पाचन नलीका smooth muscles को क्रमिक सङ्कुचनबाट खाना अघि सार्छ।"
  },
  {
    id: "bio-359",
    question: "प्रोटिन टुक्र्याउने इन्जाइमलाई सामान्यतः कुन वर्गमा राखिन्छ?",
    options: ["Lipases", "Amylases", "Proteases (Peptidases)", "Polymerases"],
    answerIndex: 2,
    explanation: "Proteases ले प्रोटिनका peptide bonds तोडेर साना peptides वा amino acids बनाउँछन्।"
  },
  {
    id: "bio-360",
    question: "बोसो (triglycerides) टुक्र्याउने पाचक इन्जाइम समूह कुन हो?",
    options: ["Proteases", "Nucleases", "Cellulases", "Lipases"],
    answerIndex: 3,
    explanation: "Lipases ले fats/lipids लाई fatty acids र glycerol/monoglycerides मा टुक्र्याउन मद्दत गर्छन्।"
  },
  {
    id: "bio-361",
    question: "फोक्सोमा हावा लैजाने श्वास नलीका ससाना हाँगा (bronchioles) कहाँ पुग्छन्?",
    options: ["Alveoli (वायुकोष)", "Glomeruli", "Islets", "Villi"],
    answerIndex: 0,
    explanation: "Bronchioles ले हावालाई alveoli सम्म पुर्याउँछन् जहाँ रगत र हावाबीच ग्यास विनिमय हुन्छ।"
  },
  {
    id: "bio-362",
    question: "रगतमा कार्बन डाइअक्साइड (CO2) को ठूलो हिस्सा कुन रूपमा ढुवानी हुन्छ?",
    options: ["शुद्ध मिथेन ग्यास", "Bicarbonate ions (HCO3-)", "ठोस ग्लुकोज", "क्याल्सियम हड्डी"],
    answerIndex: 1,
    explanation: "रगतमा CO2 पानीसँग मिली carbonic acid र bicarbonate (HCO3-) आयनका रूपमा धेरैजसो ढुवानी हुन्छ।"
  },
  {
    id: "bio-363",
    question: "मस्तिष्कको कुन भागले CO2 र रगतको pH मापन गरी श्वास दर नियमनमा सघाउँछ?",
    options: ["Cerebellum", "Hippocampus", "Medulla र Pons", "Pineal"],
    answerIndex: 2,
    explanation: "Brainstem (medulla/pons) को respiratory centers ले CO2/pH सङ्केतअनुसार श्वास दर मिलाउँछन्।"
  },
  {
    id: "bio-364",
    question: "फोक्सोलाई घेरेर राख्ने र घर्षण कम गर्ने दोहोरो झिल्लीलाई के भनिन्छ?",
    options: ["Meninges", "Pericardium", "Periosteum", "Pleura"],
    answerIndex: 3,
    explanation: "Pleura (visceral र parietal pleura) ले फोक्सो वरिपरि तरलसहित सहज चाल र सुरक्षा दिन्छ।"
  },
  {
    id: "bio-365",
    question: "मुटुको बायाँ अलिन्द र बायाँ निलयबीच रहेको भल्भ कुन हो?",
    options: ["Mitral (Bicuspid) valve", "Tricuspid valve", "Aortic valve", "Pulmonary valve"],
    answerIndex: 0,
    explanation: "बायाँ atrium र ventricle बीच mitral (bicuspid) valve हुन्छ; दायाँतिर tricuspid valve हुन्छ।"
  },
  {
    id: "bio-366",
    question: "मुटुको धड्कनमा 'lub-dub' आवाज मुख्यतः के बन्द हुँदा आउँछ?",
    options: ["पसिना ग्रन्थि खुल्दा", "Heart valves बन्द हुँदा", "अल्भिओली फुट्दा", "पुतली खुम्चिँदा"],
    answerIndex: 1,
    explanation: "Atrioventricular र semilunar heart valves बन्द हुँदा रगतको बहाव रोकिँदा हृदय ध्वनि सुनिन्छ।"
  },
  {
    id: "bio-367",
    question: "शरीरको सबैभन्दा ठूलो धमनी जसले बायाँ निलयबाट अक्सिजनयुक्त रगत लैजान्छ, त्यो के हो?",
    options: ["Vena cava", "Pulmonary vein", "Aorta", "Coronary sinus"],
    answerIndex: 2,
    explanation: "Aorta ले बायाँ ventricle बाट उच्च चापमा अक्सिजनयुक्त रगत प्रणालीगत धमनियोंमा पठाउँछ।"
  },
  {
    id: "bio-368",
    question: "तन्तु र रगतबीच अक्सिजन, पोषक तत्त्व र फोहोरको वास्तविक आदानप्रदान कहाँ हुन्छ?",
    options: ["Aorta", "Vena cava", "Large veins", "Capillaries (रक्तकेसिका)"],
    answerIndex: 3,
    explanation: "Capillaries को अत्यन्त पातलो एकल-कोशीय भित्ताले diffusion मार्फत पदार्थ आदानप्रदान सम्भव बनाउँछ।"
  },
  {
    id: "bio-369",
    question: "मृगौलाको nephron मा पानी र आयन पुनः सोस्ने मुख्य नलीको सुरुवाती भाग के हो?",
    options: ["Proximal convoluted tubule (PCT)", "Urinary bladder", "Urethra", "Gallbladder"],
    answerIndex: 0,
    explanation: "Proximal convoluted tubule ले glomerular filtrate बाट धेरै पानी, glucose र ions पुनः सोस्छ।"
  },
  {
    id: "bio-370",
    question: "मृगौलामा एकाग्र (concentrated) पिसाब बनाउन काउन्टर-करेन्ट प्रणालीमा सघाउने लूप के हो?",
    options: ["Bowman capsule", "Loop of Henle", "Glomerulus", "Ureter"],
    answerIndex: 1,
    explanation: "Loop of Henle ले renal medulla मा osmotic gradient बनाएर पानी सन्तुलनमा सघाउँछ।"
  },
  {
    id: "bio-371",
    question: "मृगौलाबाट पिसाबलाई मूत्राशय (urinary bladder) सम्म लैजाने नलीलाई के भनिन्छ?",
    options: ["Urethra", "Aorta", "Ureter", "Bronchus"],
    answerIndex: 2,
    explanation: "प्रत्येक मृगौलाबाट निस्केको ureter ले पिसाब मूत्राशयमा पुर्याउँछ।"
  },
  {
    id: "bio-372",
    question: "मूत्राशयबाट पिसाब शरीरबाहिर निकाल्ने नलीलाई के भनिन्छ?",
    options: ["Ureter", "Renal artery", "Hepatic vein", "Urethra"],
    answerIndex: 3,
    explanation: "Urethra मार्फत भण्डारित पिसाब शरीरबाहिर निष्कासन हुन्छ।"
  },
  {
    id: "bio-373",
    question: "मस्तिष्कको कुन भागले दृश्यात्मक सूचना (vision) प्रशोधन गर्ने primary visual cortex राख्छ?",
    options: ["Occipital lobe", "Temporal lobe", "Parietal lobe", "Cerebellum"],
    answerIndex: 0,
    explanation: "Occipital lobe मस्तिष्कको पछाडिको भागमा रहन्छ र दृश्य प्रशोधनसँग मुख्यतः जोडिन्छ।"
  },
  {
    id: "bio-374",
    question: "श्रवण (hearing), भाषा समझ र स्मृतिसँग मुख्यतः जोडिएको मस्तिष्क खण्ड कुन हो?",
    options: ["Occipital lobe", "Temporal lobe", "Frontal lobe", "Medulla"],
    answerIndex: 1,
    explanation: "Temporal lobe मा auditory cortex तथा भाषा र स्मृतिसम्बन्धी क्षेत्रहरू रहन्छन्।"
  },
  {
    id: "bio-375",
    question: "शारीरिक स्पर्श, चाप र स्थानिक संवेदनासँग मुख्यतः जोडिएको मस्तिष्क खण्ड के हो?",
    options: ["Temporal lobe", "Occipital lobe", "Parietal lobe", "Hypothalamus"],
    answerIndex: 2,
    explanation: "Parietal lobe मा somatosensory cortex रहन्छ जसले स्पर्श र शारीरिक संवेदना प्रशोधन गर्छ।"
  },
  {
    id: "bio-376",
    question: "ऐच्छिक चाल, निर्णय र कार्यकारी कार्यसँग जोडिएको मस्तिष्कको अग्रभाग के हो?",
    options: ["Occipital lobe", "Temporal lobe", "Cerebellum", "Frontal lobe"],
    answerIndex: 3,
    explanation: "Frontal lobe (र prefrontal cortex) योजना, निर्णय तथा motor cortex मार्फत ऐच्छिक चालमा संलग्न हुन्छ।"
  },
  {
    id: "bio-377",
    question: "आँखाभित्र प्रवेश गर्ने प्रकाशको मात्रा नियन्त्रण गर्ने रङ भएको भाग (iris को बीचको प्वाल) के हो?",
    options: ["Pupil र Iris", "Cochlea", "Semicircular canal", "Villus"],
    answerIndex: 0,
    explanation: "Iris को मांसपेशीले pupil को आकार घटाबढ गरी रेटिनामा पुग्ने प्रकाश नियन्त्रण गर्छ।"
  },
  {
    id: "bio-378",
    question: "आँखाको बाहिरी पारदर्शी अगाडिको भाग जसले प्रकाश अपवर्तनमा सघाउँछ, त्यो के हो?",
    options: ["Retina", "Cornea", "Optic nerve", "Choroid"],
    answerIndex: 1,
    explanation: "Cornea आँखाको अगाडिको पारदर्शी तह हो जसले प्रकाश केन्द्रित गर्न महत्त्वपूर्ण भूमिका खेल्छ।"
  },
  {
    id: "bio-379",
    question: "ध्वनि कम्पनलाई भित्री कानसम्म पुर्याउने मध्य कानका तीन साना हड्डी के हुन्?",
    options: ["Patella, Tibia, Fibula", "Radius, Ulna, Humerus", "Malleus, Incus, Stapes", "Carpals, Metacarpals, Phalanges"],
    answerIndex: 2,
    explanation: "Middle ear का malleus, incus र stapes ले eardrum को कम्पन भित्री कानको oval window सम्म पुर्याउँछन्।"
  },
  {
    id: "bio-380",
    question: "शरीरमा रगतको ग्लुकोज कम हुँदा glycogen टुक्र्याई ग्लुकोज बढाउने हार्मोन के हो?",
    options: ["Insulin", "Melatonin", "Oxytocin", "Glucagon"],
    answerIndex: 3,
    explanation: "Pancreas का alpha cells बाट निस्कने glucagon ले कलेजोमा glycogenolysis गराई रक्त शर्करा बढाउँछ।"
  },
  {
    id: "bio-381",
    question: "अग्न्याशयका beta cells नष्ट हुँदा वा insulin उत्पादन अत्यन्त कम हुँदा कुन अवस्था देखिन्छ?",
    options: ["Type 1 diabetes", "Night blindness", "Scurvy", "Rickets"],
    answerIndex: 0,
    explanation: "Type 1 diabetes मा autoimmune प्रक्रियाले insulin उत्पादन गर्ने beta cells प्रभावित हुन सक्छन्।"
  },
  {
    id: "bio-382",
    question: "भिटामिन D को कमीले बालबालिकामा हड्डी नरम वा कमजोर हुने अवस्थालाई के भनिन्छ?",
    options: ["Scurvy", "Rickets", "Beriberi", "Goiter"],
    answerIndex: 1,
    explanation: "भिटामिन D ले calcium अवशोषण र हड्डी खनिजीकरणमा सघाउँछ; यसको कमीले rickets हुन सक्छ।"
  },
  {
    id: "bio-383",
    question: "भिटामिन C को कमीले गिजा सुन्निने र घाउ ढिलो निको हुने अवस्थालाई के भनिन्छ?",
    options: ["Rickets", "Goiter", "Scurvy", "Night blindness"],
    answerIndex: 2,
    explanation: "Collagen संश्लेषणमा भिटामिन C आवश्यक हुन्छ र यसको गम्भीर कमीले scurvy हुन सक्छ।"
  },
  {
    id: "bio-384",
    question: "आयोडिनको कमीले थाइरोइड ग्रन्थी बढ्न सक्ने अवस्थालाई सामान्यतः के भनिन्छ?",
    options: ["Scurvy", "Rickets", "Asthma", "Goiter"],
    answerIndex: 3,
    explanation: "पर्याप्त iodine नहुँदा थाइरोइड हार्मोन संश्लेषणमा बाधा आई goiter देखिन सक्छ।"
  },
  {
    id: "bio-385",
    question: "रगतमा हेमोग्लोबिन वा रातो रक्तकोशिका कम हुँदा अक्सिजन बोक्ने क्षमता घट्ने अवस्थालाई के भनिन्छ?",
    options: ["Anemia", "Photosynthesis", "Transpiration", "Meiosis"],
    answerIndex: 0,
    explanation: "Anemia (जस्तै iron deficiency anemia) मा थकान र कमजोरीजस्ता लक्षण देखिन सक्छन्।"
  },
  {
    id: "bio-386",
    question: "डीएनएका दुई रज्जुबीच पूरक बेस (A=T र G≡C) जोड्ने कमजोर बन्ध के हो?",
    options: ["Covalent peptide", "Hydrogen bond", "Ionic crystal", "Glycosidic bond"],
    answerIndex: 1,
    explanation: "Complementary bases बीच hydrogen bonds हुन्छन् जसले replication र transcription मा सजिलै छुटिन मद्दत गर्छ।"
  },
  {
    id: "bio-387",
    question: "DNA प्रतिकृतिमा RNA primer बनाएर DNA polymerase सुरु गर्न सघाउने इन्जाइम के हो?",
    options: ["Helicase", "Ligase", "Primase", "Amylase"],
    answerIndex: 2,
    explanation: "Primase ले छोटो RNA primer बनाउँछ ताकि DNA polymerase ले 3' छेउबाट नयाँ strand थप्न सकोस्।"
  },
  {
    id: "bio-388",
    question: "प्रोटीन संश्लेषणमा राइबोसोमको प्रमुख संरचनात्मक र उत्प्रेरक भूमिका निभाउने RNA के हो?",
    options: ["mRNA मात्र", "tRNA मात्र", "Plasmid DNA", "rRNA (Ribosomal RNA)"],
    answerIndex: 3,
    explanation: "rRNA प्रोटिनसँग मिली ribosome बनाउँछ र peptide bond बन्ने उत्प्रेरण (peptidyl transferase) मा सघाउँछ।"
  },
  {
    id: "bio-389",
    question: "अनुवाद (translation) समाप्त गर्ने सङ्केत दिने mRNA कोडेन समूहलाई के भनिन्छ?",
    options: ["Stop codons (UAA, UAG, UGA)", "Start codon (AUG)", "Exons", "Telomeres"],
    answerIndex: 0,
    explanation: "Stop codons (UAA, UAG, UGA) ले release factors जोडेर polypeptide श्रृंखला समापन गर्छन्।"
  },
  {
    id: "bio-390",
    question: "प्रायः translation सुरु गर्ने (methionine कोडेन) मानक start codon कुन हो?",
    options: ["UAA", "AUG", "UGA", "UAG"],
    answerIndex: 1,
    explanation: "AUG ले सामान्यतः translation सुरु गर्छ र युकेरियोटमा methionine कोड गर्छ।"
  },
  {
    id: "bio-391",
    question: "आनुवंशिक इन्जिनियरिङमा बाहिरी DNA बोकेर होस्ट कोषमा पुर्याउने माध्यमलाई के भनिन्छ?",
    options: ["Substrate", "Catalyst", "Vector (जस्तै plasmid)", "Antibody"],
    answerIndex: 2,
    explanation: "Plasmids वा viral vectors ले इच्छित DNA खण्डलाई लक्षित कोशिकामा लैजान सघाउँछन्।"
  },
  {
    id: "bio-392",
    question: "विशिष्ट एन्टिजेन वा प्रोटिन पहिचान गर्न एन्टिबडी प्रयोग गरिने प्रयोगशाला परीक्षण के हो?",
    options: ["PCR", "Gel electrophoresis", "Centrifugation", "ELISA / Immunoassay"],
    answerIndex: 3,
    explanation: "ELISA जस्ता immunoassay विधिले antigen–antibody अन्तरक्रियामार्फत लक्ष्य अणु पत्ता लगाउँछन्।"
  },
  {
    id: "bio-393",
    question: "कुनै व्यक्तिको जीनोमका सबै DNA बेसहरूको क्रम पढ्ने प्रविधिलाई के भनिन्छ?",
    options: ["DNA sequencing", "Osmosis", "Transpiration", "Phototropism"],
    answerIndex: 0,
    explanation: "Next-generation sequencing (NGS) लगायतका विधिले DNA nucleotides को क्रम पत्ता लगाउँछन्।"
  },
  {
    id: "bio-394",
    question: "कोषभित्र उत्पन्न reactive oxygen species (ROS) को अक्सिडेटिभ तनाव घटाउने इन्जाइममा के पर्छ?",
    options: ["Pepsin", "Catalase र superoxide dismutase", "Amylase", "Ligase"],
    answerIndex: 1,
    explanation: "Catalase र superoxide dismutase जस्ता antioxidant enzymes ले हानिकारक ROS विघटन गर्छन्।"
  },
  {
    id: "bio-395",
    question: "ऊर्जाको मुद्रा (energy currency) भनिने ATP अणुमा कतिवटा phosphate समूह हुन्छन्?",
    options: ["१", "२", "३ (Triphosphate)", "१०"],
    answerIndex: 2,
    explanation: "Adenosine triphosphate (ATP) मा adenosine सँग तीन phosphate समूह (alpha, beta, gamma) जोडिन्छन्।"
  },
  {
    id: "bio-396",
    question: "ATP को अन्तिम phosphate समूह हाइड्रोलिसिस हुँदा सामान्यतः के बन्छ?",
    options: ["DNA", "Glucose", "Cellulose", "ADP र inorganic phosphate (Pi)"],
    answerIndex: 3,
    explanation: "ATP टुक्रिँदा ADP र Pi बन्छ र कोषीय कार्यका लागि उपयोगी ऊर्जा मुक्त हुन्छ।"
  },
  {
    id: "bio-397",
    question: "वायुमण्डलको ओजोन (O3) तह मुख्यतः कुन तहमा रही UV विकिरण सोस्छ?",
    options: ["Stratosphere (समतापमण्डल)", "Troposphere", "Mesosphere", "Thermosphere"],
    answerIndex: 0,
    explanation: "Stratosphere को ozone layer ले हानिकारक UV विकिरण घटाएर पृथ्वीको जीवमण्डल जोगाउन सघाउँछ।"
  },
  {
    id: "bio-398",
    question: "विश्वव्यापी जैविक विविधता संरक्षणमा उच्च प्रजाति समृद्धि र खतरामा परेका क्षेत्र के हुन्?",
    options: ["Deserts", "Biodiversity hotspots", "Salt flats", "Glaciers"],
    answerIndex: 1,
    explanation: "Biodiversity hotspots मा धेरै endemic प्रजाति हुन्छन् तर बासस्थान क्षयको उच्च जोखिम पनि रहन्छ।"
  },
  {
    id: "bio-399",
    question: "वन, सिमसार, घाँसे मैदान र समुद्रजस्ता पारिस्थितिक प्रणालीको विविधता के हो?",
    options: ["Genetic diversity", "Species diversity", "Ecosystem diversity", "Molecular weight"],
    answerIndex: 2,
    explanation: "Ecosystem diversity ले विभिन्न बासस्थान, समुदाय र पारिस्थितिक प्रक्रियाको विविधता जनाउँछ।"
  },
  {
    id: "bio-400",
    question: "एकै प्रजातिका जीवहरूबीच पाइने जीन र alleles को भिन्नतालाई के भनिन्छ?",
    options: ["Ecosystem diversity", "Habitat fragmentation", "Trophic cascade", "Genetic diversity"],
    answerIndex: 3,
    explanation: "Genetic diversity ले प्रजातिलाई बदलिँदो वातावरण र रोगप्रति अनुकूलन क्षमता प्रदान गर्छ।"
  }
];
