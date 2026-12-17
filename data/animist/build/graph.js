// Сгенерировано tools/build-class-aon.mjs animist — не редактируйте вручную (правьте data/animist/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "animist",
  "className": "Animist",
  "classGen": "анимиста",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=64",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:44:32.923Z",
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
    "id": "group-practice",
    "compact": true
   },
   {
    "id": "group-apparition",
    "multi": true,
    "limit": 2,
    "levelLimits": {
     "7": 3,
     "15": 4
    },
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs animist",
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
   "minX": -734,
   "maxX": 758,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -704,
     "maxX": 738,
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
     "minX": -714,
     "maxX": 686,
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
   "image": "wizard/Class_Cleric_Nature_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Animist",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-practice",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "practice-liturgist",
   "kind": "option",
   "group": "group-practice",
   "nameEn": "Liturgist",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "practice-medium",
   "kind": "option",
   "group": "group-practice",
   "nameEn": "Medium",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "practice-seer",
   "kind": "option",
   "group": "group-practice",
   "nameEn": "Seer",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "practice-shaman",
   "kind": "option",
   "group": "group-practice",
   "nameEn": "Shaman",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-apparition",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "apparition-crafter-in-the-vault",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Crafter in the Vault",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "apparition-custodian-of-groves-and-gardens",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Custodian of Groves and Gardens",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "apparition-echo-of-lost-moments",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Echo of Lost Moments",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "apparition-impostor-in-hidden-places",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Impostor in Hidden Places",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "apparition-lamentation-of-sinister-deals",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Lamentation of Sinister Deals",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "apparition-lurker-in-devouring-dark",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Lurker in Devouring Dark",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "apparition-monarch-of-the-fey-courts",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Monarch of the Fey Courts",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Tashas_Hideous_Laughter_Icon.webp",
   "id": "apparition-reveler-in-lost-glee",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Reveler in Lost Glee",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "apparition-shepherd-of-errant-winds",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Shepherd of Errant Winds",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "apparition-speaker-in-sibilance",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Speaker in Sibilance",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "apparition-stalker-in-darkened-boughs",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Stalker in Darkened Boughs",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Fangs_of_the_Fire_Snake_Icon.webp",
   "id": "apparition-steward-of-stone-and-fire",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Steward of Stone and Fire",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "apparition-vanguard-of-roaring-waters",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Vanguard of Roaring Waters",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "apparition-witness-to-ancient-battles",
   "kind": "option",
   "group": "group-apparition",
   "nameEn": "Witness to Ancient Battles",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "theme-apparition",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -504,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "theme-wandering",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 338,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "theme-spells",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 86,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-7120",
   "kind": "feat",
   "nameEn": "Apparition Sense",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -204,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-7434",
   "kind": "feat",
   "nameEn": "Channeler's Stance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 238,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-7121",
   "kind": "feat",
   "nameEn": "Circle of Spirits",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-7122",
   "kind": "feat",
   "nameEn": "Relinquish Control",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -604,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-7123",
   "kind": "feat",
   "nameEn": "Spirit Familiar (Animist)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -414,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-4997",
   "kind": "feat",
   "nameEn": "Conceal Spell",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -414,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-7124",
   "kind": "feat",
   "nameEn": "Embodiment Of The Balance",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": 586,
   "y": 560,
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
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": 186,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-7125",
   "kind": "feat",
   "nameEn": "Grasping Spirits Spell",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -214,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-7126",
   "kind": "feat",
   "nameEn": "Spiritual Expansion Spell",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -14,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-7127",
   "kind": "feat",
   "nameEn": "Apparition's Enhancement",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-7128",
   "kind": "feat",
   "nameEn": "Channeled Protection",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7434"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7434",
   "theme": "theme-wandering",
   "x": 238,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-7129",
   "kind": "feat",
   "nameEn": "Walk the Wilds",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -14,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-7130",
   "kind": "feat",
   "nameEn": "Apparition Stabilization",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -604,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "feat-7131",
   "kind": "feat",
   "nameEn": "Blazing Spirit",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 238,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Sentinel_Vengeance_Icon.webp",
   "id": "feat-7132",
   "kind": "feat",
   "nameEn": "Grudge Strike",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 38,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-7133",
   "kind": "feat",
   "nameEn": "Medium's Awareness",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 438,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-7134",
   "kind": "feat",
   "nameEn": "Roaring Heart",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 638,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-7135",
   "kind": "feat",
   "nameEn": "Apparition's Reflection",
   "level": 8,
   "actions": "Single Action to Three Actions",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -14,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Evasive_Footwork_Icon.webp",
   "id": "feat-7136",
   "kind": "feat",
   "nameEn": "Instinctive Maneuvers",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7122"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7122",
   "theme": "theme-apparition",
   "x": -604,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-7137",
   "kind": "feat",
   "nameEn": "Spirit Walk",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7120"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7120",
   "theme": "theme-apparition",
   "x": -204,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "feat-7138",
   "kind": "feat",
   "nameEn": "Wind Seeker",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7129"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7129",
   "theme": "theme-spells",
   "x": -214,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-7139",
   "kind": "feat",
   "nameEn": "Apparition's Quickening",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -14,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-7140",
   "kind": "feat",
   "nameEn": "Fly on Shadowed Wings",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-9420",
   "kind": "feat",
   "nameEn": "Incredible Familiar (Animist)",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4717"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4717",
   "theme": "theme-spells",
   "x": 386,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-7141",
   "kind": "feat",
   "nameEn": "Apparition Cloud",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7123"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7123",
   "theme": "theme-spells",
   "x": -614,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-7142",
   "kind": "feat",
   "nameEn": "Shadows Within Shadows",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 238,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Generic_Threat_Icon.webp",
   "id": "feat-7143",
   "kind": "feat",
   "nameEn": "Whisper of Warning",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 438,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-7144",
   "kind": "feat",
   "nameEn": "Banish Falsehoods of Flesh",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -604,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-7145",
   "kind": "feat",
   "nameEn": "Cardinal Guardians",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-7146",
   "kind": "feat",
   "nameEn": "Forest's Heart",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 438,
   "y": -1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Fancy_Footwork_Icon.webp",
   "id": "feat-7147",
   "kind": "feat",
   "nameEn": "Jester's Gambol",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 38,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-7148",
   "kind": "feat",
   "nameEn": "Monstrous Inclinations",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-7149",
   "kind": "feat",
   "nameEn": "Spiritual Spellshape Stance",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-wandering",
   "theme": "theme-wandering",
   "x": 238,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "feat-7150",
   "kind": "feat",
   "nameEn": "Cycle of Souls",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "practice-liturgist"
    ]
   ],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -604,
   "y": -1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-4699",
   "kind": "feat",
   "nameEn": "Echoing Channel",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7124"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7124",
   "theme": "theme-spells",
   "x": 586,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "feat-7151",
   "kind": "feat",
   "nameEn": "Spirit's Sacrifice",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-7152",
   "kind": "feat",
   "nameEn": "Eternal Guide",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-apparition",
   "theme": "theme-apparition",
   "x": -404,
   "y": -1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-7153",
   "kind": "feat",
   "nameEn": "True Channel Spell",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": 186,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-apparition",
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
     -504,
     -190
    ],
    [
     -504,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-wandering",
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
     337.5,
     -190
    ],
    [
     337.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-spells",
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
     86,
     190
    ],
    [
     86,
     300
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7120",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -340
    ],
    [
     -304,
     -340
    ],
    [
     -304,
     -430
    ],
    [
     -204,
     -430
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7434",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -430
    ],
    [
     238,
     -430
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7121",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -430
    ],
    [
     -404,
     -430
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7122",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -430
    ],
    [
     -604,
     -430
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7123",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     430
    ],
    [
     -414,
     430
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-4997",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     520
    ],
    [
     -314,
     520
    ],
    [
     -314,
     560
    ],
    [
     -414,
     560
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7124",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     520
    ],
    [
     486,
     520
    ],
    [
     486,
     560
    ],
    [
     586,
     560
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-4717",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     560
    ],
    [
     186,
     560
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7125",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     520
    ],
    [
     -114,
     520
    ],
    [
     -114,
     560
    ],
    [
     -214,
     560
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7126",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     560
    ],
    [
     -14,
     560
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7127",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -690
    ],
    [
     -404,
     -690
    ]
   ]
  },
  {
   "from": "feat-7434",
   "to": "feat-7128",
   "kind": "req",
   "primary": true,
   "points": [
    [
     238,
     -430
    ],
    [
     138,
     -430
    ],
    [
     138,
     -690
    ],
    [
     238,
     -690
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7129",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     690
    ],
    [
     -14,
     690
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7130",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -820
    ],
    [
     -604,
     -820
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7131",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -820
    ],
    [
     238,
     -820
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7132",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -730
    ],
    [
     138,
     -730
    ],
    [
     138,
     -820
    ],
    [
     38,
     -820
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7133",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -820
    ],
    [
     438,
     -820
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7134",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -730
    ],
    [
     538,
     -730
    ],
    [
     538,
     -820
    ],
    [
     638,
     -820
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7135",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     950
    ],
    [
     -14,
     950
    ]
   ]
  },
  {
   "from": "feat-7122",
   "to": "feat-7136",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -604,
     -430
    ],
    [
     -704,
     -430
    ],
    [
     -704,
     -950
    ],
    [
     -604,
     -950
    ]
   ]
  },
  {
   "from": "feat-7120",
   "to": "feat-7137",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -204,
     -430
    ],
    [
     -104,
     -430
    ],
    [
     -104,
     -950
    ],
    [
     -204,
     -950
    ]
   ]
  },
  {
   "from": "feat-7129",
   "to": "feat-7138",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -14,
     690
    ],
    [
     -114,
     690
    ],
    [
     -114,
     950
    ],
    [
     -214,
     950
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7139",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     1080
    ],
    [
     -14,
     1080
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7140",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1080
    ],
    [
     -404,
     -1080
    ]
   ]
  },
  {
   "from": "feat-4717",
   "to": "feat-9420",
   "kind": "req",
   "primary": true,
   "points": [
    [
     186,
     560
    ],
    [
     286,
     560
    ],
    [
     286,
     1080
    ],
    [
     386,
     1080
    ]
   ]
  },
  {
   "from": "feat-7123",
   "to": "feat-7141",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -414,
     430
    ],
    [
     -514,
     430
    ],
    [
     -514,
     1210
    ],
    [
     -614,
     1210
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7142",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -1210
    ],
    [
     238,
     -1210
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7143",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -1210
    ],
    [
     438,
     -1210
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7144",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1340
    ],
    [
     -604,
     -1340
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7145",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1340
    ],
    [
     -404,
     -1340
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7146",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -1470
    ],
    [
     438,
     -1470
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7147",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -1380
    ],
    [
     138,
     -1380
    ],
    [
     138,
     -1470
    ],
    [
     38,
     -1470
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7148",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1470
    ],
    [
     -404,
     -1470
    ]
   ]
  },
  {
   "from": "theme-wandering",
   "to": "feat-7149",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     337.5,
     -300
    ],
    [
     338,
     -300
    ],
    [
     338,
     -1470
    ],
    [
     238,
     -1470
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7150",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1600
    ],
    [
     -604,
     -1600
    ]
   ]
  },
  {
   "from": "feat-7124",
   "to": "feat-4699",
   "kind": "req",
   "primary": true,
   "points": [
    [
     586,
     560
    ],
    [
     686,
     560
    ],
    [
     686,
     1600
    ],
    [
     586,
     1600
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7151",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1600
    ],
    [
     -404,
     -1600
    ]
   ]
  },
  {
   "from": "theme-apparition",
   "to": "feat-7152",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -504,
     -300
    ],
    [
     -504,
     -1730
    ],
    [
     -404,
     -1730
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-7153",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     300
    ],
    [
     86,
     1730
    ],
    [
     186,
     1730
    ]
   ]
  }
 ]
};
