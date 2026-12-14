// Сгенерировано tools/build-class-aon.mjs bard — не редактируйте вручную (правьте data/bard/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "bard",
  "className": "Bard",
  "classGen": "барда",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=32",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T15:04:14.170Z",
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
    "id": "group-muse",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs bard",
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
   "minX": -889,
   "maxX": 917,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -869,
     "maxX": 897,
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
     "minX": -858,
     "maxX": 886,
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
   "image": "wizard/Class_Bard_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Bard",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-muse",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "muse-enigma",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Enigma",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "muse-maestro",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Maestro",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "muse-polymath",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Polymath",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Tashas_Hideous_Laughter_Icon.webp",
   "id": "muse-trickster",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Trickster",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bladesong_Icon.webp",
   "id": "muse-warrior",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Warrior",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Speak_with_Animals.webp",
   "id": "muse-zoophonia",
   "kind": "option",
   "group": "group-muse",
   "nameEn": "Zoophonia",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "theme-composition",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 238,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "theme-enigma",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 221,
   "y": -300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "theme-maestro",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -210,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "theme-polymath",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 697,
   "y": -300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "theme-warrior",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -669,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "theme-zoophonia",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 686,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "theme-trickster",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -658,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "theme-spellshape",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -221,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
   "id": "feat-9562",
   "kind": "feat",
   "nameEn": "Bamboozling Performance",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-trickster"
   ],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -558,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-4573",
   "kind": "feat",
   "nameEn": "Bardic Lore",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-enigma"
   ],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "feat-4574",
   "kind": "feat",
   "nameEn": "Hymn of Healing",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-4575",
   "kind": "feat",
   "nameEn": "Lingering Composition",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-maestro"
   ],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shadow_Blade_Icon.webp",
   "id": "feat-4576",
   "kind": "feat",
   "nameEn": "Martial Performance",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-warrior"
   ],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -769,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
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
   "x": -121,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Instinctive_Charm_Icon.webp",
   "id": "feat-4578",
   "kind": "feat",
   "nameEn": "Versatile Performance",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-polymath"
   ],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 597,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-4579",
   "kind": "feat",
   "nameEn": "Well-Versed",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 321,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "feat-5415",
   "kind": "feat",
   "nameEn": "Zoophonic Communication",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "grantedBy": [
    "muse-zoophonia"
   ],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 586,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-5416",
   "kind": "feat",
   "nameEn": "Bestial Snarling",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 786,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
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
   "x": -121,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-4581",
   "kind": "feat",
   "nameEn": "Directed Audience",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-9563",
   "kind": "feat",
   "nameEn": "Double Take",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -558,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
   "id": "feat-4582",
   "kind": "feat",
   "nameEn": "Emotional Push",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -758,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Focused_Conjuration_Icon.webp",
   "id": "feat-4583",
   "kind": "feat",
   "nameEn": "Esoteric Polymath",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 597,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-4584",
   "kind": "feat",
   "nameEn": "Loremaster's Etude",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-4585",
   "kind": "feat",
   "nameEn": "Multifarious Muse",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 797,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-3624",
   "kind": "feat",
   "nameEn": "Reliable Squire",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -569,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-4586",
   "kind": "feat",
   "nameEn": "Song of Strength",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -769,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-4587",
   "kind": "feat",
   "nameEn": "Uplifting Overture",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -110,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-4588",
   "kind": "feat",
   "nameEn": "Combat Reading",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-4589",
   "kind": "feat",
   "nameEn": "Courageous Advance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -569,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-4590",
   "kind": "feat",
   "nameEn": "In Tune",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 690,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "monk/Indomitable_Icon.webp",
   "id": "feat-3629",
   "kind": "feat",
   "nameEn": "Inspiring Resilience",
   "level": 4,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -369,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fancy_Footwork_Icon.webp",
   "id": "feat-4044",
   "kind": "feat",
   "nameEn": "Masquerade of Seasons Stance",
   "level": 4,
   "actions": "1",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -758,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "feat-4591",
   "kind": "feat",
   "nameEn": "Melodious Spell",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -110,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Illusory_Self_Icon.webp",
   "id": "feat-9564",
   "kind": "feat",
   "nameEn": "Misdirecting Composition",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -558,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-4592",
   "kind": "feat",
   "nameEn": "Rallying Anthem",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -769,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "feat-4593",
   "kind": "feat",
   "nameEn": "Ritual Researcher",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 321,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-4594",
   "kind": "feat",
   "nameEn": "Triple Time",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-4595",
   "kind": "feat",
   "nameEn": "Versatile Signature",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 797,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-5417",
   "kind": "feat",
   "nameEn": "Zoophonic Composition",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 786,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-4596",
   "kind": "feat",
   "nameEn": "Assured Knowledge",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "feat-4597",
   "kind": "feat",
   "nameEn": "Defensive Coordination",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4592"
    ],
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4592",
   "theme": "theme-warrior",
   "x": -769,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-4598",
   "kind": "feat",
   "nameEn": "Dirge of Doom",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-4599",
   "kind": "feat",
   "nameEn": "Educate Allies",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4579"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4579",
   "theme": "theme-enigma",
   "x": 321,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-4600",
   "kind": "feat",
   "nameEn": "Harmonize",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Evasive_Footwork_Icon.webp",
   "id": "feat-4045",
   "kind": "feat",
   "nameEn": "Pirouette",
   "level": 6,
   "actions": "5",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4044"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4044",
   "theme": "theme-trickster",
   "x": -758,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "feat-4601",
   "kind": "feat",
   "nameEn": "Song of Marching",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 820,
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
   "x": -121,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-4603",
   "kind": "feat",
   "nameEn": "Accompany",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -110,
   "y": 950,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-4604",
   "kind": "feat",
   "nameEn": "Call and Response",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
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
   "x": -121,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Entangle_Icon.webp",
   "id": "feat-5418",
   "kind": "feat",
   "nameEn": "Ears of the Forest",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 786,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Exceptional_Training_Icon.webp",
   "id": "feat-4605",
   "kind": "feat",
   "nameEn": "Eclectic Skill",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 597,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-9565",
   "kind": "feat",
   "nameEn": "Faceless Trickster",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -558,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-4606",
   "kind": "feat",
   "nameEn": "Fortissimo Composition",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": 90,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Panache_Icon.webp",
   "id": "feat-4046",
   "kind": "feat",
   "nameEn": "Grand Dance",
   "level": 8,
   "actions": "2",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4044"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4044",
   "theme": "theme-trickster",
   "x": -758,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Blur_Icon.webp",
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
   "x": -321,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-4607",
   "kind": "feat",
   "nameEn": "Know-It-All",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-4608",
   "kind": "feat",
   "nameEn": "Reflexive Courage",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -769,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "feat-5419",
   "kind": "feat",
   "nameEn": "Songbird's Call",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 586,
   "y": 950,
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
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 321,
   "y": -950,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4610",
   "kind": "feat",
   "nameEn": "Annotate Composition",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4611",
   "kind": "feat",
   "nameEn": "Courageous Assault",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -569,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-4612",
   "kind": "feat",
   "nameEn": "House of Imaginary Walls",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 538,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "feat-9566",
   "kind": "feat",
   "nameEn": "Just A Flesh Wound",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -558,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-4613",
   "kind": "feat",
   "nameEn": "Ode to Ouroboros",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expeditious_Retreat_Icon.webp",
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
   "x": -321,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-4615",
   "kind": "feat",
   "nameEn": "Symphony of the Unfettered Heart",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": -62,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "feat-9567",
   "kind": "feat",
   "nameEn": "Theatrical Throwdown",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -758,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Improved_Minor_Illusion_Icon.webp",
   "id": "feat-4616",
   "kind": "feat",
   "nameEn": "Unusual Composition",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 797,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "feat-5420",
   "kind": "feat",
   "nameEn": "Chorus Companion",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 586,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-4617",
   "kind": "feat",
   "nameEn": "Eclectic Polymath",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4583"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4583",
   "theme": "theme-polymath",
   "x": 597,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Seeming_Icon.webp",
   "id": "feat-4618",
   "kind": "feat",
   "nameEn": "Enigma's Knowledge",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4596"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4596",
   "theme": "theme-enigma",
   "x": 121,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-4619",
   "kind": "feat",
   "nameEn": "Inspirational Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-4620",
   "kind": "feat",
   "nameEn": "Reverberate",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": -62,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-4621",
   "kind": "feat",
   "nameEn": "Shared Assault",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4611"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4611",
   "theme": "theme-warrior",
   "x": -569,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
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
   "theme": "theme-enigma",
   "x": 321,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-926",
   "kind": "feat",
   "nameEn": "Silver's Refrain",
   "level": 12,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-4622",
   "kind": "feat",
   "nameEn": "Allegro",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 1340,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-4623",
   "kind": "feat",
   "nameEn": "Earworm",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": -62,
   "y": 1340,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-9568",
   "kind": "feat",
   "nameEn": "Infectious Joke",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -758,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Conjure_Barrage.webp",
   "id": "feat-5421",
   "kind": "feat",
   "nameEn": "Musical Summons",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 786,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Calm_Emotions.webp",
   "id": "feat-4624",
   "kind": "feat",
   "nameEn": "Soothing Ballad",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-4625",
   "kind": "feat",
   "nameEn": "Triumphant Inspiration",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-warrior"
    ]
   ],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -769,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-4626",
   "kind": "feat",
   "nameEn": "True Hypercognition",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-4627",
   "kind": "feat",
   "nameEn": "Vigorous Anthem",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -569,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-4628",
   "kind": "feat",
   "nameEn": "Courageous Onslaught",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4589"
    ],
    [
     "feat-4611"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4611",
   "theme": "theme-warrior",
   "x": -369,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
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
   "x": -121,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "feat-4630",
   "kind": "feat",
   "nameEn": "Resounding Finale",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-4631",
   "kind": "feat",
   "nameEn": "Studious Capacity",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Phantasmal_Killer_Icon.webp",
   "id": "feat-4632",
   "kind": "feat",
   "nameEn": "All in my Head",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trickster",
   "theme": "theme-trickster",
   "x": -758,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Improved_Abjuration_Icon.webp",
   "id": "feat-4633",
   "kind": "feat",
   "nameEn": "Deep Lore",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-enigma"
    ]
   ],
   "forbids": [],
   "parentId": "theme-enigma",
   "theme": "theme-enigma",
   "x": 121,
   "y": -1600,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Booming_Blade_Icon.webp",
   "id": "feat-4634",
   "kind": "feat",
   "nameEn": "Discordant Voice",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-warrior",
   "theme": "theme-warrior",
   "x": -569,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-4635",
   "kind": "feat",
   "nameEn": "Eternal Composition",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-maestro"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maestro",
   "theme": "theme-maestro",
   "x": -310,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-4636",
   "kind": "feat",
   "nameEn": "Impossible Polymath",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4583"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4583",
   "theme": "theme-polymath",
   "x": 597,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-5422",
   "kind": "feat",
   "nameEn": "Pack Performance",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-zoophonia"
    ]
   ],
   "forbids": [],
   "parentId": "theme-zoophonia",
   "theme": "theme-zoophonia",
   "x": 786,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Power_Word_Kill_Icon.webp",
   "id": "feat-4637",
   "kind": "feat",
   "nameEn": "Fatal Aria",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 738,
   "y": 1730,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-2749",
   "kind": "feat",
   "nameEn": "Head of the Night Parade",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": -62,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-4638",
   "kind": "feat",
   "nameEn": "Perfect Encore",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": -262,
   "y": 1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-4639",
   "kind": "feat",
   "nameEn": "Pied Piping",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 538,
   "y": 1730,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Friends_Icon.webp",
   "id": "feat-1248",
   "kind": "feat",
   "nameEn": "Ringmaster's Introduction",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 138,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "feat-1168",
   "kind": "feat",
   "nameEn": "Song of the Fallen",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-composition",
   "theme": "theme-composition",
   "x": 338,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-4640",
   "kind": "feat",
   "nameEn": "Symphony of the Muse",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4600"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4600",
   "theme": "theme-maestro",
   "x": -510,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-4641",
   "kind": "feat",
   "nameEn": "Ultimate Polymath",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "muse-polymath"
    ]
   ],
   "forbids": [],
   "parentId": "theme-polymath",
   "theme": "theme-polymath",
   "x": 797,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-composition",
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
     238,
     190
    ],
    [
     238,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-enigma",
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
     220.5,
     -190
    ],
    [
     220.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-maestro",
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
     -210,
     190
    ],
    [
     -210,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-polymath",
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
     696.5,
     -190
    ],
    [
     696.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-warrior",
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
     -669,
     -190
    ],
    [
     -669,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-zoophonia",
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
     686,
     190
    ],
    [
     686,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-trickster",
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
     -658,
     190
    ],
    [
     -658,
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
     -221,
     -190
    ],
    [
     -221,
     -300
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9562",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     430
    ],
    [
     -558,
     430
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4573",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -430
    ],
    [
     121,
     -430
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4574",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     430
    ],
    [
     338,
     430
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4575",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     430
    ],
    [
     -310,
     430
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4576",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -430
    ],
    [
     -769,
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
     -221,
     -300
    ],
    [
     -221,
     -430
    ],
    [
     -121,
     -430
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4578",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -430
    ],
    [
     597,
     -430
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4579",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -430
    ],
    [
     321,
     -430
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5415",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     430
    ],
    [
     586,
     430
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5416",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     560
    ],
    [
     786,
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
     -221,
     -300
    ],
    [
     -221,
     -560
    ],
    [
     -121,
     -560
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4581",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     560
    ],
    [
     338,
     560
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9563",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     560
    ],
    [
     -558,
     560
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-4582",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     560
    ],
    [
     -758,
     560
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4583",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -560
    ],
    [
     597,
     -560
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4584",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -560
    ],
    [
     121,
     -560
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4585",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -560
    ],
    [
     797,
     -560
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-3624",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -560
    ],
    [
     -569,
     -560
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4586",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -560
    ],
    [
     -769,
     -560
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4587",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     560
    ],
    [
     -110,
     560
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4588",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -690
    ],
    [
     121,
     -690
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4589",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -690
    ],
    [
     -569,
     -690
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4590",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     690
    ],
    [
     -310,
     690
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-3629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -600
    ],
    [
     -469,
     -600
    ],
    [
     -469,
     -690
    ],
    [
     -369,
     -690
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-4044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     690
    ],
    [
     -758,
     690
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4591",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     690
    ],
    [
     -110,
     690
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9564",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     690
    ],
    [
     -558,
     690
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4592",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -690
    ],
    [
     -769,
     -690
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4593",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -690
    ],
    [
     321,
     -690
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4594",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     690
    ],
    [
     138,
     690
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4595",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -690
    ],
    [
     797,
     -690
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5417",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     690
    ],
    [
     786,
     690
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4596",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -820
    ],
    [
     121,
     -820
    ]
   ]
  },
  {
   "from": "feat-4592",
   "to": "feat-4597",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -769,
     -690
    ],
    [
     -869,
     -690
    ],
    [
     -869,
     -820
    ],
    [
     -769,
     -820
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4598",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     820
    ],
    [
     338,
     820
    ]
   ]
  },
  {
   "from": "feat-4579",
   "to": "feat-4599",
   "kind": "req",
   "primary": true,
   "points": [
    [
     321,
     -430
    ],
    [
     421,
     -430
    ],
    [
     421,
     -820
    ],
    [
     321,
     -820
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4600",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     820
    ],
    [
     -310,
     820
    ]
   ]
  },
  {
   "from": "feat-4044",
   "to": "feat-4045",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -758,
     690
    ],
    [
     -858,
     690
    ],
    [
     -858,
     820
    ],
    [
     -758,
     820
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4601",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     820
    ],
    [
     138,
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
     -221,
     -300
    ],
    [
     -221,
     -820
    ],
    [
     -121,
     -820
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4603",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     950
    ],
    [
     -110,
     950
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4604",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     950
    ],
    [
     -310,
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
     -221,
     -300
    ],
    [
     -221,
     -950
    ],
    [
     -121,
     -950
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5418",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     950
    ],
    [
     786,
     950
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4605",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -950
    ],
    [
     597,
     -950
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9565",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     950
    ],
    [
     -558,
     950
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4606",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     910
    ],
    [
     -10,
     910
    ],
    [
     -10,
     950
    ],
    [
     90,
     950
    ]
   ]
  },
  {
   "from": "feat-4044",
   "to": "feat-4046",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -758,
     690
    ],
    [
     -858,
     690
    ],
    [
     -858,
     950
    ],
    [
     -758,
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
     -221,
     -300
    ],
    [
     -221,
     -950
    ],
    [
     -321,
     -950
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4607",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -950
    ],
    [
     121,
     -950
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4608",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -950
    ],
    [
     -769,
     -950
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5419",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     950
    ],
    [
     586,
     950
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4609",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -950
    ],
    [
     321,
     -950
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4610",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1080
    ],
    [
     338,
     1080
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4611",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -1080
    ],
    [
     -569,
     -1080
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4612",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1040
    ],
    [
     438,
     1040
    ],
    [
     438,
     1080
    ],
    [
     538,
     1080
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9566",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     1080
    ],
    [
     -558,
     1080
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4613",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1080
    ],
    [
     138,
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
     -221,
     -300
    ],
    [
     -221,
     -1080
    ],
    [
     -321,
     -1080
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4615",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1040
    ],
    [
     38,
     1040
    ],
    [
     38,
     1080
    ],
    [
     -62,
     1080
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9567",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     1080
    ],
    [
     -758,
     1080
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4616",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -1080
    ],
    [
     797,
     -1080
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5420",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     1210
    ],
    [
     586,
     1210
    ]
   ]
  },
  {
   "from": "feat-4583",
   "to": "feat-4617",
   "kind": "req",
   "primary": true,
   "points": [
    [
     597,
     -560
    ],
    [
     497,
     -560
    ],
    [
     497,
     -1210
    ],
    [
     597,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4596",
   "to": "feat-4618",
   "kind": "req",
   "primary": true,
   "points": [
    [
     121,
     -820
    ],
    [
     21,
     -820
    ],
    [
     21,
     -1210
    ],
    [
     121,
     -1210
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4619",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1210
    ],
    [
     338,
     1210
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4620",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1170
    ],
    [
     38,
     1170
    ],
    [
     38,
     1210
    ],
    [
     -62,
     1210
    ]
   ]
  },
  {
   "from": "feat-4611",
   "to": "feat-4621",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -569,
     -1080
    ],
    [
     -469,
     -1080
    ],
    [
     -469,
     -1210
    ],
    [
     -569,
     -1210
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
     321,
     -950
    ],
    [
     421,
     -950
    ],
    [
     421,
     -1210
    ],
    [
     321,
     -1210
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-926",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1210
    ],
    [
     138,
     1210
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4622",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1340
    ],
    [
     338,
     1340
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4623",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1300
    ],
    [
     38,
     1300
    ],
    [
     38,
     1340
    ],
    [
     -62,
     1340
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-9568",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     1340
    ],
    [
     -758,
     1340
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5421",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     1340
    ],
    [
     786,
     1340
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4624",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1340
    ],
    [
     138,
     1340
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4625",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -1340
    ],
    [
     -769,
     -1340
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4626",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -1340
    ],
    [
     121,
     -1340
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4627",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -1340
    ],
    [
     -569,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4611",
   "to": "feat-4628",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -569,
     -1080
    ],
    [
     -469,
     -1080
    ],
    [
     -469,
     -1470
    ],
    [
     -369,
     -1470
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
     -221,
     -300
    ],
    [
     -221,
     -1470
    ],
    [
     -121,
     -1470
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4630",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     1470
    ],
    [
     -310,
     1470
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4631",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -1470
    ],
    [
     121,
     -1470
    ]
   ]
  },
  {
   "from": "theme-trickster",
   "to": "feat-4632",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -658,
     300
    ],
    [
     -658,
     1600
    ],
    [
     -758,
     1600
    ]
   ]
  },
  {
   "from": "theme-enigma",
   "to": "feat-4633",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     220.5,
     -300
    ],
    [
     221,
     -300
    ],
    [
     221,
     -1600
    ],
    [
     121,
     -1600
    ]
   ]
  },
  {
   "from": "theme-warrior",
   "to": "feat-4634",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -669,
     -300
    ],
    [
     -669,
     -1600
    ],
    [
     -569,
     -1600
    ]
   ]
  },
  {
   "from": "theme-maestro",
   "to": "feat-4635",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -210,
     300
    ],
    [
     -210,
     1600
    ],
    [
     -310,
     1600
    ]
   ]
  },
  {
   "from": "feat-4583",
   "to": "feat-4636",
   "kind": "req",
   "primary": true,
   "points": [
    [
     597,
     -560
    ],
    [
     497,
     -560
    ],
    [
     497,
     -1600
    ],
    [
     597,
     -1600
    ]
   ]
  },
  {
   "from": "theme-zoophonia",
   "to": "feat-5422",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     686,
     300
    ],
    [
     686,
     1600
    ],
    [
     786,
     1600
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4637",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1690
    ],
    [
     638,
     1690
    ],
    [
     638,
     1730
    ],
    [
     738,
     1730
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-2749",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1690
    ],
    [
     38,
     1690
    ],
    [
     38,
     1730
    ],
    [
     -62,
     1730
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4638",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1690
    ],
    [
     -162,
     1690
    ],
    [
     -162,
     1730
    ],
    [
     -262,
     1730
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-4639",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1690
    ],
    [
     438,
     1690
    ],
    [
     438,
     1730
    ],
    [
     538,
     1730
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-1248",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1730
    ],
    [
     138,
     1730
    ]
   ]
  },
  {
   "from": "theme-composition",
   "to": "feat-1168",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     238,
     300
    ],
    [
     238,
     1730
    ],
    [
     338,
     1730
    ]
   ]
  },
  {
   "from": "feat-4600",
   "to": "feat-4640",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -310,
     820
    ],
    [
     -410,
     820
    ],
    [
     -410,
     1730
    ],
    [
     -510,
     1730
    ]
   ]
  },
  {
   "from": "theme-polymath",
   "to": "feat-4641",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     696.5,
     -300
    ],
    [
     697,
     -300
    ],
    [
     697,
     -1730
    ],
    [
     797,
     -1730
    ]
   ]
  }
 ]
};
