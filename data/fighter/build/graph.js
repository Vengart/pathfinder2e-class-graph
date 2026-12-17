// Сгенерировано tools/build-class-aon.mjs fighter — не редактируйте вручную (правьте data/fighter/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "fighter",
  "className": "Fighter",
  "classGen": "воина",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=35",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T05:38:31.802Z",
  "featLevels": [
   1,
   2,
   4,
   6,
   8,
   10,
   12,
   14,
   16,
   18,
   20
  ],
  "maxLevel": 20,
  "note": "English · Archives of Nethys",
  "bonusSlots": [],
  "cardGroups": [],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs fighter",
  "geometry": {
   "SIZE": {
    "root": 120,
    "hub": 84,
    "feat": 62,
    "group": 78,
    "option": 64
   },
   "CAPTION": {
    "root": {
     "fs": 28,
     "maxW": 260,
     "lines": 1
    },
    "hub": {
     "fs": 19,
     "maxW": 170,
     "lines": 2
    },
    "feat": {
     "fs": 15,
     "maxW": 150,
     "lines": 2
    },
    "group": {
     "fs": 19,
     "maxW": 170,
     "lines": 2
    },
    "option": {
     "fs": 17,
     "maxW": 170,
     "lines": 2
    }
   },
   "CAPTION_GAP": 8,
   "CHAR_W": 0.7,
   "STEP": 200,
   "ROW": 130,
   "HUB_Y": 300,
   "BUS_GAP": 110,
   "COL_GAP": 70
  },
  "layout": {
   "overlaps": 0,
   "captions": 0,
   "crossings": 0
  },
  "bounds": {
   "minX": -1417,
   "maxX": 1417,
   "minY": -1690,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1397,
     "maxX": 1397,
     "rows": [
      {
       "level": 1,
       "y": -430
      },
      {
       "level": 2,
       "y": -560
      },
      {
       "level": 4,
       "y": -690
      },
      {
       "level": 6,
       "y": -820
      },
      {
       "level": 8,
       "y": -950
      },
      {
       "level": 10,
       "y": -1080
      },
      {
       "level": 12,
       "y": -1210
      },
      {
       "level": 14,
       "y": -1340
      },
      {
       "level": 16,
       "y": -1470
      },
      {
       "level": 18,
       "y": -1600
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -1396,
     "maxX": 1396,
     "rows": [
      {
       "level": 1,
       "y": 430
      },
      {
       "level": 2,
       "y": 560
      },
      {
       "level": 4,
       "y": 690
      },
      {
       "level": 6,
       "y": 820
      },
      {
       "level": 8,
       "y": 950
      },
      {
       "level": 10,
       "y": 1080
      },
      {
       "level": 12,
       "y": 1210
      },
      {
       "level": 14,
       "y": 1340
      },
      {
       "level": 16,
       "y": 1470
      },
      {
       "level": 18,
       "y": 1600
      },
      {
       "level": 20,
       "y": 1730
      }
     ]
    }
   ]
  },
  "defaultLang": "aon",
  "langs": [
   {
    "id": "aon",
    "label": "оригинал",
    "title": "Оригинал (Archives of Nethys)",
    "source": "Archives of Nethys",
    "terms": {
     "feat": "черта",
     "feats": "черты",
     "Feat": "Черта",
     "Feats": "Черты",
     "prereq": "Требования",
     "fCommon": "только обычные (Common)",
     "fAvail": "только доступные",
     "fSpellshape": "выделить формы заклинаний (Spellshape)",
     "fLegacy": "доремастерные черты (Legacy)",
     "fUnholy": "нечестивые (Unholy)"
    }
   },
   {
    "id": "pf2ru",
    "label": "pf2.ru",
    "title": "Офф. перевод Hobby Games (pf2.ru)",
    "source": "pf2.ru",
    "terms": {
     "feat": "черта",
     "feats": "черты",
     "Feat": "Черта",
     "Feats": "Черты",
     "prereq": "Критерии",
     "fCommon": "только обычные",
     "fAvail": "только доступные",
     "fSpellshape": "выделить метамагию",
     "fLegacy": "доремастерные черты",
     "fUnholy": "нечестивые"
    }
   },
   {
    "id": "doc",
    "label": "pf2e.ru",
    "title": "Фан. перевод Юры и Дока (pf2e.ru)",
    "source": "перевод Дока и Юры (Foundry)",
    "terms": {
     "feat": "способность",
     "feats": "способности",
     "Feat": "Способность",
     "Feats": "Способности",
     "prereq": "Предварительные условия",
     "fCommon": "только обычные",
     "fAvail": "только доступные",
     "fSpellshape": "выделить формы заклинаний",
     "fLegacy": "доремастерные способности",
     "fUnholy": "нечестивые"
    }
   }
  ]
 },
 "nodes": [
  {
   "image": "fighter/Class_Fighter_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Fighter",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": "fighter/Great_Weapon_Fighting_Icon.webp",
   "id": "theme-power",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -748,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Fast_Movement_Icon.webp",
   "id": "theme-charge",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -300,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "theme-control",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 521,
   "y": -300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "theme-dual",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 996,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "fighter/Duelling_Icon.webp",
   "id": "theme-duel",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1197,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "theme-shield",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -355,
   "y": -300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "fighter/Archery_Icon.webp",
   "id": "theme-ranged",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1197,
   "y": -300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "fighter/Generic_Tactical_Icon.webp",
   "id": "theme-tactics",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 548,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "theme-mastery",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1196,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "wizard/Extra_Attack_Icon.webp",
   "id": "feat-3622",
   "kind": "feat",
   "nameEn": "Agile Shield Grip",
   "level": 1,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-4768",
   "kind": "feat",
   "nameEn": "Combat Assessment",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-4769",
   "kind": "feat",
   "nameEn": "Double Slice",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 896,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-1087",
   "kind": "feat",
   "nameEn": "Everstand Stance",
   "level": 1,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -255,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Precision_Attack_Icon.webp",
   "id": "feat-4770",
   "kind": "feat",
   "nameEn": "Exacting Strike",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1297,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Crossbow_Expert_Point-Blank_Icon.webp",
   "id": "feat-4771",
   "kind": "feat",
   "nameEn": "Point Blank Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shield_Master_Block_Icon.webp",
   "id": "feat-4772",
   "kind": "feat",
   "nameEn": "Reactive Shield",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -655,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Crippling_Strike_Icon.webp",
   "id": "feat-4773",
   "kind": "feat",
   "nameEn": "Snagging Strike",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 421,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-4774",
   "kind": "feat",
   "nameEn": "Sudden Charge",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -200,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Great_Weapon_Master_Bonus_Damage_Icon.webp",
   "id": "feat-4775",
   "kind": "feat",
   "nameEn": "Vicious Swing",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Shield_Master_Icon.webp",
   "id": "feat-4776",
   "kind": "feat",
   "nameEn": "Aggressive Block",
   "level": 2,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4777",
   "kind": "feat",
   "nameEn": "Assisting Shot",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1097,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Brace_Melee_Icon.webp",
   "id": "feat-4778",
   "kind": "feat",
   "nameEn": "Blade Brake",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1097,
   "y": -560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Shove_Icon.webp",
   "id": "feat-4779",
   "kind": "feat",
   "nameEn": "Brutish Shove",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 221,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Tavern_Brawler_Icon.webp",
   "id": "feat-4780",
   "kind": "feat",
   "nameEn": "Combat Grab",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 821,
   "y": -560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-3623",
   "kind": "feat",
   "nameEn": "Devoted Guardian",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -255,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Snare_Icon.webp",
   "id": "feat-1722",
   "kind": "feat",
   "nameEn": "Dragging Strike",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 421,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Defensive_Duellist_Icon.webp",
   "id": "feat-4781",
   "kind": "feat",
   "nameEn": "Dueling Parry (Fighter)",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -897,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Menacing_Attack_Melee_Icon.webp",
   "id": "feat-4782",
   "kind": "feat",
   "nameEn": "Intimidating Strike",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fast_Hands_Icon.webp",
   "id": "feat-4783",
   "kind": "feat",
   "nameEn": "Lightning Swap",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 1096,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-4784",
   "kind": "feat",
   "nameEn": "Lunge",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1297,
   "y": -560,
   "captionSide": "below",
   "captionW": 53
  },
  {
   "image": "fighter/Curving_Shot_Icon.webp",
   "id": "feat-4785",
   "kind": "feat",
   "nameEn": "Rebounding Toss",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Manoeuvring_Attack_Melee_Icon.webp",
   "id": "feat-4786",
   "kind": "feat",
   "nameEn": "Sleek Reposition",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 621,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Turn_the_Tide_Icon.webp",
   "id": "feat-3626",
   "kind": "feat",
   "nameEn": "United Assault",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-4787",
   "kind": "feat",
   "nameEn": "Barreling Charge",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 0,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dirty_Trick_Sand_Toss_Icon.webp",
   "id": "feat-9023",
   "kind": "feat",
   "nameEn": "Cheaters Always Prosper",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 421,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Ranged_Attack_Icon.webp",
   "id": "feat-4788",
   "kind": "feat",
   "nameEn": "Double Shot",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1097,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Main_Hand_Attack_Icon.webp",
   "id": "feat-4789",
   "kind": "feat",
   "nameEn": "Dual-Handed Assault",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 1096,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Booming_Blade_Icon.webp",
   "id": "feat-1088",
   "kind": "feat",
   "nameEn": "Everstand Strike",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-1087"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1087",
   "theme": "theme-shield",
   "x": -55,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Step_of_the_Wind_Disengage_Icon.webp",
   "id": "feat-2275",
   "kind": "feat",
   "nameEn": "Farabellus Flip",
   "level": 4,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -400,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Pommel_Strike_Icon.webp",
   "id": "feat-7237",
   "kind": "feat",
   "nameEn": "Haft Striker Stance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -848,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Purity_of_Body_Icon.webp",
   "id": "feat-3573",
   "kind": "feat",
   "nameEn": "Inured to Alchemy",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-3630",
   "kind": "feat",
   "nameEn": "Knock Sense",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Disengage_Icon.webp",
   "id": "feat-4790",
   "kind": "feat",
   "nameEn": "Parting Shot",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Pushing_Attack_Melee_Icon.webp",
   "id": "feat-4791",
   "kind": "feat",
   "nameEn": "Powerful Shove",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4779",
     "feat-4776"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4779",
   "theme": "theme-control",
   "x": 221,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Frenzied_Strike_Icon.webp",
   "id": "feat-4792",
   "kind": "feat",
   "nameEn": "Quick Reversal",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 896,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Mobile_Evade_Opportunity_Attack_Icon.webp",
   "id": "feat-4793",
   "kind": "feat",
   "nameEn": "Shielded Stride",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -255,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Trip_Attack_Melee_Icon.webp",
   "id": "feat-4794",
   "kind": "feat",
   "nameEn": "Slam Down",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 621,
   "y": -690,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-4795",
   "kind": "feat",
   "nameEn": "Swipe",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 690,
   "captionSide": "below",
   "captionW": 53
  },
  {
   "image": "fighter/Dual_Wielder_Bonus_Armour_Class_Icon.webp",
   "id": "feat-4796",
   "kind": "feat",
   "nameEn": "Twin Parry",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 1296,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-4797",
   "kind": "feat",
   "nameEn": "Advanced Weapon Training",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sneak_Attack_Melee_Icon.webp",
   "id": "feat-4798",
   "kind": "feat",
   "nameEn": "Advantageous Assault",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "feat-4799",
   "kind": "feat",
   "nameEn": "Dazing Blow",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "feat-4800",
   "kind": "feat",
   "nameEn": "Disarming Stance",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 621,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Reckless_Attack_Icon.webp",
   "id": "feat-4801",
   "kind": "feat",
   "nameEn": "Furious Focus",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4775"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4775",
   "theme": "theme-power",
   "x": -448,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Defence_Icon.webp",
   "id": "feat-4802",
   "kind": "feat",
   "nameEn": "Guardian's Deflection (Fighter)",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -255,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-3574",
   "kind": "feat",
   "nameEn": "Pain Tolerance",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1296,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-4803",
   "kind": "feat",
   "nameEn": "Reflexive Shield",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -55,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dread_Ambusher_Melee_Icon.webp",
   "id": "feat-4804",
   "kind": "feat",
   "nameEn": "Revealing Stab",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 448,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "feat-4805",
   "kind": "feat",
   "nameEn": "Ricochet Stance (Fighter)",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1097,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weakening_Strike_Icon.webp",
   "id": "feat-4806",
   "kind": "feat",
   "nameEn": "Shatter Defenses",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 248,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-3634",
   "kind": "feat",
   "nameEn": "Shield Wall",
   "level": 6,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-4807",
   "kind": "feat",
   "nameEn": "Shield Warden",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -655,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-7268",
   "kind": "feat",
   "nameEn": "Spear Dancer",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -848,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-4808",
   "kind": "feat",
   "nameEn": "Triple Shot",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4788"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4788",
   "theme": "theme-ranged",
   "x": 897,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Feral_Instinct_Icon.webp",
   "id": "feat-4809",
   "kind": "feat",
   "nameEn": "Blind-Fight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1296,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Slow_Fall_Icon.webp",
   "id": "feat-9026",
   "kind": "feat",
   "nameEn": "Cannonball Fall",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -400,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Distracting_Strike_Melee_Icon.webp",
   "id": "feat-4810",
   "kind": "feat",
   "nameEn": "Disorienting Opening",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 448,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Duellers_Enthusiasm_Icon.webp",
   "id": "feat-4811",
   "kind": "feat",
   "nameEn": "Dueling Riposte",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4781"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4781",
   "theme": "theme-duel",
   "x": -897,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-4812",
   "kind": "feat",
   "nameEn": "Felling Strike",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -200,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-1091",
   "kind": "feat",
   "nameEn": "Impassable Wall Stance",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sharpshooter_All_In_Icon.webp",
   "id": "feat-4813",
   "kind": "feat",
   "nameEn": "Incredible Aim",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Relentless_Avenger_Icon.webp",
   "id": "feat-3635",
   "kind": "feat",
   "nameEn": "Knight's Retaliation",
   "level": 8,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 248,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mobile_Shot_Icon.webp",
   "id": "feat-4814",
   "kind": "feat",
   "nameEn": "Mobile Shot Stance",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1097,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Reposition_Malefactor_Icon.webp",
   "id": "feat-4815",
   "kind": "feat",
   "nameEn": "Positioning Assault",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 621,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-4816",
   "kind": "feat",
   "nameEn": "Quick Shield Block",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -255,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-4817",
   "kind": "feat",
   "nameEn": "Resounding Bravery",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mighty_Impel_Icon.webp",
   "id": "feat-9027",
   "kind": "feat",
   "nameEn": "Rock the Boat",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -600,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Diving_Strike_Icon.webp",
   "id": "feat-4818",
   "kind": "feat",
   "nameEn": "Sudden Leap",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 0,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Evasive_Footwork_Icon.webp",
   "id": "feat-4819",
   "kind": "feat",
   "nameEn": "Agile Grace",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1297,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/True_Strike_Icon.webp",
   "id": "feat-4820",
   "kind": "feat",
   "nameEn": "Certain Strike",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1097,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Flurry_of_Blows_Topple_Icon.webp",
   "id": "feat-4821",
   "kind": "feat",
   "nameEn": "Crashing Slam",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4794"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4794",
   "theme": "theme-control",
   "x": 621,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Deflect_Missiles_Icon.webp",
   "id": "feat-4822",
   "kind": "feat",
   "nameEn": "Cut from the Air",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1296,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Maintain_Intimidating_Presence_Icon.webp",
   "id": "feat-4131",
   "kind": "feat",
   "nameEn": "Dazzling Display",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -848,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hamstring_Shot_Icon.webp",
   "id": "feat-4823",
   "kind": "feat",
   "nameEn": "Debilitating Shot",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Disarming_Attack_Melee_Icon.webp",
   "id": "feat-4824",
   "kind": "feat",
   "nameEn": "Disarming Twist",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-control",
   "theme": "theme-control",
   "x": 421,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mage_Slayer_Break_Concentration_Icon.webp",
   "id": "feat-4825",
   "kind": "feat",
   "nameEn": "Disruptive Stance",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 448,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-4826",
   "kind": "feat",
   "nameEn": "Fearsome Brute",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-4827",
   "kind": "feat",
   "nameEn": "Flinging Charge",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -200,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-7238",
   "kind": "feat",
   "nameEn": "Haft Beatdown",
   "level": 10,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7237"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7237",
   "theme": "theme-power",
   "x": -1048,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Fancy_Footwork_Icon.webp",
   "id": "feat-9028",
   "kind": "feat",
   "nameEn": "Halyard Strike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -400,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Mage_Slayer_Saving_Throw_Advantage_Icon.webp",
   "id": "feat-4828",
   "kind": "feat",
   "nameEn": "Mirror Shield",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Primal_Stampede_Icon.webp",
   "id": "feat-4829",
   "kind": "feat",
   "nameEn": "Overpowering Charge",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4787"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4787",
   "theme": "theme-charge",
   "x": 0,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-4830",
   "kind": "feat",
   "nameEn": "Tactical Reflexes",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-4831",
   "kind": "feat",
   "nameEn": "Twin Riposte",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 1096,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-4832",
   "kind": "feat",
   "nameEn": "Brutal Finish",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -848,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-4833",
   "kind": "feat",
   "nameEn": "Dashing Strike",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -400,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Rakish_Audacity_Icon.webp",
   "id": "feat-4834",
   "kind": "feat",
   "nameEn": "Dueling Dance (Fighter)",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4781"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4781",
   "theme": "theme-duel",
   "x": -897,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Flurry_of_Blows_Push_Icon.webp",
   "id": "feat-4835",
   "kind": "feat",
   "nameEn": "Flinging Shove",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4779",
     "feat-4776"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4779",
   "theme": "theme-control",
   "x": 221,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Panache_Icon.webp",
   "id": "feat-4836",
   "kind": "feat",
   "nameEn": "Improved Dueling Riposte",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4811"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4811",
   "theme": "theme-duel",
   "x": -1097,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sharpshooter_Low_Ground_Icon.webp",
   "id": "feat-4837",
   "kind": "feat",
   "nameEn": "Incredible Ricochet",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4813"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4813",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Polearm_Master_Opportunity_Attack_Icon.webp",
   "id": "feat-4838",
   "kind": "feat",
   "nameEn": "Lunging Stance",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4784"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4784",
   "theme": "theme-duel",
   "x": -1297,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "feat-4839",
   "kind": "feat",
   "nameEn": "Paragon's Guard",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -455,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-4840",
   "kind": "feat",
   "nameEn": "Desperate Finisher",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1297,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Indomitable_Icon.webp",
   "id": "feat-4841",
   "kind": "feat",
   "nameEn": "Determination",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Goading_Attack_Melee_Icon.webp",
   "id": "feat-4842",
   "kind": "feat",
   "nameEn": "Guiding Finish",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-duel",
   "theme": "theme-duel",
   "x": -1097,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "feat-4843",
   "kind": "feat",
   "nameEn": "Guiding Riposte",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4811"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4811",
   "theme": "theme-duel",
   "x": -897,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_passive_feature_Icon.webp",
   "id": "feat-4844",
   "kind": "feat",
   "nameEn": "Improved Twin Riposte (Fighter)",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4831"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4831",
   "theme": "theme-dual",
   "x": 1296,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Opportunity_Advantage_Icon.webp",
   "id": "feat-4845",
   "kind": "feat",
   "nameEn": "Opening Stance (Fighter)",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 448,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Generic_Threat_Icon.webp",
   "id": "feat-9029",
   "kind": "feat",
   "nameEn": "Think Twice",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Stalkers_Flurry_Icon.webp",
   "id": "feat-4846",
   "kind": "feat",
   "nameEn": "Two-Weapon Flurry",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-dual",
   "theme": "theme-dual",
   "x": 896,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-4847",
   "kind": "feat",
   "nameEn": "Whirlwind Strike",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Flourish_Icon.webp",
   "id": "feat-4848",
   "kind": "feat",
   "nameEn": "Graceful Poise",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4769"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4769",
   "theme": "theme-dual",
   "x": 896,
   "y": 1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Evasion_Icon.webp",
   "id": "feat-4849",
   "kind": "feat",
   "nameEn": "Improved Reflexive Shield",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4803"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4803",
   "theme": "theme-shield",
   "x": -55,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "feat-4850",
   "kind": "feat",
   "nameEn": "Master of Many Styles",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4845"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4845",
   "theme": "theme-tactics",
   "x": 448,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Horde_Breaker_Ranged_Icon.webp",
   "id": "feat-4851",
   "kind": "feat",
   "nameEn": "Multishot Stance",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4808"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4808",
   "theme": "theme-ranged",
   "x": 897,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Blinding_Shot_Icon.webp",
   "id": "feat-7269",
   "kind": "feat",
   "nameEn": "Needle In The God's Eyes",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1097,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Grand_Slam_Icon.webp",
   "id": "feat-4852",
   "kind": "feat",
   "nameEn": "Overwhelming Blow",
   "level": 16,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-power",
   "theme": "theme-power",
   "x": -648,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Multiattack_Defense_Icon.webp",
   "id": "feat-4853",
   "kind": "feat",
   "nameEn": "Twinned Defense (Fighter)",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4796"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4796",
   "theme": "theme-dual",
   "x": 1296,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Volley_Icon.webp",
   "id": "feat-4854",
   "kind": "feat",
   "nameEn": "Impossible Volley",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 1297,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Improved_Critical_Hit_Icon.webp",
   "id": "feat-4855",
   "kind": "feat",
   "nameEn": "Savage Critical",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Deflect_Missiles_Redirect_Icon.webp",
   "id": "feat-4856",
   "kind": "feat",
   "nameEn": "Smash from the Air",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4822"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4822",
   "theme": "theme-mastery",
   "x": -1296,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Vengeance_Icon.webp",
   "id": "feat-4857",
   "kind": "feat",
   "nameEn": "Boundless Reprisals",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tactics",
   "theme": "theme-tactics",
   "x": 648,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Redirect_Attack_Icon.webp",
   "id": "feat-1247",
   "kind": "feat",
   "nameEn": "Reflecting Riposte",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4831",
     "feat-4811",
     "feat-4828"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4831",
   "theme": "theme-dual",
   "x": 1296,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shadow_Step_Icon.webp",
   "id": "feat-2754",
   "kind": "feat",
   "nameEn": "Sever Space",
   "level": 20,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": -200,
   "y": 1730,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Action_Surge_Icon.webp",
   "id": "feat-4858",
   "kind": "feat",
   "nameEn": "Ultimate Flexibility",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1096,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Steadfast_Strike_Icon.webp",
   "id": "feat-4859",
   "kind": "feat",
   "nameEn": "Weapon Supremacy",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1296,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-power",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     190
    ],
    [
     -748,
     190
    ],
    [
     -748,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-charge",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     190
    ],
    [
     -300,
     190
    ],
    [
     -300,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-control",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     -190
    ],
    [
     520.5,
     -190
    ],
    [
     520.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-dual",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     190
    ],
    [
     996,
     190
    ],
    [
     996,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-duel",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     -190
    ],
    [
     -1197,
     -190
    ],
    [
     -1197,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-shield",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     -190
    ],
    [
     -355.5,
     -190
    ],
    [
     -355.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-ranged",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     -190
    ],
    [
     1196.5,
     -190
    ],
    [
     1196.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-tactics",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     190
    ],
    [
     548,
     190
    ],
    [
     548,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-mastery",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     190
    ],
    [
     -1196,
     190
    ],
    [
     -1196,
     300
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3622",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -430
    ],
    [
     -455,
     -430
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4768",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     430
    ],
    [
     648,
     430
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4769",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     430
    ],
    [
     896,
     430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-1087",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -430
    ],
    [
     -255,
     -430
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4770",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -430
    ],
    [
     -1297,
     -430
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4771",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -430
    ],
    [
     1297,
     -430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4772",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -340
    ],
    [
     -555,
     -340
    ],
    [
     -555,
     -430
    ],
    [
     -655,
     -430
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4773",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -430
    ],
    [
     421,
     -430
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4774",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     430
    ],
    [
     -200,
     430
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4775",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     430
    ],
    [
     -648,
     430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4776",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -560
    ],
    [
     -455,
     -560
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4777",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -560
    ],
    [
     1097,
     -560
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4778",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -560
    ],
    [
     -1097,
     -560
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4779",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -470
    ],
    [
     321,
     -470
    ],
    [
     321,
     -560
    ],
    [
     221,
     -560
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4780",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -470
    ],
    [
     721,
     -470
    ],
    [
     721,
     -560
    ],
    [
     821,
     -560
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3623",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -560
    ],
    [
     -255,
     -560
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-1722",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -560
    ],
    [
     421,
     -560
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4781",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -470
    ],
    [
     -997,
     -470
    ],
    [
     -997,
     -560
    ],
    [
     -897,
     -560
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4782",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     560
    ],
    [
     -648,
     560
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4783",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     560
    ],
    [
     1096,
     560
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4784",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -560
    ],
    [
     -1297,
     -560
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4785",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -560
    ],
    [
     1297,
     -560
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4786",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -560
    ],
    [
     621,
     -560
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-3626",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     560
    ],
    [
     648,
     560
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4787",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     690
    ],
    [
     0,
     690
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-9023",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -690
    ],
    [
     421,
     -690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4788",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -690
    ],
    [
     1097,
     -690
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4789",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     690
    ],
    [
     1096,
     690
    ]
   ]
  },
  {
   "from": "feat-1087",
   "to": "feat-1088",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -255,
     -430
    ],
    [
     -155,
     -430
    ],
    [
     -155,
     -690
    ],
    [
     -55,
     -690
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-2275",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     690
    ],
    [
     -400,
     690
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-7237",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     690
    ],
    [
     -848,
     690
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-3573",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     690
    ],
    [
     -1096,
     690
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3630",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -690
    ],
    [
     -455,
     -690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4790",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -690
    ],
    [
     1297,
     -690
    ]
   ]
  },
  {
   "from": "feat-4779",
   "to": "feat-4791",
   "kind": "or",
   "primary": true,
   "points": [
    [
     221,
     -560
    ],
    [
     121,
     -560
    ],
    [
     121,
     -690
    ],
    [
     221,
     -690
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4792",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     690
    ],
    [
     896,
     690
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4793",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -690
    ],
    [
     -255,
     -690
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4794",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -690
    ],
    [
     621,
     -690
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4795",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     690
    ],
    [
     -648,
     690
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4796",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     650
    ],
    [
     1196,
     650
    ],
    [
     1196,
     690
    ],
    [
     1296,
     690
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4797",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     820
    ],
    [
     -1096,
     820
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4798",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     820
    ],
    [
     648,
     820
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4799",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     820
    ],
    [
     -648,
     820
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4800",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -820
    ],
    [
     621,
     -820
    ]
   ]
  },
  {
   "from": "feat-4775",
   "to": "feat-4801",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -648,
     430
    ],
    [
     -548,
     430
    ],
    [
     -548,
     820
    ],
    [
     -448,
     820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4802",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -820
    ],
    [
     -255,
     -820
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-3574",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     820
    ],
    [
     -1296,
     820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4803",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -730
    ],
    [
     -155,
     -730
    ],
    [
     -155,
     -820
    ],
    [
     -55,
     -820
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4804",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     820
    ],
    [
     448,
     820
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4805",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -820
    ],
    [
     1097,
     -820
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4806",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     780
    ],
    [
     348,
     780
    ],
    [
     348,
     820
    ],
    [
     248,
     820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3634",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -820
    ],
    [
     -455,
     -820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4807",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -730
    ],
    [
     -555,
     -730
    ],
    [
     -555,
     -820
    ],
    [
     -655,
     -820
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-7268",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     820
    ],
    [
     -848,
     820
    ]
   ]
  },
  {
   "from": "feat-4788",
   "to": "feat-4808",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1097,
     -690
    ],
    [
     997,
     -690
    ],
    [
     997,
     -820
    ],
    [
     897,
     -820
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4809",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     950
    ],
    [
     -1296,
     950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-9026",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     950
    ],
    [
     -400,
     950
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4810",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     950
    ],
    [
     448,
     950
    ]
   ]
  },
  {
   "from": "feat-4781",
   "to": "feat-4811",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -897,
     -560
    ],
    [
     -797,
     -560
    ],
    [
     -797,
     -950
    ],
    [
     -897,
     -950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4812",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     950
    ],
    [
     -200,
     950
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-1091",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     950
    ],
    [
     648,
     950
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4813",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -950
    ],
    [
     1297,
     -950
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-3635",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     910
    ],
    [
     348,
     910
    ],
    [
     348,
     950
    ],
    [
     248,
     950
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4814",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -950
    ],
    [
     1097,
     -950
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4815",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -950
    ],
    [
     621,
     -950
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4816",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -950
    ],
    [
     -255,
     -950
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4817",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     950
    ],
    [
     -1096,
     950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-9027",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     910
    ],
    [
     -500,
     910
    ],
    [
     -500,
     950
    ],
    [
     -600,
     950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4818",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     910
    ],
    [
     -100,
     910
    ],
    [
     -100,
     950
    ],
    [
     0,
     950
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4819",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -1080
    ],
    [
     -1297,
     -1080
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4820",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -1080
    ],
    [
     -1097,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4794",
   "to": "feat-4821",
   "kind": "req",
   "primary": true,
   "points": [
    [
     621,
     -690
    ],
    [
     721,
     -690
    ],
    [
     721,
     -1080
    ],
    [
     621,
     -1080
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4822",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1080
    ],
    [
     -1296,
     1080
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4131",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     1080
    ],
    [
     -848,
     1080
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4823",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -1080
    ],
    [
     1297,
     -1080
    ]
   ]
  },
  {
   "from": "theme-control",
   "to": "feat-4824",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     520.5,
     -300
    ],
    [
     521,
     -300
    ],
    [
     521,
     -1080
    ],
    [
     421,
     -1080
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4825",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     1080
    ],
    [
     448,
     1080
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4826",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     1080
    ],
    [
     -648,
     1080
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4827",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     1080
    ],
    [
     -200,
     1080
    ]
   ]
  },
  {
   "from": "feat-7237",
   "to": "feat-7238",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -848,
     690
    ],
    [
     -948,
     690
    ],
    [
     -948,
     1080
    ],
    [
     -1048,
     1080
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-9028",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     1080
    ],
    [
     -400,
     1080
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4828",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -1080
    ],
    [
     -455,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4787",
   "to": "feat-4829",
   "kind": "req",
   "primary": true,
   "points": [
    [
     0,
     690
    ],
    [
     100,
     690
    ],
    [
     100,
     1080
    ],
    [
     0,
     1080
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4830",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     1080
    ],
    [
     648,
     1080
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4831",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     1080
    ],
    [
     1096,
     1080
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     1210
    ],
    [
     -848,
     1210
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4833",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     1210
    ],
    [
     -400,
     1210
    ]
   ]
  },
  {
   "from": "feat-4781",
   "to": "feat-4834",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -897,
     -560
    ],
    [
     -797,
     -560
    ],
    [
     -797,
     -1210
    ],
    [
     -897,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4779",
   "to": "feat-4835",
   "kind": "or",
   "primary": true,
   "points": [
    [
     221,
     -560
    ],
    [
     121,
     -560
    ],
    [
     121,
     -1210
    ],
    [
     221,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4811",
   "to": "feat-4836",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -897,
     -950
    ],
    [
     -997,
     -950
    ],
    [
     -997,
     -1210
    ],
    [
     -1097,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4813",
   "to": "feat-4837",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1297,
     -950
    ],
    [
     1397,
     -950
    ],
    [
     1397,
     -1210
    ],
    [
     1297,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4784",
   "to": "feat-4838",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1297,
     -560
    ],
    [
     -1397,
     -560
    ],
    [
     -1397,
     -1210
    ],
    [
     -1297,
     -1210
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4839",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -355.5,
     -300
    ],
    [
     -355,
     -300
    ],
    [
     -355,
     -1210
    ],
    [
     -455,
     -1210
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4840",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -1340
    ],
    [
     -1297,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4841",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1340
    ],
    [
     -1096,
     1340
    ]
   ]
  },
  {
   "from": "theme-duel",
   "to": "feat-4842",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1197,
     -300
    ],
    [
     -1197,
     -1340
    ],
    [
     -1097,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4811",
   "to": "feat-4843",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -897,
     -950
    ],
    [
     -997,
     -950
    ],
    [
     -997,
     -1340
    ],
    [
     -897,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4831",
   "to": "feat-4844",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1096,
     1080
    ],
    [
     1196,
     1080
    ],
    [
     1196,
     1340
    ],
    [
     1296,
     1340
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4845",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     1340
    ],
    [
     448,
     1340
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-9029",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     1340
    ],
    [
     648,
     1340
    ]
   ]
  },
  {
   "from": "theme-dual",
   "to": "feat-4846",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     996,
     300
    ],
    [
     996,
     1340
    ],
    [
     896,
     1340
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4847",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     1340
    ],
    [
     -648,
     1340
    ]
   ]
  },
  {
   "from": "feat-4769",
   "to": "feat-4848",
   "kind": "req",
   "primary": true,
   "points": [
    [
     896,
     430
    ],
    [
     796,
     430
    ],
    [
     796,
     1470
    ],
    [
     896,
     1470
    ]
   ]
  },
  {
   "from": "feat-4803",
   "to": "feat-4849",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -55,
     -820
    ],
    [
     45,
     -820
    ],
    [
     45,
     -1470
    ],
    [
     -55,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4845",
   "to": "feat-4850",
   "kind": "req",
   "primary": true,
   "points": [
    [
     448,
     1340
    ],
    [
     348,
     1340
    ],
    [
     348,
     1470
    ],
    [
     448,
     1470
    ]
   ]
  },
  {
   "from": "feat-4808",
   "to": "feat-4851",
   "kind": "req",
   "primary": true,
   "points": [
    [
     897,
     -820
    ],
    [
     797,
     -820
    ],
    [
     797,
     -1470
    ],
    [
     897,
     -1470
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-7269",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -1470
    ],
    [
     1097,
     -1470
    ]
   ]
  },
  {
   "from": "theme-power",
   "to": "feat-4852",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -748,
     300
    ],
    [
     -748,
     1470
    ],
    [
     -648,
     1470
    ]
   ]
  },
  {
   "from": "feat-4796",
   "to": "feat-4853",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1296,
     690
    ],
    [
     1396,
     690
    ],
    [
     1396,
     1470
    ],
    [
     1296,
     1470
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4854",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1196.5,
     -300
    ],
    [
     1197,
     -300
    ],
    [
     1197,
     -1600
    ],
    [
     1297,
     -1600
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4855",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1600
    ],
    [
     -1096,
     1600
    ]
   ]
  },
  {
   "from": "feat-4822",
   "to": "feat-4856",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1296,
     1080
    ],
    [
     -1396,
     1080
    ],
    [
     -1396,
     1600
    ],
    [
     -1296,
     1600
    ]
   ]
  },
  {
   "from": "theme-tactics",
   "to": "feat-4857",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     548,
     300
    ],
    [
     548,
     1730
    ],
    [
     648,
     1730
    ]
   ]
  },
  {
   "from": "feat-4831",
   "to": "feat-1247",
   "kind": "or",
   "primary": true,
   "points": [
    [
     1096,
     1080
    ],
    [
     1196,
     1080
    ],
    [
     1196,
     1730
    ],
    [
     1296,
     1730
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-2754",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -300,
     300
    ],
    [
     -300,
     1730
    ],
    [
     -200,
     1730
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4858",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1730
    ],
    [
     -1096,
     1730
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-4859",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1730
    ],
    [
     -1296,
     1730
    ]
   ]
  }
 ]
};
