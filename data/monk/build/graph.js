// Сгенерировано tools/build-class-aon.mjs monk — не редактируйте вручную (правьте data/monk/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "monk",
  "className": "Monk",
  "classGen": "монаха",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=60",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T05:38:40.603Z",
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
  "updateCmd": "node tools/fetch-class-aon.mjs monk",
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
   "minX": -2190,
   "maxX": 2190,
   "minY": -1820,
   "maxY": 1580
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -2170,
     "maxX": 2170,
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
     "minX": -2085,
     "maxX": 2067,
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
       "level": 20,
       "y": 1470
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
   "image": "monk/Class_Monk_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Monk",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "theme-beast",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -885,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Unarmoured_Defence_Monk_Icon.webp",
   "id": "theme-body",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -618,
   "y": -300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "monk/Unarmoured_Movement_Icon.webp",
   "id": "theme-flow",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 58,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Unarmed_Strike_Icon.webp",
   "id": "theme-strikes",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 494,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Shove_Icon.webp",
   "id": "theme-grapple",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1867,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Magic_Weapon_Icon.webp",
   "id": "theme-weapons",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1770,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "theme-qi",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 970,
   "y": -300,
   "captionSide": "right",
   "captionW": 27
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "theme-elements",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 991,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "monk/Exceptional_Training_Icon.webp",
   "id": "theme-mastery",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1094,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-5976",
   "kind": "feat",
   "nameEn": "Crane Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -1985,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "feat-5977",
   "kind": "feat",
   "nameEn": "Dragon Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -1585,
   "y": 430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "feat-7492",
   "kind": "feat",
   "nameEn": "Flood Stance",
   "level": 1,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 891,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Chimpanzee_Icon.webp",
   "id": "feat-1733",
   "kind": "feat",
   "nameEn": "Gorilla Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -385,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Mobile_Shot_Icon.webp",
   "id": "feat-5978",
   "kind": "feat",
   "nameEn": "Monastic Archer Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-weapons",
   "theme": "theme-weapons",
   "x": -2070,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shillelagh_Icon.webp",
   "id": "feat-5979",
   "kind": "feat",
   "nameEn": "Monastic Weaponry",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-weapons",
   "theme": "theme-weapons",
   "x": -1470,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-5980",
   "kind": "feat",
   "nameEn": "Mountain Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -518,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki-Empowered_Strikes_Icon.webp",
   "id": "feat-5981",
   "kind": "feat",
   "nameEn": "Qi Spells",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-qi",
   "theme": "theme-qi",
   "x": 1670,
   "y": -430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Sweeping_Cinder_Strike_Icon.webp",
   "id": "feat-2269",
   "kind": "feat",
   "nameEn": "Rain of Embers Stance",
   "level": 1,
   "actions": "1",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 491,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Multiattack_Water_Elemental_Icon.webp",
   "id": "feat-7493",
   "kind": "feat",
   "nameEn": "Reflective Ripple Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 1491,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Elk_Icon.webp",
   "id": "feat-7106",
   "kind": "feat",
   "nameEn": "Rushing Goat Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -1185,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fangs_of_the_Fire_Snake_Icon.webp",
   "id": "feat-2981",
   "kind": "feat",
   "nameEn": "Stoked Flame Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 1091,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Drunken_Technique_Icon.webp",
   "id": "feat-5982",
   "kind": "feat",
   "nameEn": "Stumbling Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": 158,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-5983",
   "kind": "feat",
   "nameEn": "Tiger Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -785,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Evasive_Footwork_Icon.webp",
   "id": "feat-7107",
   "kind": "feat",
   "nameEn": "Twisting Petal Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "feat-5984",
   "kind": "feat",
   "nameEn": "Wolf Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": 15,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Wild_Shape_Badger_Icon.webp",
   "id": "feat-8798",
   "kind": "feat",
   "nameEn": "Wombat Style",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -918,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Slam_Icon.webp",
   "id": "feat-5985",
   "kind": "feat",
   "nameEn": "Crushing Grab",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1767,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Slow_Fall_Icon.webp",
   "id": "feat-5986",
   "kind": "feat",
   "nameEn": "Dancing Leaf",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Elemental_Weapon_Icon.webp",
   "id": "feat-5987",
   "kind": "feat",
   "nameEn": "Elemental Fist",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-5988",
   "kind": "feat",
   "nameEn": "Shooting Stars Stance",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5979"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5979",
   "theme": "theme-weapons",
   "x": -1470,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-7494",
   "kind": "feat",
   "nameEn": "Student of Water",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 891,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stunning_Strike_Unarmed_Icon.webp",
   "id": "feat-5989",
   "kind": "feat",
   "nameEn": "Stunning Blows",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 794,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Polearm_Master_Opportunity_Attack_Icon.webp",
   "id": "feat-7495",
   "kind": "feat",
   "nameEn": "Waterfowl Stance",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-5979"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5979",
   "theme": "theme-weapons",
   "x": -1270,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Poisoned_Condition_Icon.webp",
   "id": "feat-5990",
   "kind": "feat",
   "nameEn": "Cobra Stance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -985,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Deflect_Missiles_Icon.webp",
   "id": "feat-5991",
   "kind": "feat",
   "nameEn": "Deflect Projectile",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-weapons",
   "theme": "theme-weapons",
   "x": -1870,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Create_Water_Icon.webp",
   "id": "feat-7496",
   "kind": "feat",
   "nameEn": "Divert Streamflow",
   "level": 4,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 1091,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flurry_of_Blows_Topple_Icon.webp",
   "id": "feat-5992",
   "kind": "feat",
   "nameEn": "Flurry of Maneuvers",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1767,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Diving_Strike_Icon.webp",
   "id": "feat-5993",
   "kind": "feat",
   "nameEn": "Flying Kick",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": 158,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Mobile_Evade_Opportunity_Attack_Icon.webp",
   "id": "feat-5994",
   "kind": "feat",
   "nameEn": "Guarded Movement",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-5995",
   "kind": "feat",
   "nameEn": "Harmonize Self",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 2070,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Panache_Icon.webp",
   "id": "feat-1739",
   "kind": "feat",
   "nameEn": "Peafowl Stance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-5979"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5979",
   "theme": "theme-weapons",
   "x": -1470,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-1184",
   "kind": "feat",
   "nameEn": "Sacred Ki",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -690,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Sentinel_Snare_Icon.webp",
   "id": "feat-5996",
   "kind": "feat",
   "nameEn": "Stand Still",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 594,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Turn_the_Tide_Icon.webp",
   "id": "feat-7497",
   "kind": "feat",
   "nameEn": "Tributary Circulation",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 891,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Weapon_Master_Icon.webp",
   "id": "feat-5997",
   "kind": "feat",
   "nameEn": "Advanced Monastic Weaponry",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5979"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5979",
   "theme": "theme-weapons",
   "x": -1470,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-5998",
   "kind": "feat",
   "nameEn": "Advanced Qi Spells",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Resonating_Ki_Condition_Icon.webp",
   "id": "feat-5999",
   "kind": "feat",
   "nameEn": "Align Qi",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1470,
   "y": -820,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "monk/Ray_of_Sickness_Icon.webp",
   "id": "feat-9419",
   "kind": "feat",
   "nameEn": "Asp Stance",
   "level": 6,
   "actions": "1",
   "rarity": "rare",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -785,
   "y": 820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "feat-2270",
   "kind": "feat",
   "nameEn": "Blazing Talon Surge",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-2269"
    ]
   ],
   "forbids": [],
   "parentId": "feat-2269",
   "theme": "theme-elements",
   "x": 291,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Feather_Fall_Icon.webp",
   "id": "feat-6000",
   "kind": "feat",
   "nameEn": "Crane Flutter",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5976"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5976",
   "theme": "theme-beast",
   "x": -1985,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Wet_Condition_Icon.webp",
   "id": "feat-7498",
   "kind": "feat",
   "nameEn": "Culvert's Collapse",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-7492"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7492",
   "theme": "theme-elements",
   "x": 891,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Intimidating_Presence_Icon.webp",
   "id": "feat-6001",
   "kind": "feat",
   "nameEn": "Dragon Roar",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5977"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5977",
   "theme": "theme-beast",
   "x": -1585,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-1741",
   "kind": "feat",
   "nameEn": "Gorilla Pound",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-1733"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1733",
   "theme": "theme-beast",
   "x": -385,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Produce_Flame_Icon.webp",
   "id": "feat-2982",
   "kind": "feat",
   "nameEn": "Inner Fire (SoM)",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-2981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-2981",
   "theme": "theme-elements",
   "x": 1091,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/See_Invisibility_Icon.webp",
   "id": "feat-4355",
   "kind": "feat",
   "nameEn": "Ki Cutting Sight",
   "level": 6,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-7109",
   "kind": "feat",
   "nameEn": "Momentous Charge",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7106"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7106",
   "theme": "theme-beast",
   "x": -1385,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Defence_Icon.webp",
   "id": "feat-6002",
   "kind": "feat",
   "nameEn": "Mountain Stronghold",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5980"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5980",
   "theme": "theme-body",
   "x": -318,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Martial_Arts_Deft_Strikes_Icon.webp",
   "id": "feat-6003",
   "kind": "feat",
   "nameEn": "One-inch Punch",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 594,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Deflect_Missiles_Redirect_Icon.webp",
   "id": "feat-6004",
   "kind": "feat",
   "nameEn": "Return Fire",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5991"
    ],
    [
     "feat-5978"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5991",
   "theme": "theme-weapons",
   "x": -1870,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Feinting_Attack_Icon.webp",
   "id": "feat-6005",
   "kind": "feat",
   "nameEn": "Stumbling Feint",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5982"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5982",
   "theme": "theme-flow",
   "x": 158,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "feat-6006",
   "kind": "feat",
   "nameEn": "Tiger Slash",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5983"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5983",
   "theme": "theme-beast",
   "x": -585,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-6007",
   "kind": "feat",
   "nameEn": "Water Step",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Enraged_Throw_Icon.webp",
   "id": "feat-6008",
   "kind": "feat",
   "nameEn": "Whirling Throw",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1767,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-6009",
   "kind": "feat",
   "nameEn": "Wolf Drag",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5984"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5984",
   "theme": "theme-beast",
   "x": 15,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Aspect_of_the_Beast_Honey_Badger_Icon.webp",
   "id": "feat-8799",
   "kind": "feat",
   "nameEn": "Wombat Bastion",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8798"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8798",
   "theme": "theme-body",
   "x": -918,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Shadow_Step_Icon.webp",
   "id": "feat-6010",
   "kind": "feat",
   "nameEn": "Clinging Shadows Initiate",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-6011",
   "kind": "feat",
   "nameEn": "Ironblood Stance",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -518,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Cloud_of_Jellyfish_Icon.webp",
   "id": "feat-4077",
   "kind": "feat",
   "nameEn": "Jellyfish Stance",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -985,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Enlarge_Reduce_Icon.webp",
   "id": "feat-7110",
   "kind": "feat",
   "nameEn": "Kaiju Stance",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-beast",
   "theme": "theme-beast",
   "x": -785,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Trip_Attack_Melee_Icon.webp",
   "id": "feat-6012",
   "kind": "feat",
   "nameEn": "Mixed Maneuver",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1967,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Ensnaring_Strike_Ranged_Icon.webp",
   "id": "feat-6013",
   "kind": "feat",
   "nameEn": "Pinning Fire",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-weapons",
   "theme": "theme-weapons",
   "x": -1670,
   "y": -950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Fast_Hands_Icon.webp",
   "id": "feat-6014",
   "kind": "feat",
   "nameEn": "Projectile Snatching",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5991"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5991",
   "theme": "theme-weapons",
   "x": -1870,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mist_Stance_Icon.webp",
   "id": "feat-7499",
   "kind": "feat",
   "nameEn": "Rippling Spin",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7493"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7493",
   "theme": "theme-elements",
   "x": 1491,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "feat-7111",
   "kind": "feat",
   "nameEn": "Scattering in Spring",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7107"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7107",
   "theme": "theme-flow",
   "x": -42,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Piercing_Shot_Icon.webp",
   "id": "feat-7500",
   "kind": "feat",
   "nameEn": "Snakebird's Shadow",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-7495"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7495",
   "theme": "theme-weapons",
   "x": -1270,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "feat-6015",
   "kind": "feat",
   "nameEn": "Tangled Forest Stance",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -718,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Riposte_Icon.webp",
   "id": "feat-7501",
   "kind": "feat",
   "nameEn": "Wake to Strife",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 1091,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Advanced_Unarmoured_Movement_Icon.webp",
   "id": "feat-6016",
   "kind": "feat",
   "nameEn": "Wall Run",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": 158,
   "y": -950,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "monk/Fist_of_Unbroken_Air_Icon.webp",
   "id": "feat-6017",
   "kind": "feat",
   "nameEn": "Wild Winds Initiate",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1270,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Scorching_Ray_Icon.webp",
   "id": "feat-2984",
   "kind": "feat",
   "nameEn": "Blazing Streak",
   "level": 10,
   "actions": "3",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-2981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-2981",
   "theme": "theme-elements",
   "x": 1291,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Poison_Spray_Icon.webp",
   "id": "feat-6018",
   "kind": "feat",
   "nameEn": "Cobra Envenom",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5990"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5990",
   "theme": "theme-beast",
   "x": -985,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-2692",
   "kind": "feat",
   "nameEn": "Entwined Energy Ki",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-qi",
   "theme": "theme-qi",
   "x": 1070,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flurry_of_Blows_Push_Icon.webp",
   "id": "feat-6019",
   "kind": "feat",
   "nameEn": "Knockback Strike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 394,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shaping_of_the_Ice_Icon.webp",
   "id": "feat-7502",
   "kind": "feat",
   "nameEn": "Lessons of Flux",
   "level": 10,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 891,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fancy_Footwork_Icon.webp",
   "id": "feat-1748",
   "kind": "feat",
   "nameEn": "Peafowl Strut",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-1739"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1739",
   "theme": "theme-weapons",
   "x": -1670,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Indomitable_Icon.webp",
   "id": "feat-6020",
   "kind": "feat",
   "nameEn": "Prevailing Position",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -518,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Sleeping_Condition_Icon.webp",
   "id": "feat-6021",
   "kind": "feat",
   "nameEn": "Sleeper Hold",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1967,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-7503",
   "kind": "feat",
   "nameEn": "Wave Dashes Rocks",
   "level": 10,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elements",
   "theme": "theme-elements",
   "x": 1091,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rush_of_the_Gale_Spirits_Icon.webp",
   "id": "feat-6022",
   "kind": "feat",
   "nameEn": "Wind Jump",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -1080,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-6023",
   "kind": "feat",
   "nameEn": "Winding Flow",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "feat-8801",
   "kind": "feat",
   "nameEn": "Wombat Burrow",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8798"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8798",
   "theme": "theme-body",
   "x": -918,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Wrathful_Smite_Icon.webp",
   "id": "feat-2693",
   "kind": "feat",
   "nameEn": "Wronged Monk's Wrath",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-468",
   "kind": "feat",
   "nameEn": "Diamond Soul",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -718,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Bestow_Curse_Icon.webp",
   "id": "feat-6024",
   "kind": "feat",
   "nameEn": "Disrupt Qi",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-qi",
   "theme": "theme-qi",
   "x": 1070,
   "y": -1210,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Evasion_Icon.webp",
   "id": "feat-6025",
   "kind": "feat",
   "nameEn": "Dodging Roll",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": 158,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Primal_Strike_Icon.webp",
   "id": "feat-7112",
   "kind": "feat",
   "nameEn": "Five-gods Ram",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7106"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7106",
   "theme": "theme-beast",
   "x": -1385,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Sharpshooter_All_In_Icon.webp",
   "id": "feat-6026",
   "kind": "feat",
   "nameEn": "Focused Shot",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5978"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5978",
   "theme": "theme-weapons",
   "x": -2070,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Pushing_Attack_Melee_Icon.webp",
   "id": "feat-6027",
   "kind": "feat",
   "nameEn": "Improved Knockback",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6019"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6019",
   "theme": "theme-strikes",
   "x": 394,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-6028",
   "kind": "feat",
   "nameEn": "Meditative Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Thunderwave_Icon.webp",
   "id": "feat-6029",
   "kind": "feat",
   "nameEn": "Overwhelming Breath",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Assassins_Alacrity_Icon.webp",
   "id": "feat-6030",
   "kind": "feat",
   "nameEn": "Reflexive Stance",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1194,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Detect_Thoughts_Icon.webp",
   "id": "feat-2730",
   "kind": "feat",
   "nameEn": "Sense Ki",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1270,
   "y": -1210,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "monk/Cone_of_Cold_Icon.webp",
   "id": "feat-7504",
   "kind": "feat",
   "nameEn": "Wave Spiral",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7493"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7493",
   "theme": "theme-elements",
   "x": 1491,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Sweeping_Attack_Icon.webp",
   "id": "feat-7113",
   "kind": "feat",
   "nameEn": "Whirling in the Summer Storm",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7107"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7107",
   "theme": "theme-flow",
   "x": -42,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-2271",
   "kind": "feat",
   "nameEn": "Explosive Death Drop",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-2270"
    ]
   ],
   "forbids": [],
   "parentId": "feat-2270",
   "theme": "theme-elements",
   "x": 291,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-6031",
   "kind": "feat",
   "nameEn": "Form Lock",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grapple",
   "theme": "theme-grapple",
   "x": 1767,
   "y": 1340,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Stoneskin_Icon.webp",
   "id": "feat-6032",
   "kind": "feat",
   "nameEn": "Ironblood Surge",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6011"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6011",
   "theme": "theme-body",
   "x": -318,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Shatter_Icon.webp",
   "id": "feat-6033",
   "kind": "feat",
   "nameEn": "Mountain Quake",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6002"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6002",
   "theme": "theme-body",
   "x": -118,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Purity_of_Body_Icon.webp",
   "id": "feat-6034",
   "kind": "feat",
   "nameEn": "Peerless Form",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -1194,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "feat-6035",
   "kind": "feat",
   "nameEn": "Shadow's Web",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6010"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6010",
   "theme": "theme-qi",
   "x": 1870,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "feat-6036",
   "kind": "feat",
   "nameEn": "Tangled Forest Rake",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6015"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6015",
   "theme": "theme-body",
   "x": -918,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-477",
   "kind": "feat",
   "nameEn": "Tongue of Sun and Moon",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-qi",
   "theme": "theme-qi",
   "x": 1070,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Whirlwind_Attack_Icon.webp",
   "id": "feat-6037",
   "kind": "feat",
   "nameEn": "Whirling Blade Stance",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5979"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5979",
   "theme": "theme-weapons",
   "x": -1470,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wind_Walk_Icon.webp",
   "id": "feat-6038",
   "kind": "feat",
   "nameEn": "Wild Winds Gust",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6017"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6017",
   "theme": "theme-qi",
   "x": 1270,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-7114",
   "kind": "feat",
   "nameEn": "World-breaking Footfall",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7110"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7110",
   "theme": "theme-beast",
   "x": -585,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Touch_of_the_Storm_Icon.webp",
   "id": "feat-2732",
   "kind": "feat",
   "nameEn": "Electric Counter",
   "level": 16,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-6017"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6017",
   "theme": "theme-qi",
   "x": 1270,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "feat-479",
   "kind": "feat",
   "nameEn": "Enlightened Presence",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-qi",
   "theme": "theme-qi",
   "x": 1070,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mighty_Impel_Icon.webp",
   "id": "feat-1756",
   "kind": "feat",
   "nameEn": "Flinging Blow",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 594,
   "y": -1470,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-6039",
   "kind": "feat",
   "nameEn": "Fuse Stance",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mastery",
   "theme": "theme-mastery",
   "x": -994,
   "y": -1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Martial_Adept_Icon.webp",
   "id": "feat-4850",
   "kind": "feat",
   "nameEn": "Master of Many Styles",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6030"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6030",
   "theme": "theme-mastery",
   "x": -1394,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Magical_Icon.webp",
   "id": "feat-6040",
   "kind": "feat",
   "nameEn": "Master Qi Spells",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Martial_Arts_Dextrous_Attacks_Icon.webp",
   "id": "feat-6041",
   "kind": "feat",
   "nameEn": "One-millimeter Punch",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6003"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6003",
   "theme": "theme-strikes",
   "x": 794,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Improved_Critical_Hit_Icon.webp",
   "id": "feat-6042",
   "kind": "feat",
   "nameEn": "Shattering Strike (Monk)",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 394,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Martial_Arts_Bonus_Unarmed_Strike_Icon.webp",
   "id": "feat-6043",
   "kind": "feat",
   "nameEn": "Diamond Fists",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 594,
   "y": -1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Misty_Step_Icon.webp",
   "id": "feat-2733",
   "kind": "feat",
   "nameEn": "Effortless Reach",
   "level": 18,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Greater_Invisibility_Icon.webp",
   "id": "feat-484",
   "kind": "feat",
   "nameEn": "Empty Body",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -1600,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-6044",
   "kind": "feat",
   "nameEn": "Grandmaster Qi Spells",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1670,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-1760",
   "kind": "feat",
   "nameEn": "Ki Form",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 2070,
   "y": -1600,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-485",
   "kind": "feat",
   "nameEn": "Meditative Wellspring",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-6028"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6028",
   "theme": "theme-qi",
   "x": 1470,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Patient_Defence_Icon.webp",
   "id": "feat-6045",
   "kind": "feat",
   "nameEn": "Qi Center",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4850"
    ],
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4850",
   "theme": "theme-mastery",
   "x": -1594,
   "y": -1600,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Expeditious_Retreat_Icon.webp",
   "id": "feat-6046",
   "kind": "feat",
   "nameEn": "Swift River",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": 158,
   "y": -1600,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Volley_Icon.webp",
   "id": "feat-6047",
   "kind": "feat",
   "nameEn": "Triangle Shot",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5978"
    ],
    [
     "feat-5989"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5989",
   "theme": "theme-strikes",
   "x": 794,
   "y": -1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Power_Word_Kill_Icon.webp",
   "id": "feat-1762",
   "kind": "feat",
   "nameEn": "Deadly Strikes",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 394,
   "y": -1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-1244",
   "kind": "feat",
   "nameEn": "Endurance of the Rooted Tree",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-5995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5995",
   "theme": "theme-qi",
   "x": 2070,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Haste_Icon.webp",
   "id": "feat-6048",
   "kind": "feat",
   "nameEn": "Enduring Quickness",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flow",
   "theme": "theme-flow",
   "x": -42,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Grand_Slam_Icon.webp",
   "id": "feat-6049",
   "kind": "feat",
   "nameEn": "Godbreaker",
   "level": 20,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5985"
    ],
    [
     "feat-6008"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6008",
   "theme": "theme-grapple",
   "x": 1767,
   "y": 1470,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "feat-1166",
   "kind": "feat",
   "nameEn": "Golden Body",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -718,
   "y": -1730,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "feat-6050",
   "kind": "feat",
   "nameEn": "Immortal Techniques",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4850"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4850",
   "theme": "theme-mastery",
   "x": -1394,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-6051",
   "kind": "feat",
   "nameEn": "Impossible Technique",
   "level": 20,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-strikes",
   "theme": "theme-strikes",
   "x": 594,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lightning_Bolt_Icon.webp",
   "id": "feat-6052",
   "kind": "feat",
   "nameEn": "Lightning Qi",
   "level": 20,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5981"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5981",
   "theme": "theme-qi",
   "x": 1870,
   "y": -1730,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-2756",
   "kind": "feat",
   "nameEn": "Vitality-Manipulating Stance",
   "level": 20,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-body",
   "theme": "theme-body",
   "x": -518,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-7115",
   "kind": "feat",
   "nameEn": "Wake of Devastation",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7110"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7110",
   "theme": "theme-beast",
   "x": -785,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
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
     -885,
     190
    ],
    [
     -885,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-body",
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
     -618,
     -190
    ],
    [
     -618,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-flow",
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
     58,
     -190
    ],
    [
     58,
     -300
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
     -190
    ],
    [
     494,
     -190
    ],
    [
     494,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-grapple",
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
     1867,
     190
    ],
    [
     1867,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-weapons",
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
     -1770,
     -190
    ],
    [
     -1770,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-qi",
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
     970,
     -190
    ],
    [
     970,
     -300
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
     991,
     190
    ],
    [
     991,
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
     -190
    ],
    [
     -1094,
     -190
    ],
    [
     -1094,
     -300
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5976",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     390
    ],
    [
     -1885,
     390
    ],
    [
     -1885,
     430
    ],
    [
     -1985,
     430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5977",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     390
    ],
    [
     -1485,
     390
    ],
    [
     -1485,
     430
    ],
    [
     -1585,
     430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7492",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     430
    ],
    [
     891,
     430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-1733",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     390
    ],
    [
     -485,
     390
    ],
    [
     -485,
     430
    ],
    [
     -385,
     430
    ]
   ]
  },
  {
   "from": "theme-weapons",
   "to": "feat-5978",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1770,
     -300
    ],
    [
     -1770,
     -430
    ],
    [
     -2070,
     -430
    ]
   ]
  },
  {
   "from": "theme-weapons",
   "to": "feat-5979",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1770,
     -300
    ],
    [
     -1770,
     -430
    ],
    [
     -1470,
     -430
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-5980",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -430
    ],
    [
     -518,
     -430
    ]
   ]
  },
  {
   "from": "theme-qi",
   "to": "feat-5981",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     970,
     -300
    ],
    [
     970,
     -430
    ],
    [
     1670,
     -430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2269",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     390
    ],
    [
     591,
     390
    ],
    [
     591,
     430
    ],
    [
     491,
     430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7493",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     390
    ],
    [
     1391,
     390
    ],
    [
     1391,
     430
    ],
    [
     1491,
     430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-7106",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     430
    ],
    [
     -1185,
     430
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-2981",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     430
    ],
    [
     1091,
     430
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-5982",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -430
    ],
    [
     158,
     -430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5983",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     430
    ],
    [
     -785,
     430
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-7107",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -430
    ],
    [
     -42,
     -430
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5984",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     390
    ],
    [
     -85,
     390
    ],
    [
     -85,
     430
    ],
    [
     15,
     430
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-8798",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -430
    ],
    [
     -918,
     -430
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-5985",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     560
    ],
    [
     1767,
     560
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-5986",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -560
    ],
    [
     -42,
     -560
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-5987",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -560
    ],
    [
     1670,
     -560
    ]
   ]
  },
  {
   "from": "feat-5979",
   "to": "feat-5988",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -430
    ],
    [
     -1370,
     -430
    ],
    [
     -1370,
     -560
    ],
    [
     -1470,
     -560
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7494",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     560
    ],
    [
     891,
     560
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5989",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -560
    ],
    [
     794,
     -560
    ]
   ]
  },
  {
   "from": "feat-5979",
   "to": "feat-7495",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -430
    ],
    [
     -1370,
     -430
    ],
    [
     -1370,
     -560
    ],
    [
     -1270,
     -560
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-5990",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     690
    ],
    [
     -985,
     690
    ]
   ]
  },
  {
   "from": "theme-weapons",
   "to": "feat-5991",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1770,
     -300
    ],
    [
     -1770,
     -690
    ],
    [
     -1870,
     -690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7496",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     690
    ],
    [
     1091,
     690
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-5992",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     690
    ],
    [
     1767,
     690
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-5993",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -690
    ],
    [
     158,
     -690
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-5994",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -690
    ],
    [
     -42,
     -690
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-5995",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -690
    ],
    [
     2070,
     -690
    ]
   ]
  },
  {
   "from": "feat-5979",
   "to": "feat-1739",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -430
    ],
    [
     -1370,
     -430
    ],
    [
     -1370,
     -690
    ],
    [
     -1470,
     -690
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-1184",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -690
    ],
    [
     1670,
     -690
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-5996",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -690
    ],
    [
     594,
     -690
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7497",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     690
    ],
    [
     891,
     690
    ]
   ]
  },
  {
   "from": "feat-5979",
   "to": "feat-5997",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -430
    ],
    [
     -1370,
     -430
    ],
    [
     -1370,
     -820
    ],
    [
     -1470,
     -820
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-5998",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -820
    ],
    [
     1870,
     -820
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-5999",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -730
    ],
    [
     1570,
     -730
    ],
    [
     1570,
     -820
    ],
    [
     1470,
     -820
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-9419",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     820
    ],
    [
     -785,
     820
    ]
   ]
  },
  {
   "from": "feat-2269",
   "to": "feat-2270",
   "kind": "req",
   "primary": true,
   "points": [
    [
     491,
     430
    ],
    [
     391,
     430
    ],
    [
     391,
     820
    ],
    [
     291,
     820
    ]
   ]
  },
  {
   "from": "feat-5976",
   "to": "feat-6000",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1985,
     430
    ],
    [
     -2085,
     430
    ],
    [
     -2085,
     820
    ],
    [
     -1985,
     820
    ]
   ]
  },
  {
   "from": "feat-7492",
   "to": "feat-7498",
   "kind": "req",
   "primary": true,
   "points": [
    [
     891,
     430
    ],
    [
     791,
     430
    ],
    [
     791,
     820
    ],
    [
     891,
     820
    ]
   ]
  },
  {
   "from": "feat-5977",
   "to": "feat-6001",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1585,
     430
    ],
    [
     -1685,
     430
    ],
    [
     -1685,
     820
    ],
    [
     -1585,
     820
    ]
   ]
  },
  {
   "from": "feat-1733",
   "to": "feat-1741",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -385,
     430
    ],
    [
     -285,
     430
    ],
    [
     -285,
     820
    ],
    [
     -385,
     820
    ]
   ]
  },
  {
   "from": "feat-2981",
   "to": "feat-2982",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1091,
     430
    ],
    [
     1191,
     430
    ],
    [
     1191,
     820
    ],
    [
     1091,
     820
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-4355",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -820
    ],
    [
     1670,
     -820
    ]
   ]
  },
  {
   "from": "feat-7106",
   "to": "feat-7109",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1185,
     430
    ],
    [
     -1285,
     430
    ],
    [
     -1285,
     820
    ],
    [
     -1385,
     820
    ]
   ]
  },
  {
   "from": "feat-5980",
   "to": "feat-6002",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -518,
     -430
    ],
    [
     -418,
     -430
    ],
    [
     -418,
     -820
    ],
    [
     -318,
     -820
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-6003",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -820
    ],
    [
     594,
     -820
    ]
   ]
  },
  {
   "from": "feat-5991",
   "to": "feat-6004",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1870,
     -690
    ],
    [
     -1970,
     -690
    ],
    [
     -1970,
     -820
    ],
    [
     -1870,
     -820
    ]
   ]
  },
  {
   "from": "feat-5982",
   "to": "feat-6005",
   "kind": "req",
   "primary": true,
   "points": [
    [
     158,
     -430
    ],
    [
     258,
     -430
    ],
    [
     258,
     -820
    ],
    [
     158,
     -820
    ]
   ]
  },
  {
   "from": "feat-5983",
   "to": "feat-6006",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -785,
     430
    ],
    [
     -685,
     430
    ],
    [
     -685,
     820
    ],
    [
     -585,
     820
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6007",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -820
    ],
    [
     -42,
     -820
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-6008",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     820
    ],
    [
     1767,
     820
    ]
   ]
  },
  {
   "from": "feat-5984",
   "to": "feat-6009",
   "kind": "req",
   "primary": true,
   "points": [
    [
     15,
     430
    ],
    [
     115,
     430
    ],
    [
     115,
     820
    ],
    [
     15,
     820
    ]
   ]
  },
  {
   "from": "feat-8798",
   "to": "feat-8799",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -918,
     -430
    ],
    [
     -1018,
     -430
    ],
    [
     -1018,
     -820
    ],
    [
     -918,
     -820
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6010",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -950
    ],
    [
     1870,
     -950
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-6011",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -950
    ],
    [
     -518,
     -950
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-4077",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     950
    ],
    [
     -985,
     950
    ]
   ]
  },
  {
   "from": "theme-beast",
   "to": "feat-7110",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -885,
     300
    ],
    [
     -885,
     950
    ],
    [
     -785,
     950
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-6012",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     950
    ],
    [
     1967,
     950
    ]
   ]
  },
  {
   "from": "theme-weapons",
   "to": "feat-6013",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1770,
     -300
    ],
    [
     -1770,
     -950
    ],
    [
     -1670,
     -950
    ]
   ]
  },
  {
   "from": "feat-5991",
   "to": "feat-6014",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1870,
     -690
    ],
    [
     -1970,
     -690
    ],
    [
     -1970,
     -950
    ],
    [
     -1870,
     -950
    ]
   ]
  },
  {
   "from": "feat-7493",
   "to": "feat-7499",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1491,
     430
    ],
    [
     1591,
     430
    ],
    [
     1591,
     950
    ],
    [
     1491,
     950
    ]
   ]
  },
  {
   "from": "feat-7107",
   "to": "feat-7111",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -42,
     -430
    ],
    [
     -142,
     -430
    ],
    [
     -142,
     -950
    ],
    [
     -42,
     -950
    ]
   ]
  },
  {
   "from": "feat-7495",
   "to": "feat-7500",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1270,
     -560
    ],
    [
     -1170,
     -560
    ],
    [
     -1170,
     -950
    ],
    [
     -1270,
     -950
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-6015",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -950
    ],
    [
     -718,
     -950
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7501",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     950
    ],
    [
     1091,
     950
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6016",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -950
    ],
    [
     158,
     -950
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6017",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -950
    ],
    [
     1270,
     -950
    ]
   ]
  },
  {
   "from": "feat-2981",
   "to": "feat-2984",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1091,
     430
    ],
    [
     1191,
     430
    ],
    [
     1191,
     1080
    ],
    [
     1291,
     1080
    ]
   ]
  },
  {
   "from": "feat-5990",
   "to": "feat-6018",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -985,
     690
    ],
    [
     -1085,
     690
    ],
    [
     -1085,
     1080
    ],
    [
     -985,
     1080
    ]
   ]
  },
  {
   "from": "theme-qi",
   "to": "feat-2692",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     970,
     -300
    ],
    [
     970,
     -1080
    ],
    [
     1070,
     -1080
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-6019",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1080
    ],
    [
     394,
     -1080
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7502",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     1080
    ],
    [
     891,
     1080
    ]
   ]
  },
  {
   "from": "feat-1739",
   "to": "feat-1748",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -690
    ],
    [
     -1570,
     -690
    ],
    [
     -1570,
     -1080
    ],
    [
     -1670,
     -1080
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-6020",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -1080
    ],
    [
     -518,
     -1080
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-6021",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     1080
    ],
    [
     1967,
     1080
    ]
   ]
  },
  {
   "from": "theme-elements",
   "to": "feat-7503",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     991,
     300
    ],
    [
     991,
     1080
    ],
    [
     1091,
     1080
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6022",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1080
    ],
    [
     1670,
     -1080
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6023",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -1080
    ],
    [
     -42,
     -1080
    ]
   ]
  },
  {
   "from": "feat-8798",
   "to": "feat-8801",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -918,
     -430
    ],
    [
     -1018,
     -430
    ],
    [
     -1018,
     -1080
    ],
    [
     -918,
     -1080
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-2693",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1080
    ],
    [
     1870,
     -1080
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-468",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -1210
    ],
    [
     -718,
     -1210
    ]
   ]
  },
  {
   "from": "theme-qi",
   "to": "feat-6024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     970,
     -300
    ],
    [
     970,
     -1210
    ],
    [
     1070,
     -1210
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6025",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -1210
    ],
    [
     158,
     -1210
    ]
   ]
  },
  {
   "from": "feat-7106",
   "to": "feat-7112",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1185,
     430
    ],
    [
     -1285,
     430
    ],
    [
     -1285,
     1210
    ],
    [
     -1385,
     1210
    ]
   ]
  },
  {
   "from": "feat-5978",
   "to": "feat-6026",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -2070,
     -430
    ],
    [
     -2170,
     -430
    ],
    [
     -2170,
     -1210
    ],
    [
     -2070,
     -1210
    ]
   ]
  },
  {
   "from": "feat-6019",
   "to": "feat-6027",
   "kind": "req",
   "primary": true,
   "points": [
    [
     394,
     -1080
    ],
    [
     294,
     -1080
    ],
    [
     294,
     -1210
    ],
    [
     394,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6028",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1210
    ],
    [
     1670,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6029",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1210
    ],
    [
     1870,
     -1210
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-6030",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1094,
     -300
    ],
    [
     -1094,
     -1210
    ],
    [
     -1194,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-2730",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1120
    ],
    [
     1370,
     -1120
    ],
    [
     1370,
     -1210
    ],
    [
     1270,
     -1210
    ]
   ]
  },
  {
   "from": "feat-7493",
   "to": "feat-7504",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1491,
     430
    ],
    [
     1591,
     430
    ],
    [
     1591,
     1210
    ],
    [
     1491,
     1210
    ]
   ]
  },
  {
   "from": "feat-7107",
   "to": "feat-7113",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -42,
     -430
    ],
    [
     -142,
     -430
    ],
    [
     -142,
     -1210
    ],
    [
     -42,
     -1210
    ]
   ]
  },
  {
   "from": "feat-2270",
   "to": "feat-2271",
   "kind": "req",
   "primary": true,
   "points": [
    [
     291,
     820
    ],
    [
     191,
     820
    ],
    [
     191,
     1340
    ],
    [
     291,
     1340
    ]
   ]
  },
  {
   "from": "theme-grapple",
   "to": "feat-6031",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1867,
     300
    ],
    [
     1867,
     1340
    ],
    [
     1767,
     1340
    ]
   ]
  },
  {
   "from": "feat-6011",
   "to": "feat-6032",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -518,
     -950
    ],
    [
     -418,
     -950
    ],
    [
     -418,
     -1340
    ],
    [
     -318,
     -1340
    ]
   ]
  },
  {
   "from": "feat-6002",
   "to": "feat-6033",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -318,
     -820
    ],
    [
     -218,
     -820
    ],
    [
     -218,
     -1340
    ],
    [
     -118,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-6034",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1094,
     -300
    ],
    [
     -1094,
     -1340
    ],
    [
     -1194,
     -1340
    ]
   ]
  },
  {
   "from": "feat-6010",
   "to": "feat-6035",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1870,
     -950
    ],
    [
     1970,
     -950
    ],
    [
     1970,
     -1340
    ],
    [
     1870,
     -1340
    ]
   ]
  },
  {
   "from": "feat-6015",
   "to": "feat-6036",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -718,
     -950
    ],
    [
     -818,
     -950
    ],
    [
     -818,
     -1340
    ],
    [
     -918,
     -1340
    ]
   ]
  },
  {
   "from": "theme-qi",
   "to": "feat-477",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     970,
     -300
    ],
    [
     970,
     -1340
    ],
    [
     1070,
     -1340
    ]
   ]
  },
  {
   "from": "feat-5979",
   "to": "feat-6037",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1470,
     -430
    ],
    [
     -1370,
     -430
    ],
    [
     -1370,
     -1340
    ],
    [
     -1470,
     -1340
    ]
   ]
  },
  {
   "from": "feat-6017",
   "to": "feat-6038",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1270,
     -950
    ],
    [
     1170,
     -950
    ],
    [
     1170,
     -1340
    ],
    [
     1270,
     -1340
    ]
   ]
  },
  {
   "from": "feat-7110",
   "to": "feat-7114",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -785,
     950
    ],
    [
     -685,
     950
    ],
    [
     -685,
     1340
    ],
    [
     -585,
     1340
    ]
   ]
  },
  {
   "from": "feat-6017",
   "to": "feat-2732",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1270,
     -950
    ],
    [
     1170,
     -950
    ],
    [
     1170,
     -1470
    ],
    [
     1270,
     -1470
    ]
   ]
  },
  {
   "from": "theme-qi",
   "to": "feat-479",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     970,
     -300
    ],
    [
     970,
     -1470
    ],
    [
     1070,
     -1470
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-1756",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1470
    ],
    [
     594,
     -1470
    ]
   ]
  },
  {
   "from": "theme-mastery",
   "to": "feat-6039",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1094,
     -300
    ],
    [
     -1094,
     -1470
    ],
    [
     -994,
     -1470
    ]
   ]
  },
  {
   "from": "feat-6030",
   "to": "feat-4850",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1194,
     -1210
    ],
    [
     -1294,
     -1210
    ],
    [
     -1294,
     -1470
    ],
    [
     -1394,
     -1470
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6040",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1470
    ],
    [
     1670,
     -1470
    ]
   ]
  },
  {
   "from": "feat-6003",
   "to": "feat-6041",
   "kind": "req",
   "primary": true,
   "points": [
    [
     594,
     -820
    ],
    [
     694,
     -820
    ],
    [
     694,
     -1470
    ],
    [
     794,
     -1470
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-6042",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1470
    ],
    [
     394,
     -1470
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-6043",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1600
    ],
    [
     594,
     -1600
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-2733",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -1600
    ],
    [
     -42,
     -1600
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-484",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1600
    ],
    [
     1870,
     -1600
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6044",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1600
    ],
    [
     1670,
     -1600
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-1760",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1510
    ],
    [
     1970,
     -1510
    ],
    [
     1970,
     -1600
    ],
    [
     2070,
     -1600
    ]
   ]
  },
  {
   "from": "feat-6028",
   "to": "feat-485",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -1210
    ],
    [
     1570,
     -1210
    ],
    [
     1570,
     -1600
    ],
    [
     1470,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4850",
   "to": "feat-6045",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1394,
     -1470
    ],
    [
     -1494,
     -1470
    ],
    [
     -1494,
     -1600
    ],
    [
     -1594,
     -1600
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6046",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -1600
    ],
    [
     158,
     -1600
    ]
   ]
  },
  {
   "from": "feat-5989",
   "to": "feat-6047",
   "kind": "req",
   "primary": true,
   "points": [
    [
     794,
     -560
    ],
    [
     894,
     -560
    ],
    [
     894,
     -1600
    ],
    [
     794,
     -1600
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-1762",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1730
    ],
    [
     394,
     -1730
    ]
   ]
  },
  {
   "from": "feat-5995",
   "to": "feat-1244",
   "kind": "req",
   "primary": true,
   "points": [
    [
     2070,
     -690
    ],
    [
     2170,
     -690
    ],
    [
     2170,
     -1730
    ],
    [
     2070,
     -1730
    ]
   ]
  },
  {
   "from": "theme-flow",
   "to": "feat-6048",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     58,
     -300
    ],
    [
     58,
     -1730
    ],
    [
     -42,
     -1730
    ]
   ]
  },
  {
   "from": "feat-6008",
   "to": "feat-6049",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1767,
     820
    ],
    [
     1667,
     820
    ],
    [
     1667,
     1470
    ],
    [
     1767,
     1470
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-1166",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -1730
    ],
    [
     -718,
     -1730
    ]
   ]
  },
  {
   "from": "feat-4850",
   "to": "feat-6050",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1394,
     -1470
    ],
    [
     -1494,
     -1470
    ],
    [
     -1494,
     -1730
    ],
    [
     -1394,
     -1730
    ]
   ]
  },
  {
   "from": "theme-strikes",
   "to": "feat-6051",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     494,
     -300
    ],
    [
     494,
     -1730
    ],
    [
     594,
     -1730
    ]
   ]
  },
  {
   "from": "feat-5981",
   "to": "feat-6052",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1670,
     -430
    ],
    [
     1770,
     -430
    ],
    [
     1770,
     -1730
    ],
    [
     1870,
     -1730
    ]
   ]
  },
  {
   "from": "theme-body",
   "to": "feat-2756",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -618,
     -300
    ],
    [
     -618,
     -1730
    ],
    [
     -518,
     -1730
    ]
   ]
  },
  {
   "from": "feat-7110",
   "to": "feat-7115",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -785,
     950
    ],
    [
     -685,
     950
    ],
    [
     -685,
     1470
    ],
    [
     -785,
     1470
    ]
   ]
  }
 ]
};
