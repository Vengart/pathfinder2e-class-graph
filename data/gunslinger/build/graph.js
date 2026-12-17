// Сгенерировано tools/build-class-aon.mjs gunslinger — не редактируйте вручную (правьте data/gunslinger/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "gunslinger",
  "className": "Gunslinger",
  "classGen": "ганслингера",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=20",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:36:47.805Z",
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
  "cardGroups": [
   {
    "id": "group-way",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs gunslinger",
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
   "minX": -1122,
   "maxX": 1149,
   "minY": -1690,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1102,
     "maxX": 1102,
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
     "minX": -1102,
     "maxX": 1129,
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
   "image": "Class_Gunslinger_Badge.webp",
   "id": "root",
   "kind": "root",
   "nameEn": "Gunslinger",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-way",
   "kind": "group",
   "level": 0
  },
  {
   "image": "fighter/Mobile_Shot_Icon.webp",
   "id": "way-way-of-the-drifter",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Drifter",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Duellers_Enthusiasm_Icon.webp",
   "id": "way-way-of-the-pistolero",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Pistolero",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Blinding_Shot_Icon.webp",
   "id": "way-way-of-the-sniper",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Sniper",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "way-way-of-the-spellshot",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Spellshot",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "way-way-of-the-triggerbrand",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Triggerbrand",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Shield_Master_Icon.webp",
   "id": "way-way-of-the-vanguard",
   "kind": "option",
   "group": "group-way",
   "nameEn": "Way of the Vanguard",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Sharpshooter_Low_Ground_Icon.webp",
   "id": "theme-shot",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 529,
   "y": 300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "fighter/Fast_Hands_Icon.webp",
   "id": "theme-reload",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -702,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Booming_Blade_Icon.webp",
   "id": "theme-melee",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -702,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "fighter/Indomitable_Icon.webp",
   "id": "theme-grit",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 702,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Knock_Icon.webp",
   "id": "feat-3154",
   "kind": "feat",
   "nameEn": "Blast Lock",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Volley_Icon.webp",
   "id": "feat-3155",
   "kind": "feat",
   "nameEn": "Cover Fire",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 829,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Crossbow_Expert_Point-Blank_Icon.webp",
   "id": "feat-3156",
   "kind": "feat",
   "nameEn": "Crossbow Crack Shot",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-3294",
   "kind": "feat",
   "nameEn": "Dual-Weapon Reload (Gunslinger)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Evasion_Icon.webp",
   "id": "feat-3157",
   "kind": "feat",
   "nameEn": "Hit the Dirt!",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 1002,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "feat-3158",
   "kind": "feat",
   "nameEn": "Munitions Crafter",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -1002,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Duelling_Icon.webp",
   "id": "feat-3159",
   "kind": "feat",
   "nameEn": "Sword and Pistol",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -602,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Pommel_Strike_Icon.webp",
   "id": "feat-9021",
   "kind": "feat",
   "nameEn": "Bullet and a Broadside",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -802,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Defence_Icon.webp",
   "id": "feat-3160",
   "kind": "feat",
   "nameEn": "Defensive Armaments",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Distracting_Strike_Melee_Icon.webp",
   "id": "feat-3161",
   "kind": "feat",
   "nameEn": "Fake Out",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -402,
   "y": 560,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "feat-3162",
   "kind": "feat",
   "nameEn": "Pistol Twirl",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -202,
   "y": 560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Action_Surge_Icon.webp",
   "id": "feat-4869",
   "kind": "feat",
   "nameEn": "Quick Draw",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -1002,
   "y": 560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Reckless_Attack_Icon.webp",
   "id": "feat-3163",
   "kind": "feat",
   "nameEn": "Risky Reload",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -802,
   "y": 560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-3164",
   "kind": "feat",
   "nameEn": "Warning Shot",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Melfs_Acid_Arrow_Icon.webp",
   "id": "feat-3165",
   "kind": "feat",
   "nameEn": "Alchemical Shot",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-3166",
   "kind": "feat",
   "nameEn": "Black Powder Boost",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -1002,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-4053",
   "kind": "feat",
   "nameEn": "Greenwatch Initiate",
   "level": 4,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 402,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-3167",
   "kind": "feat",
   "nameEn": "Instant Backup",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -402,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Flourish_Icon.webp",
   "id": "feat-4127",
   "kind": "feat",
   "nameEn": "Ostentatious Reload",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "feat-3168",
   "kind": "feat",
   "nameEn": "Paired Shots",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-4875",
   "kind": "feat",
   "nameEn": "Running Reload",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -802,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Archery_Icon.webp",
   "id": "feat-3169",
   "kind": "feat",
   "nameEn": "Advanced Shooter",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Produce_Flame_Icon.webp",
   "id": "feat-3170",
   "kind": "feat",
   "nameEn": "Cauterize",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -1002,
   "y": -820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "feat-4054",
   "kind": "feat",
   "nameEn": "Defy Fey",
   "level": 6,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4053"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4053",
   "theme": "theme-grit",
   "x": 202,
   "y": -820,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "fighter/Evasive_Footwork_Icon.webp",
   "id": "feat-3171",
   "kind": "feat",
   "nameEn": "Drifter's Juke",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-drifter"
    ]
   ],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 802,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "feat-4055",
   "kind": "feat",
   "nameEn": "Fey Tracker",
   "level": 6,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4053"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4053",
   "theme": "theme-grit",
   "x": 402,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Fancy_Footwork_Icon.webp",
   "id": "feat-9024",
   "kind": "feat",
   "nameEn": "Fight or Flight",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 602,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-3172",
   "kind": "feat",
   "nameEn": "Munitions Machinist",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3158"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3158",
   "theme": "theme-reload",
   "x": -1002,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-4128",
   "kind": "feat",
   "nameEn": "Nightwave Springing Reload",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brace_Melee_Icon.webp",
   "id": "feat-3173",
   "kind": "feat",
   "nameEn": "Phalanx Breaker",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-vanguard"
    ]
   ],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -802,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Goading_Attack_Melee_Icon.webp",
   "id": "feat-3174",
   "kind": "feat",
   "nameEn": "Pistolero's Challenge",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-pistolero"
    ]
   ],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -402,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-3175",
   "kind": "feat",
   "nameEn": "Scatter Blast",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Dirty_Trick_Sand_Toss_Icon.webp",
   "id": "feat-9025",
   "kind": "feat",
   "nameEn": "Seize an Advantage",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -2,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sharpshooter_All_In_Icon.webp",
   "id": "feat-3176",
   "kind": "feat",
   "nameEn": "Sniper's Aim",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-sniper"
    ]
   ],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 229,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Fiery_Shot_Icon.webp",
   "id": "feat-4038",
   "kind": "feat",
   "nameEn": "Triggerbrand Salvo",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "way-way-of-the-triggerbrand"
    ]
   ],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -602,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Arrow_Icon.webp",
   "id": "feat-3177",
   "kind": "feat",
   "nameEn": "Bullet Split",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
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
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -602,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-4056",
   "kind": "feat",
   "nameEn": "Greenwatch Veteran",
   "level": 8,
   "actions": "4",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 602,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-3178",
   "kind": "feat",
   "nameEn": "Grit and Tenacity",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 802,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "feat-3179",
   "kind": "feat",
   "nameEn": "Leap and Fire",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3157"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3157",
   "theme": "theme-grit",
   "x": 1002,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-3180",
   "kind": "feat",
   "nameEn": "Smoke Curtain",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 402,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Main_Hand_Attack_Icon.webp",
   "id": "feat-3181",
   "kind": "feat",
   "nameEn": "Stab and Blast",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -802,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "feat-4057",
   "kind": "feat",
   "nameEn": "Unseen Passage",
   "level": 8,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 202,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-3182",
   "kind": "feat",
   "nameEn": "Called Shot",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 29,
   "y": 1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Deflect_Missiles_Icon.webp",
   "id": "feat-3183",
   "kind": "feat",
   "nameEn": "Deflecting Shot",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "feat-4058",
   "kind": "feat",
   "nameEn": "Greenwatcher",
   "level": 10,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4054"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4054",
   "theme": "theme-grit",
   "x": 2,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Diving_Strike_Icon.webp",
   "id": "feat-9028",
   "kind": "feat",
   "nameEn": "Halyard Strike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -402,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-3184",
   "kind": "feat",
   "nameEn": "Penetrating Fire",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "feat-3185",
   "kind": "feat",
   "nameEn": "Precious Munitions",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3172"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3172",
   "theme": "theme-reload",
   "x": -1002,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-3186",
   "kind": "feat",
   "nameEn": "Rebounding Assault",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -802,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Redirect_Attack_Icon.webp",
   "id": "feat-3187",
   "kind": "feat",
   "nameEn": "Redirecting Shot",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 1029,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Curving_Shot_Icon.webp",
   "id": "feat-3188",
   "kind": "feat",
   "nameEn": "Trick Shot",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 829,
   "y": 1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "feat-3189",
   "kind": "feat",
   "nameEn": "Twin Shot Knockdown",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 229,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "feat-3190",
   "kind": "feat",
   "nameEn": "Blood in the Air",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 229,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-3191",
   "kind": "feat",
   "nameEn": "Deadeye",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 29,
   "y": 1210,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-3192",
   "kind": "feat",
   "nameEn": "Flesh Wound",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-3193",
   "kind": "feat",
   "nameEn": "Ricochet Shot",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 829,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-3194",
   "kind": "feat",
   "nameEn": "Shattering Shot",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-3195",
   "kind": "feat",
   "nameEn": "Shooter's Camouflage",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 602,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-3196",
   "kind": "feat",
   "nameEn": "Unshakable Grit",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3178"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3178",
   "theme": "theme-grit",
   "x": 1002,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-3197",
   "kind": "feat",
   "nameEn": "Blast Tackle",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-vanguard"
    ]
   ],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -802,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Rakish_Audacity_Icon.webp",
   "id": "feat-3198",
   "kind": "feat",
   "nameEn": "Come at Me!",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3174"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3174",
   "theme": "theme-melee",
   "x": -202,
   "y": -1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-3199",
   "kind": "feat",
   "nameEn": "Dance of Thunder",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blur_Icon.webp",
   "id": "feat-3200",
   "kind": "feat",
   "nameEn": "Disruptive Blur",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-drifter"
    ]
   ],
   "forbids": [],
   "parentId": "theme-grit",
   "theme": "theme-grit",
   "x": 802,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Improved_Critical_Hit_Icon.webp",
   "id": "feat-3201",
   "kind": "feat",
   "nameEn": "Headshot",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "way-way-of-the-sniper"
    ]
   ],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 1340,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "fighter/Panache_Icon.webp",
   "id": "feat-3202",
   "kind": "feat",
   "nameEn": "Showstopper",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3162"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3162",
   "theme": "theme-reload",
   "x": -202,
   "y": 1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-9029",
   "kind": "feat",
   "nameEn": "Think Twice",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -402,
   "y": -1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-4039",
   "kind": "feat",
   "nameEn": "Triggerbrand Blitz",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "way-way-of-the-triggerbrand"
    ]
   ],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -602,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Bonus_Armour_Class_Icon.webp",
   "id": "feat-3203",
   "kind": "feat",
   "nameEn": "Two-Weapon Fusillade",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-melee",
   "theme": "theme-melee",
   "x": -1002,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Power_Word_Kill_Icon.webp",
   "id": "feat-3204",
   "kind": "feat",
   "nameEn": "Fatal Bullet",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-3205",
   "kind": "feat",
   "nameEn": "Hair Trigger",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-3206",
   "kind": "feat",
   "nameEn": "Instant Return",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -802,
   "y": 1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-3207",
   "kind": "feat",
   "nameEn": "Ricochet Master",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3193"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3193",
   "theme": "theme-shot",
   "x": 829,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hamstring_Shot_Icon.webp",
   "id": "feat-3208",
   "kind": "feat",
   "nameEn": "Final Shot",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 229,
   "y": 1600,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-3209",
   "kind": "feat",
   "nameEn": "Piercing Critical",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 629,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "feat-3211",
   "kind": "feat",
   "nameEn": "Reach for the Stars",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3166"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3166",
   "theme": "theme-melee",
   "x": -1002,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/True_Strike_Icon.webp",
   "id": "feat-3210",
   "kind": "feat",
   "nameEn": "Unerring Shot",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shot",
   "theme": "theme-shot",
   "x": 429,
   "y": 1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "feat-3212",
   "kind": "feat",
   "nameEn": "Perfect Readiness",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -802,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-3213",
   "kind": "feat",
   "nameEn": "Ricochet Legend",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3207"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3207",
   "theme": "theme-shot",
   "x": 829,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-3214",
   "kind": "feat",
   "nameEn": "Slinger's Reflexes",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-reload",
   "theme": "theme-reload",
   "x": -602,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-shot",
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
     529,
     190
    ],
    [
     529,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-reload",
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
     -702,
     190
    ],
    [
     -702,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-melee",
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
     -702,
     -190
    ],
    [
     -702,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-grit",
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
     702,
     -190
    ],
    [
     702,
     -300
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3154",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     430
    ],
    [
     629,
     430
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3155",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     390
    ],
    [
     729,
     390
    ],
    [
     729,
     430
    ],
    [
     829,
     430
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3156",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     430
    ],
    [
     429,
     430
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3294",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     430
    ],
    [
     -602,
     430
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3157",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -430
    ],
    [
     1002,
     -430
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3158",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     430
    ],
    [
     -1002,
     430
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3159",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -430
    ],
    [
     -602,
     -430
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-9021",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -560
    ],
    [
     -802,
     -560
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3160",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     560
    ],
    [
     -602,
     560
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3161",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     520
    ],
    [
     -502,
     520
    ],
    [
     -502,
     560
    ],
    [
     -402,
     560
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3162",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     520
    ],
    [
     -302,
     520
    ],
    [
     -302,
     560
    ],
    [
     -202,
     560
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-4869",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     520
    ],
    [
     -902,
     520
    ],
    [
     -902,
     560
    ],
    [
     -1002,
     560
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3163",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     560
    ],
    [
     -802,
     560
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3164",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     560
    ],
    [
     629,
     560
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3165",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     690
    ],
    [
     629,
     690
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3166",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -690
    ],
    [
     -1002,
     -690
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-4053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -690
    ],
    [
     402,
     -690
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3167",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     650
    ],
    [
     -502,
     650
    ],
    [
     -502,
     690
    ],
    [
     -402,
     690
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-4127",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     690
    ],
    [
     -602,
     690
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3168",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     690
    ],
    [
     429,
     690
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-4875",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     690
    ],
    [
     -802,
     690
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3169",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     820
    ],
    [
     429,
     820
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3170",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -730
    ],
    [
     -902,
     -730
    ],
    [
     -902,
     -820
    ],
    [
     -1002,
     -820
    ]
   ]
  },
  {
   "from": "feat-4053",
   "to": "feat-4054",
   "kind": "req",
   "primary": true,
   "points": [
    [
     402,
     -690
    ],
    [
     302,
     -690
    ],
    [
     302,
     -820
    ],
    [
     202,
     -820
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3171",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -820
    ],
    [
     802,
     -820
    ]
   ]
  },
  {
   "from": "feat-4053",
   "to": "feat-4055",
   "kind": "req",
   "primary": true,
   "points": [
    [
     402,
     -690
    ],
    [
     302,
     -690
    ],
    [
     302,
     -820
    ],
    [
     402,
     -820
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-9024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -820
    ],
    [
     602,
     -820
    ]
   ]
  },
  {
   "from": "feat-3158",
   "to": "feat-3172",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1002,
     430
    ],
    [
     -1102,
     430
    ],
    [
     -1102,
     820
    ],
    [
     -1002,
     820
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-4128",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     820
    ],
    [
     -602,
     820
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3173",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -820
    ],
    [
     -802,
     -820
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3174",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -730
    ],
    [
     -502,
     -730
    ],
    [
     -502,
     -820
    ],
    [
     -402,
     -820
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3175",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     820
    ],
    [
     629,
     820
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-9025",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -730
    ],
    [
     -102,
     -730
    ],
    [
     -102,
     -820
    ],
    [
     -2,
     -820
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3176",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     780
    ],
    [
     329,
     780
    ],
    [
     329,
     820
    ],
    [
     229,
     820
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-4038",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -820
    ],
    [
     -602,
     -820
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3177",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     950
    ],
    [
     629,
     950
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-9026",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -950
    ],
    [
     -602,
     -950
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-4056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -950
    ],
    [
     602,
     -950
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3178",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -950
    ],
    [
     802,
     -950
    ]
   ]
  },
  {
   "from": "feat-3157",
   "to": "feat-3179",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1002,
     -430
    ],
    [
     1102,
     -430
    ],
    [
     1102,
     -950
    ],
    [
     1002,
     -950
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3180",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -860
    ],
    [
     502,
     -860
    ],
    [
     502,
     -950
    ],
    [
     402,
     -950
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3181",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -950
    ],
    [
     -802,
     -950
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-4057",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -860
    ],
    [
     302,
     -860
    ],
    [
     302,
     -950
    ],
    [
     202,
     -950
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3182",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1040
    ],
    [
     129,
     1040
    ],
    [
     129,
     1080
    ],
    [
     29,
     1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3183",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1080
    ],
    [
     429,
     1080
    ]
   ]
  },
  {
   "from": "feat-4054",
   "to": "feat-4058",
   "kind": "req",
   "primary": true,
   "points": [
    [
     202,
     -820
    ],
    [
     102,
     -820
    ],
    [
     102,
     -1080
    ],
    [
     2,
     -1080
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-9028",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1080
    ],
    [
     -402,
     -1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3184",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1080
    ],
    [
     629,
     1080
    ]
   ]
  },
  {
   "from": "feat-3172",
   "to": "feat-3185",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1002,
     820
    ],
    [
     -902,
     820
    ],
    [
     -902,
     1080
    ],
    [
     -1002,
     1080
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3186",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1080
    ],
    [
     -802,
     -1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3187",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1040
    ],
    [
     929,
     1040
    ],
    [
     929,
     1080
    ],
    [
     1029,
     1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3188",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1040
    ],
    [
     729,
     1040
    ],
    [
     729,
     1080
    ],
    [
     829,
     1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3189",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1040
    ],
    [
     329,
     1040
    ],
    [
     329,
     1080
    ],
    [
     229,
     1080
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3190",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1170
    ],
    [
     329,
     1170
    ],
    [
     329,
     1210
    ],
    [
     229,
     1210
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3191",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1170
    ],
    [
     129,
     1170
    ],
    [
     129,
     1210
    ],
    [
     29,
     1210
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3192",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1210
    ],
    [
     429,
     1210
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3193",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1170
    ],
    [
     729,
     1170
    ],
    [
     729,
     1210
    ],
    [
     829,
     1210
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3194",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1210
    ],
    [
     629,
     1210
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3195",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -1210
    ],
    [
     602,
     -1210
    ]
   ]
  },
  {
   "from": "feat-3178",
   "to": "feat-3196",
   "kind": "req",
   "primary": true,
   "points": [
    [
     802,
     -950
    ],
    [
     902,
     -950
    ],
    [
     902,
     -1210
    ],
    [
     1002,
     -1210
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3197",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1340
    ],
    [
     -802,
     -1340
    ]
   ]
  },
  {
   "from": "feat-3174",
   "to": "feat-3198",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -402,
     -820
    ],
    [
     -302,
     -820
    ],
    [
     -302,
     -1340
    ],
    [
     -202,
     -1340
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3199",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1340
    ],
    [
     629,
     1340
    ]
   ]
  },
  {
   "from": "theme-grit",
   "to": "feat-3200",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     702,
     -300
    ],
    [
     702,
     -1340
    ],
    [
     802,
     -1340
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3201",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1340
    ],
    [
     429,
     1340
    ]
   ]
  },
  {
   "from": "feat-3162",
   "to": "feat-3202",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -202,
     560
    ],
    [
     -102,
     560
    ],
    [
     -102,
     1340
    ],
    [
     -202,
     1340
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-9029",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1250
    ],
    [
     -502,
     -1250
    ],
    [
     -502,
     -1340
    ],
    [
     -402,
     -1340
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-4039",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1340
    ],
    [
     -602,
     -1340
    ]
   ]
  },
  {
   "from": "theme-melee",
   "to": "feat-3203",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     -300
    ],
    [
     -702,
     -1250
    ],
    [
     -902,
     -1250
    ],
    [
     -902,
     -1340
    ],
    [
     -1002,
     -1340
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3204",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1470
    ],
    [
     429,
     1470
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3205",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     1470
    ],
    [
     -602,
     1470
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3206",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     1470
    ],
    [
     -802,
     1470
    ]
   ]
  },
  {
   "from": "feat-3193",
   "to": "feat-3207",
   "kind": "req",
   "primary": true,
   "points": [
    [
     829,
     1210
    ],
    [
     929,
     1210
    ],
    [
     929,
     1470
    ],
    [
     829,
     1470
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3208",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1560
    ],
    [
     329,
     1560
    ],
    [
     329,
     1600
    ],
    [
     229,
     1600
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3209",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1600
    ],
    [
     629,
     1600
    ]
   ]
  },
  {
   "from": "feat-3166",
   "to": "feat-3211",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1002,
     -690
    ],
    [
     -1102,
     -690
    ],
    [
     -1102,
     -1600
    ],
    [
     -1002,
     -1600
    ]
   ]
  },
  {
   "from": "theme-shot",
   "to": "feat-3210",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     529,
     300
    ],
    [
     529,
     1600
    ],
    [
     429,
     1600
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3212",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     1730
    ],
    [
     -802,
     1730
    ]
   ]
  },
  {
   "from": "feat-3207",
   "to": "feat-3213",
   "kind": "req",
   "primary": true,
   "points": [
    [
     829,
     1470
    ],
    [
     729,
     1470
    ],
    [
     729,
     1730
    ],
    [
     829,
     1730
    ]
   ]
  },
  {
   "from": "theme-reload",
   "to": "feat-3214",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -702,
     300
    ],
    [
     -702,
     1730
    ],
    [
     -602,
     1730
    ]
   ]
  }
 ]
};
