// Сгенерировано tools/build-class-aon.mjs barbarian — не редактируйте вручную (правьте data/barbarian/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "barbarian",
  "className": "Barbarian",
  "classGen": "варвара",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=57",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T15:35:27.084Z",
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
    "id": "group-instinct",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs barbarian",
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
   "minX": -922,
   "maxX": 922,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -902,
     "maxX": 902,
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
     "minX": -895,
     "maxX": 877,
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
   "image": "wizard/Class_Barbarian_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Barbarian",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-instinct",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "instinct-animal",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Animal",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "instinct-bloodrager",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Bloodrager",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "archetype": "Bloodragers"
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "instinct-decay",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Decay",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "instinct-dragon",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Dragon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "instinct-elemental",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Elemental",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "instinct-fury",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Fury",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "instinct-giant",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Giant",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "instinct-ligneous",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Ligneous",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "instinct-spirit",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Spirit",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "instinct-superstition",
   "kind": "option",
   "group": "group-instinct",
   "nameEn": "Superstition",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Reckless_Attack_Icon.webp",
   "id": "theme-rage",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -695,
   "y": 300,
   "captionSide": "right",
   "captionW": 54
  },
  {
   "image": "fighter/Great_Weapon_Fighting_Icon.webp",
   "id": "theme-strikes",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 229,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "theme-athletics",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 302,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "theme-senses",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -247,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "theme-beast",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 677,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "theme-spirit",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -502,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Darkvision_spell_Icon.webp",
   "id": "feat-5806",
   "kind": "feat",
   "nameEn": "Acute Vision",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -347,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-5807",
   "kind": "feat",
   "nameEn": "Adrenaline Rush",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-5808",
   "kind": "feat",
   "nameEn": "Draconic Arrogance",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-dragon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 577,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-5809",
   "kind": "feat",
   "nameEn": "Moment of Clarity",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Maintain_Intimidating_Presence_Icon.webp",
   "id": "feat-5810",
   "kind": "feat",
   "nameEn": "Raging Intimidation",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -147,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-5811",
   "kind": "feat",
   "nameEn": "Raging Thrower",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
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
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "feat-5812",
   "kind": "feat",
   "nameEn": "Acute Scent",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -147,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Brace_Melee_Icon.webp",
   "id": "feat-5813",
   "kind": "feat",
   "nameEn": "Bashing Charge",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Multiattack_Water_Elemental_Icon.webp",
   "id": "feat-4353",
   "kind": "feat",
   "nameEn": "Elemental Evolution",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "instinct-elemental"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -402,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Great_Weapon_Master_Bonus_Damage_Icon.webp",
   "id": "feat-5814",
   "kind": "feat",
   "nameEn": "Furious Finish",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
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
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Opportunity_Advantage_Icon.webp",
   "id": "feat-5815",
   "kind": "feat",
   "nameEn": "No Escape",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 560,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-5816",
   "kind": "feat",
   "nameEn": "Second Wind",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -395,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Purity_of_Body_Icon.webp",
   "id": "feat-5817",
   "kind": "feat",
   "nameEn": "Shake It Off",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Pushing_Attack_Melee_Icon.webp",
   "id": "feat-4787",
   "kind": "feat",
   "nameEn": "Barreling Charge",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 802,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Elk_Icon.webp",
   "id": "feat-5399",
   "kind": "feat",
   "nameEn": "Brutal Crush",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 777,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Wild_Shape_Badger_Icon.webp",
   "id": "feat-5400",
   "kind": "feat",
   "nameEn": "Creature Comforts",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 577,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fancy_Footwork_Icon.webp",
   "id": "feat-2275",
   "kind": "feat",
   "nameEn": "Farabellus Flip",
   "level": 4,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "feat-3628",
   "kind": "feat",
   "nameEn": "Ghost Wrangler",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "instinct-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -802,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-3573",
   "kind": "feat",
   "nameEn": "Inured to Alchemy",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fist_of_Unbroken_Air_Icon.webp",
   "id": "feat-5818",
   "kind": "feat",
   "nameEn": "Oversized Throw",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-5819",
   "kind": "feat",
   "nameEn": "Raging Athlete",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 2,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Aspect_of_the_Beast_Honey_Badger_Icon.webp",
   "id": "feat-5401",
   "kind": "feat",
   "nameEn": "Rip and Tear",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 377,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-5820",
   "kind": "feat",
   "nameEn": "Scars of Steel",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-fury"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -402,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "feat-5821",
   "kind": "feat",
   "nameEn": "Spiritual Guides",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -602,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-5822",
   "kind": "feat",
   "nameEn": "Supernatural Senses",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5812"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5812",
   "theme": "theme-senses",
   "x": -147,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Sweeping_Cinder_Strike_Icon.webp",
   "id": "feat-4795",
   "kind": "feat",
   "nameEn": "Swipe",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 690,
   "captionSide": "below",
   "captionW": 53
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-5823",
   "kind": "feat",
   "nameEn": "Wounded Rage",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Chimpanzee_Icon.webp",
   "id": "feat-5824",
   "kind": "feat",
   "nameEn": "Animal Skin",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 577,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Shove_Icon.webp",
   "id": "feat-5825",
   "kind": "feat",
   "nameEn": "Brutal Bully",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-5826",
   "kind": "feat",
   "nameEn": "Cleave",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 820,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "wizard/Fire_Bolt_Icon.webp",
   "id": "feat-5827",
   "kind": "feat",
   "nameEn": "Dragon's Rage Breath",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-dragon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 777,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-4354",
   "kind": "feat",
   "nameEn": "Elemental Explosion",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "instinct-elemental"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -402,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Bursting_Sinew_Icon.webp",
   "id": "feat-5828",
   "kind": "feat",
   "nameEn": "Giant's Stature",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-giant"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -802,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-5829",
   "kind": "feat",
   "nameEn": "Inner Strength",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -602,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Mage_Slayer_Saving_Throw_Advantage_Icon.webp",
   "id": "feat-5830",
   "kind": "feat",
   "nameEn": "Mage Hunter",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-superstition"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -202,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-5831",
   "kind": "feat",
   "nameEn": "Nocturnal Senses",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -347,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Indomitable_Icon.webp",
   "id": "feat-3574",
   "kind": "feat",
   "nameEn": "Pain Tolerance",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-5832",
   "kind": "feat",
   "nameEn": "Reactive Strike",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fangs_of_the_Fire_Snake_Icon.webp",
   "id": "feat-5833",
   "kind": "feat",
   "nameEn": "Scouring Rage",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Blur_Icon.webp",
   "id": "feat-5834",
   "kind": "feat",
   "nameEn": "Spirits' Interference",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -2,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "feat-151",
   "kind": "feat",
   "nameEn": "Animal Rage",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 777,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "feat-5835",
   "kind": "feat",
   "nameEn": "Animalistic Brutality",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 577,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Manoeuvring_Attack_Melee_Icon.webp",
   "id": "feat-5836",
   "kind": "feat",
   "nameEn": "Disarming Assault",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Frenzied_Strike_Icon.webp",
   "id": "feat-5837",
   "kind": "feat",
   "nameEn": "Follow-up Assault",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-5838",
   "kind": "feat",
   "nameEn": "Friendly Toss",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Reposition_Malefactor_Icon.webp",
   "id": "feat-5839",
   "kind": "feat",
   "nameEn": "Furious Bully",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Feral_Instinct_Icon.webp",
   "id": "feat-5840",
   "kind": "feat",
   "nameEn": "Instinctive Strike",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5812"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5812",
   "theme": "theme-senses",
   "x": -147,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stoneskin_Icon.webp",
   "id": "feat-5841",
   "kind": "feat",
   "nameEn": "Invulnerable Rager",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -395,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-5842",
   "kind": "feat",
   "nameEn": "Renewed Vigor",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-5843",
   "kind": "feat",
   "nameEn": "Share Rage",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Diving_Strike_Icon.webp",
   "id": "feat-4818",
   "kind": "feat",
   "nameEn": "Sudden Leap",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 2,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Tavern_Brawler_Icon.webp",
   "id": "feat-5844",
   "kind": "feat",
   "nameEn": "Thrash",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 602,
   "y": -950,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "fighter/Goading_Attack_Melee_Icon.webp",
   "id": "feat-5845",
   "kind": "feat",
   "nameEn": "Come and Get Me",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "feat-3638",
   "kind": "feat",
   "nameEn": "Corpse-Killer's Defiance",
   "level": 10,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fast_Movement_Icon.webp",
   "id": "feat-1617",
   "kind": "feat",
   "nameEn": "Determined Dash",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Unarmoured_Movement_Icon.webp",
   "id": "feat-5846",
   "kind": "feat",
   "nameEn": "Furious Sprint",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 2,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-5847",
   "kind": "feat",
   "nameEn": "Great Cleave",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5826"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5826",
   "theme": "theme-strikes",
   "x": -71,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Slow_Fall_Icon.webp",
   "id": "feat-5848",
   "kind": "feat",
   "nameEn": "Impressive Landing",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": -198,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mighty_Impel_Icon.webp",
   "id": "feat-5849",
   "kind": "feat",
   "nameEn": "Knockback",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -1080,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Weakening_Strike_Icon.webp",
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
   "theme": "theme-athletics",
   "x": 802,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "feat-5850",
   "kind": "feat",
   "nameEn": "Resounding Blow",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 529,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mage_Slayer_Break_Concentration_Icon.webp",
   "id": "feat-5851",
   "kind": "feat",
   "nameEn": "Silencing Strike",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Disarming_Attack_Melee_Icon.webp",
   "id": "feat-5852",
   "kind": "feat",
   "nameEn": "Tangle of Battle",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-5853",
   "kind": "feat",
   "nameEn": "Terrifying Howl",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -347,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-5854",
   "kind": "feat",
   "nameEn": "Dragon's Rage Wings",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-dragon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 577,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-5855",
   "kind": "feat",
   "nameEn": "Embrace the Pain",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Slam_Icon.webp",
   "id": "feat-5856",
   "kind": "feat",
   "nameEn": "Furious Grab",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-5857",
   "kind": "feat",
   "nameEn": "Predator's Pounce",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-animal"
    ]
   ],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 777,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-5858",
   "kind": "feat",
   "nameEn": "Spirit's Wrath",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -602,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-5859",
   "kind": "feat",
   "nameEn": "Sunder Spell",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-superstition"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -402,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-5860",
   "kind": "feat",
   "nameEn": "Titan's Stature",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5828"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5828",
   "theme": "theme-spirit",
   "x": -802,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Trip_Attack_Melee_Icon.webp",
   "id": "feat-5861",
   "kind": "feat",
   "nameEn": "Unbalancing Sweep",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-5862",
   "kind": "feat",
   "nameEn": "Awesome Blow",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5849"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5849",
   "theme": "theme-athletics",
   "x": 402,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-5863",
   "kind": "feat",
   "nameEn": "Giant's Lunge",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-giant"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -602,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-5864",
   "kind": "feat",
   "nameEn": "Impaling Thrust",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "feat-7072",
   "kind": "feat",
   "nameEn": "Meditate on This!",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -795,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-5865",
   "kind": "feat",
   "nameEn": "Sunder Enchantment",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5859"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5859",
   "theme": "theme-spirit",
   "x": -402,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-5407",
   "kind": "feat",
   "nameEn": "Towering Transformation",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-senses",
   "theme": "theme-senses",
   "x": -347,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Relentless_Avenger_Icon.webp",
   "id": "feat-5866",
   "kind": "feat",
   "nameEn": "Vengeful Strike",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5845"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5845",
   "theme": "theme-rage",
   "x": -595,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rush_of_the_Gale_Spirits_Icon.webp",
   "id": "feat-4847",
   "kind": "feat",
   "nameEn": "Whirlwind Strike",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Grand_Slam_Icon.webp",
   "id": "feat-5867",
   "kind": "feat",
   "nameEn": "Collateral Thrash",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5844"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5844",
   "theme": "theme-athletics",
   "x": 802,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wrathful_Smite_Icon.webp",
   "id": "feat-5868",
   "kind": "feat",
   "nameEn": "Desperate Wrath",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-5869",
   "kind": "feat",
   "nameEn": "Dragon Transformation",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5854"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5854",
   "theme": "theme-beast",
   "x": 377,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Vengeance_Icon.webp",
   "id": "feat-5870",
   "kind": "feat",
   "nameEn": "Furious Vengeance",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "instinct-fury"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -402,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-5871",
   "kind": "feat",
   "nameEn": "Penetrating Projectile",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 402,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shatter_Icon.webp",
   "id": "feat-5872",
   "kind": "feat",
   "nameEn": "Shattering Blows",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-5873",
   "kind": "feat",
   "nameEn": "Brutal Critical",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-5874",
   "kind": "feat",
   "nameEn": "Perfect Clarity",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-5875",
   "kind": "feat",
   "nameEn": "Vicious Evisceration",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 129,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Touch_of_the_Storm_Icon.webp",
   "id": "feat-5876",
   "kind": "feat",
   "nameEn": "Whirlwind Toss",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5867"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5867",
   "theme": "theme-athletics",
   "x": 802,
   "y": -1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Steadfast_Strike_Icon.webp",
   "id": "feat-5877",
   "kind": "feat",
   "nameEn": "Annihilating Swing",
   "level": 20,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 329,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-5878",
   "kind": "feat",
   "nameEn": "Contagious Rage",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5843"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5843",
   "theme": "theme-rage",
   "x": -795,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Thunderwave_Icon.webp",
   "id": "feat-5879",
   "kind": "feat",
   "nameEn": "Quaking Stomp",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-athletics",
   "theme": "theme-athletics",
   "x": 202,
   "y": -1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "feat-5880",
   "kind": "feat",
   "nameEn": "Unstoppable Juggernaut",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-rage",
   "theme": "theme-rage",
   "x": -595,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-rage",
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
     -695,
     190
    ],
    [
     -695,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-strikes",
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
     229,
     190
    ],
    [
     229,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-athletics",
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
     302,
     -190
    ],
    [
     302,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-senses",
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
     -247,
     190
    ],
    [
     -247,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-beast",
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
     677,
     190
    ],
    [
     677,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-spirit",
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
     -502,
     -190
    ],
    [
     -502,
     -300
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5806",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     430
    ],
    [
     -347,
     430
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5807",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     430
    ],
    [
     -595,
     430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5808",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     430
    ],
    [
     577,
     430
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5809",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     430
    ],
    [
     -795,
     430
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5810",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     430
    ],
    [
     -147,
     430
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5811",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -430
    ],
    [
     202,
     -430
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-4774",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -430
    ],
    [
     402,
     -430
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5812",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     560
    ],
    [
     -147,
     560
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5813",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -560
    ],
    [
     402,
     -560
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-4353",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -560
    ],
    [
     -402,
     -560
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5814",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     560
    ],
    [
     -795,
     560
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-4782",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     560
    ],
    [
     329,
     560
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5815",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     560
    ],
    [
     129,
     560
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5816",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     520
    ],
    [
     -495,
     520
    ],
    [
     -495,
     560
    ],
    [
     -395,
     560
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5817",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     560
    ],
    [
     -595,
     560
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-4787",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -600
    ],
    [
     702,
     -600
    ],
    [
     702,
     -690
    ],
    [
     802,
     -690
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5399",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     690
    ],
    [
     777,
     690
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5400",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     690
    ],
    [
     577,
     690
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-2275",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -690
    ],
    [
     202,
     -690
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-3628",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -600
    ],
    [
     -702,
     -600
    ],
    [
     -702,
     -690
    ],
    [
     -802,
     -690
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-3573",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     690
    ],
    [
     -795,
     690
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5818",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -690
    ],
    [
     402,
     -690
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5819",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -600
    ],
    [
     102,
     -600
    ],
    [
     102,
     -690
    ],
    [
     2,
     -690
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5401",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     650
    ],
    [
     477,
     650
    ],
    [
     477,
     690
    ],
    [
     377,
     690
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5820",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -690
    ],
    [
     -402,
     -690
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5821",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -690
    ],
    [
     -602,
     -690
    ]
   ]
  },
  {
   "from": "feat-5812",
   "to": "feat-5822",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -147,
     560
    ],
    [
     -47,
     560
    ],
    [
     -47,
     690
    ],
    [
     -147,
     690
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-4795",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     690
    ],
    [
     129,
     690
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5823",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     690
    ],
    [
     -595,
     690
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5824",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     820
    ],
    [
     577,
     820
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5825",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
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
   "from": "theme-strikes",
   "to": "feat-5826",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     820
    ],
    [
     129,
     820
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5827",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     820
    ],
    [
     777,
     820
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-4354",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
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
   "from": "theme-spirit",
   "to": "feat-5828",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -730
    ],
    [
     -702,
     -730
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
   "from": "theme-spirit",
   "to": "feat-5829",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -820
    ],
    [
     -602,
     -820
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5830",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -730
    ],
    [
     -302,
     -730
    ],
    [
     -302,
     -820
    ],
    [
     -202,
     -820
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5831",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     820
    ],
    [
     -347,
     820
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-3574",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     820
    ],
    [
     -595,
     820
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     820
    ],
    [
     329,
     820
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5833",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     820
    ],
    [
     -795,
     820
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5834",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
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
   "from": "theme-beast",
   "to": "feat-151",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     950
    ],
    [
     777,
     950
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5835",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     950
    ],
    [
     577,
     950
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5836",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     950
    ],
    [
     329,
     950
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5837",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     950
    ],
    [
     129,
     950
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5838",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -950
    ],
    [
     402,
     -950
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5839",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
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
   "from": "feat-5812",
   "to": "feat-5840",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -147,
     560
    ],
    [
     -47,
     560
    ],
    [
     -47,
     950
    ],
    [
     -147,
     950
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5841",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     910
    ],
    [
     -495,
     910
    ],
    [
     -495,
     950
    ],
    [
     -395,
     950
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5842",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     950
    ],
    [
     -595,
     950
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5843",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     950
    ],
    [
     -795,
     950
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-4818",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -860
    ],
    [
     102,
     -860
    ],
    [
     102,
     -950
    ],
    [
     2,
     -950
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5844",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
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
     602,
     -950
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5845",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1080
    ],
    [
     -595,
     1080
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-3638",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1080
    ],
    [
     -795,
     1080
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-1617",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -1080
    ],
    [
     202,
     -1080
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5846",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -990
    ],
    [
     102,
     -990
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
   "from": "feat-5826",
   "to": "feat-5847",
   "kind": "req",
   "primary": true,
   "points": [
    [
     129,
     820
    ],
    [
     29,
     820
    ],
    [
     29,
     1080
    ],
    [
     -71,
     1080
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5848",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -990
    ],
    [
     -98,
     -990
    ],
    [
     -98,
     -1080
    ],
    [
     -198,
     -1080
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5849",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -1080
    ],
    [
     402,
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
     802,
     -690
    ],
    [
     902,
     -690
    ],
    [
     902,
     -1080
    ],
    [
     802,
     -1080
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5850",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1040
    ],
    [
     429,
     1040
    ],
    [
     429,
     1080
    ],
    [
     529,
     1080
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5851",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1080
    ],
    [
     329,
     1080
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5852",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1080
    ],
    [
     129,
     1080
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5853",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     1080
    ],
    [
     -347,
     1080
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5854",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     1210
    ],
    [
     577,
     1210
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5855",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1210
    ],
    [
     -595,
     1210
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5856",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -1210
    ],
    [
     202,
     -1210
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5857",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     677,
     300
    ],
    [
     677,
     1210
    ],
    [
     777,
     1210
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5858",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -1210
    ],
    [
     -602,
     -1210
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5859",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -1210
    ],
    [
     -402,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5828",
   "to": "feat-5860",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -802,
     -820
    ],
    [
     -902,
     -820
    ],
    [
     -902,
     -1210
    ],
    [
     -802,
     -1210
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5861",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1210
    ],
    [
     129,
     1210
    ]
   ]
  },
  {
   "from": "feat-5849",
   "to": "feat-5862",
   "kind": "req",
   "primary": true,
   "points": [
    [
     402,
     -1080
    ],
    [
     502,
     -1080
    ],
    [
     502,
     -1340
    ],
    [
     402,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5863",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -1340
    ],
    [
     -602,
     -1340
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5864",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1340
    ],
    [
     129,
     1340
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-7072",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1340
    ],
    [
     -795,
     1340
    ]
   ]
  },
  {
   "from": "feat-5859",
   "to": "feat-5865",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -402,
     -1210
    ],
    [
     -302,
     -1210
    ],
    [
     -302,
     -1340
    ],
    [
     -402,
     -1340
    ]
   ]
  },
  {
   "from": "theme-senses",
   "to": "feat-5407",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -247,
     300
    ],
    [
     -247,
     1340
    ],
    [
     -347,
     1340
    ]
   ]
  },
  {
   "from": "feat-5845",
   "to": "feat-5866",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -595,
     1080
    ],
    [
     -495,
     1080
    ],
    [
     -495,
     1340
    ],
    [
     -595,
     1340
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-4847",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1340
    ],
    [
     329,
     1340
    ]
   ]
  },
  {
   "from": "feat-5844",
   "to": "feat-5867",
   "kind": "req",
   "primary": true,
   "points": [
    [
     602,
     -950
    ],
    [
     702,
     -950
    ],
    [
     702,
     -1470
    ],
    [
     802,
     -1470
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5868",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1470
    ],
    [
     -595,
     1470
    ]
   ]
  },
  {
   "from": "feat-5854",
   "to": "feat-5869",
   "kind": "req",
   "primary": true,
   "points": [
    [
     577,
     1210
    ],
    [
     477,
     1210
    ],
    [
     477,
     1470
    ],
    [
     377,
     1470
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-5870",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -502,
     -300
    ],
    [
     -502,
     -1470
    ],
    [
     -402,
     -1470
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5871",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -1470
    ],
    [
     402,
     -1470
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5872",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1470
    ],
    [
     129,
     1470
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5873",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1600
    ],
    [
     329,
     1600
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5874",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1600
    ],
    [
     -595,
     1600
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5875",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1600
    ],
    [
     129,
     1600
    ]
   ]
  },
  {
   "from": "feat-5867",
   "to": "feat-5876",
   "kind": "req",
   "primary": true,
   "points": [
    [
     802,
     -1470
    ],
    [
     902,
     -1470
    ],
    [
     902,
     -1600
    ],
    [
     802,
     -1600
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5877",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     229,
     300
    ],
    [
     229,
     1730
    ],
    [
     329,
     1730
    ]
   ]
  },
  {
   "from": "feat-5843",
   "to": "feat-5878",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -795,
     950
    ],
    [
     -895,
     950
    ],
    [
     -895,
     1730
    ],
    [
     -795,
     1730
    ]
   ]
  },
  {
   "from": "theme-athletics",
   "to": "feat-5879",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     302,
     -300
    ],
    [
     302,
     -1730
    ],
    [
     202,
     -1730
    ]
   ]
  },
  {
   "from": "theme-rage",
   "to": "feat-5880",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -695,
     300
    ],
    [
     -695,
     1730
    ],
    [
     -595,
     1730
    ]
   ]
  }
 ]
};
