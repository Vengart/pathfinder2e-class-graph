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
   "minX": -1311,
   "maxX": 1277,
   "minY": -1690,
   "maxY": 1710
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1258,
     "maxX": 1230,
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
       "level": 18,
       "y": -1470
      },
      {
       "level": 20,
       "y": -1600
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -1291,
     "maxX": 1257,
     "rows": [
      {
       "level": 1,
       "y": 430
      },
      {
       "level": 4,
       "y": 560
      },
      {
       "level": 6,
       "y": 690
      },
      {
       "level": 8,
       "y": 820
      },
      {
       "level": 10,
       "y": 950
      },
      {
       "level": 12,
       "y": 1080
      },
      {
       "level": 14,
       "y": 1210
      },
      {
       "level": 16,
       "y": 1340
      },
      {
       "level": 18,
       "y": 1470
      },
      {
       "level": 20,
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
   "x": -1191,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "theme-transform",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 581,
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
   "x": 630,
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
   "x": 133,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "theme-storm",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1057,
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
   "x": -1058,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "theme-spellshape",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -515,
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
   "x": -410,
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
   "x": 26,
   "y": -300,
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
   "x": 730,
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
   "x": 530,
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
   "x": -1158,
   "y": -430,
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
   "x": 330,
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
   "x": 233,
   "y": 430,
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
   "x": -615,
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
   "x": -758,
   "y": -430,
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
   "x": -958,
   "y": -430,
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
   "x": 957,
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
   "x": -1091,
   "y": 430,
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
   "x": -167,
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
   "x": -415,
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
   "x": -510,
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
   "x": 730,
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
   "x": -310,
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
   "x": 126,
   "y": -560,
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
   "x": -891,
   "y": 560,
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
   "x": 681,
   "y": 560,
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
   "x": 881,
   "y": 560,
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
   "x": -415,
   "y": 560,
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
   "x": -510,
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
   "x": -758,
   "y": -690,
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
   "x": 233,
   "y": 560,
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
   "x": -1091,
   "y": 560,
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
   "x": 530,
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
   "x": 930,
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
   "x": -958,
   "y": -690,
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
   "x": -110,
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
   "x": 481,
   "y": 560,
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
   "x": -1158,
   "y": -690,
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
   "x": 1157,
   "y": 560,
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
   "x": -1158,
   "y": -820,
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
   "x": 730,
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
   "x": -615,
   "y": 690,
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
   "x": 233,
   "y": 690,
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
   "x": -167,
   "y": 690,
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
   "x": 33,
   "y": 690,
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
   "x": -891,
   "y": 690,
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
   "x": 930,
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
   "x": -958,
   "y": -820,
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
   "x": 681,
   "y": 690,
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
   "x": 530,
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
   "x": -415,
   "y": 690,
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
   "x": 1157,
   "y": 690,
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
   "x": 481,
   "y": 690,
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
   "x": 526,
   "y": -950,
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
   "x": 326,
   "y": -950,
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
   "x": 126,
   "y": -950,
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
   "x": -274,
   "y": -950,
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
   "x": -1091,
   "y": 820,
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
   "x": -510,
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
   "x": -958,
   "y": -950,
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
   "x": 233,
   "y": 820,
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
   "x": -74,
   "y": -950,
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
   "x": 1130,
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
   "x": -1158,
   "y": -950,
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
   "x": -891,
   "y": 820,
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
   "x": 957,
   "y": 820,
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
   "x": 126,
   "y": -1080,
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
   "x": -1091,
   "y": 950,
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
   "x": -958,
   "y": -1080,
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
   "x": 681,
   "y": 950,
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
   "x": -615,
   "y": 950,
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
   "x": -891,
   "y": 950,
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
   "x": 1130,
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
   "x": -167,
   "y": 950,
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
   "x": 730,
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
   "x": 1157,
   "y": 950,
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
   "x": -510,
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
   "x": -691,
   "y": 1080,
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
   "x": 681,
   "y": 1080,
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
   "x": 33,
   "y": 1080,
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
   "x": 233,
   "y": 1080,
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
   "x": -310,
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
   "x": 481,
   "y": 1080,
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
   "x": -110,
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
   "x": -710,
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
   "x": -1158,
   "y": -1210,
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
   "x": 126,
   "y": -1210,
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
   "x": -1091,
   "y": 1210,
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
   "x": 681,
   "y": 1210,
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
   "x": -691,
   "y": 1210,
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
   "x": -415,
   "y": 1210,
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
   "x": 1130,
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
   "x": -510,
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
   "x": 481,
   "y": 1210,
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
   "x": 33,
   "y": 1210,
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
   "x": -415,
   "y": 1340,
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
   "x": 233,
   "y": 1340,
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
   "x": -891,
   "y": 1340,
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
   "x": -1091,
   "y": 1340,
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
   "x": 1157,
   "y": 1340,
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
   "x": 757,
   "y": 1470,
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
   "x": -1091,
   "y": 1470,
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
   "x": -510,
   "y": -1470,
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
   "x": 730,
   "y": -1600,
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
   "x": -891,
   "y": 1600,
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
   "x": -510,
   "y": -1600,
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
   "x": -415,
   "y": 1600,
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
   "x": -691,
   "y": 1600,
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
   "x": 33,
   "y": 1600,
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
     190
    ],
    [
     -1191,
     190
    ],
    [
     -1191,
     300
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
     581,
     190
    ],
    [
     581,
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
     630,
     -190
    ],
    [
     630,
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
     190
    ],
    [
     133,
     190
    ],
    [
     133,
     300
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
     1057,
     190
    ],
    [
     1057,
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
     -190
    ],
    [
     -1058,
     -190
    ],
    [
     -1058,
     -300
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
     -515,
     190
    ],
    [
     -515,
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
     -190
    ],
    [
     26,
     -190
    ],
    [
     26,
     -300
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
     630,
     -300
    ],
    [
     630,
     -430
    ],
    [
     730,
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
     630,
     -300
    ],
    [
     630,
     -430
    ],
    [
     530,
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
     -1058,
     -300
    ],
    [
     -1058,
     -430
    ],
    [
     -1158,
     -430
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
     630,
     -300
    ],
    [
     630,
     -340
    ],
    [
     430,
     -340
    ],
    [
     430,
     -430
    ],
    [
     330,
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
     133,
     300
    ],
    [
     133,
     430
    ],
    [
     233,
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
     -515,
     300
    ],
    [
     -515,
     430
    ],
    [
     -615,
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
     -1058,
     -300
    ],
    [
     -1058,
     -340
    ],
    [
     -858,
     -340
    ],
    [
     -858,
     -430
    ],
    [
     -758,
     -430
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
     -1058,
     -300
    ],
    [
     -1058,
     -430
    ],
    [
     -958,
     -430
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
     1057,
     300
    ],
    [
     1057,
     430
    ],
    [
     957,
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
     -1191,
     300
    ],
    [
     -1191,
     430
    ],
    [
     -1091,
     430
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
     133,
     300
    ],
    [
     133,
     430
    ],
    [
     -167,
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
     -515,
     300
    ],
    [
     -515,
     430
    ],
    [
     -415,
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
     -410,
     -300
    ],
    [
     -410,
     -560
    ],
    [
     -510,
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
     630,
     -300
    ],
    [
     630,
     -560
    ],
    [
     730,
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
     -410,
     -300
    ],
    [
     -410,
     -560
    ],
    [
     -310,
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
     26,
     -300
    ],
    [
     26,
     -560
    ],
    [
     126,
     -560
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     560
    ],
    [
     -891,
     560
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
     581,
     300
    ],
    [
     581,
     560
    ],
    [
     681,
     560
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
     581,
     300
    ],
    [
     581,
     520
    ],
    [
     781,
     520
    ],
    [
     781,
     560
    ],
    [
     881,
     560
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
     -515,
     300
    ],
    [
     -515,
     560
    ],
    [
     -415,
     560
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
   "from": "theme-elements",
   "to": "feat-2973",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1058,
     -300
    ],
    [
     -1058,
     -600
    ],
    [
     -858,
     -600
    ],
    [
     -858,
     -690
    ],
    [
     -758,
     -690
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
     133,
     300
    ],
    [
     133,
     560
    ],
    [
     233,
     560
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     560
    ],
    [
     -1091,
     560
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
     630,
     -300
    ],
    [
     630,
     -690
    ],
    [
     530,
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -690
    ],
    [
     930,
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
     -1058,
     -300
    ],
    [
     -1058,
     -690
    ],
    [
     -958,
     -690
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
     -310,
     -560
    ],
    [
     -210,
     -560
    ],
    [
     -210,
     -690
    ],
    [
     -110,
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
     581,
     300
    ],
    [
     581,
     560
    ],
    [
     481,
     560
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
     -1058,
     -300
    ],
    [
     -1058,
     -690
    ],
    [
     -1158,
     -690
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
     1057,
     300
    ],
    [
     1057,
     560
    ],
    [
     1157,
     560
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
     -1058,
     -300
    ],
    [
     -1058,
     -820
    ],
    [
     -1158,
     -820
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -820
    ],
    [
     730,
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
     -515,
     300
    ],
    [
     -515,
     690
    ],
    [
     -615,
     690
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
     133,
     300
    ],
    [
     133,
     690
    ],
    [
     233,
     690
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
     133,
     300
    ],
    [
     133,
     650
    ],
    [
     -67,
     650
    ],
    [
     -67,
     690
    ],
    [
     -167,
     690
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
     133,
     300
    ],
    [
     133,
     690
    ],
    [
     33,
     690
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     690
    ],
    [
     -891,
     690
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -820
    ],
    [
     930,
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
     -1058,
     -300
    ],
    [
     -1058,
     -820
    ],
    [
     -958,
     -820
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
     581,
     300
    ],
    [
     581,
     690
    ],
    [
     681,
     690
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -730
    ],
    [
     630,
     -730
    ],
    [
     630,
     -820
    ],
    [
     530,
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
     -515,
     300
    ],
    [
     -515,
     690
    ],
    [
     -415,
     690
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
     1057,
     300
    ],
    [
     1057,
     690
    ],
    [
     1157,
     690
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
     581,
     300
    ],
    [
     581,
     690
    ],
    [
     481,
     690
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
     26,
     -300
    ],
    [
     26,
     -860
    ],
    [
     426,
     -860
    ],
    [
     426,
     -950
    ],
    [
     526,
     -950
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
     26,
     -300
    ],
    [
     26,
     -860
    ],
    [
     226,
     -860
    ],
    [
     226,
     -950
    ],
    [
     326,
     -950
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
     26,
     -300
    ],
    [
     26,
     -950
    ],
    [
     126,
     -950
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
     26,
     -300
    ],
    [
     26,
     -860
    ],
    [
     -174,
     -860
    ],
    [
     -174,
     -950
    ],
    [
     -274,
     -950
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     820
    ],
    [
     -1091,
     820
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
   "from": "theme-elements",
   "to": "feat-2977",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1058,
     -300
    ],
    [
     -1058,
     -950
    ],
    [
     -958,
     -950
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
     133,
     300
    ],
    [
     133,
     820
    ],
    [
     233,
     820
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
     26,
     -300
    ],
    [
     26,
     -950
    ],
    [
     -74,
     -950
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
     930,
     -690
    ],
    [
     1030,
     -690
    ],
    [
     1030,
     -950
    ],
    [
     1130,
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
     -1058,
     -300
    ],
    [
     -1058,
     -950
    ],
    [
     -1158,
     -950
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     820
    ],
    [
     -891,
     820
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
     1057,
     300
    ],
    [
     1057,
     820
    ],
    [
     957,
     820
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
     26,
     -300
    ],
    [
     26,
     -1080
    ],
    [
     126,
     -1080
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     950
    ],
    [
     -1091,
     950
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
     -1058,
     -300
    ],
    [
     -1058,
     -1080
    ],
    [
     -958,
     -1080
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
     581,
     300
    ],
    [
     581,
     950
    ],
    [
     681,
     950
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
     -515,
     300
    ],
    [
     -515,
     950
    ],
    [
     -615,
     950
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     950
    ],
    [
     -891,
     950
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
     1130,
     -950
    ],
    [
     1230,
     -950
    ],
    [
     1230,
     -1080
    ],
    [
     1130,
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
     -167,
     430
    ],
    [
     -267,
     430
    ],
    [
     -267,
     950
    ],
    [
     -167,
     950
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -1080
    ],
    [
     730,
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
     1057,
     300
    ],
    [
     1057,
     950
    ],
    [
     1157,
     950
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
     -410,
     -300
    ],
    [
     -410,
     -1210
    ],
    [
     -510,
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
     -891,
     820
    ],
    [
     -791,
     820
    ],
    [
     -791,
     1080
    ],
    [
     -691,
     1080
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
     581,
     300
    ],
    [
     581,
     1080
    ],
    [
     681,
     1080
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
     133,
     300
    ],
    [
     133,
     1080
    ],
    [
     33,
     1080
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
     233,
     430
    ],
    [
     333,
     430
    ],
    [
     333,
     1080
    ],
    [
     233,
     1080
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
     -410,
     -300
    ],
    [
     -410,
     -1210
    ],
    [
     -310,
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
     581,
     300
    ],
    [
     581,
     1080
    ],
    [
     481,
     1080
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
     -410,
     -300
    ],
    [
     -410,
     -1120
    ],
    [
     -210,
     -1120
    ],
    [
     -210,
     -1210
    ],
    [
     -110,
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
     -510,
     -560
    ],
    [
     -610,
     -560
    ],
    [
     -610,
     -1210
    ],
    [
     -710,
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
     -1058,
     -300
    ],
    [
     -1058,
     -1210
    ],
    [
     -1158,
     -1210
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
     26,
     -300
    ],
    [
     26,
     -1210
    ],
    [
     126,
     -1210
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     1210
    ],
    [
     -1091,
     1210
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
     681,
     950
    ],
    [
     781,
     950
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
   "from": "feat-4749",
   "to": "feat-4754",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -691,
     1080
    ],
    [
     -591,
     1080
    ],
    [
     -591,
     1210
    ],
    [
     -691,
     1210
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
     -515,
     300
    ],
    [
     -515,
     1210
    ],
    [
     -415,
     1210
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
     1130,
     -950
    ],
    [
     1230,
     -950
    ],
    [
     1230,
     -1340
    ],
    [
     1130,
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
     -410,
     -300
    ],
    [
     -410,
     -1340
    ],
    [
     -510,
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
     581,
     300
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
   "from": "theme-leaf",
   "to": "feat-4758",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     133,
     300
    ],
    [
     133,
     1210
    ],
    [
     33,
     1210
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
     -515,
     300
    ],
    [
     -515,
     1340
    ],
    [
     -415,
     1340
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
     133,
     300
    ],
    [
     133,
     1340
    ],
    [
     233,
     1340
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     1340
    ],
    [
     -891,
     1340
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
     -1091,
     430
    ],
    [
     -991,
     430
    ],
    [
     -991,
     1340
    ],
    [
     -1091,
     1340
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
     1057,
     300
    ],
    [
     1057,
     1340
    ],
    [
     1157,
     1340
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
     957,
     820
    ],
    [
     857,
     820
    ],
    [
     857,
     1470
    ],
    [
     757,
     1470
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
     -1091,
     560
    ],
    [
     -1191,
     560
    ],
    [
     -1191,
     1470
    ],
    [
     -1091,
     1470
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
     -410,
     -300
    ],
    [
     -410,
     -1470
    ],
    [
     -510,
     -1470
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
     730,
     -430
    ],
    [
     830,
     -430
    ],
    [
     830,
     -1600
    ],
    [
     730,
     -1600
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
     -891,
     1340
    ],
    [
     -791,
     1340
    ],
    [
     -791,
     1600
    ],
    [
     -891,
     1600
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
     -410,
     -300
    ],
    [
     -410,
     -1600
    ],
    [
     -510,
     -1600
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
     -515,
     300
    ],
    [
     -515,
     1600
    ],
    [
     -415,
     1600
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
     -691,
     1080
    ],
    [
     -591,
     1080
    ],
    [
     -591,
     1600
    ],
    [
     -691,
     1600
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
     133,
     300
    ],
    [
     133,
     1600
    ],
    [
     33,
     1600
    ]
   ]
  }
 ]
};
