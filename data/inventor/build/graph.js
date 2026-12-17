// Сгенерировано tools/build-class-aon.mjs inventor — не редактируйте вручную (правьте data/inventor/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "inventor",
  "className": "Inventor",
  "classGen": "изобретателя",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=19",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:36:53.034Z",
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
    "id": "group-innovation",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs inventor",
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
   "minX": -608,
   "maxX": 608,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -588,
     "maxX": 588,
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
      },
      {
       "level": 20,
       "y": -1730
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -552,
     "maxX": 524,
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
   "image": "wizard/Class_Rogue_Thief_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Inventor",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-innovation",
   "kind": "group",
   "level": 0
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "innovation-armor",
   "kind": "option",
   "group": "group-innovation",
   "nameEn": "Armor",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "innovation-construct",
   "kind": "option",
   "group": "group-innovation",
   "nameEn": "Construct",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Fire_Bolt_Icon.webp",
   "id": "innovation-light-mortar",
   "kind": "option",
   "group": "group-innovation",
   "nameEn": "Light Mortar",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "innovation-weapon",
   "kind": "option",
   "group": "group-innovation",
   "nameEn": "Weapon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "theme-innovation",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 124,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "theme-construct",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -488,
   "y": -300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "theme-unstable",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 188,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "theme-gadget",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -352,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-3044",
   "kind": "feat",
   "nameEn": "Built-In Tools",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "feat-3045",
   "kind": "feat",
   "nameEn": "Explosive Leap",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-3046",
   "kind": "feat",
   "nameEn": "Haphazard Repair",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-3047",
   "kind": "feat",
   "nameEn": "No! No! I Created You!",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct",
     "feat-3048"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3048",
   "theme": "theme-construct",
   "x": -188,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "feat-3048",
   "kind": "feat",
   "nameEn": "Prototype Companion",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-construct",
   "theme": "theme-construct",
   "x": -388,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Disarming_Attack_Melee_Icon.webp",
   "id": "feat-3049",
   "kind": "feat",
   "nameEn": "Tamper",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -452,
   "y": 430,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-3050",
   "kind": "feat",
   "nameEn": "Variable Core",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-3051",
   "kind": "feat",
   "nameEn": "Collapse Armor",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Transmuters_Stone_passive_feature_Icon.webp",
   "id": "feat-3052",
   "kind": "feat",
   "nameEn": "Collapse Construct",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 424,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Grease_Icon.webp",
   "id": "feat-7073",
   "kind": "feat",
   "nameEn": "Oil Fire",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -560,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-3053",
   "kind": "feat",
   "nameEn": "Reverse Engineer",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -252,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Produce_Flame_Icon.webp",
   "id": "feat-3054",
   "kind": "feat",
   "nameEn": "Searing Restoration",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-7074",
   "kind": "feat",
   "nameEn": "Wukong Extension",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-3055",
   "kind": "feat",
   "nameEn": "Advanced Construct Companion",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct",
     "feat-3048"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3048",
   "theme": "theme-construct",
   "x": -188,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-3056",
   "kind": "feat",
   "nameEn": "Diving Armor",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-3057",
   "kind": "feat",
   "nameEn": "Dual-Form Weapon",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fist_of_Unbroken_Air_Icon.webp",
   "id": "feat-7075",
   "kind": "feat",
   "nameEn": "Duo Dragon Kick",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct"
    ]
   ],
   "forbids": [],
   "parentId": "theme-construct",
   "theme": "theme-construct",
   "x": -388,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fast_Hands_Icon.webp",
   "id": "feat-3058",
   "kind": "feat",
   "nameEn": "Gadget Specialist",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -252,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "feat-3059",
   "kind": "feat",
   "nameEn": "Megaton Strike",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor",
     "innovation-construct",
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 424,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-3060",
   "kind": "feat",
   "nameEn": "Clockwork Celerity",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor",
     "innovation-construct",
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-3061",
   "kind": "feat",
   "nameEn": "Construct Shell",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct"
    ]
   ],
   "forbids": [],
   "parentId": "theme-construct",
   "theme": "theme-construct",
   "x": -388,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "feat-3062",
   "kind": "feat",
   "nameEn": "Megavolt",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -820,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-7076",
   "kind": "feat",
   "nameEn": "Silk Bracelet",
   "level": 6,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "innovation-armor",
     "innovation-construct",
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-3063",
   "kind": "feat",
   "nameEn": "Visual Fidelity",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -252,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-7077",
   "kind": "feat",
   "nameEn": "Xidao Sea Mine Drop",
   "level": 6,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-3056"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3056",
   "theme": "theme-innovation",
   "x": 24,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-3064",
   "kind": "feat",
   "nameEn": "Gigaton Strike",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3059"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3059",
   "theme": "theme-innovation",
   "x": 424,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-7078",
   "kind": "feat",
   "nameEn": "Guardian Lion Roar",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor",
     "innovation-construct",
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-3065",
   "kind": "feat",
   "nameEn": "Incredible Construct Companion",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3055"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3055",
   "theme": "theme-construct",
   "x": -188,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-3066",
   "kind": "feat",
   "nameEn": "Manifold Modifications",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-3067",
   "kind": "feat",
   "nameEn": "Overdrive Ally",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-3068",
   "kind": "feat",
   "nameEn": "Ubiquitous Gadgets",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3058"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3058",
   "theme": "theme-gadget",
   "x": -252,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "feat-3069",
   "kind": "feat",
   "nameEn": "Distracting Explosion",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shocking_Grasp_Icon.webp",
   "id": "feat-3070",
   "kind": "feat",
   "nameEn": "Electrify Armor",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-7079",
   "kind": "feat",
   "nameEn": "Geobukseon Retaliation",
   "level": 10,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-3071",
   "kind": "feat",
   "nameEn": "Helpful Tinkering",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-3072",
   "kind": "feat",
   "nameEn": "Lock On",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct"
    ]
   ],
   "forbids": [],
   "parentId": "theme-construct",
   "theme": "theme-construct",
   "x": -388,
   "y": -1080,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-3073",
   "kind": "feat",
   "nameEn": "Boost Modulation",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 88,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-7080",
   "kind": "feat",
   "nameEn": "Celestial Cacophony",
   "level": 12,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-3074",
   "kind": "feat",
   "nameEn": "Contingency Gadgets",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3058"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3058",
   "theme": "theme-gadget",
   "x": -252,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Frost_Icon.webp",
   "id": "feat-3075",
   "kind": "feat",
   "nameEn": "Deep Freeze",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-3076",
   "kind": "feat",
   "nameEn": "Gigavolt",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3062"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3062",
   "theme": "theme-unstable",
   "x": 488,
   "y": -1210,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-3077",
   "kind": "feat",
   "nameEn": "Shared Overdrive",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3067"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3067",
   "theme": "theme-unstable",
   "x": -112,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Grand_Slam_Icon.webp",
   "id": "feat-3078",
   "kind": "feat",
   "nameEn": "Explosive Maneuver",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "feat-3079",
   "kind": "feat",
   "nameEn": "Paragon Companion",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3065"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3065",
   "theme": "theme-construct",
   "x": -388,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Grant_Flight_Icon.webp",
   "id": "feat-3080",
   "kind": "feat",
   "nameEn": "Soaring Armor",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-3081",
   "kind": "feat",
   "nameEn": "Unstable Redundancies",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "feat-3082",
   "kind": "feat",
   "nameEn": "Just the Thing!",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -252,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-3083",
   "kind": "feat",
   "nameEn": "Persistent Boost",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-unstable",
   "theme": "theme-unstable",
   "x": 288,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Turn_the_Tide_Icon.webp",
   "id": "feat-3084",
   "kind": "feat",
   "nameEn": "You Failed to Account for… This!",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-gadget",
   "theme": "theme-gadget",
   "x": -452,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Great_Weapon_Master_Bonus_Damage_Icon.webp",
   "id": "feat-3085",
   "kind": "feat",
   "nameEn": "Devastating Weaponry",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disintegrate_Icon.webp",
   "id": "feat-3086",
   "kind": "feat",
   "nameEn": "Engine of Destruction",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-construct"
    ]
   ],
   "forbids": [],
   "parentId": "theme-construct",
   "theme": "theme-construct",
   "x": -388,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-3087",
   "kind": "feat",
   "nameEn": "Negate Damage",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 24,
   "y": 1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-3088",
   "kind": "feat",
   "nameEn": "Full Automation",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "innovation-armor",
     "innovation-construct",
     "innovation-weapon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-innovation",
   "theme": "theme-innovation",
   "x": 224,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-3089",
   "kind": "feat",
   "nameEn": "Ubiquitous Overdrive",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-3077"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3077",
   "theme": "theme-unstable",
   "x": -312,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-innovation",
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
     124,
     190
    ],
    [
     124,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-construct",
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
     -488,
     -190
    ],
    [
     -488,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-unstable",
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
     188,
     -190
    ],
    [
     188,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-gadget",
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
     -352,
     190
    ],
    [
     -352,
     300
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     430
    ],
    [
     224,
     430
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3045",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -430
    ],
    [
     88,
     -430
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3046",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -430
    ],
    [
     288,
     -430
    ]
   ]
  },
  {
   "from": "feat-3048",
   "to": "feat-3047",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -388,
     -430
    ],
    [
     -188,
     -430
    ]
   ]
  },
  {
   "from": "theme-construct",
   "to": "feat-3048",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -488,
     -300
    ],
    [
     -488,
     -430
    ],
    [
     -388,
     -430
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3049",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     430
    ],
    [
     -452,
     430
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3050",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     430
    ],
    [
     24,
     430
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3051",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     560
    ],
    [
     24,
     560
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3052",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     520
    ],
    [
     324,
     520
    ],
    [
     324,
     560
    ],
    [
     424,
     560
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-7073",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -560
    ],
    [
     288,
     -560
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     560
    ],
    [
     -252,
     560
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3054",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -560
    ],
    [
     88,
     -560
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-7074",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     560
    ],
    [
     224,
     560
    ]
   ]
  },
  {
   "from": "feat-3048",
   "to": "feat-3055",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -388,
     -430
    ],
    [
     -288,
     -430
    ],
    [
     -288,
     -690
    ],
    [
     -188,
     -690
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     690
    ],
    [
     24,
     690
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3057",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     690
    ],
    [
     224,
     690
    ]
   ]
  },
  {
   "from": "theme-construct",
   "to": "feat-7075",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -488,
     -300
    ],
    [
     -488,
     -690
    ],
    [
     -388,
     -690
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3058",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     690
    ],
    [
     -252,
     690
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3059",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     650
    ],
    [
     324,
     650
    ],
    [
     324,
     690
    ],
    [
     424,
     690
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3060",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -820
    ],
    [
     88,
     -820
    ]
   ]
  },
  {
   "from": "theme-construct",
   "to": "feat-3061",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -488,
     -300
    ],
    [
     -488,
     -820
    ],
    [
     -388,
     -820
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3062",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -820
    ],
    [
     288,
     -820
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-7076",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     820
    ],
    [
     224,
     820
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3063",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     820
    ],
    [
     -252,
     820
    ]
   ]
  },
  {
   "from": "feat-3056",
   "to": "feat-7077",
   "kind": "req",
   "primary": true,
   "points": [
    [
     24,
     690
    ],
    [
     -76,
     690
    ],
    [
     -76,
     820
    ],
    [
     24,
     820
    ]
   ]
  },
  {
   "from": "feat-3059",
   "to": "feat-3064",
   "kind": "req",
   "primary": true,
   "points": [
    [
     424,
     690
    ],
    [
     524,
     690
    ],
    [
     524,
     950
    ],
    [
     424,
     950
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-7078",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     950
    ],
    [
     24,
     950
    ]
   ]
  },
  {
   "from": "feat-3055",
   "to": "feat-3065",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -188,
     -690
    ],
    [
     -88,
     -690
    ],
    [
     -88,
     -950
    ],
    [
     -188,
     -950
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3066",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     950
    ],
    [
     224,
     950
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3067",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -950
    ],
    [
     88,
     -950
    ]
   ]
  },
  {
   "from": "feat-3058",
   "to": "feat-3068",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -252,
     690
    ],
    [
     -152,
     690
    ],
    [
     -152,
     950
    ],
    [
     -252,
     950
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3069",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1080
    ],
    [
     88,
     -1080
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3070",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1080
    ],
    [
     24,
     1080
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-7079",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1080
    ],
    [
     224,
     1080
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3071",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1080
    ],
    [
     288,
     -1080
    ]
   ]
  },
  {
   "from": "theme-construct",
   "to": "feat-3072",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -488,
     -300
    ],
    [
     -488,
     -1080
    ],
    [
     -388,
     -1080
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3073",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1210
    ],
    [
     88,
     -1210
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-7080",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1210
    ],
    [
     24,
     1210
    ]
   ]
  },
  {
   "from": "feat-3058",
   "to": "feat-3074",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -252,
     690
    ],
    [
     -152,
     690
    ],
    [
     -152,
     1210
    ],
    [
     -252,
     1210
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3075",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1210
    ],
    [
     288,
     -1210
    ]
   ]
  },
  {
   "from": "feat-3062",
   "to": "feat-3076",
   "kind": "req",
   "primary": true,
   "points": [
    [
     288,
     -820
    ],
    [
     388,
     -820
    ],
    [
     388,
     -1210
    ],
    [
     488,
     -1210
    ]
   ]
  },
  {
   "from": "feat-3067",
   "to": "feat-3077",
   "kind": "req",
   "primary": true,
   "points": [
    [
     88,
     -950
    ],
    [
     -12,
     -950
    ],
    [
     -12,
     -1210
    ],
    [
     -112,
     -1210
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3078",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1340
    ],
    [
     24,
     1340
    ]
   ]
  },
  {
   "from": "feat-3065",
   "to": "feat-3079",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -188,
     -950
    ],
    [
     -288,
     -950
    ],
    [
     -288,
     -1340
    ],
    [
     -388,
     -1340
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3080",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1340
    ],
    [
     224,
     1340
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3081",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1340
    ],
    [
     288,
     -1340
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3082",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     1470
    ],
    [
     -252,
     1470
    ]
   ]
  },
  {
   "from": "theme-unstable",
   "to": "feat-3083",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     -300
    ],
    [
     188,
     -1470
    ],
    [
     288,
     -1470
    ]
   ]
  },
  {
   "from": "theme-gadget",
   "to": "feat-3084",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     300
    ],
    [
     -352,
     1470
    ],
    [
     -452,
     1470
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3085",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1600
    ],
    [
     224,
     1600
    ]
   ]
  },
  {
   "from": "theme-construct",
   "to": "feat-3086",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -488,
     -300
    ],
    [
     -488,
     -1600
    ],
    [
     -388,
     -1600
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3087",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1600
    ],
    [
     24,
     1600
    ]
   ]
  },
  {
   "from": "theme-innovation",
   "to": "feat-3088",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     124,
     300
    ],
    [
     124,
     1730
    ],
    [
     224,
     1730
    ]
   ]
  },
  {
   "from": "feat-3077",
   "to": "feat-3089",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -112,
     -1210
    ],
    [
     -212,
     -1210
    ],
    [
     -212,
     -1730
    ],
    [
     -312,
     -1730
    ]
   ]
  }
 ]
};
