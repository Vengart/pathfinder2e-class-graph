// Сгенерировано tools/build-class-aon.mjs kineticist — не редактируйте вручную (правьте data/kineticist/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "kineticist",
  "className": "Kineticist",
  "classGen": "кинетика",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=23",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:37:26.489Z",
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
    "id": "group-element",
    "multi": true,
    "limit": 2,
    "levelLimits": {
     "5": 3,
     "9": 4,
     "13": 5,
     "17": 6
    },
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs kineticist",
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
   "minX": -1991,
   "maxX": 1987,
   "minY": -1820,
   "maxY": 1710
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1820,
     "maxX": 1820,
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
     "minX": -1971,
     "maxX": 1967,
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
   "image": "wizard/Class_Monk_Four_Elements_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Kineticist",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-element",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Grant_Flight_Icon.webp",
   "id": "element-air",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Air",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Stoneskin_Icon.webp",
   "id": "element-earth",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Earth",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Fire_Bolt_Icon.webp",
   "id": "element-fire",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Fire",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "element-metal",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Metal",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Conjure_Elemental_Water_Elemental_Icon.webp",
   "id": "element-water",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Water",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "element-wood",
   "kind": "option",
   "group": "group-element",
   "nameEn": "Wood",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "theme-kinesis",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 600,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "theme-air",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -785,
   "y": 300,
   "captionSide": "right",
   "captionW": 40
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "theme-earth",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -26,
   "y": 300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "monk/Fangs_of_the_Fire_Snake_Icon.webp",
   "id": "theme-fire",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1567,
   "y": 300,
   "captionSide": "right",
   "captionW": 54
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "theme-metal",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1571,
   "y": 300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "theme-water",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 781,
   "y": 300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "theme-wood",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1420,
   "y": -300,
   "captionSide": "right",
   "captionW": 54
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "theme-composite",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -820,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Fist_of_Unbroken_Air_Icon.webp",
   "id": "feat-4206",
   "kind": "feat",
   "nameEn": "Aerial Boomerang",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "feat-4207",
   "kind": "feat",
   "nameEn": "Air Cushion",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -485,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Defence_Icon.webp",
   "id": "feat-4221",
   "kind": "feat",
   "nameEn": "Armor in Earth",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 274,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Wrathful_Smite_Icon.webp",
   "id": "feat-4236",
   "kind": "feat",
   "nameEn": "Burning Jet",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1267,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Deflect_Missiles_Icon.webp",
   "id": "feat-4266",
   "kind": "feat",
   "nameEn": "Deflecting Wave",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-4183",
   "kind": "feat",
   "nameEn": "Elemental Familiar (Kineticist)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "feat-4237",
   "kind": "feat",
   "nameEn": "Eternal Torch",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Telekinesis_Icon.webp",
   "id": "feat-4184",
   "kind": "feat",
   "nameEn": "Extended Kinesis",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Weapon_Icon.webp",
   "id": "feat-4251",
   "kind": "feat",
   "nameEn": "Flash Forge",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1871,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Flaming_Sphere_Icon.webp",
   "id": "feat-4238",
   "kind": "feat",
   "nameEn": "Flying Flame",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1867,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-4208",
   "kind": "feat",
   "nameEn": "Four Winds",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -1085,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-4281",
   "kind": "feat",
   "nameEn": "Fresh Produce",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-4222",
   "kind": "feat",
   "nameEn": "Geologic Attunement",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Horde_Breaker_Ranged_Icon.webp",
   "id": "feat-4282",
   "kind": "feat",
   "nameEn": "Hail of Splinters",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-4283",
   "kind": "feat",
   "nameEn": "Hardwood Armor",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1720,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Cloud_of_Daggers_Icon.webp",
   "id": "feat-4252",
   "kind": "feat",
   "nameEn": "Magnetic Pinions",
   "level": 1,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-4253",
   "kind": "feat",
   "nameEn": "Metal Carapace",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Create_Water_Icon.webp",
   "id": "feat-4267",
   "kind": "feat",
   "nameEn": "Ocean's Balm",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 481,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Scorching_Ray_Icon.webp",
   "id": "feat-4239",
   "kind": "feat",
   "nameEn": "Scorching Column",
   "level": 1,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ice_Knife_Icon.webp",
   "id": "feat-4254",
   "kind": "feat",
   "nameEn": "Shard Strike",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1271,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-4223",
   "kind": "feat",
   "nameEn": "Stepping Stones",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-4268",
   "kind": "feat",
   "nameEn": "Tidal Hands",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 1081,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Primal_Strike_Icon.webp",
   "id": "feat-4284",
   "kind": "feat",
   "nameEn": "Timber Sentinel",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1120,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-4224",
   "kind": "feat",
   "nameEn": "Tremor",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -326,
   "y": 430,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "monk/Ki-Empowered_Strikes_Icon.webp",
   "id": "feat-4185",
   "kind": "feat",
   "nameEn": "Versatile Blasts",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 300,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-4186",
   "kind": "feat",
   "nameEn": "Weapon Infusion",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 900,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Minor_Illusion_Icon.webp",
   "id": "feat-4209",
   "kind": "feat",
   "nameEn": "Whisper on the Wind",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Frost_Icon.webp",
   "id": "feat-4269",
   "kind": "feat",
   "nameEn": "Winter's Clutch",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-4187",
   "kind": "feat",
   "nameEn": "Kinetic Activation",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "feat-4188",
   "kind": "feat",
   "nameEn": "Voice of the Elements",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blade_Ward_Icon.webp",
   "id": "feat-4210",
   "kind": "feat",
   "nameEn": "Air Shroud",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "magus/Ensnaring_Strike_Melee_Icon.webp",
   "id": "feat-4296",
   "kind": "feat",
   "nameEn": "Ambush Bladderwort",
   "level": 4,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ],
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1120,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-4240",
   "kind": "feat",
   "nameEn": "Blazing Wave",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-7624",
   "kind": "feat",
   "nameEn": "Born to the Trees",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1720,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "feat-4225",
   "kind": "feat",
   "nameEn": "Calcifying Sand",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "feat-4189",
   "kind": "feat",
   "nameEn": "Command Elemental",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flesh_to_Stone_Icon.webp",
   "id": "feat-4226",
   "kind": "feat",
   "nameEn": "Igneogenesis",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Advanced_Unarmoured_Movement_Icon.webp",
   "id": "feat-4297",
   "kind": "feat",
   "nameEn": "Lava Leap",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ],
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -720,
   "y": -690,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Witch_Bolt_Icon.webp",
   "id": "feat-4211",
   "kind": "feat",
   "nameEn": "Lightning Dash",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Elemental_Weapon_Icon.webp",
   "id": "feat-4298",
   "kind": "feat",
   "nameEn": "Living Bonfire",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ],
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1320,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-4255",
   "kind": "feat",
   "nameEn": "Magnetic Field",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "feat-4256",
   "kind": "feat",
   "nameEn": "Plate in Treasure",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Acid_Splash_Icon.webp",
   "id": "feat-4299",
   "kind": "feat",
   "nameEn": "Rain of Rust",
   "level": 4,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ],
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -920,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "feat-4285",
   "kind": "feat",
   "nameEn": "Ravel of Thorns",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Multiattack_Water_Elemental_Icon.webp",
   "id": "feat-4270",
   "kind": "feat",
   "nameEn": "Return to the Sea",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-4190",
   "kind": "feat",
   "nameEn": "Safe Elements",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-4241",
   "kind": "feat",
   "nameEn": "Thermal Nimbus",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-4286",
   "kind": "feat",
   "nameEn": "Tumbling Lumber",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-4300",
   "kind": "feat",
   "nameEn": "Whirling Grindstone",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ],
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -520,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sleet_Storm_Icon.webp",
   "id": "feat-4271",
   "kind": "feat",
   "nameEn": "Winter Sleet",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-4301",
   "kind": "feat",
   "nameEn": "Ash Strider",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -720,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-4212",
   "kind": "feat",
   "nameEn": "Clear as Air",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-4257",
   "kind": "feat",
   "nameEn": "Consume Power",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-4191",
   "kind": "feat",
   "nameEn": "Counter Element",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Fiery_Shot_Icon.webp",
   "id": "feat-4242",
   "kind": "feat",
   "nameEn": "Crawling Fire",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/False_Life_Icon.webp",
   "id": "feat-4287",
   "kind": "feat",
   "nameEn": "Dash of Herbs",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-4302",
   "kind": "feat",
   "nameEn": "Desert Wind",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -120,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Destroy_Water_Icon.webp",
   "id": "feat-4272",
   "kind": "feat",
   "nameEn": "Driving Rain",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-4303",
   "kind": "feat",
   "nameEn": "Elemental Artillery",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ],
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": 80,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-4192",
   "kind": "feat",
   "nameEn": "Fearsome Familiar",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "feat-4213",
   "kind": "feat",
   "nameEn": "Flinging Updraft",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4304",
   "kind": "feat",
   "nameEn": "Jagged Berms",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ],
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -520,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Thunderous_Smite_Icon.webp",
   "id": "feat-4305",
   "kind": "feat",
   "nameEn": "Lightning Rod",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -320,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "feat-4306",
   "kind": "feat",
   "nameEn": "Molten Wire",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ],
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1520,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Cloud_of_Jellyfish_Icon.webp",
   "id": "feat-4307",
   "kind": "feat",
   "nameEn": "Rising Hurricane",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1720,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Grease_Icon.webp",
   "id": "feat-4308",
   "kind": "feat",
   "nameEn": "Roiling Mudslide",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ],
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1320,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-4227",
   "kind": "feat",
   "nameEn": "Sand Snatcher",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Brace_Melee_Icon.webp",
   "id": "feat-4258",
   "kind": "feat",
   "nameEn": "Scrap Barricade",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Crusaders_Mantle_Icon.webp",
   "id": "feat-4309",
   "kind": "feat",
   "nameEn": "Steam Knight",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ],
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -920,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-4273",
   "kind": "feat",
   "nameEn": "Torrent in the Blood",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "feat-4310",
   "kind": "feat",
   "nameEn": "Tree of Duality",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -1120,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-4193",
   "kind": "feat",
   "nameEn": "Two-Element Infusion",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 300,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-4243",
   "kind": "feat",
   "nameEn": "Volcanic Escape",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Grand_Slam_Icon.webp",
   "id": "feat-4228",
   "kind": "feat",
   "nameEn": "Weight of Stone",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shillelagh_Icon.webp",
   "id": "feat-4288",
   "kind": "feat",
   "nameEn": "Wooden Palisade",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "feat-4274",
   "kind": "feat",
   "nameEn": "Call the Hurricane",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-4259",
   "kind": "feat",
   "nameEn": "Conductive Sphere",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-4214",
   "kind": "feat",
   "nameEn": "Cyclonic Ascent",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sleep_Icon.webp",
   "id": "feat-4289",
   "kind": "feat",
   "nameEn": "Drifting Pollen",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-4194",
   "kind": "feat",
   "nameEn": "Elemental Overlap",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-4275",
   "kind": "feat",
   "nameEn": "Impenetrable Fog",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Produce_Flame_Icon.webp",
   "id": "feat-4244",
   "kind": "feat",
   "nameEn": "Kindle Inner Flames",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Dispel_Evil_And_Good_Break_Enchantment_Icon.webp",
   "id": "feat-4195",
   "kind": "feat",
   "nameEn": "Purify Element",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Melfs_Acid_Arrow_Icon.webp",
   "id": "feat-4260",
   "kind": "feat",
   "nameEn": "Retch Rust",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Ray_of_Sickness_Icon.webp",
   "id": "feat-4290",
   "kind": "feat",
   "nameEn": "Sanguivolent Roots",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-4245",
   "kind": "feat",
   "nameEn": "Solar Detonation",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-4229",
   "kind": "feat",
   "nameEn": "Spike Skin",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "feat-4215",
   "kind": "feat",
   "nameEn": "Storm Spiral",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-4230",
   "kind": "feat",
   "nameEn": "Swim Through Earth",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-4196",
   "kind": "feat",
   "nameEn": "Aura Shaping",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 300,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "feat-4197",
   "kind": "feat",
   "nameEn": "Chain Infusion",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-4198",
   "kind": "feat",
   "nameEn": "Elemental Transformation",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Fire_Icon.webp",
   "id": "feat-4246",
   "kind": "feat",
   "nameEn": "Architect of Flame",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-8977",
   "kind": "feat",
   "nameEn": "Burning Demand",
   "level": 12,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-8978",
   "kind": "feat",
   "nameEn": "Drowning Mist",
   "level": 12,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-4199",
   "kind": "feat",
   "nameEn": "Effortless Impulse",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "feat-4247",
   "kind": "feat",
   "nameEn": "Furnace Form",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1867,
   "y": 1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Touch_of_the_Storm_Icon.webp",
   "id": "feat-4216",
   "kind": "feat",
   "nameEn": "Ghosts in the Storm",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Ice_Icon.webp",
   "id": "feat-4276",
   "kind": "feat",
   "nameEn": "Glacial Prison",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 481,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-4291",
   "kind": "feat",
   "nameEn": "Hedge Maze",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -1210,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Volley_Icon.webp",
   "id": "feat-4261",
   "kind": "feat",
   "nameEn": "Rain of Razors",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "feat-4231",
   "kind": "feat",
   "nameEn": "Rattle The Earth",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-4232",
   "kind": "feat",
   "nameEn": "Rock Rampart",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-4277",
   "kind": "feat",
   "nameEn": "Sea Glass Guardians",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-4262",
   "kind": "feat",
   "nameEn": "Shattershields",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
   "id": "feat-4217",
   "kind": "feat",
   "nameEn": "Wiles on the Wind",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-4292",
   "kind": "feat",
   "nameEn": "Witchwood Seed",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-4263",
   "kind": "feat",
   "nameEn": "Alloy Flesh and Steel",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-4233",
   "kind": "feat",
   "nameEn": "Assume Earth's Mantle",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Freezing_Sphere_Icon.webp",
   "id": "feat-4278",
   "kind": "feat",
   "nameEn": "Barrier of Boreal Frost",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-4218",
   "kind": "feat",
   "nameEn": "Body of Air",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Diving_Strike_Icon.webp",
   "id": "feat-8979",
   "kind": "feat",
   "nameEn": "Liberating Dive",
   "level": 14,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "element-air"
    ],
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-composite",
   "theme": "theme-composite",
   "x": -920,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-4200",
   "kind": "feat",
   "nameEn": "Nourishing Gate",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-4293",
   "kind": "feat",
   "nameEn": "Orchard's Endurance",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-4201",
   "kind": "feat",
   "nameEn": "Rapid Reattunement",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-4248",
   "kind": "feat",
   "nameEn": "Walk Through the Conflagration",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-4202",
   "kind": "feat",
   "nameEn": "Imperious Aura",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "feat-4249",
   "kind": "feat",
   "nameEn": "All Shall End in Flames",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1667,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "feat-4264",
   "kind": "feat",
   "nameEn": "Beasts of Slumbering Steel",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1471,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-4219",
   "kind": "feat",
   "nameEn": "Crowned in Tempest's Fury",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -885,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-4203",
   "kind": "feat",
   "nameEn": "Elemental Apotheosis",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-4200"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4200",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-4265",
   "kind": "feat",
   "nameEn": "Hell of 1,000,000 Needles",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-metal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-metal",
   "theme": "theme-metal",
   "x": -1671,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Daylight_Icon.webp",
   "id": "feat-4250",
   "kind": "feat",
   "nameEn": "Ignite the Sun",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-fire"
    ]
   ],
   "forbids": [],
   "parentId": "theme-fire",
   "theme": "theme-fire",
   "x": 1467,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Wind_Walk_Icon.webp",
   "id": "feat-4220",
   "kind": "feat",
   "nameEn": "Infinite Expanse of Bluest Heaven",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-air"
    ]
   ],
   "forbids": [],
   "parentId": "theme-air",
   "theme": "theme-air",
   "x": -685,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_passive_feature_Icon.webp",
   "id": "feat-4234",
   "kind": "feat",
   "nameEn": "Rebirth in Living Stone",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": 74,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-4279",
   "kind": "feat",
   "nameEn": "Ride the Tsunami",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 881,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-4294",
   "kind": "feat",
   "nameEn": "Rouse the Forest's Fury",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1520,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-4235",
   "kind": "feat",
   "nameEn": "The Shattered Mountain Weeps",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-earth"
    ]
   ],
   "forbids": [],
   "parentId": "theme-earth",
   "theme": "theme-earth",
   "x": -126,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strands_Icon.webp",
   "id": "feat-7625",
   "kind": "feat",
   "nameEn": "The Thousand Lashes of the Weeping Willow",
   "level": 18,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1120,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-4295",
   "kind": "feat",
   "nameEn": "Turn the Wheel of Seasons",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-wood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-wood",
   "theme": "theme-wood",
   "x": 1320,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shaping_of_the_Ice_Icon.webp",
   "id": "feat-4280",
   "kind": "feat",
   "nameEn": "Usurp the Lunar Reins",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "element-water"
    ]
   ],
   "forbids": [],
   "parentId": "theme-water",
   "theme": "theme-water",
   "x": 681,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-4204",
   "kind": "feat",
   "nameEn": "Kinetic Pinnacle",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 700,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Gate_Icon.webp",
   "id": "feat-4205",
   "kind": "feat",
   "nameEn": "Omnikinesis",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-kinesis",
   "theme": "theme-kinesis",
   "x": 500,
   "y": -1730,
   "captionSide": "below",
   "captionW": 116
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-kinesis",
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
     600,
     -190
    ],
    [
     600,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-air",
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
     -785.5,
     190
    ],
    [
     -785.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-earth",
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
     -26,
     190
    ],
    [
     -26,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-fire",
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
     1566.5,
     190
    ],
    [
     1566.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-metal",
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
     -1571,
     190
    ],
    [
     -1571,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-water",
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
     780.5,
     190
    ],
    [
     780.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-wood",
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
     1420,
     -190
    ],
    [
     1420,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-composite",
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
     -820,
     -190
    ],
    [
     -820,
     -300
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4206",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     430
    ],
    [
     -685,
     430
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4207",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     390
    ],
    [
     -585,
     390
    ],
    [
     -585,
     430
    ],
    [
     -485,
     430
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4221",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     390
    ],
    [
     174,
     390
    ],
    [
     174,
     430
    ],
    [
     274,
     430
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4236",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     390
    ],
    [
     1367,
     390
    ],
    [
     1367,
     430
    ],
    [
     1267,
     430
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4266",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     430
    ],
    [
     681,
     430
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4183",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -430
    ],
    [
     700,
     -430
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4237",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     430
    ],
    [
     1467,
     430
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4184",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -430
    ],
    [
     500,
     -430
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4251",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     390
    ],
    [
     -1771,
     390
    ],
    [
     -1771,
     430
    ],
    [
     -1871,
     430
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4238",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     390
    ],
    [
     1767,
     390
    ],
    [
     1767,
     430
    ],
    [
     1867,
     430
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4208",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     390
    ],
    [
     -985,
     390
    ],
    [
     -985,
     430
    ],
    [
     -1085,
     430
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4281",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -430
    ],
    [
     1520,
     -430
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4222",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     430
    ],
    [
     -126,
     430
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4282",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -430
    ],
    [
     1320,
     -430
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4283",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -340
    ],
    [
     1620,
     -340
    ],
    [
     1620,
     -430
    ],
    [
     1720,
     -430
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4252",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     430
    ],
    [
     -1471,
     430
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4253",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     430
    ],
    [
     -1671,
     430
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4267",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     390
    ],
    [
     581,
     390
    ],
    [
     581,
     430
    ],
    [
     481,
     430
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4239",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     430
    ],
    [
     1667,
     430
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4254",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     390
    ],
    [
     -1371,
     390
    ],
    [
     -1371,
     430
    ],
    [
     -1271,
     430
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4223",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     430
    ],
    [
     74,
     430
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4268",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     390
    ],
    [
     981,
     390
    ],
    [
     981,
     430
    ],
    [
     1081,
     430
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4284",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -340
    ],
    [
     1220,
     -340
    ],
    [
     1220,
     -430
    ],
    [
     1120,
     -430
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4224",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     390
    ],
    [
     -226,
     390
    ],
    [
     -226,
     430
    ],
    [
     -326,
     430
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4185",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -340
    ],
    [
     400,
     -340
    ],
    [
     400,
     -430
    ],
    [
     300,
     -430
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4186",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -340
    ],
    [
     800,
     -340
    ],
    [
     800,
     -430
    ],
    [
     900,
     -430
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4209",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     430
    ],
    [
     -885,
     430
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4269",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     430
    ],
    [
     881,
     430
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4187",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -560
    ],
    [
     500,
     -560
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4188",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -560
    ],
    [
     700,
     -560
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4210",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     690
    ],
    [
     -885,
     690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4296",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -600
    ],
    [
     -1020,
     -600
    ],
    [
     -1020,
     -690
    ],
    [
     -1120,
     -690
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4240",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     690
    ],
    [
     1467,
     690
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-7624",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -600
    ],
    [
     1620,
     -600
    ],
    [
     1620,
     -690
    ],
    [
     1720,
     -690
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4225",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     690
    ],
    [
     74,
     690
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4189",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -690
    ],
    [
     700,
     -690
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4226",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     690
    ],
    [
     -126,
     690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4297",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -690
    ],
    [
     -720,
     -690
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4211",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     690
    ],
    [
     -685,
     690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4298",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -600
    ],
    [
     -1220,
     -600
    ],
    [
     -1220,
     -690
    ],
    [
     -1320,
     -690
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4255",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     690
    ],
    [
     -1471,
     690
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4256",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     690
    ],
    [
     -1671,
     690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4299",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -690
    ],
    [
     -920,
     -690
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4285",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -690
    ],
    [
     1320,
     -690
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4270",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     690
    ],
    [
     881,
     690
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4190",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -690
    ],
    [
     500,
     -690
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4241",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     690
    ],
    [
     1667,
     690
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4286",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -690
    ],
    [
     1520,
     -690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4300",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -600
    ],
    [
     -620,
     -600
    ],
    [
     -620,
     -690
    ],
    [
     -520,
     -690
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4271",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     690
    ],
    [
     681,
     690
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4301",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -820
    ],
    [
     -720,
     -820
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4212",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     820
    ],
    [
     -685,
     820
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4257",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     820
    ],
    [
     -1471,
     820
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4191",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -820
    ],
    [
     500,
     -820
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4242",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     820
    ],
    [
     1467,
     820
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4287",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -820
    ],
    [
     1320,
     -820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4302",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -220,
     -730
    ],
    [
     -220,
     -820
    ],
    [
     -120,
     -820
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4272",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     820
    ],
    [
     881,
     820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4303",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -20,
     -730
    ],
    [
     -20,
     -820
    ],
    [
     80,
     -820
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4192",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -820
    ],
    [
     700,
     -820
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4213",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     820
    ],
    [
     -885,
     820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4304",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -620,
     -730
    ],
    [
     -620,
     -820
    ],
    [
     -520,
     -820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4305",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -420,
     -730
    ],
    [
     -420,
     -820
    ],
    [
     -320,
     -820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4306",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -1420,
     -730
    ],
    [
     -1420,
     -820
    ],
    [
     -1520,
     -820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4307",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -1620,
     -730
    ],
    [
     -1620,
     -820
    ],
    [
     -1720,
     -820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4308",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -1220,
     -730
    ],
    [
     -1220,
     -820
    ],
    [
     -1320,
     -820
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4227",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     820
    ],
    [
     74,
     820
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4258",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     820
    ],
    [
     -1671,
     820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4309",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -820
    ],
    [
     -920,
     -820
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4273",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     820
    ],
    [
     681,
     820
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-4310",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -730
    ],
    [
     -1020,
     -730
    ],
    [
     -1020,
     -820
    ],
    [
     -1120,
     -820
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4193",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -730
    ],
    [
     400,
     -730
    ],
    [
     400,
     -820
    ],
    [
     300,
     -820
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4243",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     820
    ],
    [
     1667,
     820
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4228",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     820
    ],
    [
     -126,
     820
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4288",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -820
    ],
    [
     1520,
     -820
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4274",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     950
    ],
    [
     881,
     950
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4259",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     950
    ],
    [
     -1671,
     950
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4214",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     950
    ],
    [
     -885,
     950
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4289",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -950
    ],
    [
     1320,
     -950
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4194",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -950
    ],
    [
     500,
     -950
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4275",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     950
    ],
    [
     681,
     950
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4244",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     950
    ],
    [
     1667,
     950
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4195",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -950
    ],
    [
     700,
     -950
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4260",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     950
    ],
    [
     -1471,
     950
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4290",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -950
    ],
    [
     1520,
     -950
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4245",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     950
    ],
    [
     1467,
     950
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4229",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     950
    ],
    [
     74,
     950
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4215",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     950
    ],
    [
     -685,
     950
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4230",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     950
    ],
    [
     -126,
     950
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4196",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -990
    ],
    [
     400,
     -990
    ],
    [
     400,
     -1080
    ],
    [
     300,
     -1080
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4197",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1080
    ],
    [
     700,
     -1080
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4198",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1080
    ],
    [
     500,
     -1080
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4246",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1210
    ],
    [
     1667,
     1210
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-8977",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1210
    ],
    [
     1467,
     1210
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-8978",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1210
    ],
    [
     681,
     1210
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4199",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1210
    ],
    [
     500,
     -1210
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4247",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1170
    ],
    [
     1767,
     1170
    ],
    [
     1767,
     1210
    ],
    [
     1867,
     1210
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4216",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     1210
    ],
    [
     -685,
     1210
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4276",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1170
    ],
    [
     581,
     1170
    ],
    [
     581,
     1210
    ],
    [
     481,
     1210
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4291",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1210
    ],
    [
     1520,
     -1210
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4261",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     1210
    ],
    [
     -1471,
     1210
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4231",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     1210
    ],
    [
     74,
     1210
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4232",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     1210
    ],
    [
     -126,
     1210
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4277",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1210
    ],
    [
     881,
     1210
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4262",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     1210
    ],
    [
     -1671,
     1210
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4217",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     1210
    ],
    [
     -885,
     1210
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4292",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1210
    ],
    [
     1320,
     -1210
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4263",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     1340
    ],
    [
     -1471,
     1340
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4233",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     1340
    ],
    [
     74,
     1340
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4278",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1340
    ],
    [
     681,
     1340
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4218",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     1340
    ],
    [
     -885,
     1340
    ]
   ]
  },
  {
   "from": "theme-composite",
   "to": "feat-8979",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -820,
     -300
    ],
    [
     -820,
     -1340
    ],
    [
     -920,
     -1340
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4200",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1340
    ],
    [
     700,
     -1340
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4293",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1340
    ],
    [
     1520,
     -1340
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4201",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1340
    ],
    [
     500,
     -1340
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4248",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1340
    ],
    [
     1667,
     1340
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4202",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1470
    ],
    [
     500,
     -1470
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4249",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1600
    ],
    [
     1667,
     1600
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4264",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     1600
    ],
    [
     -1471,
     1600
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4219",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     1600
    ],
    [
     -885,
     1600
    ]
   ]
  },
  {
   "from": "feat-4200",
   "to": "feat-4203",
   "kind": "req",
   "primary": true,
   "points": [
    [
     700,
     -1340
    ],
    [
     800,
     -1340
    ],
    [
     800,
     -1600
    ],
    [
     700,
     -1600
    ]
   ]
  },
  {
   "from": "theme-metal",
   "to": "feat-4265",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1571,
     300
    ],
    [
     -1571,
     1600
    ],
    [
     -1671,
     1600
    ]
   ]
  },
  {
   "from": "theme-fire",
   "to": "feat-4250",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1566.5,
     300
    ],
    [
     1567,
     300
    ],
    [
     1567,
     1600
    ],
    [
     1467,
     1600
    ]
   ]
  },
  {
   "from": "theme-air",
   "to": "feat-4220",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -785.5,
     300
    ],
    [
     -785,
     300
    ],
    [
     -785,
     1600
    ],
    [
     -685,
     1600
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4234",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     1600
    ],
    [
     74,
     1600
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4279",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1600
    ],
    [
     881,
     1600
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4294",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1600
    ],
    [
     1520,
     -1600
    ]
   ]
  },
  {
   "from": "theme-earth",
   "to": "feat-4235",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -26,
     300
    ],
    [
     -26,
     1600
    ],
    [
     -126,
     1600
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-7625",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1510
    ],
    [
     1220,
     -1510
    ],
    [
     1220,
     -1600
    ],
    [
     1120,
     -1600
    ]
   ]
  },
  {
   "from": "theme-wood",
   "to": "feat-4295",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1420,
     -300
    ],
    [
     1420,
     -1600
    ],
    [
     1320,
     -1600
    ]
   ]
  },
  {
   "from": "theme-water",
   "to": "feat-4280",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     780.5,
     300
    ],
    [
     781,
     300
    ],
    [
     781,
     1600
    ],
    [
     681,
     1600
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4204",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1730
    ],
    [
     700,
     -1730
    ]
   ]
  },
  {
   "from": "theme-kinesis",
   "to": "feat-4205",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1730
    ],
    [
     500,
     -1730
    ]
   ]
  }
 ]
};
