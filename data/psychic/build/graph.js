// Сгенерировано tools/build-class-aon.mjs psychic — не редактируйте вручную (правьте data/psychic/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "psychic",
  "className": "Psychic",
  "classGen": "психика",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=68",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:18:56.082Z",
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
    "id": "group-conscious",
    "compact": true
   },
   {
    "id": "group-subconscious",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs psychic",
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
   "minX": -536,
   "maxX": 552,
   "minY": -1430,
   "maxY": 1710
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -400,
     "maxX": 400,
     "rows": [
      {
       "level": 1,
       "y": -430
      },
      {
       "level": 4,
       "y": -560
      },
      {
       "level": 6,
       "y": -690
      },
      {
       "level": 8,
       "y": -820
      },
      {
       "level": 12,
       "y": -950
      },
      {
       "level": 14,
       "y": -1080
      },
      {
       "level": 16,
       "y": -1210
      },
      {
       "level": 20,
       "y": -1340
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -516,
     "maxX": 532,
     "rows": [
      {
       "level": 2,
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
   "image": "wizard/Class_Warlock_Great_Old_One_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Psychic",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-conscious",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Telekinesis_Icon.webp",
   "id": "mind-the-distant-grasp",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Distant Grasp",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "mind-the-infinite-eye",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Infinite Eye",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "mind-the-oscillating-wave",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Oscillating Wave",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "mind-the-silent-whisper",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Silent Whisper",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
   "id": "mind-the-tangible-dream",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Tangible Dream",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "mind-the-unbound-step",
   "kind": "option",
   "group": "group-conscious",
   "nameEn": "The Unbound Step",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-subconscious",
   "kind": "group",
   "level": 0
  },
  {
   "image": "300px-Calm_Emotions.webp",
   "id": "subconscious-emotional-acceptance",
   "kind": "option",
   "group": "group-subconscious",
   "nameEn": "Emotional Acceptance",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "subconscious-gathered-lore",
   "kind": "option",
   "group": "group-subconscious",
   "nameEn": "Gathered Lore",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "subconscious-precise-discipline",
   "kind": "option",
   "group": "group-subconscious",
   "nameEn": "Precise Discipline",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "subconscious-wandering-reverie",
   "kind": "option",
   "group": "group-subconscious",
   "nameEn": "Wandering Reverie",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "theme-psyche",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 132,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "theme-mind",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 0,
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
   "x": -316,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-8310",
   "kind": "feat",
   "nameEn": "Ancestral Mind",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-8311",
   "kind": "feat",
   "nameEn": "Counter Thought",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-8312",
   "kind": "feat",
   "nameEn": "Mental Buffer",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -300,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "feat-8313",
   "kind": "feat",
   "nameEn": "Psychic Rapport",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 300,
   "y": -430,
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
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -416,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-8314",
   "kind": "feat",
   "nameEn": "Mental Balm",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Fist_of_Unbroken_Air_Icon.webp",
   "id": "feat-8315",
   "kind": "feat",
   "nameEn": "Psi Burst",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-8316",
   "kind": "feat",
   "nameEn": "Warp Space",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": -168,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-8317",
   "kind": "feat",
   "nameEn": "Astral Tether",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-8318",
   "kind": "feat",
   "nameEn": "Homing Beacon",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Ki-Empowered_Strikes_Icon.webp",
   "id": "feat-8319",
   "kind": "feat",
   "nameEn": "Psi Strikes",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "feat-8320",
   "kind": "feat",
   "nameEn": "Thoughtform Summoning",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-8321",
   "kind": "feat",
   "nameEn": "Violent Unleash",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": -168,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-8322",
   "kind": "feat",
   "nameEn": "Inertial Barrier",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-8323",
   "kind": "feat",
   "nameEn": "Parallel Breakthrough",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -416,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-8324",
   "kind": "feat",
   "nameEn": "Sixth Sense",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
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
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -16,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-8325",
   "kind": "feat",
   "nameEn": "Strain Mind",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -216,
   "y": 690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-8326",
   "kind": "feat",
   "nameEn": "Brain Drain",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -300,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "feat-8327",
   "kind": "feat",
   "nameEn": "Dark Persona's Presence",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "feat-8328",
   "kind": "feat",
   "nameEn": "Mental Static",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-8329",
   "kind": "feat",
   "nameEn": "Remove Presence",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-8330",
   "kind": "feat",
   "nameEn": "Thoughtsense",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 300,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-8331",
   "kind": "feat",
   "nameEn": "Whispering Steps",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-8332",
   "kind": "feat",
   "nameEn": "Dream Guise",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 432,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-8333",
   "kind": "feat",
   "nameEn": "Emotional Surge",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "feat-8334",
   "kind": "feat",
   "nameEn": "Impose Order (Psychic)",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-8335",
   "kind": "feat",
   "nameEn": "Scour the Library",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": -168,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-6109",
   "kind": "feat",
   "nameEn": "Signature Spell Expansion",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -416,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-8336",
   "kind": "feat",
   "nameEn": "Amp Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 1080,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "feat-8337",
   "kind": "feat",
   "nameEn": "Foreseen Failure",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-8338",
   "kind": "feat",
   "nameEn": "No!!!",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -950,
   "captionSide": "below",
   "captionW": 53
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-8339",
   "kind": "feat",
   "nameEn": "Psi Catastrophe",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-8340",
   "kind": "feat",
   "nameEn": "Conscious Spell Specialization",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -416,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-8341",
   "kind": "feat",
   "nameEn": "Deep Roots",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-8342",
   "kind": "feat",
   "nameEn": "Shatter Space",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "feat-8343",
   "kind": "feat",
   "nameEn": "Constant Levitation",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Phantasmal_Killer_Icon.webp",
   "id": "feat-8344",
   "kind": "feat",
   "nameEn": "Target of Psychic Ire",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-8345",
   "kind": "feat",
   "nameEn": "Wandering Thoughts",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-8346",
   "kind": "feat",
   "nameEn": "All in your Head",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 232,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disintegrate_Icon.webp",
   "id": "feat-8347",
   "kind": "feat",
   "nameEn": "Cranial Detonation",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": -168,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-8350",
   "kind": "feat",
   "nameEn": "Twin Psyche",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-psyche",
   "theme": "theme-psyche",
   "x": 32,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-8352",
   "kind": "feat",
   "nameEn": "Automatic Psychic Action",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -300,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-8348",
   "kind": "feat",
   "nameEn": "Become Thought",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 100,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-8349",
   "kind": "feat",
   "nameEn": "Mind over Matter",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -100,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-8351",
   "kind": "feat",
   "nameEn": "Unlimited Potential",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spells",
   "theme": "theme-spells",
   "x": -216,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-psyche",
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
     132,
     190
    ],
    [
     132,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-mind",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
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
     -316,
     190
    ],
    [
     -316,
     300
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8310",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -430
    ],
    [
     100,
     -430
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8311",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -430
    ],
    [
     -100,
     -430
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8312",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -340
    ],
    [
     -200,
     -340
    ],
    [
     -200,
     -430
    ],
    [
     -300,
     -430
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8313",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -340
    ],
    [
     200,
     -340
    ],
    [
     200,
     -430
    ],
    [
     300,
     -430
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-4580",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     430
    ],
    [
     -416,
     430
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8314",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     430
    ],
    [
     232,
     430
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8315",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     430
    ],
    [
     32,
     430
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8316",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     390
    ],
    [
     -68,
     390
    ],
    [
     -68,
     430
    ],
    [
     -168,
     430
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8317",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -560
    ],
    [
     100,
     -560
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8318",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     560
    ],
    [
     232,
     560
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8319",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     560
    ],
    [
     32,
     560
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8320",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -560
    ],
    [
     -100,
     -560
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8321",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     520
    ],
    [
     -68,
     520
    ],
    [
     -68,
     560
    ],
    [
     -168,
     560
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8322",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     690
    ],
    [
     232,
     690
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-8323",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     690
    ],
    [
     -416,
     690
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8324",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -690
    ],
    [
     -100,
     -690
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-4602",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     650
    ],
    [
     -116,
     650
    ],
    [
     -116,
     690
    ],
    [
     -16,
     690
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-8325",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     690
    ],
    [
     -216,
     690
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8326",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -730
    ],
    [
     -200,
     -730
    ],
    [
     -200,
     -820
    ],
    [
     -300,
     -820
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8327",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -820
    ],
    [
     100,
     -820
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8328",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -820
    ],
    [
     -100,
     -820
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8329",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     820
    ],
    [
     232,
     820
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8330",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -730
    ],
    [
     200,
     -730
    ],
    [
     200,
     -820
    ],
    [
     300,
     -820
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8331",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     820
    ],
    [
     32,
     820
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8332",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     910
    ],
    [
     332,
     910
    ],
    [
     332,
     950
    ],
    [
     432,
     950
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8333",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     950
    ],
    [
     32,
     950
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8334",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     950
    ],
    [
     232,
     950
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8335",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     910
    ],
    [
     -68,
     910
    ],
    [
     -68,
     950
    ],
    [
     -168,
     950
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-6109",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     950
    ],
    [
     -416,
     950
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8336",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1080
    ],
    [
     32,
     1080
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8337",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -950
    ],
    [
     -100,
     -950
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8338",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -950
    ],
    [
     100,
     -950
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8339",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1080
    ],
    [
     232,
     1080
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-8340",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     1210
    ],
    [
     -416,
     1210
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8341",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -1080
    ],
    [
     100,
     -1080
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8342",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1210
    ],
    [
     232,
     1210
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8343",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -1210
    ],
    [
     -100,
     -1210
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8344",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1340
    ],
    [
     32,
     1340
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8345",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1340
    ],
    [
     232,
     1340
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8346",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1470
    ],
    [
     232,
     1470
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8347",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1430
    ],
    [
     -68,
     1430
    ],
    [
     -68,
     1470
    ],
    [
     -168,
     1470
    ]
   ]
  },
  {
   "from": "theme-psyche",
   "to": "feat-8350",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     132,
     300
    ],
    [
     132,
     1470
    ],
    [
     32,
     1470
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8352",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -1250
    ],
    [
     -200,
     -1250
    ],
    [
     -200,
     -1340
    ],
    [
     -300,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8348",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -1340
    ],
    [
     100,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-8349",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     -300
    ],
    [
     0,
     -1340
    ],
    [
     -100,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spells",
   "to": "feat-8351",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -316,
     300
    ],
    [
     -316,
     1600
    ],
    [
     -216,
     1600
    ]
   ]
  }
 ]
};
