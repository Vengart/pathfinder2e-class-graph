// Сгенерировано tools/build-class-aon.mjs witch — не редактируйте вручную (правьте data/witch/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "witch",
  "className": "Witch",
  "classGen": "ведьмы",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=38",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T14:55:48.814Z",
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
    "id": "group-patron",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs witch",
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
   "minX": -691,
   "maxX": 691,
   "minY": -1430,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -650,
     "maxX": 650,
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
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -671,
     "maxX": 671,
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
   "image": "wizard/Class_Warlock_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Witch",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-patron",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Cone_of_Cold_Icon.webp",
   "id": "patron-baba-yaga",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Baba Yaga",
   "level": 1,
   "rarity": "rare",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "patron-choir-politic",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Choir Politic",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "patron-cobyslarni",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Cobyslarni",
   "level": 1,
   "rarity": "rare",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "patron-devourer-of-decay",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Devourer of Decay",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "patron-faiths-flamekeeper",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Faith's Flamekeeper",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "patron-mosquito-witch",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Mosquito Witch",
   "level": 1,
   "rarity": "rare",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "patron-paradox-of-opposites",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Paradox of Opposites",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "divine"
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "patron-ripple-in-the-deep",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Ripple in the Deep",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "patron-silence-in-snow",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Silence in Snow",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "patron-spinner-of-threads",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Spinner of Threads",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "patron-starless-shadow",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Starless Shadow",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "patron-the-inscribed-one",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "The Inscribed One",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "arcane"
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "patron-the-resentment",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "The Resentment",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "patron-the-unseen-broker",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "The Unseen Broker",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "occult"
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "patron-whisper-of-wings",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Whisper of Wings",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "patron-wilding-steward",
   "kind": "option",
   "group": "group-patron",
   "nameEn": "Wilding Steward",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tradition": "primal"
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "theme-familiar",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -250,
   "y": -300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "theme-hex",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -471,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "theme-lesson",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 19,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "theme-craft",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -24,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "theme-armaments",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 271,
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
   "x": 450,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Tashas_Hideous_Laughter_Icon.webp",
   "id": "feat-4992",
   "kind": "feat",
   "nameEn": "Cackle",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -371,
   "y": 430,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-4993",
   "kind": "feat",
   "nameEn": "Cauldron",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": -124,
   "y": 430,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-4994",
   "kind": "feat",
   "nameEn": "Counterspell",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 550,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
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
   "x": 150,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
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
   "x": 350,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-4995",
   "kind": "feat",
   "nameEn": "Witch's Armaments",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-armaments",
   "theme": "theme-armaments",
   "x": 371,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-1564",
   "kind": "feat",
   "nameEn": "Wortwitch",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": -81,
   "y": -430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-4996",
   "kind": "feat",
   "nameEn": "Basic Lesson",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": 119,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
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
   "x": 350,
   "y": -560,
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
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 550,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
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
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -550,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Speak_with_Animals.webp",
   "id": "feat-4998",
   "kind": "feat",
   "nameEn": "Familiar's Language",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -150,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-5412",
   "kind": "feat",
   "nameEn": "Scatter Swarm",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -350,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "feat-1572",
   "kind": "feat",
   "nameEn": "Improved Familiar (Witch)",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -350,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-5413",
   "kind": "feat",
   "nameEn": "Portents of the Haruspex",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": 119,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "feat-4999",
   "kind": "feat",
   "nameEn": "Rites of Convocation",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": -81,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shocking_Grasp_Icon.webp",
   "id": "feat-5000",
   "kind": "feat",
   "nameEn": "Sympathetic Strike",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 371,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-2689",
   "kind": "feat",
   "nameEn": "Syu Tak-Nwa's Skillful Tresses",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 571,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Cloud_of_Daggers_Icon.webp",
   "id": "feat-5001",
   "kind": "feat",
   "nameEn": "Ceremonial Knife",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 76,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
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
   "x": 350,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-3633",
   "kind": "feat",
   "nameEn": "Divine Emissary",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -150,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-5002",
   "kind": "feat",
   "nameEn": "Greater Lesson",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": 119,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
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
   "x": 550,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strands_Icon.webp",
   "id": "feat-2690",
   "kind": "feat",
   "nameEn": "Syu Tak-Nwa's Deadly Hair",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 571,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Strike_Icon.webp",
   "id": "feat-5414",
   "kind": "feat",
   "nameEn": "Wild Witch's Armaments",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 371,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-5003",
   "kind": "feat",
   "nameEn": "Witch's Charge",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -350,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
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
   "x": 350,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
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
   "x": 550,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-5004",
   "kind": "feat",
   "nameEn": "Incredible Familiar",
   "level": 8,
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
   "theme": "theme-familiar",
   "x": -550,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-5005",
   "kind": "feat",
   "nameEn": "Murksight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": -124,
   "y": 950,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-5006",
   "kind": "feat",
   "nameEn": "Spirit Familiar (Witch)",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "patron-baba-yaga",
     "patron-choir-politic",
     "patron-cobyslarni",
     "patron-faiths-flamekeeper",
     "patron-paradox-of-opposites",
     "patron-spinner-of-threads",
     "patron-starless-shadow",
     "patron-the-resentment",
     "patron-the-unseen-broker"
    ]
   ],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -150,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-5007",
   "kind": "feat",
   "nameEn": "Stitched Familiar",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "patron-devourer-of-decay",
     "patron-mosquito-witch",
     "patron-ripple-in-the-deep",
     "patron-silence-in-snow",
     "patron-the-inscribed-one",
     "patron-whisper-of-wings",
     "patron-wilding-steward"
    ]
   ],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -350,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-2691",
   "kind": "feat",
   "nameEn": "Syu Tak-Nwa's Hexed Locks",
   "level": 8,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 571,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Sickness_Icon.webp",
   "id": "feat-5008",
   "kind": "feat",
   "nameEn": "Witch’s Bottle",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4993"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4993",
   "theme": "theme-craft",
   "x": -324,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Cloudkill_Icon.webp",
   "id": "feat-5009",
   "kind": "feat",
   "nameEn": "Double, Double",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4993"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4993",
   "theme": "theme-craft",
   "x": -124,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-5010",
   "kind": "feat",
   "nameEn": "Major Lesson",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": -81,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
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
   "x": 550,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-5011",
   "kind": "feat",
   "nameEn": "Witch's Communion",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5003"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5003",
   "theme": "theme-familiar",
   "x": -350,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-5012",
   "kind": "feat",
   "nameEn": "Coven Spell",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -371,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-1582",
   "kind": "feat",
   "nameEn": "Familiar's Eyes",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -150,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-5013",
   "kind": "feat",
   "nameEn": "Hex Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -571,
   "y": 1210,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-5014",
   "kind": "feat",
   "nameEn": "Witch’s Broom",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": -124,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-5015",
   "kind": "feat",
   "nameEn": "Patron’s Presence",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -571,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Deflect_Missiles_Redirect_Icon.webp",
   "id": "feat-5016",
   "kind": "feat",
   "nameEn": "Reflect Spell",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4994"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4994",
   "theme": "theme-spellshape",
   "x": 550,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-5017",
   "kind": "feat",
   "nameEn": "Rites of Transfiguration",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lesson",
   "theme": "theme-lesson",
   "x": -81,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/War_Caster_Concentration_Icon.webp",
   "id": "feat-4629",
   "kind": "feat",
   "nameEn": "Effortless Concentration",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -371,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-5018",
   "kind": "feat",
   "nameEn": "Siphon Power",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -571,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Phantasmal_Killer_Icon.webp",
   "id": "feat-5019",
   "kind": "feat",
   "nameEn": "Patron’s Claim",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -571,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-5020",
   "kind": "feat",
   "nameEn": "Split Hex",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -371,
   "y": 1600,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "feat-2746",
   "kind": "feat",
   "nameEn": "Demon's Hair",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4995"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4995",
   "theme": "theme-armaments",
   "x": 371,
   "y": 1730,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-5021",
   "kind": "feat",
   "nameEn": "Hex Master",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -371,
   "y": 1730,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Circle_of_Death_Icon.webp",
   "id": "feat-5022",
   "kind": "feat",
   "nameEn": "Patron's Truth",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-hex",
   "theme": "theme-hex",
   "x": -571,
   "y": 1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-5023",
   "kind": "feat",
   "nameEn": "Witch's Hut",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 76,
   "y": 1730,
   "captionSide": "below",
   "captionW": 116
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-familiar",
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
     -250,
     -190
    ],
    [
     -250,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-hex",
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
     -471,
     190
    ],
    [
     -471,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-lesson",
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
     19,
     -190
    ],
    [
     19,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-craft",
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
     -24.5,
     190
    ],
    [
     -24.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-armaments",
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
     270.5,
     190
    ],
    [
     270.5,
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
     450,
     -190
    ],
    [
     450,
     -300
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-4992",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     430
    ],
    [
     -371,
     430
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-4993",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -24.5,
     300
    ],
    [
     -24,
     300
    ],
    [
     -24,
     430
    ],
    [
     -124,
     430
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4994",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     450,
     -300
    ],
    [
     450,
     -430
    ],
    [
     550,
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
     450,
     -300
    ],
    [
     450,
     -340
    ],
    [
     250,
     -340
    ],
    [
     250,
     -430
    ],
    [
     150,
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
     450,
     -300
    ],
    [
     450,
     -430
    ],
    [
     350,
     -430
    ]
   ]
  },
  {
   "from": "theme-armaments",
   "to": "feat-4995",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     270.5,
     300
    ],
    [
     271,
     300
    ],
    [
     271,
     430
    ],
    [
     371,
     430
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-1564",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -430
    ],
    [
     -81,
     -430
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-4996",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -560
    ],
    [
     119,
     -560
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
     450,
     -300
    ],
    [
     450,
     -560
    ],
    [
     350,
     -560
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4997",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     450,
     -300
    ],
    [
     450,
     -560
    ],
    [
     550,
     -560
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-4717",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -470
    ],
    [
     -450,
     -470
    ],
    [
     -450,
     -560
    ],
    [
     -550,
     -560
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-4998",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -560
    ],
    [
     -150,
     -560
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-5412",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -560
    ],
    [
     -350,
     -560
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-1572",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -690
    ],
    [
     -350,
     -690
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-5413",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -690
    ],
    [
     119,
     -690
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-4999",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -690
    ],
    [
     -81,
     -690
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-5000",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     690
    ],
    [
     371,
     690
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-2689",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     690
    ],
    [
     571,
     690
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5001",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -24.5,
     300
    ],
    [
     -24,
     300
    ],
    [
     -24,
     820
    ],
    [
     76,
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
     450,
     -300
    ],
    [
     450,
     -820
    ],
    [
     350,
     -820
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-3633",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -820
    ],
    [
     -150,
     -820
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-5002",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -820
    ],
    [
     119,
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
     450,
     -300
    ],
    [
     450,
     -820
    ],
    [
     550,
     -820
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-2690",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     820
    ],
    [
     571,
     820
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-5414",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     820
    ],
    [
     371,
     820
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-5003",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -820
    ],
    [
     -350,
     -820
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
     450,
     -300
    ],
    [
     450,
     -950
    ],
    [
     350,
     -950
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
     450,
     -300
    ],
    [
     450,
     -950
    ],
    [
     550,
     -950
    ]
   ]
  },
  {
   "from": "feat-4717",
   "to": "feat-5004",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -550,
     -560
    ],
    [
     -650,
     -560
    ],
    [
     -650,
     -950
    ],
    [
     -550,
     -950
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5005",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -24.5,
     300
    ],
    [
     -24,
     300
    ],
    [
     -24,
     950
    ],
    [
     -124,
     950
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-5006",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -950
    ],
    [
     -150,
     -950
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-5007",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -950
    ],
    [
     -350,
     -950
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-2691",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     950
    ],
    [
     571,
     950
    ]
   ]
  },
  {
   "from": "feat-4993",
   "to": "feat-5008",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -124,
     430
    ],
    [
     -224,
     430
    ],
    [
     -224,
     950
    ],
    [
     -324,
     950
    ]
   ]
  },
  {
   "from": "feat-4993",
   "to": "feat-5009",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -124,
     430
    ],
    [
     -224,
     430
    ],
    [
     -224,
     1080
    ],
    [
     -124,
     1080
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-5010",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -1080
    ],
    [
     -81,
     -1080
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
     450,
     -300
    ],
    [
     450,
     -1080
    ],
    [
     550,
     -1080
    ]
   ]
  },
  {
   "from": "feat-5003",
   "to": "feat-5011",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -350,
     -820
    ],
    [
     -450,
     -820
    ],
    [
     -450,
     -1080
    ],
    [
     -350,
     -1080
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5012",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1210
    ],
    [
     -371,
     1210
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-1582",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -250,
     -300
    ],
    [
     -250,
     -1210
    ],
    [
     -150,
     -1210
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5013",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1210
    ],
    [
     -571,
     1210
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5014",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -24.5,
     300
    ],
    [
     -24,
     300
    ],
    [
     -24,
     1210
    ],
    [
     -124,
     1210
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5015",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1340
    ],
    [
     -571,
     1340
    ]
   ]
  },
  {
   "from": "feat-4994",
   "to": "feat-5016",
   "kind": "req",
   "primary": true,
   "points": [
    [
     550,
     -430
    ],
    [
     650,
     -430
    ],
    [
     650,
     -1340
    ],
    [
     550,
     -1340
    ]
   ]
  },
  {
   "from": "theme-lesson",
   "to": "feat-5017",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     19,
     -300
    ],
    [
     19,
     -1340
    ],
    [
     -81,
     -1340
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-4629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1470
    ],
    [
     -371,
     1470
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5018",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1470
    ],
    [
     -571,
     1470
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5019",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1600
    ],
    [
     -571,
     1600
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5020",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1600
    ],
    [
     -371,
     1600
    ]
   ]
  },
  {
   "from": "feat-4995",
   "to": "feat-2746",
   "kind": "req",
   "primary": true,
   "points": [
    [
     371,
     430
    ],
    [
     471,
     430
    ],
    [
     471,
     1730
    ],
    [
     371,
     1730
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5021",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1730
    ],
    [
     -371,
     1730
    ]
   ]
  },
  {
   "from": "theme-hex",
   "to": "feat-5022",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -471,
     300
    ],
    [
     -471,
     1730
    ],
    [
     -571,
     1730
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5023",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -24.5,
     300
    ],
    [
     -24,
     300
    ],
    [
     -24,
     1730
    ],
    [
     76,
     1730
    ]
   ]
  }
 ]
};
