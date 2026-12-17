// Сгенерировано tools/build-graph.mjs — не редактируйте вручную (правьте data/champion/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "champion",
  "className": "Поборник",
  "classGen": "поборника",
  "source": "https://pf2.ru/classes/champion?tab=feats",
  "fetchedAt": "2026-11-20T20:00:27.888Z",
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
  "cardGroups": [
   {
    "id": "group-sanct",
    "optional": true
   },
   {
    "id": "group-cause"
   },
   {
    "id": "group-devotion"
   },
   {
    "id": "group-blessing",
    "multi": true,
    "fromLevel": 3,
    "limit": 1,
    "bonus": {
     "id": "feat-5907",
     "add": 1
    }
   }
  ],
  "filters": [
   "uncommon",
   "unholy"
  ],
  "legend": [
   "sanct",
   "card"
  ],
  "updateCmd": "node tools/fetch-pf2.mjs",
  "note": "Русский · pf2.ru",
  "pendingLangs": [],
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
   "minX": -1644,
   "maxX": 1644,
   "minY": -1820,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -1600,
     "maxX": 1600,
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
     "minX": -1624,
     "maxX": 1624,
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
  "defaultLang": "pf2ru",
  "langs": [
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
     "prereq": "Требования",
     "fCommon": "только обычные",
     "fAvail": "только доступные",
     "fSpellshape": "выделить метамагию",
     "fLegacy": "доремастерные черты",
     "fUnholy": "нечестивые"
    }
   },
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
   "image": "wizard/Class_Paladin_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Champion",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": "Holy.webp",
   "id": "group-sanct",
   "kind": "group",
   "level": 0,
   "branch": "sanct"
  },
  {
   "image": "Holy.webp",
   "id": "sanct-holy",
   "kind": "option",
   "group": "group-sanct",
   "nameEn": "Holy",
   "level": 1,
   "branch": "sanct",
   "rarity": "common",
   "requires": []
  },
  {
   "image": "Unholy.webp",
   "id": "sanct-unholy",
   "kind": "option",
   "group": "group-sanct",
   "nameEn": "Unholy",
   "level": 1,
   "branch": "sanct",
   "rarity": "uncommon",
   "requires": []
  },
  {
   "image": "brave.webp",
   "id": "group-cause",
   "kind": "group",
   "level": 0,
   "branch": "cause"
  },
  {
   "image": "SubClassLiberation.webp",
   "id": "cause-12",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "common",
   "sanct": null,
   "requires": []
  },
  {
   "image": "SubClassRedemption.webp",
   "id": "cause-14",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "common",
   "sanct": "holy",
   "requires": [
    [
     "sanct-holy"
    ]
   ]
  },
  {
   "image": "SubClassObedience.webp",
   "id": "cause-13",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "common",
   "sanct": null,
   "requires": []
  },
  {
   "image": "SubClassInequality.webp",
   "id": "cause-10",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "uncommon",
   "sanct": "unholy",
   "requires": [
    [
     "sanct-unholy"
    ]
   ]
  },
  {
   "image": "SubClassVelichie.webp",
   "id": "cause-9",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "common",
   "sanct": "holy",
   "requires": [
    [
     "sanct-holy"
    ]
   ]
  },
  {
   "image": "SubClassDesecration.webp",
   "id": "cause-8",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "uncommon",
   "sanct": "unholy",
   "requires": [
    [
     "sanct-unholy"
    ]
   ]
  },
  {
   "image": "SubClassJustice.webp",
   "id": "cause-11",
   "kind": "option",
   "group": "group-cause",
   "level": 1,
   "branch": "cause",
   "rarity": "common",
   "sanct": null,
   "requires": []
  },
  {
   "image": "prayer.webp",
   "id": "group-devotion",
   "kind": "group",
   "level": 0,
   "branch": "devotion"
  },
  {
   "image": "SpellLayOfHands.webp",
   "id": "spell-2047",
   "kind": "option",
   "group": "group-devotion",
   "nameEn": "Lay on Hands",
   "level": 1,
   "branch": "devotion",
   "actions": "1",
   "rarity": "common",
   "requires": []
  },
  {
   "image": "SpellShieldsOfTheSpirit.webp",
   "id": "spell-2049",
   "kind": "option",
   "group": "group-devotion",
   "nameEn": "Shields of the Spirit",
   "level": 1,
   "branch": "devotion",
   "actions": "1",
   "rarity": "common",
   "requires": []
  },
  {
   "image": "SpellTouchOfCorruption.webp",
   "id": "spell-2048",
   "kind": "option",
   "group": "group-devotion",
   "nameEn": "Touch of the Void",
   "level": 1,
   "branch": "devotion",
   "actions": "1",
   "rarity": "common",
   "requires": []
  },
  {
   "image": "oath-of-defender.webp",
   "id": "group-blessing",
   "kind": "group",
   "level": 0,
   "branch": "blessing"
  },
  {
   "image": "DevWeapon.webp",
   "id": "blessing-armament",
   "kind": "option",
   "group": "group-blessing",
   "level": 3,
   "branch": "blessing",
   "requires": []
  },
  {
   "image": "DevShield.webp",
   "id": "blessing-shield",
   "kind": "option",
   "group": "group-blessing",
   "level": 3,
   "branch": "blessing",
   "requires": []
  },
  {
   "image": "DevProvornost.webp",
   "id": "blessing-swiftness",
   "kind": "option",
   "group": "group-blessing",
   "level": 3,
   "branch": "blessing",
   "requires": []
  },
  {
   "image": "brave.webp",
   "id": "theme-cause",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 328,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "SpellLayOfHands.webp",
   "id": "theme-devotion",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -348,
   "y": 300,
   "captionSide": "right",
   "captionW": 147
  },
  {
   "image": "oath-of-defender.webp",
   "id": "theme-blessing",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1424,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "300px-Hunger_of_Hadar.webp",
   "id": "theme-aura",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1176,
   "y": 300,
   "captionSide": "right",
   "captionW": 54
  },
  {
   "image": "shieldfeatsprotection.webp",
   "id": "theme-shield",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -952,
   "y": -300,
   "captionSide": "right",
   "captionW": 40
  },
  {
   "image": "Horse.webp",
   "id": "theme-steed",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -676,
   "y": -300,
   "captionSide": "right",
   "captionW": 80
  },
  {
   "image": "prayer.webp",
   "id": "theme-faith",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 600,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "Holy.webp",
   "id": "theme-sanct",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 1424,
   "y": 300,
   "captionSide": "right",
   "captionW": 120
  },
  {
   "image": "fight.webp",
   "id": "theme-combat",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -1400,
   "y": -300,
   "captionSide": "right",
   "captionW": 40
  },
  {
   "image": "wizard/Find_Familiar_Cat_Icon.webp",
   "id": "feat-5885",
   "kind": "feat",
   "nameEn": "Faithful Steed",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-steed",
   "theme": "theme-steed",
   "x": -576,
   "y": -430,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "SubClassLiberation.webp",
   "id": "feat-5889",
   "kind": "feat",
   "nameEn": "Unimpeded Step",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-12"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": -172,
   "y": 430,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "SubClassRedemption.webp",
   "id": "feat-5891",
   "kind": "feat",
   "nameEn": "Weight of Guilt",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-14"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 828,
   "y": 430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Portent_Icon.webp",
   "id": "feat-5883",
   "kind": "feat",
   "nameEn": "Deity's Domain",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 1100,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "SubClassObedience.webp",
   "id": "feat-5886",
   "kind": "feat",
   "nameEn": "Iron Repercussions",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-13"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 628,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "SubClassInequality.webp",
   "id": "feat-5890",
   "kind": "feat",
   "nameEn": "Vicious Vengeance",
   "level": 1,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "cause-10"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 28,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-5882",
   "kind": "feat",
   "nameEn": "Defensive Advance",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1252,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "SubClassVelichie.webp",
   "id": "feat-5881",
   "kind": "feat",
   "nameEn": "Brilliant Flash",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-9"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 228,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dominate_Person_Icon.webp",
   "id": "feat-5884",
   "kind": "feat",
   "nameEn": "Desperate Prayer",
   "level": 1,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 1500,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "SubClassDesecration.webp",
   "id": "feat-5888",
   "kind": "feat",
   "nameEn": "Ongoing Selfishness",
   "level": 1,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "cause-8"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 1028,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "SubClassJustice.webp",
   "id": "feat-5887",
   "kind": "feat",
   "nameEn": "Nimble Reprisal",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-11"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 428,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Split_Enchantment_Icon.webp",
   "id": "feat-7596",
   "kind": "feat",
   "nameEn": "Splinter Faith",
   "level": 1,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 500,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Dancing_Lights_Icon.webp",
   "id": "feat-5892",
   "kind": "feat",
   "nameEn": "Divine Grace",
   "level": 2,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 1100,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "health.webp",
   "id": "feat-5893",
   "kind": "feat",
   "nameEn": "Divine Health",
   "level": 2,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 900,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "oath-of-defender.webp",
   "id": "feat-7518",
   "kind": "feat",
   "nameEn": "Oath of The Defender",
   "level": 2,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 500,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "oath-of-avenger.webp",
   "id": "feat-7517",
   "kind": "feat",
   "nameEn": "Oath of The Avenger",
   "level": 2,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 700,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "oath-of-assassin.webp",
   "id": "feat-7519",
   "kind": "feat",
   "nameEn": "Oath of The Slayer",
   "level": 2,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 100,
   "y": -560,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "300px-Dethrone.webp",
   "id": "feat-5894",
   "kind": "feat",
   "nameEn": "Aura of Courage",
   "level": 4,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1076,
   "y": 690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Fear_Icon.webp",
   "id": "feat-5895",
   "kind": "feat",
   "nameEn": "Aura of Despair",
   "level": 4,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "sanct-unholy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1276,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "SpellShieldsOfTheSpirit.webp",
   "id": "feat-5898",
   "kind": "feat",
   "nameEn": "Security",
   "level": 4,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "spell-2049"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -1048,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "SpellTouchOfCorruption.webp",
   "id": "feat-5896",
   "kind": "feat",
   "nameEn": "Cruelty",
   "level": 4,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "spell-2048"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": 152,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Sculpt_Spells_Icon.webp",
   "id": "feat-5897",
   "kind": "feat",
   "nameEn": "Mercy",
   "level": 4,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -648,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "300px-Plant_Growth.webp",
   "id": "feat-7991",
   "kind": "feat",
   "nameEn": "Acclimated Mount",
   "level": 4,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -576,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Friends_Icon.webp",
   "id": "feat-5900",
   "kind": "feat",
   "nameEn": "Loyal Warhorse",
   "level": 6,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -376,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/True_Strike_Icon.webp",
   "id": "feat-5832",
   "kind": "feat",
   "nameEn": "Reactive Strike",
   "level": 6,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1500,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Chromatic_Orb_Icon.webp",
   "id": "feat-5899",
   "kind": "feat",
   "nameEn": "Expand Aura",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1076,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "smite.webp",
   "id": "feat-5901",
   "kind": "feat",
   "nameEn": "Smite",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -820,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Protection_from_Energy_Icon.webp",
   "id": "feat-4807",
   "kind": "feat",
   "nameEn": "Shield Warden",
   "level": 6,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-shield"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1324,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-4816",
   "kind": "feat",
   "nameEn": "Quick Shield Block",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1052,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Empowered_Evocation_Icon.webp",
   "id": "feat-5907",
   "kind": "feat",
   "nameEn": "Second Blessing",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "group-blessing"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1324,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/False_Life_Icon.webp",
   "id": "feat-5906",
   "kind": "feat",
   "nameEn": "Heal Mount",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ],
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -376,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Transmuters_Stone_passive_feature_Icon.webp",
   "id": "feat-5902",
   "kind": "feat",
   "nameEn": "Advanced Deity's Domain",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5883"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5883",
   "theme": "theme-faith",
   "x": 1100,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-5905",
   "kind": "feat",
   "nameEn": "Greater Security",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5898"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5898",
   "theme": "theme-devotion",
   "x": -1048,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Ray_of_Enfeeblement_Icon.webp",
   "id": "feat-5903",
   "kind": "feat",
   "nameEn": "Greater Cruelty",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5896"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5896",
   "theme": "theme-devotion",
   "x": 152,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Remove_Curse_Icon.webp",
   "id": "feat-5904",
   "kind": "feat",
   "nameEn": "Greater Mercy",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5897"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5897",
   "theme": "theme-devotion",
   "x": -648,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "sight.webp",
   "id": "feat-7521",
   "kind": "feat",
   "nameEn": "Sense Unholiness",
   "level": 8,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 1324,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Blindness_Icon.webp",
   "id": "feat-7520",
   "kind": "feat",
   "nameEn": "Sense Holiness",
   "level": 8,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 1524,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Longstrider.webp",
   "id": "feat-7992",
   "kind": "feat",
   "nameEn": "Faithful Stride",
   "level": 8,
   "actions": "2/3",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -576,
   "y": -950,
   "captionSide": "below",
   "captionW": 84
  },
  {
   "image": "wizard/Enlarge_Reduce_Icon.webp",
   "id": "feat-5908",
   "kind": "feat",
   "nameEn": "Imposing Destrier",
   "level": 10,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5900"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5900",
   "theme": "theme-steed",
   "x": -176,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Misty_Step_Icon.webp",
   "id": "feat-5911",
   "kind": "feat",
   "nameEn": "Spectral Advance",
   "level": 10,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-swiftness"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1324,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Magic_Weapon_Icon.webp",
   "id": "feat-5909",
   "kind": "feat",
   "nameEn": "Radiant Armament",
   "level": 10,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-armament"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1524,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Fire_Shield_Icon.webp",
   "id": "feat-5910",
   "kind": "feat",
   "nameEn": "Shield of Reckoning",
   "level": 10,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4807"
    ],
    [
     "blessing-shield"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4807",
   "theme": "theme-blessing",
   "x": -1124,
   "y": 1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "300px-Calm_Emotions.webp",
   "id": "feat-5913",
   "kind": "feat",
   "nameEn": "Aura of Faith",
   "level": 12,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy",
     "sanct-unholy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1276,
   "y": 1210,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Bladesong_Icon.webp",
   "id": "feat-5914",
   "kind": "feat",
   "nameEn": "Blessed Counterstrike",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-9",
     "cause-14",
     "cause-11",
     "cause-12"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 628,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Create_Undead_Icon.webp",
   "id": "feat-7523",
   "kind": "feat",
   "nameEn": "Pale Horse",
   "level": 12,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -376,
   "y": -1210,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Wall_of_Ice_Icon.webp",
   "id": "feat-5917",
   "kind": "feat",
   "nameEn": "Divine Wall",
   "level": 12,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -852,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Create_Water_Icon.webp",
   "id": "feat-5912",
   "kind": "feat",
   "nameEn": "Affliction Mercy",
   "level": 12,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5897"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5897",
   "theme": "theme-devotion",
   "x": -648,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Thunderwave_Icon.webp",
   "id": "feat-7993",
   "kind": "feat",
   "nameEn": "Steed's Toppling Strike",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5885"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5885",
   "theme": "theme-steed",
   "x": -576,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Banishment_Icon.webp",
   "id": "feat-7522",
   "kind": "feat",
   "nameEn": "Enforce Oath",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7518",
     "feat-7517",
     "feat-7519"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7518",
   "theme": "theme-faith",
   "x": 500,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Benign_Transposition_Teleport_Icon.webp",
   "id": "feat-5915",
   "kind": "feat",
   "nameEn": "Champion's Sacrifice",
   "level": 12,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [
    "sanct-unholy"
   ],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Focused_Conjuration_Icon.webp",
   "id": "feat-5916",
   "kind": "feat",
   "nameEn": "Devoted Focus",
   "level": 12,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "group-devotion"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -448,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Bursting_Sinew_Icon.webp",
   "id": "feat-5918",
   "kind": "feat",
   "nameEn": "Gruesome Strike",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-10",
     "cause-8",
     "cause-13"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 428,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Cure_Wounds.webp",
   "id": "feat-5920",
   "kind": "feat",
   "nameEn": "Aura of Life",
   "level": 14,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 876,
   "y": 1340,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Transmuters_Stone_Constitution_Icon.webp",
   "id": "feat-5921",
   "kind": "feat",
   "nameEn": "Aura of Righteousness",
   "level": 14,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "sanct-holy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1076,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-5919",
   "kind": "feat",
   "nameEn": "Aura of Determination",
   "level": 14,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1276,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Blur_Icon.webp",
   "id": "feat-5922",
   "kind": "feat",
   "nameEn": "Divine Reflexes",
   "level": 14,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Conjure_Barrage.webp",
   "id": "feat-7524",
   "kind": "feat",
   "nameEn": "Exalted Greatness",
   "level": 14,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1500,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Fire_Bolt_Icon.webp",
   "id": "feat-5925",
   "kind": "feat",
   "nameEn": "Instrument of Zeal",
   "level": 16,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5914"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5914",
   "theme": "theme-cause",
   "x": 828,
   "y": 1470,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Shadow_Blade_Icon.webp",
   "id": "feat-5924",
   "kind": "feat",
   "nameEn": "Instrument of Slaughter",
   "level": 16,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "cause-10",
     "cause-8",
     "cause-13"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 428,
   "y": 1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expert_Divination_Icon.webp",
   "id": "feat-5923",
   "kind": "feat",
   "nameEn": "Auspicious Mount",
   "level": 16,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5908"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5908",
   "theme": "theme-steed",
   "x": -176,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Illusory_Self_Icon.webp",
   "id": "feat-5926",
   "kind": "feat",
   "nameEn": "Shield of Grace",
   "level": 16,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4807"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4807",
   "theme": "theme-blessing",
   "x": -1324,
   "y": 1470,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Vampiric_Touch_Icon.webp",
   "id": "feat-5927",
   "kind": "feat",
   "nameEn": "Rejuvenating Touch",
   "level": 18,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -448,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Haste_Icon.webp",
   "id": "feat-5928",
   "kind": "feat",
   "nameEn": "Swift Retribution",
   "level": 18,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "group-cause"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 228,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Inured_to_Undeath_Icon.webp",
   "id": "feat-5929",
   "kind": "feat",
   "nameEn": "Ultimate Mercy",
   "level": 18,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5897"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5897",
   "theme": "theme-devotion",
   "x": -648,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Recovery_Icon.webp",
   "id": "feat-7527",
   "kind": "feat",
   "nameEn": "Retributive Focus",
   "level": 18,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-5884"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5884",
   "theme": "theme-faith",
   "x": 1500,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Planar_Binding.webp",
   "id": "feat-7526",
   "kind": "feat",
   "nameEn": "Fiendish Form",
   "level": 18,
   "actions": null,
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 1524,
   "y": 1600,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Grant_Flight_Icon.webp",
   "id": "feat-7525",
   "kind": "feat",
   "nameEn": "Celestial Form",
   "level": 18,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 1324,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-5931",
   "kind": "feat",
   "nameEn": "Sacred Defender",
   "level": 20,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-sanct",
   "theme": "theme-sanct",
   "x": 1524,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "DevWeapon.webp",
   "id": "feat-5930",
   "kind": "feat",
   "nameEn": "Armament Paragon",
   "level": 20,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-armament"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1124,
   "y": 1730,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "DevProvornost.webp",
   "id": "feat-5933",
   "kind": "feat",
   "nameEn": "Swift Paragon",
   "level": 20,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-swiftness"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1524,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "DevShield.webp",
   "id": "feat-5932",
   "kind": "feat",
   "nameEn": "Shield Paragon",
   "level": 20,
   "actions": null,
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "blessing-shield"
    ]
   ],
   "forbids": [],
   "parentId": "theme-blessing",
   "theme": "theme-blessing",
   "x": -1324,
   "y": 1730,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Extra_Attack_Icon.webp",
   "id": "feat-3622",
   "kind": "feat",
   "nameEn": "Agile Shield Grip",
   "level": 1,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1052,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-1087",
   "kind": "feat",
   "nameEn": "Everstand Stance",
   "level": 1,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -852,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Training_in_War_and_Song_Icon.webp",
   "id": "feat-3624",
   "kind": "feat",
   "nameEn": "Reliable Squire",
   "level": 2,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Protection_from_Evil_and_Good_Icon.webp",
   "id": "feat-3623",
   "kind": "feat",
   "nameEn": "Devoted Guardian",
   "level": 2,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1052,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Instinctive_Charm_Icon.webp",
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
   "x": -300,
   "y": -560,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-3629",
   "kind": "feat",
   "nameEn": "Inspiring Resilience",
   "level": 4,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 500,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Detect_Thoughts_Icon.webp",
   "id": "feat-3630",
   "kind": "feat",
   "nameEn": "Knock Sense",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Conjure_Elemental_Icon.webp",
   "id": "feat-8478",
   "kind": "feat",
   "nameEn": "Sacral Lord",
   "level": 4,
   "actions": "",
   "rarity": "rare",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 700,
   "y": -690,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Light_Icon.webp",
   "id": "feat-1089",
   "kind": "feat",
   "nameEn": "Light of Revelation",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -48,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Sunbeam_Icon.webp",
   "id": "feat-1090",
   "kind": "feat",
   "nameEn": "Sun Blade",
   "level": 4,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -448,
   "y": 690,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "wizard/Mage_Hand_Icon.webp",
   "id": "feat-1671",
   "kind": "feat",
   "nameEn": "Accelerating Touch",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -248,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Booming_Blade_Icon.webp",
   "id": "feat-1088",
   "kind": "feat",
   "nameEn": "Everstand Strike",
   "level": 4,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-1087"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1087",
   "theme": "theme-shield",
   "x": -852,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Gust_of_Wind_Icon.webp",
   "id": "feat-9512",
   "kind": "feat",
   "nameEn": "Chiardmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-steed",
   "theme": "theme-steed",
   "x": -776,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Expeditious_Retreat_Icon.webp",
   "id": "feat-9513",
   "kind": "feat",
   "nameEn": "Nidarrmar Steed",
   "level": 6,
   "actions": "",
   "rarity": "uncommon",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-steed",
   "theme": "theme-steed",
   "x": -576,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Wall_of_Stone_Icon.webp",
   "id": "feat-3634",
   "kind": "feat",
   "nameEn": "Shield Wall",
   "level": 6,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1052,
   "y": -820,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-1678",
   "kind": "feat",
   "nameEn": "Sacrifice Armor",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-combat",
   "theme": "theme-combat",
   "x": -1300,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Lock_Icon.webp",
   "id": "feat-1091",
   "kind": "feat",
   "nameEn": "Impassable Wall Stance",
   "level": 8,
   "actions": "1",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-5832"
    ]
   ],
   "forbids": [],
   "parentId": "feat-5832",
   "theme": "theme-combat",
   "x": -1500,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Greater_Invisibility_Icon.webp",
   "id": "feat-1682",
   "kind": "feat",
   "nameEn": "Resilient Touch",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -248,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Flaming_Sphere_Icon.webp",
   "id": "feat-3639",
   "kind": "feat",
   "nameEn": "Holy Light",
   "level": 10,
   "actions": "2",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "sanct-holy"
    ]
   ],
   "forbids": [],
   "parentId": "theme-faith",
   "theme": "theme-faith",
   "x": 700,
   "y": -1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Enhance_Leap_Icon.webp",
   "id": "feat-248",
   "kind": "feat",
   "nameEn": "Liberating Stride",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "cause-12"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 28,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Bone_Chill_Icon.webp",
   "id": "feat-3641",
   "kind": "feat",
   "nameEn": "Necromantic Deflection",
   "level": 12,
   "actions": "",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -1052,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Confusion_Icon.webp",
   "id": "feat-247",
   "kind": "feat",
   "nameEn": "Lasting Doubt",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "cause-14"
    ]
   ],
   "forbids": [],
   "parentId": "theme-cause",
   "theme": "theme-cause",
   "x": 228,
   "y": 1210,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Burning_Hands_Icon.webp",
   "id": "feat-1683",
   "kind": "feat",
   "nameEn": "Amplifying Touch",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "spell-2047"
    ]
   ],
   "forbids": [],
   "parentId": "theme-devotion",
   "theme": "theme-devotion",
   "x": -248,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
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
   "x": 700,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Improved_Abjuration_Icon.webp",
   "id": "feat-1688",
   "kind": "feat",
   "nameEn": "Greater Interpose",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": true,
   "requires": [
    [
     "feat-1678"
    ]
   ],
   "forbids": [],
   "parentId": "feat-1678",
   "theme": "theme-combat",
   "x": -1100,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-8479",
   "kind": "feat",
   "nameEn": "Sacral Monarch",
   "level": 14,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-8478"
    ]
   ],
   "forbids": [],
   "parentId": "feat-8478",
   "theme": "theme-faith",
   "x": 900,
   "y": -1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "wizard/Dimension_Door_Icon.webp",
   "id": "feat-2747",
   "kind": "feat",
   "nameEn": "Everdistant Defense",
   "level": 20,
   "actions": "5",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [],
   "forbids": [],
   "parentId": "theme-aura",
   "theme": "theme-aura",
   "x": 1076,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "300px-Banishing_Smite_Melee.webp",
   "id": "feat-1242",
   "kind": "feat",
   "nameEn": "Banishing Blow",
   "level": 20,
   "actions": "4",
   "rarity": "uncommon",
   "legacy": true,
   "requires": [
    [
     "feat-7519"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7519",
   "theme": "theme-faith",
   "x": 100,
   "y": -1730,
   "captionSide": "below",
   "captionW": 147
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-cause",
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
     328,
     190
    ],
    [
     328,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-devotion",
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
     -348,
     190
    ],
    [
     -348,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-blessing",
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
     -1424,
     190
    ],
    [
     -1424,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-aura",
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
     1176,
     190
    ],
    [
     1176,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-shield",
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
     -952,
     -190
    ],
    [
     -952,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-steed",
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
     -676,
     -190
    ],
    [
     -676,
     -300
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
     600,
     -190
    ],
    [
     600,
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
     1424,
     190
    ],
    [
     1424,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-combat",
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
     -1400,
     -190
    ],
    [
     -1400,
     -300
    ]
   ]
  },
  {
   "from": "theme-steed",
   "to": "feat-5885",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -676,
     -300
    ],
    [
     -676,
     -430
    ],
    [
     -576,
     -430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5889",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     390
    ],
    [
     -72,
     390
    ],
    [
     -72,
     430
    ],
    [
     -172,
     430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5891",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     390
    ],
    [
     728,
     390
    ],
    [
     728,
     430
    ],
    [
     828,
     430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-5883",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -430
    ],
    [
     1100,
     -430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5886",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     390
    ],
    [
     528,
     390
    ],
    [
     528,
     430
    ],
    [
     628,
     430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5890",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     390
    ],
    [
     128,
     390
    ],
    [
     128,
     430
    ],
    [
     28,
     430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-5882",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -340
    ],
    [
     -1152,
     -340
    ],
    [
     -1152,
     -430
    ],
    [
     -1252,
     -430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5881",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     430
    ],
    [
     228,
     430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-5884",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -340
    ],
    [
     1400,
     -340
    ],
    [
     1400,
     -430
    ],
    [
     1500,
     -430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5888",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     390
    ],
    [
     928,
     390
    ],
    [
     928,
     430
    ],
    [
     1028,
     430
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5887",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     430
    ],
    [
     428,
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
     600,
     -300
    ],
    [
     600,
     -430
    ],
    [
     500,
     -430
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-5892",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -470
    ],
    [
     1000,
     -470
    ],
    [
     1000,
     -560
    ],
    [
     1100,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-5893",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -470
    ],
    [
     800,
     -470
    ],
    [
     800,
     -560
    ],
    [
     900,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-7518",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -560
    ],
    [
     500,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-7517",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -560
    ],
    [
     700,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-7519",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -470
    ],
    [
     200,
     -470
    ],
    [
     200,
     -560
    ],
    [
     100,
     -560
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5894",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     690
    ],
    [
     1076,
     690
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5895",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     690
    ],
    [
     1276,
     690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-5898",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     650
    ],
    [
     -948,
     650
    ],
    [
     -948,
     690
    ],
    [
     -1048,
     690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-5896",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     650
    ],
    [
     52,
     650
    ],
    [
     52,
     690
    ],
    [
     152,
     690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-5897",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     650
    ],
    [
     -548,
     650
    ],
    [
     -548,
     690
    ],
    [
     -648,
     690
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-7991",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -690
    ],
    [
     -576,
     -690
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-5900",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -820
    ],
    [
     -376,
     -820
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -820
    ],
    [
     -1500,
     -820
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5899",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     820
    ],
    [
     1076,
     820
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-5901",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -820
    ],
    [
     -1300,
     -820
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-4807",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     820
    ],
    [
     -1324,
     820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4816",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -950
    ],
    [
     -1052,
     -950
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5907",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     950
    ],
    [
     -1324,
     950
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-5906",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -950
    ],
    [
     -376,
     -950
    ]
   ]
  },
  {
   "from": "feat-5883",
   "to": "feat-5902",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1100,
     -430
    ],
    [
     1200,
     -430
    ],
    [
     1200,
     -950
    ],
    [
     1100,
     -950
    ]
   ]
  },
  {
   "from": "feat-5898",
   "to": "feat-5905",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1048,
     690
    ],
    [
     -1148,
     690
    ],
    [
     -1148,
     950
    ],
    [
     -1048,
     950
    ]
   ]
  },
  {
   "from": "feat-5896",
   "to": "feat-5903",
   "kind": "req",
   "primary": true,
   "points": [
    [
     152,
     690
    ],
    [
     252,
     690
    ],
    [
     252,
     950
    ],
    [
     152,
     950
    ]
   ]
  },
  {
   "from": "feat-5897",
   "to": "feat-5904",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -648,
     690
    ],
    [
     -748,
     690
    ],
    [
     -748,
     950
    ],
    [
     -648,
     950
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-7521",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1424,
     300
    ],
    [
     1424,
     950
    ],
    [
     1324,
     950
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-7520",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1424,
     300
    ],
    [
     1424,
     950
    ],
    [
     1524,
     950
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-7992",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -950
    ],
    [
     -576,
     -950
    ]
   ]
  },
  {
   "from": "feat-5900",
   "to": "feat-5908",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -376,
     -820
    ],
    [
     -276,
     -820
    ],
    [
     -276,
     -1080
    ],
    [
     -176,
     -1080
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5911",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     1080
    ],
    [
     -1324,
     1080
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5909",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     1080
    ],
    [
     -1524,
     1080
    ]
   ]
  },
  {
   "from": "feat-4807",
   "to": "feat-5910",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1324,
     820
    ],
    [
     -1224,
     820
    ],
    [
     -1224,
     1080
    ],
    [
     -1124,
     1080
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5913",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     1210
    ],
    [
     1276,
     1210
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5914",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1170
    ],
    [
     528,
     1170
    ],
    [
     528,
     1210
    ],
    [
     628,
     1210
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-7523",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -1210
    ],
    [
     -376,
     -1210
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-5917",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -1210
    ],
    [
     -852,
     -1210
    ]
   ]
  },
  {
   "from": "feat-5897",
   "to": "feat-5912",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -648,
     690
    ],
    [
     -748,
     690
    ],
    [
     -748,
     1210
    ],
    [
     -648,
     1210
    ]
   ]
  },
  {
   "from": "feat-5885",
   "to": "feat-7993",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -576,
     -430
    ],
    [
     -476,
     -430
    ],
    [
     -476,
     -1210
    ],
    [
     -576,
     -1210
    ]
   ]
  },
  {
   "from": "feat-7518",
   "to": "feat-7522",
   "kind": "or",
   "primary": true,
   "points": [
    [
     500,
     -560
    ],
    [
     400,
     -560
    ],
    [
     400,
     -1210
    ],
    [
     500,
     -1210
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-5915",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -1210
    ],
    [
     -1300,
     -1210
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-5916",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     1210
    ],
    [
     -448,
     1210
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5918",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1210
    ],
    [
     428,
     1210
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5920",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     1300
    ],
    [
     976,
     1300
    ],
    [
     976,
     1340
    ],
    [
     876,
     1340
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5921",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     1340
    ],
    [
     1076,
     1340
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-5919",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     1340
    ],
    [
     1276,
     1340
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-5922",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -1340
    ],
    [
     -1300,
     -1340
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-7524",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -1340
    ],
    [
     -1500,
     -1340
    ]
   ]
  },
  {
   "from": "feat-5914",
   "to": "feat-5925",
   "kind": "req",
   "primary": true,
   "points": [
    [
     628,
     1210
    ],
    [
     728,
     1210
    ],
    [
     728,
     1470
    ],
    [
     828,
     1470
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5924",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1470
    ],
    [
     428,
     1470
    ]
   ]
  },
  {
   "from": "feat-5908",
   "to": "feat-5923",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -176,
     -1080
    ],
    [
     -76,
     -1080
    ],
    [
     -76,
     -1470
    ],
    [
     -176,
     -1470
    ]
   ]
  },
  {
   "from": "feat-4807",
   "to": "feat-5926",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1324,
     820
    ],
    [
     -1224,
     820
    ],
    [
     -1224,
     1470
    ],
    [
     -1324,
     1470
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-5927",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     1600
    ],
    [
     -448,
     1600
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-5928",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1600
    ],
    [
     228,
     1600
    ]
   ]
  },
  {
   "from": "feat-5897",
   "to": "feat-5929",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -648,
     690
    ],
    [
     -748,
     690
    ],
    [
     -748,
     1600
    ],
    [
     -648,
     1600
    ]
   ]
  },
  {
   "from": "feat-5884",
   "to": "feat-7527",
   "kind": "req",
   "primary": true,
   "points": [
    [
     1500,
     -430
    ],
    [
     1600,
     -430
    ],
    [
     1600,
     -1600
    ],
    [
     1500,
     -1600
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-7526",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1424,
     300
    ],
    [
     1424,
     1600
    ],
    [
     1524,
     1600
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-7525",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1424,
     300
    ],
    [
     1424,
     1600
    ],
    [
     1324,
     1600
    ]
   ]
  },
  {
   "from": "theme-sanct",
   "to": "feat-5931",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1424,
     300
    ],
    [
     1424,
     1730
    ],
    [
     1524,
     1730
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5930",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     1690
    ],
    [
     -1224,
     1690
    ],
    [
     -1224,
     1730
    ],
    [
     -1124,
     1730
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5933",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     1730
    ],
    [
     -1524,
     1730
    ]
   ]
  },
  {
   "from": "theme-blessing",
   "to": "feat-5932",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1424,
     300
    ],
    [
     -1424,
     1730
    ],
    [
     -1324,
     1730
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3622",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -430
    ],
    [
     -1052,
     -430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-1087",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -430
    ],
    [
     -852,
     -430
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-3624",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -560
    ],
    [
     -1300,
     -560
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3623",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -560
    ],
    [
     -1052,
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
     600,
     -300
    ],
    [
     600,
     -470
    ],
    [
     -200,
     -470
    ],
    [
     -200,
     -560
    ],
    [
     -300,
     -560
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-3629",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -690
    ],
    [
     500,
     -690
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-3630",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -690
    ],
    [
     -1300,
     -690
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-8478",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -690
    ],
    [
     700,
     -690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-1089",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     650
    ],
    [
     -148,
     650
    ],
    [
     -148,
     690
    ],
    [
     -48,
     690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-1090",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     690
    ],
    [
     -448,
     690
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-1671",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     690
    ],
    [
     -248,
     690
    ]
   ]
  },
  {
   "from": "feat-1087",
   "to": "feat-1088",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -852,
     -430
    ],
    [
     -752,
     -430
    ],
    [
     -752,
     -690
    ],
    [
     -852,
     -690
    ]
   ]
  },
  {
   "from": "theme-steed",
   "to": "feat-9512",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -676,
     -300
    ],
    [
     -676,
     -820
    ],
    [
     -776,
     -820
    ]
   ]
  },
  {
   "from": "theme-steed",
   "to": "feat-9513",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -676,
     -300
    ],
    [
     -676,
     -820
    ],
    [
     -576,
     -820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3634",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -820
    ],
    [
     -1052,
     -820
    ]
   ]
  },
  {
   "from": "theme-combat",
   "to": "feat-1678",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -1400,
     -300
    ],
    [
     -1400,
     -950
    ],
    [
     -1300,
     -950
    ]
   ]
  },
  {
   "from": "feat-5832",
   "to": "feat-1091",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1500,
     -820
    ],
    [
     -1600,
     -820
    ],
    [
     -1600,
     -950
    ],
    [
     -1500,
     -950
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-1682",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     1080
    ],
    [
     -248,
     1080
    ]
   ]
  },
  {
   "from": "theme-faith",
   "to": "feat-3639",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     600,
     -300
    ],
    [
     600,
     -1080
    ],
    [
     700,
     -1080
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-248",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1170
    ],
    [
     128,
     1170
    ],
    [
     128,
     1210
    ],
    [
     28,
     1210
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-3641",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -952,
     -300
    ],
    [
     -952,
     -1210
    ],
    [
     -1052,
     -1210
    ]
   ]
  },
  {
   "from": "theme-cause",
   "to": "feat-247",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     328,
     300
    ],
    [
     328,
     1210
    ],
    [
     228,
     1210
    ]
   ]
  },
  {
   "from": "theme-devotion",
   "to": "feat-1683",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -348,
     300
    ],
    [
     -348,
     1210
    ],
    [
     -248,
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
     600,
     -300
    ],
    [
     600,
     -1210
    ],
    [
     700,
     -1210
    ]
   ]
  },
  {
   "from": "feat-1678",
   "to": "feat-1688",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -1300,
     -950
    ],
    [
     -1200,
     -950
    ],
    [
     -1200,
     -1340
    ],
    [
     -1100,
     -1340
    ]
   ]
  },
  {
   "from": "feat-8478",
   "to": "feat-8479",
   "kind": "req",
   "primary": true,
   "points": [
    [
     700,
     -690
    ],
    [
     800,
     -690
    ],
    [
     800,
     -1340
    ],
    [
     900,
     -1340
    ]
   ]
  },
  {
   "from": "theme-aura",
   "to": "feat-2747",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     1176,
     300
    ],
    [
     1176,
     1730
    ],
    [
     1076,
     1730
    ]
   ]
  },
  {
   "from": "feat-7519",
   "to": "feat-1242",
   "kind": "req",
   "primary": true,
   "points": [
    [
     100,
     -560
    ],
    [
     0,
     -560
    ],
    [
     0,
     -1730
    ],
    [
     100,
     -1730
    ]
   ]
  }
 ]
};
