// Сгенерировано tools/build-class-aon.mjs ranger — не редактируйте вручную (правьте data/ranger/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "ranger",
  "className": "Ranger",
  "classGen": "следопыта",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=36",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T15:02:44.680Z",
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
    "id": "group-edge",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs ranger",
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
   "minX": -1292,
   "maxX": 1286,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1230,
     "maxX": 1213,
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
     "minX": -1272,
     "maxX": 1266,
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
   "image": "wizard/Class_Ranger_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Ranger",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-edge",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Flurry_of_Blows_Push_Icon.webp",
   "id": "edge-flurry",
   "kind": "option",
   "group": "group-edge",
   "nameEn": "Flurry",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "edge-outwit",
   "kind": "option",
   "group": "group-edge",
   "nameEn": "Outwit",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Precision_Attack_Icon.webp",
   "id": "edge-precision",
   "kind": "option",
   "group": "group-edge",
   "nameEn": "Precision",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Thunderous_Smite_Icon.webp",
   "id": "edge-vindication",
   "kind": "option",
   "group": "group-edge",
   "nameEn": "Vindication",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "archetype": "Vindicators"
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "theme-prey",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1013,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "theme-twin",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 866,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "fighter/Archery_Icon.webp",
   "id": "theme-ranged",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -830,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "theme-companion",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -424,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "theme-warden",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -437,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "theme-wild",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 224,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "theme-snares",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -872,
   "y": 300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "theme-greenwatch",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 367,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "feat-4708",
   "kind": "feat",
   "nameEn": "Animal Companion",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -524,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Crossbow_Expert_Point-Blank_Icon.webp",
   "id": "feat-4860",
   "kind": "feat",
   "nameEn": "Crossbow Ace",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -930,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Horde_Breaker_Ranged_Icon.webp",
   "id": "feat-4861",
   "kind": "feat",
   "nameEn": "Hunted Shot",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "feat-4862",
   "kind": "feat",
   "nameEn": "Initiate Warden",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warden",
   "theme": "theme-warden",
   "x": -337,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-4863",
   "kind": "feat",
   "nameEn": "Monster Hunter",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 713,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-4864",
   "kind": "feat",
   "nameEn": "Twin Takedown",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "feat-4865",
   "kind": "feat",
   "nameEn": "Animal Empathy (Ranger)",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -524,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-4866",
   "kind": "feat",
   "nameEn": "Favored Terrain",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -76,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sharpshooter_All_In_Icon.webp",
   "id": "feat-4867",
   "kind": "feat",
   "nameEn": "Hunter's Aim",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1130,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-4868",
   "kind": "feat",
   "nameEn": "Monster Warden",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4863"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4863",
   "theme": "theme-prey",
   "x": 513,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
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
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 966,
   "y": 560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-867",
   "kind": "feat",
   "nameEn": "Relentless Stalker",
   "level": 2,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 324,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Snare_Icon.webp",
   "id": "feat-1766",
   "kind": "feat",
   "nameEn": "Snare Hopping",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -137,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Frenzied_Strike_Icon.webp",
   "id": "feat-3626",
   "kind": "feat",
   "nameEn": "United Assault",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "feat-4870",
   "kind": "feat",
   "nameEn": "Advanced Warden",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -337,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-4871",
   "kind": "feat",
   "nameEn": "Companion's Cry",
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
   "x": -524,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-4872",
   "kind": "feat",
   "nameEn": "Disrupt Prey",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 913,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "feat-4873",
   "kind": "feat",
   "nameEn": "Far Shot",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -930,
   "y": -690,
   "captionSide": "below",
   "captionW": 84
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
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 566,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Opportunity_Advantage_Icon.webp",
   "id": "feat-4874",
   "kind": "feat",
   "nameEn": "Favored Prey",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 713,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-9511",
   "kind": "feat",
   "nameEn": "Galloping Launch",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": -324,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-3900",
   "kind": "feat",
   "nameEn": "Giant Hunter",
   "level": 4,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 1113,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "feat-4053",
   "kind": "feat",
   "nameEn": "Greenwatch Initiate",
   "level": 4,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-greenwatch",
   "theme": "theme-greenwatch",
   "x": 267,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-7237",
   "kind": "feat",
   "nameEn": "Haft Striker Stance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 966,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-5409",
   "kind": "feat",
   "nameEn": "Natural Conduit",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -137,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "feat-4875",
   "kind": "feat",
   "nameEn": "Running Reload",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Generic_Tactical_Icon.webp",
   "id": "feat-4876",
   "kind": "feat",
   "nameEn": "Scout's Warning",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 124,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strands_Icon.webp",
   "id": "feat-506",
   "kind": "feat",
   "nameEn": "Snare Specialist",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-snares",
   "theme": "theme-snares",
   "x": -972,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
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
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-8417",
   "kind": "feat",
   "nameEn": "Wolf in Sheep's Clothing",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 324,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-4877",
   "kind": "feat",
   "nameEn": "Additional Recollection",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 913,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "feat-5410",
   "kind": "feat",
   "nameEn": "Animal Strength",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -137,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Charger_Weapon_Attack_Icon.webp",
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
   "x": -724,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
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
   "theme": "theme-greenwatch",
   "x": 67,
   "y": -820,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Speak_with_Animals.webp",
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
   "theme": "theme-greenwatch",
   "x": 267,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-7070",
   "kind": "feat",
   "nameEn": "Intensified Element Stance",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warden",
   "theme": "theme-warden",
   "x": -537,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-4878",
   "kind": "feat",
   "nameEn": "Masterful Warden",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -337,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Elk_Icon.webp",
   "id": "feat-4879",
   "kind": "feat",
   "nameEn": "Mature Animal Companion (Ranger)",
   "level": 6,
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
   "x": -524,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shadow_Step_Icon.webp",
   "id": "feat-5411",
   "kind": "feat",
   "nameEn": "Nature Prowler",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 324,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Aspect_of_the_Beast_Honey_Badger_Icon.webp",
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
   "x": -924,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strike_Melee_Icon.webp",
   "id": "feat-509",
   "kind": "feat",
   "nameEn": "Quick Snares",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-506"
    ]
   ],
   "forbids": [],
   "parentId": "feat-506",
   "theme": "theme-snares",
   "x": -1172,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Mobile_Evade_Opportunity_Attack_Icon.webp",
   "id": "feat-4880",
   "kind": "feat",
   "nameEn": "Skirmish Strike",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mobile_Shot_Icon.webp",
   "id": "feat-4881",
   "kind": "feat",
   "nameEn": "Snap Shot",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-4882",
   "kind": "feat",
   "nameEn": "Swift Tracker",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 1113,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-4809",
   "kind": "feat",
   "nameEn": "Blind-Fight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": -76,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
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
   "x": 324,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/True_Strike_Icon.webp",
   "id": "feat-4883",
   "kind": "feat",
   "nameEn": "Deadly Aim",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -930,
   "y": -950,
   "captionSide": "below",
   "captionW": 105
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
   "x": 124,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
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
   "x": 524,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-4056",
   "kind": "feat",
   "nameEn": "Greenwatch Veteran",
   "level": 8,
   "actions": "4",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-greenwatch",
   "theme": "theme-greenwatch",
   "x": 267,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hamstring_Shot_Icon.webp",
   "id": "feat-3902",
   "kind": "feat",
   "nameEn": "Hamstringing Strike",
   "level": 8,
   "actions": "1",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 913,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4884",
   "kind": "feat",
   "nameEn": "Hazard Finder",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 724,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "feat-516",
   "kind": "feat",
   "nameEn": "Powerful Snares",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-506"
    ]
   ],
   "forbids": [],
   "parentId": "feat-506",
   "theme": "theme-snares",
   "x": -972,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-4885",
   "kind": "feat",
   "nameEn": "Terrain Master",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4866"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4866",
   "theme": "theme-wild",
   "x": -276,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-3901",
   "kind": "feat",
   "nameEn": "The Harder They Fall (Ranger)",
   "level": 8,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 1113,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-4057",
   "kind": "feat",
   "nameEn": "Unseen Passage",
   "level": 8,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-greenwatch",
   "theme": "theme-greenwatch",
   "x": 467,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-4886",
   "kind": "feat",
   "nameEn": "Warden's Boon",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warden",
   "theme": "theme-warden",
   "x": -337,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-4887",
   "kind": "feat",
   "nameEn": "Camouflage",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 124,
   "y": 1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Generic_Threat_Icon.webp",
   "id": "feat-4131",
   "kind": "feat",
   "nameEn": "Dazzling Display",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 966,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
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
   "x": 324,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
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
   "theme": "theme-greenwatch",
   "x": 67,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Pommel_Strike_Icon.webp",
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
   "theme": "theme-twin",
   "x": 1166,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-4888",
   "kind": "feat",
   "nameEn": "Incredible Companion (Ranger)",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4879"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4879",
   "theme": "theme-companion",
   "x": -324,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-4889",
   "kind": "feat",
   "nameEn": "Master Monster Hunter",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4863"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4863",
   "theme": "theme-prey",
   "x": 513,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-4890",
   "kind": "feat",
   "nameEn": "Peerless Warden",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -337,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-4891",
   "kind": "feat",
   "nameEn": "Penetrating Shot",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -1080,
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
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Unarmoured_Movement_Icon.webp",
   "id": "feat-4892",
   "kind": "feat",
   "nameEn": "Warden's Step",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 524,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Blinding_Shot_Icon.webp",
   "id": "feat-4893",
   "kind": "feat",
   "nameEn": "Distracting Shot",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4894",
   "kind": "feat",
   "nameEn": "Double Prey",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 913,
   "y": -1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-8423",
   "kind": "feat",
   "nameEn": "Obscured Emergence",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 124,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Slow_Fall_Icon.webp",
   "id": "feat-3903",
   "kind": "feat",
   "nameEn": "Roll with It (Ranger)",
   "level": 12,
   "actions": "5",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-3900"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3900",
   "theme": "theme-prey",
   "x": 1113,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-4895",
   "kind": "feat",
   "nameEn": "Second Sting",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-4896",
   "kind": "feat",
   "nameEn": "Side by Side (Ranger)",
   "level": 12,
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
   "x": -724,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-4897",
   "kind": "feat",
   "nameEn": "Warden's Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4862"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4862",
   "theme": "theme-warden",
   "x": -137,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-4898",
   "kind": "feat",
   "nameEn": "Sense the Unseen",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 324,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-4899",
   "kind": "feat",
   "nameEn": "Shared Prey",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4894"
    ],
    [
     "feat-4886"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4894",
   "theme": "theme-prey",
   "x": 713,
   "y": -1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Wild_Shape_Badger_Icon.webp",
   "id": "feat-4900",
   "kind": "feat",
   "nameEn": "Stealthy Companion",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4708"
    ],
    [
     "feat-4887"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4887",
   "theme": "theme-wild",
   "x": 124,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sharpshooter_Low_Ground_Icon.webp",
   "id": "feat-533",
   "kind": "feat",
   "nameEn": "Targeting Shot",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-4867"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4867",
   "theme": "theme-ranged",
   "x": -1130,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-4901",
   "kind": "feat",
   "nameEn": "Warden's Guidance",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warden",
   "theme": "theme-warden",
   "x": -337,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-3904",
   "kind": "feat",
   "nameEn": "Giant Slayer",
   "level": 16,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-3900"
    ]
   ],
   "forbids": [],
   "parentId": "feat-3900",
   "theme": "theme-prey",
   "x": 1113,
   "y": -1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Curving_Shot_Icon.webp",
   "id": "feat-4902",
   "kind": "feat",
   "nameEn": "Greater Distracting Shot",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4893"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4893",
   "theme": "theme-ranged",
   "x": -730,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_passive_feature_Icon.webp",
   "id": "feat-4903",
   "kind": "feat",
   "nameEn": "Improved Twin Riposte (Ranger)",
   "level": 16,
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
   "theme": "theme-twin",
   "x": 566,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-4904",
   "kind": "feat",
   "nameEn": "Legendary Monster Hunter",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4889"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4889",
   "theme": "theme-prey",
   "x": 513,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Chimpanzee_Icon.webp",
   "id": "feat-4905",
   "kind": "feat",
   "nameEn": "Specialized Companion (Ranger)",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4888"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4888",
   "theme": "theme-companion",
   "x": -324,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-539",
   "kind": "feat",
   "nameEn": "Ubiquitous Snares",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-506"
    ]
   ],
   "forbids": [],
   "parentId": "feat-506",
   "theme": "theme-snares",
   "x": -972,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Fiery_Shot_Icon.webp",
   "id": "feat-4906",
   "kind": "feat",
   "nameEn": "Warden’s Reload",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -930,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flurry_of_Blows_Topple_Icon.webp",
   "id": "feat-4907",
   "kind": "feat",
   "nameEn": "Impossible Flurry",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 1600,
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
   "x": -930,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "feat-4908",
   "kind": "feat",
   "nameEn": "Manifold Edge",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 1113,
   "y": -1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "feat-4909",
   "kind": "feat",
   "nameEn": "Masterful Companion",
   "level": 18,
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
   "x": -524,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-4910",
   "kind": "feat",
   "nameEn": "Perfect Shot",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -730,
   "y": -1600,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-4911",
   "kind": "feat",
   "nameEn": "Shadow Hunter",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4887"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4887",
   "theme": "theme-wild",
   "x": -76,
   "y": 1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Stalkers_Flurry_Icon.webp",
   "id": "feat-1778",
   "kind": "feat",
   "nameEn": "Accurate Flurry",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-4907"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4907",
   "theme": "theme-twin",
   "x": 566,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-1779",
   "kind": "feat",
   "nameEn": "Impossible Snares",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-539"
    ]
   ],
   "forbids": [],
   "parentId": "feat-539",
   "theme": "theme-snares",
   "x": -972,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Starry_Form_Archer_Icon.webp",
   "id": "feat-4912",
   "kind": "feat",
   "nameEn": "Legendary Shot",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4873"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4873",
   "theme": "theme-ranged",
   "x": -1130,
   "y": -1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-1245",
   "kind": "feat",
   "nameEn": "Mimic Protections",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 124,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Eyebite_Panicked_Icon.webp",
   "id": "feat-1170",
   "kind": "feat",
   "nameEn": "Superior Sight",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wild",
   "theme": "theme-wild",
   "x": 324,
   "y": 1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-2755",
   "kind": "feat",
   "nameEn": "Time Dilation Cascade",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -930,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-4913",
   "kind": "feat",
   "nameEn": "To the Ends of the Earth",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-prey",
   "theme": "theme-prey",
   "x": 913,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-4914",
   "kind": "feat",
   "nameEn": "Triple Threat",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4899"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4899",
   "theme": "theme-prey",
   "x": 713,
   "y": -1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Fast_Movement_Icon.webp",
   "id": "feat-4915",
   "kind": "feat",
   "nameEn": "Ultimate Skirmisher",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-twin",
   "theme": "theme-twin",
   "x": 766,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-prey",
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
     1013,
     -190
    ],
    [
     1013,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-twin",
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
     865.5,
     190
    ],
    [
     865.5,
     300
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
     -830,
     -190
    ],
    [
     -830,
     -300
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
     190
    ],
    [
     -424,
     190
    ],
    [
     -424,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-warden",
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
     -437.5,
     -190
    ],
    [
     -437.5,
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
     224,
     190
    ],
    [
     224,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-snares",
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
     -872,
     190
    ],
    [
     -872,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-greenwatch",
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
     366.5,
     -190
    ],
    [
     366.5,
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
     -424,
     300
    ],
    [
     -424,
     430
    ],
    [
     -524,
     430
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4860",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -430
    ],
    [
     -930,
     -430
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4861",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -430
    ],
    [
     -730,
     -430
    ]
   ]
  },
  {
   "from": "theme-warden",
   "to": "feat-4862",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -437.5,
     -300
    ],
    [
     -437,
     -300
    ],
    [
     -437,
     -430
    ],
    [
     -337,
     -430
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4863",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -430
    ],
    [
     713,
     -430
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4864",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     430
    ],
    [
     766,
     430
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-4865",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -424,
     300
    ],
    [
     -424,
     560
    ],
    [
     -524,
     560
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4866",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     560
    ],
    [
     -76,
     560
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4867",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -560
    ],
    [
     -1130,
     -560
    ]
   ]
  },
  {
   "from": "feat-4863",
   "to": "feat-4868",
   "kind": "req",
   "primary": true,
   "points": [
    [
     713,
     -430
    ],
    [
     613,
     -430
    ],
    [
     613,
     -560
    ],
    [
     513,
     -560
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4869",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     560
    ],
    [
     966,
     560
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-867",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     560
    ],
    [
     324,
     560
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-1766",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -560
    ],
    [
     -137,
     -560
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-3626",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     560
    ],
    [
     766,
     560
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-4870",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -690
    ],
    [
     -337,
     -690
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4871",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     690
    ],
    [
     -524,
     690
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4872",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -690
    ],
    [
     913,
     -690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4873",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -690
    ],
    [
     -930,
     -690
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-2275",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     650
    ],
    [
     666,
     650
    ],
    [
     666,
     690
    ],
    [
     566,
     690
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4874",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -600
    ],
    [
     813,
     -600
    ],
    [
     813,
     -690
    ],
    [
     713,
     -690
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-9511",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -424,
     300
    ],
    [
     -424,
     690
    ],
    [
     -324,
     690
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-3900",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -690
    ],
    [
     1113,
     -690
    ]
   ]
  },
  {
   "from": "theme-greenwatch",
   "to": "feat-4053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     366.5,
     -300
    ],
    [
     367,
     -300
    ],
    [
     367,
     -690
    ],
    [
     267,
     -690
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-7237",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     690
    ],
    [
     966,
     690
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-5409",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -690
    ],
    [
     -137,
     -690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4875",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -690
    ],
    [
     -730,
     -690
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4876",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     690
    ],
    [
     124,
     690
    ]
   ]
  },
  {
   "from": "theme-snares",
   "to": "feat-506",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -872,
     300
    ],
    [
     -872,
     690
    ],
    [
     -972,
     690
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4796",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     690
    ],
    [
     766,
     690
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8417",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     690
    ],
    [
     324,
     690
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4877",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -820
    ],
    [
     913,
     -820
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-5410",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -820
    ],
    [
     -137,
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
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     820
    ],
    [
     -724,
     820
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
     267,
     -690
    ],
    [
     167,
     -690
    ],
    [
     167,
     -820
    ],
    [
     67,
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
     267,
     -690
    ],
    [
     167,
     -690
    ],
    [
     167,
     -820
    ],
    [
     267,
     -820
    ]
   ]
  },
  {
   "from": "theme-warden",
   "to": "feat-7070",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -437.5,
     -300
    ],
    [
     -437,
     -300
    ],
    [
     -437,
     -820
    ],
    [
     -537,
     -820
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-4878",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -820
    ],
    [
     -337,
     -820
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4879",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     820
    ],
    [
     -524,
     820
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-5411",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     820
    ],
    [
     324,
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
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     780
    ],
    [
     -824,
     780
    ],
    [
     -824,
     820
    ],
    [
     -924,
     820
    ]
   ]
  },
  {
   "from": "feat-506",
   "to": "feat-509",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -972,
     690
    ],
    [
     -1072,
     690
    ],
    [
     -1072,
     820
    ],
    [
     -1172,
     820
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4880",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     820
    ],
    [
     766,
     820
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4881",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -820
    ],
    [
     -730,
     -820
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4882",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -820
    ],
    [
     1113,
     -820
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4809",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     910
    ],
    [
     24,
     910
    ],
    [
     24,
     950
    ],
    [
     -76,
     950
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
     224,
     300
    ],
    [
     224,
     950
    ],
    [
     324,
     950
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4883",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -950
    ],
    [
     -930,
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
     224,
     300
    ],
    [
     224,
     950
    ],
    [
     124,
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
     224,
     300
    ],
    [
     224,
     910
    ],
    [
     424,
     910
    ],
    [
     424,
     950
    ],
    [
     524,
     950
    ]
   ]
  },
  {
   "from": "theme-greenwatch",
   "to": "feat-4056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     366.5,
     -300
    ],
    [
     367,
     -300
    ],
    [
     367,
     -950
    ],
    [
     267,
     -950
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-3902",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -950
    ],
    [
     913,
     -950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4884",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     910
    ],
    [
     624,
     910
    ],
    [
     624,
     950
    ],
    [
     724,
     950
    ]
   ]
  },
  {
   "from": "feat-506",
   "to": "feat-516",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -972,
     690
    ],
    [
     -1072,
     690
    ],
    [
     -1072,
     950
    ],
    [
     -972,
     950
    ]
   ]
  },
  {
   "from": "feat-4866",
   "to": "feat-4885",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -76,
     560
    ],
    [
     -176,
     560
    ],
    [
     -176,
     950
    ],
    [
     -276,
     950
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-3901",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -950
    ],
    [
     1113,
     -950
    ]
   ]
  },
  {
   "from": "theme-greenwatch",
   "to": "feat-4057",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     366.5,
     -300
    ],
    [
     367,
     -300
    ],
    [
     367,
     -950
    ],
    [
     467,
     -950
    ]
   ]
  },
  {
   "from": "theme-warden",
   "to": "feat-4886",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -437.5,
     -300
    ],
    [
     -437,
     -300
    ],
    [
     -437,
     -950
    ],
    [
     -337,
     -950
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4887",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1080
    ],
    [
     124,
     1080
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4131",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     1080
    ],
    [
     966,
     1080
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
     224,
     300
    ],
    [
     224,
     1080
    ],
    [
     324,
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
     67,
     -820
    ],
    [
     -33,
     -820
    ],
    [
     -33,
     -1080
    ],
    [
     67,
     -1080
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
     966,
     690
    ],
    [
     1066,
     690
    ],
    [
     1066,
     1080
    ],
    [
     1166,
     1080
    ]
   ]
  },
  {
   "from": "feat-4879",
   "to": "feat-4888",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -524,
     820
    ],
    [
     -424,
     820
    ],
    [
     -424,
     1080
    ],
    [
     -324,
     1080
    ]
   ]
  },
  {
   "from": "feat-4863",
   "to": "feat-4889",
   "kind": "req",
   "primary": true,
   "points": [
    [
     713,
     -430
    ],
    [
     613,
     -430
    ],
    [
     613,
     -1080
    ],
    [
     513,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-4890",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -1080
    ],
    [
     -337,
     -1080
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4891",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -1080
    ],
    [
     -730,
     -1080
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4831",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     1080
    ],
    [
     766,
     1080
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4892",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1040
    ],
    [
     424,
     1040
    ],
    [
     424,
     1080
    ],
    [
     524,
     1080
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4893",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -1210
    ],
    [
     -730,
     -1210
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4894",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -1210
    ],
    [
     913,
     -1210
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-8423",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1210
    ],
    [
     124,
     1210
    ]
   ]
  },
  {
   "from": "feat-3900",
   "to": "feat-3903",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1113,
     -690
    ],
    [
     1213,
     -690
    ],
    [
     1213,
     -1210
    ],
    [
     1113,
     -1210
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4895",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     1210
    ],
    [
     766,
     1210
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4896",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     1210
    ],
    [
     -724,
     1210
    ]
   ]
  },
  {
   "from": "feat-4862",
   "to": "feat-4897",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -337,
     -430
    ],
    [
     -237,
     -430
    ],
    [
     -237,
     -1210
    ],
    [
     -137,
     -1210
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-4898",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1340
    ],
    [
     324,
     1340
    ]
   ]
  },
  {
   "from": "feat-4894",
   "to": "feat-4899",
   "kind": "req",
   "primary": true,
   "points": [
    [
     913,
     -1210
    ],
    [
     813,
     -1210
    ],
    [
     813,
     -1340
    ],
    [
     713,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4887",
   "to": "feat-4900",
   "kind": "req",
   "primary": true,
   "points": [
    [
     124,
     1080
    ],
    [
     24,
     1080
    ],
    [
     24,
     1340
    ],
    [
     124,
     1340
    ]
   ]
  },
  {
   "from": "feat-4867",
   "to": "feat-533",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1130,
     -560
    ],
    [
     -1230,
     -560
    ],
    [
     -1230,
     -1340
    ],
    [
     -1130,
     -1340
    ]
   ]
  },
  {
   "from": "theme-warden",
   "to": "feat-4901",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -437.5,
     -300
    ],
    [
     -437,
     -300
    ],
    [
     -437,
     -1340
    ],
    [
     -337,
     -1340
    ]
   ]
  },
  {
   "from": "feat-3900",
   "to": "feat-3904",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1113,
     -690
    ],
    [
     1213,
     -690
    ],
    [
     1213,
     -1470
    ],
    [
     1113,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4893",
   "to": "feat-4902",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -730,
     -1210
    ],
    [
     -630,
     -1210
    ],
    [
     -630,
     -1470
    ],
    [
     -730,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4831",
   "to": "feat-4903",
   "kind": "req",
   "primary": true,
   "points": [
    [
     766,
     1080
    ],
    [
     666,
     1080
    ],
    [
     666,
     1470
    ],
    [
     566,
     1470
    ]
   ]
  },
  {
   "from": "feat-4889",
   "to": "feat-4904",
   "kind": "req",
   "primary": true,
   "points": [
    [
     513,
     -1080
    ],
    [
     413,
     -1080
    ],
    [
     413,
     -1470
    ],
    [
     513,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4888",
   "to": "feat-4905",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -324,
     1080
    ],
    [
     -224,
     1080
    ],
    [
     -224,
     1470
    ],
    [
     -324,
     1470
    ]
   ]
  },
  {
   "from": "feat-506",
   "to": "feat-539",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -972,
     690
    ],
    [
     -1072,
     690
    ],
    [
     -1072,
     1470
    ],
    [
     -972,
     1470
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4906",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -1470
    ],
    [
     -930,
     -1470
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4907",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     1600
    ],
    [
     766,
     1600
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
     -830,
     -300
    ],
    [
     -830,
     -1600
    ],
    [
     -930,
     -1600
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4908",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -1600
    ],
    [
     1113,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4708",
   "to": "feat-4909",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -524,
     430
    ],
    [
     -624,
     430
    ],
    [
     -624,
     1600
    ],
    [
     -524,
     1600
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4910",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -1600
    ],
    [
     -730,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4887",
   "to": "feat-4911",
   "kind": "req",
   "primary": true,
   "points": [
    [
     124,
     1080
    ],
    [
     24,
     1080
    ],
    [
     24,
     1600
    ],
    [
     -76,
     1600
    ]
   ]
  },
  {
   "from": "feat-4907",
   "to": "feat-1778",
   "kind": "req",
   "primary": true,
   "points": [
    [
     766,
     1600
    ],
    [
     666,
     1600
    ],
    [
     666,
     1730
    ],
    [
     566,
     1730
    ]
   ]
  },
  {
   "from": "feat-539",
   "to": "feat-1779",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -972,
     1470
    ],
    [
     -872,
     1470
    ],
    [
     -872,
     1730
    ],
    [
     -972,
     1730
    ]
   ]
  },
  {
   "from": "feat-4873",
   "to": "feat-4912",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -930,
     -690
    ],
    [
     -1030,
     -690
    ],
    [
     -1030,
     -1730
    ],
    [
     -1130,
     -1730
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-1245",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1730
    ],
    [
     124,
     1730
    ]
   ]
  },
  {
   "from": "theme-wild",
   "to": "feat-1170",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     224,
     300
    ],
    [
     224,
     1730
    ],
    [
     324,
     1730
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-2755",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -830,
     -300
    ],
    [
     -830,
     -1730
    ],
    [
     -930,
     -1730
    ]
   ]
  },
  {
   "from": "theme-prey",
   "to": "feat-4913",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1013,
     -300
    ],
    [
     1013,
     -1730
    ],
    [
     913,
     -1730
    ]
   ]
  },
  {
   "from": "feat-4899",
   "to": "feat-4914",
   "kind": "req",
   "primary": true,
   "points": [
    [
     713,
     -1340
    ],
    [
     613,
     -1340
    ],
    [
     613,
     -1730
    ],
    [
     713,
     -1730
    ]
   ]
  },
  {
   "from": "theme-twin",
   "to": "feat-4915",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     865.5,
     300
    ],
    [
     866,
     300
    ],
    [
     866,
     1730
    ],
    [
     766,
     1730
    ]
   ]
  }
 ]
};
