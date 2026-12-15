// Сгенерировано tools/build-class-aon.mjs necromancer — не редактируйте вручную (правьте data/necromancer/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "necromancer",
  "className": "Necromancer",
  "classGen": "некроманта",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=75",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:44:51.005Z",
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
    "id": "group-fascination",
    "compact": true
   },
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
  "updateCmd": "node tools/fetch-class-aon.mjs necromancer",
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
   "minX": -758,
   "maxX": 730,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -711,
     "maxX": 693,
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
     "minX": -738,
     "maxX": 710,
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
   "image": "wizard/Class_Wizard_Necromancy_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Necromancer",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-fascination",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "fascination-blood",
   "kind": "option",
   "group": "group-fascination",
   "nameEn": "Blood",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bone_Chill_Icon.webp",
   "id": "fascination-bone",
   "kind": "option",
   "group": "group-fascination",
   "nameEn": "Bone",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "fascination-flesh",
   "kind": "option",
   "group": "group-fascination",
   "nameEn": "Flesh",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "fascination-spirit",
   "kind": "option",
   "group": "group-fascination",
   "nameEn": "Spirit",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-method",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "method-puppeteer",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Puppeteer",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Great_Weapon_Fighting_Icon.webp",
   "id": "method-reaper",
   "kind": "option",
   "group": "group-method",
   "nameEn": "Reaper",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Undead_Thralls_Animate_Dead_Icon.webp",
   "id": "theme-thrall",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -338,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "wizard/Grim_Harvest_Icon.webp",
   "id": "theme-grave",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 310,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "theme-flesh",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 493,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "theme-spirit",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -311,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-9092",
   "kind": "feat",
   "nameEn": "Death Speaker",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-9094",
   "kind": "feat",
   "nameEn": "Reach of the Dead",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-9093",
   "kind": "feat",
   "nameEn": "The Hallowed Dead",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -611,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "feat-9096",
   "kind": "feat",
   "nameEn": "The Unholy Dead",
   "level": 1,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -11,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-9095",
   "kind": "feat",
   "nameEn": "Undead Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-9097",
   "kind": "feat",
   "nameEn": "Widespread Fascination",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -211,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Friends_Icon.webp",
   "id": "feat-9098",
   "kind": "feat",
   "nameEn": "Bone Speaker",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -211,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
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
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-9099",
   "kind": "feat",
   "nameEn": "Deathly Scream",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "feat-9100",
   "kind": "feat",
   "nameEn": "Draining Strike",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-9101",
   "kind": "feat",
   "nameEn": "Enhanced Undead Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9095"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9095",
   "theme": "theme-thrall",
   "x": -638,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-9102",
   "kind": "feat",
   "nameEn": "Invert Harm",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 610,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-9103",
   "kind": "feat",
   "nameEn": "Muscle Barrier",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-9104",
   "kind": "feat",
   "nameEn": "Song of the Soul",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Inured_to_Undeath_Icon.webp",
   "id": "feat-9105",
   "kind": "feat",
   "nameEn": "Undead Creator",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-9106",
   "kind": "feat",
   "nameEn": "Body Shield",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Cloud_of_Daggers_Icon.webp",
   "id": "feat-9107",
   "kind": "feat",
   "nameEn": "Bony Barrage",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-9108",
   "kind": "feat",
   "nameEn": "Ghostly Stride",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Expeditious_Retreat_Icon.webp",
   "id": "feat-9109",
   "kind": "feat",
   "nameEn": "Mobile Thralls",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "feat-9110",
   "kind": "feat",
   "nameEn": "Osteo Armaments",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "feat-9111",
   "kind": "feat",
   "nameEn": "Overwhelming Harm",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-9112",
   "kind": "feat",
   "nameEn": "Vampiric Spell",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "feat-9113",
   "kind": "feat",
   "nameEn": "Void Siphon (Necromancer)",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 10,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Bind_Pact_Weapon_Icon.webp",
   "id": "feat-9114",
   "kind": "feat",
   "nameEn": "Bind Heroic Spirit",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-reaper"
    ]
   ],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strike_Melee_Icon.webp",
   "id": "feat-9115",
   "kind": "feat",
   "nameEn": "Bloody Tendrils",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-9116",
   "kind": "feat",
   "nameEn": "Bone Burst",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Undead_Thralls_Better_Summons_Icon.webp",
   "id": "feat-9117",
   "kind": "feat",
   "nameEn": "Collateral Reinforcement",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -38,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "feat-9118",
   "kind": "feat",
   "nameEn": "Conjurer of Corpses",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-puppeteer"
    ]
   ],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "feat-9119",
   "kind": "feat",
   "nameEn": "Corrupted Ground",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9096"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9096",
   "theme": "theme-spirit",
   "x": -11,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-9120",
   "kind": "feat",
   "nameEn": "Hallowed Earth",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9093"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9093",
   "theme": "theme-spirit",
   "x": -611,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-9121",
   "kind": "feat",
   "nameEn": "Reclaim Power",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 610,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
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
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Undead_Thralls_Additional_Undead_Icon.webp",
   "id": "feat-9122",
   "kind": "feat",
   "nameEn": "Zombie Horde",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -638,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "feat-9123",
   "kind": "feat",
   "nameEn": "Conglomerate of Limbs",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "feat-9124",
   "kind": "feat",
   "nameEn": "Final Spite",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 193,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-9125",
   "kind": "feat",
   "nameEn": "Infused Void",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-9126",
   "kind": "feat",
   "nameEn": "March of the Dead",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Sickness_Icon.webp",
   "id": "feat-9127",
   "kind": "feat",
   "nameEn": "Poison Drinker",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-9128",
   "kind": "feat",
   "nameEn": "Sanguine Transference",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": -7,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-9129",
   "kind": "feat",
   "nameEn": "Wings of Bone and Sinew",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-9130",
   "kind": "feat",
   "nameEn": "Blossoming Gore",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-9131",
   "kind": "feat",
   "nameEn": "Desperate Surge",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 610,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-9132",
   "kind": "feat",
   "nameEn": "Expanded Necromancy",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": -190,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-9133",
   "kind": "feat",
   "nameEn": "Necromantic Lifesense",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -211,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "feat-9134",
   "kind": "feat",
   "nameEn": "Overburdening Spell",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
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
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 10,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-9135",
   "kind": "feat",
   "nameEn": "Skeletal Extension",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-9136",
   "kind": "feat",
   "nameEn": "Speak with Days Long Dead",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-9137",
   "kind": "feat",
   "nameEn": "Become as Spirit",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "fascination-spirit"
    ]
   ],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 193,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-9138",
   "kind": "feat",
   "nameEn": "Bridge of Graves",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-9139",
   "kind": "feat",
   "nameEn": "Endless Return",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-9140",
   "kind": "feat",
   "nameEn": "Grave Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-9141",
   "kind": "feat",
   "nameEn": "Reinforced Skeleton",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "fascination-bone"
    ]
   ],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-9142",
   "kind": "feat",
   "nameEn": "Sanguine Mastery",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "fascination-blood"
    ]
   ],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "feat-9143",
   "kind": "feat",
   "nameEn": "Thick Skin",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "fascination-flesh"
    ]
   ],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": -7,
   "y": -1210,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-9144",
   "kind": "feat",
   "nameEn": "Amalgamate",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1340,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-9145",
   "kind": "feat",
   "nameEn": "Blood Pool",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 593,
   "y": -1340,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "feat-9146",
   "kind": "feat",
   "nameEn": "Instinctual Creation",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -38,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-9147",
   "kind": "feat",
   "nameEn": "Ocular Flesh",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Phantasmal_Killer_Icon.webp",
   "id": "feat-9148",
   "kind": "feat",
   "nameEn": "Recurring Nightmare",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-9149",
   "kind": "feat",
   "nameEn": "Skeletal Lancers",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "feat-9150",
   "kind": "feat",
   "nameEn": "Unholy Resurrection",
   "level": 14,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -211,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-9151",
   "kind": "feat",
   "nameEn": "Anatomical Quartering",
   "level": 16,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-9152",
   "kind": "feat",
   "nameEn": "Beckoning Dirge",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "method-puppeteer"
    ]
   ],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-9153",
   "kind": "feat",
   "nameEn": "Desperate Revival",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-flesh",
   "theme": "theme-flesh",
   "x": 393,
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
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 410,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-9155",
   "kind": "feat",
   "nameEn": "Flesh Tsunami",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 1470,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-9156",
   "kind": "feat",
   "nameEn": "Temporary Possession",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flesh_to_Stone_Icon.webp",
   "id": "feat-9157",
   "kind": "feat",
   "nameEn": "Calcification",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "feat-9158",
   "kind": "feat",
   "nameEn": "Dread Mosquito Storm",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-9159",
   "kind": "feat",
   "nameEn": "Ectoplasmic Aura",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -411,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "feat-9160",
   "kind": "feat",
   "nameEn": "Power Hungry",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9121"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9121",
   "theme": "theme-grave",
   "x": 610,
   "y": 1600,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "feat-9161",
   "kind": "feat",
   "nameEn": "Reanimate Foe",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -38,
   "y": 1600,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-9162",
   "kind": "feat",
   "nameEn": "Final Union",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9114"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9114",
   "theme": "theme-flesh",
   "x": 593,
   "y": -1730,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-9163",
   "kind": "feat",
   "nameEn": "Instant Army",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -238,
   "y": 1730,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Circle_of_Death_Icon.webp",
   "id": "feat-9164",
   "kind": "feat",
   "nameEn": "Living Graveyard",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -38,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Power_Word_Kill_Icon.webp",
   "id": "feat-9165",
   "kind": "feat",
   "nameEn": "Mortem Ultimatum",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grave",
   "theme": "theme-grave",
   "x": 210,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-9166",
   "kind": "feat",
   "nameEn": "Perfected Thrall",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thrall",
   "theme": "theme-thrall",
   "x": -438,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Eyebite_Panicked_Icon.webp",
   "id": "feat-9167",
   "kind": "feat",
   "nameEn": "Soul Thief",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spirit",
   "theme": "theme-spirit",
   "x": -211,
   "y": -1730,
   "captionSide": "below",
   "captionW": 105
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-thrall",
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
     -338,
     190
    ],
    [
     -338,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-grave",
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
     310,
     190
    ],
    [
     310,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-flesh",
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
     493,
     -190
    ],
    [
     493,
     -300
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
     -311,
     -190
    ],
    [
     -311,
     -300
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9092",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -430
    ],
    [
     -411,
     -430
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9094",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     430
    ],
    [
     410,
     430
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9093",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -340
    ],
    [
     -511,
     -340
    ],
    [
     -511,
     -430
    ],
    [
     -611,
     -430
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9096",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -340
    ],
    [
     -111,
     -340
    ],
    [
     -111,
     -430
    ],
    [
     -11,
     -430
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9095",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     430
    ],
    [
     -438,
     430
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9097",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -430
    ],
    [
     -211,
     -430
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9098",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -560
    ],
    [
     -211,
     -560
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-4997",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     560
    ],
    [
     410,
     560
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9099",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     560
    ],
    [
     210,
     560
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9100",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -560
    ],
    [
     393,
     -560
    ]
   ]
  },
  {
   "from": "feat-9095",
   "to": "feat-9101",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -438,
     430
    ],
    [
     -538,
     430
    ],
    [
     -538,
     560
    ],
    [
     -638,
     560
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9102",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     520
    ],
    [
     510,
     520
    ],
    [
     510,
     560
    ],
    [
     610,
     560
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9103",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -560
    ],
    [
     593,
     -560
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9104",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -560
    ],
    [
     -411,
     -560
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9105",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     560
    ],
    [
     -238,
     560
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9106",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -690
    ],
    [
     593,
     -690
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9107",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     690
    ],
    [
     -438,
     690
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9108",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -690
    ],
    [
     -411,
     -690
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9109",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     690
    ],
    [
     -238,
     690
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9110",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -690
    ],
    [
     393,
     -690
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9111",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     690
    ],
    [
     210,
     690
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9112",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     690
    ],
    [
     410,
     690
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9113",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     650
    ],
    [
     110,
     650
    ],
    [
     110,
     690
    ],
    [
     10,
     690
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9114",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -820
    ],
    [
     593,
     -820
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9115",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     820
    ],
    [
     410,
     820
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9116",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     820
    ],
    [
     -438,
     820
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9117",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     780
    ],
    [
     -138,
     780
    ],
    [
     -138,
     820
    ],
    [
     -38,
     820
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9118",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     820
    ],
    [
     -238,
     820
    ]
   ]
  },
  {
   "from": "feat-9096",
   "to": "feat-9119",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -11,
     -430
    ],
    [
     89,
     -430
    ],
    [
     89,
     -820
    ],
    [
     -11,
     -820
    ]
   ]
  },
  {
   "from": "feat-9093",
   "to": "feat-9120",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -611,
     -430
    ],
    [
     -711,
     -430
    ],
    [
     -711,
     -820
    ],
    [
     -611,
     -820
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9121",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     780
    ],
    [
     510,
     780
    ],
    [
     510,
     820
    ],
    [
     610,
     820
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-4602",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     820
    ],
    [
     210,
     820
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9122",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     780
    ],
    [
     -538,
     780
    ],
    [
     -538,
     820
    ],
    [
     -638,
     820
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9123",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     950
    ],
    [
     -238,
     950
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9124",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -860
    ],
    [
     293,
     -860
    ],
    [
     293,
     -950
    ],
    [
     193,
     -950
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9125",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     950
    ],
    [
     210,
     950
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9126",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     950
    ],
    [
     -438,
     950
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9127",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -950
    ],
    [
     593,
     -950
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9128",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -860
    ],
    [
     93,
     -860
    ],
    [
     93,
     -950
    ],
    [
     -7,
     -950
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9129",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -950
    ],
    [
     393,
     -950
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9130",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1080
    ],
    [
     210,
     1080
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9131",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1040
    ],
    [
     510,
     1040
    ],
    [
     510,
     1080
    ],
    [
     610,
     1080
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9132",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1040
    ],
    [
     -90,
     1040
    ],
    [
     -90,
     1080
    ],
    [
     -190,
     1080
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9133",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1080
    ],
    [
     -211,
     -1080
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9134",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1080
    ],
    [
     410,
     1080
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-4614",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1040
    ],
    [
     110,
     1040
    ],
    [
     110,
     1080
    ],
    [
     10,
     1080
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9135",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1080
    ],
    [
     -438,
     1080
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9136",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1080
    ],
    [
     -411,
     -1080
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9137",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1120
    ],
    [
     293,
     -1120
    ],
    [
     293,
     -1210
    ],
    [
     193,
     -1210
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9138",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1210
    ],
    [
     -238,
     1210
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9139",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1210
    ],
    [
     593,
     -1210
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9140",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1210
    ],
    [
     210,
     1210
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9141",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1210
    ],
    [
     -438,
     1210
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9142",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1210
    ],
    [
     393,
     -1210
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9143",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1120
    ],
    [
     93,
     -1120
    ],
    [
     93,
     -1210
    ],
    [
     -7,
     -1210
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9144",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1340
    ],
    [
     -438,
     1340
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9145",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1340
    ],
    [
     593,
     -1340
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9146",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1300
    ],
    [
     -138,
     1300
    ],
    [
     -138,
     1340
    ],
    [
     -38,
     1340
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9147",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1340
    ],
    [
     393,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9148",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1340
    ],
    [
     -411,
     -1340
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9149",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1340
    ],
    [
     -238,
     1340
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9150",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1340
    ],
    [
     -211,
     -1340
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9151",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1470
    ],
    [
     210,
     1470
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9152",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1470
    ],
    [
     -438,
     1470
    ]
   ]
  },
  {
   "from": "theme-flesh",
   "to": "feat-9153",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     493,
     -300
    ],
    [
     493,
     -1470
    ],
    [
     393,
     -1470
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-4629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1470
    ],
    [
     410,
     1470
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9155",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1470
    ],
    [
     -238,
     1470
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9156",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1470
    ],
    [
     -411,
     -1470
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9157",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1600
    ],
    [
     -438,
     1600
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9158",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1600
    ],
    [
     -238,
     1600
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9159",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1600
    ],
    [
     -411,
     -1600
    ]
   ]
  },
  {
   "from": "feat-9121",
   "to": "feat-9160",
   "kind": "req",
   "primary": true,
   "points": [
    [
     610,
     820
    ],
    [
     710,
     820
    ],
    [
     710,
     1600
    ],
    [
     610,
     1600
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9161",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1560
    ],
    [
     -138,
     1560
    ],
    [
     -138,
     1600
    ],
    [
     -38,
     1600
    ]
   ]
  },
  {
   "from": "feat-9114",
   "to": "feat-9162",
   "kind": "req",
   "primary": true,
   "points": [
    [
     593,
     -820
    ],
    [
     693,
     -820
    ],
    [
     693,
     -1730
    ],
    [
     593,
     -1730
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9163",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1730
    ],
    [
     -238,
     1730
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9164",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1690
    ],
    [
     -138,
     1690
    ],
    [
     -138,
     1730
    ],
    [
     -38,
     1730
    ]
   ]
  },
  {
   "from": "theme-grave",
   "to": "feat-9165",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     310,
     300
    ],
    [
     310,
     1730
    ],
    [
     210,
     1730
    ]
   ]
  },
  {
   "from": "theme-thrall",
   "to": "feat-9166",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -338,
     300
    ],
    [
     -338,
     1730
    ],
    [
     -438,
     1730
    ]
   ]
  },
  {
   "from": "theme-spirit",
   "to": "feat-9167",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -311,
     -300
    ],
    [
     -311,
     -1730
    ],
    [
     -211,
     -1730
    ]
   ]
  }
 ]
};
