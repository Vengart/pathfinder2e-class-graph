// Сгенерировано tools/build-class-aon.mjs oracle — не редактируйте вручную (правьте data/oracle/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "oracle",
  "className": "Oracle",
  "classGen": "оракула",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=61",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:18:22.389Z",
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
    "id": "group-mystery",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs oracle",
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
   "minX": -747,
   "maxX": 741,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -727,
     "maxX": 721,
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
     "minX": -722,
     "maxX": 698,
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
   "image": "wizard/Class_Sorcerer_Shadow_Magic_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Oracle",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-mystery",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "mystery-ancestors",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Ancestors",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "mystery-ash",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Ash",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "mystery-battle",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Battle",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "mystery-blight",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Blight",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "mystery-bones",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Bones",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "mystery-cosmos",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Cosmos",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "mystery-flames",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Flames",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "mystery-life",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Life",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "mystery-lore",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Lore",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "mystery-tempest",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Tempest",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "mystery-time",
   "kind": "option",
   "group": "group-mystery",
   "nameEn": "Time",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "theme-curse",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -127,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "theme-revelation",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 321,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "theme-sight",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -322,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "theme-spellshape",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 498,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-6053",
   "kind": "feat",
   "nameEn": "Foretell Harm",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -627,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-6054",
   "kind": "feat",
   "nameEn": "Glean Lore",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-6055",
   "kind": "feat",
   "nameEn": "Nudge the Scales",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": 173,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Generic_Threat_Icon.webp",
   "id": "feat-6056",
   "kind": "feat",
   "nameEn": "Oracular Warning",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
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
   "x": 398,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-8526",
   "kind": "feat",
   "nameEn": "Trance of Celerity",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -427,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-6057",
   "kind": "feat",
   "nameEn": "Whispers of Weakness",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -227,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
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
   "x": 598,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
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
   "x": 598,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-6058",
   "kind": "feat",
   "nameEn": "Divine Aegis",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-6059",
   "kind": "feat",
   "nameEn": "Domain Acumen",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-6060",
   "kind": "feat",
   "nameEn": "Meddling Futures",
   "level": 2,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
   "y": -560,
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
   "x": 398,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-6061",
   "kind": "feat",
   "nameEn": "Knowledge of Shapes",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4577",
     "feat-4715"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4577",
   "theme": "theme-spellshape",
   "x": 198,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "feat-3631",
   "kind": "feat",
   "nameEn": "Prayer-Touched Weapon",
   "level": 4,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-8478",
   "kind": "feat",
   "nameEn": "Sacral Lord",
   "level": 4,
   "actions": "",
   "rarity": "rare",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -422,
   "y": 690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-6062",
   "kind": "feat",
   "nameEn": "Thousand Visions",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -227,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Inured_to_Undeath_Icon.webp",
   "id": "feat-3483",
   "kind": "feat",
   "nameEn": "Undying Conviction",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -22,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-6063",
   "kind": "feat",
   "nameEn": "Advanced Revelation",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -820,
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
   "x": 398,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-6064",
   "kind": "feat",
   "nameEn": "Gifted Power",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 221,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-6065",
   "kind": "feat",
   "nameEn": "Spiritual Sense",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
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
   "x": 598,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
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
   "x": 398,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-6066",
   "kind": "feat",
   "nameEn": "Debilitating Dichotomy",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -227,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-6067",
   "kind": "feat",
   "nameEn": "Read Disaster",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -422,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-6068",
   "kind": "feat",
   "nameEn": "Surging Might",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 598,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-6069",
   "kind": "feat",
   "nameEn": "Water Walker",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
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
   "x": 398,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "feat-8527",
   "kind": "feat",
   "nameEn": "On Borrowed Time",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "mystery-time"
    ]
   ],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
   "y": -1080,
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
   "x": 598,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Bone_Chill_Icon.webp",
   "id": "feat-6070",
   "kind": "feat",
   "nameEn": "Roll the Bones of Fate",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "mystery-bones",
     "mystery-lore"
    ]
   ],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -427,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Undead_Thralls_Animate_Dead_Icon.webp",
   "id": "feat-6071",
   "kind": "feat",
   "nameEn": "The Dead Walk",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "mystery-ancestors",
     "mystery-battle"
    ]
   ],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -627,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-6072",
   "kind": "feat",
   "nameEn": "Trial by Skyfire",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "mystery-cosmos",
     "mystery-flames"
    ]
   ],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -227,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-6073",
   "kind": "feat",
   "nameEn": "Waters of Creation",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "mystery-life",
     "mystery-tempest"
    ]
   ],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": 173,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-6074",
   "kind": "feat",
   "nameEn": "Domain Fluency",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6059"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6059",
   "theme": "theme-revelation",
   "x": 621,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-6075",
   "kind": "feat",
   "nameEn": "Epiphany at the Crossroads",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-6076",
   "kind": "feat",
   "nameEn": "Greater Revelation",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 221,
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
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-3484",
   "kind": "feat",
   "nameEn": "Necromancer's Visage",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -422,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-6077",
   "kind": "feat",
   "nameEn": "Forestall Curse",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "feat-6078",
   "kind": "feat",
   "nameEn": "Lighter than Air",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6069"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6069",
   "theme": "theme-sight",
   "x": -22,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-6079",
   "kind": "feat",
   "nameEn": "Mysterious Repertoire",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-3643",
   "kind": "feat",
   "nameEn": "Purifying Breeze",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -422,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-6080",
   "kind": "feat",
   "nameEn": "Revelation's Focus",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 221,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "feat-8479",
   "kind": "feat",
   "nameEn": "Sacral Monarch",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8478"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8478",
   "theme": "theme-sight",
   "x": -622,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Grim_Harvest_Icon.webp",
   "id": "feat-3485",
   "kind": "feat",
   "nameEn": "Sepulchral Sublimation",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-6081",
   "kind": "feat",
   "nameEn": "Conduit of Void and Vitality",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-6082",
   "kind": "feat",
   "nameEn": "Diverse Mystery",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "feat-6083",
   "kind": "feat",
   "nameEn": "Portentous Spell",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": 398,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Fire_Icon.webp",
   "id": "feat-6084",
   "kind": "feat",
   "nameEn": "Blaze of Revelation",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-6085",
   "kind": "feat",
   "nameEn": "Divine Effusion",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 221,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-6086",
   "kind": "feat",
   "nameEn": "Mystery Conduit",
   "level": 20,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-curse",
   "theme": "theme-curse",
   "x": -27,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-6087",
   "kind": "feat",
   "nameEn": "Oracular Providence",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-revelation",
   "theme": "theme-revelation",
   "x": 421,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-6088",
   "kind": "feat",
   "nameEn": "Paradoxical Mystery",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-6076"
    ]
   ],
   "forbids": [],
   "parentId": "feat-6076",
   "theme": "theme-revelation",
   "x": 221,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-2753",
   "kind": "feat",
   "nameEn": "Scapegoat Parallel Self",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sight",
   "theme": "theme-sight",
   "x": -222,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-curse",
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
     -127,
     -190
    ],
    [
     -127,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-revelation",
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
     321,
     -190
    ],
    [
     321,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-sight",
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
     -322,
     190
    ],
    [
     -322,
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
     498,
     190
    ],
    [
     498,
     300
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -340
    ],
    [
     -527,
     -340
    ],
    [
     -527,
     -430
    ],
    [
     -627,
     -430
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-6054",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     430
    ],
    [
     -222,
     430
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6055",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -340
    ],
    [
     73,
     -340
    ],
    [
     73,
     -430
    ],
    [
     173,
     -430
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -430
    ],
    [
     -27,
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
     498,
     300
    ],
    [
     498,
     430
    ],
    [
     398,
     430
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-8526",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -340
    ],
    [
     -327,
     -340
    ],
    [
     -327,
     -430
    ],
    [
     -427,
     -430
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6057",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -430
    ],
    [
     -227,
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
     498,
     300
    ],
    [
     498,
     430
    ],
    [
     598,
     430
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
     498,
     300
    ],
    [
     498,
     560
    ],
    [
     598,
     560
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-6058",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     560
    ],
    [
     -222,
     560
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6059",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -560
    ],
    [
     421,
     -560
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6060",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -560
    ],
    [
     -27,
     -560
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
     498,
     300
    ],
    [
     498,
     690
    ],
    [
     398,
     690
    ]
   ]
  },
  {
   "from": "feat-4577",
   "to": "feat-6061",
   "kind": "or",
   "primary": true,
   "points": [
    [
     398,
     430
    ],
    [
     298,
     430
    ],
    [
     298,
     690
    ],
    [
     198,
     690
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-3631",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     690
    ],
    [
     -222,
     690
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-8478",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     690
    ],
    [
     -422,
     690
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6062",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -690
    ],
    [
     -227,
     -690
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-3483",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     650
    ],
    [
     -122,
     650
    ],
    [
     -122,
     690
    ],
    [
     -22,
     690
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6063",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -820
    ],
    [
     421,
     -820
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
     498,
     300
    ],
    [
     498,
     820
    ],
    [
     398,
     820
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6064",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -820
    ],
    [
     221,
     -820
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-6065",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     820
    ],
    [
     -222,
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
     498,
     300
    ],
    [
     498,
     820
    ],
    [
     598,
     820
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
     498,
     300
    ],
    [
     498,
     950
    ],
    [
     398,
     950
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6066",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -950
    ],
    [
     -227,
     -950
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-6067",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     950
    ],
    [
     -422,
     950
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6068",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     498,
     300
    ],
    [
     498,
     950
    ],
    [
     598,
     950
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-6069",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     950
    ],
    [
     -222,
     950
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
     498,
     300
    ],
    [
     498,
     1080
    ],
    [
     398,
     1080
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-8527",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1080
    ],
    [
     -27,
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
     498,
     300
    ],
    [
     498,
     1080
    ],
    [
     598,
     1080
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6070",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -990
    ],
    [
     -327,
     -990
    ],
    [
     -327,
     -1080
    ],
    [
     -427,
     -1080
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6071",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -990
    ],
    [
     -527,
     -990
    ],
    [
     -527,
     -1080
    ],
    [
     -627,
     -1080
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6072",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1080
    ],
    [
     -227,
     -1080
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6073",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -990
    ],
    [
     73,
     -990
    ],
    [
     73,
     -1080
    ],
    [
     173,
     -1080
    ]
   ]
  },
  {
   "from": "feat-6059",
   "to": "feat-6074",
   "kind": "req",
   "primary": true,
   "points": [
    [
     421,
     -560
    ],
    [
     521,
     -560
    ],
    [
     521,
     -1210
    ],
    [
     621,
     -1210
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6075",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1210
    ],
    [
     421,
     -1210
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6076",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1210
    ],
    [
     221,
     -1210
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-5044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     1210
    ],
    [
     -222,
     1210
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-3484",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     1210
    ],
    [
     -422,
     1210
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6077",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1340
    ],
    [
     -27,
     -1340
    ]
   ]
  },
  {
   "from": "feat-6069",
   "to": "feat-6078",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -222,
     950
    ],
    [
     -122,
     950
    ],
    [
     -122,
     1340
    ],
    [
     -22,
     1340
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6079",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1340
    ],
    [
     421,
     -1340
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-3643",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     1340
    ],
    [
     -422,
     1340
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6080",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1340
    ],
    [
     221,
     -1340
    ]
   ]
  },
  {
   "from": "feat-8478",
   "to": "feat-8479",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -422,
     690
    ],
    [
     -522,
     690
    ],
    [
     -522,
     1340
    ],
    [
     -622,
     1340
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-3485",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     1340
    ],
    [
     -222,
     1340
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6081",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1470
    ],
    [
     -27,
     -1470
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6082",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1470
    ],
    [
     421,
     -1470
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-6083",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     498,
     300
    ],
    [
     498,
     1470
    ],
    [
     398,
     1470
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6084",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1600
    ],
    [
     421,
     -1600
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6085",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1600
    ],
    [
     221,
     -1600
    ]
   ]
  },
  {
   "from": "theme-curse",
   "to": "feat-6086",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1730
    ],
    [
     -27,
     -1730
    ]
   ]
  },
  {
   "from": "theme-revelation",
   "to": "feat-6087",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1730
    ],
    [
     421,
     -1730
    ]
   ]
  },
  {
   "from": "feat-6076",
   "to": "feat-6088",
   "kind": "req",
   "primary": true,
   "points": [
    [
     221,
     -1210
    ],
    [
     121,
     -1210
    ],
    [
     121,
     -1730
    ],
    [
     221,
     -1730
    ]
   ]
  },
  {
   "from": "theme-sight",
   "to": "feat-2753",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -322,
     300
    ],
    [
     -322,
     1730
    ],
    [
     -222,
     1730
    ]
   ]
  }
 ]
};
