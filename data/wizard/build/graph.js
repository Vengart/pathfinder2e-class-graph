// Сгенерировано tools/build-wizard.mjs — не редактируйте вручную (правьте data/wizard/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "wizard",
  "className": "Wizard",
  "classGen": "волшебника",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=39",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-15T23:35:23.624Z",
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
  "bonusSlots": [
   {
    "id": "school-unified-magical-theory",
    "level": 1
   }
  ],
  "cardGroups": [
   {
    "id": "group-school",
    "compact": true
   },
   {
    "id": "group-sin",
    "showWith": "school-thassilonian-rune-magic",
    "compact": true
   },
   {
    "id": "group-thesis",
    "compact": true
   }
  ],
  "filters": [
   "uncommon",
   "legacy",
   "spellshape"
  ],
  "legacyThemes": [
   "theme-necro"
  ],
  "legend": [
   "card"
  ],
  "updateCmd": "node tools/fetch-wizard-aon.mjs",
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
   "minX": -813,
   "maxX": 779,
   "minY": -1430,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -743,
     "maxX": 743,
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
     "minX": -793,
     "maxX": 759,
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
  "foundry": "foundry.js",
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
   "image": "wizard/Class_Wizard_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Wizard",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-school",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Shadow_Blade_Icon.webp",
   "id": "school-red-mantis-magic-school",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "school-ars-grammatica",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "magus/Generic_Explosion_Icon.webp",
   "id": "school-battle-magic",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "school-breathtaking-influence",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "school-civic-wizardry",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "magus/Writhing_Tide_Icon.webp",
   "id": "school-corentyn-armada",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "school-gates",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "fighter/Purity_of_Body_Icon.webp",
   "id": "school-kalistrade",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "school-keen-inquiry",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "magus/Shocking_Grasp_Icon.webp",
   "id": "school-magical-technologies",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "school-mentalism",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "school-nexian-spaces",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "school-protean-form",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "school-quantic-control",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "school-rooted-wisdom",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Illusory_Self_Icon.webp",
   "id": "school-shadow-veils",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "school-thassilonian-rune-magic",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": [],
   "archetype": "runelord"
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "school-boundary",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Grim_Harvest_Icon.webp",
   "id": "school-reclamation",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "magus/Generic_Magical_Icon.webp",
   "id": "school-unified-magical-theory",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": null,
   "id": "group-thesis",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Investigation_Icon.png",
   "id": "thesis-experimental-spellshaping",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [],
   "forbids": [
    "school-thassilonian-rune-magic"
   ]
  },
  {
   "image": "wizard/Animal_Handling_Icon.png",
   "id": "thesis-improved-familiar-attunement",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [],
   "forbids": [
    "school-thassilonian-rune-magic"
   ]
  },
  {
   "image": "wizard/Arcana_Icon.png",
   "id": "thesis-spell-blending",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [],
   "forbids": [
    "school-thassilonian-rune-magic"
   ]
  },
  {
   "image": "wizard/Sleight_of_Hand_Icon.png",
   "id": "thesis-spell-substitution",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [],
   "forbids": [
    "school-thassilonian-rune-magic"
   ]
  },
  {
   "image": "wizard/Quarterstaves_Icon.png",
   "id": "thesis-staff-nexus",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [],
   "forbids": [
    "school-thassilonian-rune-magic"
   ]
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "thesis-personal-rune",
   "kind": "option",
   "group": "group-thesis",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ],
   "archetype": "Runelord"
  },
  {
   "image": null,
   "id": "group-sin",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Eyebite_Panicked_Icon.webp",
   "id": "sin-envy",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Envy",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "sin-gluttony",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Gluttony",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "sin-greed",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Greed",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "wizard/Instinctive_Charm_Icon.webp",
   "id": "sin-lust",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Lust",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "sin-pride",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Pride",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "sin-sloth",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Sloth",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "monk/Wrathful_Smite_Icon.webp",
   "id": "sin-wrath",
   "kind": "option",
   "group": "group-sin",
   "nameEn": "Wrath",
   "level": 1,
   "requires": [
    [
     "school-thassilonian-rune-magic"
    ]
   ]
  },
  {
   "image": "wizard/Disintegrate_Icon.webp",
   "id": "theme-destruction",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -273,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "theme-defense",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 343,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "theme-transgression",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -693,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Improved_Abjuration_Icon.webp",
   "id": "theme-grimoire",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 141,
   "y": 300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "theme-focus",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 21,
   "y": -300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "theme-mind",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 559,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "theme-necro",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -543,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Speak_with_Animals.webp",
   "id": "theme-familiar",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -248,
   "y": -300,
   "captionSide": "right",
   "captionW": 107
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
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 443,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-5024",
   "kind": "feat",
   "nameEn": "Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "grantedBy": "thesis-improved-familiar-attunement",
   "parentId": "theme-familiar",
   "theme": "theme-familiar",
   "x": -348,
   "y": -430,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Witch_Bolt_Icon.webp",
   "id": "feat-4577",
   "kind": "feat",
   "nameEn": "Reach Spell",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -173,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-5025",
   "kind": "feat",
   "nameEn": "Spellbook Prodigy",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 430,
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
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-4580",
   "kind": "feat",
   "nameEn": "Cantrip Expansion",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 41,
   "y": 560,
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
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 659,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-9388",
   "kind": "feat",
   "nameEn": "Elemental Defense",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 443,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-5026",
   "kind": "feat",
   "nameEn": "Energy Ablation",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 243,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "feat-4717",
   "kind": "feat",
   "nameEn": "Enhanced Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5024",
     "thesis-improved-familiar-attunement"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5024",
   "theme": "theme-familiar",
   "x": -148,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sleep_Icon.webp",
   "id": "feat-5027",
   "kind": "feat",
   "nameEn": "Nonlethal Spell",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 459,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "feat-5028",
   "kind": "feat",
   "nameEn": "Bespell Strikes",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-5029",
   "kind": "feat",
   "nameEn": "Call Wizardly Tools",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": 121,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-9389",
   "kind": "feat",
   "nameEn": "Incriminating Spell",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 459,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-5030",
   "kind": "feat",
   "nameEn": "Linked Focus",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "group-school"
    ]
   ],
   "forbids": [
    "school-unified-magical-theory"
   ],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": -79,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-5031",
   "kind": "feat",
   "nameEn": "Spell Protection Array",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 443,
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
   "parentId": "theme-necro",
   "theme": "theme-necro",
   "x": -443,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Improved_Minor_Illusion_Icon.webp",
   "id": "feat-5032",
   "kind": "feat",
   "nameEn": "Convincing Illusion",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 659,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "feat-3632",
   "kind": "feat",
   "nameEn": "Detonating Spell",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -173,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "feat-5033",
   "kind": "feat",
   "nameEn": "Explosive Arrival",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "feat-5034",
   "kind": "feat",
   "nameEn": "Irresistible Magic",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-9393",
   "kind": "feat",
   "nameEn": "Shrink Spell",
   "level": 6,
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
   "theme": "theme-defense",
   "x": 443,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-5035",
   "kind": "feat",
   "nameEn": "Split Slot",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-4602",
   "kind": "feat",
   "nameEn": "Steady Spellcasting",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 243,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-5036",
   "kind": "feat",
   "nameEn": "Advanced School Spell",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": -79,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-5037",
   "kind": "feat",
   "nameEn": "Bond Conservation",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": 121,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-4386",
   "kind": "feat",
   "nameEn": "Chaotic Spell",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -173,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-5038",
   "kind": "feat",
   "nameEn": "Form Retention",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Bladesong_Icon.webp",
   "id": "feat-4130",
   "kind": "feat",
   "nameEn": "Helt's Spelldance",
   "level": 8,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 459,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-9390",
   "kind": "feat",
   "nameEn": "Knockback Spell",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-5039",
   "kind": "feat",
   "nameEn": "Knowledge is Power (Wizard)",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 41,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "feat-9395",
   "kind": "feat",
   "nameEn": "Spellbinding Speech",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 659,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "feat-4743",
   "kind": "feat",
   "nameEn": "Overwhelming Energy",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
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
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 41,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-5040",
   "kind": "feat",
   "nameEn": "Scroll Adept",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Focused_Conjuration_Icon.webp",
   "id": "feat-9392",
   "kind": "feat",
   "nameEn": "Shared Focus",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": 121,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-9394",
   "kind": "feat",
   "nameEn": "Spatial Awareness",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-5041",
   "kind": "feat",
   "nameEn": "Clever Counterspell",
   "level": 12,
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
   "theme": "theme-defense",
   "x": 643,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Scorching_Ray_Icon.webp",
   "id": "feat-5042",
   "kind": "feat",
   "nameEn": "Forcible Energy",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -173,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-5043",
   "kind": "feat",
   "nameEn": "Keen Magical Detection",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 443,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-5044",
   "kind": "feat",
   "nameEn": "Magic Sense",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 243,
   "y": -1210,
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
   "parentId": "theme-necro",
   "theme": "theme-necro",
   "x": -643,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-9391",
   "kind": "feat",
   "nameEn": "Redirect Teleportation",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-5045",
   "kind": "feat",
   "nameEn": "Bonded Focus",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": 121,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
   "id": "feat-9387",
   "kind": "feat",
   "nameEn": "Dizzying Spell",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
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
   "theme": "theme-defense",
   "x": 643,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "feat-5046",
   "kind": "feat",
   "nameEn": "Secondary Detonation Array",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -173,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "feat-3485",
   "kind": "feat",
   "nameEn": "Sepulchral Sublimation",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-necro",
   "theme": "theme-necro",
   "x": -443,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-2731",
   "kind": "feat",
   "nameEn": "Shift Spell",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 1340,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-5047",
   "kind": "feat",
   "nameEn": "Superior Bond",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-focus",
   "theme": "theme-focus",
   "x": -79,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Flaming_Sphere_Icon.webp",
   "id": "feat-4629",
   "kind": "feat",
   "nameEn": "Effortless Concentration",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 659,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-5048",
   "kind": "feat",
   "nameEn": "Scintillating Spell",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "feat-5049",
   "kind": "feat",
   "nameEn": "Spell Tinker",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-5050",
   "kind": "feat",
   "nameEn": "Infinite Possibilities",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-5051",
   "kind": "feat",
   "nameEn": "Reprepare Spell",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 41,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-5052",
   "kind": "feat",
   "nameEn": "Second Thoughts",
   "level": 18,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": 659,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mystra_Icon.webp",
   "id": "feat-5053",
   "kind": "feat",
   "nameEn": "Archwizard's Might",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 441,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Telekinesis_Icon.webp",
   "id": "feat-1246",
   "kind": "feat",
   "nameEn": "Reclaim Spell",
   "level": 20,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-5051"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5051",
   "theme": "theme-grimoire",
   "x": -159,
   "y": 1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-5054",
   "kind": "feat",
   "nameEn": "Spell Combination",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 41,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-5055",
   "kind": "feat",
   "nameEn": "Spell Mastery",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-grimoire",
   "theme": "theme-grimoire",
   "x": 241,
   "y": 1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-5056",
   "kind": "feat",
   "nameEn": "Spellshape Mastery",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": -373,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-2759",
   "kind": "feat",
   "nameEn": "Worldsphere Gravity",
   "level": 20,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-transgression",
   "theme": "theme-transgression",
   "x": -593,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-destruction",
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
     -273,
     190
    ],
    [
     -273,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-defense",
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
     343,
     -190
    ],
    [
     343,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-transgression",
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
     -693,
     190
    ],
    [
     -693,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-grimoire",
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
     140.5,
     190
    ],
    [
     140.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-focus",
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
     21,
     -190
    ],
    [
     21,
     -300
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
     190
    ],
    [
     559,
     190
    ],
    [
     559,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-necro",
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
     -543,
     -190
    ],
    [
     -543,
     -300
    ]
   ]
  },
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
     -248,
     -190
    ],
    [
     -248,
     -300
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-4994",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -430
    ],
    [
     443,
     -430
    ]
   ]
  },
  {
   "from": "theme-familiar",
   "to": "feat-5024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -248,
     -300
    ],
    [
     -248,
     -430
    ],
    [
     -348,
     -430
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-4577",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     430
    ],
    [
     -173,
     430
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5025",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     430
    ],
    [
     241,
     430
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-4715",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     430
    ],
    [
     -373,
     430
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-4580",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     560
    ],
    [
     41,
     560
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-4997",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     560
    ],
    [
     659,
     560
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9388",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -560
    ],
    [
     443,
     -560
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-5026",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -560
    ],
    [
     243,
     -560
    ]
   ]
  },
  {
   "from": "feat-5024",
   "to": "feat-4717",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -348,
     -430
    ],
    [
     -448,
     -430
    ],
    [
     -448,
     -560
    ],
    [
     -148,
     -560
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-5027",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     560
    ],
    [
     459,
     560
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5028",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     690
    ],
    [
     -373,
     690
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5029",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -690
    ],
    [
     121,
     -690
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-9389",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     690
    ],
    [
     459,
     690
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5030",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -690
    ],
    [
     -79,
     -690
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-5031",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -690
    ],
    [
     443,
     -690
    ]
   ]
  },
  {
   "from": "theme-necro",
   "to": "feat-3483",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -543,
     -300
    ],
    [
     -543,
     -690
    ],
    [
     -443,
     -690
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-5032",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     820
    ],
    [
     659,
     820
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-3632",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     820
    ],
    [
     -173,
     820
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-5033",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     820
    ],
    [
     -593,
     820
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5034",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     820
    ],
    [
     -373,
     820
    ]
   ]
  },
  {
   "from": "feat-4994",
   "to": "feat-9393",
   "kind": "req",
   "primary": true,
   "points": [
    [
     443,
     -430
    ],
    [
     543,
     -430
    ],
    [
     543,
     -820
    ],
    [
     443,
     -820
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5035",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     820
    ],
    [
     241,
     820
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-4602",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -820
    ],
    [
     243,
     -820
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5036",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -950
    ],
    [
     -79,
     -950
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5037",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -950
    ],
    [
     121,
     -950
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-4386",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     950
    ],
    [
     -173,
     950
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5038",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     950
    ],
    [
     241,
     950
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-4130",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     950
    ],
    [
     459,
     950
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-9390",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     950
    ],
    [
     -593,
     950
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5039",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     950
    ],
    [
     41,
     950
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-9395",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     950
    ],
    [
     659,
     950
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-4743",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1080
    ],
    [
     -373,
     1080
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-4614",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1080
    ],
    [
     41,
     1080
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5040",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1080
    ],
    [
     241,
     1080
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-9392",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -1080
    ],
    [
     121,
     -1080
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-9394",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     1080
    ],
    [
     -593,
     1080
    ]
   ]
  },
  {
   "from": "feat-4994",
   "to": "feat-5041",
   "kind": "req",
   "primary": true,
   "points": [
    [
     443,
     -430
    ],
    [
     543,
     -430
    ],
    [
     543,
     -1210
    ],
    [
     643,
     -1210
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5042",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1210
    ],
    [
     -173,
     1210
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-5043",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -1210
    ],
    [
     443,
     -1210
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-5044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     343,
     -300
    ],
    [
     343,
     -1210
    ],
    [
     243,
     -1210
    ]
   ]
  },
  {
   "from": "theme-necro",
   "to": "feat-3484",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -543,
     -300
    ],
    [
     -543,
     -1210
    ],
    [
     -643,
     -1210
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-9391",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     1210
    ],
    [
     -593,
     1210
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5045",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -1340
    ],
    [
     121,
     -1340
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-9387",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1340
    ],
    [
     -373,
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
     443,
     -430
    ],
    [
     543,
     -430
    ],
    [
     543,
     -1340
    ],
    [
     643,
     -1340
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5046",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1340
    ],
    [
     -173,
     1340
    ]
   ]
  },
  {
   "from": "theme-necro",
   "to": "feat-3485",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -543,
     -300
    ],
    [
     -543,
     -1340
    ],
    [
     -443,
     -1340
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-2731",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     1340
    ],
    [
     -593,
     1340
    ]
   ]
  },
  {
   "from": "theme-focus",
   "to": "feat-5047",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     21,
     -300
    ],
    [
     21,
     -1340
    ],
    [
     -79,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-4629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     1470
    ],
    [
     659,
     1470
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5048",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1470
    ],
    [
     -373,
     1470
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5049",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1470
    ],
    [
     241,
     1470
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5050",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1600
    ],
    [
     241,
     1600
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5051",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1600
    ],
    [
     41,
     1600
    ]
   ]
  },
  {
   "from": "theme-mind",
   "to": "feat-5052",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     559,
     300
    ],
    [
     559,
     1600
    ],
    [
     659,
     1600
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1690
    ],
    [
     341,
     1690
    ],
    [
     341,
     1730
    ],
    [
     441,
     1730
    ]
   ]
  },
  {
   "from": "feat-5051",
   "to": "feat-1246",
   "kind": "req",
   "primary": true,
   "points": [
    [
     41,
     1600
    ],
    [
     -59,
     1600
    ],
    [
     -59,
     1730
    ],
    [
     -159,
     1730
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5054",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1730
    ],
    [
     41,
     1730
    ]
   ]
  },
  {
   "from": "theme-grimoire",
   "to": "feat-5055",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     140.5,
     300
    ],
    [
     141,
     300
    ],
    [
     141,
     1730
    ],
    [
     241,
     1730
    ]
   ]
  },
  {
   "from": "theme-destruction",
   "to": "feat-5056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -273,
     300
    ],
    [
     -273,
     1730
    ],
    [
     -373,
     1730
    ]
   ]
  },
  {
   "from": "theme-transgression",
   "to": "feat-2759",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -693,
     300
    ],
    [
     -693,
     1730
    ],
    [
     -593,
     1730
    ]
   ]
  }
 ]
};
