// Сгенерировано tools/build-class-aon.mjs thaumaturge — не редактируйте вручную (правьте data/thaumaturge/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "thaumaturge",
  "className": "Thaumaturge",
  "classGen": "тауматурга",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=69",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:18:53.592Z",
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
    "id": "group-implement",
    "multi": true,
    "limit": 1,
    "levelLimits": {
     "5": 2,
     "15": 3
    },
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs thaumaturge",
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
   "minX": -558,
   "maxX": 558,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -486,
     "maxX": 514,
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
     "minX": -538,
     "maxX": 538,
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
   "image": "wizard/Class_Warlock_Hexblade_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Thaumaturge",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-implement",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "implement-amulet",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Amulet",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "implement-bell",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Bell",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "implement-censer",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Censer",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Create_Water_Icon.webp",
   "id": "implement-chalice",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Chalice",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "implement-lantern",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Lantern",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "implement-mirror",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Mirror",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "implement-regalia",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Regalia",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "implement-shield",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Shield",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "implement-tome",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Tome",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "implement-wand",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Wand",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "implement-weapon",
   "kind": "option",
   "group": "group-implement",
   "nameEn": "Weapon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "theme-esoterica",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -86,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "theme-talisman",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -138,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "theme-implement",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 338,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "feat-8353",
   "kind": "feat",
   "nameEn": "Ammunition Thaumaturgy",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -38,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-8354",
   "kind": "feat",
   "nameEn": "Diverse Lore",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-8355",
   "kind": "feat",
   "nameEn": "Divine Disharmony",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 214,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Raven_Icon.webp",
   "id": "feat-5024",
   "kind": "feat",
   "nameEn": "Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -430,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-8356",
   "kind": "feat",
   "nameEn": "Haunt Ingenuity",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 414,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-8357",
   "kind": "feat",
   "nameEn": "Root to Life",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -386,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-8358",
   "kind": "feat",
   "nameEn": "Scroll Thaumaturgy",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -238,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-8359",
   "kind": "feat",
   "nameEn": "Call Implement",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 438,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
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
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-8360",
   "kind": "feat",
   "nameEn": "Esoteric Warden",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -386,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-8361",
   "kind": "feat",
   "nameEn": "Talisman Esoterica",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -38,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-8362",
   "kind": "feat",
   "nameEn": "Turn Away Misfortune",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-8363",
   "kind": "feat",
   "nameEn": "Breached Defenses",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/True_Strike_Icon.webp",
   "id": "feat-8364",
   "kind": "feat",
   "nameEn": "Instructive Strike",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-8365",
   "kind": "feat",
   "nameEn": "Paired Link",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 238,
   "y": 690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "feat-8366",
   "kind": "feat",
   "nameEn": "Thaumaturgic Ritualist",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -238,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-8367",
   "kind": "feat",
   "nameEn": "One More Activation",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -238,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-8368",
   "kind": "feat",
   "nameEn": "Scroll Esoterica",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8358"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8358",
   "theme": "theme-talisman",
   "x": -438,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-8369",
   "kind": "feat",
   "nameEn": "Sympathetic Vulnerabilities",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-8370",
   "kind": "feat",
   "nameEn": "Cursed Effigy",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-8371",
   "kind": "feat",
   "nameEn": "Elaborate Talisman Esoterica",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8361"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8361",
   "theme": "theme-talisman",
   "x": -38,
   "y": 950,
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
   "theme": "theme-esoterica",
   "x": 214,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-4607",
   "kind": "feat",
   "nameEn": "Know-It-All",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-8372",
   "kind": "feat",
   "nameEn": "Share Weakness",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-8373",
   "kind": "feat",
   "nameEn": "Thaumaturge's Investiture",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 438,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-8374",
   "kind": "feat",
   "nameEn": "Twin Weakness",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": -186,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-8375",
   "kind": "feat",
   "nameEn": "Elaborate Scroll Esoterica",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8368"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8368",
   "theme": "theme-talisman",
   "x": -438,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-8376",
   "kind": "feat",
   "nameEn": "Intensify Investiture",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 238,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-8377",
   "kind": "feat",
   "nameEn": "Shared Warding",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8360"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8360",
   "theme": "theme-esoterica",
   "x": -386,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-8378",
   "kind": "feat",
   "nameEn": "Thaumaturge's Demesne",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 438,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-8379",
   "kind": "feat",
   "nameEn": "Esoteric Reflexes",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 238,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-8380",
   "kind": "feat",
   "nameEn": "Grand Talisman Esoterica",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8361"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8361",
   "theme": "theme-talisman",
   "x": -38,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-8381",
   "kind": "feat",
   "nameEn": "Trespass Teleportation",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-esoterica",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-8382",
   "kind": "feat",
   "nameEn": "Implement's Flight",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 238,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-8383",
   "kind": "feat",
   "nameEn": "Seven-Part Link",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8365"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8365",
   "theme": "theme-implement",
   "x": 38,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-8384",
   "kind": "feat",
   "nameEn": "Sever Magic",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 438,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-8385",
   "kind": "feat",
   "nameEn": "Grand Scroll Esoterica",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8375"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8375",
   "theme": "theme-talisman",
   "x": -438,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "feat-8386",
   "kind": "feat",
   "nameEn": "Implement's Assault",
   "level": 18,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 438,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-8387",
   "kind": "feat",
   "nameEn": "Intense Implement",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-implement",
   "theme": "theme-implement",
   "x": 238,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Circle_of_Death_Icon.webp",
   "id": "feat-8388",
   "kind": "feat",
   "nameEn": "Ubiquitous Weakness",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8372"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8372",
   "theme": "theme-esoterica",
   "x": 14,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-8389",
   "kind": "feat",
   "nameEn": "Unlimited Demesne",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8378"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8378",
   "theme": "theme-implement",
   "x": 438,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-8390",
   "kind": "feat",
   "nameEn": "Wonder Worker",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-talisman",
   "theme": "theme-talisman",
   "x": -38,
   "y": 1730,
   "captionSide": "below",
   "captionW": 137
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-esoterica",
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
     -86,
     -190
    ],
    [
     -86,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-talisman",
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
     -138,
     190
    ],
    [
     -138,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-implement",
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
     338,
     190
    ],
    [
     338,
     300
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8353",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
    ],
    [
     -138,
     430
    ],
    [
     -38,
     430
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8354",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -430
    ],
    [
     14,
     -430
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8355",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -340
    ],
    [
     114,
     -340
    ],
    [
     114,
     -430
    ],
    [
     214,
     -430
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-5024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -430
    ],
    [
     -186,
     -430
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8356",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -340
    ],
    [
     314,
     -340
    ],
    [
     314,
     -430
    ],
    [
     414,
     -430
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8357",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -340
    ],
    [
     -286,
     -340
    ],
    [
     -286,
     -430
    ],
    [
     -386,
     -430
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8358",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
    ],
    [
     -138,
     430
    ],
    [
     -238,
     430
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8359",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     560
    ],
    [
     438,
     560
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-4717",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -560
    ],
    [
     14,
     -560
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8360",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -470
    ],
    [
     -286,
     -470
    ],
    [
     -286,
     -560
    ],
    [
     -386,
     -560
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8361",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
    ],
    [
     -138,
     560
    ],
    [
     -38,
     560
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8362",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -560
    ],
    [
     -186,
     -560
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8363",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -690
    ],
    [
     14,
     -690
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8364",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -690
    ],
    [
     -186,
     -690
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8365",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     690
    ],
    [
     238,
     690
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8366",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
    ],
    [
     -138,
     690
    ],
    [
     -238,
     690
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8367",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
    ],
    [
     -138,
     820
    ],
    [
     -238,
     820
    ]
   ]
  },
  {
   "from": "feat-8358",
   "to": "feat-8368",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -238,
     430
    ],
    [
     -338,
     430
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
   "from": "theme-esoterica",
   "to": "feat-8369",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -820
    ],
    [
     -186,
     -820
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8370",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -950
    ],
    [
     -186,
     -950
    ]
   ]
  },
  {
   "from": "feat-8361",
   "to": "feat-8371",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -38,
     560
    ],
    [
     62,
     560
    ],
    [
     62,
     950
    ],
    [
     -38,
     950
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
     14,
     -560
    ],
    [
     114,
     -560
    ],
    [
     114,
     -950
    ],
    [
     214,
     -950
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-4607",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -950
    ],
    [
     14,
     -950
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8372",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -1080
    ],
    [
     14,
     -1080
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8373",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1080
    ],
    [
     438,
     1080
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8374",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -1080
    ],
    [
     -186,
     -1080
    ]
   ]
  },
  {
   "from": "feat-8368",
   "to": "feat-8375",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -438,
     820
    ],
    [
     -538,
     820
    ],
    [
     -538,
     1210
    ],
    [
     -438,
     1210
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8376",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1210
    ],
    [
     238,
     1210
    ]
   ]
  },
  {
   "from": "feat-8360",
   "to": "feat-8377",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -386,
     -560
    ],
    [
     -486,
     -560
    ],
    [
     -486,
     -1210
    ],
    [
     -386,
     -1210
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8378",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1210
    ],
    [
     438,
     1210
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8379",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1340
    ],
    [
     238,
     1340
    ]
   ]
  },
  {
   "from": "feat-8361",
   "to": "feat-8380",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -38,
     560
    ],
    [
     62,
     560
    ],
    [
     62,
     1340
    ],
    [
     -38,
     1340
    ]
   ]
  },
  {
   "from": "theme-esoterica",
   "to": "feat-8381",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -86,
     -300
    ],
    [
     -86,
     -1340
    ],
    [
     14,
     -1340
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8382",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1470
    ],
    [
     238,
     1470
    ]
   ]
  },
  {
   "from": "feat-8365",
   "to": "feat-8383",
   "kind": "req",
   "primary": true,
   "points": [
    [
     238,
     690
    ],
    [
     138,
     690
    ],
    [
     138,
     1470
    ],
    [
     38,
     1470
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8384",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1470
    ],
    [
     438,
     1470
    ]
   ]
  },
  {
   "from": "feat-8375",
   "to": "feat-8385",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -438,
     1210
    ],
    [
     -338,
     1210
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
   "from": "theme-implement",
   "to": "feat-8386",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1600
    ],
    [
     438,
     1600
    ]
   ]
  },
  {
   "from": "theme-implement",
   "to": "feat-8387",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     338,
     300
    ],
    [
     338,
     1600
    ],
    [
     238,
     1600
    ]
   ]
  },
  {
   "from": "feat-8372",
   "to": "feat-8388",
   "kind": "req",
   "primary": true,
   "points": [
    [
     14,
     -1080
    ],
    [
     114,
     -1080
    ],
    [
     114,
     -1730
    ],
    [
     14,
     -1730
    ]
   ]
  },
  {
   "from": "feat-8378",
   "to": "feat-8389",
   "kind": "req",
   "primary": true,
   "points": [
    [
     438,
     1210
    ],
    [
     538,
     1210
    ],
    [
     538,
     1730
    ],
    [
     438,
     1730
    ]
   ]
  },
  {
   "from": "theme-talisman",
   "to": "feat-8390",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -138,
     300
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
  }
 ]
};
