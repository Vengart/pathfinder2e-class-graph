// Сгенерировано tools/build-class-aon.mjs druid — не редактируйте вручную (правьте data/druid/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "druid",
  "className": "Druid",
  "classGen": "друида",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=34",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T06:10:57.248Z",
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
    "id": "group-order",
    "compact": true
   },
   {
    "id": "group-voice",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs druid",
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
   "minX": -1309,
   "maxX": 1276,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1289,
     "maxX": 1211,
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
     "minX": -1256,
     "maxX": 1256,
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
   "image": "wizard/Class_Druid_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Druid",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-order",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "order-animal",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Animal",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "order-cultivation",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Cultivation",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "order-flame",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Flame",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "order-leaf",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Leaf",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Cloudkill_Icon.webp",
   "id": "order-spore",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Spore",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Stoneskin_Icon.webp",
   "id": "order-stone",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Stone",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "order-storm",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Storm",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "order-untamed",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Untamed",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "order-wave",
   "kind": "option",
   "group": "group-order",
   "nameEn": "Wave",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-voice",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "voice-animal-empathy-druid",
   "kind": "option",
   "group": "group-voice",
   "nameEn": "Animal Empathy (Druid)",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "voice-plant-empathy",
   "kind": "option",
   "group": "group-voice",
   "nameEn": "Plant Empathy",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Wild_Shape_Badger_Icon.webp",
   "id": "theme-shapes",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1189,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "theme-transform",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 188,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Speak_with_Animals.webp",
   "id": "theme-companion",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -513,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "300px-Plant_Growth.webp",
   "id": "theme-leaf",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1011,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "theme-storm",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1056,
   "y": 300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "theme-elements",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1056,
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
   "x": 608,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "monk/Primal_Strike_Icon.webp",
   "id": "theme-primal",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 335,
   "y": -300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "theme-wild",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -260,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "feat-4708",
   "kind": "feat",
   "nameEn": "Animal Companion",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-animal"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-animal"
   ],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -213,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "feat-4709",
   "kind": "feat",
   "nameEn": "Animal Empathy (Druid)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "grantedBy": [
    "voice-animal-empathy-druid"
   ],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -613,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-2970",
   "kind": "feat",
   "nameEn": "Fire Lung",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-flame"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-flame"
   ],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -756,
   "y": 430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-4710",
   "kind": "feat",
   "nameEn": "Leshy Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-cultivation",
    "order-leaf",
    "order-spore"
   ],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -413,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-4711",
   "kind": "feat",
   "nameEn": "Plant Empathy",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "grantedBy": [
    "voice-plant-empathy"
   ],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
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
   "x": 508,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-2971",
   "kind": "feat",
   "nameEn": "Shore Step",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-wave"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-wave"
   ],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -956,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-2972",
   "kind": "feat",
   "nameEn": "Steadying Stone",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-stone"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-stone"
   ],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -1156,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Touch_of_the_Storm_Icon.webp",
   "id": "feat-4712",
   "kind": "feat",
   "nameEn": "Storm Born",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-storm"
   ],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 1156,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "feat-4713",
   "kind": "feat",
   "nameEn": "Untamed Form",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-untamed"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "order-untamed"
   ],
   "parentId": "theme-shapes",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Shillelagh_Icon.webp",
   "id": "feat-4714",
   "kind": "feat",
   "nameEn": "Verdant Weapon",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 711,
   "y": -430,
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
   "x": 708,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Primal_Stampede_Icon.webp",
   "id": "feat-4716",
   "kind": "feat",
   "nameEn": "Call of the Wild",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 435,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-4717",
   "kind": "feat",
   "nameEn": "Enhanced Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -413,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Exceptional_Training_Icon.webp",
   "id": "feat-4718",
   "kind": "feat",
   "nameEn": "Order Explorer",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 235,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "feat-4719",
   "kind": "feat",
   "nameEn": "Poison Resistance",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -360,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-4720",
   "kind": "feat",
   "nameEn": "Anthropomorphic Shape",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -889,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-5399",
   "kind": "feat",
   "nameEn": "Brutal Crush",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-untamed"
    ]
   ],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": -112,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Sleeping_Condition_Icon.webp",
   "id": "feat-5400",
   "kind": "feat",
   "nameEn": "Creature Comforts",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-untamed"
    ]
   ],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 88,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Minor_Illusion_Icon.webp",
   "id": "feat-8416",
   "kind": "feat",
   "nameEn": "Cryptic Spell",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 508,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "feat-4721",
   "kind": "feat",
   "nameEn": "Elemental Summons",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 435,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-2973",
   "kind": "feat",
   "nameEn": "Fire Resistance",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-flame"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -1156,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-4722",
   "kind": "feat",
   "nameEn": "Forest Passage",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-4723",
   "kind": "feat",
   "nameEn": "Form Control",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-4724",
   "kind": "feat",
   "nameEn": "Leshy Familiar Secrets",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -413,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Elk_Icon.webp",
   "id": "feat-4725",
   "kind": "feat",
   "nameEn": "Mature Animal Companion (Druid)",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": -213,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Turn_the_Tide_Icon.webp",
   "id": "feat-2974",
   "kind": "feat",
   "nameEn": "Natural Swimmer",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-wave"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -956,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-4726",
   "kind": "feat",
   "nameEn": "Order Magic",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4718"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4718",
   "theme": "theme-primal",
   "x": 235,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-5401",
   "kind": "feat",
   "nameEn": "Rip and Tear",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-untamed"
    ]
   ],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 288,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-2975",
   "kind": "feat",
   "nameEn": "Sheltering Cave",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-stone"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -756,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sleet_Storm_Icon.webp",
   "id": "feat-4727",
   "kind": "feat",
   "nameEn": "Snowdrift Spell",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 956,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-2976",
   "kind": "feat",
   "nameEn": "Advanced Elemental Spell",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-flame",
     "order-stone",
     "order-storm",
     "order-wave"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -956,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "Horse.webp",
   "id": "feat-9512",
   "kind": "feat",
   "nameEn": "Chiardmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": 187,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Water_Whip_Pull_Icon.webp",
   "id": "feat-4728",
   "kind": "feat",
   "nameEn": "Current Spell",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 708,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-7622",
   "kind": "feat",
   "nameEn": "Fungal Exhalation",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 911,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-4729",
   "kind": "feat",
   "nameEn": "Grown of Oak",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "feat-7623",
   "kind": "feat",
   "nameEn": "Hedge Prison",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "order-cultivation"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 711,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "feat-4730",
   "kind": "feat",
   "nameEn": "Insect Shape",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -889,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-4731",
   "kind": "feat",
   "nameEn": "Instinctive Support",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": -13,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shaping_of_the_Ice_Icon.webp",
   "id": "feat-7070",
   "kind": "feat",
   "nameEn": "Intensified Element Stance",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -1156,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mist_Stance_Icon.webp",
   "id": "feat-5402",
   "kind": "feat",
   "nameEn": "Misty Transformation",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 88,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-9513",
   "kind": "feat",
   "nameEn": "Nidarrmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": -213,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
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
   "x": 508,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Witch_Bolt_Icon.webp",
   "id": "feat-4732",
   "kind": "feat",
   "nameEn": "Storm Retribution",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 956,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-5403",
   "kind": "feat",
   "nameEn": "Toppling Transformation",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 288,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-8418",
   "kind": "feat",
   "nameEn": "Can't You See?",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 40,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Menacing_Attack_Melee_Icon.webp",
   "id": "feat-4733",
   "kind": "feat",
   "nameEn": "Deimatic Display",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -160,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "feat-8419",
   "kind": "feat",
   "nameEn": "Eerie Environs",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -560,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-8420",
   "kind": "feat",
   "nameEn": "Eerie Traces",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -760,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-4734",
   "kind": "feat",
   "nameEn": "Ferocious Shape",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "feat-4735",
   "kind": "feat",
   "nameEn": "Fey Caller",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 235,
   "y": -950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-2977",
   "kind": "feat",
   "nameEn": "Fiery Retort",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-flame"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -1156,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "feat-4736",
   "kind": "feat",
   "nameEn": "Floral Restoration",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 911,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-8421",
   "kind": "feat",
   "nameEn": "Forgotten Presence",
   "level": 8,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -360,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Chimpanzee_Icon.webp",
   "id": "feat-4737",
   "kind": "feat",
   "nameEn": "Incredible Companion (Druid)",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4725"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4725",
   "theme": "theme-companion",
   "x": -413,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4738",
   "kind": "feat",
   "nameEn": "Raise Menhir",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -956,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-4739",
   "kind": "feat",
   "nameEn": "Soaring Shape",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -889,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-4740",
   "kind": "feat",
   "nameEn": "Wind Caller",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 956,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "feat-8422",
   "kind": "feat",
   "nameEn": "Eerie Proclamation",
   "level": 10,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -360,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Conjure_Elemental_Water_Elemental_Icon.webp",
   "id": "feat-4741",
   "kind": "feat",
   "nameEn": "Elemental Shape",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flesh_to_Stone_Icon.webp",
   "id": "feat-2978",
   "kind": "feat",
   "nameEn": "Harden Flesh",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-stone"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -1156,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-4742",
   "kind": "feat",
   "nameEn": "Healing Transformation",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 88,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-4743",
   "kind": "feat",
   "nameEn": "Overwhelming Energy",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 708,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "feat-4744",
   "kind": "feat",
   "nameEn": "Plant Shape",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -889,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-4745",
   "kind": "feat",
   "nameEn": "Primal Howl",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4737"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4737",
   "theme": "theme-companion",
   "x": -413,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Magic_Weapon_Icon.webp",
   "id": "feat-4746",
   "kind": "feat",
   "nameEn": "Pristine Weapon",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4714"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4714",
   "theme": "theme-leaf",
   "x": 711,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4747",
   "kind": "feat",
   "nameEn": "Side by Side (Druid)",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": -213,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-4748",
   "kind": "feat",
   "nameEn": "Thunderclap Spell",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 1156,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-5404",
   "kind": "feat",
   "nameEn": "Defensive Dismissal",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 35,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "feat-4749",
   "kind": "feat",
   "nameEn": "Dragon Shape",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4739"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4739",
   "theme": "theme-shapes",
   "x": -689,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-5405",
   "kind": "feat",
   "nameEn": "Explosive Metamorphosis",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 88,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-4750",
   "kind": "feat",
   "nameEn": "Garland Spell",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 911,
   "y": -1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Instinctive_Charm_Icon.webp",
   "id": "feat-341",
   "kind": "feat",
   "nameEn": "Green Tongue",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-4711"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4711",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "feat-3641",
   "kind": "feat",
   "nameEn": "Necromantic Deflection",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 235,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-1152",
   "kind": "feat",
   "nameEn": "Pesh Skin",
   "level": 12,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 288,
   "y": 1210,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-4751",
   "kind": "feat",
   "nameEn": "Primal Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 435,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "feat-4752",
   "kind": "feat",
   "nameEn": "Primal Summons",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4716"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4716",
   "theme": "theme-primal",
   "x": 635,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Destroy_Water_Icon.webp",
   "id": "feat-2979",
   "kind": "feat",
   "nameEn": "Purifying Spell",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "order-wave"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": -956,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Create_Water_Icon.webp",
   "id": "feat-4753",
   "kind": "feat",
   "nameEn": "Wandering Oasis",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -160,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-8424",
   "kind": "feat",
   "nameEn": "Bizarre Transformation",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-5406",
   "kind": "feat",
   "nameEn": "Cleansing Transformation",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4742"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4742",
   "theme": "theme-transform",
   "x": -112,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-4754",
   "kind": "feat",
   "nameEn": "Reactive Transformation",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ],
    [
     "feat-4749",
     "feat-4741",
     "feat-4744",
     "feat-4739"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4749",
   "theme": "theme-shapes",
   "x": -689,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-4755",
   "kind": "feat",
   "nameEn": "Sow Spell",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 508,
   "y": 1340,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Aspect_of_the_Beast_Honey_Badger_Icon.webp",
   "id": "feat-4756",
   "kind": "feat",
   "nameEn": "Specialized Companion (Druid)",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4737"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4737",
   "theme": "theme-companion",
   "x": -413,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Purity_of_Body_Icon.webp",
   "id": "feat-4757",
   "kind": "feat",
   "nameEn": "Timeless Nature",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 235,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-5407",
   "kind": "feat",
   "nameEn": "Towering Transformation",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transform",
   "theme": "theme-transform",
   "x": 88,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-4758",
   "kind": "feat",
   "nameEn": "Verdant Metamorphosis",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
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
   "x": 708,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strike_Melee_Icon.webp",
   "id": "feat-4759",
   "kind": "feat",
   "nameEn": "Impaling Briars",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-leaf",
     "order-cultivation",
     "order-spore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 1111,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-4760",
   "kind": "feat",
   "nameEn": "Monstrosity Shape",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -889,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-5408",
   "kind": "feat",
   "nameEn": "Too Much to Swallow",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4713",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wind_Walk_Icon.webp",
   "id": "feat-4761",
   "kind": "feat",
   "nameEn": "Uplifting Winds",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "order-storm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-storm",
   "theme": "theme-storm",
   "x": 1156,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-4762",
   "kind": "feat",
   "nameEn": "Invoke Disaster",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4740"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4740",
   "theme": "theme-storm",
   "x": 756,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-4763",
   "kind": "feat",
   "nameEn": "Perfect Form Control",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4723"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4723",
   "theme": "theme-shapes",
   "x": -1089,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-4764",
   "kind": "feat",
   "nameEn": "Primal Aegis",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 435,
   "y": -1600,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-1160",
   "kind": "feat",
   "nameEn": "Apex Companion",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4708"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4708",
   "theme": "theme-companion",
   "x": -13,
   "y": -1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-2750",
   "kind": "feat",
   "nameEn": "Heart of the Kaiju",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4760"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4760",
   "theme": "theme-shapes",
   "x": -889,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-4765",
   "kind": "feat",
   "nameEn": "Hierophant's Power",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-primal",
   "theme": "theme-primal",
   "x": 235,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Gate_Icon.webp",
   "id": "feat-4766",
   "kind": "feat",
   "nameEn": "Ley Line Conduit",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 508,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-4767",
   "kind": "feat",
   "nameEn": "True Shapeshifter",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4749"
    ],
    [
     "feat-4713"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4749",
   "theme": "theme-shapes",
   "x": -689,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-1251",
   "kind": "feat",
   "nameEn": "Verdant Presence",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-leaf",
   "theme": "theme-leaf",
   "x": 911,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-shapes",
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
     -1189,
     -190
    ],
    [
     -1189,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-transform",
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
     188,
     190
    ],
    [
     188,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-companion",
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
     -513,
     -190
    ],
    [
     -513,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-leaf",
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
     1011,
     -190
    ],
    [
     1011,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-storm",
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
     1056,
     190
    ],
    [
     1056,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-elements",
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
     -1056,
     190
    ],
    [
     -1056,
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
     190
    ],
    [
     608,
     190
    ],
    [
     608,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-primal",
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
     335,
     -190
    ],
    [
     335,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-wild",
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
     -260,
     190
    ],
    [
     -260,
     300
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4708",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -513,
     -300
    ],
    [
     -513,
     -340
    ],
    [
     -313,
     -340
    ],
    [
     -313,
     -430
    ],
    [
     -213,
     -430
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4709",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -513,
     -300
    ],
    [
     -513,
     -430
    ],
    [
     -613,
     -430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2970",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     390
    ],
    [
     -856,
     390
    ],
    [
     -856,
     430
    ],
    [
     -756,
     430
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4710",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -513,
     -300
    ],
    [
     -513,
     -430
    ],
    [
     -413,
     -430
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4711",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -430
    ],
    [
     1111,
     -430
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
     608,
     300
    ],
    [
     608,
     430
    ],
    [
     508,
     430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2971",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     430
    ],
    [
     -956,
     430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2972",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     430
    ],
    [
     -1156,
     430
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4712",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     430
    ],
    [
     1156,
     430
    ]
   ]
  },
  {
   "from": "theme-shapes",
   "to": "feat-4713",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1189,
     -300
    ],
    [
     -1189,
     -430
    ],
    [
     -1089,
     -430
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4714",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -430
    ],
    [
     711,
     -430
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
     608,
     300
    ],
    [
     608,
     430
    ],
    [
     708,
     430
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4716",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -560
    ],
    [
     435,
     -560
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4717",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -513,
     -300
    ],
    [
     -513,
     -560
    ],
    [
     -413,
     -560
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4718",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -560
    ],
    [
     235,
     -560
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4719",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     560
    ],
    [
     -360,
     560
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4720",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -690
    ],
    [
     -889,
     -690
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5399",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     650
    ],
    [
     -12,
     650
    ],
    [
     -12,
     690
    ],
    [
     -112,
     690
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5400",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     690
    ],
    [
     88,
     690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-8416",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     608,
     300
    ],
    [
     608,
     690
    ],
    [
     508,
     690
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4721",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -690
    ],
    [
     435,
     -690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2973",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     690
    ],
    [
     -1156,
     690
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4722",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -690
    ],
    [
     1111,
     -690
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4723",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -690
    ],
    [
     -1089,
     -690
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4724",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -513,
     -300
    ],
    [
     -513,
     -690
    ],
    [
     -413,
     -690
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4725",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -690
    ],
    [
     -213,
     -690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2974",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     690
    ],
    [
     -956,
     690
    ]
   ]
  },
  {
   "from": "feat-4718",
   "to": "feat-4726",
   "kind": "req",
   "primary": true,
   "points": [
    [
     235,
     -560
    ],
    [
     135,
     -560
    ],
    [
     135,
     -690
    ],
    [
     235,
     -690
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5401",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     690
    ],
    [
     288,
     690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2975",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     650
    ],
    [
     -856,
     650
    ],
    [
     -856,
     690
    ],
    [
     -756,
     690
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4727",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     690
    ],
    [
     956,
     690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2976",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     820
    ],
    [
     -956,
     820
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-9512",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -730
    ],
    [
     87,
     -730
    ],
    [
     87,
     -820
    ],
    [
     187,
     -820
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4728",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     608,
     300
    ],
    [
     608,
     820
    ],
    [
     708,
     820
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-7622",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -820
    ],
    [
     911,
     -820
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4729",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -820
    ],
    [
     1111,
     -820
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-7623",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -730
    ],
    [
     811,
     -730
    ],
    [
     811,
     -820
    ],
    [
     711,
     -820
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4730",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -820
    ],
    [
     -889,
     -820
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4731",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -820
    ],
    [
     -13,
     -820
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7070",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     820
    ],
    [
     -1156,
     820
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5402",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     820
    ],
    [
     88,
     820
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-9513",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -820
    ],
    [
     -213,
     -820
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
     608,
     300
    ],
    [
     608,
     820
    ],
    [
     508,
     820
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4732",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     820
    ],
    [
     956,
     820
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5403",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     820
    ],
    [
     288,
     820
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8418",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     910
    ],
    [
     -60,
     910
    ],
    [
     -60,
     950
    ],
    [
     40,
     950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4733",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     950
    ],
    [
     -160,
     950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8419",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     910
    ],
    [
     -460,
     910
    ],
    [
     -460,
     950
    ],
    [
     -560,
     950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8420",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     910
    ],
    [
     -660,
     910
    ],
    [
     -660,
     950
    ],
    [
     -760,
     950
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4734",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -950
    ],
    [
     -1089,
     -950
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4735",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -950
    ],
    [
     235,
     -950
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2977",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     950
    ],
    [
     -1156,
     950
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4736",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -950
    ],
    [
     911,
     -950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8421",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     950
    ],
    [
     -360,
     950
    ]
   ]
  },
  {
   "from": "feat-4725",
   "to": "feat-4737",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -690
    ],
    [
     -313,
     -690
    ],
    [
     -313,
     -950
    ],
    [
     -413,
     -950
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-4738",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     950
    ],
    [
     -956,
     950
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4739",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -950
    ],
    [
     -889,
     -950
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4740",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     950
    ],
    [
     956,
     950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8422",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     1080
    ],
    [
     -360,
     1080
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4741",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -1080
    ],
    [
     -1089,
     -1080
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2978",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     1080
    ],
    [
     -1156,
     1080
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-4742",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     1080
    ],
    [
     88,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4743",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     608,
     300
    ],
    [
     608,
     1080
    ],
    [
     708,
     1080
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4744",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -1080
    ],
    [
     -889,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4737",
   "to": "feat-4745",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -413,
     -950
    ],
    [
     -513,
     -950
    ],
    [
     -513,
     -1080
    ],
    [
     -413,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4714",
   "to": "feat-4746",
   "kind": "req",
   "primary": true,
   "points": [
    [
     711,
     -430
    ],
    [
     611,
     -430
    ],
    [
     611,
     -1080
    ],
    [
     711,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4747",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -1080
    ],
    [
     -213,
     -1080
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4748",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     1080
    ],
    [
     1156,
     1080
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-5404",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1120
    ],
    [
     135,
     -1120
    ],
    [
     135,
     -1210
    ],
    [
     35,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4739",
   "to": "feat-4749",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -889,
     -950
    ],
    [
     -789,
     -950
    ],
    [
     -789,
     -1210
    ],
    [
     -689,
     -1210
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5405",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     1210
    ],
    [
     88,
     1210
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4750",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -1210
    ],
    [
     911,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4711",
   "to": "feat-341",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1111,
     -430
    ],
    [
     1211,
     -430
    ],
    [
     1211,
     -1210
    ],
    [
     1111,
     -1210
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-3641",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1210
    ],
    [
     235,
     -1210
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-1152",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     1210
    ],
    [
     288,
     1210
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4751",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1210
    ],
    [
     435,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4716",
   "to": "feat-4752",
   "kind": "req",
   "primary": true,
   "points": [
    [
     435,
     -560
    ],
    [
     535,
     -560
    ],
    [
     535,
     -1210
    ],
    [
     635,
     -1210
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2979",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1056,
     300
    ],
    [
     -1056,
     1210
    ],
    [
     -956,
     1210
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4753",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -260,
     300
    ],
    [
     -260,
     1210
    ],
    [
     -160,
     1210
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-8424",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -1340
    ],
    [
     -1089,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4742",
   "to": "feat-5406",
   "kind": "req",
   "primary": true,
   "points": [
    [
     88,
     1080
    ],
    [
     -12,
     1080
    ],
    [
     -12,
     1340
    ],
    [
     -112,
     1340
    ]
   ]
  },
  {
   "from": "feat-4749",
   "to": "feat-4754",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -689,
     -1210
    ],
    [
     -589,
     -1210
    ],
    [
     -589,
     -1340
    ],
    [
     -689,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4755",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     608,
     300
    ],
    [
     608,
     1340
    ],
    [
     508,
     1340
    ]
   ]
  },
  {
   "from": "feat-4737",
   "to": "feat-4756",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -413,
     -950
    ],
    [
     -513,
     -950
    ],
    [
     -513,
     -1340
    ],
    [
     -413,
     -1340
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4757",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1340
    ],
    [
     235,
     -1340
    ]
   ]
  },
  {
   "from": "theme-transform",
   "to": "feat-5407",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     188,
     300
    ],
    [
     188,
     1340
    ],
    [
     88,
     1340
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4758",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -1340
    ],
    [
     1111,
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
     608,
     300
    ],
    [
     608,
     1470
    ],
    [
     708,
     1470
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-4759",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -1470
    ],
    [
     1111,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-4760",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -1470
    ],
    [
     -889,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4713",
   "to": "feat-5408",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -430
    ],
    [
     -989,
     -430
    ],
    [
     -989,
     -1470
    ],
    [
     -1089,
     -1470
    ]
   ]
  },
  {
   "from": "theme-storm",
   "to": "feat-4761",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1056,
     300
    ],
    [
     1056,
     1470
    ],
    [
     1156,
     1470
    ]
   ]
  },
  {
   "from": "feat-4740",
   "to": "feat-4762",
   "kind": "req",
   "primary": true,
   "points": [
    [
     956,
     950
    ],
    [
     856,
     950
    ],
    [
     856,
     1600
    ],
    [
     756,
     1600
    ]
   ]
  },
  {
   "from": "feat-4723",
   "to": "feat-4763",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1089,
     -690
    ],
    [
     -1189,
     -690
    ],
    [
     -1189,
     -1600
    ],
    [
     -1089,
     -1600
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4764",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1600
    ],
    [
     435,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-1160",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -213,
     -430
    ],
    [
     -113,
     -430
    ],
    [
     -113,
     -1730
    ],
    [
     -13,
     -1730
    ]
   ]
  },
  {
   "from": "feat-4760",
   "to": "feat-2750",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -889,
     -1470
    ],
    [
     -789,
     -1470
    ],
    [
     -789,
     -1730
    ],
    [
     -889,
     -1730
    ]
   ]
  },
  {
   "from": "theme-primal",
   "to": "feat-4765",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     335,
     -300
    ],
    [
     335,
     -1730
    ],
    [
     235,
     -1730
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4766",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     608,
     300
    ],
    [
     608,
     1730
    ],
    [
     508,
     1730
    ]
   ]
  },
  {
   "from": "feat-4749",
   "to": "feat-4767",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -689,
     -1210
    ],
    [
     -589,
     -1210
    ],
    [
     -589,
     -1730
    ],
    [
     -689,
     -1730
    ]
   ]
  },
  {
   "from": "theme-leaf",
   "to": "feat-1251",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1011,
     -300
    ],
    [
     1011,
     -1730
    ],
    [
     911,
     -1730
    ]
   ]
  }
 ]
};
