// Сгенерировано tools/build-class-aon.mjs magus — не редактируйте вручную (правьте data/magus/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "magus",
  "className": "Magus",
  "classGen": "магуса",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=74",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T05:57:26.796Z",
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
    "id": "group-study",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs magus",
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
   "minX": -988,
   "maxX": 954,
   "minY": -1560,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -962,
     "maxX": 934,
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
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -968,
     "maxX": 917,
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
   "image": "magus/Class_Wizard_Bladesinging_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Magus",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-study",
   "kind": "group",
   "level": 0
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "study-aloof-firmament",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Aloof Firmament",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Great_Weapon_Master_All_In_Icon.webp",
   "id": "study-inexorable-iron",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Inexorable Iron",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Misty_Step_Icon.webp",
   "id": "study-laughing-shadow",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Laughing Shadow",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Water_Whip_Icon.webp",
   "id": "study-resurgent-maelstrom",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Resurgent Maelstrom",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Shield_spell_Icon.webp",
   "id": "study-sparkling-targe",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Sparkling Targe",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Starry_Form_Archer_Icon.webp",
   "id": "study-starlit-span",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Starlit Span",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Grasping_Vine_Icon.webp",
   "id": "study-twisting-tree",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Twisting Tree",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Two-Weapon_Fighting_Icon.webp",
   "id": "study-twofold-tine",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Twofold Tine",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Ensnaring_Strands_Icon.webp",
   "id": "study-unfurling-brocade",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Unfurling Brocade",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Fiery_Shot_Icon.webp",
   "id": "study-volatile-spark",
   "kind": "option",
   "group": "group-study",
   "nameEn": "Volatile Spark",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Booming_Blade_Icon.webp",
   "id": "theme-spellstrike",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -120,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "magus/Bladesong_Icon.webp",
   "id": "theme-cascade",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 86,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Blade_Ward_Icon.webp",
   "id": "theme-defense",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 534,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "magus/Generic_Magical_Icon.webp",
   "id": "theme-arcana",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -568,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "theme-blade",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -562,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Magic_Arrow_Icon.webp",
   "id": "theme-ranged",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 299,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Conjure_Elemental_Water_Elemental_Icon.webp",
   "id": "theme-maelstrom",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 717,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Shocking_Grasp_Icon.webp",
   "id": "feat-9044",
   "kind": "feat",
   "nameEn": "Arcane Fists",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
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
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -468,
   "y": 430,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "magus/True_Strike_Icon.webp",
   "id": "feat-9045",
   "kind": "feat",
   "nameEn": "Magus's Analysis",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Ward_Icon.webp",
   "id": "feat-9046",
   "kind": "feat",
   "nameEn": "Raise a Tome",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 834,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Fire_Bolt_Icon.webp",
   "id": "feat-4580",
   "kind": "feat",
   "nameEn": "Cantrip Expansion",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -468,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Writhing_Tide_Icon.webp",
   "id": "feat-7466",
   "kind": "feat",
   "nameEn": "Convergent Tides",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 617,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Cat_Icon.webp",
   "id": "feat-4717",
   "kind": "feat",
   "nameEn": "Enhanced Familiar",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5024"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5024",
   "theme": "theme-arcana",
   "x": -268,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Thunderwave_Icon.webp",
   "id": "feat-9047",
   "kind": "feat",
   "nameEn": "Expansive Spellstrike",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Missile_Icon.webp",
   "id": "feat-9048",
   "kind": "feat",
   "nameEn": "Force Fang",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "magus/Riposte_Icon.webp",
   "id": "feat-9049",
   "kind": "feat",
   "nameEn": "Spell Parry",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 634,
   "y": -560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Bind_Pact_Weapon_Icon.webp",
   "id": "feat-9050",
   "kind": "feat",
   "nameEn": "Spirit Sheath",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -868,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Fire_Shield_Icon.webp",
   "id": "feat-9051",
   "kind": "feat",
   "nameEn": "Burning Cascade",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-cascade",
   "theme": "theme-cascade",
   "x": 186,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Great_Weapon_Master_Bonus_Damage_Icon.webp",
   "id": "feat-9052",
   "kind": "feat",
   "nameEn": "Devastating Spellstrike",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-inexorable-iron"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -62,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Feather_Fall_Icon.webp",
   "id": "feat-7081",
   "kind": "feat",
   "nameEn": "Distant Waterbird's Poise",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-aloof-firmament"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -862,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Distracting_Strike_Melee_Icon.webp",
   "id": "feat-9053",
   "kind": "feat",
   "nameEn": "Distracting Spellstrike",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-laughing-shadow"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -662,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Shield_Master_Block_Icon.webp",
   "id": "feat-9054",
   "kind": "feat",
   "nameEn": "Emergency Targe",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-sparkling-targe"
    ]
   ],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 434,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Generic_Explosion_Icon.webp",
   "id": "feat-9055",
   "kind": "feat",
   "nameEn": "Exploding Bullet",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-volatile-spark"
    ]
   ],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 399,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Gate_Icon.webp",
   "id": "feat-7082",
   "kind": "feat",
   "nameEn": "Heaven-Earth Encompassing Sleeves",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-unfurling-brocade"
    ]
   ],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 634,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Off-Hand_Attack_Melee_Icon.webp",
   "id": "feat-9056",
   "kind": "feat",
   "nameEn": "Recharging Flurry",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-twofold-tine"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -262,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Expeditious_Retreat_Icon.webp",
   "id": "feat-9057",
   "kind": "feat",
   "nameEn": "Running Recharge",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ice_Knife_Icon.webp",
   "id": "feat-7467",
   "kind": "feat",
   "nameEn": "Shattering Spellstrike",
   "level": 4,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "study-resurgent-maelstrom"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 817,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "feat-9058",
   "kind": "feat",
   "nameEn": "Starlit Eyes",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-starlit-span"
    ]
   ],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 199,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/War_Caster_Concentration_Icon.webp",
   "id": "feat-2857",
   "kind": "feat",
   "nameEn": "Steady Spellcasting (Magus)",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -420,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Magic_Initiate_Wizard_Icon.webp",
   "id": "feat-9059",
   "kind": "feat",
   "nameEn": "Striker's Scroll",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Trip_Attack_Melee_Icon.webp",
   "id": "feat-9060",
   "kind": "feat",
   "nameEn": "Student of the Staff",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-twisting-tree"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -462,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Counterspell_Icon.webp",
   "id": "feat-9061",
   "kind": "feat",
   "nameEn": "Conjurer's Countermeasure",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 634,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Detect_Thoughts_Icon.webp",
   "id": "feat-9062",
   "kind": "feat",
   "nameEn": "Knowledge is Power (Magus)",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Sentinel_Vengeance_Icon.webp",
   "id": "feat-5832",
   "kind": "feat",
   "nameEn": "Reactive Strike",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 234,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-9063",
   "kind": "feat",
   "nameEn": "Shielded Tome",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9046"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9046",
   "theme": "theme-defense",
   "x": 834,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Shatter_Icon.webp",
   "id": "feat-9064",
   "kind": "feat",
   "nameEn": "Spell Crash",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "feat-9065",
   "kind": "feat",
   "nameEn": "Spell Retaliation",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 434,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Destroy_Water_Icon.webp",
   "id": "feat-7468",
   "kind": "feat",
   "nameEn": "Surface Tension",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "study-resurgent-maelstrom"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 817,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Protection_from_Energy_Icon.webp",
   "id": "feat-9066",
   "kind": "feat",
   "nameEn": "Capture Magic",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-cascade",
   "theme": "theme-cascade",
   "x": -14,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Water_Whip_Pull_Icon.webp",
   "id": "feat-7469",
   "kind": "feat",
   "nameEn": "Crosscurrent Counter",
   "level": 8,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 817,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Shillelagh_Icon.webp",
   "id": "feat-9067",
   "kind": "feat",
   "nameEn": "Fused Staff",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Glyph_of_Warding_Icon.webp",
   "id": "feat-9068",
   "kind": "feat",
   "nameEn": "Runic Impression",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -468,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Sweeping_Attack_Icon.webp",
   "id": "feat-9069",
   "kind": "feat",
   "nameEn": "Spell Swipe",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Magic_Weapon_Icon.webp",
   "id": "feat-9070",
   "kind": "feat",
   "nameEn": "Standby Spell",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Slam_Water_Elemental_Icon.webp",
   "id": "feat-7470",
   "kind": "feat",
   "nameEn": "Whirlpool's Pull",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "study-resurgent-maelstrom"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 617,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Scorching_Ray_Icon.webp",
   "id": "feat-9071",
   "kind": "feat",
   "nameEn": "Cascading Ray",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Daylight_Icon.webp",
   "id": "feat-9072",
   "kind": "feat",
   "nameEn": "Dazzling Block",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-sparkling-targe"
    ]
   ],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 434,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Blink_Icon.webp",
   "id": "feat-9073",
   "kind": "feat",
   "nameEn": "Dimensional Disappearance",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-laughing-shadow"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -62,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Sneak_Attack_Ranged_Icon.webp",
   "id": "feat-9074",
   "kind": "feat",
   "nameEn": "Killshot's Report",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-volatile-spark"
    ]
   ],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 199,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Piercing_Strike_Icon.webp",
   "id": "feat-9075",
   "kind": "feat",
   "nameEn": "Lunging Spellstrike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-twisting-tree"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -462,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Multiattack_Water_Elemental_Icon.webp",
   "id": "feat-7471",
   "kind": "feat",
   "nameEn": "Maelstrom Flow",
   "level": 10,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "study-resurgent-maelstrom"
    ]
   ],
   "forbids": [],
   "parentId": "theme-maelstrom",
   "theme": "theme-maelstrom",
   "x": 617,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-9076",
   "kind": "feat",
   "nameEn": "Meteoric Spellstrike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-starlit-span"
    ]
   ],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": 399,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Arcane_Recovery_Icon.webp",
   "id": "feat-9077",
   "kind": "feat",
   "nameEn": "Rapid Recharge",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Dual_Wielder_Icon.webp",
   "id": "feat-9078",
   "kind": "feat",
   "nameEn": "Split Spellstrike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-twofold-tine"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -262,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/False_Life_Icon.webp",
   "id": "feat-9079",
   "kind": "feat",
   "nameEn": "Sustaining Steel",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-inexorable-iron"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -662,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Sunbeam_Icon.webp",
   "id": "feat-7084",
   "kind": "feat",
   "nameEn": "Unsheathing the Sword-Light",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-aloof-firmament"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blade",
   "theme": "theme-blade",
   "x": -862,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Ensnaring_Strike_Melee_Icon.webp",
   "id": "feat-7083",
   "kind": "feat",
   "nameEn": "Vermilion Threads",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "study-unfurling-brocade"
    ]
   ],
   "forbids": [],
   "parentId": "theme-defense",
   "theme": "theme-defense",
   "x": 634,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "feat-9080",
   "kind": "feat",
   "nameEn": "Conflux Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -468,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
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
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "magus/Thunderous_Smite_Icon.webp",
   "id": "feat-9081",
   "kind": "feat",
   "nameEn": "Overwhelming Spellstrike",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-9082",
   "kind": "feat",
   "nameEn": "Sprinting Spellstrike",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Blur_Icon.webp",
   "id": "feat-9083",
   "kind": "feat",
   "nameEn": "Arcane Shroud",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-cascade",
   "theme": "theme-cascade",
   "x": -14,
   "y": -1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Haste_Icon.webp",
   "id": "feat-9084",
   "kind": "feat",
   "nameEn": "Hasted Assault",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Uncanny_Dodge_Icon.webp",
   "id": "feat-9085",
   "kind": "feat",
   "nameEn": "Preternatural Parry",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9049"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9049",
   "theme": "theme-defense",
   "x": 634,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Dispel_Evil_And_Good_Break_Enchantment_Icon.webp",
   "id": "feat-9086",
   "kind": "feat",
   "nameEn": "Dispelling Spellstrike",
   "level": 16,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Crusaders_Mantle_Icon.webp",
   "id": "feat-9087",
   "kind": "feat",
   "nameEn": "Resounding Cascade",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-cascade",
   "theme": "theme-cascade",
   "x": -14,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Beacon_of_Hope_Icon.webp",
   "id": "feat-2882",
   "kind": "feat",
   "nameEn": "Conflux Wellspring",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-9080"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9080",
   "theme": "theme-arcana",
   "x": -268,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Vampiric_Touch_Icon.webp",
   "id": "feat-9088",
   "kind": "feat",
   "nameEn": "Stolen Spell",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-arcana",
   "theme": "theme-arcana",
   "x": -668,
   "y": 1600,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "magus/Chromatic_Orb_Icon.webp",
   "id": "feat-9089",
   "kind": "feat",
   "nameEn": "Versatile Spellstrike",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Disintegrate_Icon.webp",
   "id": "feat-9090",
   "kind": "feat",
   "nameEn": "Supreme Spellstrike",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -220,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Whirlwind_Attack_Icon.webp",
   "id": "feat-9091",
   "kind": "feat",
   "nameEn": "Whirlwind Spell",
   "level": 20,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spellstrike",
   "theme": "theme-spellstrike",
   "x": -20,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-spellstrike",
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
     -120,
     190
    ],
    [
     -120,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-cascade",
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
     86,
     -190
    ],
    [
     86,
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
     -190
    ],
    [
     534,
     -190
    ],
    [
     534,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-arcana",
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
     -568,
     190
    ],
    [
     -568,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-blade",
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
     -562,
     -190
    ],
    [
     -562,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-ranged",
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
     298.5,
     190
    ],
    [
     298.5,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-maelstrom",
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
     717,
     190
    ],
    [
     717,
     300
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     430
    ],
    [
     -668,
     430
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-5024",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     430
    ],
    [
     -468,
     430
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9045",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     430
    ],
    [
     -20,
     430
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9046",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -430
    ],
    [
     834,
     -430
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-4580",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     560
    ],
    [
     -468,
     560
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7466",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     560
    ],
    [
     617,
     560
    ]
   ]
  },
  {
   "from": "feat-5024",
   "to": "feat-4717",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -468,
     430
    ],
    [
     -368,
     430
    ],
    [
     -368,
     560
    ],
    [
     -268,
     560
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9047",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     560
    ],
    [
     -20,
     560
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9048",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     560
    ],
    [
     -668,
     560
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9049",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -560
    ],
    [
     634,
     -560
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9050",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     520
    ],
    [
     -768,
     520
    ],
    [
     -768,
     560
    ],
    [
     -868,
     560
    ]
   ]
  },
  {
   "from": "theme-cascade",
   "to": "feat-9051",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     -300
    ],
    [
     86,
     -690
    ],
    [
     186,
     -690
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9052",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -600
    ],
    [
     -162,
     -600
    ],
    [
     -162,
     -690
    ],
    [
     -62,
     -690
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-7081",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -600
    ],
    [
     -762,
     -600
    ],
    [
     -762,
     -690
    ],
    [
     -862,
     -690
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9053",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -690
    ],
    [
     -662,
     -690
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9054",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -690
    ],
    [
     434,
     -690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-9055",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     298.5,
     300
    ],
    [
     299,
     300
    ],
    [
     299,
     690
    ],
    [
     399,
     690
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-7082",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -690
    ],
    [
     634,
     -690
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9056",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -600
    ],
    [
     -362,
     -600
    ],
    [
     -362,
     -690
    ],
    [
     -262,
     -690
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9057",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     690
    ],
    [
     -20,
     690
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7467",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     690
    ],
    [
     817,
     690
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-9058",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     298.5,
     300
    ],
    [
     299,
     300
    ],
    [
     299,
     690
    ],
    [
     199,
     690
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-2857",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     650
    ],
    [
     -320,
     650
    ],
    [
     -320,
     690
    ],
    [
     -420,
     690
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9059",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     690
    ],
    [
     -220,
     690
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9060",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -690
    ],
    [
     -462,
     -690
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9061",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -820
    ],
    [
     634,
     -820
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9062",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     820
    ],
    [
     -668,
     820
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -730
    ],
    [
     334,
     -730
    ],
    [
     334,
     -820
    ],
    [
     234,
     -820
    ]
   ]
  },
  {
   "from": "feat-9046",
   "to": "feat-9063",
   "kind": "req",
   "primary": true,
   "points": [
    [
     834,
     -430
    ],
    [
     934,
     -430
    ],
    [
     934,
     -820
    ],
    [
     834,
     -820
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9064",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     820
    ],
    [
     -220,
     820
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9065",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -820
    ],
    [
     434,
     -820
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7468",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     820
    ],
    [
     817,
     820
    ]
   ]
  },
  {
   "from": "theme-cascade",
   "to": "feat-9066",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     -300
    ],
    [
     86,
     -950
    ],
    [
     -14,
     -950
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7469",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     950
    ],
    [
     817,
     950
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9067",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     950
    ],
    [
     -668,
     950
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9068",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     950
    ],
    [
     -468,
     950
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9069",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     950
    ],
    [
     -20,
     950
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9070",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     950
    ],
    [
     -220,
     950
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7470",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     950
    ],
    [
     617,
     950
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9071",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1080
    ],
    [
     -220,
     1080
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-9072",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -1080
    ],
    [
     434,
     -1080
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9073",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -990
    ],
    [
     -162,
     -990
    ],
    [
     -162,
     -1080
    ],
    [
     -62,
     -1080
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-9074",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     298.5,
     300
    ],
    [
     299,
     300
    ],
    [
     299,
     1080
    ],
    [
     199,
     1080
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9075",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -1080
    ],
    [
     -462,
     -1080
    ]
   ]
  },
  {
   "from": "theme-maelstrom",
   "to": "feat-7471",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     717,
     300
    ],
    [
     717,
     1080
    ],
    [
     617,
     1080
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-9076",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     298.5,
     300
    ],
    [
     299,
     300
    ],
    [
     299,
     1080
    ],
    [
     399,
     1080
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9077",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1080
    ],
    [
     -20,
     1080
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9078",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -990
    ],
    [
     -362,
     -990
    ],
    [
     -362,
     -1080
    ],
    [
     -262,
     -1080
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-9079",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -1080
    ],
    [
     -662,
     -1080
    ]
   ]
  },
  {
   "from": "theme-blade",
   "to": "feat-7084",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -562,
     -300
    ],
    [
     -562,
     -990
    ],
    [
     -762,
     -990
    ],
    [
     -762,
     -1080
    ],
    [
     -862,
     -1080
    ]
   ]
  },
  {
   "from": "theme-defense",
   "to": "feat-7083",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     534,
     -300
    ],
    [
     534,
     -1080
    ],
    [
     634,
     -1080
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9080",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     1210
    ],
    [
     -468,
     1210
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-5044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     1210
    ],
    [
     -668,
     1210
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9081",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1210
    ],
    [
     -20,
     1210
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9082",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1210
    ],
    [
     -220,
     1210
    ]
   ]
  },
  {
   "from": "theme-cascade",
   "to": "feat-9083",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     -300
    ],
    [
     86,
     -1340
    ],
    [
     -14,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9084",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1340
    ],
    [
     -220,
     1340
    ]
   ]
  },
  {
   "from": "feat-9049",
   "to": "feat-9085",
   "kind": "req",
   "primary": true,
   "points": [
    [
     634,
     -560
    ],
    [
     734,
     -560
    ],
    [
     734,
     -1340
    ],
    [
     634,
     -1340
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9086",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1470
    ],
    [
     -220,
     1470
    ]
   ]
  },
  {
   "from": "theme-cascade",
   "to": "feat-9087",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     86,
     -300
    ],
    [
     86,
     -1470
    ],
    [
     -14,
     -1470
    ]
   ]
  },
  {
   "from": "feat-9080",
   "to": "feat-2882",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -468,
     1210
    ],
    [
     -368,
     1210
    ],
    [
     -368,
     1600
    ],
    [
     -268,
     1600
    ]
   ]
  },
  {
   "from": "theme-arcana",
   "to": "feat-9088",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -568,
     300
    ],
    [
     -568,
     1600
    ],
    [
     -668,
     1600
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9089",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1600
    ],
    [
     -20,
     1600
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9090",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1730
    ],
    [
     -220,
     1730
    ]
   ]
  },
  {
   "from": "theme-spellstrike",
   "to": "feat-9091",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -120,
     300
    ],
    [
     -120,
     1730
    ],
    [
     -20,
     1730
    ]
   ]
  }
 ]
};
