// Сгенерировано tools/build-class-aon.mjs sorcerer — не редактируйте вручную (правьте data/sorcerer/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "sorcerer",
  "className": "Sorcerer",
  "classGen": "чародея",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=62",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:44:27.227Z",
  "featLevels": [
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
    "id": "group-bloodline",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs sorcerer",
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
   "minX": -858,
   "maxX": 858,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -810,
     "maxX": 838,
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
     "minX": -838,
     "maxX": 810,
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
   "image": "wizard/Class_Sorcerer_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Sorcerer",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-bloodline",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "bloodline-aberrant",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Aberrant",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "bloodline-aesir",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Aesir",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "bloodline-angelic",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Angelic",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "wizard/Wall_of_Fire_Icon.webp",
   "id": "bloodline-demonic",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Demonic",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "bloodline-diabolic",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Diabolic",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "bloodline-draconic",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Draconic",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "any"
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "bloodline-elemental",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Elemental",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "bloodline-fey",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Fey",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "bloodline-genie",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Genie",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "arcane"
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "bloodline-hag",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Hag",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "bloodline-harrow",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Harrow",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "bloodline-imperial",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Imperial",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "arcane"
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "bloodline-nymph",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Nymph",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "bloodline-phoenix",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Phoenix",
   "level": 1,
   "rarity": "uncommon",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "bloodline-psychopomp",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Psychopomp",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "bloodline-shadow",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Shadow",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "bloodline-undead",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Undead",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "bloodline-wyrmblessed",
   "kind": "option",
   "group": "group-bloodline",
   "nameEn": "Wyrmblessed",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "theme-blood",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 210,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Bursting_Sinew_Icon.webp",
   "id": "theme-evolution",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -410,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "theme-energy",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -438,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "theme-spellshape",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 438,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-1810",
   "kind": "feat",
   "nameEn": "Ancestral Blood Magic",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 310,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-1177",
   "kind": "feat",
   "nameEn": "Blessed Blood (Sorcerer)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "bloodline-aesir",
     "bloodline-angelic",
     "bloodline-demonic",
     "bloodline-diabolic",
     "bloodline-draconic",
     "bloodline-psychopomp",
     "bloodline-undead",
     "bloodline-wyrmblessed"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-6089",
   "kind": "feat",
   "nameEn": "Blood Rising",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 710,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-5024",
   "kind": "feat",
   "nameEn": "Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 430,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "magus/Magic_Arrow_Icon.webp",
   "id": "feat-4577",
   "kind": "feat",
   "nameEn": "Reach Spell",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "feat-6090",
   "kind": "feat",
   "nameEn": "Tap Into Blood",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": -90,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-4715",
   "kind": "feat",
   "nameEn": "Widen Spell",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-6091",
   "kind": "feat",
   "nameEn": "Anoint Ally",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-6092",
   "kind": "feat",
   "nameEn": "Bleed Out",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 310,
   "y": 560,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "feat-4580",
   "kind": "feat",
   "nameEn": "Cantrip Expansion",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-4717",
   "kind": "feat",
   "nameEn": "Enhanced Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "feat-1812",
   "kind": "feat",
   "nameEn": "Entreat with Forebears",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": -90,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-6093",
   "kind": "feat",
   "nameEn": "Propelling Sorcery",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-6094",
   "kind": "feat",
   "nameEn": "Arcane Evolution",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "bloodline-draconic",
     "bloodline-genie",
     "bloodline-imperial"
    ]
   ],
   "forbids": [],
   "parentId": "theme-evolution",
   "theme": "theme-evolution",
   "x": -310,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shocking_Grasp_Icon.webp",
   "id": "feat-5028",
   "kind": "feat",
   "nameEn": "Bespell Strikes",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-6095",
   "kind": "feat",
   "nameEn": "Divine Evolution",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "bloodline-aesir",
     "bloodline-angelic",
     "bloodline-demonic",
     "bloodline-diabolic",
     "bloodline-draconic",
     "bloodline-psychopomp",
     "bloodline-undead",
     "bloodline-wyrmblessed"
    ]
   ],
   "forbids": [],
   "parentId": "theme-evolution",
   "theme": "theme-evolution",
   "x": 90,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
   "id": "feat-1813",
   "kind": "feat",
   "nameEn": "Elaborate Flourish",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 738,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-6096",
   "kind": "feat",
   "nameEn": "Occult Evolution",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "bloodline-aberrant",
     "bloodline-draconic",
     "bloodline-hag",
     "bloodline-harrow",
     "bloodline-shadow"
    ]
   ],
   "forbids": [],
   "parentId": "theme-evolution",
   "theme": "theme-evolution",
   "x": -510,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-6097",
   "kind": "feat",
   "nameEn": "Primal Evolution",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "bloodline-draconic",
     "bloodline-elemental",
     "bloodline-fey",
     "bloodline-nymph",
     "bloodline-phoenix"
    ]
   ],
   "forbids": [],
   "parentId": "theme-evolution",
   "theme": "theme-evolution",
   "x": -710,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Scorching_Ray_Icon.webp",
   "id": "feat-6098",
   "kind": "feat",
   "nameEn": "Split Shot",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-6099",
   "kind": "feat",
   "nameEn": "Advanced Bloodline",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 310,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flaming_Sphere_Icon.webp",
   "id": "feat-3632",
   "kind": "feat",
   "nameEn": "Detonating Spell",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 738,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Deflect_Missiles_Icon.webp",
   "id": "feat-6100",
   "kind": "feat",
   "nameEn": "Diverting Vortex",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": 62,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-3633",
   "kind": "feat",
   "nameEn": "Divine Emissary",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-1816",
   "kind": "feat",
   "nameEn": "Energetic Resonance",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -738,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-6101",
   "kind": "feat",
   "nameEn": "Energy Ward",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -138,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-6102",
   "kind": "feat",
   "nameEn": "Safeguard Spell",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-6103",
   "kind": "feat",
   "nameEn": "Spell Relay",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/War_Caster_Concentration_Icon.webp",
   "id": "feat-4602",
   "kind": "feat",
   "nameEn": "Steady Spellcasting",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-6104",
   "kind": "feat",
   "nameEn": "Bloodline Resistance",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-4386",
   "kind": "feat",
   "nameEn": "Chaotic Spell",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-6105",
   "kind": "feat",
   "nameEn": "Crossblooded Evolution",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-evolution",
   "theme": "theme-evolution",
   "x": -510,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-6106",
   "kind": "feat",
   "nameEn": "Explosion of Power",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "feat-4130",
   "kind": "feat",
   "nameEn": "Helt's Spelldance",
   "level": 8,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-4609",
   "kind": "feat",
   "nameEn": "Soulsight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 950,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-1820",
   "kind": "feat",
   "nameEn": "Ancestral Mage",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-1810"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1810",
   "theme": "theme-blood",
   "x": 510,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-3637",
   "kind": "feat",
   "nameEn": "Consecrate Spell",
   "level": 10,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-6107",
   "kind": "feat",
   "nameEn": "Energy Fusion",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-6108",
   "kind": "feat",
   "nameEn": "Greater Bloodline",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-4743",
   "kind": "feat",
   "nameEn": "Overwhelming Energy",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-4614",
   "kind": "feat",
   "nameEn": "Quickened Casting",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-6109",
   "kind": "feat",
   "nameEn": "Signature Spell Expansion",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 738,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-1824",
   "kind": "feat",
   "nameEn": "Blood Component Substitution",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 310,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-6110",
   "kind": "feat",
   "nameEn": "Blood Sovereignty",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": -90,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-6111",
   "kind": "feat",
   "nameEn": "Bloodline Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-6112",
   "kind": "feat",
   "nameEn": "Greater Physical Evolution",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6097",
     "feat-6094"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6097",
   "theme": "theme-evolution",
   "x": -710,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-6113",
   "kind": "feat",
   "nameEn": "Greater Spiritual Evolution",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6095",
     "feat-6096"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6095",
   "theme": "theme-evolution",
   "x": 90,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-5044",
   "kind": "feat",
   "nameEn": "Magic Sense",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "feat-3642",
   "kind": "feat",
   "nameEn": "Shared Sight",
   "level": 12,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4609"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4609",
   "theme": "theme-energy",
   "x": -738,
   "y": 1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-6114",
   "kind": "feat",
   "nameEn": "Terraforming Trickery",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "feat-6115",
   "kind": "feat",
   "nameEn": "Blood Ascendancy",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6089"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6089",
   "theme": "theme-blood",
   "x": 710,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-6116",
   "kind": "feat",
   "nameEn": "Interweave Dispel",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Create_Water_Icon.webp",
   "id": "feat-3643",
   "kind": "feat",
   "nameEn": "Purifying Breeze",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -338,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Deflect_Missiles_Redirect_Icon.webp",
   "id": "feat-6117",
   "kind": "feat",
   "nameEn": "Reflect Harm",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-6118",
   "kind": "feat",
   "nameEn": "Spell Shroud",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Telekinesis_Icon.webp",
   "id": "feat-4629",
   "kind": "feat",
   "nameEn": "Effortless Concentration",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-6119",
   "kind": "feat",
   "nameEn": "Greater Mental Evolution",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6094",
     "feat-6096"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6094",
   "theme": "theme-evolution",
   "x": -310,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-6120",
   "kind": "feat",
   "nameEn": "Greater Vital Evolution",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6097",
     "feat-6095"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6097",
   "theme": "theme-evolution",
   "x": -710,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-5048",
   "kind": "feat",
   "nameEn": "Scintillating Spell",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-1830",
   "kind": "feat",
   "nameEn": "Terraforming Spell",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-energy",
   "theme": "theme-energy",
   "x": -538,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-6121",
   "kind": "feat",
   "nameEn": "Echoing Spell",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 538,
   "y": -1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-6122",
   "kind": "feat",
   "nameEn": "Greater Crossblooded Evolution",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6105"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6105",
   "theme": "theme-evolution",
   "x": -710,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-6123",
   "kind": "feat",
   "nameEn": "Bloodline Conduit",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 310,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-1162",
   "kind": "feat",
   "nameEn": "Bloodline Metamorphosis",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": -290,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-6124",
   "kind": "feat",
   "nameEn": "Bloodline Mutation",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 710,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-6125",
   "kind": "feat",
   "nameEn": "Bloodline Perfection",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": -90,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-2752",
   "kind": "feat",
   "nameEn": "Ruby Resurrection",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 510,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-5056",
   "kind": "feat",
   "nameEn": "Spellshape Mastery",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 338,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-1250",
   "kind": "feat",
   "nameEn": "Tenacious Blood Magic",
   "level": 20,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-blood",
   "theme": "theme-blood",
   "x": 110,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-blood",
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
     210,
     190
    ],
    [
     210,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-evolution",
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
     -410,
     -190
    ],
    [
     -410,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-energy",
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
     -438,
     190
    ],
    [
     -438,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-spellshape",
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
     438,
     -190
    ],
    [
     438,
     -300
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1810",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     430
    ],
    [
     310,
     430
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1177",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     430
    ],
    [
     110,
     430
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6089",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     390
    ],
    [
     610,
     390
    ],
    [
     610,
     430
    ],
    [
     710,
     430
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-5024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     430
    ],
    [
     -338,
     430
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4577",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -430
    ],
    [
     338,
     -430
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6090",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     390
    ],
    [
     10,
     390
    ],
    [
     10,
     430
    ],
    [
     -90,
     430
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4715",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -430
    ],
    [
     538,
     -430
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6091",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     560
    ],
    [
     110,
     560
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6092",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     560
    ],
    [
     310,
     560
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4580",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -560
    ],
    [
     338,
     -560
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-4717",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     560
    ],
    [
     -338,
     560
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1812",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     520
    ],
    [
     10,
     520
    ],
    [
     10,
     560
    ],
    [
     -90,
     560
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6093",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     560
    ],
    [
     -538,
     560
    ]
   ]
  },
  {
   "from": "theme-evolution",
   "to": "feat-6094",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -690
    ],
    [
     -310,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-5028",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -690
    ],
    [
     338,
     -690
    ]
   ]
  },
  {
   "from": "theme-evolution",
   "to": "feat-6095",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -600
    ],
    [
     -10,
     -600
    ],
    [
     -10,
     -690
    ],
    [
     90,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-1813",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -600
    ],
    [
     638,
     -600
    ],
    [
     638,
     -690
    ],
    [
     738,
     -690
    ]
   ]
  },
  {
   "from": "theme-evolution",
   "to": "feat-6096",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -690
    ],
    [
     -510,
     -690
    ]
   ]
  },
  {
   "from": "theme-evolution",
   "to": "feat-6097",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -600
    ],
    [
     -610,
     -600
    ],
    [
     -610,
     -690
    ],
    [
     -710,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6098",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -690
    ],
    [
     538,
     -690
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6099",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     820
    ],
    [
     310,
     820
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-3632",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -730
    ],
    [
     638,
     -730
    ],
    [
     638,
     -820
    ],
    [
     738,
     -820
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6100",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     780
    ],
    [
     -38,
     780
    ],
    [
     -38,
     820
    ],
    [
     62,
     820
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-3633",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     820
    ],
    [
     -538,
     820
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-1816",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     780
    ],
    [
     -638,
     780
    ],
    [
     -638,
     820
    ],
    [
     -738,
     820
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6101",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     780
    ],
    [
     -238,
     780
    ],
    [
     -238,
     820
    ],
    [
     -138,
     820
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6102",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -820
    ],
    [
     338,
     -820
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6103",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     820
    ],
    [
     -338,
     820
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4602",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -820
    ],
    [
     538,
     -820
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6104",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     950
    ],
    [
     110,
     950
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4386",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -950
    ],
    [
     538,
     -950
    ]
   ]
  },
  {
   "from": "theme-evolution",
   "to": "feat-6105",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -950
    ],
    [
     -510,
     -950
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6106",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     950
    ],
    [
     -338,
     950
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4130",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -950
    ],
    [
     338,
     -950
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-4609",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     950
    ],
    [
     -538,
     950
    ]
   ]
  },
  {
   "from": "feat-1810",
   "to": "feat-1820",
   "kind": "req",
   "primary": true,
   "points": [
    [
     310,
     430
    ],
    [
     410,
     430
    ],
    [
     410,
     1080
    ],
    [
     510,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-3637",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1080
    ],
    [
     538,
     -1080
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6107",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1080
    ],
    [
     -538,
     1080
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6108",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1080
    ],
    [
     110,
     1080
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-4743",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1080
    ],
    [
     -338,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4614",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1080
    ],
    [
     338,
     -1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6109",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -990
    ],
    [
     638,
     -990
    ],
    [
     638,
     -1080
    ],
    [
     738,
     -1080
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1824",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1210
    ],
    [
     310,
     1210
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6110",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1170
    ],
    [
     10,
     1170
    ],
    [
     10,
     1210
    ],
    [
     -90,
     1210
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6111",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1210
    ],
    [
     110,
     1210
    ]
   ]
  },
  {
   "from": "feat-6097",
   "to": "feat-6112",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -710,
     -690
    ],
    [
     -810,
     -690
    ],
    [
     -810,
     -1210
    ],
    [
     -710,
     -1210
    ]
   ]
  },
  {
   "from": "feat-6095",
   "to": "feat-6113",
   "kind": "or",
   "primary": true,
   "points": [
    [
     90,
     -690
    ],
    [
     190,
     -690
    ],
    [
     190,
     -1210
    ],
    [
     90,
     -1210
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-5044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1210
    ],
    [
     -338,
     1210
    ]
   ]
  },
  {
   "from": "feat-4609",
   "to": "feat-3642",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -538,
     950
    ],
    [
     -638,
     950
    ],
    [
     -638,
     1210
    ],
    [
     -738,
     1210
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6114",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1210
    ],
    [
     -538,
     1210
    ]
   ]
  },
  {
   "from": "feat-6089",
   "to": "feat-6115",
   "kind": "req",
   "primary": true,
   "points": [
    [
     710,
     430
    ],
    [
     810,
     430
    ],
    [
     810,
     1340
    ],
    [
     710,
     1340
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6116",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1340
    ],
    [
     338,
     -1340
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-3643",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1340
    ],
    [
     -338,
     1340
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-6117",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1340
    ],
    [
     -538,
     1340
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6118",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1340
    ],
    [
     538,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1470
    ],
    [
     338,
     -1470
    ]
   ]
  },
  {
   "from": "feat-6094",
   "to": "feat-6119",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -310,
     -690
    ],
    [
     -210,
     -690
    ],
    [
     -210,
     -1470
    ],
    [
     -310,
     -1470
    ]
   ]
  },
  {
   "from": "feat-6097",
   "to": "feat-6120",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -710,
     -690
    ],
    [
     -810,
     -690
    ],
    [
     -810,
     -1470
    ],
    [
     -710,
     -1470
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-5048",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1470
    ],
    [
     538,
     -1470
    ]
   ]
  },
  {
   "from": "theme-energy",
   "to": "feat-1830",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -438,
     300
    ],
    [
     -438,
     1470
    ],
    [
     -538,
     1470
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6121",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1600
    ],
    [
     538,
     -1600
    ]
   ]
  },
  {
   "from": "feat-6105",
   "to": "feat-6122",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -510,
     -950
    ],
    [
     -610,
     -950
    ],
    [
     -610,
     -1600
    ],
    [
     -710,
     -1600
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6123",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1730
    ],
    [
     310,
     1730
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1162",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1690
    ],
    [
     -190,
     1690
    ],
    [
     -190,
     1730
    ],
    [
     -290,
     1730
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6124",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1690
    ],
    [
     610,
     1690
    ],
    [
     610,
     1730
    ],
    [
     710,
     1730
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-6125",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1690
    ],
    [
     10,
     1690
    ],
    [
     10,
     1730
    ],
    [
     -90,
     1730
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-2752",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1690
    ],
    [
     410,
     1690
    ],
    [
     410,
     1730
    ],
    [
     510,
     1730
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-5056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     438,
     -300
    ],
    [
     438,
     -1730
    ],
    [
     338,
     -1730
    ]
   ]
  },
  {
   "from": "theme-blood",
   "to": "feat-1250",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210,
     300
    ],
    [
     210,
     1730
    ],
    [
     110,
     1730
    ]
   ]
  }
 ]
};
