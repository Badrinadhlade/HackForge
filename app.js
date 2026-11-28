const WASTE_STREAMS = [
  { id: 'husk', name: 'Husk', sub: 'Paddy husk, groundnut hulls, grain husks', baseRate: 8, co2PerKg: 1.7 },
  { id: 'coconut_shells', name: 'Coconut Shells', sub: 'Hard dry coconut shells for charcoal & crafts', baseRate: 11, co2PerKg: 1.9 },
  { id: 'coconut_fiber', name: 'Coconut Fiber', sub: 'Coir fiber & husks for coir mats, rope & soil blends', baseRate: 10, co2PerKg: 1.6 },
  { id: 'crop_straw', name: 'Crop Straw & Stalks', sub: 'Paddy straw, maize stalks, dry farm residue', baseRate: 7, co2PerKg: 1.8 },
  { id: 'organic', name: 'Wet Kitchen & Cattle Dung', sub: 'Household food scraps, dung cakes, agricultural greens', baseRate: 6, co2PerKg: 1.4 },
  { id: 'plastic', name: 'Clean Rural Dry Plastics', sub: 'LDPE bags, rigid containers, bottles, packaging film', baseRate: 14, co2PerKg: 2.1 },
  { id: 'paper', name: 'Paper, Cardboard & Jute', sub: 'Cartons, notebooks, gunny bags, natural fiber sacks', baseRate: 10, co2PerKg: 1.2 },
  { id: 'metal', name: 'Scrap Metal & Small E-Waste', sub: 'Tin cans, copper/aluminum bits, small cables/adapters', baseRate: 28, co2PerKg: 2.6 },
  { id: 'mineral', name: 'Broken Bricks, Tile & Ash', sub: 'Kiln rejects, crushed rubble, hearth/boiler ash', baseRate: 4, co2PerKg: 0.7 }
];

const BARTER_PRODUCTS = [
  { id: 'vermi', name: 'SHG Vermicompost Biofertilizer', category: 'biofertilizer', unit: 'kg', price: 16, desc: 'Nutrient-rich earthworm compost for soil health & kitchen gardens.' },
  { id: 'slurry', name: 'Bio-Slurry Liquid & Cake Manure', category: 'biofertilizer', unit: 'kg', price: 12, desc: 'Digested bio-manure rich in available nitrogen and microbes.' },
  { id: 'cocopeat', name: 'Coco-Peat & Bio-Enriched Soil Block', category: 'biofertilizer', unit: 'kg', price: 20, desc: 'Moisture-retentive potting & seedling blend with bio-inoculants.' },
  { id: 'briquette', name: 'Agri-Waste Biomass Fuel Briquettes', category: 'recycled', unit: 'kg', price: 15, desc: 'High-density smokeless fuel briquettes made from husk, shell & fiber waste.' },
  { id: 'paver', name: 'Recycled Plastic Eco-Paver Tile', category: 'recycled', unit: 'tile', price: 45, desc: 'Durable interlocking pathway/courtyard tile from recovered plastics.' },
  { id: 'pulp', name: 'Recycled Fiber Egg & Produce Trays', category: 'recycled', unit: 'kg', price: 24, desc: 'Molded pulp trays produced from sorted paper and agri-fiber.' }
];

const PATHWAYS = [
  {
    id: 'vermicompost',
    title: 'Organic & Cattle Waste → Vermicompost Biofertilizer',
    inputSummary: 'Wet organic waste + cattle dung',
    outputProduct: 'Vermicompost Biofertilizer',
    yieldRatio: 0.42,
    unit: 'kg',
    outputPricePerUnit: 16,
    processingCostPerKg: 2.5
  },
  {
    id: 'briquettes',
    title: 'Husk, Coconut Shells & Fiber → Biomass Fuel Briquettes',
    inputSummary: 'Husk, coconut shells, coconut fiber & dry stalks',
    outputProduct: 'Biomass Fuel Briquettes',
    yieldRatio: 0.78,
    unit: 'kg',
    outputPricePerUnit: 15,
    processingCostPerKg: 3.0
  },
  {
    id: 'ecopavers',
    title: 'Clean Rural Plastics + Rubble → Eco-Paver Tiles',
    inputSummary: 'Sorted dry plastics & mineral fines',
    outputProduct: 'Recycled Eco-Paver Tiles',
    yieldRatio: 0.25,
    unit: 'tile',
    outputPricePerUnit: 45,
    processingCostPerKg: 4.5
  },
  {
    id: 'bioslurry',
    title: 'Dung & Organic Mix → Enriched Bio-Manure',
    inputSummary: 'Cattle dung & wet farm biomass',
    outputProduct: 'Bio-Slurry Manure',
    yieldRatio: 0.5,
    unit: 'kg',
    outputPricePerUnit: 12,
    processingCostPerKg: 2.0
  }
];

const DEMO_USERS = [
  {
    id: 'u-farmer',
    name: 'Ramesh Naik',
    role: 'Farmer / Household',
    village: 'Pochampally, Ward 3',
    email: 'ramesh@prakrya.in',
    password: 'demo',
    barterCredit: 240
  },
  {
    id: 'u-shg',
    name: 'Kavitha Reddy',
    role: 'SHG Member',
    village: 'Bhongir Cluster',
    email: 'kavitha@prakrya.in',
    password: 'demo',
    barterCredit: 120
  }
];

const I18N = {
  en: {
    brandSub: 'Rural Waste-to-Value',
    tabHome: 'Home',
    tabSell: 'Sell & Barter Waste',
    tabLab: 'Value-Addition Lab',
    tabMarket: 'SHG Marketplace',
    tabOrders: 'Orders',
    tabAccount: 'My Account',
    cartBtn: 'Cart',
    loginSignup: 'Log In / Sign Up',
    heroEyebrow: 'Household & Farm Waste to Bio-Inputs & Recycled Goods',
    heroTitle: 'Turn rural waste into fair cash, biofertilizers, or recycled products.',
    heroDesc: 'Check transparent per-kg rates across individual household, husk, coconut shell, coconut fiber, and recyclable waste items. Sell only when satisfied with the price, swap directly for biofertilizer or recycled goods, and pay only any extra balance if your chosen product exceeds your waste earned—or receive back any remaining balance if your purchase is less.',
    heroCtaPrimary: 'Calculate & Sell Waste',
    heroCtaSecondary: 'Browse SHG Products',
    kpiWaste: 'Waste Logged',
    kpiWasteMeta: 'Across 9 rural waste items',
    kpiPayout: 'Household Value',
    kpiPayoutMeta: 'Cash + direct barter value',
    kpiBarter: 'Barter & Split Deals',
    kpiBarterMeta: 'Biofertilizer & eco-goods',
    kpiCo2: 'CO₂e Diverted',
    kpiCo2Meta: 'From open burning & dumping',
    howItWorksTitle: 'How Prakrya Works',
    howItWorksSub: 'Simple, transparent steps for rural households, farmers, and local Self-Help Groups.',
    step1Title: 'Transparent Price & Satisfaction',
    step1Desc: 'Enter weights across individual items—such as Husk, Coconut Shells, and Coconut Fiber—from 1 kg upward, get a +15% bonus for sorted dry waste, and confirm only if happy with the rate.',
    goSellBtn: 'Go to Sell & Barter',
    step2Title: 'Cash, Barter & Split Settlement',
    step2Desc: 'Take cash or swap directly for vermicompost, bio-slurry, coco-peat, fuel briquettes, or eco-pavers. Pay only Total − Earned when upgrading, or return any remaining balance to the farmer when purchasing less.',
    goLabBtn: 'Open Value-Addition Lab',
    step3Title: 'SHG Marketplace & Order Tracking',
    step3Desc: 'Choose quantities in the marketplace or barter swap, apply earned barter credit in your basket, and track every order on the Orders page and inside your account.',
    goMarketBtn: 'Visit Marketplace',
    streamsOverviewTitle: 'Supported Rural Waste Items',
    streamsOverviewSub: 'Individual base rates per kg before the +15% sorted & dry quality bonus.',
    startCalculatingBtn: 'Start Calculating',
    footerCopy: 'Fair rural waste valuation, biofertilizer & recycled product barter, and SHG value addition.',
    sellTitle: '1. Select Waste Items & Quantity',
    sellSubtitle: 'Select separate waste items like Husk, Coconut Shells, and Coconut Fiber starting from 1 kg.',
    gradeStandard: 'Standard',
    gradeSorted: 'Sorted & Dry (+15%)',
    settlementTitle: '2. Choose How You Want Return Value',
    settlementSubtitle: 'Take cash, swap for SHG biofertilizer/recycled products, or split between both.',
    modeCash: '100% Cash Payout (₹)',
    modeBarter: 'Barter Product Swap',
    modeSplit: 'Split Cash + Barter',
    splitLabel: 'Share Allocated to Barter Product',
    barterProductLabel: 'Biofertilizer or Recycled Product',
    desiredQtyLabel: 'Product Quantity',
    formulaWasteEarned: 'Waste Amount Earned (Allocated)',
    formulaProductCost: 'Total Product Cost',
    formulaExtraDue: 'Net Extra Pay Due (Total − Waste Earned)',
    formulaReturnFarmer: 'Remaining Amount to Return to Farmer',
    sellerNameLabel: 'Household / Farmer Name',
    villageLabel: 'Village & Ward / Cluster',
    quoteTitle: 'Transparent Valuation & Price Check',
    quoteSubtitle: 'Review your live breakdown. Proceed only if you are satisfied with the valuation.',
    satisfactionPrompt: 'Are you satisfied with this valuation?',
    yesSatisfiedBtn: 'Yes, Satisfied — Confirm Deal',
    noCounterBtn: 'Not Satisfied — Counter / Hold',
    counterLabel: 'Your Expected Average Rate (₹ / kg)',
    saveCounterBtn: 'Save Counter-Offer',
    counterHint: 'Saves your quote as "Counter / On Hold" in your account and village ledger without locking a low price.',
    ledgerTitle: 'Live Village Valuation & Barter Ledger',
    ledgerSubtitle: 'Recent household confirmations, barter swaps, and counter-offers across connected clusters.',
    filterAll: 'All',
    filterConfirmed: 'Confirmed',
    filterCounter: 'Counter / Hold',
    thSeller: 'Seller & Village',
    thItems: 'Waste Mix',
    thWeight: 'Weight',
    thSettlement: 'Return Mode',
    thValue: 'Waste Value',
    thExtra: 'Extra Pay Due',
    thReturn: 'Return to Farmer',
    thStatus: 'Status',
    labTitle: 'SHG Value-Addition & Conversion Simulator',
    labSubtitle: 'See how raw rural waste is processed into biofertilizers and recycled products with mutual benefit for farmers, SHGs, and Prakrya.',
    pathwayLabel: 'Select Value-Addition Pathway',
    batchSizeLabel: 'Raw Waste Batch Size (kg)',
    barterAdvantageTitle: 'Mutual Benefit & Startup Sustainability',
    barterAdvantageCopy: 'Farmers get fair waste value and affordable local biofertilizers, SHGs get steady conversion work, and Prakrya earns a sustainable startup margin (10%) on finished biofertilizer/eco-product sales.',
    marketTitle: 'SHG Value-Added Products Marketplace',
    marketSubtitle: 'Choose your desired quantity and purchase with cash or combine with your waste barter balance.',
    catAll: 'All Products',
    catBio: 'Biofertilizers',
    catRecycled: 'Recycled & Fuel',
    ordersPageTitle: 'Orders & Local Dealer Tracking',
    ordersPageSubtitle: 'All placed orders appear here automatically with quantities, barter/cash settlement details, estimated delivery dates, and local dealer hub arrival.',
    cartDrawerTitle: 'Your Order Basket',
    cartTotalLabel: 'Basket Total',
    cartCreditLabel: 'Available Waste Barter Credit',
    cartNetPayLabel: 'Net Extra Pay Due (Total − Credit)',
    cartReturnLabel: 'Remaining Amount to Return to Farmer',
    checkoutBtn: 'Place Order',
    authModalTitle: 'Account Access',
    loginTab: 'Log In',
    signupTab: 'Create Account',
    loginIdLabel: 'Email or Mobile Number',
    passwordLabel: 'Password',
    loginSubmit: 'Log In',
    demoAccountsLabel: 'Quick Demo Profiles:',
    signupNameLabel: 'Full Name',
    signupRoleLabel: 'Role',
    signupEmailLabel: 'Email or Mobile',
    signupSubmit: 'Create Account',
    payModalTitle: 'Settlement & Payment',
    paySummaryLabel: 'Settlement Summary',
    payMethodLabel: 'Payment / Return Method'
  },
  te: {
    brandSub: 'గ్రామీణ వ్యర్థాల విలువ వృద్ధి',
    tabHome: 'హోమ్',
    tabSell: 'వ్యర్థాలు & మార్పిడి',
    tabLab: 'విలువ వృద్ధి ల్యాబ్',
    tabMarket: 'SHG మార్కెట్',
    tabOrders: 'ఆర్డర్లు',
    tabAccount: 'నా ఖాతా',
    cartBtn: 'బుట్ట',
    loginSignup: 'లాగిన్ / ఖాతా',
    heroEyebrow: 'ఇంటి & వ్యవసాయ వ్యర్థాల నుండి బయో-ఎరువులు & రీసైకిల్ ఉత్పత్తులు',
    heroTitle: 'గ్రామీణ వ్యర్థాలను న్యాయమైన నగదు, బయో-ఎరువులు లేదా రీసైకిల్ ఉత్పత్తులుగా మార్చండి.',
    heroDesc: 'ఊక (Husk), కొబ్బరి చిప్పలు (Coconut Shells), కొబ్బరి పీచు (Coconut Fiber) వంటి వేర్వేరు వ్యర్థాల కిలో ధరలను స్పష్టంగా చూడండి.',
    heroCtaPrimary: 'ధర లెక్కించండి',
    heroCtaSecondary: 'SHG ఉత్పత్తులు చూడండి',
    kpiWaste: 'నమోదైన వ్యర్థాలు',
    kpiWasteMeta: '9 గ్రామీణ వ్యర్థాల రకాలలో',
    kpiPayout: 'కుటుంబ విలువ',
    kpiPayoutMeta: 'నగదు + మార్పిడి విలువ',
    kpiBarter: 'మార్పిడి లావాదేవీలు',
    kpiBarterMeta: 'బయో-ఎరువులు & వస్తువులు',
    kpiCo2: 'CO₂e తగ్గింపు',
    kpiCo2Meta: 'దహనం & డంప్ నివారణ',
    howItWorksTitle: 'ప్రక్రియ ఎలా పనిచేస్తుంది',
    howItWorksSub: 'గ్రామీణ కుటుంబాలు, రైతులు మరియు స్వయం సహాయక సంఘాల కోసం సరళమైన దశలు.',
    step1Title: 'స్పష్టమైన ధర & సంతృప్తి',
    step1Desc: 'ఊక, కొబ్బరి చిప్పలు, కొబ్బరి పీచు వంటి వేర్వేరు రకాల బరువును 1 కిలో నుండి నమోదు చేయండి.',
    goSellBtn: 'వ్యర్థాలు & మార్పిడికి వెళ్లండి',
    step2Title: 'నగదు, మార్పిడి & విభజన',
    step2Desc: 'నగదు తీసుకోండి లేదా ఎరువులు/ఉత్పత్తులతో మార్చుకోండి.',
    goLabBtn: 'ల్యాబ్ చూడండి',
    step3Title: 'SHG మార్కెట్ & ఆర్డర్ ట్రాకింగ్',
    step3Desc: 'పరిమాణాన్ని ఎంచుకోండి, మీ క్రెడిట్ ఉపయోగించండి మరియు ఆర్డర్లు పేజీలో ట్రాక్ చేయండి.',
    goMarketBtn: 'మార్కెట్ చూడండి',
    streamsOverviewTitle: 'అందుబాటులో ఉన్న వ్యర్థాల రకాలు',
    streamsOverviewSub: '+15% బోనస్ ముందు వేర్వేరు రకాల కిలో ధరలు.',
    startCalculatingBtn: 'లెక్కించడం ప్రారంభించండి',
    footerCopy: 'న్యాయమైన వ్యర్థాల ధర, బయో-ఎరువుల మార్పిడి మరియు SHG విలువ వృద్ధి.',
    sellTitle: '1. వ్యర్థాల రకాలు & బరువు ఎంచుకోండి',
    sellSubtitle: 'ఊక, కొబ్బరి చిప్పలు, కొబ్బరి పీచు వంటి వేర్వేరు రకాలను 1 కిలో నుండి ఎంచుకోండి.',
    gradeStandard: 'సాధారణం',
    gradeSorted: 'వేరు చేసినది (+15%)',
    settlementTitle: '2. మీకు ఏ విధంగా విలువ కావాలి?',
    settlementSubtitle: 'నగదు తీసుకోండి, ఉత్పత్తులతో మార్చుకోండి లేదా రెండింటినీ కలపండి.',
    modeCash: '100% నగదు (₹)',
    modeBarter: 'వస్తు మార్పిడి',
    modeSplit: 'నగదు + మార్పిడి',
    splitLabel: 'మార్పిడికి కేటాయించిన వాటా',
    barterProductLabel: 'బయో-ఎరువు లేదా రీసైకిల్ ఉత్పత్తి',
    desiredQtyLabel: 'ఉత్పత్తి పరిమాణం',
    formulaWasteEarned: 'వ్యర్థాల ద్వారా వచ్చిన మొత్తం (₹)',
    formulaProductCost: 'మొత్తం ఉత్పత్తి ధర',
    formulaExtraDue: 'చెల్లించాల్సిన అదనపు మొత్తం',
    formulaReturnFarmer: 'రైతుకు తిరిగి ఇవ్వాల్సిన మిగిలిన మొత్తం',
    sellerNameLabel: 'రైతు / ఇంటి యజమాని పేరు',
    villageLabel: 'గ్రామం & వార్డు',
    quoteTitle: 'ధర వివరాలు & సంతృప్తి తనిఖీ',
    quoteSubtitle: 'ధర మీకు సంతృప్తికరంగా ఉంటేనే నిర్ధారించండి.',
    satisfactionPrompt: 'ఈ ధరకు మీరు సంతృప్తిగా ఉన్నారా?',
    yesSatisfiedBtn: 'అవును, సంతృప్తి — నిర్ధారించండి',
    noCounterBtn: 'సంతృప్తి లేదు — కౌంటర్ / నిలుపుదల',
    counterLabel: 'మీరు ఆశించే సగటు ధర (₹ / కిలో)',
    saveCounterBtn: 'కౌంటర్ ధర సేవ్ చేయండి',
    counterHint: 'తక్కువ ధరకు లాక్ చేయకుండా మీ అభ్యర్థనను సేవ్ చేస్తుంది.',
    ledgerTitle: 'గ్రామ వ్యర్థాలు & మార్పిడి రిజిస్టర్',
    ledgerSubtitle: 'ఇటీవలి నిర్ధారణలు, మార్పిడులు మరియు కౌంటర్ ధరలు.',
    filterAll: 'అన్నీ',
    filterConfirmed: 'నిర్ధారించినవి',
    filterCounter: 'కౌంటర్ / హోల్డ్',
    thSeller: 'విక్రేత & గ్రామం',
    thItems: 'వ్యర్థాల వివరాలు',
    thWeight: 'బరువు',
    thSettlement: 'విధానం',
    thValue: 'వ్యర్థ విలువ',
    thExtra: 'అదనపు చెల్లింపు',
    thReturn: 'రైతుకు వాపసు',
    thStatus: 'స్థితి',
    labTitle: 'SHG విలువ వృద్ధి సిమ్యులేటర్',
    labSubtitle: 'వ్యర్థాల నుండి బయో-ఎరువులు మరియు ఇతర ఉత్పత్తుల తయారీని చూడండి.',
    pathwayLabel: 'మార్పిడి విధానాన్ని ఎంచుకోండి',
    batchSizeLabel: 'ముడి వ్యర్థాల పరిమాణం (కిలో)',
    barterAdvantageTitle: 'ఉమ్మడి ప్రయోజనం & స్టార్టప్ స్థిరత్వం',
    barterAdvantageCopy: 'రైతులకు న్యాయమైన విలువ, SHGలకు పని మరియు ప్రక్రియ స్టార్టప్‌కు 10% మార్జిన్ ద్వారా అందరికీ లాభం కలుగుతుంది.',
    marketTitle: 'SHG ఉత్పత్తుల మార్కెట్',
    marketSubtitle: 'కావలసిన పరిమాణాన్ని ఎంచుకుని నగదు లేదా వ్యర్థాల క్రెడిట్‌తో కొనుగోలు చేయండి.',
    catAll: 'అన్నీ',
    catBio: 'బయో-ఎరువులు',
    catRecycled: 'రీసైకిల్ & ఇంధనం',
    ordersPageTitle: 'ఆర్డర్లు & లోకల్ డీలర్ ట్రాకింగ్',
    ordersPageSubtitle: 'మీ ఆర్డర్లు అన్నీ ఇక్కడ డెలివరీ తేదీ మరియు లోకల్ డీలర్ వివరాలతో కనిపిస్తాయి.',
    cartDrawerTitle: 'మీ ఆర్డర్ బుట్ట',
    cartTotalLabel: 'మొత్తం ధర',
    cartCreditLabel: 'అందుబాటులో ఉన్న వ్యర్థ క్రెడిట్',
    cartNetPayLabel: 'చెల్లించాల్సిన నికర మొత్తం',
    cartReturnLabel: 'రైతుకు తిరిగి ఇవ్వాల్సిన మిగిలిన మొత్తం',
    checkoutBtn: 'ఆర్డర్ చేయండి',
    authModalTitle: 'ఖాతా ప్రవేశం',
    loginTab: 'లాగిన్',
    signupTab: 'ఖాతా తెరవండి',
    loginIdLabel: 'ఈమెయిల్ లేదా మొబైల్ నంబర్',
    passwordLabel: 'పాస్‌వర్డ్',
    loginSubmit: 'లాగిన్ చేయండి',
    demoAccountsLabel: 'డెమో ఖాతాలు:',
    signupNameLabel: 'పూర్తి పేరు',
    signupRoleLabel: 'పాత్ర',
    signupEmailLabel: 'ఈమెయిల్ లేదా మొబైల్',
    signupSubmit: 'ఖాతా సృష్టించండి',
    payModalTitle: 'చెల్లింపు & సెటిల్‌మెంట్',
    paySummaryLabel: 'సెటిల్‌మెంట్ వివరాలు',
    payMethodLabel: 'చెల్లింపు / వాపసు విధానం'
  },
  hi: {
    brandSub: 'ग्रामीण अपशिष्ट मूल्य संवर्धन',
    tabHome: 'होम',
    tabSell: 'कचरा बिक्री व विनिमय',
    tabLab: 'मूल्य संवर्धन लैब',
    tabMarket: 'SHG बाज़ार',
    tabOrders: 'ऑर्डर',
    tabAccount: 'मेरा खाता',
    cartBtn: 'कार्ट',
    loginSignup: 'लॉगिन / साइन अप',
    heroEyebrow: 'घरेलू व कृषि कचरे से जैव-खाद व रीसायकल उत्पाद',
    heroTitle: 'ग्रामीण कचरे को उचित नकद, जैव-खाद या रीसायकल उत्पादों में बदलें।',
    heroDesc: 'भूसी (Husk), नारियल के खोल (Coconut Shells) और नारियल रेशा (Coconut Fiber) जैसे अलग-अलग कचरा मदों की दरें देखें।',
    heroCtaPrimary: 'दर जांचें व बेचें',
    heroCtaSecondary: 'SHG उत्पाद देखें',
    kpiWaste: 'दर्ज कचरा',
    kpiWasteMeta: '9 ग्रामीण श्रेणियों में',
    kpiPayout: 'परिवार को प्राप्त मूल्य',
    kpiPayoutMeta: 'नकद + विनिमय मूल्य',
    kpiBarter: 'विनिमय सौदे',
    kpiBarterMeta: 'जैव-खाद व इको-उत्पाद',
    kpiCo2: 'CO₂e बचाव',
    kpiCo2Meta: 'खुले में जलाने से बचाव',
    howItWorksTitle: 'प्रक्रिया कैसे काम करती है',
    howItWorksSub: 'ग्रामीण परिवारों, किसानों और स्वयं सहायता समूहों के लिए सरल चरण।',
    step1Title: 'पारदर्शी दर व संतुष्टि',
    step1Desc: 'भूसी, नारियल के खोल और नारियल रेशा जैसी अलग-अलग मदों का वज़न 1 किग्रा से दर्ज करें।',
    goSellBtn: 'बिक्री व विनिमय पर जाएं',
    step2Title: 'नकद, विनिमय व विभाजन',
    step2Desc: 'नकद लें या खाद/उत्पादों से बदलें।',
    goLabBtn: 'लैब खोलें',
    step3Title: 'SHG बाज़ार व ऑर्डर ट्रैकिंग',
    step3Desc: 'मात्रा चुनें, क्रेडिट का उपयोग करें और ऑर्डर पेज पर अपना ऑर्डर ट्रैक करें।',
    goMarketBtn: 'बाज़ार देखें',
    streamsOverviewTitle: 'समर्थित ग्रामीण कचरा मदें',
    streamsOverviewSub: '+15% बोनस से पहले प्रति किग्रा अलग-अलग दरें।',
    startCalculatingBtn: 'गणना शुरू करें',
    footerCopy: 'उचित कचरा मूल्यांकन, जैव-खाद व उत्पाद विनिमय और SHG मूल्य संवर्धन।',
    sellTitle: '1. कचरा मदें व मात्रा चुनें',
    sellSubtitle: 'भूसी, नारियल के खोल और नारियल रेशा जैसी अलग-अलग मदें 1 किग्रा से चुनें।',
    gradeStandard: 'सामान्य',
    gradeSorted: 'छँटा व सूखा (+15%)',
    settlementTitle: '2. वापसी का माध्यम चुनें',
    settlementSubtitle: 'नकद लें, उत्पादों से बदलें या दोनों का विकल्प चुनें।',
    modeCash: '100% नकद (₹)',
    modeBarter: 'उत्पाद विनिमय',
    modeSplit: 'नकद + विनिमय',
    splitLabel: 'विनिमय के लिए आवंटित हिस्सा',
    barterProductLabel: 'जैव-खाद या रीसायकल उत्पाद',
    desiredQtyLabel: 'उत्पाद मात्रा',
    formulaWasteEarned: 'कचरे से अर्जित राशि (₹)',
    formulaProductCost: 'कुल उत्पाद लागत',
    formulaExtraDue: 'अतिरिक्त देय राशि',
    formulaReturnFarmer: 'किसान को लौटाने योग्य शेष राशि',
    sellerNameLabel: 'किसान / परिवार का नाम',
    villageLabel: 'गाँव व वार्ड',
    quoteTitle: 'पारदर्शी मूल्यांकन व संतुष्टि जांच',
    quoteSubtitle: 'दर से संतुष्ट होने पर ही सौदा पक्का करें।',
    satisfactionPrompt: 'क्या आप इस कीमत से संतुष्ट हैं?',
    yesSatisfiedBtn: 'हाँ, संतुष्ट — सौदा पक्का करें',
    noCounterBtn: 'असंतुष्ट — काउंटर / होल्ड',
    counterLabel: 'आपकी अपेक्षित औसत दर (₹ / किग्रा)',
    saveCounterBtn: 'काउंटर ऑफर सेव करें',
    counterHint: 'कम दर पर लॉक किए बिना आपका प्रस्ताव दर्ज करता है।',
    ledgerTitle: 'लाइव ग्राम कचरा व विनिमय बही',
    ledgerSubtitle: 'हाल की पुष्टि, विनिमय और काउंटर प्रस्ताव।',
    filterAll: 'सभी',
    filterConfirmed: 'पुष्ट',
    filterCounter: 'काउंटर / होल्ड',
    thSeller: 'विक्रेता व गाँव',
    thItems: 'कचरा विवरण',
    thWeight: 'वज़न',
    thSettlement: 'माध्यम',
    thValue: 'कचरा मूल्य',
    thExtra: 'अतिरिक्त देय',
    thReturn: 'किसान को वापसी',
    thStatus: 'स्थिति',
    labTitle: 'SHG मूल्य संवर्धन सिम्युलेटर',
    labSubtitle: 'कचरे से जैव-खाद और अन्य उपयोगी उत्पाद बनने की प्रक्रिया देखें।',
    pathwayLabel: 'रूपांतरण प्रक्रिया चुनें',
    batchSizeLabel: 'कच्चे कचरे की मात्रा (किग्रा)',
    barterAdvantageTitle: 'पारस्परिक लाभ व स्टार्टअप मॉडल',
    barterAdvantageCopy: 'किसानों को उचित मूल्य, SHG को काम और Prakrya स्टार्टअप को 10% मार्जिन से सभी को लाभ मिलता है।',
    marketTitle: 'SHG उत्पाद बाज़ार',
    marketSubtitle: 'अपनी पसंद की मात्रा चुनें और नकद या कचरा विनिमय क्रेडिट से उत्पाद खरीदें।',
    catAll: 'सभी उत्पाद',
    catBio: 'जैव-खाद',
    catRecycled: 'रीसायकल व ईंधन',
    ordersPageTitle: 'ऑर्डर व लोकल डीलर ट्रैकिंग',
    ordersPageSubtitle: 'आपके सभी ऑर्डर यहाँ डिलीवरी तिथि और डीलर विवरण के साथ दिखेंगे।',
    cartDrawerTitle: 'आपकी कार्ट',
    cartTotalLabel: 'कुल राशि',
    cartCreditLabel: 'उपलब्ध कचरा क्रेडिट',
    cartNetPayLabel: 'शुद्ध अतिरिक्त देय',
    cartReturnLabel: 'किसान को लौटाने योग्य शेष राशि',
    checkoutBtn: 'ऑर्डर करें',
    authModalTitle: 'खाता लॉगिन / पंजीकरण',
    loginTab: 'लॉगिन',
    signupTab: 'नया खाता',
    loginIdLabel: 'ईमेल या मोबाइल नंबर',
    passwordLabel: 'पासवर्ड',
    loginSubmit: 'लॉगिन',
    demoAccountsLabel: 'डेमो प्रोफ़ाइल:',
    signupNameLabel: 'पूरा नाम',
    signupRoleLabel: 'भूमिका',
    signupEmailLabel: 'ईमेल या मोबाइल',
    signupSubmit: 'खाता बनाएं',
    payModalTitle: 'भुगतान व निपटान',
    paySummaryLabel: 'निपटान विवरण',
    payMethodLabel: 'भुगतान / वापसी माध्यम'
  }
};

const state = {
  lang: 'en',
  activeTab: 'home',
  grade: 'standard',
  selectedItems: {
    husk: { checked: true, kg: 10 },
    coconut_shells: { checked: false, kg: 8 },
    coconut_fiber: { checked: false, kg: 6 },
    crop_straw: { checked: false, kg: 10 },
    organic: { checked: true, kg: 15 },
    plastic: { checked: false, kg: 4 },
    paper: { checked: false, kg: 3 },
    metal: { checked: false, kg: 2 },
    mineral: { checked: false, kg: 10 }
  },
  settlementMode: 'barter',
  splitBarterPct: 60,
  barterProductId: 'vermi',
  barterQty: 1,
  counterOpen: false,
  counterRate: 14.0,
  ledgerFilter: 'all',
  marketCategory: 'all',
  marketQtys: {
    vermi: 1,
    slurry: 1,
    cocopeat: 1,
    briquette: 1,
    paver: 1,
    pulp: 1
  },
  cart: [],
  orders: [],
  selectedOrderId: null,
  currentUser: null,
  users: [...DEMO_USERS],
  ledger: [
    {
      id: 'L-101',
      userId: 'u-farmer',
      seller: 'Ramesh Naik',
      village: 'Pochampally, Ward 3',
      itemsSummary: 'Husk (10kg), Wet Kitchen & Cattle Dung (15kg)',
      totalKg: 25,
      mode: 'Barter Swap (1kg Vermicompost)',
      wasteValue: 170,
      extraPayDue: 0,
      returnToFarmer: 154,
      status: 'Confirmed'
    },
    {
      id: 'L-102',
      userId: 'u-shg',
      seller: 'Kavitha Reddy',
      village: 'Bhongir Cluster',
      itemsSummary: 'Coconut Shells (12kg)',
      totalKg: 12,
      mode: '100% Cash',
      wasteValue: 132,
      extraPayDue: 0,
      returnToFarmer: 0,
      status: 'Confirmed'
    },
    {
      id: 'L-103',
      userId: null,
      seller: 'Suresh Gowda',
      village: 'Yadadri, Ward 1',
      itemsSummary: 'Coconut Fiber (20kg)',
      totalKg: 20,
      mode: 'Counter @ ₹12/kg',
      wasteValue: 240,
      extraPayDue: 0,
      returnToFarmer: 0,
      status: 'Counter / Hold'
    }
  ]
};

let pendingPayment = null;

function formatINR(val) {
  return '₹' + Number(val || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function normalizeQty(val) {
  const num = Math.floor(Number(val));
  return Number.isFinite(num) && num >= 1 ? num : 1;
}

function getGradeMultiplier() {
  return state.grade === 'sorted' ? 1.15 : 1.0;
}

function getEffectiveRate(stream) {
  return Number((stream.baseRate * getGradeMultiplier()).toFixed(2));
}

function computeWasteTotals() {
  const mult = getGradeMultiplier();
  let totalKg = 0;
  let totalValue = 0;
  let totalCo2 = 0;
  const breakdown = [];

  WASTE_STREAMS.forEach((stream) => {
    const entry = state.selectedItems[stream.id];
    if (entry && entry.checked) {
      const kg = Math.max(1, Number(entry.kg) || 1);
      const rate = Number((stream.baseRate * mult).toFixed(2));
      const amt = Number((kg * rate).toFixed(2));
      totalKg += kg;
      totalValue = Number((totalValue + amt).toFixed(2));
      totalCo2 += kg * stream.co2PerKg;
      breakdown.push({ name: stream.name, kg, rate, amt });
    }
  });

  return { totalKg, totalValue, totalCo2, breakdown };
}

function computeBarterMath(wasteTotalValue) {
  const product = BARTER_PRODUCTS.find((p) => p.id === state.barterProductId) || BARTER_PRODUCTS[0];
  const qty = normalizeQty(state.barterQty);
  state.barterQty = qty;
  const totalProductCost = Number((qty * product.price).toFixed(2));

  let allocatedWasteValue = 0;
  if (state.settlementMode === 'barter') {
    allocatedWasteValue = wasteTotalValue;
  } else if (state.settlementMode === 'split') {
    allocatedWasteValue = Number(((wasteTotalValue * state.splitBarterPct) / 100).toFixed(2));
  }

  const netExtraPayDue = Math.max(0, Number((totalProductCost - allocatedWasteValue).toFixed(2)));
  const returnToFarmer = Math.max(0, Number((allocatedWasteValue - totalProductCost).toFixed(2)));
  const cashPortionFromSplit =
    state.settlementMode === 'split'
      ? Number((wasteTotalValue - allocatedWasteValue).toFixed(2))
      : 0;

  return {
    product,
    qty,
    totalProductCost,
    allocatedWasteValue,
    netExtraPayDue,
    returnToFarmer,
    cashPortionFromSplit
  };
}

function applyTranslations() {
  const dict = I18N[state.lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

function renderKPIs() {
  const baseKg = 1480;
  const baseVal = 19640;
  const baseBarter = 34;
  const baseCo2 = 2.18;

  const addedKg = state.ledger.slice(3).reduce((acc, r) => acc + (r.totalKg || 0), 0);
  const addedVal = state.ledger.slice(3).reduce((acc, r) => acc + (r.wasteValue || 0), 0);
  const addedBarter = state.ledger.slice(3).filter((r) => r.mode.includes('Barter') || r.mode.includes('Split')).length;
  const addedCo2 = addedKg * 0.0015;

  document.getElementById('kpiTotalKg').textContent = `${(baseKg + addedKg).toLocaleString('en-IN')} kg`;
  document.getElementById('kpiTotalValue').textContent = `₹${Math.round(baseVal + addedVal).toLocaleString('en-IN')}`;
  document.getElementById('kpiBarterCount').textContent = String(baseBarter + addedBarter);
  document.getElementById('kpiCo2Saved').textContent = `${(baseCo2 + addedCo2).toFixed(2)} t`;
}

function renderHomeStreams() {
  const grid = document.getElementById('homeStreamPreview');
  if (!grid) return;
  grid.innerHTML = '';

  WASTE_STREAMS.forEach((s) => {
    const item = document.createElement('div');
    item.className = 'stream-preview-card';
    item.innerHTML = `
      <div>
        <div class="cat-name">${s.name}</div>
        <div class="cat-sub">${s.sub}</div>
      </div>
      <div class="cat-rate">₹${s.baseRate}/kg</div>
    `;
    grid.appendChild(item);
  });
}

function renderWasteCategories() {
  const container = document.getElementById('wasteCategoryList');
  container.innerHTML = '';

  WASTE_STREAMS.forEach((stream) => {
    const entry = state.selectedItems[stream.id];
    const rate = getEffectiveRate(stream);

    const row = document.createElement('div');
    row.className = `cat-item ${entry.checked ? 'selected' : ''}`;
    row.innerHTML = `
      <label class="cat-check-label">
        <input type="checkbox" ${entry.checked ? 'checked' : ''} data-stream-check="${stream.id}" />
        <div>
          <div class="cat-name">${stream.name}</div>
          <div class="cat-sub">${stream.sub}</div>
        </div>
      </label>
      <div class="cat-rate">₹${rate.toFixed(2)} / kg</div>
      <div class="cat-kg-wrap">
        <input type="number" class="cat-kg-input" min="1" step="1" value="${entry.kg}" data-stream-kg="${stream.id}" ${!entry.checked ? 'disabled' : ''} />
        <span class="muted small-note">kg</span>
      </div>
    `;
    container.appendChild(row);
  });

  container.querySelectorAll('[data-stream-check]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      const id = e.target.dataset.streamCheck;
      state.selectedItems[id].checked = e.target.checked;
      renderAll();
    });
  });

  container.querySelectorAll('[data-stream-kg]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const id = e.target.dataset.streamKg;
      state.selectedItems[id].kg = Math.max(1, Number(e.target.value) || 1);
      renderQuoteAndBarter(false);
      renderKPIs();
    });
  });
}

function renderBarterProductSelect() {
  const sel = document.getElementById('barterProductSelect');
  const prevVal = state.barterProductId;
  sel.innerHTML = '';
  BARTER_PRODUCTS.forEach((prod) => {
    const opt = document.createElement('option');
    opt.value = prod.id;
    opt.textContent = `${prod.name} (₹${prod.price} / ${prod.unit})`;
    sel.appendChild(opt);
  });
  sel.value = prevVal;
}

function renderQuoteAndBarter(rebuildList = true) {
  if (rebuildList) {
    renderWasteCategories();
  }

  const { totalKg, totalValue, breakdown } = computeWasteTotals();
  const breakdownEl = document.getElementById('quoteBreakdown');
  breakdownEl.innerHTML = '';

  if (breakdown.length === 0) {
    breakdownEl.innerHTML = `<div class="muted small-note">Select at least one waste item to calculate value.</div>`;
  } else {
    breakdown.forEach((b) => {
      const div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = `<span>${b.name} (${b.kg} kg × ₹${b.rate.toFixed(2)})</span><strong>${formatINR(b.amt)}</strong>`;
      breakdownEl.appendChild(div);
    });
  }

  const totalDiv = document.createElement('div');
  totalDiv.className = 'breakdown-total';
  totalDiv.innerHTML = `<span>Total Waste Value (${totalKg} kg)</span><span>${formatINR(totalValue)}</span>`;
  breakdownEl.appendChild(totalDiv);

  const barterBox = document.getElementById('barterControls');
  const splitRow = document.getElementById('splitRatioRow');
  const showBarter = state.settlementMode === 'barter' || state.settlementMode === 'split';
  barterBox.classList.toggle('hidden', !showBarter);
  splitRow.classList.toggle('hidden', state.settlementMode !== 'split');

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.settlementMode);
  });

  if (showBarter) {
    const math = computeBarterMath(totalValue);
    const qtyInp = document.getElementById('barterQtyInput');
    if (qtyInp && document.activeElement !== qtyInp) {
      qtyInp.value = String(math.qty);
    }
    document.getElementById('splitBarterPctLabel').textContent = `${state.splitBarterPct}%`;
    document.getElementById('barterUnitLabel').textContent = math.product.unit;
    document.getElementById('formulaWasteEarnedVal').textContent = formatINR(math.allocatedWasteValue);
    document.getElementById('formulaProductCostVal').textContent = formatINR(math.totalProductCost);
    document.getElementById('formulaExtraDueVal').textContent = formatINR(math.netExtraPayDue);
    document.getElementById('formulaReturnFarmerVal').textContent = formatINR(math.returnToFarmer);

    const noteEl = document.getElementById('formulaStatusNote');
    if (math.netExtraPayDue > 0) {
      noteEl.textContent = `Extra amount to pay = ${formatINR(math.totalProductCost)} − ${formatINR(math.allocatedWasteValue)} = ${formatINR(math.netExtraPayDue)}.`;
    } else if (math.returnToFarmer > 0) {
      noteEl.textContent = `Purchase is less than waste earned: return ${formatINR(math.returnToFarmer)} (${formatINR(math.allocatedWasteValue)} − ${formatINR(math.totalProductCost)}) to the farmer.`;
    } else {
      noteEl.textContent = `Exact match with your allocated waste value. ₹0.00 extra pay and ₹0.00 return balance.`;
    }
  }

  document.getElementById('counterBox').classList.toggle('hidden', !state.counterOpen);
  renderCart();
}

function renderLedger() {
  const tbody = document.getElementById('ledgerTableBody');
  tbody.innerHTML = '';

  const filtered = state.ledger.filter((row) => {
    if (state.ledgerFilter === 'all') return true;
    return row.status === state.ledgerFilter;
  });

  filtered.forEach((row) => {
    const tr = document.createElement('tr');
    const badgeClass = row.status === 'Confirmed' ? 'status-confirmed' : 'status-hold';
    const retVal = Number(row.returnToFarmer || 0);
    tr.innerHTML = `
      <td><strong>${row.seller}</strong><br /><span class="muted small-note">${row.village}</span></td>
      <td>${row.itemsSummary}</td>
      <td>${row.totalKg} kg</td>
      <td>${row.mode}</td>
      <td><strong>${formatINR(row.wasteValue)}</strong></td>
      <td>${row.extraPayDue > 0 ? `<strong>${formatINR(row.extraPayDue)}</strong>` : '₹0.00'}</td>
      <td>${retVal > 0 ? `<strong style="color:var(--accent);">${formatINR(retVal)}</strong>` : '₹0.00'}</td>
      <td><span class="status-badge ${badgeClass}">${row.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderLab() {
  const sel = document.getElementById('pathwaySelect');
  if (sel.options.length === 0) {
    PATHWAYS.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.title;
      sel.appendChild(opt);
    });
  }

  const pathway = PATHWAYS.find((p) => p.id === sel.value) || PATHWAYS[0];
  const batchKg = Number(document.getElementById('batchKgRange').value) || 100;
  document.getElementById('batchKgDisplay').textContent = `${batchKg} kg`;

  const outputUnits = Math.max(1, Math.floor(batchKg * pathway.yieldRatio));
  const grossOutputValue = Number((outputUnits * pathway.outputPricePerUnit).toFixed(2));
  const processingCost = Number((batchKg * pathway.processingCostPerKg).toFixed(2));
  const prakryaMargin = Number((grossOutputValue * 0.10).toFixed(2));
  const netValueAdded = Number((grossOutputValue - processingCost - prakryaMargin).toFixed(2));

  document.getElementById('pathwayOutput').innerHTML = `
    <div class="product-tag">Conversion Pathway</div>
    <h3 style="margin:4px 0 8px;">${pathway.title}</h3>
    <p class="muted small-note" style="margin:0 0 12px;">
      Input: ${pathway.inputSummary} (${batchKg} kg) · Estimated output: <strong>${outputUnits} ${pathway.unit}</strong> of ${pathway.outputProduct} · Processing cost: <strong>${formatINR(processingCost)}</strong> · Prakrya margin (10%): <strong>${formatINR(prakryaMargin)}</strong>.
    </p>
    <div class="lab-metrics">
      <div class="lab-stat">
        <div class="kpi-label">Estimated Output</div>
        <div class="kpi-value">${outputUnits} ${pathway.unit}</div>
      </div>
      <div class="lab-stat">
        <div class="kpi-label">Output Value</div>
        <div class="kpi-value">${formatINR(grossOutputValue)}</div>
      </div>
      <div class="lab-stat">
        <div class="kpi-label">Net Value After Cost &amp; Margin</div>
        <div class="kpi-value" style="color:var(--primary);">${formatINR(netValueAdded)}</div>
      </div>
    </div>
    <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary btn-sm" data-go-tab="sell">Use in Barter / Valuation</button>
      <button type="button" class="btn btn-outline btn-sm" data-go-tab="market">View in SHG Marketplace</button>
    </div>
  `;

  document.getElementById('pathwayOutput').querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });
}

function addProductToCart(productId, qty = 1, fromBarter = false) {
  const prod = BARTER_PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;
  const cleanQty = normalizeQty(qty);

  if (fromBarter) {
    const existingBarter = state.cart.find((c) => c.fromBarter);
    if (existingBarter) {
      existingBarter.id = prod.id;
      existingBarter.qty = cleanQty;
    } else {
      state.cart.unshift({ id: prod.id, qty: cleanQty, fromBarter: true });
    }
  } else {
    const existing = state.cart.find((c) => c.id === prod.id && !c.fromBarter);
    if (!existing) {
      state.cart.push({ id: prod.id, qty: cleanQty, fromBarter: false });
    } else {
      existing.qty = normalizeQty(existing.qty + cleanQty);
    }
  }

  const fb = document.getElementById('cartFeedback');
  if (fb) {
    fb.textContent = '';
    fb.classList.add('hidden');
  }

  renderCart();
}

function renderMarketplace() {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  const list = BARTER_PRODUCTS.filter((p) => {
    if (state.marketCategory === 'all') return true;
    return p.category === state.marketCategory;
  });

  list.forEach((prod) => {
    const currentQty = normalizeQty(state.marketQtys[prod.id] || 1);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div>
        <div class="product-tag">${prod.category === 'biofertilizer' ? 'Biofertilizer / Soil Input' : 'Recycled / Eco-Product'}</div>
        <h3 class="product-title">${prod.name}</h3>
        <p class="muted small-note" style="margin:0;">${prod.desc}</p>
      </div>
      <div>
        <div class="product-price" style="margin-bottom:8px;">₹${prod.price} <span class="muted small-note" style="font-weight:500;">/ ${prod.unit}</span></div>
        <div style="display:flex;gap:8px;align-items:center;">
          <input type="number" class="input" style="width:92px;padding:6px 8px;" min="1" step="1" value="${currentQty}" data-market-qty="${prod.id}" aria-label="Quantity for ${prod.name}" />
          <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-add-cart="${prod.id}">Add to Basket</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('[data-market-qty]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const id = e.target.dataset.marketQty;
      state.marketQtys[id] = normalizeQty(e.target.value);
    });
  });

  grid.querySelectorAll('[data-add-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addCart;
      const qty = normalizeQty(state.marketQtys[id] || 1);
      addProductToCart(id, qty, false);
      openCartDrawer();
    });
  });
}

function getAvailableCredit() {
  const { totalValue } = computeWasteTotals();
  let barterAllocated = 0;

  if (totalValue > 0 && state.settlementMode === 'barter') {
    barterAllocated = totalValue;
  } else if (totalValue > 0 && state.settlementMode === 'split') {
    barterAllocated = Number(((totalValue * state.splitBarterPct) / 100).toFixed(2));
  }

  const userCredit = state.currentUser ? Number(state.currentUser.barterCredit || 0) : 0;
  return Number((barterAllocated + userCredit).toFixed(2));
}

function getLocalDealerInfo() {
  const villageInput = document.getElementById('sellerVillageInput');
  const clusterName =
    (villageInput && villageInput.value.trim()) ||
    (state.currentUser && state.currentUser.village) ||
    'Gram Panchayat Cluster';

  return {
    dealerName: `${clusterName} SHG & Agro Dealer Hub`,
    windowLabel: 'Arrives at Local Dealer in 2 days (Morning Dispatch)'
  };
}

function getEstimatedDeliveryDate(daysToAdd = 2) {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysToAdd);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function renderCart() {
  const listEl = document.getElementById('cartItemsList');
  const totalQty = state.cart.reduce((s, item) => s + normalizeQty(item.qty), 0);
  document.getElementById('cartCount').textContent = String(totalQty);

  if (state.cart.length === 0) {
    listEl.innerHTML = `<p class="muted small-note">Your basket is empty. Add items from the SHG Marketplace or barter selection.</p>`;
  } else {
    listEl.innerHTML = '';
    state.cart.forEach((item, index) => {
      const prod = BARTER_PRODUCTS.find((p) => p.id === item.id);
      if (!prod) return;
      const qty = normalizeQty(item.qty);
      const lineTotal = Number((qty * prod.price).toFixed(2));

      const card = document.createElement('div');
      card.className = 'cart-item-card';
      card.innerHTML = `
        <div class="cart-item-top">
          <div>
            <div class="cart-item-title">${prod.name}</div>
            <div class="cart-item-meta">₹${prod.price.toFixed(2)} per ${prod.unit}${item.fromBarter ? ' · Barter Selection' : ''}</div>
          </div>
          <button type="button" class="btn btn-outline btn-xs" data-remove-idx="${index}" aria-label="Remove item">✕</button>
        </div>
        <div class="cart-item-bottom">
          <div style="display:flex;align-items:center;gap:6px;">
            <button type="button" class="btn btn-outline btn-xs" data-qty-dec="${index}">−</button>
            <input type="number" class="input" style="width:78px;padding:4px 6px;text-align:center;" min="1" step="1" value="${qty}" data-qty-input="${index}" />
            <button type="button" class="btn btn-outline btn-xs" data-qty-inc="${index}">+</button>
            <span class="muted small-note">${prod.unit}</span>
          </div>
          <strong>${formatINR(lineTotal)}</strong>
        </div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeIdx);
        state.cart.splice(idx, 1);
        renderCart();
      });
    });

    listEl.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qtyDec);
        if (state.cart[idx]) {
          state.cart[idx].qty = Math.max(1, normalizeQty(state.cart[idx].qty) - 1);
          renderCart();
        }
      });
    });

    listEl.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qtyInc);
        if (state.cart[idx]) {
          state.cart[idx].qty = normalizeQty(state.cart[idx].qty) + 1;
          renderCart();
        }
      });
    });

    listEl.querySelectorAll('[data-qty-input]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const idx = Number(e.target.dataset.qtyInput);
        if (state.cart[idx]) {
          state.cart[idx].qty = normalizeQty(e.target.value);
          renderCart();
        }
      });
    });
  }

  const basketTotal = state.cart.reduce((sum, item) => {
    const prod = BARTER_PRODUCTS.find((p) => p.id === item.id);
    const qty = normalizeQty(item.qty);
    return sum + (prod ? prod.price * qty : 0);
  }, 0);
  const credit = getAvailableCredit();
  const appliedCredit = Math.min(credit, basketTotal);
  const netDue = Math.max(0, Number((basketTotal - credit).toFixed(2)));
  const returnToFarmer = Math.max(0, Number((credit - basketTotal).toFixed(2)));

  document.getElementById('cartTotalVal').textContent = formatINR(basketTotal);
  document.getElementById('cartCreditVal').textContent = `-${formatINR(appliedCredit)}`;
  document.getElementById('cartNetDueVal').textContent = formatINR(netDue);
  document.getElementById('cartReturnDueVal').textContent = formatINR(returnToFarmer);
}

function openCartDrawer() {
  document.getElementById('cartDrawerBackdrop').classList.remove('hidden');
  document.getElementById('cartDrawer').classList.remove('hidden');
}

function closeCartDrawer() {
  document.getElementById('cartDrawerBackdrop').classList.add('hidden');
  document.getElementById('cartDrawer').classList.add('hidden');
}

function openOrderTracker(orderId) {
  state.selectedOrderId = orderId;
  renderOrdersPage();
  renderAuthUI();
}

function renderOrderTrackerPanel() {
  const orders = state.orders || [];
  if (orders.length === 0) {
    return `
      <div style="text-align:center;padding:24px 12px;">
        <p class="muted" style="margin:0 0 12px;">No orders placed yet. Add products from Sell &amp; Barter or SHG Marketplace and click Place Order to track them here.</p>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" data-go-tab="sell">Go to Sell &amp; Barter</button>
          <button type="button" class="btn btn-outline btn-sm" data-go-tab="market">Browse SHG Marketplace</button>
        </div>
      </div>
    `;
  }

  const activeOrder = orders.find((o) => o.id === state.selectedOrderId) || orders[0];
  const estDate = activeOrder.estDeliveryDate || getEstimatedDeliveryDate(2);
  const dealerName = activeOrder.dealerName || getLocalDealerInfo().dealerName;
  const itemsText =
    Array.isArray(activeOrder.items) && activeOrder.items.length > 0
      ? activeOrder.items.join(', ')
      : 'SHG Value-Added Order';

  return `
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
      ${orders
        .map(
          (ord) => `
          <button
            type="button"
            class="btn ${ord.id === activeOrder.id ? 'btn-primary' : 'btn-outline'} btn-xs"
            data-track-order="${ord.id}"
          >
            ${ord.title || `${ord.id} · ${ord.partyName}`}
          </button>
        `
        )
        .join('')}
    </div>

    <div class="order-tracker-card">
      <div class="tracking-head">
        <div>
          <div class="product-tag">Live Order &amp; Local Dealer Tracking</div>
          <h4 style="margin:2px 0;">
            <button type="button" class="order-link-btn" data-track-order="${activeOrder.id}">
              ${activeOrder.title || `${activeOrder.id} (${activeOrder.partyName})`}
            </button>
          </h4>
        </div>
        <span class="status-badge status-confirmed">${activeOrder.status || 'Dispatched to Local Dealer'}</span>
      </div>

      <div class="small-note" style="margin-top:8px;">
        <strong>Customer / Farmer:</strong> ${activeOrder.partyName}<br />
        <strong>Items &amp; Quantities:</strong> ${itemsText}<br />
        <strong>Order Total:</strong> ${formatINR(activeOrder.basketTotal)} ·
        <strong>Barter Credit Applied:</strong> ${formatINR(activeOrder.usedCredit)} ·
        <strong>Extra Paid:</strong> ${formatINR(activeOrder.netDue)} ·
        <strong>Returned to Farmer:</strong> ${formatINR(activeOrder.returnToFarmer)}<br />
        <strong>Estimated Delivery Date:</strong> ${estDate}<br />
        <strong>Local Dealer / Collection Hub:</strong> ${dealerName}
      </div>

      <div class="tracking-steps">
        <div class="tracking-step done">
          <span>1. Order &amp; Settlement Verified</span>
          <span>Completed</span>
        </div>
        <div class="tracking-step active">
          <span>2. Dispatched from SHG Hub</span>
          <span>In Transit</span>
        </div>
        <div class="tracking-step">
          <span>3. Arrives at ${dealerName}</span>
          <span>${estDate}</span>
        </div>
      </div>
    </div>

    <div class="table-wrap" style="margin-top:16px;">
      <table class="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer / Farmer</th>
            <th>Items &amp; Qty</th>
            <th>Total</th>
            <th>Credit Used</th>
            <th>Extra Paid / Returned</th>
            <th>Local Dealer &amp; ETA</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${orders
            .map(
              (ord) => `
            <tr>
              <td><button type="button" class="order-link-btn" data-track-order="${ord.id}">${ord.id}</button></td>
              <td>${ord.partyName}</td>
              <td>${(ord.items || []).join(', ')}</td>
              <td><strong>${formatINR(ord.basketTotal)}</strong></td>
              <td>${formatINR(ord.usedCredit)}</td>
              <td>${
                ord.netDue > 0
                  ? `Paid ${formatINR(ord.netDue)}`
                  : ord.returnToFarmer > 0
                    ? `Returned ${formatINR(ord.returnToFarmer)}`
                    : '₹0.00 (Exact)'
              }</td>
              <td>${ord.dealerName}<br /><span class="muted small-note">ETA: ${ord.estDeliveryDate}</span></td>
              <td><span class="status-badge status-confirmed">${ord.status}</span></td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderOrdersPage() {
  const badge = document.getElementById('ordersTabCount');
  if (badge) {
    badge.textContent = String((state.orders || []).length);
  }

  const container = document.getElementById('ordersPageContainer');
  if (!container) return;
  container.innerHTML = renderOrderTrackerPanel();

  container.querySelectorAll('[data-track-order]').forEach((btn) => {
    btn.addEventListener('click', () => openOrderTracker(btn.dataset.trackOrder));
  });

  container.querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });
}

function renderAuthUI() {
  const label = document.getElementById('authHeaderLabel');
  if (state.currentUser) {
    label.textContent = `${state.currentUser.name.split(' ')[0]} · ${formatINR(state.currentUser.barterCredit)}`;
  } else {
    label.textContent = (I18N[state.lang] || I18N.en).loginSignup;
  }

  const accContainer = document.getElementById('accountViewContainer');
  if (!state.currentUser) {
    accContainer.innerHTML = `
      <div class="card" style="text-align:center;padding:32px;margin-bottom:18px;">
        <h2 style="margin:0 0 8px;">Sign In to Track Your Waste, Barter &amp; Orders</h2>
        <p class="muted" style="max-width:480px;margin:0 auto 18px;">Log in or create an account to save counter-offers, accumulate barter credit, and click any order name to track local dealer delivery.</p>
        <button type="button" class="btn btn-primary" id="openAuthFromAccountBtn">Log In / Create Account</button>
      </div>
      <div class="card">
        <h3 style="margin:0 0 10px;">Orders &amp; Local Dealer Tracking (Click Order Name)</h3>
        <div id="orderTrackerContainer">${renderOrderTrackerPanel()}</div>
      </div>
    `;
    document.getElementById('openAuthFromAccountBtn').addEventListener('click', openAuthModal);
    accContainer.querySelectorAll('[data-track-order]').forEach((btn) => {
      btn.addEventListener('click', () => openOrderTracker(btn.dataset.trackOrder));
    });
    accContainer.querySelectorAll('[data-go-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
    });
    return;
  }

  const u = state.currentUser;
  const userEntries = state.ledger.filter((r) => r.userId === u.id);
  accContainer.innerHTML = `
    <div class="card account-header-card">
      <div>
        <div class="product-tag">${u.role} · ${u.village}</div>
        <h2 style="margin:4px 0;">${u.name}</h2>
        <div class="muted small-note">${u.email} · Barter Credit Balance: <strong>${formatINR(u.barterCredit)}</strong></div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="logoutBtn">Log Out</button>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h3 style="margin:0 0 10px;">Your Orders &amp; Local Dealer Tracking (Click Order Name)</h3>
      <div id="orderTrackerContainer">${renderOrderTrackerPanel()}</div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 12px;">Your Recorded Deals &amp; Quotes</h3>
      ${userEntries.length === 0 ? `<p class="muted small-note">No entries yet under this account.</p>` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Waste Mix</th>
                <th>Return Mode</th>
                <th>Waste Value</th>
                <th>Extra Pay Due</th>
                <th>Return to Farmer</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${userEntries.map((r) => `
                <tr>
                  <td>${r.id}</td>
                  <td>${r.itemsSummary} (${r.totalKg} kg)</td>
                  <td>${r.mode}</td>
                  <td>${formatINR(r.wasteValue)}</td>
                  <td>${formatINR(r.extraPayDue)}</td>
                  <td>${formatINR(r.returnToFarmer || 0)}</td>
                  <td><span class="status-badge ${r.status === 'Confirmed' ? 'status-confirmed' : 'status-hold'}">${r.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;

  document.getElementById('logoutBtn').addEventListener('click', () => {
    state.currentUser = null;
    renderAll();
  });

  accContainer.querySelectorAll('[data-track-order]').forEach((btn) => {
    btn.addEventListener('click', () => openOrderTracker(btn.dataset.trackOrder));
  });

  accContainer.querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });
}

function openAuthModal() {
  document.getElementById('authErrorMsg').classList.add('hidden');
  document.getElementById('authModalBackdrop').classList.remove('hidden');
}

function closeAuthModal() {
  document.getElementById('authModalBackdrop').classList.add('hidden');
}

function openPaymentModal(details) {
  pendingPayment = details;
  const box = document.getElementById('paySummaryBox');
  const btn = document.getElementById('payConfirmBtn');

  if (details.extraPayDue > 0) {
    box.innerHTML = `
      <div class="formula-row"><span>Party</span><strong>${details.partyName}</strong></div>
      <div class="formula-row formula-highlight"><span>Farmer / Buyer Needs to Pay</span><strong>${formatINR(details.extraPayDue)}</strong></div>
    `;
    btn.textContent = `Pay ${formatINR(details.extraPayDue)}`;
  } else if (details.returnToFarmer > 0) {
    box.innerHTML = `
      <div class="formula-row"><span>Farmer</span><strong>${details.partyName}</strong></div>
      <div class="formula-row formula-return"><span>Remaining Amount to Return to Farmer</span><strong>${formatINR(details.returnToFarmer)}</strong></div>
    `;
    btn.textContent = `Return ${formatINR(details.returnToFarmer)} to Farmer`;
  } else {
    box.innerHTML = `
      <div class="formula-row"><span>Party</span><strong>${details.partyName}</strong></div>
      <div class="formula-row"><span>Balance</span><strong>₹0.00 (Exact Match)</strong></div>
    `;
    btn.textContent = 'Confirm Deal';
  }

  document.getElementById('payModalBackdrop').classList.remove('hidden');
}

function closePaymentModal() {
  pendingPayment = null;
  document.getElementById('payModalBackdrop').classList.add('hidden');
}

function showFeedback(msg) {
  const el = document.getElementById('dealFeedback');
  el.textContent = msg;
  el.classList.remove('hidden');
}

function submitDeal(statusType) {
  const { totalKg, totalValue, breakdown } = computeWasteTotals();
  if (breakdown.length === 0) {
    showFeedback('Please select at least one waste item first.');
    return;
  }

  const sellerName =
    document.getElementById('sellerNameInput').value.trim() ||
    (state.currentUser ? state.currentUser.name : 'Village Seller');
  const village =
    document.getElementById('sellerVillageInput').value.trim() ||
    (state.currentUser ? state.currentUser.village : 'Gram Panchayat Cluster');

  const itemsSummary = breakdown.map((b) => `${b.name} (${b.kg}kg)`).join(', ');
  let modeLabel = '100% Cash';
  let finalValue = totalValue;
  let extraPayDue = 0;
  let returnToFarmer = 0;

  if (statusType === 'Counter / Hold') {
    const cRate = Math.max(1, Number(document.getElementById('counterRateInput').value) || 10);
    finalValue = Number((totalKg * cRate).toFixed(2));
    modeLabel = `Counter @ ₹${cRate.toFixed(2)}/kg`;
  } else if (state.settlementMode === 'barter' || state.settlementMode === 'split') {
    const math = computeBarterMath(totalValue);
    extraPayDue = math.netExtraPayDue;
    returnToFarmer = math.returnToFarmer;
    modeLabel =
      state.settlementMode === 'barter'
        ? `Barter (${math.qty} ${math.product.unit} ${math.product.name.split(' ').slice(-1)[0]})`
        : `Split ${state.splitBarterPct}% Barter + Cash`;
  }

  const finalizeRecord = (settlementNote) => {
    if (statusType === 'Confirmed' && state.currentUser && state.settlementMode === 'cash') {
      state.currentUser.barterCredit = Number((state.currentUser.barterCredit + totalValue * 0.25).toFixed(2));
    }

    state.ledger.unshift({
      id: 'L-' + Math.floor(104 + Math.random() * 890),
      userId: state.currentUser ? state.currentUser.id : null,
      seller: sellerName,
      village,
      itemsSummary,
      totalKg,
      mode: returnToFarmer > 0 ? `${modeLabel} · Return ${formatINR(returnToFarmer)}` : modeLabel,
      wasteValue: finalValue,
      extraPayDue,
      returnToFarmer,
      status: statusType
    });

    if (statusType === 'Confirmed') {
      showFeedback(
        settlementNote ||
          (extraPayDue > 0
            ? `Confirmed! Waste value ${formatINR(finalValue)} applied. Net extra pay due: ${formatINR(extraPayDue)}.`
            : returnToFarmer > 0
              ? `Confirmed! Remaining ${formatINR(returnToFarmer)} returned to ${sellerName}.`
              : `Confirmed! Deal recorded with ${formatINR(finalValue)} waste value.`)
      );
    } else {
      showFeedback(`Saved as Counter / Hold at ${formatINR(finalValue)}. No low price was locked.`);
    }

    renderLedger();
    renderKPIs();
    renderAuthUI();
    renderCart();
  };

  if (statusType === 'Confirmed') {
    openPaymentModal({
      partyName: sellerName,
      extraPayDue,
      returnToFarmer,
      onComplete: finalizeRecord
    });
  } else {
    finalizeRecord();
  }
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
  if (tabName === 'orders') {
    renderOrdersPage();
  } else if (tabName === 'account') {
    renderAuthUI();
  } else if (tabName === 'market') {
    renderMarketplace();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-nav-home]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('home');
    });
  });

  document.querySelectorAll('[data-go-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });

  document.getElementById('heroStartSellBtn').addEventListener('click', () => switchTab('sell'));
  document.getElementById('heroOpenMarketBtn').addEventListener('click', () => switchTab('market'));

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      applyTranslations();
      renderAuthUI();
    });
  });

  document.querySelectorAll('.grade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.grade = btn.dataset.grade;
      document.querySelectorAll('.grade-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderQuoteAndBarter(true);
    });
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settlementMode = btn.dataset.mode;
      renderQuoteAndBarter(false);
    });
  });

  document.getElementById('splitBarterRange').addEventListener('input', (e) => {
    state.splitBarterPct = Number(e.target.value);
    renderQuoteAndBarter(false);
  });

  document.getElementById('barterProductSelect').addEventListener('change', (e) => {
    state.barterProductId = e.target.value;
    renderQuoteAndBarter(false);
  });

  document.getElementById('barterQtyInput').addEventListener('input', (e) => {
    state.barterQty = normalizeQty(e.target.value);
    renderQuoteAndBarter(false);
  });

  document.getElementById('addBarterToCartBtn').addEventListener('click', () => {
    const { totalValue } = computeWasteTotals();
    const math = computeBarterMath(totalValue);
    addProductToCart(math.product.id, math.qty, true);
    openCartDrawer();
  });

  document.getElementById('satisfiedConfirmBtn').addEventListener('click', () => submitDeal('Confirmed'));

  document.getElementById('notSatisfiedToggleBtn').addEventListener('click', () => {
    state.counterOpen = !state.counterOpen;
    renderQuoteAndBarter(false);
  });

  document.getElementById('saveCounterBtn').addEventListener('click', () => submitDeal('Counter / Hold'));

  document.querySelectorAll('[data-ledger-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.ledgerFilter = chip.dataset.ledgerFilter;
      document.querySelectorAll('[data-ledger-filter]').forEach((c) => c.classList.toggle('active', c === chip));
      renderLedger();
    });
  });

  document.getElementById('pathwaySelect').addEventListener('change', renderLab);
  document.getElementById('batchKgRange').addEventListener('input', renderLab);

  document.querySelectorAll('#marketFilters [data-category]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.marketCategory = chip.dataset.category;
      document.querySelectorAll('#marketFilters [data-category]').forEach((c) => c.classList.toggle('active', c === chip));
      renderMarketplace();
    });
  });

  document.getElementById('cartOpenBtn').addEventListener('click', openCartDrawer);
  document.getElementById('cartCloseBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartDrawerBackdrop').addEventListener('click', closeCartDrawer);

  document.getElementById('checkoutCartBtn').addEventListener('click', () => {
    const fb = document.getElementById('cartFeedback');
    if (state.cart.length === 0) {
      fb.textContent = 'Add items to your basket before placing an order.';
      fb.classList.remove('hidden');
      return;
    }

    fb.textContent = '';
    fb.classList.add('hidden');

    const basketTotal = state.cart.reduce((sum, item) => {
      const prod = BARTER_PRODUCTS.find((p) => p.id === item.id);
      const qty = normalizeQty(item.qty);
      return sum + (prod ? prod.price * qty : 0);
    }, 0);
    const credit = getAvailableCredit();
    const usedCredit = Math.min(credit, basketTotal);
    const netDue = Math.max(0, Number((basketTotal - credit).toFixed(2)));
    const returnToFarmer = Math.max(0, Number((credit - basketTotal).toFixed(2)));
    const partyName =
      document.getElementById('sellerNameInput').value.trim() ||
      (state.currentUser ? state.currentUser.name : 'Farmer / Buyer');

    openPaymentModal({
      partyName,
      extraPayDue: netDue,
      returnToFarmer,
      onComplete: () => {
        const estDeliveryDate = getEstimatedDeliveryDate(2);
        const dealer = getLocalDealerInfo();
        const itemNames = state.cart.map((item) => {
          const prod = BARTER_PRODUCTS.find((p) => p.id === item.id);
          const qty = normalizeQty(item.qty);
          return prod ? `${prod.name} (${qty} ${prod.unit})` : item.id;
        });
        const orderId = 'ORD-' + Math.floor(201 + Math.random() * 790);
        const orderTitle = `${orderId} - ${itemNames[0] || 'SHG Order'}`;

        state.orders.unshift({
          id: orderId,
          title: orderTitle,
          items: itemNames,
          userId: state.currentUser ? state.currentUser.id : null,
          partyName,
          basketTotal,
          usedCredit,
          netDue,
          returnToFarmer,
          estDeliveryDate,
          dealerName: dealer.dealerName,
          status: 'Dispatched to Local Dealer'
        });
        state.selectedOrderId = orderId;

        if (state.currentUser) {
          state.currentUser.barterCredit = returnToFarmer;
        }
        state.cart = [];
        renderCart();
        renderOrdersPage();
        renderAuthUI();
        closeCartDrawer();
        switchTab('orders');
      }
    });
  });

  document.getElementById('authHeaderBtn').addEventListener('click', openAuthModal);
  document.getElementById('authCloseBtn').addEventListener('click', closeAuthModal);
  document.getElementById('authModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'authModalBackdrop') closeAuthModal();
  });

  document.getElementById('payCloseBtn').addEventListener('click', closePaymentModal);
  document.getElementById('payModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'payModalBackdrop') closePaymentModal();
  });

  document.getElementById('paymentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!pendingPayment) return;
    const method = document.getElementById('payMethodSelect').value;
    const { extraPayDue, returnToFarmer, partyName, onComplete } = pendingPayment;
    closePaymentModal();

    const msg =
      extraPayDue > 0
        ? `Paid ${formatINR(extraPayDue)} via ${method} for ${partyName}.`
        : returnToFarmer > 0
          ? `Returned ${formatINR(returnToFarmer)} via ${method} to ${partyName}.`
          : `Settled ₹0.00 via ${method}.`;

    if (typeof onComplete === 'function') onComplete(msg);
  });

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.authMode;
      document.querySelectorAll('.auth-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
      document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
      document.getElementById('authErrorMsg').classList.add('hidden');
    });
  });

  document.querySelectorAll('[data-demo-user]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.demoUser;
      const found = DEMO_USERS.find((u) => (key === 'farmer' ? u.id === 'u-farmer' : u.id === 'u-shg'));
      if (found) {
        state.currentUser = found;
        document.getElementById('sellerNameInput').value = found.name;
        document.getElementById('sellerVillageInput').value = found.village;
        closeAuthModal();
        renderAll();
      }
    });
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const idVal = document.getElementById('loginIdentifier').value.trim().toLowerCase();
    const pwVal = document.getElementById('loginPassword').value;
    const match = state.users.find(
      (u) => u.email.toLowerCase() === idVal && (u.password === pwVal || pwVal === 'demo')
    );
    if (!match) {
      const err = document.getElementById('authErrorMsg');
      err.textContent = 'No matching account found. Try a demo profile or create a new account.';
      err.classList.remove('hidden');
      return;
    }
    state.currentUser = match;
    document.getElementById('sellerNameInput').value = match.name;
    document.getElementById('sellerVillageInput').value = match.village;
    closeAuthModal();
    renderAll();
  });

  document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newUser = {
      id: 'u-' + Date.now(),
      name: document.getElementById('signupName').value.trim(),
      role: document.getElementById('signupRole').value,
      village: document.getElementById('signupVillage').value.trim(),
      email: document.getElementById('signupEmail').value.trim(),
      password: document.getElementById('signupPassword').value,
      barterCredit: 100
    };
    state.users.push(newUser);
    state.currentUser = newUser;
    document.getElementById('sellerNameInput').value = newUser.name;
    document.getElementById('sellerVillageInput').value = newUser.village;
    closeAuthModal();
    renderAll();
  });
}

function renderAll() {
  applyTranslations();
  renderKPIs();
  renderHomeStreams();
  renderBarterProductSelect();
  renderQuoteAndBarter(true);
  renderLedger();
  renderLab();
  renderMarketplace();
  renderCart();
  renderOrdersPage();
  renderAuthUI();
}

document.addEventListener('DOMContentLoaded', () => {
  state.cart = [];
  bindEvents();
  renderAll();
});