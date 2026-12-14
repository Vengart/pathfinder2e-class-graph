// Сгенерировано tools/build-class-aon.mjs runesmith — не редактируйте вручную (правьте data/runesmith/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "runesmith",
  "className": "Runesmith",
  "classGen": "рунного кузнеца",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=76",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:44:58.040Z",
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
    "id": "group-rune",
    "multi": true,
    "limit": 4,
    "levelLimits": {
     "5": 6,
     "9": 8,
     "13": 10,
     "17": 12
    },
    "bonus": {
     "id": "feat-9204",
     "add": 2
    },
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs runesmith",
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
   "minX": -572,
   "maxX": 544,
   "minY": -1690,
   "maxY": 1710
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -552,
     "maxX": 524,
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
       "level": 16,
       "y": -1340
      },
      {
       "level": 18,
       "y": -1470
      },
      {
       "level": 20,
       "y": -1600
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -547,
     "maxX": 501,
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
   "image": "wizard/Class_Fighter_Eldritch_Knight_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Runesmith",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-rune",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Knock_Icon.webp",
   "id": "rune-aiuen-the-elf-gate-key",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Aiuen, The Elf-Gate Key",
   "level": 17,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "rune-astillu-rune-of-submersion",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Astillu, Rune of Submersion",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Fire_Bolt_Icon.webp",
   "id": "rune-atryl-rune-of-fire",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Atryl, Rune of Fire",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Action_Surge_Icon.webp",
   "id": "rune-av-diacritic-rune-of-succession",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Av-, Diacritic Rune of Succession",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "rune-baruiel-rune-of-holds-bravery",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Baruiel, Rune of Hold's Bravery",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "rune-camonica-rune-of-perplexity",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Camonica, Rune of Perplexity",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "rune-cruonign-rune-of-leeching",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Cruonign, Rune of Leeching",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "rune-eck-diacritic-rune-of-phantasma",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Eck-, Diacritic Rune of Phantasma",
   "level": 13,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "rune-en-diacritic-rune-of-expansion",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "En-, Diacritic Rune of Expansion",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Magic_Weapon_Icon.webp",
   "id": "rune-esvadir-rune-of-whetstones",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Esvadir, Rune of Whetstones",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Telekinesis_Icon.webp",
   "id": "rune-feikris-rune-of-gravity",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Feikris, Rune of Gravity",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "rune-fob-diacritic-rune-of-doubling",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Fob-, Diacritic Rune of Doubling",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "rune-germantria-rune-of-partnership",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Germantria, Rune of Partnership",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Defence_Icon.webp",
   "id": "rune-holtrik-rune-of-dwarven-ramparts",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Holtrik, Rune of Dwarven Ramparts",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "rune-ichelsu-rune-of-observation",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ichelsu, Rune of Observation",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "rune-inth-diacritic-rune-of-corruption",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Inth-, Diacritic Rune of Corruption",
   "level": 13,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "rune-jurroz-rune-of-dragon-fury",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Jurroz, Rune of Dragon Fury",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "rune-kit-diacritic-rune-of-mercy",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Kit-, Diacritic Rune of Mercy",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "rune-kojastri-rune-of-insulation",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Kojastri, Rune of Insulation",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "rune-ledria-rune-of-appeal",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ledria, Rune of Appeal",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Ray_of_Frost_Icon.webp",
   "id": "rune-lyskel-rune-of-frost",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Lyskel, Rune of Frost",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "rune-marssyl-rune-of-impact",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Marssyl, Rune of Impact",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "rune-nesh-diacritic-rune-of-contingency",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Nesh-, Diacritic Rune of Contingency",
   "level": 13,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "rune-ochygholl-the-poisoned-star",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ochygholl, The Poisoned Star",
   "level": 17,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "rune-oljinex-rune-of-cowards-bane",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Oljinex, Rune of Cowards' Bane",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Tashas_Hideous_Laughter_Icon.webp",
   "id": "rune-oraloq-rune-of-inarticulateness",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Oraloq, Rune of Inarticulateness",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "rune-per-diacritic-rune-of-continuum",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Per-, Diacritic Rune of Continuum",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "rune-piteregrin-rune-of-transposition",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Piteregrin, Rune of Transposition",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "rune-pluuna-rune-of-illumination",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Pluuna, Rune of Illumination",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "rune-ranshu-rune-of-thunder",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ranshu, Rune of Thunder",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "rune-rehgog-rune-of-bestial-might",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Rehgog, Rune of Bestial Might",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "rune-rovan-seal-of-the-dead-vault",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Rovan, Seal of the Dead Vault",
   "level": 17,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Thunderous_Smite_Icon.webp",
   "id": "rune-sar-diacritic-rune-of-righteousness",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Sar-, Diacritic Rune of Righteousness",
   "level": 13,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "rune-sertum-rune-of-preparedness",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Sertum, Rune of Preparedness",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "rune-sun-diacritic-rune-of-preservation",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Sun-, Diacritic Rune of Preservation",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Acid_Splash_Icon.webp",
   "id": "rune-thullax-rune-of-corrosion",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Thullax, Rune of Corrosion",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "rune-ti-diacritic-rune-of-fundaments",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ti-, Diacritic Rune of Fundaments",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Friends_Icon.webp",
   "id": "rune-tilus-rune-of-vocabulary",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Tilus, Rune of Vocabulary",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "rune-trolistri-rune-of-forlorn-sorrow",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Trolistri, Rune of Forlorn Sorrow",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "rune-ulgatus-rune-of-restraint",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ulgatus, Rune of Restraint",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Scorching_Ray_Icon.webp",
   "id": "rune-ur-diacritic-rune-of-intensity",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Ur-, Diacritic Rune of Intensity",
   "level": 5,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "rune-xinsala-the-well-of-virtues",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Xinsala, The Well of Virtues",
   "level": 17,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Crusaders_Mantle_Icon.webp",
   "id": "rune-yudici-rune-of-remonstrance",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Yudici, Rune of Remonstrance",
   "level": 9,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "rune-zohk-rune-of-homecoming",
   "kind": "option",
   "group": "group-rune",
   "nameEn": "Zohk, Rune of Homecoming",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "theme-invoke",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -352,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "theme-trace",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -147,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "theme-lore",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 324,
   "y": -300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "theme-stone",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 301,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-9168",
   "kind": "feat",
   "nameEn": "Backup Runic Enhancement",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Booming_Blade_Icon.webp",
   "id": "feat-9169",
   "kind": "feat",
   "nameEn": "Engraving Strike",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-9170",
   "kind": "feat",
   "nameEn": "Glyph Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 24,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "feat-9171",
   "kind": "feat",
   "nameEn": "Remote Detonation",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -452,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-9172",
   "kind": "feat",
   "nameEn": "Rune Ward",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-9173",
   "kind": "feat",
   "nameEn": "Rune-Singer",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -252,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-9174",
   "kind": "feat",
   "nameEn": "Seek the Hidden Glyphs",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "feat-9175",
   "kind": "feat",
   "nameEn": "Smithing Weapons",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": 153,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-9176",
   "kind": "feat",
   "nameEn": "Enhanced Glyph Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9170"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9170",
   "theme": "theme-lore",
   "x": 24,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shield_Master_Block_Icon.webp",
   "id": "feat-9177",
   "kind": "feat",
   "nameEn": "Fortifying Knock",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-9178",
   "kind": "feat",
   "nameEn": "Invisible Ink",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-9179",
   "kind": "feat",
   "nameEn": "Pattern Flight",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Ki-Empowered_Strikes_Icon.webp",
   "id": "feat-9180",
   "kind": "feat",
   "nameEn": "Runic Tattoo",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-9181",
   "kind": "feat",
   "nameEn": "Artist's Attendance",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-9182",
   "kind": "feat",
   "nameEn": "Ghostly Resonance",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-9183",
   "kind": "feat",
   "nameEn": "Song of Glorious Invocation",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9173"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9173",
   "theme": "theme-invoke",
   "x": -252,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-9184",
   "kind": "feat",
   "nameEn": "Terrifying Invocation",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -452,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-9185",
   "kind": "feat",
   "nameEn": "Transpose Etching",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Minor_Illusion_Icon.webp",
   "id": "feat-9186",
   "kind": "feat",
   "nameEn": "Writing on the Wall",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-9187",
   "kind": "feat",
   "nameEn": "Diacritic Fluency",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "rune-av-diacritic-rune-of-succession",
     "rune-en-diacritic-rune-of-expansion",
     "rune-fob-diacritic-rune-of-doubling",
     "rune-kit-diacritic-rune-of-mercy",
     "rune-per-diacritic-rune-of-continuum",
     "rune-sun-diacritic-rune-of-preservation",
     "rune-ti-diacritic-rune-of-fundaments",
     "rune-ur-diacritic-rune-of-intensity",
     "rune-eck-diacritic-rune-of-phantasma",
     "rune-inth-diacritic-rune-of-corruption",
     "rune-nesh-diacritic-rune-of-contingency",
     "rune-sar-diacritic-rune-of-righteousness"
    ]
   ],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Manoeuvring_Attack_Melee_Icon.webp",
   "id": "feat-9188",
   "kind": "feat",
   "nameEn": "Engraving Maneuver",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "feat-9189",
   "kind": "feat",
   "nameEn": "Runic Reprisal",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9177"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9177",
   "theme": "theme-trace",
   "x": -447,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-9190",
   "kind": "feat",
   "nameEn": "Tracing Trance",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-9191",
   "kind": "feat",
   "nameEn": "Vital Compound Invocation",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -252,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-9192",
   "kind": "feat",
   "nameEn": "Words, Fly Free",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9180"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9180",
   "theme": "theme-lore",
   "x": 424,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-9193",
   "kind": "feat",
   "nameEn": "Drawn in Vital Ink",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-9194",
   "kind": "feat",
   "nameEn": "Edifying Trace",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-9195",
   "kind": "feat",
   "nameEn": "Elemental Revision",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-9196",
   "kind": "feat",
   "nameEn": "Swiping Trace",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-9197",
   "kind": "feat",
   "nameEn": "Chain of Words",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -252,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-9198",
   "kind": "feat",
   "nameEn": "Clashing Compound Invocation",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -452,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Fiery_Shot_Icon.webp",
   "id": "feat-9199",
   "kind": "feat",
   "nameEn": "Overloaded Ammunition",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "feat-9200",
   "kind": "feat",
   "nameEn": "Prodigal Rune-Singer",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9173"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9173",
   "theme": "theme-invoke",
   "x": -52,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-9201",
   "kind": "feat",
   "nameEn": "Runic Correspondence",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-9202",
   "kind": "feat",
   "nameEn": "Astral Compound Invocation",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -452,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Arrow_Icon.webp",
   "id": "feat-9203",
   "kind": "feat",
   "nameEn": "Distant Invocation",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -252,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-9204",
   "kind": "feat",
   "nameEn": "Expanded Glossary",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-9205",
   "kind": "feat",
   "nameEn": "Orbiting Runestone",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 401,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-9206",
   "kind": "feat",
   "nameEn": "Dance of Bloody Ink",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -47,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-9207",
   "kind": "feat",
   "nameEn": "Define the Canvas",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 401,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Gate_Icon.webp",
   "id": "feat-9208",
   "kind": "feat",
   "nameEn": "Henge Gate",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 201,
   "y": 1340,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/True_Strike_Icon.webp",
   "id": "feat-9209",
   "kind": "feat",
   "nameEn": "Unerring Runic Attraction",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-trace",
   "theme": "theme-trace",
   "x": -247,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-9210",
   "kind": "feat",
   "nameEn": "By Your Name",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-9211",
   "kind": "feat",
   "nameEn": "Maze of Runes",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 201,
   "y": 1470,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-9212",
   "kind": "feat",
   "nameEn": "Return Unto Runes",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 401,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-9213",
   "kind": "feat",
   "nameEn": "Runesight",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -1340,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Disintegrate_Icon.webp",
   "id": "feat-9214",
   "kind": "feat",
   "nameEn": "Annihilating Compound Invocation",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -452,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-9215",
   "kind": "feat",
   "nameEn": "Living Lexicon",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 224,
   "y": -1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-9216",
   "kind": "feat",
   "nameEn": "Unbounded Invocations",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-invoke",
   "theme": "theme-invoke",
   "x": -252,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-9217",
   "kind": "feat",
   "nameEn": "Forge New Word",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-lore",
   "theme": "theme-lore",
   "x": 424,
   "y": -1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-9218",
   "kind": "feat",
   "nameEn": "Generational Rune-Singer",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9200"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9200",
   "theme": "theme-invoke",
   "x": -52,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
   "id": "feat-9219",
   "kind": "feat",
   "nameEn": "Shades of Meaning",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9187"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9187",
   "theme": "theme-lore",
   "x": 224,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_passive_feature_Icon.webp",
   "id": "feat-9220",
   "kind": "feat",
   "nameEn": "Stone Forge of the First",
   "level": 20,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stone",
   "theme": "theme-stone",
   "x": 201,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-invoke",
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
     -352,
     -190
    ],
    [
     -352,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-trace",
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
     -147,
     190
    ],
    [
     -147,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-lore",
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
     324,
     -190
    ],
    [
     324,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-stone",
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
     301,
     190
    ],
    [
     301,
     300
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9168",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -430
    ],
    [
     424,
     -430
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9169",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     430
    ],
    [
     -47,
     430
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9170",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -340
    ],
    [
     124,
     -340
    ],
    [
     124,
     -430
    ],
    [
     24,
     -430
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9171",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -430
    ],
    [
     -452,
     -430
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9172",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     430
    ],
    [
     -247,
     430
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9173",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -430
    ],
    [
     -252,
     -430
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9174",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -430
    ],
    [
     224,
     -430
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9175",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     390
    ],
    [
     53,
     390
    ],
    [
     53,
     430
    ],
    [
     153,
     430
    ]
   ]
  },
  {
   "from": "feat-9170",
   "to": "feat-9176",
   "kind": "req",
   "primary": true,
   "points": [
    [
     24,
     -430
    ],
    [
     -76,
     -430
    ],
    [
     -76,
     -560
    ],
    [
     24,
     -560
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9177",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     560
    ],
    [
     -247,
     560
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9178",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -560
    ],
    [
     224,
     -560
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9179",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     560
    ],
    [
     -47,
     560
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9180",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -560
    ],
    [
     424,
     -560
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9181",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     690
    ],
    [
     -247,
     690
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9182",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -690
    ],
    [
     224,
     -690
    ]
   ]
  },
  {
   "from": "feat-9173",
   "to": "feat-9183",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -252,
     -430
    ],
    [
     -152,
     -430
    ],
    [
     -152,
     -690
    ],
    [
     -252,
     -690
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9184",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -690
    ],
    [
     -452,
     -690
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9185",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     690
    ],
    [
     -47,
     690
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9186",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -690
    ],
    [
     424,
     -690
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9187",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -820
    ],
    [
     224,
     -820
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9188",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     820
    ],
    [
     -47,
     820
    ]
   ]
  },
  {
   "from": "feat-9177",
   "to": "feat-9189",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -247,
     560
    ],
    [
     -347,
     560
    ],
    [
     -347,
     820
    ],
    [
     -447,
     820
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9190",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     820
    ],
    [
     -247,
     820
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9191",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -820
    ],
    [
     -252,
     -820
    ]
   ]
  },
  {
   "from": "feat-9180",
   "to": "feat-9192",
   "kind": "req",
   "primary": true,
   "points": [
    [
     424,
     -560
    ],
    [
     524,
     -560
    ],
    [
     524,
     -820
    ],
    [
     424,
     -820
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9193",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -950
    ],
    [
     424,
     -950
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9194",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     950
    ],
    [
     -47,
     950
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9195",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -950
    ],
    [
     224,
     -950
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9196",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     950
    ],
    [
     -247,
     950
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9197",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1080
    ],
    [
     -252,
     -1080
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9198",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1080
    ],
    [
     -452,
     -1080
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9199",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     1080
    ],
    [
     -47,
     1080
    ]
   ]
  },
  {
   "from": "feat-9173",
   "to": "feat-9200",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -252,
     -430
    ],
    [
     -152,
     -430
    ],
    [
     -152,
     -1080
    ],
    [
     -52,
     -1080
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9201",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1080
    ],
    [
     424,
     -1080
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9202",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1210
    ],
    [
     -452,
     -1210
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9203",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1210
    ],
    [
     -252,
     -1210
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9204",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1210
    ],
    [
     224,
     -1210
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9205",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1210
    ],
    [
     401,
     1210
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9206",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     1340
    ],
    [
     -47,
     1340
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9207",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1340
    ],
    [
     401,
     1340
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9208",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1340
    ],
    [
     201,
     1340
    ]
   ]
  },
  {
   "from": "theme-trace",
   "to": "feat-9209",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -147,
     300
    ],
    [
     -147,
     1340
    ],
    [
     -247,
     1340
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9210",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1340
    ],
    [
     224,
     -1340
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9211",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1470
    ],
    [
     201,
     1470
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9212",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1470
    ],
    [
     401,
     1470
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9213",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1340
    ],
    [
     424,
     -1340
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9214",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1470
    ],
    [
     -452,
     -1470
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9215",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1470
    ],
    [
     224,
     -1470
    ]
   ]
  },
  {
   "from": "theme-invoke",
   "to": "feat-9216",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -352,
     -300
    ],
    [
     -352,
     -1470
    ],
    [
     -252,
     -1470
    ]
   ]
  },
  {
   "from": "theme-lore",
   "to": "feat-9217",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     324,
     -300
    ],
    [
     324,
     -1600
    ],
    [
     424,
     -1600
    ]
   ]
  },
  {
   "from": "feat-9200",
   "to": "feat-9218",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -52,
     -1080
    ],
    [
     48,
     -1080
    ],
    [
     48,
     -1600
    ],
    [
     -52,
     -1600
    ]
   ]
  },
  {
   "from": "feat-9187",
   "to": "feat-9219",
   "kind": "req",
   "primary": true,
   "points": [
    [
     224,
     -820
    ],
    [
     124,
     -820
    ],
    [
     124,
     -1600
    ],
    [
     224,
     -1600
    ]
   ]
  },
  {
   "from": "theme-stone",
   "to": "feat-9220",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     301,
     300
    ],
    [
     301,
     1600
    ],
    [
     201,
     1600
    ]
   ]
  }
 ]
};
