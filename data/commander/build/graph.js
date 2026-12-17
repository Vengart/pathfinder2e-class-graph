// Сгенерировано tools/build-class-aon.mjs commander — не редактируйте вручную (правьте data/commander/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "commander",
  "className": "Commander",
  "classGen": "командира",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=66",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:56:03.938Z",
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
    "id": "group-tactic",
    "multi": true,
    "limit": 5,
    "levelLimits": {
     "7": 7,
     "15": 9,
     "19": 11
    },
    "bonus": {
     "id": "feat-7802",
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
  "updateCmd": "node tools/fetch-class-aon.mjs commander",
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
   "minX": -858,
   "maxX": 830,
   "minY": -1560,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -838,
     "maxX": 810,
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
     "minX": -810,
     "maxX": 810,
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
    },
    "tiers": {
     "Mobility": "Mobility Tactics",
     "Offensive": "Offensive Tactics",
     "Expert": "Expert Tactics",
     "Master": "Master Tactics",
     "Legendary": "Legendary Tactics"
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
    },
    "tiers": {
     "Mobility": "Маневрирующие тактики",
     "Offensive": "Наступательные тактики",
     "Expert": "Экспертные тактики",
     "Master": "Мастерские тактики",
     "Legendary": "Легендарные тактики"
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
    },
    "tiers": {
     "Mobility": "Мобильные тактики",
     "Offensive": "Наступательные тактики",
     "Expert": "Экспертные тактики",
     "Master": "Мастерские тактики",
     "Legendary": "Легендарные тактики"
    }
   }
  ]
 },
 "nodes": [
  {
   "image": "wizard/Class_Fighter_Battle_Master_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Commander",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-tactic",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "tactic-alley-oop",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Alley-oop",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "tactic-bloody-guillotine",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Bloody Guillotine",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "fighter/Stalkers_Flurry_Icon.webp",
   "id": "tactic-buckle-cut-blitz",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Buckle-cut blitz",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Manoeuvring_Attack_Melee_Icon.webp",
   "id": "tactic-coordinating-maneuvers",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Coordinating Maneuvers",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "tactic-corpse-crenellation",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Corpse Crenellation",
   "level": 15,
   "rarity": "uncommon",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "tactic-cry-havoc",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Cry Havoc!",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "fighter/Step_of_the_Wind_Disengage_Icon.webp",
   "id": "tactic-defensive-retreat",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Defensive Retreat",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "fighter/Menacing_Attack_Melee_Icon.webp",
   "id": "tactic-demoralizing-charge",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Demoralizing Charge",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "tactic-double-team",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Double Team",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "monk/Power_Word_Kill_Icon.webp",
   "id": "tactic-end-it",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "End it!",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "tactic-executioners-volley",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Executioner's Volley",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "fighter/Action_Surge_Icon.webp",
   "id": "tactic-for-talmandor-for-freedom",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "For Talmandor! For Freedom!",
   "level": 19,
   "rarity": "rare",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "tactic-gather-to-me",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Gather to Me!",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "tactic-insta-ballista",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Insta-Ballista",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "tactic-mirrored-wall",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Mirrored Wall",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "tactic-mountaineering-training",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Mountaineering Training",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "tactic-naval-training",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Naval Training",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "tactic-passage-of-lines",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Passage of Lines",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "fighter/Flurry_of_Blows_Push_Icon.webp",
   "id": "tactic-pincer-attack",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Pincer Attack",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "fighter/Frenzied_Strike_Icon.webp",
   "id": "tactic-piranha-assault",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Piranha Assault",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "fighter/Mobile_Shot_Icon.webp",
   "id": "tactic-pop-drop-and-lock",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Pop, Drop, and Lock",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "tactic-protective-screen",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Protective Screen",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "fighter/Volley_Icon.webp",
   "id": "tactic-ready-aim-fire",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Ready, Aim, Fire!",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "fighter/Crossbow_Expert_Point-Blank_Icon.webp",
   "id": "tactic-reload",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Reload!",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "tactic-roaring-charge",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Roaring Charge",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "tactic-sanguine-revitalization",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Sanguine Revitalization",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "fighter/Horde_Breaker_Ranged_Icon.webp",
   "id": "tactic-seek-and-destroy",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Seek and Destroy",
   "level": 7,
   "rarity": "uncommon",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "tactic-shadows-in-the-moonlight",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Shadows in the Moonlight",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Mobility"
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "tactic-shields-up",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Shields Up!",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "wizard/Grease_Icon.webp",
   "id": "tactic-slip-and-sizzle",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Slip and Sizzle",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Great_Weapon_Master_Bonus_Damage_Icon.webp",
   "id": "tactic-strike-hard",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Strike Hard!",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "fighter/Dread_Ambusher_Melee_Icon.webp",
   "id": "tactic-stupefying-raid",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Stupefying Raid",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Trip_Attack_Melee_Icon.webp",
   "id": "tactic-tactical-takedown",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Tactical Takedown",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "tier": "Offensive"
  },
  {
   "image": "fighter/Sharpshooter_Low_Ground_Icon.webp",
   "id": "tactic-take-the-high-ground",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Take the High Ground",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "tactic-the-bigger-they-are",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "The Bigger They Are",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Master"
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "tactic-valkyries-charge",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Valkyrie's Charge",
   "level": 19,
   "rarity": "common",
   "requires": [],
   "tier": "Legendary"
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "tactic-wait-for-it",
   "kind": "option",
   "group": "group-tactic",
   "nameEn": "Wait for It...",
   "level": 7,
   "rarity": "uncommon",
   "requires": [],
   "tier": "Expert"
  },
  {
   "image": "fighter/Turn_the_Tide_Icon.webp",
   "id": "theme-banner",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 610,
   "y": 300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "fighter/Generic_Tactical_Icon.webp",
   "id": "theme-analysis",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -10,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "theme-field",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -238,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "theme-companion",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 610,
   "y": -300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "feat-7792",
   "kind": "feat",
   "nameEn": "Armor Regiment Training",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -338,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Precision_Attack_Icon.webp",
   "id": "feat-4768",
   "kind": "feat",
   "nameEn": "Combat Assessment",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": 290,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wild_Shape_Panther_Icon.webp",
   "id": "feat-7793",
   "kind": "feat",
   "nameEn": "Commander's Companion",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-companion",
   "theme": "theme-companion",
   "x": 510,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "feat-7794",
   "kind": "feat",
   "nameEn": "Deceptive Tactics",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -710,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-7795",
   "kind": "feat",
   "nameEn": "Officer's Medical Training",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -138,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-7796",
   "kind": "feat",
   "nameEn": "Plant Banner",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 710,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Martial_Adept_Icon.webp",
   "id": "feat-7797",
   "kind": "feat",
   "nameEn": "Adaptive Stratagem",
   "level": 2,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -110,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-7798",
   "kind": "feat",
   "nameEn": "Defensive Swap",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -138,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-7799",
   "kind": "feat",
   "nameEn": "Guiding Shot",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -538,
   "y": -560,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-7800",
   "kind": "feat",
   "nameEn": "Rapid Assessment",
   "level": 2,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -510,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dirty_Trick_Sand_Toss_Icon.webp",
   "id": "feat-7801",
   "kind": "feat",
   "nameEn": "Set-up Strike",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -338,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-7802",
   "kind": "feat",
   "nameEn": "Tactical Expansion",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": 90,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Flourish_Icon.webp",
   "id": "feat-7803",
   "kind": "feat",
   "nameEn": "Banner Twirl",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 710,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-7804",
   "kind": "feat",
   "nameEn": "Banner's Inspiration",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 510,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-7805",
   "kind": "feat",
   "nameEn": "Observational Analysis",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4768"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4768",
   "theme": "theme-analysis",
   "x": 290,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Patient_Defence_Icon.webp",
   "id": "feat-7806",
   "kind": "feat",
   "nameEn": "Shielded Recovery",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7795"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7795",
   "theme": "theme-field",
   "x": -138,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "feat-7807",
   "kind": "feat",
   "nameEn": "Unsteadying Strike",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -338,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Elk_Icon.webp",
   "id": "feat-7808",
   "kind": "feat",
   "nameEn": "Battle-Tested Companion",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7793"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7793",
   "theme": "theme-companion",
   "x": 510,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-9512",
   "kind": "feat",
   "nameEn": "Chiardmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-7793"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7793",
   "theme": "theme-companion",
   "x": 310,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Crusaders_Mantle_Icon.webp",
   "id": "feat-7809",
   "kind": "feat",
   "nameEn": "Claim the Field",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7796"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7796",
   "theme": "theme-banner",
   "x": 710,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Fast_Hands_Icon.webp",
   "id": "feat-7810",
   "kind": "feat",
   "nameEn": "Efficient Preparation",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -110,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Expeditious_Retreat_Icon.webp",
   "id": "feat-9513",
   "kind": "feat",
   "nameEn": "Nidarrmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-7793"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7793",
   "theme": "theme-companion",
   "x": 110,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-5832",
   "kind": "feat",
   "nameEn": "Reactive Strike",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -338,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shield_Master_Block_Icon.webp",
   "id": "feat-4807",
   "kind": "feat",
   "nameEn": "Shield Warden",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -138,
   "y": -820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-7811",
   "kind": "feat",
   "nameEn": "Defiant Banner",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 510,
   "y": 950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-7812",
   "kind": "feat",
   "nameEn": "Officer's Education",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -110,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-7813",
   "kind": "feat",
   "nameEn": "Rallying Banner",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 710,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-7814",
   "kind": "feat",
   "nameEn": "Unrivaled Analysis",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7800"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7800",
   "theme": "theme-analysis",
   "x": -510,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "feat-7815",
   "kind": "feat",
   "nameEn": "Battle-Hardened Companion",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7808"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7808",
   "theme": "theme-companion",
   "x": 710,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Evasion_Icon.webp",
   "id": "feat-7816",
   "kind": "feat",
   "nameEn": "Drilled Reflexes",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": 90,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-7817",
   "kind": "feat",
   "nameEn": "Standard-Bearer's Sacrifice",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 510,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/True_Strike_Icon.webp",
   "id": "feat-7818",
   "kind": "feat",
   "nameEn": "Targeting Strike",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7799",
     "feat-7801"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7799",
   "theme": "theme-field",
   "x": -738,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-7819",
   "kind": "feat",
   "nameEn": "Fortunate Blow",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7799",
     "feat-7801"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7799",
   "theme": "theme-field",
   "x": -738,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "magus/Magic_Awareness_Icon.webp",
   "id": "feat-7820",
   "kind": "feat",
   "nameEn": "Perfected Evaluations",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7814"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7814",
   "theme": "theme-analysis",
   "x": -510,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mage_Slayer_Break_Concentration_Icon.webp",
   "id": "feat-4972",
   "kind": "feat",
   "nameEn": "Reactive Interference",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-field",
   "theme": "theme-field",
   "x": -138,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-7821",
   "kind": "feat",
   "nameEn": "Contact with the Enemy",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7797"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7797",
   "theme": "theme-analysis",
   "x": -310,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-7822",
   "kind": "feat",
   "nameEn": "Desperate Resuscitation",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7795"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7795",
   "theme": "theme-field",
   "x": -138,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-7823",
   "kind": "feat",
   "nameEn": "Quickening Banner",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 710,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-7824",
   "kind": "feat",
   "nameEn": "Confusing Commands",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7794"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7794",
   "theme": "theme-analysis",
   "x": -710,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-7825",
   "kind": "feat",
   "nameEn": "Peerless Mascot Companion",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7815"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7815",
   "theme": "theme-companion",
   "x": 710,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-7826",
   "kind": "feat",
   "nameEn": "Demand Surrender",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": 90,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Charm_Person_Icon.webp",
   "id": "feat-7827",
   "kind": "feat",
   "nameEn": "Mercenary Reversal",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-analysis",
   "theme": "theme-analysis",
   "x": -110,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-7828",
   "kind": "feat",
   "nameEn": "Practiced Reflexes",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7816"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7816",
   "theme": "theme-analysis",
   "x": 290,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Daylight_Icon.webp",
   "id": "feat-7829",
   "kind": "feat",
   "nameEn": "Glorious Banner",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 710,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-7830",
   "kind": "feat",
   "nameEn": "Pennant of Victory",
   "level": 20,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-banner",
   "theme": "theme-banner",
   "x": 510,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-banner",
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
     610,
     190
    ],
    [
     610,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-analysis",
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
     -10,
     190
    ],
    [
     -10,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-field",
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
     -238,
     -190
    ],
    [
     -238,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-companion",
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
     610,
     -190
    ],
    [
     610,
     -300
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7792",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -430
    ],
    [
     -338,
     -430
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-4768",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     430
    ],
    [
     290,
     430
    ]
   ]
  },
  {
   "from": "theme-companion",
   "to": "feat-7793",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     -300
    ],
    [
     610,
     -430
    ],
    [
     510,
     -430
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7794",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     430
    ],
    [
     -710,
     430
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7795",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -430
    ],
    [
     -138,
     -430
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7796",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     430
    ],
    [
     710,
     430
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7797",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     560
    ],
    [
     -110,
     560
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7798",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -560
    ],
    [
     -138,
     -560
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7799",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -470
    ],
    [
     -438,
     -470
    ],
    [
     -438,
     -560
    ],
    [
     -538,
     -560
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7800",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     520
    ],
    [
     -410,
     520
    ],
    [
     -410,
     560
    ],
    [
     -510,
     560
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7801",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -560
    ],
    [
     -338,
     -560
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7802",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     560
    ],
    [
     90,
     560
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7803",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     690
    ],
    [
     710,
     690
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7804",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     690
    ],
    [
     510,
     690
    ]
   ]
  },
  {
   "from": "feat-4768",
   "to": "feat-7805",
   "kind": "req",
   "primary": true,
   "points": [
    [
     290,
     430
    ],
    [
     390,
     430
    ],
    [
     390,
     690
    ],
    [
     290,
     690
    ]
   ]
  },
  {
   "from": "feat-7795",
   "to": "feat-7806",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -138,
     -430
    ],
    [
     -38,
     -430
    ],
    [
     -38,
     -690
    ],
    [
     -138,
     -690
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-7807",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -690
    ],
    [
     -338,
     -690
    ]
   ]
  },
  {
   "from": "feat-7793",
   "to": "feat-7808",
   "kind": "req",
   "primary": true,
   "points": [
    [
     510,
     -430
    ],
    [
     410,
     -430
    ],
    [
     410,
     -820
    ],
    [
     510,
     -820
    ]
   ]
  },
  {
   "from": "feat-7793",
   "to": "feat-9512",
   "kind": "req",
   "primary": true,
   "points": [
    [
     510,
     -430
    ],
    [
     410,
     -430
    ],
    [
     410,
     -820
    ],
    [
     310,
     -820
    ]
   ]
  },
  {
   "from": "feat-7796",
   "to": "feat-7809",
   "kind": "req",
   "primary": true,
   "points": [
    [
     710,
     430
    ],
    [
     810,
     430
    ],
    [
     810,
     820
    ],
    [
     710,
     820
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7810",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     820
    ],
    [
     -110,
     820
    ]
   ]
  },
  {
   "from": "feat-7793",
   "to": "feat-9513",
   "kind": "req",
   "primary": true,
   "points": [
    [
     510,
     -430
    ],
    [
     410,
     -430
    ],
    [
     410,
     -730
    ],
    [
     210,
     -730
    ],
    [
     210,
     -820
    ],
    [
     110,
     -820
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -820
    ],
    [
     -338,
     -820
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-4807",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -820
    ],
    [
     -138,
     -820
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7811",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     950
    ],
    [
     510,
     950
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7812",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     950
    ],
    [
     -110,
     950
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7813",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     950
    ],
    [
     710,
     950
    ]
   ]
  },
  {
   "from": "feat-7800",
   "to": "feat-7814",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -510,
     560
    ],
    [
     -610,
     560
    ],
    [
     -610,
     950
    ],
    [
     -510,
     950
    ]
   ]
  },
  {
   "from": "feat-7808",
   "to": "feat-7815",
   "kind": "req",
   "primary": true,
   "points": [
    [
     510,
     -820
    ],
    [
     610,
     -820
    ],
    [
     610,
     -1080
    ],
    [
     710,
     -1080
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7816",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     1080
    ],
    [
     90,
     1080
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7817",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     1080
    ],
    [
     510,
     1080
    ]
   ]
  },
  {
   "from": "feat-7799",
   "to": "feat-7818",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -538,
     -560
    ],
    [
     -638,
     -560
    ],
    [
     -638,
     -1080
    ],
    [
     -738,
     -1080
    ]
   ]
  },
  {
   "from": "feat-7799",
   "to": "feat-7819",
   "kind": "or",
   "primary": true,
   "points": [
    [
     -538,
     -560
    ],
    [
     -638,
     -560
    ],
    [
     -638,
     -1210
    ],
    [
     -738,
     -1210
    ]
   ]
  },
  {
   "from": "feat-7814",
   "to": "feat-7820",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -510,
     950
    ],
    [
     -410,
     950
    ],
    [
     -410,
     1210
    ],
    [
     -510,
     1210
    ]
   ]
  },
  {
   "from": "theme-field",
   "to": "feat-4972",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -238,
     -300
    ],
    [
     -238,
     -1210
    ],
    [
     -138,
     -1210
    ]
   ]
  },
  {
   "from": "feat-7797",
   "to": "feat-7821",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -110,
     560
    ],
    [
     -210,
     560
    ],
    [
     -210,
     1340
    ],
    [
     -310,
     1340
    ]
   ]
  },
  {
   "from": "feat-7795",
   "to": "feat-7822",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -138,
     -430
    ],
    [
     -38,
     -430
    ],
    [
     -38,
     -1340
    ],
    [
     -138,
     -1340
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7823",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     1340
    ],
    [
     710,
     1340
    ]
   ]
  },
  {
   "from": "feat-7794",
   "to": "feat-7824",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -710,
     430
    ],
    [
     -810,
     430
    ],
    [
     -810,
     1470
    ],
    [
     -710,
     1470
    ]
   ]
  },
  {
   "from": "feat-7815",
   "to": "feat-7825",
   "kind": "req",
   "primary": true,
   "points": [
    [
     710,
     -1080
    ],
    [
     810,
     -1080
    ],
    [
     810,
     -1470
    ],
    [
     710,
     -1470
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7826",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     1600
    ],
    [
     90,
     1600
    ]
   ]
  },
  {
   "from": "theme-analysis",
   "to": "feat-7827",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -10,
     300
    ],
    [
     -10,
     1600
    ],
    [
     -110,
     1600
    ]
   ]
  },
  {
   "from": "feat-7816",
   "to": "feat-7828",
   "kind": "req",
   "primary": true,
   "points": [
    [
     90,
     1080
    ],
    [
     190,
     1080
    ],
    [
     190,
     1600
    ],
    [
     290,
     1600
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7829",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     1730
    ],
    [
     710,
     1730
    ]
   ]
  },
  {
   "from": "theme-banner",
   "to": "feat-7830",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     610,
     300
    ],
    [
     610,
     1730
    ],
    [
     510,
     1730
    ]
   ]
  }
 ]
};
