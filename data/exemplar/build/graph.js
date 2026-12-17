// Сгенерировано tools/build-class-aon.mjs exemplar — не редактируйте вручную (правьте data/exemplar/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "exemplar",
  "className": "Exemplar",
  "classGen": "экземпляра",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=65",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T17:36:57.636Z",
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
    "id": "group-ikon",
    "multi": true,
    "limit": 3,
    "bonus": {
     "id": "feat-7167",
     "add": 1
    },
    "compact": true
   },
   {
    "id": "group-root-epithet",
    "compact": true
   },
   {
    "id": "group-dominion-epithet",
    "compact": true
   },
   {
    "id": "group-sovereignty-epithet",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs exemplar",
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
   "minX": -747,
   "maxX": 741,
   "minY": -1820,
   "maxY": 1190
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -727,
     "maxX": 721,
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
     "minX": -400,
     "maxX": 400,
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
   "image": "wizard/Class_Fighter_Champion_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Exemplar",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-ikon",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Hold_Monster_Icon.webp",
   "id": "ikon-bands-of-imprisonment",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Bands Of Imprisonment",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "ikon-barrows-edge",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Barrow's Edge",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Hypnotic_Gaze_Icon.webp",
   "id": "ikon-eye-catching-spot",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Eye-Catching Spot",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "ikon-fetching-bangles",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Fetching Bangles",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/See_Invisibility_Icon.webp",
   "id": "ikon-gaze-sharp-as-steel",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Gaze Sharp As Steel",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Shadow_Blade_Icon.webp",
   "id": "ikon-gleaming-blade",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Gleaming Blade",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Unarmed_Strike_Icon.webp",
   "id": "ikon-hands-of-the-wildling",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Hands Of The Wildling",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "magus/Guidance_Icon.webp",
   "id": "ikon-horn-of-plenty",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Horn Of Plenty",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Mirror_Image_Icon.webp",
   "id": "ikon-mirrored-aegis",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Mirrored Aegis",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Grim_Harvest_Icon.webp",
   "id": "ikon-mortal-harvest",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Mortal Harvest",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Duelling_Icon.webp",
   "id": "ikon-noble-branch",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Noble Branch",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Aspect_of_the_Beast_Tiger_Icon.webp",
   "id": "ikon-pelt-of-the-beast",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Pelt Of The Beast",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "ikon-scar-of-the-survivor",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Scar Of The Survivor",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Cloak_of_Shadows_Icon.webp",
   "id": "ikon-shadow-sheath",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Shadow Sheath",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Barkskin_Icon.webp",
   "id": "ikon-skin-hard-as-horn",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Skin Hard As Horn",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Mighty_Impel_Icon.webp",
   "id": "ikon-skybearers-belt",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Skybearer's Belt",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Arcane_Shot_Seeking_Arrow_Icon.webp",
   "id": "ikon-starshot",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Starshot",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "ikon-thousand-league-sandals",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Thousand-League Sandals",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Great_Weapon_Fighting_Icon.webp",
   "id": "ikon-titans-breaker",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Titan's Breaker",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Archery_Icon.webp",
   "id": "ikon-unfailing-bow",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Unfailing Bow",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "ikon-victors-wreath",
   "kind": "option",
   "group": "group-ikon",
   "nameEn": "Victor's Wreath",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": null,
   "id": "group-root-epithet",
   "kind": "group",
   "level": 0
  },
  {
   "image": "fighter/Indomitable_Icon.webp",
   "id": "epithet-the-brave",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Brave",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": "fighter/Feinting_Attack_Icon.webp",
   "id": "epithet-the-cunning",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Cunning",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": "fighter/Evasive_Footwork_Icon.webp",
   "id": "epithet-the-deft",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Deft",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": "wizard/Bone_Chill_Icon.webp",
   "id": "epithet-the-mournful",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Mournful",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "epithet-the-proud",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Proud",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": "magus/Daylight_Icon.webp",
   "id": "epithet-the-radiant",
   "kind": "option",
   "group": "group-root-epithet",
   "nameEn": "The Radiant",
   "level": 3,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Root Epithet"
  },
  {
   "image": null,
   "id": "group-dominion-epithet",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Mountain_Icon.webp",
   "id": "epithet-born-of-the-bones-of-the-earth",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Born of the Bones of the Earth",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "epithet-dancer-in-the-seasons",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Dancer in the Seasons",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "wizard/Ottos_Irresistible_Dance_Icon.webp",
   "id": "epithet-of-verse-unbroken",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Of Verse Unbroken",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "fighter/Weapon_Master_Icon.webp",
   "id": "epithet-peerless-under-heaven",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Peerless under Heaven",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "monk/Flurry_of_Moths_Icon.webp",
   "id": "epithet-plunderer-of-the-hives-riches",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Plunderer of the Hive’s Riches",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "epithet-restless-as-the-tides",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Restless as the Tides",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "epithet-trespasser-in-deaths-realm",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Trespasser in Death’s Realm",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "epithet-whose-cry-is-thunder",
   "kind": "option",
   "group": "group-dominion-epithet",
   "nameEn": "Whose Cry is Thunder",
   "level": 7,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Dominion Epithet"
  },
  {
   "image": null,
   "id": "group-sovereignty-epithet",
   "kind": "group",
   "level": 0
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "epithet-healer-of-the-world",
   "kind": "option",
   "group": "group-sovereignty-epithet",
   "nameEn": "Healer of the World",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Sovereignty Epithet"
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "epithet-teacher-of-heroes",
   "kind": "option",
   "group": "group-sovereignty-epithet",
   "nameEn": "Teacher of Heroes",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Sovereignty Epithet"
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "epithet-the-last-ruler",
   "kind": "option",
   "group": "group-sovereignty-epithet",
   "nameEn": "The Last Ruler",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Sovereignty Epithet"
  },
  {
   "image": "wizard/Darkness_Icon.webp",
   "id": "epithet-thief-of-moonlight",
   "kind": "option",
   "group": "group-sovereignty-epithet",
   "nameEn": "Thief of Moonlight",
   "level": 15,
   "rarity": "common",
   "requires": [],
   "tier": "Exemplar Sovereignty Epithet"
  },
  {
   "image": "monk/Touch_of_the_Storm_Icon.webp",
   "id": "theme-spark",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -127,
   "y": -300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "magus/Spiritual_Weapon_Greatsword_Icon.webp",
   "id": "theme-ikon",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 0,
   "y": 300,
   "captionSide": "right",
   "captionW": 133
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "theme-myth",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 321,
   "y": -300,
   "captionSide": "right",
   "captionW": 160
  },
  {
   "image": "wizard/Witch_Bolt_Icon.webp",
   "id": "feat-7154",
   "kind": "feat",
   "nameEn": "Energized Spark",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": 173,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-7155",
   "kind": "feat",
   "nameEn": "Sanctified Soul",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Twinkling_Constellations_Icon.webp",
   "id": "feat-7156",
   "kind": "feat",
   "nameEn": "Twin Stars",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-7157",
   "kind": "feat",
   "nameEn": "Vow of Mortal Defiance",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-7158",
   "kind": "feat",
   "nameEn": "Hurl at the Horizon",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 100,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Step_of_the_Wind_Dash_Icon.webp",
   "id": "feat-7159",
   "kind": "feat",
   "nameEn": "Leap the Falls",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -300,
   "y": 560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-4783",
   "kind": "feat",
   "nameEn": "Lightning Swap",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-7160",
   "kind": "feat",
   "nameEn": "Red-Gold Mortality",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-8008",
   "kind": "feat",
   "nameEn": "Follow the Threads of Fate",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -300,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weapon_Bond_Icon.webp",
   "id": "feat-7161",
   "kind": "feat",
   "nameEn": "Only the Worthy",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 300,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-7162",
   "kind": "feat",
   "nameEn": "Steel on Steel",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 690,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-7163",
   "kind": "feat",
   "nameEn": "Through the Needle's Eye",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 100,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-8009",
   "kind": "feat",
   "nameEn": "Topple the Titans",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Starry_Form_Archer_Icon.webp",
   "id": "feat-7164",
   "kind": "feat",
   "nameEn": "Binding Serpents Celestial Arrow",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 100,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Turn_the_Tide_Icon.webp",
   "id": "feat-7165",
   "kind": "feat",
   "nameEn": "Flow of War",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-7166",
   "kind": "feat",
   "nameEn": "Motionless Cutter",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 820,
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
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-8010",
   "kind": "feat",
   "nameEn": "Riddle the Sphinx",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 300,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-8011",
   "kind": "feat",
   "nameEn": "Shield of Stone",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -300,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-7167",
   "kind": "feat",
   "nameEn": "Additional Ikon",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-8012",
   "kind": "feat",
   "nameEn": "As a Thousand Soldiers",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "epithet-plunderer-of-the-hives-riches"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-7168",
   "kind": "feat",
   "nameEn": "Battle Hymn to the Lost",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "epithet-of-verse-unbroken",
     "epithet-peerless-under-heaven"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -427,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-8013",
   "kind": "feat",
   "nameEn": "Forward Gaze into Life",
   "level": 8,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "epithet-trespasser-in-deaths-realm"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": 173,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-7169",
   "kind": "feat",
   "nameEn": "Raise Island",
   "level": 8,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "epithet-born-of-the-bones-of-the-earth",
     "epithet-restless-as-the-tides"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -627,
   "y": -950,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Ice_Storm_Icon.webp",
   "id": "feat-7170",
   "kind": "feat",
   "nameEn": "Rejoice in Solstice Storm",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "epithet-dancer-in-the-seasons",
     "epithet-whose-cry-is-thunder"
    ]
   ],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-7171",
   "kind": "feat",
   "nameEn": "Breath of Vital Ash",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": 100,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Wolf_Heart_Icon.webp",
   "id": "feat-7172",
   "kind": "feat",
   "nameEn": "Exult in Violence",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-7173",
   "kind": "feat",
   "nameEn": "Fish from the Falls' Edge",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fly_Icon.webp",
   "id": "feat-7174",
   "kind": "feat",
   "nameEn": "Journey Of the Sky Chariot",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-ikon",
   "theme": "theme-ikon",
   "x": -100,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Eagle_Icon.webp",
   "id": "feat-7175",
   "kind": "feat",
   "nameEn": "Mated Birds in Paired Flight",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 221,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flesh_to_Gold_Icon.webp",
   "id": "feat-7176",
   "kind": "feat",
   "nameEn": "Compliant Gold",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 221,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Calm_Emotions_Icon.webp",
   "id": "feat-7177",
   "kind": "feat",
   "nameEn": "Extract Vow of Nonviolence",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-7178",
   "kind": "feat",
   "nameEn": "Rapid Spark",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-7179",
   "kind": "feat",
   "nameEn": "Warped by Rage",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 421,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-7180",
   "kind": "feat",
   "nameEn": "Complete the Hero's Journey",
   "level": 14,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lucky_Icon.webp",
   "id": "feat-7181",
   "kind": "feat",
   "nameEn": "Destined Victory",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 221,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Cloud_of_Daggers_Icon.webp",
   "id": "feat-7182",
   "kind": "feat",
   "nameEn": "Infinite Blades Celestial Arrow",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 421,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-7183",
   "kind": "feat",
   "nameEn": "Crown of Rule",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 621,
   "y": -1470,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-7184",
   "kind": "feat",
   "nameEn": "Gift of the Immortal Herb",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 421,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-7185",
   "kind": "feat",
   "nameEn": "Mark of The Sage",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 221,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gaseous_Form_Icon.webp",
   "id": "feat-7186",
   "kind": "feat",
   "nameEn": "Shroud of Ghosts",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 21,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Writhing_Tide_Icon.webp",
   "id": "feat-7187",
   "kind": "feat",
   "nameEn": "Strike Rivers, Seize Winds",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Grasping_Vine_Icon.webp",
   "id": "feat-7188",
   "kind": "feat",
   "nameEn": "Branched Tree Of Pain",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 421,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Flames_of_the_Phoenix_Icon.webp",
   "id": "feat-7189",
   "kind": "feat",
   "nameEn": "Eternity-Incinerating Blaze",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 221,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Hypnotic_Pattern_Icon.webp",
   "id": "feat-7190",
   "kind": "feat",
   "nameEn": "Seven-Colored Cosmic Bridge",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 21,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Fire_Icon.webp",
   "id": "feat-7191",
   "kind": "feat",
   "nameEn": "Sunwrecker",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-myth",
   "theme": "theme-myth",
   "x": 621,
   "y": -1600,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "magus/Booming_Blade_Icon.webp",
   "id": "feat-7192",
   "kind": "feat",
   "nameEn": "Cutting Without Blade",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -227,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Divine_Favour_Icon.webp",
   "id": "feat-7193",
   "kind": "feat",
   "nameEn": "Reach for Immortality",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-spark",
   "theme": "theme-spark",
   "x": -27,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-7194",
   "kind": "feat",
   "nameEn": "Remake the World",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7187"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7187",
   "theme": "theme-spark",
   "x": -427,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-spark",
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
     -127,
     -190
    ],
    [
     -127,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-ikon",
   "kind": "struct",
   "primary": true,
   "points": [
    [
     0,
     0
    ],
    [
     0,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-myth",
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
     321,
     -190
    ],
    [
     321,
     -300
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7154",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -340
    ],
    [
     73,
     -340
    ],
    [
     73,
     -430
    ],
    [
     173,
     -430
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7155",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -430
    ],
    [
     -227,
     -430
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7156",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     430
    ],
    [
     -100,
     430
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7157",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -430
    ],
    [
     -27,
     -430
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7158",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     560
    ],
    [
     100,
     560
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7159",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     520
    ],
    [
     -200,
     520
    ],
    [
     -200,
     560
    ],
    [
     -300,
     560
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-4783",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -560
    ],
    [
     -227,
     -560
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7160",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     560
    ],
    [
     -100,
     560
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-8008",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     650
    ],
    [
     -200,
     650
    ],
    [
     -200,
     690
    ],
    [
     -300,
     690
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7161",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     650
    ],
    [
     200,
     650
    ],
    [
     200,
     690
    ],
    [
     300,
     690
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7162",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     690
    ],
    [
     -100,
     690
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7163",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     690
    ],
    [
     100,
     690
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-8009",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -690
    ],
    [
     -227,
     -690
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7164",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     820
    ],
    [
     100,
     820
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7165",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -820
    ],
    [
     -27,
     -820
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7166",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     820
    ],
    [
     -100,
     820
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -820
    ],
    [
     -227,
     -820
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-8010",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     780
    ],
    [
     200,
     780
    ],
    [
     200,
     820
    ],
    [
     300,
     820
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-8011",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     780
    ],
    [
     -200,
     780
    ],
    [
     -200,
     820
    ],
    [
     -300,
     820
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7167",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     950
    ],
    [
     -100,
     950
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-8012",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -950
    ],
    [
     -27,
     -950
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7168",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -860
    ],
    [
     -327,
     -860
    ],
    [
     -327,
     -950
    ],
    [
     -427,
     -950
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-8013",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -860
    ],
    [
     73,
     -860
    ],
    [
     73,
     -950
    ],
    [
     173,
     -950
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7169",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -860
    ],
    [
     -527,
     -860
    ],
    [
     -527,
     -950
    ],
    [
     -627,
     -950
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7170",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -950
    ],
    [
     -227,
     -950
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7171",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     1080
    ],
    [
     100,
     1080
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7172",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1080
    ],
    [
     -27,
     -1080
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7173",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1080
    ],
    [
     -227,
     -1080
    ]
   ]
  },
  {
   "from": "theme-ikon",
   "to": "feat-7174",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     0,
     300
    ],
    [
     0,
     1080
    ],
    [
     -100,
     1080
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7175",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1080
    ],
    [
     221,
     -1080
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7176",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1210
    ],
    [
     221,
     -1210
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7177",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1210
    ],
    [
     -227,
     -1210
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7178",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1210
    ],
    [
     -27,
     -1210
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7179",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1210
    ],
    [
     421,
     -1210
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7180",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1340
    ],
    [
     -27,
     -1340
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7181",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1340
    ],
    [
     221,
     -1340
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7182",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1340
    ],
    [
     421,
     -1340
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7183",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1380
    ],
    [
     521,
     -1380
    ],
    [
     521,
     -1470
    ],
    [
     621,
     -1470
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7184",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1470
    ],
    [
     421,
     -1470
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7185",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1470
    ],
    [
     221,
     -1470
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7186",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1380
    ],
    [
     121,
     -1380
    ],
    [
     121,
     -1470
    ],
    [
     21,
     -1470
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7187",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1470
    ],
    [
     -227,
     -1470
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7188",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1600
    ],
    [
     421,
     -1600
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7189",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1600
    ],
    [
     221,
     -1600
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7190",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1510
    ],
    [
     121,
     -1510
    ],
    [
     121,
     -1600
    ],
    [
     21,
     -1600
    ]
   ]
  },
  {
   "from": "theme-myth",
   "to": "feat-7191",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     321,
     -300
    ],
    [
     321,
     -1510
    ],
    [
     521,
     -1510
    ],
    [
     521,
     -1600
    ],
    [
     621,
     -1600
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7192",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1730
    ],
    [
     -227,
     -1730
    ]
   ]
  },
  {
   "from": "theme-spark",
   "to": "feat-7193",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -127,
     -300
    ],
    [
     -127,
     -1730
    ],
    [
     -27,
     -1730
    ]
   ]
  },
  {
   "from": "feat-7187",
   "to": "feat-7194",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -227,
     -1470
    ],
    [
     -327,
     -1470
    ],
    [
     -327,
     -1730
    ],
    [
     -427,
     -1730
    ]
   ]
  }
 ]
};
