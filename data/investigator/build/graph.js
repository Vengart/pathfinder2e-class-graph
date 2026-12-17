// Сгенерировано tools/build-class-aon.mjs investigator — не редактируйте вручную (правьте data/investigator/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "investigator",
  "className": "Investigator",
  "classGen": "сыщика",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=59",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T15:35:33.246Z",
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
    "id": "group-method",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs investigator",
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
   "minX": -753,
   "maxX": 735,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -693,
     "maxX": 692,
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
     "minX": -733,
     "maxX": 715,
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
   "image": "wizard/Class_Rogue_Arcane_Trickster_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Investigator",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-method",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "method-alchemical-sciences",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Alchemical Sciences",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "method-empiricism",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Empiricism",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "method-esoterica",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Esoterica",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "archetype": "Palatine Detectives"
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "method-forensic-medicine",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Forensic Medicine",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "method-interrogation",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Interrogation",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Generic_Tactical_Icon.webp",
   "id": "theme-stratagem",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 292,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "theme-case",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -493,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "theme-research",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -333,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Ray_of_Sickness_Icon.webp",
   "id": "theme-method",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 315,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "theme-greenwatch",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -184,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/True_Strike_Icon.webp",
   "id": "feat-5934",
   "kind": "feat",
   "nameEn": "Eliminate Red Herrings",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-5935",
   "kind": "feat",
   "nameEn": "Flexible Studies",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -233,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-5936",
   "kind": "feat",
   "nameEn": "Known Weaknesses",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": 167,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Trip_Attack_Melee_Icon.webp",
   "id": "feat-5937",
   "kind": "feat",
   "nameEn": "Takedown Expert",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-5938",
   "kind": "feat",
   "nameEn": "That's Odd",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "grantedBy": [
    "method-empiricism"
   ],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -593,
   "y": -430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Sentinel_Snare_Icon.webp",
   "id": "feat-4919",
   "kind": "feat",
   "nameEn": "Trap Finder",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -633,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-5240",
   "kind": "feat",
   "nameEn": "Undead Spotter",
   "level": 1,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -33,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-5939",
   "kind": "feat",
   "nameEn": "Underworld Investigator",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -433,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shove_Icon.webp",
   "id": "feat-5940",
   "kind": "feat",
   "nameEn": "Athletic Strategist",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 392,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Precision_Attack_Icon.webp",
   "id": "feat-5941",
   "kind": "feat",
   "nameEn": "Certain Strategem",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": -8,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-5942",
   "kind": "feat",
   "nameEn": "Exploit Blunder",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-5943",
   "kind": "feat",
   "nameEn": "Person of Interest",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "feat-9007",
   "kind": "feat",
   "nameEn": "Personalized Poisoning",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "method-alchemical-sciences"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 215,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-5944",
   "kind": "feat",
   "nameEn": "Shared Stratagem",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 592,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-5945",
   "kind": "feat",
   "nameEn": "Solid Lead",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -593,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-5946",
   "kind": "feat",
   "nameEn": "Alchemical Discoveries",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-alchemical-sciences"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 615,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-5947",
   "kind": "feat",
   "nameEn": "Detective's Readiness",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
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
   "x": -84,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Eyebite_Panicked_Icon.webp",
   "id": "feat-5948",
   "kind": "feat",
   "nameEn": "Lie Detector",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-empiricism",
     "method-interrogation"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 215,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "feat-5949",
   "kind": "feat",
   "nameEn": "Ongoing Investigation",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-5950",
   "kind": "feat",
   "nameEn": "Scalpel's Point",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-forensic-medicine"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 15,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-5951",
   "kind": "feat",
   "nameEn": "Strategic Assessment",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 392,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-5241",
   "kind": "feat",
   "nameEn": "Strategic Repose",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 415,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-5952",
   "kind": "feat",
   "nameEn": "Connect the Dots",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sneak_Attack_Melee_Icon.webp",
   "id": "feat-9008",
   "kind": "feat",
   "nameEn": "Deadly Casework",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 215,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Counterspell_Icon.webp",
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
   "x": 116,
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
   "x": -84,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Knock_Icon.webp",
   "id": "feat-5953",
   "kind": "feat",
   "nameEn": "Predictive Purchase",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -233,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-5242",
   "kind": "feat",
   "nameEn": "Read the Dust",
   "level": 6,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -593,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-5954",
   "kind": "feat",
   "nameEn": "Thorough Research",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -433,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Darkvision_spell_Icon.webp",
   "id": "feat-4809",
   "kind": "feat",
   "nameEn": "Blind-Fight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -233,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-5955",
   "kind": "feat",
   "nameEn": "Clue Them All In",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -593,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Defensive_Duellist_Icon.webp",
   "id": "feat-5956",
   "kind": "feat",
   "nameEn": "Defensive Stratagem",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 392,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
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
   "x": -84,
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
   "x": 116,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-5957",
   "kind": "feat",
   "nameEn": "Whodunnit?",
   "level": 8,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Light_Icon.webp",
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
   "x": 116,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Friends_Icon.webp",
   "id": "feat-5958",
   "kind": "feat",
   "nameEn": "Just One More Thing",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -593,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "feat-5959",
   "kind": "feat",
   "nameEn": "Ongoing Strategy",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 392,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-5960",
   "kind": "feat",
   "nameEn": "Suspect of Opportunity",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5943"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5943",
   "theme": "theme-case",
   "x": -393,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Seeming_Icon.webp",
   "id": "feat-5961",
   "kind": "feat",
   "nameEn": "Empiricist's Eye",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-empiricism"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 615,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-5962",
   "kind": "feat",
   "nameEn": "Foresee Danger",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-5963",
   "kind": "feat",
   "nameEn": "Just As Planned",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 392,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-5964",
   "kind": "feat",
   "nameEn": "Make 'em Sweat",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-interrogation"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 15,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-5965",
   "kind": "feat",
   "nameEn": "Reason Rapidly",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 592,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-5966",
   "kind": "feat",
   "nameEn": "Share Tincture",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-alchemical-sciences"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 415,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Shocking_Grasp_Icon.webp",
   "id": "feat-5967",
   "kind": "feat",
   "nameEn": "Surgical Shock",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-forensic-medicine"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 215,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-9012",
   "kind": "feat",
   "nameEn": "Forensic Countermeasures",
   "level": 14,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "method-empiricism"
    ]
   ],
   "forbids": [],
   "parentId": "theme-method",
   "theme": "theme-method",
   "x": 215,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-5968",
   "kind": "feat",
   "nameEn": "Plot the Future",
   "level": 14,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-4898",
   "kind": "feat",
   "nameEn": "Sense the Unseen",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -433,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-5969",
   "kind": "feat",
   "nameEn": "Strategic Bypass",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-5970",
   "kind": "feat",
   "nameEn": "Didactic Strike",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5944"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5944",
   "theme": "theme-stratagem",
   "x": 592,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-5971",
   "kind": "feat",
   "nameEn": "Implausible Purchase",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5953"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5953",
   "theme": "theme-research",
   "x": -233,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Illusory_Self_Icon.webp",
   "id": "feat-4984",
   "kind": "feat",
   "nameEn": "Reconstruct The Scene",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-9014",
   "kind": "feat",
   "nameEn": "Deduce Habits",
   "level": 18,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-5968"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5968",
   "theme": "theme-case",
   "x": -393,
   "y": -1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-5972",
   "kind": "feat",
   "nameEn": "Lead Investigator",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5955"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5955",
   "theme": "theme-case",
   "x": -593,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "feat-5973",
   "kind": "feat",
   "nameEn": "Trickster's Ace",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stratagem",
   "theme": "theme-stratagem",
   "x": 192,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "feat-2744",
   "kind": "feat",
   "nameEn": "All the Time in the World",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-research",
   "theme": "theme-research",
   "x": -233,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "feat-5974",
   "kind": "feat",
   "nameEn": "Everyone's a Suspect",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-case",
   "theme": "theme-case",
   "x": -393,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-5975",
   "kind": "feat",
   "nameEn": "Just the Facts",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5954"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5954",
   "theme": "theme-research",
   "x": -433,
   "y": 1730,
   "captionSide": "below",
   "captionW": 147
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-stratagem",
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
     292,
     -190
    ],
    [
     292,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-case",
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
     -493,
     -190
    ],
    [
     -493,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-research",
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
     -333,
     190
    ],
    [
     -333,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-method",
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
     315,
     190
    ],
    [
     315,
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
     -184,
     -190
    ],
    [
     -184,
     -300
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5934",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -430
    ],
    [
     -393,
     -430
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5935",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     430
    ],
    [
     -233,
     430
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5936",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     390
    ],
    [
     67,
     390
    ],
    [
     67,
     430
    ],
    [
     167,
     430
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5937",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -430
    ],
    [
     192,
     -430
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5938",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -430
    ],
    [
     -593,
     -430
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-4919",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     390
    ],
    [
     -533,
     390
    ],
    [
     -533,
     430
    ],
    [
     -633,
     430
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5240",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     390
    ],
    [
     -133,
     390
    ],
    [
     -133,
     430
    ],
    [
     -33,
     430
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5939",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     430
    ],
    [
     -433,
     430
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5940",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -560
    ],
    [
     392,
     -560
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5941",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -470
    ],
    [
     92,
     -470
    ],
    [
     92,
     -560
    ],
    [
     -8,
     -560
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5942",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -560
    ],
    [
     192,
     -560
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5943",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -560
    ],
    [
     -393,
     -560
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-9007",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     560
    ],
    [
     215,
     560
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5944",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -470
    ],
    [
     492,
     -470
    ],
    [
     492,
     -560
    ],
    [
     592,
     -560
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5945",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -560
    ],
    [
     -593,
     -560
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5946",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     650
    ],
    [
     515,
     650
    ],
    [
     515,
     690
    ],
    [
     615,
     690
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5947",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -690
    ],
    [
     192,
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
     -184,
     -300
    ],
    [
     -184,
     -690
    ],
    [
     -84,
     -690
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5948",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     690
    ],
    [
     215,
     690
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5949",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -690
    ],
    [
     -393,
     -690
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5950",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     650
    ],
    [
     115,
     650
    ],
    [
     115,
     690
    ],
    [
     15,
     690
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5951",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -690
    ],
    [
     392,
     -690
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5241",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     690
    ],
    [
     415,
     690
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5952",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -820
    ],
    [
     -393,
     -820
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-9008",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     820
    ],
    [
     215,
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
     -84,
     -690
    ],
    [
     16,
     -690
    ],
    [
     16,
     -820
    ],
    [
     116,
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
     -84,
     -690
    ],
    [
     16,
     -690
    ],
    [
     16,
     -820
    ],
    [
     -84,
     -820
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5953",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     820
    ],
    [
     -233,
     820
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5242",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -820
    ],
    [
     -593,
     -820
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-5954",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     820
    ],
    [
     -433,
     820
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-4809",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     950
    ],
    [
     -233,
     950
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5955",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -950
    ],
    [
     -593,
     -950
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5956",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -950
    ],
    [
     392,
     -950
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
     -184,
     -300
    ],
    [
     -184,
     -950
    ],
    [
     -84,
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
     -184,
     -300
    ],
    [
     -184,
     -860
    ],
    [
     16,
     -860
    ],
    [
     16,
     -950
    ],
    [
     116,
     -950
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5957",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -950
    ],
    [
     -393,
     -950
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
     116,
     -820
    ],
    [
     216,
     -820
    ],
    [
     216,
     -1080
    ],
    [
     116,
     -1080
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5958",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -1080
    ],
    [
     -593,
     -1080
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5959",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1080
    ],
    [
     392,
     -1080
    ]
   ]
  },
  {
   "from": "feat-5943",
   "to": "feat-5960",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -393,
     -560
    ],
    [
     -293,
     -560
    ],
    [
     -293,
     -1080
    ],
    [
     -393,
     -1080
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5961",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     1170
    ],
    [
     515,
     1170
    ],
    [
     515,
     1210
    ],
    [
     615,
     1210
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5962",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1210
    ],
    [
     192,
     -1210
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5963",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1210
    ],
    [
     392,
     -1210
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5964",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     1170
    ],
    [
     115,
     1170
    ],
    [
     115,
     1210
    ],
    [
     15,
     1210
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5965",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1120
    ],
    [
     492,
     -1120
    ],
    [
     492,
     -1210
    ],
    [
     592,
     -1210
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5966",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     1210
    ],
    [
     415,
     1210
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-5967",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     1210
    ],
    [
     215,
     1210
    ]
   ]
  },
  {
   "from": "theme-method",
   "to": "feat-9012",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     315,
     300
    ],
    [
     315,
     1340
    ],
    [
     215,
     1340
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5968",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -1340
    ],
    [
     -393,
     -1340
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-4898",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     1340
    ],
    [
     -433,
     1340
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5969",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1340
    ],
    [
     192,
     -1340
    ]
   ]
  },
  {
   "from": "feat-5944",
   "to": "feat-5970",
   "kind": "req",
   "primary": true,
   "points": [
    [
     592,
     -560
    ],
    [
     692,
     -560
    ],
    [
     692,
     -1470
    ],
    [
     592,
     -1470
    ]
   ]
  },
  {
   "from": "feat-5953",
   "to": "feat-5971",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -233,
     820
    ],
    [
     -133,
     820
    ],
    [
     -133,
     1470
    ],
    [
     -233,
     1470
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-4984",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -1470
    ],
    [
     -393,
     -1470
    ]
   ]
  },
  {
   "from": "feat-5968",
   "to": "feat-9014",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -393,
     -1340
    ],
    [
     -293,
     -1340
    ],
    [
     -293,
     -1600
    ],
    [
     -393,
     -1600
    ]
   ]
  },
  {
   "from": "feat-5955",
   "to": "feat-5972",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -593,
     -950
    ],
    [
     -693,
     -950
    ],
    [
     -693,
     -1600
    ],
    [
     -593,
     -1600
    ]
   ]
  },
  {
   "from": "theme-stratagem",
   "to": "feat-5973",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     292,
     -300
    ],
    [
     292,
     -1600
    ],
    [
     192,
     -1600
    ]
   ]
  },
  {
   "from": "theme-research",
   "to": "feat-2744",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -333,
     300
    ],
    [
     -333,
     1730
    ],
    [
     -233,
     1730
    ]
   ]
  },
  {
   "from": "theme-case",
   "to": "feat-5974",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -493,
     -300
    ],
    [
     -493,
     -1730
    ],
    [
     -393,
     -1730
    ]
   ]
  },
  {
   "from": "feat-5954",
   "to": "feat-5975",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -433,
     820
    ],
    [
     -533,
     820
    ],
    [
     -533,
     1730
    ],
    [
     -433,
     1730
    ]
   ]
  }
 ]
};
