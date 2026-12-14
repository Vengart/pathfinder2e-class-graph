// Сгенерировано tools/build-class-aon.mjs alchemist — не редактируйте вручную (правьте data/alchemist/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "alchemist",
  "className": "Alchemist",
  "classGen": "алхимика",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=56",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:07:39.999Z",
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
    "id": "group-field",
    "compact": true
   }
  ],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs alchemist",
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
   "minX": -840,
   "maxX": 840,
   "minY": -1820,
   "maxY": 1580
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -810,
     "maxX": 811,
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
     "minX": -820,
     "maxX": 820,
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
   "image": "wizard/Class_Wizard_Transmutation_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Alchemist",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": null,
   "id": "group-field",
   "kind": "group",
   "level": 0
  },
  {
   "image": "wizard/Fireball_Icon.webp",
   "id": "field-bomber",
   "kind": "option",
   "group": "group-field",
   "nameEn": "Bomber",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "field-chirurgeon",
   "kind": "option",
   "group": "group-field",
   "nameEn": "Chirurgeon",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Bursting_Sinew_Icon.webp",
   "id": "field-mutagenist",
   "kind": "option",
   "group": "group-field",
   "nameEn": "Mutagenist",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "wizard/Poison_Spray_Icon.webp",
   "id": "field-toxicologist",
   "kind": "option",
   "group": "group-field",
   "nameEn": "Toxicologist",
   "level": 1,
   "rarity": "common",
   "requires": []
  },
  {
   "image": "monk/Generic_Explosion_Icon.webp",
   "id": "theme-bomb",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 211,
   "y": -300,
   "captionSide": "right",
   "captionW": 67
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "theme-elixir",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -410,
   "y": -300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "monk/Aspect_of_the_Beast_Wolverine_Icon.webp",
   "id": "theme-mutagen",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -200,
   "y": 300,
   "captionSide": "right",
   "captionW": 107
  },
  {
   "image": "wizard/Cloudkill_Icon.webp",
   "id": "theme-poison",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -620,
   "y": 300,
   "captionSide": "right",
   "captionW": 94
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "theme-craft",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 420,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-5761",
   "kind": "feat",
   "nameEn": "Alchemical Assessment",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 520,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Find_Familiar_Cat_Icon.webp",
   "id": "feat-5760",
   "kind": "feat",
   "nameEn": "Alchemical Familiar",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 320,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Piercing_Shot_Icon.webp",
   "id": "feat-5762",
   "kind": "feat",
   "nameEn": "Blowgun Poisoner",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Enraged_Throw_Icon.webp",
   "id": "feat-5763",
   "kind": "feat",
   "nameEn": "Far Lobber",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 711,
   "y": -430,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "monk/Fast_Hands_Icon.webp",
   "id": "feat-5764",
   "kind": "feat",
   "nameEn": "Quick Bomber",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -430,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Wholeness_of_Body_Icon.webp",
   "id": "feat-5765",
   "kind": "feat",
   "nameEn": "Soothing Vials",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "field-chirurgeon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "monk/Purity_of_Body_Icon.webp",
   "id": "feat-5766",
   "kind": "feat",
   "nameEn": "Clotting Elixirs",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-1594",
   "kind": "feat",
   "nameEn": "Demolition Charge",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-5767",
   "kind": "feat",
   "nameEn": "Improvise Admixture",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 320,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blight_Icon.webp",
   "id": "feat-5768",
   "kind": "feat",
   "nameEn": "Pernicious Poison",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Inured_to_Undeath_Icon.webp",
   "id": "feat-4719",
   "kind": "feat",
   "nameEn": "Poison Resistance",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -520,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Rage_Bear_Heart_Icon.webp",
   "id": "feat-5769",
   "kind": "feat",
   "nameEn": "Revivifying Mutagen",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -100,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fog_Cloud_Icon.webp",
   "id": "feat-5770",
   "kind": "feat",
   "nameEn": "Smoke Bomb",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Acid_Splash_Icon.webp",
   "id": "feat-99",
   "kind": "feat",
   "nameEn": "Calculated Splash",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Create_Water_Icon.webp",
   "id": "feat-3627",
   "kind": "feat",
   "nameEn": "Chemical Purification",
   "level": 4,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 511,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-5771",
   "kind": "feat",
   "nameEn": "Efficient Alchemy",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 520,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Glyph_of_Warding_Icon.webp",
   "id": "feat-5772",
   "kind": "feat",
   "nameEn": "Enduring Alchemy",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 320,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Sickness_Icon.webp",
   "id": "feat-7062",
   "kind": "feat",
   "nameEn": "Fermenting Liquors",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Beacon_of_Hope_Icon.webp",
   "id": "feat-5773",
   "kind": "feat",
   "nameEn": "Healing Bomb",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "monk/Steel_Will_Icon.webp",
   "id": "feat-3573",
   "kind": "feat",
   "nameEn": "Inured to Alchemy",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -520,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Natural_Recovery_Icon.webp",
   "id": "feat-5774",
   "kind": "feat",
   "nameEn": "Invigorating Elixir",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -710,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Slam_Icon.webp",
   "id": "feat-9531",
   "kind": "feat",
   "nameEn": "Longshanks Slam",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -100,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stinking_Cloud_Icon.webp",
   "id": "feat-7061",
   "kind": "feat",
   "nameEn": "Numbing Spice Exhalation",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": -89,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Aspect_of_the_Beast_Honey_Badger_Icon.webp",
   "id": "feat-5775",
   "kind": "feat",
   "nameEn": "Regurgitate Mutagen",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -300,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-5776",
   "kind": "feat",
   "nameEn": "Tenacious Toxins",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Fire_Icon.webp",
   "id": "feat-2158",
   "kind": "feat",
   "nameEn": "Artokus's Fire",
   "level": 6,
   "actions": "4",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": -89,
   "y": -820,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Experimental_Alchemy_Icon.webp",
   "id": "feat-5777",
   "kind": "feat",
   "nameEn": "Combine Elixirs",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -510,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fire_Bolt_Icon.webp",
   "id": "feat-9532",
   "kind": "feat",
   "nameEn": "Combustible Poison",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "field-toxicologist"
    ]
   ],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -520,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-5778",
   "kind": "feat",
   "nameEn": "Debilitating Bomb",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-5779",
   "kind": "feat",
   "nameEn": "Directional Bombs",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-5780",
   "kind": "feat",
   "nameEn": "Fortified Elixirs",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-5781",
   "kind": "feat",
   "nameEn": "Sticky Poison",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 820,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-5782",
   "kind": "feat",
   "nameEn": "Alter Admixture",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 320,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Fangs_of_the_Fire_Snake_Icon.webp",
   "id": "feat-9533",
   "kind": "feat",
   "nameEn": "Blazing Mutagen",
   "level": 8,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "field-mutagenist"
    ]
   ],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -100,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Faerie_Fire_Icon.webp",
   "id": "feat-7063",
   "kind": "feat",
   "nameEn": "Glitter Crystals",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Bolstering_Magic_Boon_Icon.webp",
   "id": "feat-5783",
   "kind": "feat",
   "nameEn": "Improved Invigorating Elixir",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5774"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5774",
   "theme": "theme-elixir",
   "x": -710,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-5784",
   "kind": "feat",
   "nameEn": "Mutant Physique",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -300,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-1598",
   "kind": "feat",
   "nameEn": "Perpetual Breadth",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 520,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sneak_Attack_Melee_Icon.webp",
   "id": "feat-5785",
   "kind": "feat",
   "nameEn": "Pinpoint Poisoner",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -520,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-3636",
   "kind": "feat",
   "nameEn": "Retaliatory Cleansing",
   "level": 8,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Grease_Icon.webp",
   "id": "feat-5786",
   "kind": "feat",
   "nameEn": "Sticky Bomb",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Expeditious_Retreat_Icon.webp",
   "id": "feat-5787",
   "kind": "feat",
   "nameEn": "Advanced Efficient Alchemy",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5771"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5771",
   "theme": "theme-craft",
   "x": 520,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-5788",
   "kind": "feat",
   "nameEn": "Expanded Splash",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Slow_Icon.webp",
   "id": "feat-5789",
   "kind": "feat",
   "nameEn": "Greater Debilitating Bomb",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5778"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5778",
   "theme": "theme-bomb",
   "x": 511,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flaming_Sphere_Icon.webp",
   "id": "feat-9534",
   "kind": "feat",
   "nameEn": "Lingering Bomb",
   "level": 10,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "field-bomber"
    ]
   ],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-111",
   "kind": "feat",
   "nameEn": "Merciful Elixir",
   "level": 10,
   "actions": "4",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -510,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Toll_the_Dead_Icon.webp",
   "id": "feat-112",
   "kind": "feat",
   "nameEn": "Potent Poisoner",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Melfs_Acid_Arrow_Icon.webp",
   "id": "feat-7064",
   "kind": "feat",
   "nameEn": "Sour Bomb",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": -289,
   "y": -1080,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Lightning_Bolt_Icon.webp",
   "id": "feat-5790",
   "kind": "feat",
   "nameEn": "Unstable Concoction",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": -89,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Warden_of_Vitality_Icon.webp",
   "id": "feat-9535",
   "kind": "feat",
   "nameEn": "Balm Bomb",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "field-chirurgeon"
    ]
   ],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -1210,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Longstrider_Icon.webp",
   "id": "feat-5791",
   "kind": "feat",
   "nameEn": "Extend Elixir",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-1153",
   "kind": "feat",
   "nameEn": "Shaped Contaminant",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -720,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Tranquility_Icon.webp",
   "id": "feat-5792",
   "kind": "feat",
   "nameEn": "Supreme Invigorating Elixir",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5774"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5774",
   "theme": "theme-elixir",
   "x": -710,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Curving_Shot_Icon.webp",
   "id": "feat-5793",
   "kind": "feat",
   "nameEn": "Uncanny Bombs",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5763"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5763",
   "theme": "theme-bomb",
   "x": 711,
   "y": -1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Dual_Wielder_Icon.webp",
   "id": "feat-5794",
   "kind": "feat",
   "nameEn": "Double Poison",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-poison",
   "theme": "theme-poison",
   "x": -520,
   "y": 1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-117",
   "kind": "feat",
   "nameEn": "Greater Merciful Elixir",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-111"
    ]
   ],
   "forbids": [],
   "parentId": "feat-111",
   "theme": "theme-elixir",
   "x": -710,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Ki_Resonation_Punch_Icon.webp",
   "id": "feat-5795",
   "kind": "feat",
   "nameEn": "Mutant Innervation",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -300,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blindness_Icon.webp",
   "id": "feat-5796",
   "kind": "feat",
   "nameEn": "True Debilitating Bomb",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5789"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5789",
   "theme": "theme-bomb",
   "x": 711,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-5797",
   "kind": "feat",
   "nameEn": "Eternal Elixir",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5791"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5791",
   "theme": "theme-elixir",
   "x": -310,
   "y": -1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-5798",
   "kind": "feat",
   "nameEn": "Exploitive Bomb",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Immutable_Form_Icon.webp",
   "id": "feat-5799",
   "kind": "feat",
   "nameEn": "Persistent Mutagen",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5791"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5791",
   "theme": "theme-elixir",
   "x": -110,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Polymorph_Icon.webp",
   "id": "feat-5800",
   "kind": "feat",
   "nameEn": "Improbable Elixirs",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -510,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Death_Ward_Icon.webp",
   "id": "feat-5801",
   "kind": "feat",
   "nameEn": "Miracle Worker",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -1600,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Bestow_Curse_Icon.webp",
   "id": "feat-5802",
   "kind": "feat",
   "nameEn": "Perfect Debilitation",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Feign_Death_Icon.webp",
   "id": "feat-5803",
   "kind": "feat",
   "nameEn": "Alchemical Revivification",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-elixir",
   "theme": "theme-elixir",
   "x": -310,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Colour_Spray_Icon.webp",
   "id": "feat-1241",
   "kind": "feat",
   "nameEn": "Astonishing Explosion",
   "level": 20,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 311,
   "y": -1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-5804",
   "kind": "feat",
   "nameEn": "Craft Philosopher's Stone",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 120,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_passive_feature_Icon.webp",
   "id": "feat-1163",
   "kind": "feat",
   "nameEn": "Efficient Alchemy (Paragon)",
   "level": 20,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 720,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chain_Lightning_Icon.webp",
   "id": "feat-5805",
   "kind": "feat",
   "nameEn": "Mega Bomb",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-bomb",
   "theme": "theme-bomb",
   "x": 111,
   "y": -1730,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Shapechanger_Icon.webp",
   "id": "feat-129",
   "kind": "feat",
   "nameEn": "Perfect Mutagen",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-mutagen",
   "theme": "theme-mutagen",
   "x": -100,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Destructive_Wave_Icon.webp",
   "id": "feat-2751",
   "kind": "feat",
   "nameEn": "Plum Deluge",
   "level": 20,
   "actions": "3",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 520,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-2159",
   "kind": "feat",
   "nameEn": "Wish Alchemy",
   "level": 20,
   "actions": "",
   "rarity": "rare",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-craft",
   "theme": "theme-craft",
   "x": 320,
   "y": 1470,
   "captionSide": "below",
   "captionW": 126
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-bomb",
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
     210.5,
     -190
    ],
    [
     210.5,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-elixir",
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
     -410,
     -190
    ],
    [
     -410,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-mutagen",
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
     -200,
     190
    ],
    [
     -200,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-poison",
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
     -620,
     190
    ],
    [
     -620,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-craft",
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
     420,
     190
    ],
    [
     420,
     300
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5761",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     430
    ],
    [
     520,
     430
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5760",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     430
    ],
    [
     320,
     430
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-5762",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     430
    ],
    [
     -720,
     430
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5763",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -430
    ],
    [
     711,
     -430
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5764",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -430
    ],
    [
     111,
     -430
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5765",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -430
    ],
    [
     -310,
     -430
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5766",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -560
    ],
    [
     -310,
     -560
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-1594",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -560
    ],
    [
     311,
     -560
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5767",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     560
    ],
    [
     320,
     560
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-5768",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     560
    ],
    [
     -720,
     560
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-4719",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     560
    ],
    [
     -520,
     560
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-5769",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     560
    ],
    [
     -100,
     560
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5770",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -560
    ],
    [
     111,
     -560
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-99",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -690
    ],
    [
     311,
     -690
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-3627",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -600
    ],
    [
     411,
     -600
    ],
    [
     411,
     -690
    ],
    [
     511,
     -690
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5771",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     690
    ],
    [
     520,
     690
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5772",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     690
    ],
    [
     320,
     690
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-7062",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -690
    ],
    [
     -310,
     -690
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5773",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -690
    ],
    [
     111,
     -690
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-3573",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     690
    ],
    [
     -520,
     690
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5774",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -690
    ],
    [
     -710,
     -690
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-9531",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     690
    ],
    [
     -100,
     690
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-7061",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -600
    ],
    [
     11,
     -600
    ],
    [
     11,
     -690
    ],
    [
     -89,
     -690
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-5775",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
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
   "from": "theme-poison",
   "to": "feat-5776",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     690
    ],
    [
     -720,
     690
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-2158",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -730
    ],
    [
     11,
     -730
    ],
    [
     11,
     -820
    ],
    [
     -89,
     -820
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5777",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -820
    ],
    [
     -510,
     -820
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-9532",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     820
    ],
    [
     -520,
     820
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5778",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -820
    ],
    [
     311,
     -820
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5779",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -820
    ],
    [
     111,
     -820
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5780",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -820
    ],
    [
     -310,
     -820
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-5781",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     820
    ],
    [
     -720,
     820
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5782",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     950
    ],
    [
     320,
     950
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-9533",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     950
    ],
    [
     -100,
     950
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-7063",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -950
    ],
    [
     311,
     -950
    ]
   ]
  },
  {
   "from": "feat-5774",
   "to": "feat-5783",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -710,
     -690
    ],
    [
     -810,
     -690
    ],
    [
     -810,
     -950
    ],
    [
     -710,
     -950
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-5784",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     950
    ],
    [
     -300,
     950
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-1598",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     950
    ],
    [
     520,
     950
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-5785",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     950
    ],
    [
     -520,
     950
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-3636",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -950
    ],
    [
     -310,
     -950
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5786",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -950
    ],
    [
     111,
     -950
    ]
   ]
  },
  {
   "from": "feat-5771",
   "to": "feat-5787",
   "kind": "req",
   "primary": true,
   "points": [
    [
     520,
     690
    ],
    [
     620,
     690
    ],
    [
     620,
     1080
    ],
    [
     520,
     1080
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5788",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1080
    ],
    [
     311,
     -1080
    ]
   ]
  },
  {
   "from": "feat-5778",
   "to": "feat-5789",
   "kind": "req",
   "primary": true,
   "points": [
    [
     311,
     -820
    ],
    [
     411,
     -820
    ],
    [
     411,
     -1080
    ],
    [
     511,
     -1080
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-9534",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1080
    ],
    [
     111,
     -1080
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-111",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -1080
    ],
    [
     -510,
     -1080
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-112",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     1080
    ],
    [
     -720,
     1080
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-7064",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -990
    ],
    [
     -189,
     -990
    ],
    [
     -189,
     -1080
    ],
    [
     -289,
     -1080
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5790",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -990
    ],
    [
     11,
     -990
    ],
    [
     11,
     -1080
    ],
    [
     -89,
     -1080
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-9535",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1210
    ],
    [
     111,
     -1210
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5791",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -1210
    ],
    [
     -310,
     -1210
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-1153",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     1210
    ],
    [
     -720,
     1210
    ]
   ]
  },
  {
   "from": "feat-5774",
   "to": "feat-5792",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -710,
     -690
    ],
    [
     -810,
     -690
    ],
    [
     -810,
     -1210
    ],
    [
     -710,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5763",
   "to": "feat-5793",
   "kind": "req",
   "primary": true,
   "points": [
    [
     711,
     -430
    ],
    [
     811,
     -430
    ],
    [
     811,
     -1210
    ],
    [
     711,
     -1210
    ]
   ]
  },
  {
   "from": "theme-poison",
   "to": "feat-5794",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -620,
     300
    ],
    [
     -620,
     1340
    ],
    [
     -520,
     1340
    ]
   ]
  },
  {
   "from": "feat-111",
   "to": "feat-117",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -510,
     -1080
    ],
    [
     -610,
     -1080
    ],
    [
     -610,
     -1340
    ],
    [
     -710,
     -1340
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-5795",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     1340
    ],
    [
     -300,
     1340
    ]
   ]
  },
  {
   "from": "feat-5789",
   "to": "feat-5796",
   "kind": "req",
   "primary": true,
   "points": [
    [
     511,
     -1080
    ],
    [
     611,
     -1080
    ],
    [
     611,
     -1340
    ],
    [
     711,
     -1340
    ]
   ]
  },
  {
   "from": "feat-5791",
   "to": "feat-5797",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -310,
     -1210
    ],
    [
     -210,
     -1210
    ],
    [
     -210,
     -1470
    ],
    [
     -310,
     -1470
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5798",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1470
    ],
    [
     311,
     -1470
    ]
   ]
  },
  {
   "from": "feat-5791",
   "to": "feat-5799",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -310,
     -1210
    ],
    [
     -210,
     -1210
    ],
    [
     -210,
     -1470
    ],
    [
     -110,
     -1470
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5800",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -1600
    ],
    [
     -510,
     -1600
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5801",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -1600
    ],
    [
     -310,
     -1600
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5802",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1600
    ],
    [
     311,
     -1600
    ]
   ]
  },
  {
   "from": "theme-elixir",
   "to": "feat-5803",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -410,
     -300
    ],
    [
     -410,
     -1730
    ],
    [
     -310,
     -1730
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-1241",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1730
    ],
    [
     311,
     -1730
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-5804",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     1430
    ],
    [
     220,
     1430
    ],
    [
     220,
     1470
    ],
    [
     120,
     1470
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-1163",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     1430
    ],
    [
     620,
     1430
    ],
    [
     620,
     1470
    ],
    [
     720,
     1470
    ]
   ]
  },
  {
   "from": "theme-bomb",
   "to": "feat-5805",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     210.5,
     -300
    ],
    [
     211,
     -300
    ],
    [
     211,
     -1730
    ],
    [
     111,
     -1730
    ]
   ]
  },
  {
   "from": "theme-mutagen",
   "to": "feat-129",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -200,
     300
    ],
    [
     -200,
     1470
    ],
    [
     -100,
     1470
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-2751",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     1470
    ],
    [
     520,
     1470
    ]
   ]
  },
  {
   "from": "theme-craft",
   "to": "feat-2159",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     420,
     300
    ],
    [
     420,
     1470
    ],
    [
     320,
     1470
    ]
   ]
  }
 ]
};
