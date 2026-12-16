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
   "minX": -779,
   "maxX": 724,
   "minY": -1820,
   "maxY": 1580
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -759,
     "maxX": 704,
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
     "minX": -727,
     "maxX": 692,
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
   "image": "wizard/Class_Rogue_Assassin_Badge_Icon.png",
   "id": "school-red-mantis-magic-school",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Bard_Lore_Badge_Icon.png",
   "id": "school-ars-grammatica",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Evocation_Badge_Icon.png",
   "id": "school-battle-magic",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Enchantment_Badge_Icon.png",
   "id": "school-breathtaking-influence",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Paladin_Crown_Badge_Icon.png",
   "id": "school-civic-wizardry",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Cleric_Tempest_Badge_Icon.png",
   "id": "school-corentyn-armada",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Conjuration_Badge_Icon.png",
   "id": "school-gates",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Paladin_Devotion_Badge_Icon.png",
   "id": "school-kalistrade",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Divination_Badge_Icon.png",
   "id": "school-keen-inquiry",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Sorcerer_Storm_Sorcery_Badge_Icon.png",
   "id": "school-magical-technologies",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Warlock_Great_Old_One_Badge_Icon.png",
   "id": "school-mentalism",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Druid_Stars_Badge_Icon.png",
   "id": "school-nexian-spaces",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Transmutation_Badge_Icon.png",
   "id": "school-protean-form",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Sorcerer_Wild_Magic_Badge_Icon.png",
   "id": "school-quantic-control",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Druid_Land_Badge_Icon.png",
   "id": "school-rooted-wisdom",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Illusion_Badge_Icon.png",
   "id": "school-shadow-veils",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Warlock_Fiend_Badge_Icon.png",
   "id": "school-thassilonian-rune-magic",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": [],
   "archetype": "runelord"
  },
  {
   "image": "wizard/Class_Wizard_Abjuration_Badge_Icon.png",
   "id": "school-boundary",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Wizard_Necromancy_Badge_Icon.png",
   "id": "school-reclamation",
   "kind": "option",
   "group": "group-school",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Class_Cleric_Knowledge_Badge_Icon.png",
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
   "x": 504,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "theme-defense",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 197,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "theme-transgression",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -527,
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
   "x": 56,
   "y": -300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "theme-focus",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 492,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "theme-mind",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -364,
   "y": -300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "theme-necro",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -659,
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
   "x": -79,
   "y": 300,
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
   "x": 97,
   "y": 430,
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
   "x": -179,
   "y": 430,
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
   "x": 604,
   "y": -430,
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
   "x": 156,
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
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-destruction",
   "theme": "theme-destruction",
   "x": 404,
   "y": -430,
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
   "x": -44,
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
   "spellshape": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mind",
   "theme": "theme-mind",
   "x": -264,
   "y": -560,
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
   "x": 297,
   "y": 560,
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
   "x": 97,
   "y": 560,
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
   "x": -379,
   "y": 560,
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
   "x": -464,
   "y": -560,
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
   "x": 404,
   "y": -690,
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
   "x": 592,
   "y": 690,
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
   "x": -264,
   "y": -690,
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
   "x": 392,
   "y": 690,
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
   "x": 97,
   "y": 690,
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
   "x": -559,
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
   "x": -264,
   "y": -820,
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
   "x": 604,
   "y": -820,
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
   "x": -427,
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
   "x": 404,
   "y": -820,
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
   "x": -103,
   "y": 820,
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
   "x": 156,
   "y": -820,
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
   "x": 97,
   "y": 820,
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
   "x": 392,
   "y": 950,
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
   "x": 592,
   "y": 950,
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
   "x": 604,
   "y": -950,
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
   "x": 156,
   "y": -950,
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
   "x": -464,
   "y": -950,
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
   "x": -427,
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
   "x": -44,
   "y": -950,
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
   "x": -264,
   "y": -950,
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
   "x": 604,
   "y": -1080,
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
   "x": -44,
   "y": -1080,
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
   "x": 156,
   "y": -1080,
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
   "x": 592,
   "y": 1080,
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
   "x": -627,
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
   "x": -103,
   "y": 1210,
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
   "x": 604,
   "y": -1210,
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
   "x": 97,
   "y": 1210,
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
   "x": 297,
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
   "parentId": "theme-necro",
   "theme": "theme-necro",
   "x": -559,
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
   "x": -427,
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
   "x": 392,
   "y": 1340,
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
   "x": 404,
   "y": -1340,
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
   "x": 97,
   "y": 1340,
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
   "x": 604,
   "y": -1340,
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
   "x": -559,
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
   "x": -427,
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
   "x": 592,
   "y": 1340,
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
   "x": -264,
   "y": -1470,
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
   "x": 604,
   "y": -1470,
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
   "x": 156,
   "y": -1470,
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
   "x": 156,
   "y": -1600,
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
   "x": -44,
   "y": -1600,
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
   "x": -264,
   "y": -1600,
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
   "x": 356,
   "y": -1730,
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
   "x": -244,
   "y": -1730,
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
   "x": -44,
   "y": -1730,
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
   "x": 156,
   "y": -1730,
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
   "x": 604,
   "y": -1730,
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
   "x": -627,
   "y": 1470,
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
     -190
    ],
    [
     504,
     -190
    ],
    [
     504,
     -300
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
     190
    ],
    [
     197,
     190
    ],
    [
     197,
     300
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
     -527,
     190
    ],
    [
     -527,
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
     -190
    ],
    [
     56,
     -190
    ],
    [
     56,
     -300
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
     190
    ],
    [
     492,
     190
    ],
    [
     492,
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
     -190
    ],
    [
     -364,
     -190
    ],
    [
     -364,
     -300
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
     -659,
     -190
    ],
    [
     -659,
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
     190
    ],
    [
     -79,
     190
    ],
    [
     -79,
     300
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
     197,
     300
    ],
    [
     197,
     430
    ],
    [
     97,
     430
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
     -79,
     300
    ],
    [
     -79,
     430
    ],
    [
     -179,
     430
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
     504,
     -300
    ],
    [
     504,
     -430
    ],
    [
     604,
     -430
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
     56,
     -300
    ],
    [
     56,
     -430
    ],
    [
     156,
     -430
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
     504,
     -300
    ],
    [
     504,
     -430
    ],
    [
     404,
     -430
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
     56,
     -300
    ],
    [
     56,
     -560
    ],
    [
     -44,
     -560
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
     -364,
     -300
    ],
    [
     -364,
     -560
    ],
    [
     -264,
     -560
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
     197,
     300
    ],
    [
     197,
     560
    ],
    [
     297,
     560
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
     197,
     300
    ],
    [
     197,
     560
    ],
    [
     97,
     560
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
     -179,
     430
    ],
    [
     -279,
     430
    ],
    [
     -279,
     560
    ],
    [
     -379,
     560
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
     -364,
     -300
    ],
    [
     -364,
     -560
    ],
    [
     -464,
     -560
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
     504,
     -300
    ],
    [
     504,
     -690
    ],
    [
     404,
     -690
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
     492,
     300
    ],
    [
     492,
     690
    ],
    [
     592,
     690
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
     -364,
     -300
    ],
    [
     -364,
     -690
    ],
    [
     -264,
     -690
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
     492,
     300
    ],
    [
     492,
     690
    ],
    [
     392,
     690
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
     197,
     300
    ],
    [
     197,
     690
    ],
    [
     97,
     690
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
     -659,
     -300
    ],
    [
     -659,
     -690
    ],
    [
     -559,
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
     -364,
     -300
    ],
    [
     -364,
     -820
    ],
    [
     -264,
     -820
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
     504,
     -300
    ],
    [
     504,
     -820
    ],
    [
     604,
     -820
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
     -527,
     300
    ],
    [
     -527,
     820
    ],
    [
     -427,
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
     504,
     -300
    ],
    [
     504,
     -820
    ],
    [
     404,
     -820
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
     97,
     430
    ],
    [
     -3,
     430
    ],
    [
     -3,
     820
    ],
    [
     -103,
     820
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
     56,
     -300
    ],
    [
     56,
     -820
    ],
    [
     156,
     -820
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
     197,
     300
    ],
    [
     197,
     820
    ],
    [
     97,
     820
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
     492,
     300
    ],
    [
     492,
     950
    ],
    [
     392,
     950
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
     492,
     300
    ],
    [
     492,
     950
    ],
    [
     592,
     950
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
     504,
     -300
    ],
    [
     504,
     -950
    ],
    [
     604,
     -950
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
     56,
     -300
    ],
    [
     56,
     -950
    ],
    [
     156,
     -950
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
     -364,
     -300
    ],
    [
     -364,
     -950
    ],
    [
     -464,
     -950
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
     -527,
     300
    ],
    [
     -527,
     950
    ],
    [
     -427,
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
     56,
     -300
    ],
    [
     56,
     -950
    ],
    [
     -44,
     -950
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
     -364,
     -300
    ],
    [
     -364,
     -950
    ],
    [
     -264,
     -950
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
     504,
     -300
    ],
    [
     504,
     -1080
    ],
    [
     604,
     -1080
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
     56,
     -300
    ],
    [
     56,
     -1080
    ],
    [
     -44,
     -1080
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
     56,
     -300
    ],
    [
     56,
     -1080
    ],
    [
     156,
     -1080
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
     492,
     300
    ],
    [
     492,
     1080
    ],
    [
     592,
     1080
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
     -527,
     300
    ],
    [
     -527,
     1080
    ],
    [
     -627,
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
     97,
     430
    ],
    [
     -3,
     430
    ],
    [
     -3,
     1210
    ],
    [
     -103,
     1210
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
     504,
     -300
    ],
    [
     504,
     -1210
    ],
    [
     604,
     -1210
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
     197,
     300
    ],
    [
     197,
     1210
    ],
    [
     97,
     1210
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
     197,
     300
    ],
    [
     197,
     1210
    ],
    [
     297,
     1210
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
     -659,
     -300
    ],
    [
     -659,
     -1210
    ],
    [
     -559,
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
     -527,
     300
    ],
    [
     -527,
     1210
    ],
    [
     -427,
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
     492,
     300
    ],
    [
     492,
     1340
    ],
    [
     392,
     1340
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
     504,
     -300
    ],
    [
     504,
     -1340
    ],
    [
     404,
     -1340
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
     97,
     430
    ],
    [
     -3,
     430
    ],
    [
     -3,
     1340
    ],
    [
     97,
     1340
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
     504,
     -300
    ],
    [
     504,
     -1340
    ],
    [
     604,
     -1340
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
     -659,
     -300
    ],
    [
     -659,
     -1340
    ],
    [
     -559,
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
     -527,
     300
    ],
    [
     -527,
     1340
    ],
    [
     -427,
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
     492,
     300
    ],
    [
     492,
     1340
    ],
    [
     592,
     1340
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
     -364,
     -300
    ],
    [
     -364,
     -1470
    ],
    [
     -264,
     -1470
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
     504,
     -300
    ],
    [
     504,
     -1470
    ],
    [
     604,
     -1470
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
     56,
     -300
    ],
    [
     56,
     -1470
    ],
    [
     156,
     -1470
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
     56,
     -300
    ],
    [
     56,
     -1600
    ],
    [
     156,
     -1600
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
     56,
     -300
    ],
    [
     56,
     -1600
    ],
    [
     -44,
     -1600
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
     -364,
     -300
    ],
    [
     -364,
     -1600
    ],
    [
     -264,
     -1600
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
     56,
     -300
    ],
    [
     56,
     -1640
    ],
    [
     256,
     -1640
    ],
    [
     256,
     -1730
    ],
    [
     356,
     -1730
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
     -44,
     -1600
    ],
    [
     -144,
     -1600
    ],
    [
     -144,
     -1730
    ],
    [
     -244,
     -1730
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
     56,
     -300
    ],
    [
     56,
     -1730
    ],
    [
     -44,
     -1730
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
     56,
     -300
    ],
    [
     56,
     -1730
    ],
    [
     156,
     -1730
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
     504,
     -300
    ],
    [
     504,
     -1730
    ],
    [
     604,
     -1730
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
     -527,
     300
    ],
    [
     -527,
     1470
    ],
    [
     -627,
     1470
    ]
   ]
  }
 ]
};
