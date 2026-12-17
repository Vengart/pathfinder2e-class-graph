// Сгенерировано tools/build-class-aon.mjs rogue — не редактируйте вручную (правьте data/rogue/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "rogue",
  "className": "Rogue",
  "classGen": "плута",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=37",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T14:44:41.476Z",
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
    "id": "group-racket",
    "compact": true
   },
   {
    "id": "group-trickster",
    "showWith": "racket-eldritch-trickster",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs rogue",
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
   "minX": -1455,
   "maxX": 1465,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1435,
     "maxX": 1445,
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
     "minX": -1396,
     "maxX": 1424,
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
   "image": "wizard/Class_Rogue_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Rogue",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-racket",
   "kind": "group",
   "level": 0
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "racket-avenger",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Avenger",
   "level": 1,
   "rarity": "common",
   "requires": [],
   "archetype": "Avengers"
  },
  {
   "image": "wizard/Minor_Illusion_Icon.webp",
   "id": "racket-eldritch-trickster",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Eldritch Trickster",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Seeming_Icon.webp",
   "id": "racket-mastermind",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Mastermind",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Menacing_Attack_Melee_Icon.webp",
   "id": "racket-ruffian",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Ruffian",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Rakish_Audacity_Icon.webp",
   "id": "racket-scoundrel",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Scoundrel",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Knock_Icon.webp",
   "id": "racket-thief",
   "kind": "option",
   "group": "group-racket",
   "nameEn": "Thief",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-trickster",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "tradition-arcane",
   "kind": "option",
   "group": "group-trickster",
   "nameEn": "Arcane",
   "level": 1,
   "requires": [
    [
     "racket-eldritch-trickster"
    ]
   ]
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "tradition-divine",
   "kind": "option",
   "group": "group-trickster",
   "nameEn": "Divine",
   "level": 1,
   "requires": [
    [
     "racket-eldritch-trickster"
    ]
   ]
  },
  {
   "image": "wizard/Phantasmal_Killer_Icon.webp",
   "id": "tradition-occult",
   "kind": "option",
   "group": "group-trickster",
   "nameEn": "Occult",
   "level": 1,
   "requires": [
    [
     "racket-eldritch-trickster"
    ]
   ]
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "tradition-primal",
   "kind": "option",
   "group": "group-trickster",
   "nameEn": "Primal",
   "level": 1,
   "requires": [
    [
     "racket-eldritch-trickster"
    ]
   ]
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "theme-mobility",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -720,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "theme-stealth",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -23,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Sneak_Attack_Melee_Icon.webp",
   "id": "theme-sneak",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1024,
   "y": 300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "monk/Stunning_Strike_Unarmed_Icon.webp",
   "id": "theme-debil",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -72,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "theme-feint",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 576,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "theme-brute",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1045,
   "y": -300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "monk/Fast_Hands_Icon.webp",
   "id": "theme-thief",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -627,
   "y": -300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "theme-tools",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 625,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Deflect_Missiles_Redirect_Icon.webp",
   "id": "theme-ranged",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1235,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "theme-magic",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1196,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "magus/Uncanny_Dodge_Icon.webp",
   "id": "feat-4916",
   "kind": "feat",
   "nameEn": "Nimble Dodge",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Goading_Attack_Melee_Icon.webp",
   "id": "feat-4917",
   "kind": "feat",
   "nameEn": "Overextending Feint",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 476,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dirty_Trick_Sand_Toss_Icon.webp",
   "id": "feat-4918",
   "kind": "feat",
   "nameEn": "Plant Evidence",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -727,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-4919",
   "kind": "feat",
   "nameEn": "Trap Finder",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tools",
   "theme": "theme-tools",
   "x": 725,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Advanced_Unarmoured_Movement_Icon.webp",
   "id": "feat-4920",
   "kind": "feat",
   "nameEn": "Tumble Behind (Rogue)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -620,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Two-Weapon_Fighting_Icon.webp",
   "id": "feat-4921",
   "kind": "feat",
   "nameEn": "Twin Feint",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Maintain_Intimidating_Presence_Icon.webp",
   "id": "feat-4922",
   "kind": "feat",
   "nameEn": "You're Next",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 945,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-4923",
   "kind": "feat",
   "nameEn": "Brutal Beating",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-ruffian"
    ]
   ],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 945,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Flourish_Icon.webp",
   "id": "feat-4924",
   "kind": "feat",
   "nameEn": "Clever Gambit",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-mastermind"
    ]
   ],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 476,
   "y": 560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Distracting_Strike_Melee_Icon.webp",
   "id": "feat-4925",
   "kind": "feat",
   "nameEn": "Distracting Feint",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-scoundrel"
    ]
   ],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Panache_Icon.webp",
   "id": "feat-2266",
   "kind": "feat",
   "nameEn": "Fane's Fourberie",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 276,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-556",
   "kind": "feat",
   "nameEn": "Minor Magic",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": -1296,
   "y": 560,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Fast_Movement_Icon.webp",
   "id": "feat-4926",
   "kind": "feat",
   "nameEn": "Mobility",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 560,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "fighter/Action_Surge_Icon.webp",
   "id": "feat-4869",
   "kind": "feat",
   "nameEn": "Quick Draw",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -727,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-4927",
   "kind": "feat",
   "nameEn": "Strong Arm",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Pushing_Attack_Melee_Icon.webp",
   "id": "feat-4928",
   "kind": "feat",
   "nameEn": "Unbalancing Blow",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-thief"
    ]
   ],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dread_Ambusher_Melee_Icon.webp",
   "id": "feat-4929",
   "kind": "feat",
   "nameEn": "Underhanded Assault",
   "level": 2,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": 77,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-560",
   "kind": "feat",
   "nameEn": "Battle Assessment",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 1124,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
   "id": "feat-4126",
   "kind": "feat",
   "nameEn": "Devrin's Dazzling Diversion",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-4930",
   "kind": "feat",
   "nameEn": "Dread Striker",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Polearm_Master_Bonus_Attack_Icon.webp",
   "id": "feat-7237",
   "kind": "feat",
   "nameEn": "Haft Striker Stance",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 945,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Grand_Slam_Icon.webp",
   "id": "feat-4931",
   "kind": "feat",
   "nameEn": "Head Stomp",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1345,
   "y": -690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Booming_Blade_Icon.webp",
   "id": "feat-562",
   "kind": "feat",
   "nameEn": "Magical Trickster",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "levelWith": {
    "id": "racket-eldritch-trickster",
    "level": 2
   },
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": -1296,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "feat-4044",
   "kind": "feat",
   "nameEn": "Masquerade of Seasons Stance",
   "level": 4,
   "actions": "1",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 276,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Main_Hand_Attack_Icon.webp",
   "id": "feat-4932",
   "kind": "feat",
   "nameEn": "Mug",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -690,
   "captionSide": "below",
   "captionW": 32
  },
  {
   "image": "wizard/Ray_of_Sickness_Icon.webp",
   "id": "feat-4933",
   "kind": "feat",
   "nameEn": "Poison Weapon",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tools",
   "theme": "theme-tools",
   "x": 325,
   "y": -690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-4934",
   "kind": "feat",
   "nameEn": "Predictable!",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 476,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Dash_Icon.webp",
   "id": "feat-4935",
   "kind": "feat",
   "nameEn": "Reactive Pursuit",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-4936",
   "kind": "feat",
   "nameEn": "Sabotage",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tools",
   "theme": "theme-tools",
   "x": 525,
   "y": -690,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-4937",
   "kind": "feat",
   "nameEn": "Scoundrel's Surprise",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tools",
   "theme": "theme-tools",
   "x": 725,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hunters_Mark_Icon.webp",
   "id": "feat-4876",
   "kind": "feat",
   "nameEn": "Scout's Warning",
   "level": 4,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": 77,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-4938",
   "kind": "feat",
   "nameEn": "The Harder They Fall (Rogue)",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-4939",
   "kind": "feat",
   "nameEn": "Twin Distraction",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4921"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4921",
   "theme": "theme-feint",
   "x": 876,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-4940",
   "kind": "feat",
   "nameEn": "Analyze Weakness",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 1324,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Prepare_Icon.webp",
   "id": "feat-4941",
   "kind": "feat",
   "nameEn": "Anticipate Ambush",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": 77,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "feat-4942",
   "kind": "feat",
   "nameEn": "Far Throw",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1335,
   "y": -820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-9009",
   "kind": "feat",
   "nameEn": "Fog Cloak",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-4943",
   "kind": "feat",
   "nameEn": "Gang Up",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 1124,
   "y": 820,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "monk/Unarmoured_Movement_Icon.webp",
   "id": "feat-4944",
   "kind": "feat",
   "nameEn": "Light Step",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -620,
   "y": 820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Fancy_Footwork_Icon.webp",
   "id": "feat-4045",
   "kind": "feat",
   "nameEn": "Pirouette",
   "level": 6,
   "actions": "5",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4044"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4044",
   "theme": "theme-feint",
   "x": 76,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Shove_Icon.webp",
   "id": "feat-4945",
   "kind": "feat",
   "nameEn": "Shove Down",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 945,
   "y": -820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "fighter/Mobile_Shot_Icon.webp",
   "id": "feat-4880",
   "kind": "feat",
   "nameEn": "Skirmish Strike",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1135,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-2206",
   "kind": "feat",
   "nameEn": "Slice and Swipe",
   "level": 6,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -327,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Disarming_Attack_Melee_Icon.webp",
   "id": "feat-4946",
   "kind": "feat",
   "nameEn": "Sly Disarm",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "magus/Water_Whip_Pull_Icon.webp",
   "id": "feat-2268",
   "kind": "feat",
   "nameEn": "Stella's Stab and Snag",
   "level": 6,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -727,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-4947",
   "kind": "feat",
   "nameEn": "Twist The Knife",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 924,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Eyebite_Panicked_Icon.webp",
   "id": "feat-4948",
   "kind": "feat",
   "nameEn": "Watch Your Back",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "feat-2207",
   "kind": "feat",
   "nameEn": "Ambushing Knockdown",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "racket-ruffian"
    ]
   ],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 945,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-4809",
   "kind": "feat",
   "nameEn": "Blind-Fight",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -323,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Sharpshooter_All_In_Icon.webp",
   "id": "feat-4949",
   "kind": "feat",
   "nameEn": "Bullseye",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1335,
   "y": -950,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-4950",
   "kind": "feat",
   "nameEn": "Delay Trap",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tools",
   "theme": "theme-tools",
   "x": 525,
   "y": -950,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-4046",
   "kind": "feat",
   "nameEn": "Grand Dance",
   "level": 8,
   "actions": "2",
   "rarity": "rare",
   "legacy": true,
   "requires": [
    [
     "feat-4044"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4044",
   "theme": "theme-feint",
   "x": 76,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-4951",
   "kind": "feat",
   "nameEn": "Improved Poison Weapon",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4933"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4933",
   "theme": "theme-tools",
   "x": 325,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Exceptional_Training_Icon.webp",
   "id": "feat-4952",
   "kind": "feat",
   "nameEn": "Inspired Stratagem",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-1797",
   "kind": "feat",
   "nameEn": "Loaner Spell",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": -1296,
   "y": 950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Evasion_Icon.webp",
   "id": "feat-4953",
   "kind": "feat",
   "nameEn": "Nimble Roll",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4916"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4916",
   "theme": "theme-mobility",
   "x": -1020,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Opportunity_Attack_Icon.webp",
   "id": "feat-4954",
   "kind": "feat",
   "nameEn": "Opportune Backstab",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "feat-4955",
   "kind": "feat",
   "nameEn": "Predictive Purchase (Rogue)",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Curving_Shot_Icon.webp",
   "id": "feat-4956",
   "kind": "feat",
   "nameEn": "Ricochet Stance (Rogue)",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1135,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Tavern_Brawler_Icon.webp",
   "id": "feat-9010",
   "kind": "feat",
   "nameEn": "Sawtooth Grapple",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Redirect_Attack_Icon.webp",
   "id": "feat-4957",
   "kind": "feat",
   "nameEn": "Sidestep",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 950,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "fighter/Precision_Attack_Icon.webp",
   "id": "feat-4958",
   "kind": "feat",
   "nameEn": "Sly Striker",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 924,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Cloud_of_Daggers_Icon.webp",
   "id": "feat-2208",
   "kind": "feat",
   "nameEn": "Subtle Shank",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4869"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4869",
   "theme": "theme-thief",
   "x": -927,
   "y": -950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-4959",
   "kind": "feat",
   "nameEn": "Swipe Souvenir",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -727,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Shadow_Step_Icon.webp",
   "id": "feat-4960",
   "kind": "feat",
   "nameEn": "Tactical Entry",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": 77,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Generic_Threat_Icon.webp",
   "id": "feat-4131",
   "kind": "feat",
   "nameEn": "Dazzling Display",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mage_Slayer_Break_Concentration_Icon.webp",
   "id": "feat-2209",
   "kind": "feat",
   "nameEn": "Deny Support",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 1124,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "feat-1801",
   "kind": "feat",
   "nameEn": "Eldritch Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "racket-eldritch-trickster"
    ]
   ],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": 428,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Pommel_Strike_Icon.webp",
   "id": "feat-7238",
   "kind": "feat",
   "nameEn": "Haft Beatdown",
   "level": 10,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7237"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7237",
   "theme": "theme-brute",
   "x": 945,
   "y": -1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-9011",
   "kind": "feat",
   "nameEn": "Heartless Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": 28,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-4961",
   "kind": "feat",
   "nameEn": "Methodical Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-mastermind"
    ]
   ],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": -172,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Mobile_Evade_Opportunity_Attack_Icon.webp",
   "id": "feat-4962",
   "kind": "feat",
   "nameEn": "Nimble Strike",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4953"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4953",
   "theme": "theme-mobility",
   "x": -1020,
   "y": 1080,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-4963",
   "kind": "feat",
   "nameEn": "Precise Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-thief"
    ]
   ],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": -372,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Invisibility_spell_Icon.webp",
   "id": "feat-4964",
   "kind": "feat",
   "nameEn": "Sneak Adept",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Manoeuvring_Attack_Melee_Icon.webp",
   "id": "feat-4965",
   "kind": "feat",
   "nameEn": "Tactical Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-scoundrel"
    ]
   ],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": -572,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hamstring_Shot_Icon.webp",
   "id": "feat-4966",
   "kind": "feat",
   "nameEn": "Vicious Debilitations",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "racket-ruffian"
    ]
   ],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": 228,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Frenzied_Strike_Icon.webp",
   "id": "feat-4967",
   "kind": "feat",
   "nameEn": "Bloody Debilitation",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": 28,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-2210",
   "kind": "feat",
   "nameEn": "Coordinated Distraction",
   "level": 12,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weakening_Strike_Icon.webp",
   "id": "feat-4968",
   "kind": "feat",
   "nameEn": "Critical Debilitation",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": -172,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Cloudkill_Icon.webp",
   "id": "feat-1151",
   "kind": "feat",
   "nameEn": "Deadly Poison Weapon",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-4951"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4951",
   "theme": "theme-tools",
   "x": 525,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "feat-4969",
   "kind": "feat",
   "nameEn": "Fantastic Leap",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-4970",
   "kind": "feat",
   "nameEn": "Felling Shot",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ranged",
   "theme": "theme-ranged",
   "x": -1335,
   "y": -1210,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Generic_Tactical_Icon.webp",
   "id": "feat-4971",
   "kind": "feat",
   "nameEn": "Preparation",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 924,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Sentinel_Opportunity_Advantage_Icon.webp",
   "id": "feat-4972",
   "kind": "feat",
   "nameEn": "Reactive Interference",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 1124,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Sneak_Attack_Ranged_Icon.webp",
   "id": "feat-4973",
   "kind": "feat",
   "nameEn": "Ricochet Feint",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4956"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4956",
   "theme": "theme-ranged",
   "x": -935,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Diving_Strike_Icon.webp",
   "id": "feat-4974",
   "kind": "feat",
   "nameEn": "Spring from the Shadows",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Slow_Fall_Icon.webp",
   "id": "feat-4975",
   "kind": "feat",
   "nameEn": "Defensive Roll",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -620,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Blindness_Icon.webp",
   "id": "feat-4976",
   "kind": "feat",
   "nameEn": "Instant Opening",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-4977",
   "kind": "feat",
   "nameEn": "Leave An Opening",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 476,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-4898",
   "kind": "feat",
   "nameEn": "Sense the Unseen",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": 77,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-4978",
   "kind": "feat",
   "nameEn": "Stay Down!",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-brute",
   "theme": "theme-brute",
   "x": 1145,
   "y": -1340,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Disguise_Self_Icon.webp",
   "id": "feat-4979",
   "kind": "feat",
   "nameEn": "Blank Slate",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 476,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Wind_Walk_Icon.webp",
   "id": "feat-4980",
   "kind": "feat",
   "nameEn": "Cloud Step",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -620,
   "y": 1470,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-4981",
   "kind": "feat",
   "nameEn": "Cognitive Loophole",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 676,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "feat-9013",
   "kind": "feat",
   "nameEn": "Cutthroat Grapple",
   "level": 16,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-9010"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9010",
   "theme": "theme-brute",
   "x": 1145,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Eldritch_Strike_Icon.webp",
   "id": "feat-4982",
   "kind": "feat",
   "nameEn": "Dispelling Slice",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": -1096,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-4983",
   "kind": "feat",
   "nameEn": "Perfect Distraction",
   "level": 16,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-feint",
   "theme": "theme-feint",
   "x": 276,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Phantasmal_Force_Icon.webp",
   "id": "feat-4984",
   "kind": "feat",
   "nameEn": "Reconstruct The Scene",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-1808",
   "kind": "feat",
   "nameEn": "Steal Spell",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-1797"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1797",
   "theme": "theme-magic",
   "x": -1296,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Evasive_Footwork_Icon.webp",
   "id": "feat-4985",
   "kind": "feat",
   "nameEn": "Swift Elusion",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 1470,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-4986",
   "kind": "feat",
   "nameEn": "Implausible Infiltration",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -820,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-4987",
   "kind": "feat",
   "nameEn": "Implausible Purchase (Rogue)",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4955"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4955",
   "theme": "theme-thief",
   "x": -327,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brutal_Critical_Icon.webp",
   "id": "feat-4988",
   "kind": "feat",
   "nameEn": "Powerful Sneak",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sneak",
   "theme": "theme-sneak",
   "x": 924,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Deflect_Missiles_Icon.webp",
   "id": "feat-9015",
   "kind": "feat",
   "nameEn": "Sanguine Evasion",
   "level": 18,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mobility",
   "theme": "theme-mobility",
   "x": -620,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-1165",
   "kind": "feat",
   "nameEn": "Enduring Debilitation",
   "level": 20,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-debil",
   "theme": "theme-debil",
   "x": 28,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-2748",
   "kind": "feat",
   "nameEn": "Extradimensional Stash",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -527,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-4989",
   "kind": "feat",
   "nameEn": "Hidden Paragon",
   "level": 20,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-stealth",
   "theme": "theme-stealth",
   "x": -123,
   "y": -1730,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/True_Strike_Icon.webp",
   "id": "feat-4990",
   "kind": "feat",
   "nameEn": "Impossible Striker",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4958"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4958",
   "theme": "theme-sneak",
   "x": 924,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Illusory_Self_Icon.webp",
   "id": "feat-4991",
   "kind": "feat",
   "nameEn": "Reactive Distraction",
   "level": 20,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4983"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4983",
   "theme": "theme-feint",
   "x": 276,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-1249",
   "kind": "feat",
   "nameEn": "Steal Essence",
   "level": 20,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-thief",
   "theme": "theme-thief",
   "x": -727,
   "y": -1730,
   "captionSide": "below",
   "captionW": 137
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-mobility",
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
     -720,
     190
    ],
    [
     -720,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-stealth",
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
     -23,
     -190
    ],
    [
     -23,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-sneak",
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
     1024,
     190
    ],
    [
     1024,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-debil",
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
     -72,
     190
    ],
    [
     -72,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-feint",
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
     576,
     190
    ],
    [
     576,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-brute",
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
     1045,
     -190
    ],
    [
     1045,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-thief",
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
     -627,
     -190
    ],
    [
     -627,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-tools",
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
     625,
     -190
    ],
    [
     625,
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
     -190
    ],
    [
     -1235,
     -190
    ],
    [
     -1235,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-magic",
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
     -1196,
     190
    ],
    [
     -1196,
     300
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4916",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     430
    ],
    [
     -820,
     430
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4917",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     430
    ],
    [
     476,
     430
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4918",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -430
    ],
    [
     -727,
     -430
    ]
   ]
  },
  {
   "from": "theme-tools",
   "to": "feat-4919",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     625,
     -300
    ],
    [
     625,
     -430
    ],
    [
     725,
     -430
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4920",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     430
    ],
    [
     -620,
     430
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4921",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     430
    ],
    [
     676,
     430
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4922",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -430
    ],
    [
     945,
     -430
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4923",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -560
    ],
    [
     945,
     -560
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4924",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     560
    ],
    [
     476,
     560
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4925",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     560
    ],
    [
     676,
     560
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-2266",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     520
    ],
    [
     376,
     520
    ],
    [
     376,
     560
    ],
    [
     276,
     560
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-556",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     560
    ],
    [
     -1296,
     560
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4926",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     560
    ],
    [
     -820,
     560
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4869",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -560
    ],
    [
     -727,
     -560
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4927",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -560
    ],
    [
     1145,
     -560
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4928",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -560
    ],
    [
     -527,
     -560
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4929",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -560
    ],
    [
     77,
     -560
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-560",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     690
    ],
    [
     1124,
     690
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4126",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     690
    ],
    [
     676,
     690
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4930",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -690
    ],
    [
     -123,
     -690
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-7237",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -690
    ],
    [
     945,
     -690
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4931",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -600
    ],
    [
     1245,
     -600
    ],
    [
     1245,
     -690
    ],
    [
     1345,
     -690
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-562",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     690
    ],
    [
     -1296,
     690
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4044",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     650
    ],
    [
     376,
     650
    ],
    [
     376,
     690
    ],
    [
     276,
     690
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4932",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -690
    ],
    [
     -527,
     -690
    ]
   ]
  },
  {
   "from": "theme-tools",
   "to": "feat-4933",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     625,
     -300
    ],
    [
     625,
     -600
    ],
    [
     425,
     -600
    ],
    [
     425,
     -690
    ],
    [
     325,
     -690
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4934",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     690
    ],
    [
     476,
     690
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4935",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     690
    ],
    [
     -820,
     690
    ]
   ]
  },
  {
   "from": "theme-tools",
   "to": "feat-4936",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     625,
     -300
    ],
    [
     625,
     -690
    ],
    [
     525,
     -690
    ]
   ]
  },
  {
   "from": "theme-tools",
   "to": "feat-4937",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     625,
     -300
    ],
    [
     625,
     -690
    ],
    [
     725,
     -690
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4876",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -690
    ],
    [
     77,
     -690
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4938",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -690
    ],
    [
     1145,
     -690
    ]
   ]
  },
  {
   "from": "feat-4921",
   "to": "feat-4939",
   "kind": "req",
   "primary": true,
   "points": [
    [
     676,
     430
    ],
    [
     776,
     430
    ],
    [
     776,
     690
    ],
    [
     876,
     690
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4940",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     780
    ],
    [
     1224,
     780
    ],
    [
     1224,
     820
    ],
    [
     1324,
     820
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4941",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -820
    ],
    [
     77,
     -820
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4942",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1235,
     -300
    ],
    [
     -1235,
     -820
    ],
    [
     -1335,
     -820
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-9009",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -820
    ],
    [
     -123,
     -820
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4943",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     820
    ],
    [
     1124,
     820
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4944",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     820
    ],
    [
     -620,
     820
    ]
   ]
  },
  {
   "from": "feat-4044",
   "to": "feat-4045",
   "kind": "req",
   "primary": true,
   "points": [
    [
     276,
     690
    ],
    [
     176,
     690
    ],
    [
     176,
     820
    ],
    [
     76,
     820
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4945",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -820
    ],
    [
     945,
     -820
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4880",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1235,
     -300
    ],
    [
     -1235,
     -820
    ],
    [
     -1135,
     -820
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-2206",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -730
    ],
    [
     -427,
     -730
    ],
    [
     -427,
     -820
    ],
    [
     -327,
     -820
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4946",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -820
    ],
    [
     -527,
     -820
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-2268",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -820
    ],
    [
     -727,
     -820
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4947",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     820
    ],
    [
     924,
     820
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4948",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -820
    ],
    [
     1145,
     -820
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-2207",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -950
    ],
    [
     945,
     -950
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4809",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -860
    ],
    [
     -223,
     -860
    ],
    [
     -223,
     -950
    ],
    [
     -323,
     -950
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4949",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1235,
     -300
    ],
    [
     -1235,
     -950
    ],
    [
     -1335,
     -950
    ]
   ]
  },
  {
   "from": "theme-tools",
   "to": "feat-4950",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     625,
     -300
    ],
    [
     625,
     -950
    ],
    [
     525,
     -950
    ]
   ]
  },
  {
   "from": "feat-4044",
   "to": "feat-4046",
   "kind": "req",
   "primary": true,
   "points": [
    [
     276,
     690
    ],
    [
     176,
     690
    ],
    [
     176,
     950
    ],
    [
     76,
     950
    ]
   ]
  },
  {
   "from": "feat-4933",
   "to": "feat-4951",
   "kind": "req",
   "primary": true,
   "points": [
    [
     325,
     -690
    ],
    [
     225,
     -690
    ],
    [
     225,
     -950
    ],
    [
     325,
     -950
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4952",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     950
    ],
    [
     676,
     950
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-1797",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     950
    ],
    [
     -1296,
     950
    ]
   ]
  },
  {
   "from": "feat-4916",
   "to": "feat-4953",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -820,
     430
    ],
    [
     -920,
     430
    ],
    [
     -920,
     950
    ],
    [
     -1020,
     950
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4954",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -950
    ],
    [
     -123,
     -950
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4955",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -950
    ],
    [
     -527,
     -950
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4956",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1235,
     -300
    ],
    [
     -1235,
     -950
    ],
    [
     -1135,
     -950
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-9010",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -950
    ],
    [
     1145,
     -950
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4957",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     950
    ],
    [
     -820,
     950
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4958",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     950
    ],
    [
     924,
     950
    ]
   ]
  },
  {
   "from": "feat-4869",
   "to": "feat-2208",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -727,
     -560
    ],
    [
     -827,
     -560
    ],
    [
     -827,
     -950
    ],
    [
     -927,
     -950
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4959",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -950
    ],
    [
     -727,
     -950
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4960",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -950
    ],
    [
     77,
     -950
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4131",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -1080
    ],
    [
     1145,
     -1080
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-2209",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     1080
    ],
    [
     1124,
     1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-1801",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1040
    ],
    [
     328,
     1040
    ],
    [
     328,
     1080
    ],
    [
     428,
     1080
    ]
   ]
  },
  {
   "from": "feat-7237",
   "to": "feat-7238",
   "kind": "req",
   "primary": true,
   "points": [
    [
     945,
     -690
    ],
    [
     845,
     -690
    ],
    [
     845,
     -1080
    ],
    [
     945,
     -1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-9011",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1080
    ],
    [
     28,
     1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4961",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1080
    ],
    [
     -172,
     1080
    ]
   ]
  },
  {
   "from": "feat-4953",
   "to": "feat-4962",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1020,
     950
    ],
    [
     -1120,
     950
    ],
    [
     -1120,
     1080
    ],
    [
     -1020,
     1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4963",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1040
    ],
    [
     -272,
     1040
    ],
    [
     -272,
     1080
    ],
    [
     -372,
     1080
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4964",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -1080
    ],
    [
     -123,
     -1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4965",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1040
    ],
    [
     -472,
     1040
    ],
    [
     -472,
     1080
    ],
    [
     -572,
     1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4966",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1040
    ],
    [
     128,
     1040
    ],
    [
     128,
     1080
    ],
    [
     228,
     1080
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4967",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1210
    ],
    [
     28,
     1210
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-2210",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1210
    ],
    [
     676,
     1210
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-4968",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1210
    ],
    [
     -172,
     1210
    ]
   ]
  },
  {
   "from": "feat-4951",
   "to": "feat-1151",
   "kind": "req",
   "primary": true,
   "points": [
    [
     325,
     -950
    ],
    [
     425,
     -950
    ],
    [
     425,
     -1210
    ],
    [
     525,
     -1210
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4969",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1210
    ],
    [
     -820,
     1210
    ]
   ]
  },
  {
   "from": "theme-ranged",
   "to": "feat-4970",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1235,
     -300
    ],
    [
     -1235,
     -1210
    ],
    [
     -1335,
     -1210
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4971",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     1210
    ],
    [
     924,
     1210
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4972",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     1210
    ],
    [
     1124,
     1210
    ]
   ]
  },
  {
   "from": "feat-4956",
   "to": "feat-4973",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1135,
     -950
    ],
    [
     -1035,
     -950
    ],
    [
     -1035,
     -1210
    ],
    [
     -935,
     -1210
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4974",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -1210
    ],
    [
     -123,
     -1210
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4975",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1340
    ],
    [
     -620,
     1340
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4976",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1340
    ],
    [
     676,
     1340
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4977",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1340
    ],
    [
     476,
     1340
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4898",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -1340
    ],
    [
     77,
     -1340
    ]
   ]
  },
  {
   "from": "theme-brute",
   "to": "feat-4978",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1045,
     -300
    ],
    [
     1045,
     -1340
    ],
    [
     1145,
     -1340
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4979",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1470
    ],
    [
     476,
     1470
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4980",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1470
    ],
    [
     -620,
     1470
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4981",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1470
    ],
    [
     676,
     1470
    ]
   ]
  },
  {
   "from": "feat-9010",
   "to": "feat-9013",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1145,
     -950
    ],
    [
     1245,
     -950
    ],
    [
     1245,
     -1470
    ],
    [
     1145,
     -1470
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-4982",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1196,
     300
    ],
    [
     -1196,
     1470
    ],
    [
     -1096,
     1470
    ]
   ]
  },
  {
   "from": "theme-feint",
   "to": "feat-4983",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     576,
     300
    ],
    [
     576,
     1430
    ],
    [
     376,
     1430
    ],
    [
     376,
     1470
    ],
    [
     276,
     1470
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-4984",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -1470
    ],
    [
     -527,
     -1470
    ]
   ]
  },
  {
   "from": "feat-1797",
   "to": "feat-1808",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1296,
     950
    ],
    [
     -1396,
     950
    ],
    [
     -1396,
     1470
    ],
    [
     -1296,
     1470
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4985",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1470
    ],
    [
     -820,
     1470
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-4986",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1600
    ],
    [
     -820,
     1600
    ]
   ]
  },
  {
   "from": "feat-4955",
   "to": "feat-4987",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -527,
     -950
    ],
    [
     -427,
     -950
    ],
    [
     -427,
     -1600
    ],
    [
     -327,
     -1600
    ]
   ]
  },
  {
   "from": "theme-sneak",
   "to": "feat-4988",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1024,
     300
    ],
    [
     1024,
     1600
    ],
    [
     924,
     1600
    ]
   ]
  },
  {
   "from": "theme-mobility",
   "to": "feat-9015",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -720,
     300
    ],
    [
     -720,
     1600
    ],
    [
     -620,
     1600
    ]
   ]
  },
  {
   "from": "theme-debil",
   "to": "feat-1165",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -72,
     300
    ],
    [
     -72,
     1730
    ],
    [
     28,
     1730
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-2748",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -1730
    ],
    [
     -527,
     -1730
    ]
   ]
  },
  {
   "from": "theme-stealth",
   "to": "feat-4989",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -23,
     -300
    ],
    [
     -23,
     -1730
    ],
    [
     -123,
     -1730
    ]
   ]
  },
  {
   "from": "feat-4958",
   "to": "feat-4990",
   "kind": "req",
   "primary": true,
   "points": [
    [
     924,
     950
    ],
    [
     824,
     950
    ],
    [
     824,
     1730
    ],
    [
     924,
     1730
    ]
   ]
  },
  {
   "from": "feat-4983",
   "to": "feat-4991",
   "kind": "req",
   "primary": true,
   "points": [
    [
     276,
     1470
    ],
    [
     176,
     1470
    ],
    [
     176,
     1730
    ],
    [
     276,
     1730
    ]
   ]
  },
  {
   "from": "theme-thief",
   "to": "feat-1249",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -627,
     -300
    ],
    [
     -627,
     -1730
    ],
    [
     -727,
     -1730
    ]
   ]
  }
 ]
};
