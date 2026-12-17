// Сгенерировано tools/build-class-aon.mjs summoner — не редактируйте вручную (правьте data/summoner/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "summoner",
  "className": "Summoner",
  "classGen": "призывателя",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=77",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:07:46.051Z",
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
    "id": "group-eidolon",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs summoner",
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
   "minX": -766,
   "maxX": 738,
   "minY": -1690,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -718,
     "maxX": 718,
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
      }
     ]
    },
    {
     "v": 1,
     "after": 86,
     "start": 365,
     "minX": -746,
     "maxX": 701,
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
   "image": "wizard/Class_Wizard_Conjuration_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Summoner",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-eidolon",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Evards_Black_Tentacles_Icon.webp",
   "id": "eidolon-aberrant",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Aberrant",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "eidolon-angel",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Angel",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "eidolon-anger-phantom",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Anger Phantom",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolf_Icon.webp",
   "id": "eidolon-beast",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Beast",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "eidolon-construct",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Construct",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Hellish_Rebuke_Icon.webp",
   "id": "eidolon-demon",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Demon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "eidolon-devotion-phantom",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Devotion Phantom",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Starry_Form_Dragon_Icon.webp",
   "id": "eidolon-dragon",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Dragon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "eidolon-elemental",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Elemental",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "eidolon-fey",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Fey",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Acid_Splash_Icon.webp",
   "id": "eidolon-ooze",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Ooze",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "eidolon-plant",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Plant",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "eidolon-psychopomp",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Psychopomp",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "eidolon-swarm",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Swarm",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Animate_Dead_Icon.webp",
   "id": "eidolon-undead",
   "kind": "option",
   "group": "group-eidolon",
   "nameEn": "Undead",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "theme-form",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 318,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Tigers_Bloodlust_Icon.webp",
   "id": "theme-attack",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -518,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "theme-tandem",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -346,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Planar_Binding_Icon.webp",
   "id": "theme-magic",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 501,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "feat-9221",
   "kind": "feat",
   "nameEn": "Advanced Weaponry",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-9222",
   "kind": "feat",
   "nameEn": "Dual Studies",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 601,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Harmony_of_Fire_and_Water_Icon.webp",
   "id": "feat-9223",
   "kind": "feat",
   "nameEn": "Energy Heart",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 18,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Third_Eye_Darkvision_Icon.webp",
   "id": "feat-9224",
   "kind": "feat",
   "nameEn": "Expanded Senses",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-9225",
   "kind": "feat",
   "nameEn": "Extend Boost",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Feather_Fall_Icon.webp",
   "id": "feat-9226",
   "kind": "feat",
   "nameEn": "Glider Form",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 618,
   "y": -430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Symbiotic_Entity_Icon.webp",
   "id": "feat-9227",
   "kind": "feat",
   "nameEn": "Meld Into Eidolon",
   "level": 1,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -46,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-9228",
   "kind": "feat",
   "nameEn": "Unfetter Eidolon",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-9229",
   "kind": "feat",
   "nameEn": "Alacritous Action",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -618,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Water_Whip_Icon.webp",
   "id": "feat-9230",
   "kind": "feat",
   "nameEn": "Amphibious Form",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "feat-9231",
   "kind": "feat",
   "nameEn": "Magical Understudy",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 201,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Scorching_Ray_Icon.webp",
   "id": "feat-9232",
   "kind": "feat",
   "nameEn": "Ranged Combatant",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-9233",
   "kind": "feat",
   "nameEn": "Reinforce Eidolon",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Primal_Stampede_Icon.webp",
   "id": "feat-9234",
   "kind": "feat",
   "nameEn": "Steed Form",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "feat-9235",
   "kind": "feat",
   "nameEn": "Bloodletting Claws",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "feat-9236",
   "kind": "feat",
   "nameEn": "Defend Summoner",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -618,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "feat-9237",
   "kind": "feat",
   "nameEn": "Dual Energy Heart",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9223"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9223",
   "theme": "theme-form",
   "x": 18,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-9238",
   "kind": "feat",
   "nameEn": "Lifelink Surge",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -46,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-9239",
   "kind": "feat",
   "nameEn": "Reactive Dismissal",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -646,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-9240",
   "kind": "feat",
   "nameEn": "Shrink Down",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Exceptional_Training_Icon.webp",
   "id": "feat-9241",
   "kind": "feat",
   "nameEn": "Skilled Partner",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-9242",
   "kind": "feat",
   "nameEn": "Tandem Movement",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Third_Eye_See_Invisibility_Icon.webp",
   "id": "feat-9243",
   "kind": "feat",
   "nameEn": "Vibration Sense",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-9244",
   "kind": "feat",
   "nameEn": "Blood Frenzy",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9235"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9235",
   "theme": "theme-attack",
   "x": -218,
   "y": -820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-9245",
   "kind": "feat",
   "nameEn": "Eidolon's Retort",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -618,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-9246",
   "kind": "feat",
   "nameEn": "Eidolon's Wrath",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Conjure_Minor_Elemental_Azer_Icon.webp",
   "id": "feat-9247",
   "kind": "feat",
   "nameEn": "Master Summoner",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 401,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Gate_Icon.webp",
   "id": "feat-9248",
   "kind": "feat",
   "nameEn": "Ostentatious Arrival",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -646,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-9249",
   "kind": "feat",
   "nameEn": "Phase Out",
   "level": 6,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "eidolon-anger-phantom",
     "eidolon-devotion-phantom"
    ]
   ],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Commanders_Strike_Icon.webp",
   "id": "feat-9250",
   "kind": "feat",
   "nameEn": "Tandem Strike",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Undead_Thralls_Better_Summons_Icon.webp",
   "id": "feat-9251",
   "kind": "feat",
   "nameEn": "Boost Summons",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 601,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "feat-9252",
   "kind": "feat",
   "nameEn": "Constricting Hold",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -618,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-9253",
   "kind": "feat",
   "nameEn": "Energy Resistance",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9223"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9223",
   "theme": "theme-form",
   "x": 18,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-9254",
   "kind": "feat",
   "nameEn": "Hulking Size",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Potent_Cantrip_Icon.webp",
   "id": "feat-9255",
   "kind": "feat",
   "nameEn": "Magical Adept",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9231"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9231",
   "theme": "theme-magic",
   "x": 1,
   "y": 950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Blink_Icon.webp",
   "id": "feat-9256",
   "kind": "feat",
   "nameEn": "Miniaturize",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9240"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9240",
   "theme": "theme-form",
   "x": 418,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Patient_Defence_Icon.webp",
   "id": "feat-7071",
   "kind": "feat",
   "nameEn": "Protective Pose",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Diving_Strike_Icon.webp",
   "id": "feat-9257",
   "kind": "feat",
   "nameEn": "Surprising Leap",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "feat-9258",
   "kind": "feat",
   "nameEn": "Burrowing Form",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Magic_Missile_Icon.webp",
   "id": "feat-9259",
   "kind": "feat",
   "nameEn": "Magical Onslaught",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-9260",
   "kind": "feat",
   "nameEn": "Merciless Rend",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Unarmoured_Movement_Icon.webp",
   "id": "feat-9261",
   "kind": "feat",
   "nameEn": "Nimble Form",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 618,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-9262",
   "kind": "feat",
   "nameEn": "Protective Bond",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-9263",
   "kind": "feat",
   "nameEn": "Transpose",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 1080,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "monk/Grand_Slam_Icon.webp",
   "id": "feat-9264",
   "kind": "feat",
   "nameEn": "Weighty Impact",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -618,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-9265",
   "kind": "feat",
   "nameEn": "Airborne Form",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9226"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9226",
   "theme": "theme-form",
   "x": 618,
   "y": -1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-9266",
   "kind": "feat",
   "nameEn": "Flexible Transmogrification",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 401,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Web_Icon.webp",
   "id": "feat-9267",
   "kind": "feat",
   "nameEn": "Grasping Limbs",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Stillness_of_Mind_Icon.webp",
   "id": "feat-9268",
   "kind": "feat",
   "nameEn": "Link Focus",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 601,
   "y": 1210,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-9269",
   "kind": "feat",
   "nameEn": "Summoner's Call",
   "level": 12,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-9270",
   "kind": "feat",
   "nameEn": "Towering Size",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9254"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9254",
   "theme": "theme-form",
   "x": 218,
   "y": -1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Guiding_Bolt_Icon.webp",
   "id": "feat-9271",
   "kind": "feat",
   "nameEn": "Guiding Retort",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9245"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9245",
   "theme": "theme-attack",
   "x": -618,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-9272",
   "kind": "feat",
   "nameEn": "Piercing Jab",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -1340,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-9273",
   "kind": "feat",
   "nameEn": "Resilient Shell",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 218,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-9274",
   "kind": "feat",
   "nameEn": "Share Eidolon Magic",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9231"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9231",
   "theme": "theme-magic",
   "x": 1,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-9275",
   "kind": "feat",
   "nameEn": "Spell-Repelling Form",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/War_Caster_Concentration_Icon.webp",
   "id": "feat-4629",
   "kind": "feat",
   "nameEn": "Effortless Concentration",
   "level": 16,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 601,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "feat-9276",
   "kind": "feat",
   "nameEn": "Eidolon's Trample",
   "level": 16,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "feat-9277",
   "kind": "feat",
   "nameEn": "Ever-Vigilant Senses",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-form",
   "theme": "theme-form",
   "x": 418,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Hamstring_Shot_Icon.webp",
   "id": "feat-9278",
   "kind": "feat",
   "nameEn": "Hobbling Criticals",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-attack",
   "theme": "theme-attack",
   "x": -418,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-2939",
   "kind": "feat",
   "nameEn": "Link Wellspring",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-9268"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9268",
   "theme": "theme-magic",
   "x": 601,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-9279",
   "kind": "feat",
   "nameEn": "Magical Master",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9255"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9255",
   "theme": "theme-magic",
   "x": 1,
   "y": 1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Seeming_Icon.webp",
   "id": "feat-9280",
   "kind": "feat",
   "nameEn": "True Transmogrification",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-magic",
   "theme": "theme-magic",
   "x": 401,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Blast_Icon.webp",
   "id": "feat-9281",
   "kind": "feat",
   "nameEn": "Eternal Boost",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -446,
   "y": 1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "magus/Conjure_Elemental_Water_Elemental_Icon.webp",
   "id": "feat-9282",
   "kind": "feat",
   "nameEn": "Legendary Summoner",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-9247"
    ]
   ],
   "forbids": [],
   "parentId": "feat-9247",
   "theme": "theme-magic",
   "x": 401,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "feat-9283",
   "kind": "feat",
   "nameEn": "Twin Eidolon",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-tandem",
   "theme": "theme-tandem",
   "x": -246,
   "y": 1730,
   "captionSide": "below",
   "captionW": 126
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-form",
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
     318,
     -190
    ],
    [
     318,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-attack",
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
     -518,
     -190
    ],
    [
     -518,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-tandem",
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
     -346,
     190
    ],
    [
     -346,
     300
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
     500.5,
     190
    ],
    [
     500.5,
     300
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9221",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -430
    ],
    [
     218,
     -430
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9222",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     430
    ],
    [
     601,
     430
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9223",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -340
    ],
    [
     118,
     -340
    ],
    [
     118,
     -430
    ],
    [
     18,
     -430
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9224",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -430
    ],
    [
     418,
     -430
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9225",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     430
    ],
    [
     -246,
     430
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9226",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -340
    ],
    [
     518,
     -340
    ],
    [
     518,
     -430
    ],
    [
     618,
     -430
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9227",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     390
    ],
    [
     -146,
     390
    ],
    [
     -146,
     430
    ],
    [
     -46,
     430
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9228",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     430
    ],
    [
     -446,
     430
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9229",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -560
    ],
    [
     -618,
     -560
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9230",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -560
    ],
    [
     218,
     -560
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9231",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     560
    ],
    [
     201,
     560
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9232",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -560
    ],
    [
     -418,
     -560
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9233",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     560
    ],
    [
     -246,
     560
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9234",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -560
    ],
    [
     418,
     -560
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9235",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -690
    ],
    [
     -418,
     -690
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9236",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -690
    ],
    [
     -618,
     -690
    ]
   ]
  },
  {
   "from": "feat-9223",
   "to": "feat-9237",
   "kind": "req",
   "primary": true,
   "points": [
    [
     18,
     -430
    ],
    [
     -82,
     -430
    ],
    [
     -82,
     -690
    ],
    [
     18,
     -690
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9238",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     650
    ],
    [
     -146,
     650
    ],
    [
     -146,
     690
    ],
    [
     -46,
     690
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9239",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     650
    ],
    [
     -546,
     650
    ],
    [
     -546,
     690
    ],
    [
     -646,
     690
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9240",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -690
    ],
    [
     418,
     -690
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9241",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     690
    ],
    [
     -246,
     690
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9242",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     690
    ],
    [
     -446,
     690
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9243",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -690
    ],
    [
     218,
     -690
    ]
   ]
  },
  {
   "from": "feat-9235",
   "to": "feat-9244",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -418,
     -690
    ],
    [
     -318,
     -690
    ],
    [
     -318,
     -820
    ],
    [
     -218,
     -820
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9245",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -820
    ],
    [
     -618,
     -820
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9246",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -820
    ],
    [
     -418,
     -820
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9247",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     820
    ],
    [
     401,
     820
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9248",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     780
    ],
    [
     -546,
     780
    ],
    [
     -546,
     820
    ],
    [
     -646,
     820
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9249",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     820
    ],
    [
     -246,
     820
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9250",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     820
    ],
    [
     -446,
     820
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9251",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     950
    ],
    [
     601,
     950
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9252",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -950
    ],
    [
     -618,
     -950
    ]
   ]
  },
  {
   "from": "feat-9223",
   "to": "feat-9253",
   "kind": "req",
   "primary": true,
   "points": [
    [
     18,
     -430
    ],
    [
     -82,
     -430
    ],
    [
     -82,
     -950
    ],
    [
     18,
     -950
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9254",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -950
    ],
    [
     218,
     -950
    ]
   ]
  },
  {
   "from": "feat-9231",
   "to": "feat-9255",
   "kind": "req",
   "primary": true,
   "points": [
    [
     201,
     560
    ],
    [
     101,
     560
    ],
    [
     101,
     950
    ],
    [
     1,
     950
    ]
   ]
  },
  {
   "from": "feat-9240",
   "to": "feat-9256",
   "kind": "req",
   "primary": true,
   "points": [
    [
     418,
     -690
    ],
    [
     518,
     -690
    ],
    [
     518,
     -950
    ],
    [
     418,
     -950
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-7071",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     950
    ],
    [
     -446,
     950
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9257",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -950
    ],
    [
     -418,
     -950
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9258",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1080
    ],
    [
     418,
     -1080
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9259",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     1080
    ],
    [
     -446,
     1080
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9260",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -1080
    ],
    [
     -418,
     -1080
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9261",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -990
    ],
    [
     518,
     -990
    ],
    [
     518,
     -1080
    ],
    [
     618,
     -1080
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9262",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1080
    ],
    [
     218,
     -1080
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9263",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     1080
    ],
    [
     -246,
     1080
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9264",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -1080
    ],
    [
     -618,
     -1080
    ]
   ]
  },
  {
   "from": "feat-9226",
   "to": "feat-9265",
   "kind": "req",
   "primary": true,
   "points": [
    [
     618,
     -430
    ],
    [
     718,
     -430
    ],
    [
     718,
     -1210
    ],
    [
     618,
     -1210
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9266",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     1210
    ],
    [
     401,
     1210
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9267",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1210
    ],
    [
     418,
     -1210
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9268",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     1210
    ],
    [
     601,
     1210
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9269",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     1210
    ],
    [
     -446,
     1210
    ]
   ]
  },
  {
   "from": "feat-9254",
   "to": "feat-9270",
   "kind": "req",
   "primary": true,
   "points": [
    [
     218,
     -950
    ],
    [
     118,
     -950
    ],
    [
     118,
     -1210
    ],
    [
     218,
     -1210
    ]
   ]
  },
  {
   "from": "feat-9245",
   "to": "feat-9271",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -618,
     -820
    ],
    [
     -718,
     -820
    ],
    [
     -718,
     -1340
    ],
    [
     -618,
     -1340
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9272",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -1340
    ],
    [
     -418,
     -1340
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9273",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1340
    ],
    [
     218,
     -1340
    ]
   ]
  },
  {
   "from": "feat-9231",
   "to": "feat-9274",
   "kind": "req",
   "primary": true,
   "points": [
    [
     201,
     560
    ],
    [
     101,
     560
    ],
    [
     101,
     1340
    ],
    [
     1,
     1340
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9275",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1340
    ],
    [
     418,
     -1340
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-4629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     1470
    ],
    [
     601,
     1470
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9276",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -1470
    ],
    [
     -418,
     -1470
    ]
   ]
  },
  {
   "from": "theme-form",
   "to": "feat-9277",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     318,
     -300
    ],
    [
     318,
     -1470
    ],
    [
     418,
     -1470
    ]
   ]
  },
  {
   "from": "theme-attack",
   "to": "feat-9278",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -518,
     -300
    ],
    [
     -518,
     -1600
    ],
    [
     -418,
     -1600
    ]
   ]
  },
  {
   "from": "feat-9268",
   "to": "feat-2939",
   "kind": "req",
   "primary": true,
   "points": [
    [
     601,
     1210
    ],
    [
     701,
     1210
    ],
    [
     701,
     1600
    ],
    [
     601,
     1600
    ]
   ]
  },
  {
   "from": "feat-9255",
   "to": "feat-9279",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1,
     950
    ],
    [
     -99,
     950
    ],
    [
     -99,
     1600
    ],
    [
     1,
     1600
    ]
   ]
  },
  {
   "from": "theme-magic",
   "to": "feat-9280",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     500.5,
     300
    ],
    [
     501,
     300
    ],
    [
     501,
     1600
    ],
    [
     401,
     1600
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9281",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     1730
    ],
    [
     -446,
     1730
    ]
   ]
  },
  {
   "from": "feat-9247",
   "to": "feat-9282",
   "kind": "req",
   "primary": true,
   "points": [
    [
     401,
     820
    ],
    [
     301,
     820
    ],
    [
     301,
     1730
    ],
    [
     401,
     1730
    ]
   ]
  },
  {
   "from": "theme-tandem",
   "to": "feat-9283",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -346,
     300
    ],
    [
     -346,
     1730
    ],
    [
     -246,
     1730
    ]
   ]
  }
 ]
};
