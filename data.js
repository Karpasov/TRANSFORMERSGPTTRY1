const TRANSFORMERS = [
  {
    "id": "TF-001",
    "name": "Optimus Prime",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Leader",
    "alt": "Truck",
    "icon": "🚛",
    "unit": "Commander",
    "weapons": "Ion blaster, Energon axe, Matrix of Leadership",
    "appearances": [
      "G1",
      "Animated",
      "Prime",
      "Live Action",
      "EarthSpark"
    ],
    "bio": "מנהיג האוטובוטים. מייצג אומץ, אחריות, הקרבה ואמונה בחירות לכל יצור חי.",
    "stats": {
      "strength": 9,
      "intelligence": 9,
      "speed": 6,
      "endurance": 10,
      "rank": 10,
      "firepower": 8,
      "skill": 9
    }
  },
  {
    "id": "TF-002",
    "name": "Megatron",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Warlord",
    "alt": "Tank / Jet / Blaster",
    "icon": "🔫",
    "unit": "Commander",
    "weapons": "Fusion cannon, Energon mace",
    "appearances": [
      "G1",
      "Prime",
      "Live Action",
      "Cyberverse"
    ],
    "bio": "מנהיג הדספטיקונים. כריזמטי, מסוכן, אסטרטג אכזרי שמאמין שכוח הוא הדרך לשליטה.",
    "stats": {
      "strength": 10,
      "intelligence": 9,
      "speed": 6,
      "endurance": 10,
      "rank": 10,
      "firepower": 10,
      "skill": 9
    }
  },
  {
    "id": "TF-003",
    "name": "Bumblebee",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Scout",
    "alt": "Compact car / Camaro",
    "icon": "🚗",
    "unit": "Scout",
    "weapons": "Stingers, blasters",
    "appearances": [
      "G1",
      "Animated",
      "Live Action",
      "Cyberverse",
      "EarthSpark"
    ],
    "bio": "סקאוט זריז ואמיץ. קטן יחסית, אבל עם לב ענק וקשר חזק לבני אדם.",
    "stats": {
      "strength": 5,
      "intelligence": 7,
      "speed": 8,
      "endurance": 6,
      "rank": 6,
      "firepower": 5,
      "skill": 8
    }
  },
  {
    "id": "TF-004",
    "name": "Starscream",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Air Commander",
    "alt": "Fighter jet",
    "icon": "✈️",
    "unit": "Seeker",
    "weapons": "Null-rays, missiles",
    "appearances": [
      "G1",
      "Animated",
      "Prime",
      "Cyberverse"
    ],
    "bio": "מפקד אווירי שאפתן, ערמומי ובוגדני. תמיד מחפש הזדמנות להדיח את מגהטרון.",
    "stats": {
      "strength": 7,
      "intelligence": 8,
      "speed": 10,
      "endurance": 7,
      "rank": 8,
      "firepower": 8,
      "skill": 8
    }
  },
  {
    "id": "TF-005",
    "name": "Soundwave",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Communications",
    "alt": "Cassette deck / Drone",
    "icon": "📡",
    "unit": "Intelligence",
    "weapons": "Sonic cannon, deployers",
    "appearances": [
      "G1",
      "Prime",
      "Live Action",
      "Cyberverse"
    ],
    "bio": "קצין מודיעין קר, נאמן ומדויק. מפעיל רשתות ריגול ויחידות כמו Ravage ו־Laserbeak.",
    "stats": {
      "strength": 8,
      "intelligence": 9,
      "speed": 5,
      "endurance": 8,
      "rank": 9,
      "firepower": 7,
      "skill": 9
    }
  },
  {
    "id": "TF-006",
    "name": "Grimlock",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Dinobot Leader",
    "alt": "T-Rex",
    "icon": "🦖",
    "unit": "Dinobot",
    "weapons": "Energo sword, fire breath",
    "appearances": [
      "G1",
      "Animated",
      "Fall of Cybertron",
      "Robots in Disguise"
    ],
    "bio": "מנהיג הדינובוטים. חזק בצורה מפחידה, ישיר, גאה, ולעיתים מעדיף כוח על דיפלומטיה.",
    "stats": {
      "strength": 10,
      "intelligence": 5,
      "speed": 4,
      "endurance": 10,
      "rank": 7,
      "firepower": 8,
      "skill": 7
    }
  },
  {
    "id": "TF-007",
    "name": "Arcee",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Warrior",
    "alt": "Motorcycle / Sports car",
    "icon": "🏍️",
    "unit": "Specialist",
    "weapons": "Blades, blasters",
    "appearances": [
      "G1",
      "Prime",
      "Cyberverse",
      "EarthSpark"
    ],
    "bio": "לוחמת מהירה, חכמה ומדויקת. משלבת תנועה אלגנטית עם יכולת קרבית גבוהה.",
    "stats": {
      "strength": 6,
      "intelligence": 8,
      "speed": 9,
      "endurance": 7,
      "rank": 7,
      "firepower": 6,
      "skill": 9
    }
  },
  {
    "id": "TF-008",
    "name": "Ratchet",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Medic",
    "alt": "Ambulance",
    "icon": "🚑",
    "unit": "Medical",
    "weapons": "Repair tools, blaster",
    "appearances": [
      "G1",
      "Prime",
      "Live Action",
      "Animated"
    ],
    "bio": "הרופא של האוטובוטים. חד, מקצועי, לפעמים ציני, אבל נאמן לחלוטין לצוות.",
    "stats": {
      "strength": 5,
      "intelligence": 9,
      "speed": 5,
      "endurance": 7,
      "rank": 7,
      "firepower": 4,
      "skill": 9
    }
  },
  {
    "id": "TF-009",
    "name": "Ironhide",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Weapons Specialist",
    "alt": "Van / Pickup",
    "icon": "🛻",
    "unit": "Security",
    "weapons": "Cannons, heavy blasters",
    "appearances": [
      "G1",
      "Live Action"
    ],
    "bio": "קשוח, ותיק ומנוסה. מומחה נשק שמעדיף להיות בקו הראשון.",
    "stats": {
      "strength": 8,
      "intelligence": 6,
      "speed": 5,
      "endurance": 9,
      "rank": 7,
      "firepower": 9,
      "skill": 7
    }
  },
  {
    "id": "TF-010",
    "name": "Jazz",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Saboteur",
    "alt": "Sports car",
    "icon": "🏎️",
    "unit": "Special Ops",
    "weapons": "Photon rifle, speakers",
    "appearances": [
      "G1",
      "Live Action",
      "Animated"
    ],
    "bio": "כריזמטי, מגניב ומלא סטייל. מומחה למשימות מיוחדות, אלתור וקשר עם תרבות אנושית.",
    "stats": {
      "strength": 6,
      "intelligence": 8,
      "speed": 8,
      "endurance": 7,
      "rank": 8,
      "firepower": 6,
      "skill": 9
    }
  },
  {
    "id": "TF-011",
    "name": "Wheeljack",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Inventor",
    "alt": "Racing car",
    "icon": "🧪",
    "unit": "Engineer",
    "weapons": "Tools, experimental weapons",
    "appearances": [
      "G1",
      "Prime",
      "Rise of the Beasts",
      "EarthSpark"
    ],
    "bio": "ממציא גאון ונועז. לא כל ניסוי מצליח, אבל כשהוא מצליח — הוא משנה את הקרב.",
    "stats": {
      "strength": 6,
      "intelligence": 10,
      "speed": 7,
      "endurance": 6,
      "rank": 7,
      "firepower": 7,
      "skill": 8
    }
  },
  {
    "id": "TF-012",
    "name": "Shockwave",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Scientist",
    "alt": "Cybertronian cannon / Tank",
    "icon": "👁️",
    "unit": "Science",
    "weapons": "Arm cannon, logic",
    "appearances": [
      "G1",
      "Prime",
      "Cyberverse",
      "Comics"
    ],
    "bio": "מדען קר וחסר רגש שמונע על ידי היגיון קיצוני. אחד המוחות המסוכנים בסייברטרון.",
    "stats": {
      "strength": 9,
      "intelligence": 10,
      "speed": 5,
      "endurance": 9,
      "rank": 9,
      "firepower": 10,
      "skill": 8
    }
  },
  {
    "id": "TF-013",
    "name": "Ultra Magnus",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "City Commander",
    "alt": "Car carrier truck",
    "icon": "🚚",
    "unit": "Commander",
    "weapons": "Missile launchers, blaster",
    "appearances": [
      "G1",
      "Prime",
      "Animated"
    ],
    "bio": "מפקד מסודר, אחראי וקשוח. מצטיין בביצוע פקודות ובניהול מערכות קרב גדולות.",
    "stats": {
      "strength": 9,
      "intelligence": 8,
      "speed": 6,
      "endurance": 9,
      "rank": 9,
      "firepower": 9,
      "skill": 8
    }
  },
  {
    "id": "TF-014",
    "name": "Hot Rod / Rodimus Prime",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Chosen Leader",
    "alt": "Sports car / Space camper",
    "icon": "🔥",
    "unit": "Warrior",
    "weapons": "Photon lasers, Matrix",
    "appearances": [
      "G1",
      "The Movie",
      "Animated",
      "Comics"
    ],
    "bio": "לוחם צעיר ואימפולסיבי שצומח למנהיג. סמל להתבגרות, אש פנימית ואומץ.",
    "stats": {
      "strength": 7,
      "intelligence": 7,
      "speed": 9,
      "endurance": 7,
      "rank": 9,
      "firepower": 7,
      "skill": 8
    }
  },
  {
    "id": "TF-015",
    "name": "Galvatron",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Emperor of Destruction",
    "alt": "Laser cannon / Tank",
    "icon": "💥",
    "unit": "Commander",
    "weapons": "Particle cannon",
    "appearances": [
      "G1",
      "The Movie",
      "Robots in Disguise"
    ],
    "bio": "גרסה עוצמתית ומסוכנת יותר של מגהטרון בחלק מהמשכיויות. הרסני ובלתי צפוי.",
    "stats": {
      "strength": 10,
      "intelligence": 8,
      "speed": 7,
      "endurance": 10,
      "rank": 10,
      "firepower": 10,
      "skill": 8
    }
  },
  {
    "id": "TF-016",
    "name": "Unicron",
    "faction": "Chaos",
    "era": "Generation 1",
    "role": "Planet Eater",
    "alt": "Planet",
    "icon": "🪐",
    "unit": "Cosmic Entity",
    "weapons": "Cosmic power",
    "appearances": [
      "The Movie",
      "Armada",
      "Prime",
      "Comics"
    ],
    "bio": "ישות קוסמית עצומה שאוכלת עולמות. איום ברמת יקום.",
    "stats": {
      "strength": 10,
      "intelligence": 10,
      "speed": 4,
      "endurance": 10,
      "rank": 10,
      "firepower": 10,
      "skill": 10
    }
  },
  {
    "id": "TF-017",
    "name": "Optimus Primal",
    "faction": "Maximals",
    "era": "Beast Wars",
    "role": "Leader",
    "alt": "Gorilla",
    "icon": "🦍",
    "unit": "Commander",
    "weapons": "Twin swords, shoulder cannons",
    "appearances": [
      "Beast Wars",
      "Rise of the Beasts"
    ],
    "bio": "מנהיג המקסימלים. לוחם שקול, חכם ומוסרי הממשיך את רוחו של Optimus.",
    "stats": {
      "strength": 8,
      "intelligence": 9,
      "speed": 6,
      "endurance": 9,
      "rank": 10,
      "firepower": 7,
      "skill": 9
    }
  },
  {
    "id": "TF-018",
    "name": "Cheetor",
    "faction": "Maximals",
    "era": "Beast Wars",
    "role": "Scout",
    "alt": "Cheetah",
    "icon": "🐆",
    "unit": "Scout",
    "weapons": "Quasar cannon",
    "appearances": [
      "Beast Wars",
      "Cyberverse",
      "Rise of the Beasts"
    ],
    "bio": "צעיר, מהיר וסקרן. לעיתים פזיז, אך מתפתח ללוחם אמיץ ונאמן.",
    "stats": {
      "strength": 5,
      "intelligence": 6,
      "speed": 10,
      "endurance": 6,
      "rank": 5,
      "firepower": 5,
      "skill": 7
    }
  },
  {
    "id": "TF-019",
    "name": "Rattrap",
    "faction": "Maximals",
    "era": "Beast Wars",
    "role": "Spy",
    "alt": "Rat",
    "icon": "🐀",
    "unit": "Infiltration",
    "weapons": "Demolition charges, blaster",
    "appearances": [
      "Beast Wars"
    ],
    "bio": "ציני, מצחיק ומבריק. מומחה חדירה, חבלה והישרדות במצבים בלתי אפשריים.",
    "stats": {
      "strength": 4,
      "intelligence": 8,
      "speed": 7,
      "endurance": 6,
      "rank": 6,
      "firepower": 4,
      "skill": 9
    }
  },
  {
    "id": "TF-020",
    "name": "Dinobot",
    "faction": "Maximals",
    "era": "Beast Wars",
    "role": "Warrior",
    "alt": "Velociraptor",
    "icon": "🦖",
    "unit": "Warrior",
    "weapons": "Rotary blade, sword",
    "appearances": [
      "Beast Wars"
    ],
    "bio": "לוחם עם קוד כבוד מורכב. אחד מסיפורי הדמות הזכורים ביותר בעידן Beast Wars.",
    "stats": {
      "strength": 8,
      "intelligence": 7,
      "speed": 7,
      "endurance": 8,
      "rank": 7,
      "firepower": 6,
      "skill": 9
    }
  },
  {
    "id": "TF-021",
    "name": "Beast Megatron",
    "faction": "Predacons",
    "era": "Beast Wars",
    "role": "Predacon Leader",
    "alt": "T-Rex / Dragon",
    "icon": "🐉",
    "unit": "Commander",
    "weapons": "T-Rex head cannon, tail weapon",
    "appearances": [
      "Beast Wars",
      "Beast Machines"
    ],
    "bio": "מנהיג פרדקוני מתוחכם ותיאטרלי. מנהל מזימות רב־שכבתיות.",
    "stats": {
      "strength": 9,
      "intelligence": 10,
      "speed": 6,
      "endurance": 9,
      "rank": 10,
      "firepower": 9,
      "skill": 9
    }
  },
  {
    "id": "TF-022",
    "name": "Blackarachnia",
    "faction": "Predacons",
    "era": "Beast Wars",
    "role": "Schemer",
    "alt": "Spider",
    "icon": "🕷️",
    "unit": "Infiltration",
    "weapons": "Venom, web traps",
    "appearances": [
      "Beast Wars",
      "Animated"
    ],
    "bio": "ערמומית, עצמאית ומסוכנת. דמות עם מסע מורכב בין נאמנות, אינטרס אישי וגאולה.",
    "stats": {
      "strength": 5,
      "intelligence": 9,
      "speed": 7,
      "endurance": 6,
      "rank": 6,
      "firepower": 6,
      "skill": 9
    }
  },
  {
    "id": "TF-023",
    "name": "Waspinator",
    "faction": "Predacons",
    "era": "Beast Wars",
    "role": "Aerial Soldier",
    "alt": "Wasp",
    "icon": "🐝",
    "unit": "Aerial",
    "weapons": "Stinger blaster",
    "appearances": [
      "Beast Wars",
      "Animated"
    ],
    "bio": "חייל אווירי חסר מזל שמתרסק ומתפרק שוב ושוב — ועדיין חוזר.",
    "stats": {
      "strength": 5,
      "intelligence": 5,
      "speed": 8,
      "endurance": 7,
      "rank": 4,
      "firepower": 5,
      "skill": 6
    }
  },
  {
    "id": "TF-024",
    "name": "Bulkhead",
    "faction": "Autobots",
    "era": "Animated / Prime",
    "role": "Wrecker",
    "alt": "Armored truck",
    "icon": "🚙",
    "unit": "Wrecker",
    "weapons": "Wrecking ball hands, heavy fists",
    "appearances": [
      "Animated",
      "Prime"
    ],
    "bio": "גדול, חזק וטוב לב. לפעמים מגושם, אבל בשדה הקרב הוא כוח עצום.",
    "stats": {
      "strength": 9,
      "intelligence": 5,
      "speed": 4,
      "endurance": 9,
      "rank": 6,
      "firepower": 6,
      "skill": 6
    }
  },
  {
    "id": "TF-025",
    "name": "Knock Out",
    "faction": "Decepticons",
    "era": "Prime",
    "role": "Medic",
    "alt": "Sports car",
    "icon": "🏎️",
    "unit": "Medical",
    "weapons": "Buzzsaw, energon prod",
    "appearances": [
      "Prime"
    ],
    "bio": "רופא דספטיקוני עם אובססיה ליופי, צבע וברק. שנון, יהיר ומפתיע.",
    "stats": {
      "strength": 5,
      "intelligence": 8,
      "speed": 8,
      "endurance": 6,
      "rank": 6,
      "firepower": 5,
      "skill": 8
    }
  },
  {
    "id": "TF-026",
    "name": "Windblade",
    "faction": "Autobots",
    "era": "IDW / Cyberverse",
    "role": "Cityspeaker",
    "alt": "VTOL jet",
    "icon": "🛩️",
    "unit": "Diplomat",
    "weapons": "Sword, turbines",
    "appearances": [
      "Comics",
      "Cyberverse",
      "Robots in Disguise"
    ],
    "bio": "לוחמת ודיפלומטית שמסוגלת לתקשר עם טיטנים. דמות מרכזית בעידן הקומיקס המודרני.",
    "stats": {
      "strength": 6,
      "intelligence": 8,
      "speed": 9,
      "endurance": 7,
      "rank": 8,
      "firepower": 6,
      "skill": 9
    }
  },
  {
    "id": "TF-027",
    "name": "Drift",
    "faction": "Autobots",
    "era": "IDW / Live Action",
    "role": "Samurai",
    "alt": "Sports car / Helicopter",
    "icon": "🗡️",
    "unit": "Warrior",
    "weapons": "Twin swords",
    "appearances": [
      "Comics",
      "Live Action",
      "Robots in Disguise"
    ],
    "bio": "לוחם שעבר דרך אפלה ושינה צד. מביא משמעת, חרב וקוד כבוד.",
    "stats": {
      "strength": 7,
      "intelligence": 7,
      "speed": 8,
      "endurance": 7,
      "rank": 7,
      "firepower": 5,
      "skill": 10
    }
  },
  {
    "id": "TF-028",
    "name": "Blurr",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Courier",
    "alt": "Cybertronian speed car",
    "icon": "💨",
    "unit": "Courier",
    "weapons": "Electro-laser",
    "appearances": [
      "G1",
      "Animated",
      "Cyberverse"
    ],
    "bio": "המהיר שבחבורה, מדבר מהר ופועל מהר עוד יותר. מושלם לשליחויות וסיורים.",
    "stats": {
      "strength": 5,
      "intelligence": 7,
      "speed": 10,
      "endurance": 6,
      "rank": 7,
      "firepower": 5,
      "skill": 8
    }
  },
  {
    "id": "TF-029",
    "name": "Devastator",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Combiner",
    "alt": "Construction vehicles",
    "icon": "🏗️",
    "unit": "Combiner",
    "weapons": "Solar energy rifle",
    "appearances": [
      "G1",
      "Live Action",
      "Comics"
    ],
    "bio": "קומביינר ענק המורכב מה־Constructicons. כוח הרס עצום.",
    "stats": {
      "strength": 10,
      "intelligence": 4,
      "speed": 3,
      "endurance": 10,
      "rank": 8,
      "firepower": 9,
      "skill": 6
    }
  },
  {
    "id": "TF-030",
    "name": "Metroplex",
    "faction": "Autobots",
    "era": "Generation 1",
    "role": "Titan",
    "alt": "City / Battle station",
    "icon": "🏙️",
    "unit": "Titan",
    "weapons": "City-scale weapons",
    "appearances": [
      "G1",
      "Fall of Cybertron",
      "Comics"
    ],
    "bio": "טיטאן אוטובוטי עצום שיכול להפוך לעיר. סמל לעוצמה הגנתית בקנה מידה ענק.",
    "stats": {
      "strength": 10,
      "intelligence": 8,
      "speed": 2,
      "endurance": 10,
      "rank": 10,
      "firepower": 10,
      "skill": 7
    }
  },
  {
    "id": "TF-031",
    "name": "Trypticon",
    "faction": "Decepticons",
    "era": "Generation 1",
    "role": "Titan",
    "alt": "Dinosaur city / Battle station",
    "icon": "🦖",
    "unit": "Titan",
    "weapons": "Heavy artillery",
    "appearances": [
      "G1",
      "Fall of Cybertron",
      "Comics"
    ],
    "bio": "טיטאן דספטיקוני מפלצתי. שילוב של עיר מלחמה ודינוזאור משוריין.",
    "stats": {
      "strength": 10,
      "intelligence": 6,
      "speed": 3,
      "endurance": 10,
      "rank": 9,
      "firepower": 10,
      "skill": 7
    }
  }
];
const TIMELINE = [
  {
    "year": "1984",
    "title": "Generation 1",
    "text": "הבסיס הקלאסי: Autobots נגד Decepticons, סייברטרון, כדור הארץ ומנהיגים אייקוניים."
  },
  {
    "year": "1986",
    "title": "The Transformers: The Movie",
    "text": "נקודת מפנה קולנועית עם Unicron, Rodimus Prime ודור חדש של דמויות."
  },
  {
    "year": "1996",
    "title": "Beast Wars",
    "text": "עידן Maximals ו־Predacons עם אנימציית מחשב מוקדמת וסיפור המשכי עמוק."
  },
  {
    "year": "2007",
    "title": "Live Action Era",
    "text": "הסרטים הביאו את המותג לקהל עולמי חדש עם עיצוב מכני מפורט ואקשן ענק."
  },
  {
    "year": "2010",
    "title": "Transformers: Prime",
    "text": "סדרה מודרנית אהובה עם טון דרמטי, עיצוב חזק ודגש על צוות קטן."
  },
  {
    "year": "2020+",
    "title": "Cyberverse / EarthSpark / Modern Lines",
    "text": "גרסאות חדשות, קהל צעיר יותר, הרחבת העולם ודמויות מגוונות."
  }
];
