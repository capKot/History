export interface HistoryEvent {
  id: string;
  title: string;
  year: string;
  era: 'ancient' | 'medieval' | 'early-modern' | 'modern';
  eraLabel: string;
  region: 'South Asia' | 'Middle East' | 'Europe' | 'East Asia' | 'Americas / Global';
  comicSubtitle: string;
  summary: string;
  deepAnalysis: string;
  keyFigures: string[];
  primaryArtifact: string;
  comicSoundEffect: string;
  consequences: string[];
  whatIfSpark: string;
  curriculumHighlight: string;
  image?: string;
}

export interface AlternateBranch {
  id: string;
  title: string;
  divergenceYear: string;
  anchorEventId: string;
  scenarioQuestion: string;
  heroImage: string;
  tagline: string;
  premise: string;
  panels: {
    panelNumber: number;
    title: string;
    caption: string;
    dialogue?: { speaker: string; text: string };
    impactMetric: { label: string; value: number }; // 0 to 100
  }[];
  butterflyEffects: {
    domain: 'Geopolitics' | 'Technology & Science' | 'Culture & Philosophy' | 'Global Economy';
    canonicalReality: string;
    divergentReality: string;
  }[];
  verdictAnalysis: string;
  historianNotes: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  era: 'ancient' | 'medieval' | 'early-modern' | 'modern';
  comicBadge: string;
}

export const ERAS = [
  { id: 'all', label: 'All Eras', span: '3500 BCE – Present' },
  { id: 'ancient', label: 'Ancient History', span: 'c. 3300 BCE – 500 CE' },
  { id: 'medieval', label: 'Medieval Period', span: 'c. 500 – 1500 CE' },
  { id: 'early-modern', label: 'Early Modern', span: 'c. 1500 – 1800 CE' },
  { id: 'modern', label: 'Modern & Contemporary', span: 'c. 1800 – Present' },
] as const;

export const HISTORY_EVENTS: HistoryEvent[] = [
  // --- ANCIENT HISTORY ---
  {
    id: 'sumer-indus',
    title: 'Writing in Sumer & The Indus Valley Civilization',
    year: 'c. 3500 – 3000 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'South Asia',
    comicSubtitle: 'THE INK OF CIVILIZATION AWAKENS!',
    summary: 'Writing emerges in Sumer (cuneiform on clay tablets) while the Indus Valley Civilization establishes advanced urban planning, standardized brick ratios, covered drainage, and trans-oceanic trade networks.',
    deepAnalysis: 'Between the Tigris-Euphrates and the Indus River basins, humanity transitioned from agrarian settlements into architecturally organized urban metropolises. While Sumerian cuneiform recorded laws and grain stores, Harappa and Mohenjo-daro operated without overt palaces or despotic monuments—pioneering decentralized sanitation, hydraulic engineering, and maritime trade links stretching to Mesopotamia.',
    keyFigures: ['Sumerian Temple Scribes', 'Indus Valley Merchant Guilds', 'Harappan Civic Architects'],
    primaryArtifact: 'Unicorn Steatite Seals & Cuneiform Accounting Tablets',
    comicSoundEffect: 'SCRATCH!',
    consequences: [
      'Birth of written law, bureaucratic bookkeeping, and formal education.',
      'First civic sanitation, standardized brick weights, and urban civil engineering.'
    ],
    whatIfSpark: 'What if the Indus script had been deciphered in the 19th century, revealing an unbroken constitutional democracy 4,000 years early?',
    curriculumHighlight: 'Core Anchor: Earliest urban planning and phonetic-logographic scripts in human history.',
    image: '/src/assets/images/ancient_era_comic_1792137374692.jpg'
  },
  {
    id: 'pyramids-giza',
    title: 'The Great Pyramid of Giza Completed',
    year: 'c. 2560 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'Middle East',
    comicSubtitle: 'A TITAN OF LIMESTONE REACHES FOR RA!',
    summary: 'The Great Pyramid of Giza is completed in Egypt as a monumental architectural marvel, standing as the tallest man-made structure for over 3,800 years.',
    deepAnalysis: 'Commissioned for Pharaoh Khufu (Cheops), the Great Pyramid of Giza required mobilizing an estimated 100,000 skilled builders and over 2.3 million stone blocks. Its cardinal alignment to within four-sixtieths of a degree reflects extraordinary astronomical observation and geometric mastery, cementing divine kingship into stone.',
    keyFigures: ['Pharaoh Khufu', 'Hemiunu (Royal Architect)', 'Giza Skilled Mason Guilds'],
    primaryArtifact: 'Khufu Solar Ship & Polished Tura Limestone Casing',
    comicSoundEffect: 'THUD!',
    consequences: [
      'Set an unprecedented architectural benchmark in monumental masonry.',
      'Demonstrated state mobilization capability and advanced celestial geometry.'
    ],
    whatIfSpark: 'What if the architectural blueprints of Giza sparked an early Mediterranean stone-vaulting revolution?',
    curriculumHighlight: 'Old Kingdom Egypt zenith; sole surviving wonder of the ancient world.'
  },
  {
    id: 'buddha-philosophy',
    title: 'Siddhartha Gautama & The Middle Path',
    year: 'c. 563 – 483 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'South Asia',
    comicSubtitle: 'THE AWAKENING AT THE BODHI TREE!',
    summary: 'Siddhartha Gautama (the Buddha) spreads philosophy and the Middle Path across ancient India, challenging ritual orthodoxy and preaching the Four Noble Truths.',
    deepAnalysis: 'Abandoning royal privilege in Kapilavastu, Siddhartha Gautama attained enlightenment beneath the Bodhi tree in Bodh Gaya. Rejecting both hedonism and severe asceticism, his Dhamma emphasized ethical conduct (Sila), mindfulness (Samadhi), and compassion (Karuna)—democratizing spiritual attainment and sparking the intellectual Axial Age across Asia.',
    keyFigures: ['Siddhartha Gautama', 'Ananda', 'Mahapajapati Gotami'],
    primaryArtifact: 'Dhammacakkappavattana Sutta & Ashokan Pillar Edicts',
    comicSoundEffect: 'OMMM!',
    consequences: [
      'Spread of philosophical schools rejecting rigid caste stratifications.',
      'Establishment of Nalanda and Takshashila as global universities.'
    ],
    whatIfSpark: 'What if Buddhist monastic scholarship spread westward into Athens, synthesizing with Socratic dialogue?',
    curriculumHighlight: 'Axial Age transformation; foundational philosophy of South & East Asia.'
  },
  {
    id: 'first-olympics',
    title: 'The First Olympic Games at Olympia',
    year: '776 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'Europe',
    comicSubtitle: 'THE SACRED TRUCE OF THE ARENA!',
    summary: 'The first recorded Olympic Games are held in Olympia, Greece, uniting fractious city-states through athletic competition under the sacred truce (ekecheiria).',
    deepAnalysis: 'Dedicated to Zeus, the ancient Olympiad halted active warfare between rival Greek poleis (Sparta, Athens, Thebes, Corinth). Competitors contested the stadion footrace, wrestling, and pentathlon. The quadrennial cycle became the foundational chronological calendar (Olympiads) for classical Greek historiography.',
    keyFigures: ['Coroebus of Elis', 'King Iphitos of Elis', 'Zeus of Olympia Priests'],
    primaryArtifact: 'Bronze Discus & Olive Wreath of Kotinos',
    comicSoundEffect: 'WHOOSH!',
    consequences: [
      'Fostered a Pan-Hellenic shared cultural and religious identity.',
      'Pioneered neutral diplomatic ceasefire agreements during sporting festivals.'
    ],
    whatIfSpark: 'What if the Olympic truce had evolved into a permanent Pan-Mediterranean democratic parliament?',
    curriculumHighlight: 'Roots of classical sports diplomacy and Hellenic calendar systems.'
  },
  {
    id: 'mauryan-ashoka',
    title: 'Mauryan Empire & Emperor Ashoka’s Dhamma',
    year: '321 – 185 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'South Asia',
    comicSubtitle: 'SWORDS TO LOTUS EDITS ACROSS A CONTINENT!',
    summary: 'The Mauryan Empire under Chandragupta and Emperor Ashoka unifies much of South Asia, promoting peace, Buddhism, civic welfare, and moral governance after Kalinga.',
    deepAnalysis: 'Following Chandragupta Maurya and strategist Chanakya’s unification of Northern India, Emperor Ashoka expanded the empire to its territorial limits. Traumatized by the slaughter of the Kalinga War (c. 261 BCE), Ashoka underwent a profound moral conversion, carving edicts on rock cliffs and polished sandstone pillars advocating religious tolerance, free hospitals for humans and animals, and environmental conservation.',
    keyFigures: ['Emperor Ashoka the Great', 'Chandragupta Maurya', 'Chanakya (Kautilya)'],
    primaryArtifact: 'Lion Capital of Ashoka (Sarnath) & Major Rock Edicts',
    comicSoundEffect: 'CLANG-TO-PEACE!',
    consequences: [
      'First continental political unification of the Indian subcontinent.',
      'Dispatch of Buddhist diplomatic missions to Sri Lanka, Greece, and Egypt.',
      'Sarnath Lion Capital chosen as the official National Emblem of modern India.'
    ],
    whatIfSpark: 'What if Ashoka’s welfare edicts had been adopted by the Hellenistic and Roman empires through his diplomatic envoys?',
    curriculumHighlight: 'First Pan-Indian empire; pioneer of ethical governance and international cultural diplomacy.',
    image: '/src/assets/images/alexander_alternate_comic_1792137394572.jpg'
  },
  {
    id: 'qin-unification',
    title: 'Qin Shihuang Unifies China',
    year: '221 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'East Asia',
    comicSubtitle: 'ONE SCRIPT! ONE CURRENCY! THE GREAT WALL RISES!',
    summary: 'Qin Shihuang unifies China, ending the Warring States period, standardizing weights, measures, script, axle widths, and initiating the Great Wall of China.',
    deepAnalysis: 'Applying strict Legalist statecraft guided by Chancellor Li Si, the Kingdom of Qin systematically subdued rival states (Han, Zhao, Wei, Chu, Yan, Qi). Qin Shihuang proclaimed himself the First Emperor, abolishing hereditary feudalism in favor of centralized commanderies, linking defensive ramparts into the Great Wall, and burying the Terracotta Army.',
    keyFigures: ['Qin Shihuang', 'Chancellor Li Si', 'General Meng Tian'],
    primaryArtifact: 'Standardized Bronze Ban Liang Coins & Terracotta Warriors',
    comicSoundEffect: 'STRIKE!',
    consequences: [
      'Creation of the administrative template that defined imperial China for two millennia.',
      'Unified Chinese writing script, ensuring cultural cohesion across diverse dialects.'
    ],
    whatIfSpark: 'What if Qin’s legalist administration retained open philosophical debate rather than burning classical books?',
    curriculumHighlight: 'Genesis of imperial China; standardized communication and continental fortification.'
  },
  {
    id: 'caesar-assassination',
    title: 'Julius Caesar Assassinated (Ides of March)',
    year: '44 BCE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'Europe',
    comicSubtitle: 'ET TU, BRUTE?! THE SENATE BLOODPATH!',
    summary: 'Julius Caesar is assassinated on the Ides of March in Rome, plunging the Republic into civil war and paving the way for the rise of the Roman Empire.',
    deepAnalysis: 'Fearing Caesar’s appointment as dictator perpetuo (dictator in perpetuity) marked the end of republican liberty, a faction of senators led by Marcus Junius Brutus and Gaius Cassius Longinus struck him down with 23 stab wounds at the Theater of Pompey. The assassination backfired entirely, unleashing civil war and crowning Octavian as Augustus, Rome’s first Emperor.',
    keyFigures: ['Julius Caesar', 'Marcus Junius Brutus', 'Mark Antony', 'Octavian (Augustus)'],
    primaryArtifact: 'Denarius Coin of Caesar Dictator & Theater of Pompey Bas-Relief',
    comicSoundEffect: 'STAB!',
    consequences: [
      'Death of the 500-year Roman Republic and birth of the Roman Empire.',
      'Pax Romana era under Emperor Augustus and Pax Augusta restructuring.'
    ],
    whatIfSpark: 'What if Caesar had heeded his wife Calpurnia’s dreams and skipped the Senate on the Ides of March?',
    curriculumHighlight: 'Pivotal collapse of classical republicanism; threshold of the Roman Empire.'
  },
  {
    id: 'fall-rome',
    title: 'Fall of the Western Roman Empire',
    year: '476 CE',
    era: 'ancient',
    eraLabel: 'Ancient History',
    region: 'Europe',
    comicSubtitle: 'THE EAGLE CRUMBLES! EUROPE DISPERSED!',
    summary: 'The Western Roman Empire falls when teenage Emperor Romulus Augustulus is deposed, ushering in the medieval era and shifting power dynamics across Europe.',
    deepAnalysis: 'Beset by systemic economic inflation, military reliance on mercenary foederati, administrative corruption, and migratory pressures from Germanic and Hunnic peoples, Western Rome could no longer hold its borders. Germanic chieftain Odoacer deposed Romulus Augustulus, sending the imperial regalia to Constantinople where the Eastern Byzantine Empire survived.',
    keyFigures: ['Romulus Augustulus', 'Odoacer', 'Emperor Zeno'],
    primaryArtifact: 'Imperial Regalia & Solidus Coins of the Late Roman Empire',
    comicSoundEffect: 'CRASH!',
    consequences: [
      'Fragmentation of Western Europe into regional Germanic kingdoms (Franks, Visigoths, Ostrogoths).',
      'Beginning of the European Middle Ages and decentralization of feudal authority.'
    ],
    whatIfSpark: 'What if Western Rome successfully federated with the Visigoths and stabilized the Rhine-Danube frontier?',
    curriculumHighlight: 'Symbolic endpoint of antiquity and commencement of the medieval feudal era.'
  },

  // --- MEDIEVAL PERIOD ---
  {
    id: 'gupta-golden-age',
    title: 'Gupta Empire Golden Age',
    year: '300 – 800 CE',
    era: 'medieval',
    eraLabel: 'Medieval Period',
    region: 'South Asia',
    comicSubtitle: 'THE INVENTORS OF ZERO & CELESTIAL SCIENCE!',
    summary: 'The Gupta Empire flourishes as India’s golden age of science, mathematics (invention of zero and decimal notation), metallurgy, and classical arts.',
    deepAnalysis: 'Under rulers like Chandragupta II (Vikramaditya), the Gupta realm fostered unprecedented intellectual breakthroughs. Mathematician-astronomer Aryabhata calculated the value of pi to four decimal places, postulated that the Earth rotates on its axis, and laid the foundations of trigonometry. The formulation of zero (shunya) as a number revolutionised worldwide mathematics.',
    keyFigures: ['Aryabhata', 'Kalidasa', 'Chandragupta II Vikramaditya', 'Brahmagupta'],
    primaryArtifact: 'Aryabhatiya Palm-Leaf Treatise & Rust-Resistant Iron Pillar of Delhi',
    comicSoundEffect: 'EUREKA!',
    consequences: [
      'Invention of the modern zero and decimal positional numeral system.',
      'Golden age of classical Sanskrit drama (Shakuntala) and Ajanta fresco painting.'
    ],
    whatIfSpark: 'What if Gupta mathematical treatises had reached Alexandria and Rome prior to the collapse of classical libraries?',
    curriculumHighlight: 'Global birthplace of modern decimal arithmetic and astronomical sciences.'
  },
  {
    id: 'delhi-sultanate',
    title: 'Foundation of the Delhi Sultanate',
    year: '1206 CE',
    era: 'medieval',
    eraLabel: 'Medieval Period',
    region: 'South Asia',
    comicSubtitle: 'QUTB MINAR RISES! INDO-ISLAMIC FUSION!',
    summary: 'The Delhi Sultanate is founded by Qutb-ud-din Aibak, permanently altering Indian architecture, administration, urban economies, and composite culture.',
    deepAnalysis: 'Spanning five successive dynasties (Mamluk, Khalji, Tughlaq, Sayyid, and Lodi), the Delhi Sultanate integrated Northern and Central India into wider Persianate trade and administrative circuits. It repelled multiple Mongol invasions under Alauddin Khalji, sparked the urban trade revolution, and fused Persian and Indic artistic motifs to birth Indo-Islamic architecture and Hindustani music.',
    keyFigures: ['Qutb-ud-din Aibak', 'Razia Sultana', 'Alauddin Khalji', 'Amir Khusrau'],
    primaryArtifact: 'Qutb Minar Complex & Inscribed Copper Jital Currency',
    comicSoundEffect: 'FANFARE!',
    consequences: [
      'Defended the Indian heartland against devastating Mongol incursions.',
      'Development of Indo-Islamic architectural engineering (arches, domes, minarets).',
      'Cultural synthesis giving rise to Sufi poetry, Hindustani music, and early Hindavi/Urdu.'
    ],
    whatIfSpark: 'What if Razia Sultana had reigned for thirty years, cementing gender-egalitarian rule in medieval dynasties?',
    curriculumHighlight: 'Three-century era reshaping North Indian geopolitics, architecture, and language.'
  },
  {
    id: 'fall-constantinople',
    title: 'Fall of Constantinople to the Ottomans',
    year: '1453 CE',
    era: 'medieval',
    eraLabel: 'Medieval Period',
    region: 'Europe',
    comicSubtitle: 'THE CANNONS ROAR! BYZANTIUM FALLS!',
    summary: 'The Ottoman Empire under Sultan Mehmed II captures Constantinople, ending the 1,100-year Byzantine Empire and forcing European powers to seek new ocean trade routes to Asia.',
    deepAnalysis: 'Using gigantic bronze super-cannons engineered by Urban and hauling galleys over land into the Golden Horn, 21-year-old Ottoman Sultan Mehmed II breached the legendary Theodosian Walls. The fall ended the unbroken continuity of the Roman Empire. By controlling Levantine Silk Road choke points, the Ottomans precipitated the Age of Discovery as Western European nations took to the Atlantic.',
    keyFigures: ['Sultan Mehmed II (The Conqueror)', 'Emperor Constantine XI Palaiologos', 'Urban (Cannon Master)'],
    primaryArtifact: 'Great Turkish Bombard Cannon & Hagia Sophia Imperial Inscriptions',
    comicSoundEffect: 'KABOOM!',
    consequences: [
      'Final extinguishing of the Eastern Roman (Byzantine) Empire.',
      'Greek scholars flee westward with classical texts, accelerating the Italian Renaissance.',
      'Disruption of Mediterranean trade routes forced European crowns to finance oceanic expeditions to India.'
    ],
    whatIfSpark: 'What if the Byzantine defenders detected the unlocked Kerkoporta postern gate and withstood the assault?',
    curriculumHighlight: 'Watershed event separating the Middle Ages from the Early Modern era.',
    image: '/src/assets/images/medieval_era_comic_1792137375046.jpg'
  },
  {
    id: 'columbus-1492',
    title: 'Columbus Reaches the Americas',
    year: '1492 CE',
    era: 'medieval',
    eraLabel: 'Medieval Period',
    region: 'Americas / Global',
    comicSubtitle: 'LAND HO! THE ATLANTIC MERIDIAN BREACHED!',
    summary: 'Christopher Columbus reaches the Caribbean, initiating the Columbian Exchange of food, livestock, cultures, and diseases that permanently connected two hemispheres.',
    deepAnalysis: 'Backed by Queen Isabella and King Ferdinand of Spain in search of a westward sea route to the spice-rich Indies, Columbus made landfall in the Bahamas. This voyage triggered the Columbian Exchange: crops like potatoes, maize, tomatoes, and chili peppers transformed European and Asian diets, while Old World epidemics decimated Indigenous American populations.',
    keyFigures: ['Christopher Columbus', 'Queen Isabella I of Castile', 'Taino Cacique Guacanagarí'],
    primaryArtifact: 'Santa Maria Navigational Astrolabe & Columbus Letter of 1493',
    comicSoundEffect: 'SPLASH!',
    consequences: [
      'Initiation of the global Columbian Exchange across the Atlantic.',
      'Catastrophic demographic collapse of Indigenous American civilizations due to Eurasian pathogens.',
      'Rise of trans-Atlantic maritime empires and globalized triangular trade.'
    ],
    whatIfSpark: 'What if Columbus’s ships were forced back by Atlantic tempests, leaving the Americas uncontacted for another century?',
    curriculumHighlight: 'Beginning of continuous transatlantic interaction and global ecological exchange.'
  },
  {
    id: 'vasco-da-gama',
    title: 'Vasco da Gama Reaches Calicut, India',
    year: '1498 CE',
    era: 'medieval',
    eraLabel: 'Medieval Period',
    region: 'South Asia',
    comicSubtitle: 'ROUNDING THE CAPE OF STORMS TO MALABAR!',
    summary: 'Vasco da Gama discovers the direct maritime route around Africa to India, bypassing Middle Eastern trade monopolies and inaugurating direct European contact with Asia.',
    deepAnalysis: 'Navigating past the Cape of Good Hope with the navigation assistance of Gujarati or Arab pilots, Portuguese captain Vasco da Gama landed at Kappad near Calicut (Kozhikode). Received by the Zamorin (Samudiri), da Gama established a direct sea lane for black pepper, cinnamon, and calico textiles, ending the Venetian-Mamluk monopoly on Eurasian spice transport.',
    keyFigures: ['Vasco da Gama', 'Zamorin of Calicut', 'King Manuel I of Portugal'],
    primaryArtifact: 'Portuguese Padrao Stone Marker & Nautical Caravel Compass',
    comicSoundEffect: 'ANCHOR DROP!',
    consequences: [
      'Establishment of the Portuguese Estado da India and armed naval cartaz monopolies.',
      'Shift of global commercial power from Mediterranean city-states to Atlantic maritime powers.'
    ],
    whatIfSpark: 'What if the Zamorin of Calicut and the Egyptian Mamluk fleet destroyed the Portuguese armada in 1498?',
    curriculumHighlight: 'First direct maritime connection between Western Europe and Asia.'
  },

  // --- EARLY MODERN PERIOD ---
  {
    id: 'first-battle-panipat',
    title: 'First Battle of Panipat & Mughal Empire Founded',
    year: '1526 CE',
    era: 'early-modern',
    eraLabel: 'Early Modern Period',
    region: 'South Asia',
    comicSubtitle: 'FIELD CANNONS & CART CHAINS! THE MUGHALS ARRIVE!',
    summary: 'Babur wins the First Battle of Panipat against Ibrahim Lodi, introducing field artillery and establishing the magnificent Mughal Empire in India.',
    deepAnalysis: 'Outnumbered more than three-to-one, Babur, a descendant of both Timur and Genghis Khan, deployed revolutionary gunpowder matchlocks (tufak) and field cannons chained together in the Ottoman tulughma formation. His decisive victory over Sultan Ibrahim Lodi extinguished the Delhi Sultanate and founded the Mughal Empire, inaugurating an era of cultural, architectural, and economic splendor.',
    keyFigures: ['Zahir-ud-din Muhammad Babur', 'Ibrahim Lodi', 'Ustad Ali Quli (Artillery Master)'],
    primaryArtifact: 'Baburnama Illustrated Memoirs & Cast Bronze Matchlock Cannon',
    comicSoundEffect: 'BOOM-ROAR!',
    consequences: [
      'Founding of the Mughal dynasty, which governed over 150 million subjects at its height.',
      'Revolutionized military technology across South Asia through mobile gunpowder artillery.'
    ],
    whatIfSpark: 'What if Ibrahim Lodi’s war elephants panicked into Babur’s guns and overran the Mughal lines?',
    curriculumHighlight: 'First decisive tactical use of field artillery in Indian subcontinent history.'
  },
  {
    id: 'east-india-company-charter',
    title: 'Charter of the British East India Company',
    year: '1600 CE',
    era: 'early-modern',
    eraLabel: 'Early Modern Period',
    region: 'Europe',
    comicSubtitle: 'A MERCANTILE SIGNET BECOMES AN EMPIRE!',
    summary: 'Queen Elizabeth I grants a royal charter to the British East India Company, gradually transforming a joint-stock trading syndicate into a colonial sovereign power.',
    deepAnalysis: 'Formed by London merchants to break the Dutch spice monopoly in the East Indies, the Governor and Company of Merchants of London Trading into the East Indies received a 15-year monopoly on English trade east of the Cape of Good Hope. Over the next 150 years, the company established fortified factories at Surat, Madras, Bombay, and Calcutta, growing private armies that eclipsed national militaries.',
    keyFigures: ['Queen Elizabeth I', 'Sir Thomas Roe', 'Governor Thomas Smythe'],
    primaryArtifact: 'Royal Charter of 1600 on Vellum & EIC Merchant Seal',
    comicSoundEffect: 'SEAL STAMP!',
    consequences: [
      'Pioneered corporate joint-stock shareholder capitalism.',
      'Transformed from a commercial mercantile entity into a territorial colonial power with a standing army.'
    ],
    whatIfSpark: 'What if Emperor Jahangir had expelled the East India Company ambassadors in 1615 in favor of local merchant cartels?',
    curriculumHighlight: 'Birth of history’s most powerful corporate sovereign entity.'
  },
  {
    id: 'battle-of-plassey',
    title: 'The Battle of Plassey',
    year: '1757 CE',
    era: 'early-modern',
    eraLabel: 'Early Modern Period',
    region: 'South Asia',
    comicSubtitle: 'TREASON IN THE MONSOON! THE SHADOW OF COMPANY RULE!',
    summary: 'The Battle of Plassey shifts political supremacy in India toward the British East India Company through Robert Clive’s intrigue and Mir Jafar’s betrayal.',
    deepAnalysis: 'Fought along the Bhagirathi River in Bengal, Robert Clive led approximately 3,000 British and sepoy troops against the 50,000-strong army of Nawab Siraj-ud-Daulah. Clive had secretly bribed the Nawab’s military commander, Mir Jafar, who withheld his cavalry. Bengal’s staggering wealth was plundered, giving the Company the financial muscle to conquer the subcontinent.',
    keyFigures: ['Robert Clive', 'Nawab Siraj-ud-Daulah', 'Mir Jafar', 'Jagat Seth (Financier)'],
    primaryArtifact: 'Treaty of Plassey & Murshidabad Treasury Diwani Sanad',
    comicSoundEffect: 'BETRAYAL!',
    consequences: [
      'British East India Company secured Bengal’s treasury and tax revenue (Diwani rights).',
      'Beginning of direct British political supremacy in India, funding further imperial expansion.'
    ],
    whatIfSpark: 'What if heavy tarpaulins saved Siraj-ud-Daulah’s gunpowder from the monsoon rain, allowing his cannons to wipe out Clive’s vanguard?',
    curriculumHighlight: 'The decisive threshold transition from commercial trading post to territorial colonial empire.'
  },

  // --- MODERN & CONTEMPORARY HISTORY ---
  {
    id: 'rebellion-1857',
    title: 'The Indian Rebellion (Sepoy Mutiny)',
    year: '1857 CE',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'South Asia',
    comicSubtitle: 'A CONTINENT REVOLTS! 1857 THE RISING!',
    summary: 'The Indian Rebellion erupts across North and Central India, marking a massive nationwide uprising against British East India Company colonial rule.',
    deepAnalysis: 'Ignited by grievances over Enfield rifle cartridges greased with beef and pork fat, the Doctrine of Lapse, and heavy land revenue exploitation, sepoys at Meerut broke into revolt on May 10, 1857. Proclaiming the aging Mughal Emperor Bahadur Shah Zafar as sovereign leader, iconic figures like Rani Lakshmibai of Jhansi, Tatya Tope, and Kunwar Singh waged fierce resistance before British suppression.',
    keyFigures: ['Mangal Pandey', 'Rani Lakshmibai of Jhansi', 'Bahadur Shah Zafar II', 'Tatya Tope', 'Begum Hazrat Mahal'],
    primaryArtifact: 'Pattern 1853 Enfield Musket & Rani Lakshmibai’s Sword',
    comicSoundEffect: 'REVOLT!',
    consequences: [
      'Abolition of the British East India Company via the Government of India Act 1858.',
      'British Crown assumed direct administrative governance over India (the British Raj).',
      'Planted the enduring seeds of the Indian National Movement for self-determination.'
    ],
    whatIfSpark: 'What if the 1857 leaders had synchronized communications across southern and western India, completely cutting off British naval supply ports?',
    curriculumHighlight: 'First major nationwide challenge to European imperial dominance in 19th-century Asia.'
  },
  {
    id: 'world-war-one',
    title: 'World War I (The Great War)',
    year: '1914 – 1918 CE',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'Europe',
    comicSubtitle: 'THE TRENCHES OF FIRE! FOUR EMPIRES FALL!',
    summary: 'World War I shatters global empires, introduces industrialized mechanized warfare, and redraws the geopolitical map of Europe and the Middle East.',
    deepAnalysis: 'Triggered by the assassination of Archduke Franz Ferdinand in Sarajevo, the alliance system dragged the Allied and Central Powers into a catastrophic multi-front war. Trenches, machine guns, poison gas, tanks, and aerial combat resulted in over 20 million deaths. The war shattered four historic empires: the German, Austro-Hungarian, Russian, and Ottoman, laying the fragile groundwork for WWII.',
    keyFigures: ['Archduke Franz Ferdinand', 'Kaiser Wilhelm II', 'Woodrow Wilson', 'David Lloyd George'],
    primaryArtifact: 'Treaty of Versailles Document & Trench Periscope',
    comicSoundEffect: 'ARTILLERY CRACK!',
    consequences: [
      'Collapse of four continental empires and the rise of new national border states.',
      'Creation of the League of Nations as the first worldwide intergovernmental organization.'
    ],
    whatIfSpark: 'What if Archduke Franz Ferdinand’s motorcade driver had not taken a wrong turn on Franz Josef Street in Sarajevo?',
    curriculumHighlight: 'Birth of industrialized total war and the catalyst for 20th-century geopolitical realignments.'
  },
  {
    id: 'jallianwala-bagh-1919',
    title: 'The Jallianwala Bagh Massacre',
    year: '1919 CE',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'South Asia',
    comicSubtitle: 'THE BULLET MARKS OF AMRITSAR! A NATION RISES!',
    summary: 'The Jallianwala Bagh Massacre occurs in Amritsar, serving as a profound awakening and turning point in India’s struggle for complete independence.',
    deepAnalysis: 'On April 13, 1919 (Baisakhi Day), thousands of peaceful men, women, and children gathered inside the walled garden of Jallianwala Bagh to protest the draconian Rowlatt Act and the arrest of leaders Saifuddin Kitchlew and Satyapal. Brigadier-General Reginald Dyer ordered troops to block the sole narrow exit and open fire without warning, expending 1,650 rounds of ammunition. Rabindranath Tagore renounced his British knighthood in protest.',
    keyFigures: ['Brigadier-General Reginald Dyer', 'Mahatma Gandhi', 'Rabindranath Tagore', 'Udham Singh'],
    primaryArtifact: 'Bullet-Pitted Brick Wall of Jallianwala Bagh & Martyr’s Well Memorial',
    comicSoundEffect: 'TRAGEDY!',
    consequences: [
      'Permanently destroyed any moral legitimacy of British colonial rule in India.',
      'Galvanized Mahatma Gandhi to launch the nationwide Non-Cooperation Movement in 1920.',
      'Inspired revolutionary leaders, including Bhagat Singh and Udham Singh.'
    ],
    whatIfSpark: 'What if the British authorities had permitted peaceful assembly under the Rowlatt Act without military suppression?',
    curriculumHighlight: 'The definitive moral turning point in the Indian independence movement.'
  },
  {
    id: 'world-war-two',
    title: 'World War II & The Nuclear Age',
    year: '1939 – 1945 CE',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'Europe',
    comicSubtitle: 'THE TITANIC STRUGGLE! THE DAWN OF THE ATOM!',
    summary: 'World War II engulfs the globe, ending with the defeat of Axis fascism, the devastating atomic bombings of Hiroshima and Nagasaki, and the dawn of the nuclear era.',
    deepAnalysis: 'Spanning Europe, Asia, Africa, and the Pacific, WWII pitted the Allied coalition (USA, USSR, UK, China) against the Axis Powers (Nazi Germany, Imperial Japan, Fascist Italy). The deadliest conflict in human history claimed an estimated 70–85 million lives, including the industrialized genocide of the Holocaust. The war concluded with the atomic bombings of August 1945 and the founding of the United Nations.',
    keyFigures: ['Winston Churchill', 'Franklin D. Roosevelt', 'Joseph Stalin', 'J. Robert Oppenheimer'],
    primaryArtifact: 'Enigma Code Machine & United Nations Charter San Francisco 1945',
    comicSoundEffect: 'ATOMIC FLASH!',
    consequences: [
      'Defeat of fascism and establishment of the United Nations to prevent global war.',
      'Inauguration of the Nuclear Age and strategic deterrence.',
      'Accelerated decolonization across Asia, Africa, and the Caribbean.'
    ],
    whatIfSpark: 'What if the Manhattan Project had failed to achieve nuclear chain reaction by 1945, prolonging the Pacific War through Operation Downfall?',
    curriculumHighlight: 'Cataclysmic conflict establishing modern international law and the nuclear threshold.'
  },
  {
    id: 'indian-independence-1947',
    title: 'Indian Independence & Partition',
    year: 'August 15, 1947',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'South Asia',
    comicSubtitle: 'AT THE STROKE OF THE MIDNIGHT HOUR! A FREE DAWN!',
    summary: 'India gains independence from British colonial rule, accompanied by a historic partition that created the sovereign nations of India and Pakistan.',
    deepAnalysis: 'Following decades of civil disobedience, mass satyagraha led by Mahatma Gandhi, revolutionary movements, and the trial of the Indian National Army (INA), Britain finally withdrew from South Asia. At midnight on August 14–15, 1947, Prime Minister Jawaharlal Nehru delivered his iconic "Tryst with Destiny" address. The British Radcliffe Line partitioned the subcontinent into India and Pakistan, triggering one of history’s largest human migrations.',
    keyFigures: ['Jawaharlal Nehru', 'Mahatma Gandhi', 'Sardar Vallabhbhai Patel', 'Muhammad Ali Jinnah'],
    primaryArtifact: 'Radcliffe Line Boundary Commission Map & Historic Tricolor Flag',
    comicSoundEffect: 'FREEDOM CHIME!',
    consequences: [
      'End of 190 years of British colonial sovereignty in South Asia.',
      'Integration of over 560 princely states into the Indian Union led by Sardar Patel.',
      'Birth of the world’s largest democracy.'
    ],
    whatIfSpark: 'What if the Cabinet Mission Plan of 1946 had succeeded in maintaining an undivided federal union?',
    curriculumHighlight: 'Monumental triumph of anti-colonial liberation and the founding of the modern Republic of India.',
    image: '/src/assets/images/modern_era_comic_1792137374542.jpg'
  },
  {
    id: 'constitution-of-india-1950',
    title: 'The Constitution of India in Effect',
    year: 'January 26, 1950',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'South Asia',
    comicSubtitle: 'WE, THE PEOPLE! THE SUPREME LAW OF THE REPUBLIC!',
    summary: 'The Constitution of India comes into effect, establishing the nation as a sovereign democratic republic under the visionary guidance of Dr. B.R. Ambedkar.',
    deepAnalysis: 'Adopted by the Constituent Assembly on November 26, 1949 and coming into legal force on January 26, 1950, the Indian Constitution is the longest written supreme charter of any sovereign state in the world. Chaired by Dr. B.R. Ambedkar, the Drafting Committee enshrined universal adult franchise, fundamental rights prohibiting caste and gender discrimination, an independent judiciary, and directive principles for social justice.',
    keyFigures: ['Dr. B.R. Ambedkar', 'Dr. Rajendra Prasad', 'B.N. Rau', 'Constituent Assembly Delegates'],
    primaryArtifact: 'Original Calligraphed Constitution of India Illustrated by Nandalal Bose',
    comicSoundEffect: 'GAVEL STRIKE!',
    consequences: [
      'Transformed India from a British dominion into a sovereign democratic republic.',
      'Granted immediate universal voting rights to all adult citizens regardless of literacy, property, or gender.'
    ],
    whatIfSpark: 'What if universal adult franchise had been postponed, limiting early voting to property owners as European nations had done?',
    curriculumHighlight: 'Masterwork of democratic constitutional engineering and social justice guarantees.'
  },
  {
    id: 'cold-war',
    title: 'The Cold War',
    year: '1945 – 1991 CE',
    era: 'modern',
    eraLabel: 'Modern & Contemporary',
    region: 'Americas / Global',
    comicSubtitle: 'SHADOW OVER THE GLOBE! THE BIPOLAR CHESSBOARD!',
    summary: 'The Cold War dictates global geopolitics through an intense ideological rivalry between the US and Soviet blocs, the space race, and proxy conflicts.',
    deepAnalysis: 'For over four decades, the United States (capitalist democracy / NATO) and the Soviet Union (communist / Warsaw Pact) confronted each other in a war without direct superpower engagement. Defined by Mutually Assured Destruction (MAD), espionage, proxy conflicts in Korea, Vietnam, and Afghanistan, the Cuban Missile Crisis, and the Apollo Moon Landing, the Cold War ended with the collapse of the Berlin Wall (1989) and Soviet dissolution in 1991.',
    keyFigures: ['John F. Kennedy', 'Nikita Khrushchev', 'Mikhail Gorbachev', 'Ronald Reagan'],
    primaryArtifact: 'Apollo 11 Flight Computer & Fragment of the Berlin Wall',
    comicSoundEffect: 'RADAR PEEP!',
    consequences: [
      'Spurred revolutionary technological leaps in space exploration, computing, and satellites.',
      'Emergence of the Non-Aligned Movement (NAM) led by India, Yugoslavia, Egypt, and Indonesia.',
      'Culminated in the dissolution of the USSR and unipolar international order.'
    ],
    whatIfSpark: 'What if the Cuban Missile Crisis had escalated into tactical nuclear naval strikes in October 1962?',
    curriculumHighlight: 'Global ideological contest shaping 20th-century diplomacy, tech innovation, and military alliances.'
  }
];

export const ALTERNATE_BRANCHES: AlternateBranch[] = [
  {
    id: 'alexander-323bce',
    title: 'The Immortal Pharaoh-King: Alexander’s Tri-Continental Empire',
    divergenceYear: '323 BCE',
    anchorEventId: 'mauryan-ashoka',
    scenarioQuestion: 'What if Alexander the Great had not died young in Babylon in 323 BCE?',
    heroImage: '/src/assets/images/alexander_alternate_comic_1792137394572.jpg',
    tagline: 'GREEK PHILOSOPHY MEETS INDUS METROLOGY! A 2,000-YEAR SUPER-EMPIRE!',
    premise: 'In June 323 BCE, Alexander the Great weathers his deadly fever in the Palace of Nebuchadnezzar II. Rather than fracturing his empire among squabbling Diadochi generals, Alexander consolidates his rule from Macedonia to the Indus. He embraces marriage alliances, co-governance with Indian satraps, and commissions the Great Silk Causeway connecting Athens, Babylon, Taxila, and Pataliputra.',
    panels: [
      {
        panelNumber: 1,
        title: 'The Fever Breaks in Babylon',
        caption: 'BABYLON, JUNE 323 BCE: The royal physicians shudder as the conqueror sits upright! He commands his marshals to swear peace upon the sacred flames of Ahura Mazda and Zeus Ammon!',
        dialogue: {
          speaker: 'Alexander the Great',
          text: '“We do not divide this world among wolves! We forge a single highway of intellect from the Aegean to the Ganges!”'
        },
        impactMetric: { label: 'Imperial Unity Index', value: 96 }
      },
      {
        panelNumber: 2,
        title: 'The Summit at the Hydaspes',
        caption: 'YEAR 318 BCE: Alexander meets Chandragupta Maurya and sage Chanakya at the Hydaspes river. A pact of equals is struck: Macedonian phalanxes and Mauryan war elephants march under dual banners!',
        dialogue: {
          speaker: 'Chanakya',
          text: '“When the iron logic of Aristotle marries the statecraft of the Arthashastra, no shadow can conquer us.”'
        },
        impactMetric: { label: 'Cultural Synthesis', value: 92 }
      },
      {
        panelNumber: 3,
        title: 'The Twin Libraries of Taxila and Alexandria',
        caption: 'YEAR 200 BCE: Papyrus and palm-leaf manuscripts cross daily across royal postal couriers. Aristotelian botany and Charaka’s medical treatises merge; zero is introduced to Greek geometers six centuries ahead of schedule!',
        dialogue: {
          speaker: 'Scholar of Taxila',
          text: '“The void is not empty—it is Shunya, the cipher that unlocks the motion of the stars!”'
        },
        impactMetric: { label: 'Scientific Acceleration', value: 88 }
      },
      {
        panelNumber: 4,
        title: 'The Altered Present: 2026 CE',
        caption: 'THE VORTEX TIMELINE TODAY: An interconnected Afro-Eurasian commonwealth where industrial steam power was mastered by the 5th century CE, and peaceful interplanetary transit stations orbit Mars.',
        dialogue: {
          speaker: 'Cosmic Chronicler',
          text: '“Without the Dark Ages, humanity reached the stars before Columbus would have ever set sail!”'
        },
        impactMetric: { label: 'Technological Leap', value: 99 }
      }
    ],
    butterflyEffects: [
      {
        domain: 'Geopolitics',
        canonicalReality: 'Alexander died at 32; empire splintered into Ptolemaic, Seleucid, and Antigonid wars; Rome filled the vacuum.',
        divergentReality: 'The Hellenistic-Mauryan Concordat prevented Roman expansion east of Greece, creating a permanent bi-polar globe.'
      },
      {
        domain: 'Technology & Science',
        canonicalReality: 'Zero and decimal notation traveled to Europe via Arab intermediaries around 1200 CE (Fibonacci).',
        divergentReality: 'Greek-Indian mathematical synthesis fused trigonometry with decimal zero by 200 BCE, sparking early industrialization.'
      },
      {
        domain: 'Culture & Philosophy',
        canonicalReality: 'Gandharan Greco-Buddhist art was a short-lived regional phenomenon.',
        divergentReality: 'Greco-Buddhism became the dominant continental philosophy, emphasizing empirical inquiry and radical compassion.'
      },
      {
        domain: 'Global Economy',
        canonicalReality: 'Silk Road relied on hazardous overland caravans subject to nomadic raids.',
        divergentReality: 'Alexander’s Imperial Royal Highway established a paved, patrolled tri-continental trade corridor.'
      }
    ],
    verdictAnalysis: 'The preservation of Alexander’s life eliminates the devastating Wars of the Diadochi, pre-empts Rome’s eastern conquests, and fuses Hellenic empirical science with Indian metaphysical and mathematical depth. Humanity achieves a multi-secular scientific acceleration.',
    historianNotes: 'Key historical hinge: Alexander had already ordered ships to explore Arabia and India. His integrationist policy (proskynesis, mass weddings at Susa) suggests he genuinely intended a mixed multicultural governing elite.'
  },
  {
    id: 'constantinople-1453',
    title: 'The Iron Bastion: The Theodosian Walls Hold',
    divergenceYear: '1453 CE',
    anchorEventId: 'fall-constantinople',
    scenarioQuestion: 'What if the Theodosian Walls had repelled Mehmed II’s siege in May 1453?',
    heroImage: '/src/assets/images/medieval_era_comic_1792137375046.jpg',
    tagline: 'THE POSTERN GATE LOCKED! THE BYZANTINE REPUBLIC ENDURES!',
    premise: 'On the fateful dawn of May 29, 1453, Roman guards notice the unlocked Kerkoporta postern gate and bolt it with iron bars. The Janissary assault is thrown back into the moat, Mehmed II’s siege runs out of food and gunpowder, and Venetian relief fleets break the Bosporus blockade.',
    panels: [
      {
        panelNumber: 1,
        title: 'The Gate of Kerkoporta Secured',
        caption: 'DAWN, MAY 29, 1453: "Bar the gate! Pour Greek fire!" The iron latch slides home just as Ottoman skirmishers reach the threshold. The legendary Roman walls repel the final storm!',
        dialogue: {
          speaker: 'Emperor Constantine XI',
          text: '“Rome stood for a thousand years, and by God’s grace, it shall stand for another thousand!”'
        },
        impactMetric: { label: 'Siege Repulsion', value: 94 }
      },
      {
        panelNumber: 2,
        title: 'Venetian Sails on the Bosporus',
        caption: 'JUNE 1453: Flanked by fire-spewing galleasses, the combined navy of Venice, Genoa, and Aragon shatters the Ottoman fleet. Mehmed II orders an orderly withdrawal to Edirne.',
        dialogue: {
          speaker: 'Venetian Admiral',
          text: '“The Golden Horn belongs to Saint Mark and the Caesar!”'
        },
        impactMetric: { label: 'Maritime Dominance', value: 89 }
      },
      {
        panelNumber: 3,
        title: 'The Atlantic Risk Delayed',
        caption: 'YEAR 1492: With the Eastern Mediterranean spice trade securely intact through Byzantine-Venetian treaties, King Ferdinand and Queen Isabella dismiss Columbus’s perilous Atlantic proposal as an unnecessary gamble.',
        dialogue: {
          speaker: 'Isabella of Castile',
          text: '“Why risk our galleons in uncharted western storms when the silks of Trebizond arrive weekly at our ports?”'
        },
        impactMetric: { label: 'Colonial Delay', value: 85 }
      },
      {
        panelNumber: 4,
        title: 'The Altered Present: 2026 CE',
        caption: 'THE VORTEX TIMELINE TODAY: An intact Christian-Hellenic maritime republic guards the straits; Indigenous American civilizations flourished uninvaded for another 150 years, developing independent metallurgy and trade.',
        dialogue: {
          speaker: 'Historian of the Vortex',
          text: '“A single iron bolt in 1453 rewrote the demographic destiny of the Western Hemisphere.”'
        },
        impactMetric: { label: 'Hemispheric Autonomy', value: 93 }
      }
    ],
    butterflyEffects: [
      {
        domain: 'Geopolitics',
        canonicalReality: 'Ottoman Empire became dominant Mediterranean power; Byzantine state extinguished.',
        divergentReality: 'Byzantine state reformed into a federal maritime merchant republic allied with Venice.'
      },
      {
        domain: 'Global Economy',
        canonicalReality: 'Closure of Silk Road stimulated Atlantic explorations by Spain and Portugal.',
        divergentReality: 'European crowns continued prioritizing Levant trade; Atlantic colonization was postponed by over a century.'
      },
      {
        domain: 'Culture & Philosophy',
        canonicalReality: 'Byzantine scholars fled to Florence and Rome, triggering the Italian Renaissance.',
        divergentReality: 'The Renaissance remained centered in Constantinople, creating a Greek-Orthodox intellectual explosion.'
      },
      {
        domain: 'Technology & Science',
        canonicalReality: 'Rapid naval armament race across the Atlantic.',
        divergentReality: 'Focus remained on Mediterranean galley-fortress warfare and terrestrial canal engineering.'
      }
    ],
    verdictAnalysis: 'Without the loss of Constantinople, Western Europe had little urgent incentive to fund speculative oceanic voyages westward, preserving Indigenous American sovereignty for decades.',
    historianNotes: 'Historically, the unlocked Kerkoporta gate allowed the first 50 Janissaries to raise their banner on the inner wall, causing panic among the defenders.'
  },
  {
    id: 'rebellion-1857-success',
    title: 'The Sovereign Confederation: India’s 1857 Triumph',
    divergenceYear: '1857 CE',
    anchorEventId: 'rebellion-1857',
    scenarioQuestion: 'What if the 1857 Indian Rebellion successfully expelled the East India Company?',
    heroImage: '/src/assets/images/modern_era_comic_1792137374542.jpg',
    tagline: 'SEPOY VICTORY! THE FEDERAL CONFEDERATION OF HINDUSTAN!',
    premise: 'Coordinated dispatches between Rani Lakshmibai, Kunwar Singh, and Nana Saheb seal the Grand Trunk Road and capture the artillery magazines of Allahabad and Calcutta before British sea reinforcements arrive from Crimea. The Company collapses into insolvency, and a constitutional council convenes in Delhi.',
    panels: [
      {
        panelNumber: 1,
        title: 'The Red Fort Proclamation',
        caption: 'DELHI, JULY 1857: Before an assembly of Hindu, Muslim, and Sikh commanders, the aging Emperor Bahadur Shah Zafar II signs the Articles of Federal Concordat. The British Governor-General surrenders.',
        dialogue: {
          speaker: 'Rani Lakshmibai',
          text: '“We fight not for an individual crown, but for the sacred soil and sovereignty of our children!”'
        },
        impactMetric: { label: 'Revolutionary Unity', value: 95 }
      },
      {
        panelNumber: 2,
        title: 'Bankruptcy of Leadenhall Street',
        caption: 'LONDON, OCTOBER 1857: The East India Company stock crashes to zero. The British Parliament, reeling from Crimean war debt and domestic labor riots, declines to finance a 100,000-man reconquest armada.',
        dialogue: {
          speaker: 'Member of Parliament',
          text: '“The Company has bankrupted us! We cannot hold an armed continent against its will!”'
        },
        impactMetric: { label: 'Anti-Colonial Shift', value: 91 }
      },
      {
        panelNumber: 3,
        title: 'The Industrial Confederation of 1880',
        caption: 'YEAR 1880: Using indigenous coal basins in Raniganj and textile looms in Ahmedabad, the Confederation of Hindustan industrializes without colonial wealth drain, trading as an equal sovereign power with France and America.',
        dialogue: {
          speaker: 'Minister of Industry',
          text: '“The wealth of Bengal now builds schools, steel foundries, and steam engines in our own provinces!”'
        },
        impactMetric: { label: 'Economic Sovereignty', value: 97 }
      },
      {
        panelNumber: 4,
        title: 'The Altered Present: 2026 CE',
        caption: 'THE VORTEX TIMELINE TODAY: South Asia stands as the world’s leading industrial and ecological pioneer, having avoided 90 years of deindustrialization and the painful tragedy of the 1947 partition.',
        dialogue: {
          speaker: 'Vortex Analyst',
          text: '“No colonial partition, no artificial borders—a united federal superpower leading the 21st century.”'
        },
        impactMetric: { label: 'Global Standing', value: 98 }
      }
    ],
    butterflyEffects: [
      {
        domain: 'Geopolitics',
        canonicalReality: 'British Crown established the British Raj; 90 additional years of colonial rule culminating in 1947 Partition.',
        divergentReality: 'United Federal Council ruled from Delhi; no partition occurred; British direct rule prevented.'
      },
      {
        domain: 'Global Economy',
        canonicalReality: 'An estimated $45 trillion in wealth and raw materials was extracted from India between 1757 and 1947.',
        divergentReality: 'Indigenous capital reinvestment funded rapid industrialization matching Japan’s Meiji era.'
      },
      {
        domain: 'Culture & Philosophy',
        canonicalReality: 'Divide-and-rule colonial policies deepened communal cleavages.',
        divergentReality: 'Composite Ganga-Jamuni tehzeeb culture became the bedrock of federal constitutional governance.'
      },
      {
        domain: 'Technology & Science',
        canonicalReality: 'Railways were built primarily for colonial troop transit and raw material extraction to ports.',
        divergentReality: 'Trans-continental rail grids were laid to integrate internal agricultural and industrial hubs.'
      }
    ],
    verdictAnalysis: 'The success of the 1857 uprising preserves the integrated integrity of the Indian subcontinent, averts the cataclysmic famines of the late 19th century, and accelerates Asian decolonization across Burma, Malaya, and Indonesia by 70 years.',
    historianNotes: 'British military officers at the time acknowledged that had the rebels cut off telegraph wires and seized the naval ports early, British forces could not have held the interior.'
  },
  {
    id: 'caesar-survives-44bce',
    title: 'The Parthian Campaign: Caesar Survives the Ides of March',
    divergenceYear: '44 BCE',
    anchorEventId: 'caesar-assassination',
    scenarioQuestion: 'What if Julius Caesar heeded Calpurnia’s warning and survived the Ides of March in 44 BCE?',
    heroImage: '/src/assets/images/ancient_era_comic_1792137374692.jpg',
    tagline: 'BRUTUS UNMASKED! CAESAR RIDES TO THE TIGRIS!',
    premise: 'Calpurnia convinces Caesar to stay home from the Senate on March 15, 44 BCE. Marc Antony captures the conspirators outside the Theater of Pompey. With the Senate pacified, Caesar launches his planned massive expedition against the Parthian Empire, avenging Crassus at Carrhae.',
    panels: [
      {
        panelNumber: 1,
        title: 'The Conspirators Disarmed',
        caption: 'ROME, MARCH 15, 44 BCE: Caesar heeds his wife’s omens. When Cassius and Brutus brandish daggers, Caesar’s Spanish bodyguard and Antony’s legionnaires surround the conspirators!',
        dialogue: {
          speaker: 'Julius Caesar',
          text: '“You sought to save a dying oligarchy, Brutus. Instead, you have delivered Rome to the future.”'
        },
        impactMetric: { label: 'Senate Pacification', value: 91 }
      },
      {
        panelNumber: 2,
        title: 'The Eagle in Ctesiphon',
        caption: 'YEAR 41 BCE: Combining legionary infantry with allied Numidian and Gallic horse archers, Caesar captures Ctesiphon, turning Parthia into a federated client kingdom.',
        dialogue: {
          speaker: 'Centurion of the 10th Legion',
          text: '“From Gaul to the Persian Gulf, no enemy can break the Dictator’s shield!”'
        },
        impactMetric: { label: 'Imperial Expansion', value: 95 }
      },
      {
        panelNumber: 3,
        title: 'Rome Meets Han China',
        caption: 'YEAR 30 BCE: Roman merchant outposts in the Persian Gulf make direct contact with Han Dynasty diplomatic envoys along the Tarim Basin. Direct trade replaces middleman tariffs.',
        dialogue: {
          speaker: 'Han Diplomat Ban Chao',
          text: '“We greet the great empire of Da Qin as twin pillars under the heavens.”'
        },
        impactMetric: { label: 'Trans-Eurasian Commerce', value: 93 }
      },
      {
        panelNumber: 4,
        title: 'The Altered Present: 2026 CE',
        caption: 'THE VORTEX TIMELINE TODAY: An integrated Afro-Eurasian constitutional federation where classical Roman civil law and Confucian civic ethics formed a single continuous world civilization.',
        dialogue: {
          speaker: 'Vortex Observer',
          text: '“Without the Roman civil wars, the Mediterranean avoided centuries of internal slaughter.”'
        },
        impactMetric: { label: 'Civil Stability', value: 96 }
      }
    ],
    butterflyEffects: [
      {
        domain: 'Geopolitics',
        canonicalReality: 'Caesar’s murder unleashed 14 years of brutal civil wars ending in the Battle of Actium.',
        divergentReality: 'Caesar stabilized administration directly and conquered the Parthian Empire.'
      },
      {
        domain: 'Global Economy',
        canonicalReality: 'Rome relied on treacherous intermediaries for Silk Road luxury goods.',
        divergentReality: 'Direct overland and maritime connections between Rome and Han Dynasty China.'
      },
      {
        domain: 'Culture & Philosophy',
        canonicalReality: 'Augustan autocracy masked under republican pretenses.',
        divergentReality: 'Caesar instituted open cosmopolitan citizenship to provincials across Spain, Gaul, and the East.'
      },
      {
        domain: 'Technology & Science',
        canonicalReality: 'Extensive destruction of infrastructure during civil wars.',
        divergentReality: 'Continuous civil engineering boom spanning aqueducts, paved highways, and maritime harbors.'
      }
    ],
    verdictAnalysis: 'By avoiding the devastating Roman civil wars between Octavian, Antony, and the Republicans, millions of lives and vast treasury reserves were preserved for external stabilization.',
    historianNotes: 'Caesar was scheduled to depart Rome for Parthia on March 18, 44 BCE with 16 legions and 10,000 cavalry. His military plan was thoroughly documented.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which ancient civilization established advanced urban planning with covered drainage, standardized brick ratios, and extensive maritime trade around 3500–3000 BCE?',
    options: ['The Minoans of Crete', 'The Indus Valley Civilization (Harappa & Mohenjo-daro)', 'The Olmecs of Mesoamerica', 'The Hittite Empire'],
    correctIndex: 1,
    explanation: 'The Indus Valley Civilization (Harappa, Mohenjo-daro) pioneered standardized baked bricks, grid-like city layouts, and the world’s earliest covered domestic drainage systems.',
    era: 'ancient',
    comicBadge: 'ARCHITECT OF TIME!'
  },
  {
    id: 'q2',
    question: 'Following the devastating Kalinga War in c. 261 BCE, which emperor embraced the Middle Path of Buddhism, carving moral edicts on stone pillars across South Asia?',
    options: ['Chandragupta Maurya', 'Emperor Ashoka the Great', 'Samudragupta', 'Harsha Vardhana'],
    correctIndex: 1,
    explanation: 'Emperor Ashoka renounced aggressive military conquest (Digvijaya) in favor of moral conquest through righteousness (Dhammavijaya), erecting Lion Capitals and welfare edicts.',
    era: 'ancient',
    comicBadge: 'DHAMMA SCHOLAR!'
  },
  {
    id: 'q3',
    question: 'In the ChronoVortex alternate history scenario for 323 BCE, what was the primary global consequence if Alexander the Great had not died young in Babylon?',
    options: [
      'The Roman Empire conquered India immediately.',
      'A Hellenistic-Asian fusion empire consolidated from Greece to India, accelerating scientific and mathematical exchange centuries early.',
      'The Han Dynasty invaded Macedonia across the Himalayas.',
      'Buddhism was erased from human history.'
    ],
    correctIndex: 1,
    explanation: 'Without Alexander’s untimely death, the empire avoided the Wars of the Diadochi, unifying Greek, Persian, and Mauryan trade and scientific thought into a grand tri-continental civilization.',
    era: 'ancient',
    comicBadge: 'VORTEX STRATEGIST!'
  },
  {
    id: 'q4',
    question: 'Which era in ancient India (c. 300–800 CE) witnessed the mathematical definition of zero (shunya) and Aryabhata’s revolutionary calculation of pi and planetary orbits?',
    options: ['The Delhi Sultanate', 'The Gupta Empire Golden Age', 'The Satavahana Dynasty', 'The Kushan Empire'],
    correctIndex: 1,
    explanation: 'The Gupta Empire is celebrated as India’s classical golden age of mathematics, astronomy, metallurgy (the Delhi Iron Pillar), and literature (Kalidasa).',
    era: 'medieval',
    comicBadge: 'ZERO MASTER!'
  },
  {
    id: 'q5',
    question: 'Why did the Ottoman capture of Constantinople in 1453 CE fundamentally reshape world maritime history and trigger the Age of Exploration?',
    options: [
      'It led to the complete destruction of all European ships.',
      'It severed European overland access to Silk Road Asian spices, forcing Western nations to seek direct ocean routes around Africa and the Atlantic.',
      'It caused the immediate colonization of Australia.',
      'It unified Europe under a single Holy Roman Emperor.'
    ],
    correctIndex: 1,
    explanation: 'By controlling the Bosporus and Levantine trade routes, the Ottomans imposed heavy tariffs, driving Portuguese and Spanish monarchs to sponsor oceanic expeditions.',
    era: 'medieval',
    comicBadge: 'NAVIGATOR OF DESTINY!'
  },
  {
    id: 'q6',
    question: 'In 1526 CE, which military tactic enabled Babur to win the First Battle of Panipat against Ibrahim Lodi’s massive army and establish the Mughal Empire?',
    options: [
      'Underground sapper mines filled with Greek fire',
      'The tulughma flanking maneuver and cart-chained field artillery (cannons & matchlocks)',
      'Submarine naval attacks along the Yamuna river',
      'An ambush of 20,000 armored war elephants'
    ],
    correctIndex: 1,
    explanation: 'Babur used chained baggage carts (araba) as a defensive barricade for his matchlock gunners and cannons, outflanking Lodi’s forces in one of the first decisive uses of gunpowder in India.',
    era: 'early-modern',
    comicBadge: 'ARTILLERY TACTICIAN!'
  },
  {
    id: 'q7',
    question: 'What crucial political shift resulted from the British East India Company’s victory at the Battle of Plassey in 1757 CE?',
    options: [
      'The immediate independence of the Americas',
      'The Company gained military supremacy and tax revenue rights (Diwani) over Bengal, transitioning from merchants to colonial rulers',
      'The complete surrender of the British Crown to the French East India Company',
      'The abolition of international spice tariffs'
    ],
    correctIndex: 1,
    explanation: 'Plassey broke the power of the Nawab of Bengal and transferred staggering tax wealth to the East India Company, funding their military conquest of the rest of India.',
    era: 'early-modern',
    comicBadge: 'EMPIRE CHRONICLER!'
  },
  {
    id: 'q8',
    question: 'Following the 1857 Indian Rebellion (Sepoy Mutiny), what historic administrative change did the British government enact in 1858?',
    options: [
      'Granted immediate Dominion status to India',
      'Abolished the British East India Company and transferred direct governance to the British Crown (the British Raj)',
      'Appointed Bahadur Shah Zafar as Prime Minister of Great Britain',
      'Withdrew all European troops from Asia'
    ],
    correctIndex: 1,
    explanation: 'The Government of India Act 1858 liquidated the East India Company and placed India under the direct sovereignty of Queen Victoria and the British Crown.',
    era: 'modern',
    comicBadge: 'REBEL HISTORIAN!'
  },
  {
    id: 'q9',
    question: 'Which tragic 1919 event in Amritsar shattered the moral legitimacy of British rule and galvanized Mahatma Gandhi’s Non-Cooperation Movement?',
    options: ['The Dandi Salt March', 'The Jallianwala Bagh Massacre', 'The Kakori Train Action', 'The Chauri Chaura Incident'],
    correctIndex: 1,
    explanation: 'Troops under Brigadier-General Reginald Dyer fired indiscriminately into a peaceful gathering at Jallianwala Bagh on Baisakhi, transforming the freedom struggle into a mass non-cooperation crusade.',
    era: 'modern',
    comicBadge: 'TRUTH CRUSADER!'
  },
  {
    id: 'q10',
    question: 'Who served as the Chairman of the Drafting Committee for the Constitution of India, which came into legal effect on January 26, 1950?',
    options: ['Sardar Vallabhbhai Patel', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Dr. Rajendra Prasad'],
    correctIndex: 1,
    explanation: 'Dr. B.R. Ambedkar was the chief architect of the Constitution of India, guaranteeing fundamental rights, universal adult suffrage, and outlawing discrimination.',
    era: 'modern',
    comicBadge: 'CONSTITUTION GUARDIAN!'
  }
];
