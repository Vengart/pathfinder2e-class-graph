// Сгенерировано tools/build-class-aon.mjs cleric — не редактируйте вручную (правьте data/cleric/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "cleric",
  "className": "Cleric",
  "classGen": "жреца",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=33",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T14:20:10.420Z",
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
    "id": "group-doctrine",
    "compact": true
   },
   {
    "id": "group-font",
    "compact": true
   },
   {
    "id": "group-sanct",
    "optional": true,
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs cleric",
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
   "minX": -1184,
   "maxX": 1185,
   "minY": -1820,
   "maxY": 1710
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1164,
     "maxX": 1165,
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
     "minX": -1151,
     "maxX": 1151,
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
   "image": "wizard/Class_Cleric_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Cleric",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-doctrine",
   "kind": "group",
   "level": 0
  },
  {
   "image": "fighter/Great_Weapon_Fighting_Icon.webp",
   "id": "doctrine-battle-creed",
   "kind": "option",
   "group": "group-doctrine",
   "nameEn": "Battle Creed",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Magic_Initiate_Wizard_Icon.webp",
   "id": "doctrine-cloistered-cleric",
   "kind": "option",
   "group": "group-doctrine",
   "nameEn": "Cloistered Cleric",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "doctrine-warpriest",
   "kind": "option",
   "group": "group-doctrine",
   "nameEn": "Warpriest",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-font",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "font-healing",
   "kind": "option",
   "group": "group-font",
   "nameEn": "Healing Font",
   "level": 1,
   "requires": []
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "font-harmful",
   "kind": "option",
   "group": "group-font",
   "nameEn": "Harmful Font",
   "level": 1,
   "requires": []
  },
  {
   "image": null,
   "id": "group-sanct",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "sanct-holy",
   "kind": "option",
   "group": "group-sanct",
   "nameEn": "Holy",
   "level": 1,
   "requires": [],
   "sanct": "holy"
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "sanct-unholy",
   "kind": "option",
   "group": "group-sanct",
   "nameEn": "Unholy",
   "level": 1,
   "requires": [],
   "sanct": "unholy"
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "theme-font",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 565,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "theme-spellshape",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -495,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "theme-domain",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -751,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "300px-Banishing_Smite_Melee.webp",
   "id": "theme-undead",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -964,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "theme-war",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 951,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "magus/Crusaders_Mantle_Icon.webp",
   "id": "theme-symbol",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -40,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Dispel_Evil_And_Good_Break_Enchantment_Icon.webp",
   "id": "theme-sanct",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 475,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "theme-fate",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 153,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "300px-Calm_Emotions.webp",
   "id": "theme-faith",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -516,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Martial_Arts_Bonus_Unarmed_Strike_Icon.webp",
   "id": "feat-4642",
   "kind": "feat",
   "nameEn": "Deadly Simplicity",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 1051,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-4643",
   "kind": "feat",
   "nameEn": "Divine Castigation",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy",
     "sanct-unholy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 575,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4644",
   "kind": "feat",
   "nameEn": "Domain Initiate",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-domain",
   "theme": "theme-domain",
   "x": -851,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-1144",
   "kind": "feat",
   "nameEn": "False Faith",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -216,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-4645",
   "kind": "feat",
   "nameEn": "Harming Hands",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 665,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-4646",
   "kind": "feat",
   "nameEn": "Healing Hands",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Uncanny_Dodge_Icon.webp",
   "id": "feat-4647",
   "kind": "feat",
   "nameEn": "Premonition of Avoidance",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-fate",
   "theme": "theme-fate",
   "x": 53,
   "y": 430,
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
   "x": -395,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-7596",
   "kind": "feat",
   "nameEn": "Splinter Faith",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -616,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Seeming_Icon.webp",
   "id": "feat-1186",
   "kind": "feat",
   "nameEn": "Syncretism",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -416,
   "y": -430,
   "captionSide": "below",
   "captionW": 105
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
   "x": -395,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "feat-4648",
   "kind": "feat",
   "nameEn": "Communal Healing",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "feat-4649",
   "kind": "feat",
   "nameEn": "Emblazon Armament",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-symbol",
   "theme": "theme-symbol",
   "x": 60,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-4650",
   "kind": "feat",
   "nameEn": "Panic the Dead",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -864,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-4651",
   "kind": "feat",
   "nameEn": "Rapid Response",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 865,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Iron_Mind_Icon.webp",
   "id": "feat-3625",
   "kind": "feat",
   "nameEn": "Resilient Mind",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -616,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-4652",
   "kind": "feat",
   "nameEn": "Sap Life",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 665,
   "y": -560,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-4653",
   "kind": "feat",
   "nameEn": "Versatile Font",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing",
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 1065,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "feat-4654",
   "kind": "feat",
   "nameEn": "Warpriest’s Armor",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "doctrine-warpriest"
    ]
   ],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 1051,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wrathful_Smite_Icon.webp",
   "id": "feat-4655",
   "kind": "feat",
   "nameEn": "Channel Smite",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 1051,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-277",
   "kind": "feat",
   "nameEn": "Command Undead",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -864,
   "y": -690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-4656",
   "kind": "feat",
   "nameEn": "Directed Channel",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-4657",
   "kind": "feat",
   "nameEn": "Divine Infusion",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -395,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-7595",
   "kind": "feat",
   "nameEn": "Expanded Domain Initiate",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-domain",
   "theme": "theme-domain",
   "x": -851,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-3631",
   "kind": "feat",
   "nameEn": "Prayer-Touched Weapon",
   "level": 4,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-symbol",
   "theme": "theme-symbol",
   "x": 60,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "feat-4658",
   "kind": "feat",
   "nameEn": "Raise Symbol",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-symbol",
   "theme": "theme-symbol",
   "x": -340,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Steadfast_Strike_Icon.webp",
   "id": "feat-4659",
   "kind": "feat",
   "nameEn": "Restorative Strike",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 851,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-4660",
   "kind": "feat",
   "nameEn": "Sacred Ground",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing",
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 375,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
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
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -1064,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flurry_of_Blows_Topple_Icon.webp",
   "id": "feat-4661",
   "kind": "feat",
   "nameEn": "Cast Down",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -595,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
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
   "x": -395,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "feat-4662",
   "kind": "feat",
   "nameEn": "Divine Rebuttal",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 575,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Elemental_Weapon_Icon.webp",
   "id": "feat-4663",
   "kind": "feat",
   "nameEn": "Divine Weapon",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 1051,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-4664",
   "kind": "feat",
   "nameEn": "Magic Hands",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4646"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4646",
   "theme": "theme-font",
   "x": 465,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-4665",
   "kind": "feat",
   "nameEn": "Selective Energy",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 665,
   "y": -820,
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
   "x": -195,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-4666",
   "kind": "feat",
   "nameEn": "Advanced Domain",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4644"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4644",
   "theme": "theme-domain",
   "x": -1051,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-4667",
   "kind": "feat",
   "nameEn": "Cremate Undead",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -864,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-4668",
   "kind": "feat",
   "nameEn": "Emblazon Energy",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4649"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4649",
   "theme": "theme-symbol",
   "x": 60,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "feat-4669",
   "kind": "feat",
   "nameEn": "Martyr",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 265,
   "y": -950,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-4670",
   "kind": "feat",
   "nameEn": "Restorative Channel",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Bind_Pact_Weapon_Icon.webp",
   "id": "feat-4671",
   "kind": "feat",
   "nameEn": "Sanctify Armament",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy",
     "sanct-unholy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-symbol",
   "theme": "theme-symbol",
   "x": -140,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-4672",
   "kind": "feat",
   "nameEn": "Surging Focus",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-domain",
   "theme": "theme-domain",
   "x": -651,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "feat-4673",
   "kind": "feat",
   "nameEn": "Void Siphon (Cleric)",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 665,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-4674",
   "kind": "feat",
   "nameEn": "Zealous Rush",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 1051,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "feat-4675",
   "kind": "feat",
   "nameEn": "Castigating Weapon",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4643"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4643",
   "theme": "theme-sanct",
   "x": 575,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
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
   "x": -595,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Turn_the_Tide_Icon.webp",
   "id": "feat-4676",
   "kind": "feat",
   "nameEn": "Heroic Recovery",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -195,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Daylight_Icon.webp",
   "id": "feat-3639",
   "kind": "feat",
   "nameEn": "Holy Light",
   "level": 10,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 375,
   "y": 1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Undead_Thralls_Better_Summons_Icon.webp",
   "id": "feat-292",
   "kind": "feat",
   "nameEn": "Improved Command Undead",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-277"
    ],
    [
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "feat-277",
   "theme": "theme-undead",
   "x": -864,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-4677",
   "kind": "feat",
   "nameEn": "Replenishment of War",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 851,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Evasion_Icon.webp",
   "id": "feat-4678",
   "kind": "feat",
   "nameEn": "Shared Avoidance",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4647"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4647",
   "theme": "theme-fate",
   "x": 53,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-4679",
   "kind": "feat",
   "nameEn": "Shield of Faith",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4644"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4644",
   "theme": "theme-domain",
   "x": -1051,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-1705",
   "kind": "feat",
   "nameEn": "Through Spell",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -395,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-4680",
   "kind": "feat",
   "nameEn": "Defensive Recovery",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -595,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-4681",
   "kind": "feat",
   "nameEn": "Domain Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-domain",
   "theme": "theme-domain",
   "x": -851,
   "y": 1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-4682",
   "kind": "feat",
   "nameEn": "Emblazon Antimagic",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4649"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4649",
   "theme": "theme-symbol",
   "x": 60,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-4683",
   "kind": "feat",
   "nameEn": "Fortunate Relief",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-fate",
   "theme": "theme-fate",
   "x": 253,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Purity_of_Body_Icon.webp",
   "id": "feat-3640",
   "kind": "feat",
   "nameEn": "Miraculous Intervention",
   "level": 12,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -616,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Grim_Harvest_Icon.webp",
   "id": "feat-3484",
   "kind": "feat",
   "nameEn": "Necromancer's Visage",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -1064,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-4684",
   "kind": "feat",
   "nameEn": "Sapping Symbol",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4658"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4658",
   "theme": "theme-symbol",
   "x": -340,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4685",
   "kind": "feat",
   "nameEn": "Shared Replenishment",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4677"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4677",
   "theme": "theme-war",
   "x": 851,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shield_Master_Block_Icon.webp",
   "id": "feat-4686",
   "kind": "feat",
   "nameEn": "Channeling Block",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-war",
   "theme": "theme-war",
   "x": 851,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-4687",
   "kind": "feat",
   "nameEn": "Deity's Protection",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4666"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4666",
   "theme": "theme-domain",
   "x": -1051,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "feat-4688",
   "kind": "feat",
   "nameEn": "Ebb and Flow",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4653"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4653",
   "theme": "theme-font",
   "x": 1065,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-4689",
   "kind": "feat",
   "nameEn": "Fast Channel",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "font-healing",
     "font-harmful"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-4690",
   "kind": "feat",
   "nameEn": "Lasting Armament",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4671"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4671",
   "theme": "theme-symbol",
   "x": -340,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-4691",
   "kind": "feat",
   "nameEn": "Premonition of Clarity",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-fate",
   "theme": "theme-fate",
   "x": 53,
   "y": 1340,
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
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -664,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Circle_of_Death_Icon.webp",
   "id": "feat-3485",
   "kind": "feat",
   "nameEn": "Sepulchral Sublimation",
   "level": 14,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -864,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-4692",
   "kind": "feat",
   "nameEn": "Swift Banishment",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-undead",
   "theme": "theme-undead",
   "x": -1064,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Hunger_of_Hadar.webp",
   "id": "feat-4693",
   "kind": "feat",
   "nameEn": "Eternal Bane",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-unholy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 575,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-4694",
   "kind": "feat",
   "nameEn": "Eternal Blessing",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 375,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Thunderous_Smite_Icon.webp",
   "id": "feat-4695",
   "kind": "feat",
   "nameEn": "Rebounding Smite",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4655"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4655",
   "theme": "theme-war",
   "x": 1051,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-4696",
   "kind": "feat",
   "nameEn": "Remediate",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellshape",
   "theme": "theme-spellshape",
   "x": -395,
   "y": 1470,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-4697",
   "kind": "feat",
   "nameEn": "Resurrectionist",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-4698",
   "kind": "feat",
   "nameEn": "Divine Apex",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-fate",
   "theme": "theme-fate",
   "x": 253,
   "y": 1600,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-4699",
   "kind": "feat",
   "nameEn": "Echoing Channel",
   "level": 18,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-4700",
   "kind": "feat",
   "nameEn": "Improved Swift Banishment",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4692"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4692",
   "theme": "theme-undead",
   "x": -1064,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Indomitable_Icon.webp",
   "id": "feat-4701",
   "kind": "feat",
   "nameEn": "Inviolable",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-fate",
   "theme": "theme-fate",
   "x": 53,
   "y": 1600,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "magus/Generic_Magical_Icon.webp",
   "id": "feat-4702",
   "kind": "feat",
   "nameEn": "Miraculous Possibility",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -616,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-4703",
   "kind": "feat",
   "nameEn": "Shared Clarity",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4691"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4691",
   "theme": "theme-fate",
   "x": -147,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "feat-4704",
   "kind": "feat",
   "nameEn": "Avatar's Audience",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -416,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-4705",
   "kind": "feat",
   "nameEn": "Avatar's Protection",
   "level": 20,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -216,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "feat-2745",
   "kind": "feat",
   "nameEn": "Dance of Intercession",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -616,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-1243",
   "kind": "feat",
   "nameEn": "Denier of Destruction",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "font-healing"
    ]
   ],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 665,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "feat-1164",
   "kind": "feat",
   "nameEn": "Emblazon Divinity",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4649"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4649",
   "theme": "theme-symbol",
   "x": 60,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-4706",
   "kind": "feat",
   "nameEn": "Maker of Miracles",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": -816,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Conjure_Barrage.webp",
   "id": "feat-4707",
   "kind": "feat",
   "nameEn": "Spellshape Channel",
   "level": 20,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-font",
   "theme": "theme-font",
   "x": 465,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-font",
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
     564.5,
     -190
    ],
    [
     564.5,
     -300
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
     -495,
     190
    ],
    [
     -495,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-domain",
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
     -751,
     190
    ],
    [
     -751,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-undead",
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
     -964,
     -190
    ],
    [
     -964,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-war",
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
     951,
     190
    ],
    [
     951,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-symbol",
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
     -40,
     -190
    ],
    [
     -40,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-sanct",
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
     475,
     190
    ],
    [
     475,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-fate",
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
     153,
     190
    ],
    [
     153,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-faith",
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
     -516,
     -190
    ],
    [
     -516,
     -300
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4642",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     430
    ],
    [
     1051,
     430
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-4643",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     430
    ],
    [
     575,
     430
    ]
   ]
  },
  {
   "from": "theme-domain",
   "to": "feat-4644",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -751,
     300
    ],
    [
     -751,
     430
    ],
    [
     -851,
     430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-1144",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -340
    ],
    [
     -316,
     -340
    ],
    [
     -316,
     -430
    ],
    [
     -216,
     -430
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4645",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -430
    ],
    [
     665,
     -430
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4646",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -430
    ],
    [
     465,
     -430
    ]
   ]
  },
  {
   "from": "theme-fate",
   "to": "feat-4647",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     153,
     300
    ],
    [
     153,
     430
    ],
    [
     53,
     430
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
     -495,
     300
    ],
    [
     -495,
     430
    ],
    [
     -395,
     430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-7596",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -430
    ],
    [
     -616,
     -430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-1186",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -430
    ],
    [
     -416,
     -430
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
     -495,
     300
    ],
    [
     -495,
     560
    ],
    [
     -395,
     560
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4648",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -560
    ],
    [
     465,
     -560
    ]
   ]
  },
  {
   "from": "theme-symbol",
   "to": "feat-4649",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -40,
     -300
    ],
    [
     -40,
     -560
    ],
    [
     60,
     -560
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-4650",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -560
    ],
    [
     -864,
     -560
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4651",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -470
    ],
    [
     765,
     -470
    ],
    [
     765,
     -560
    ],
    [
     865,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-3625",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -560
    ],
    [
     -616,
     -560
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4652",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -560
    ],
    [
     665,
     -560
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4653",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -470
    ],
    [
     965,
     -470
    ],
    [
     965,
     -560
    ],
    [
     1065,
     -560
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4654",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     560
    ],
    [
     1051,
     560
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4655",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     690
    ],
    [
     1051,
     690
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-277",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -690
    ],
    [
     -864,
     -690
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4656",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -690
    ],
    [
     465,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4657",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     690
    ],
    [
     -395,
     690
    ]
   ]
  },
  {
   "from": "theme-domain",
   "to": "feat-7595",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -751,
     300
    ],
    [
     -751,
     690
    ],
    [
     -851,
     690
    ]
   ]
  },
  {
   "from": "theme-symbol",
   "to": "feat-3631",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -40,
     -300
    ],
    [
     -40,
     -690
    ],
    [
     60,
     -690
    ]
   ]
  },
  {
   "from": "theme-symbol",
   "to": "feat-4658",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -40,
     -300
    ],
    [
     -40,
     -690
    ],
    [
     -340,
     -690
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4659",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     690
    ],
    [
     851,
     690
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-4660",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     690
    ],
    [
     375,
     690
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-3483",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -690
    ],
    [
     -1064,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4661",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     820
    ],
    [
     -595,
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
     -495,
     300
    ],
    [
     -495,
     820
    ],
    [
     -395,
     820
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-4662",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     820
    ],
    [
     575,
     820
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4663",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     820
    ],
    [
     1051,
     820
    ]
   ]
  },
  {
   "from": "feat-4646",
   "to": "feat-4664",
   "kind": "req",
   "primary": true,
   "points": [
    [
     465,
     -430
    ],
    [
     365,
     -430
    ],
    [
     365,
     -820
    ],
    [
     465,
     -820
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4665",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -820
    ],
    [
     665,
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
     -495,
     300
    ],
    [
     -495,
     780
    ],
    [
     -295,
     780
    ],
    [
     -295,
     820
    ],
    [
     -195,
     820
    ]
   ]
  },
  {
   "from": "feat-4644",
   "to": "feat-4666",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -851,
     430
    ],
    [
     -951,
     430
    ],
    [
     -951,
     950
    ],
    [
     -1051,
     950
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-4667",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -950
    ],
    [
     -864,
     -950
    ]
   ]
  },
  {
   "from": "feat-4649",
   "to": "feat-4668",
   "kind": "req",
   "primary": true,
   "points": [
    [
     60,
     -560
    ],
    [
     160,
     -560
    ],
    [
     160,
     -950
    ],
    [
     60,
     -950
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4669",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -860
    ],
    [
     365,
     -860
    ],
    [
     365,
     -950
    ],
    [
     265,
     -950
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4670",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -950
    ],
    [
     465,
     -950
    ]
   ]
  },
  {
   "from": "theme-symbol",
   "to": "feat-4671",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -40,
     -300
    ],
    [
     -40,
     -950
    ],
    [
     -140,
     -950
    ]
   ]
  },
  {
   "from": "theme-domain",
   "to": "feat-4672",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -751,
     300
    ],
    [
     -751,
     950
    ],
    [
     -651,
     950
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4673",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -950
    ],
    [
     665,
     -950
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4674",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     950
    ],
    [
     1051,
     950
    ]
   ]
  },
  {
   "from": "feat-4643",
   "to": "feat-4675",
   "kind": "req",
   "primary": true,
   "points": [
    [
     575,
     430
    ],
    [
     675,
     430
    ],
    [
     675,
     1080
    ],
    [
     575,
     1080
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
     -495,
     300
    ],
    [
     -495,
     1080
    ],
    [
     -595,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4676",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     1040
    ],
    [
     -295,
     1040
    ],
    [
     -295,
     1080
    ],
    [
     -195,
     1080
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-3639",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     1080
    ],
    [
     375,
     1080
    ]
   ]
  },
  {
   "from": "feat-277",
   "to": "feat-292",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -864,
     -690
    ],
    [
     -764,
     -690
    ],
    [
     -764,
     -1080
    ],
    [
     -864,
     -1080
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4677",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     1080
    ],
    [
     851,
     1080
    ]
   ]
  },
  {
   "from": "feat-4647",
   "to": "feat-4678",
   "kind": "req",
   "primary": true,
   "points": [
    [
     53,
     430
    ],
    [
     -47,
     430
    ],
    [
     -47,
     1080
    ],
    [
     53,
     1080
    ]
   ]
  },
  {
   "from": "feat-4644",
   "to": "feat-4679",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -851,
     430
    ],
    [
     -951,
     430
    ],
    [
     -951,
     1080
    ],
    [
     -1051,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-1705",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     1080
    ],
    [
     -395,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4680",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     1210
    ],
    [
     -595,
     1210
    ]
   ]
  },
  {
   "from": "theme-domain",
   "to": "feat-4681",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -751,
     300
    ],
    [
     -751,
     1210
    ],
    [
     -851,
     1210
    ]
   ]
  },
  {
   "from": "feat-4649",
   "to": "feat-4682",
   "kind": "req",
   "primary": true,
   "points": [
    [
     60,
     -560
    ],
    [
     160,
     -560
    ],
    [
     160,
     -1210
    ],
    [
     60,
     -1210
    ]
   ]
  },
  {
   "from": "theme-fate",
   "to": "feat-4683",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     153,
     300
    ],
    [
     153,
     1210
    ],
    [
     253,
     1210
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-3640",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1210
    ],
    [
     -616,
     -1210
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-3484",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -1210
    ],
    [
     -1064,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4658",
   "to": "feat-4684",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -340,
     -690
    ],
    [
     -440,
     -690
    ],
    [
     -440,
     -1210
    ],
    [
     -340,
     -1210
    ]
   ]
  },
  {
   "from": "feat-4677",
   "to": "feat-4685",
   "kind": "req",
   "primary": true,
   "points": [
    [
     851,
     1080
    ],
    [
     751,
     1080
    ],
    [
     751,
     1210
    ],
    [
     851,
     1210
    ]
   ]
  },
  {
   "from": "theme-war",
   "to": "feat-4686",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     951,
     300
    ],
    [
     951,
     1340
    ],
    [
     851,
     1340
    ]
   ]
  },
  {
   "from": "feat-4666",
   "to": "feat-4687",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1051,
     950
    ],
    [
     -1151,
     950
    ],
    [
     -1151,
     1340
    ],
    [
     -1051,
     1340
    ]
   ]
  },
  {
   "from": "feat-4653",
   "to": "feat-4688",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1065,
     -560
    ],
    [
     1165,
     -560
    ],
    [
     1165,
     -1340
    ],
    [
     1065,
     -1340
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4689",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -1340
    ],
    [
     465,
     -1340
    ]
   ]
  },
  {
   "from": "feat-4671",
   "to": "feat-4690",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -140,
     -950
    ],
    [
     -240,
     -950
    ],
    [
     -240,
     -1340
    ],
    [
     -340,
     -1340
    ]
   ]
  },
  {
   "from": "theme-fate",
   "to": "feat-4691",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     153,
     300
    ],
    [
     153,
     1340
    ],
    [
     53,
     1340
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-3643",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -1250
    ],
    [
     -764,
     -1250
    ],
    [
     -764,
     -1340
    ],
    [
     -664,
     -1340
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-3485",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -1340
    ],
    [
     -864,
     -1340
    ]
   ]
  },
  {
   "from": "theme-undead",
   "to": "feat-4692",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -964,
     -300
    ],
    [
     -964,
     -1340
    ],
    [
     -1064,
     -1340
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-4693",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     1470
    ],
    [
     575,
     1470
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-4694",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     475,
     300
    ],
    [
     475,
     1470
    ],
    [
     375,
     1470
    ]
   ]
  },
  {
   "from": "feat-4655",
   "to": "feat-4695",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1051,
     690
    ],
    [
     1151,
     690
    ],
    [
     1151,
     1470
    ],
    [
     1051,
     1470
    ]
   ]
  },
  {
   "from": "theme-spellshape",
   "to": "feat-4696",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -495,
     300
    ],
    [
     -495,
     1470
    ],
    [
     -395,
     1470
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4697",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -1470
    ],
    [
     465,
     -1470
    ]
   ]
  },
  {
   "from": "theme-fate",
   "to": "feat-4698",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     153,
     300
    ],
    [
     153,
     1600
    ],
    [
     253,
     1600
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4699",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -1600
    ],
    [
     465,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4692",
   "to": "feat-4700",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1064,
     -1340
    ],
    [
     -1164,
     -1340
    ],
    [
     -1164,
     -1600
    ],
    [
     -1064,
     -1600
    ]
   ]
  },
  {
   "from": "theme-fate",
   "to": "feat-4701",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     153,
     300
    ],
    [
     153,
     1600
    ],
    [
     53,
     1600
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-4702",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1600
    ],
    [
     -616,
     -1600
    ]
   ]
  },
  {
   "from": "feat-4691",
   "to": "feat-4703",
   "kind": "req",
   "primary": true,
   "points": [
    [
     53,
     1340
    ],
    [
     -47,
     1340
    ],
    [
     -47,
     1600
    ],
    [
     -147,
     1600
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-4704",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1730
    ],
    [
     -416,
     -1730
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-4705",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1640
    ],
    [
     -316,
     -1640
    ],
    [
     -316,
     -1730
    ],
    [
     -216,
     -1730
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-2745",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1730
    ],
    [
     -616,
     -1730
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-1243",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -1730
    ],
    [
     665,
     -1730
    ]
   ]
  },
  {
   "from": "feat-4649",
   "to": "feat-1164",
   "kind": "req",
   "primary": true,
   "points": [
    [
     60,
     -560
    ],
    [
     160,
     -560
    ],
    [
     160,
     -1730
    ],
    [
     60,
     -1730
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-4706",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -516,
     -300
    ],
    [
     -516,
     -1640
    ],
    [
     -716,
     -1640
    ],
    [
     -716,
     -1730
    ],
    [
     -816,
     -1730
    ]
   ]
  },
  {
   "from": "theme-font",
   "to": "feat-4707",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     564.5,
     -300
    ],
    [
     565,
     -300
    ],
    [
     565,
     -1730
    ],
    [
     465,
     -1730
    ]
   ]
  }
 ]
};
