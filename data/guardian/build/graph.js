// Сгенерировано tools/build-class-aon.mjs guardian — не редактируйте вручную (правьте data/guardian/manual или source и пересоберите).
window.CLASS_DATA = {
 "meta": {
  "classId": "guardian",
  "className": "Guardian",
  "classGen": "стража",
  "source": "https://2e.aonprd.com/Classes.aspx?ID=67",
  "sourceName": "Archives of Nethys",
  "fetchedAt": "2026-12-14T16:55:59.162Z",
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
  "cardGroups": [],
  "filters": [
   "uncommon"
  ],
  "legacyThemes": [],
  "legend": [],
  "updateCmd": "node tools/fetch-class-aon.mjs guardian",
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
   "minX": -762,
   "maxX": 774,
   "minY": -1690,
   "maxY": 1840
  },
  "grid": {
   "halves": [
    {
     "v": -1,
     "after": -44,
     "start": -365,
     "minX": -700,
     "maxX": 700,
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
     "minX": -742,
     "maxX": 754,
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
   "image": "wizard/Class_Paladin_Crown_Badge_Icon.png",
   "id": "root",
   "kind": "root",
   "nameEn": "Guardian",
   "level": 0,
   "x": 0,
   "y": 0
  },
  {
   "image": "fighter/Goading_Attack_Melee_Icon.webp",
   "id": "theme-taunt",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -94,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Protection_Icon.webp",
   "id": "theme-intercept",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": -542,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Shield_Master_Icon.webp",
   "id": "theme-shield",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 300,
   "y": -300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Rush_Attack_Icon.webp",
   "id": "theme-charge",
   "kind": "hub",
   "level": 0,
   "requires": [],
   "x": 354,
   "y": 300,
   "captionSide": "right",
   "captionW": 170
  },
  {
   "image": "fighter/Defence_Icon.webp",
   "id": "feat-7831",
   "kind": "feat",
   "nameEn": "Bodyguard",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 430,
   "captionSide": "below",
   "captionW": 95
  },
  {
   "image": "fighter/Charger_Weapon_Attack_Icon.webp",
   "id": "feat-5882",
   "kind": "feat",
   "nameEn": "Defensive Advance",
   "level": 1,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Enlarge_Reduce_Icon.webp",
   "id": "feat-7832",
   "kind": "feat",
   "nameEn": "Larger than Life (Guardian)",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Intimidating_Presence_Icon.webp",
   "id": "feat-7833",
   "kind": "feat",
   "nameEn": "Long-distance Taunt",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": -194,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shove_Icon.webp",
   "id": "feat-7834",
   "kind": "feat",
   "nameEn": "Punishing Shove",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 54,
   "y": 430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shield_spell_Icon.webp",
   "id": "feat-4772",
   "kind": "feat",
   "nameEn": "Reactive Shield",
   "level": 1,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -430,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Shield_Master_Block_Icon.webp",
   "id": "feat-7835",
   "kind": "feat",
   "nameEn": "Shield Warfare",
   "level": 1,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Backbreaker_Icon.webp",
   "id": "feat-7836",
   "kind": "feat",
   "nameEn": "Shoulder Check",
   "level": 1,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 430,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Pushing_Attack_Melee_Icon.webp",
   "id": "feat-4776",
   "kind": "feat",
   "nameEn": "Aggressive Block",
   "level": 2,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Multiattack_Defense_Icon.webp",
   "id": "feat-7837",
   "kind": "feat",
   "nameEn": "Covering Stance",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Snare_Icon.webp",
   "id": "feat-7838",
   "kind": "feat",
   "nameEn": "Hampering Stance",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": -194,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Brace_Melee_Icon.webp",
   "id": "feat-7839",
   "kind": "feat",
   "nameEn": "Phalanx Formation (Guardian)",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Polearm_Master_Opportunity_Attack_Icon.webp",
   "id": "feat-7840",
   "kind": "feat",
   "nameEn": "Raise Haft",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 600,
   "y": -560,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Blindness_Icon.webp",
   "id": "feat-7841",
   "kind": "feat",
   "nameEn": "Shield your Eyes",
   "level": 2,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Maintain_Intimidating_Presence_Icon.webp",
   "id": "feat-7842",
   "kind": "feat",
   "nameEn": "Shielding Taunt",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": 6,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Distracting_Strike_Melee_Icon.webp",
   "id": "feat-7843",
   "kind": "feat",
   "nameEn": "Taunting Strike",
   "level": 2,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": 206,
   "y": 560,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Projected_Ward_Icon.webp",
   "id": "feat-7844",
   "kind": "feat",
   "nameEn": "Area Armor",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Mage_Armour_Icon.webp",
   "id": "feat-7845",
   "kind": "feat",
   "nameEn": "Armored Courage",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "magus/Protection_from_Energy_Icon.webp",
   "id": "feat-7846",
   "kind": "feat",
   "nameEn": "Energy Interceptor",
   "level": 4,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Diving_Strike_Icon.webp",
   "id": "feat-7847",
   "kind": "feat",
   "nameEn": "Flying Tackle",
   "level": 4,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 690,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "wizard/Hold_Person_Icon.webp",
   "id": "feat-7848",
   "kind": "feat",
   "nameEn": "Not so Fast!",
   "level": 4,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7838"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7838",
   "theme": "theme-taunt",
   "x": -194,
   "y": 690,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Steadfast_Strike_Icon.webp",
   "id": "feat-7849",
   "kind": "feat",
   "nameEn": "Proud Nail",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 690,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Blade_Ward_Icon.webp",
   "id": "feat-7850",
   "kind": "feat",
   "nameEn": "Shielded Attrition",
   "level": 4,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -690,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Disarming_Attack_Melee_Icon.webp",
   "id": "feat-7851",
   "kind": "feat",
   "nameEn": "Disarming Intercept",
   "level": 6,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Dual_Wielder_Bonus_Armour_Class_Icon.webp",
   "id": "feat-7852",
   "kind": "feat",
   "nameEn": "Guarded Advance (Guardian)",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Opportunity_Advantage_Icon.webp",
   "id": "feat-7853",
   "kind": "feat",
   "nameEn": "Lock Down",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7838"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7838",
   "theme": "theme-taunt",
   "x": -194,
   "y": 820,
   "captionSide": "below",
   "captionW": 95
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
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 54,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Uncanny_Dodge_Icon.webp",
   "id": "feat-4803",
   "kind": "feat",
   "nameEn": "Reflexive Shield",
   "level": 6,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sentinel_Vengeance_Icon.webp",
   "id": "feat-7854",
   "kind": "feat",
   "nameEn": "Retaliating Rescue",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Topple_Icon.webp",
   "id": "feat-7855",
   "kind": "feat",
   "nameEn": "Ring their Bell",
   "level": 6,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 820,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Shatter_Icon.webp",
   "id": "feat-7856",
   "kind": "feat",
   "nameEn": "Stomp Ground",
   "level": 6,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 654,
   "y": 820,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "wizard/Crown_of_Madness_Icon.webp",
   "id": "feat-7857",
   "kind": "feat",
   "nameEn": "Group Taunt",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": -194,
   "y": 950,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Primal_Stampede_Icon.webp",
   "id": "feat-7858",
   "kind": "feat",
   "nameEn": "Juggernaut Charge",
   "level": 8,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Stoneskin_Icon.webp",
   "id": "feat-6413",
   "kind": "feat",
   "nameEn": "Mighty Bulwark",
   "level": 8,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -950,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Mobile_Evade_Opportunity_Attack_Icon.webp",
   "id": "feat-7859",
   "kind": "feat",
   "nameEn": "Repositioning Block",
   "level": 8,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Deflect_Missiles_Icon.webp",
   "id": "feat-7860",
   "kind": "feat",
   "nameEn": "Shield from Arrows",
   "level": 8,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": -400,
   "y": -950,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Pommel_Strike_Icon.webp",
   "id": "feat-7861",
   "kind": "feat",
   "nameEn": "Shield Wallop",
   "level": 8,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 0,
   "y": -950,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "monk/Slam_Icon.webp",
   "id": "feat-7862",
   "kind": "feat",
   "nameEn": "Belly Flop",
   "level": 10,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 1080,
   "captionSide": "below",
   "captionW": 105
  },
  {
   "image": "wizard/Song_of_Defence_Icon.webp",
   "id": "feat-7863",
   "kind": "feat",
   "nameEn": "Get Behind Me!",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 1080,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Whirlwind_Attack_Icon.webp",
   "id": "feat-7864",
   "kind": "feat",
   "nameEn": "Momentum Strike",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Arcane_Ward_Icon.webp",
   "id": "feat-6266",
   "kind": "feat",
   "nameEn": "Shield Salvation",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 400,
   "y": -1080,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Lands_Stride_Difficult_Terrain_Icon.webp",
   "id": "feat-7865",
   "kind": "feat",
   "nameEn": "Sure-Footed",
   "level": 10,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 0,
   "y": -1080,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Tough_Icon.webp",
   "id": "feat-7866",
   "kind": "feat",
   "nameEn": "Tough Cookie",
   "level": 10,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -1080,
   "captionSide": "below",
   "captionW": 126
  },
  {
   "image": "fighter/Piercing_Strike_Icon.webp",
   "id": "feat-7867",
   "kind": "feat",
   "nameEn": "Armor Break",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 1210,
   "captionSide": "below",
   "captionW": 116
  },
  {
   "image": "fighter/Riposte_Icon.webp",
   "id": "feat-7868",
   "kind": "feat",
   "nameEn": "Armored Counterattack",
   "level": 12,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Grand_Slam_Icon.webp",
   "id": "feat-7869",
   "kind": "feat",
   "nameEn": "Devastating Shield Wallop",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7861"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7861",
   "theme": "theme-shield",
   "x": -200,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Defensive_Duellist_Icon.webp",
   "id": "feat-4839",
   "kind": "feat",
   "nameEn": "Paragon's Guard",
   "level": 12,
   "actions": "1",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Reposition_Malefactor_Icon.webp",
   "id": "feat-7870",
   "kind": "feat",
   "nameEn": "Right Where you Want Them",
   "level": 12,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": -194,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Sweeping_Attack_Icon.webp",
   "id": "feat-7871",
   "kind": "feat",
   "nameEn": "Scattering Charge",
   "level": 12,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Weakening_Strike_Icon.webp",
   "id": "feat-7872",
   "kind": "feat",
   "nameEn": "Weakening Assault",
   "level": 12,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 54,
   "y": 1210,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Globe_of_Invulnerability_Icon.webp",
   "id": "feat-7873",
   "kind": "feat",
   "nameEn": "Blanket Defense",
   "level": 14,
   "actions": "3",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Lacerate_Icon.webp",
   "id": "feat-7874",
   "kind": "feat",
   "nameEn": "Bloody Denial",
   "level": 14,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -242,
   "y": 1340,
   "captionSide": "below",
   "captionW": 137
  },
  {
   "image": "fighter/Rally_Icon.webp",
   "id": "feat-7875",
   "kind": "feat",
   "nameEn": "Keep up the Good Fight",
   "level": 14,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Feral_Instinct_Icon.webp",
   "id": "feat-7876",
   "kind": "feat",
   "nameEn": "Opening Stance",
   "level": 14,
   "actions": "4",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": 6,
   "y": 1340,
   "captionSide": "below",
   "captionW": 147
  },
  {
   "image": "fighter/Concussive_Smash_Icon.webp",
   "id": "feat-7877",
   "kind": "feat",
   "nameEn": "Clang!",
   "level": 16,
   "actions": "5",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": 6,
   "y": 1470,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "fighter/Topple_the_Big_Folk_Icon.webp",
   "id": "feat-7878",
   "kind": "feat",
   "nameEn": "Clobber",
   "level": 16,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 1470,
   "captionSide": "below",
   "captionW": 74
  },
  {
   "image": "fighter/Deflect_Missiles_Redirect_Icon.webp",
   "id": "feat-4849",
   "kind": "feat",
   "nameEn": "Improved Reflexive Shield",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-4803"
    ]
   ],
   "forbids": [],
   "parentId": "feat-4803",
   "theme": "theme-shield",
   "x": 600,
   "y": -1340,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Indomitable_Icon.webp",
   "id": "feat-7879",
   "kind": "feat",
   "nameEn": "Never!",
   "level": 16,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-taunt",
   "theme": "theme-taunt",
   "x": -194,
   "y": 1470,
   "captionSide": "below",
   "captionW": 63
  },
  {
   "image": "wizard/Disintegrate_Icon.webp",
   "id": "feat-7880",
   "kind": "feat",
   "nameEn": "Demolish Defenses",
   "level": 18,
   "actions": "2",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Otilukes_Resilient_Sphere_Icon.webp",
   "id": "feat-7881",
   "kind": "feat",
   "nameEn": "Perfect Protection",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -642,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Relentless_Avenger_Icon.webp",
   "id": "feat-7882",
   "kind": "feat",
   "nameEn": "Quick Vengeance",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-intercept",
   "theme": "theme-intercept",
   "x": -442,
   "y": 1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "wizard/Counterspell_Icon.webp",
   "id": "feat-7883",
   "kind": "feat",
   "nameEn": "Shield from Spells",
   "level": 18,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [
    [
     "feat-7860"
    ]
   ],
   "forbids": [],
   "parentId": "feat-7860",
   "theme": "theme-shield",
   "x": -600,
   "y": -1470,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Turn_the_Tide_Icon.webp",
   "id": "feat-4857",
   "kind": "feat",
   "nameEn": "Boundless Reprisals",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 454,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "fighter/Heavy_Armour_Master_Icon.webp",
   "id": "feat-7884",
   "kind": "feat",
   "nameEn": "Great Shield Mastery",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-shield",
   "theme": "theme-shield",
   "x": 200,
   "y": -1600,
   "captionSide": "below",
   "captionW": 150
  },
  {
   "image": "monk/Giants_Rage_Icon.webp",
   "id": "feat-7885",
   "kind": "feat",
   "nameEn": "Unyielding Force",
   "level": 20,
   "actions": "",
   "rarity": "common",
   "legacy": false,
   "requires": [],
   "forbids": [],
   "parentId": "theme-charge",
   "theme": "theme-charge",
   "x": 254,
   "y": 1730,
   "captionSide": "below",
   "captionW": 150
  }
 ],
 "edges": [
  {
   "from": "root",
   "to": "theme-taunt",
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
     -94,
     190
    ],
    [
     -94,
     300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-intercept",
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
     -542,
     190
    ],
    [
     -542,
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
     300,
     -190
    ],
    [
     300,
     -300
    ]
   ]
  },
  {
   "from": "root",
   "to": "theme-charge",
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
     354,
     190
    ],
    [
     354,
     300
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7831",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     430
    ],
    [
     -642,
     430
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-5882",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     430
    ],
    [
     454,
     430
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     430
    ],
    [
     -442,
     430
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7833",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     430
    ],
    [
     -194,
     430
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7834",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     390
    ],
    [
     154,
     390
    ],
    [
     154,
     430
    ],
    [
     54,
     430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4772",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -430
    ],
    [
     400,
     -430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7835",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -430
    ],
    [
     200,
     -430
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7836",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     430
    ],
    [
     254,
     430
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4776",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -560
    ],
    [
     200,
     -560
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7837",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     560
    ],
    [
     -642,
     560
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7838",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     560
    ],
    [
     -194,
     560
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7839",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     560
    ],
    [
     -442,
     560
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7840",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -470
    ],
    [
     500,
     -470
    ],
    [
     500,
     -560
    ],
    [
     600,
     -560
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7841",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -560
    ],
    [
     400,
     -560
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7842",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     560
    ],
    [
     6,
     560
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7843",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     520
    ],
    [
     106,
     520
    ],
    [
     106,
     560
    ],
    [
     206,
     560
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7844",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     690
    ],
    [
     -642,
     690
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7845",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -690
    ],
    [
     400,
     -690
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7846",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     690
    ],
    [
     -442,
     690
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7847",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     690
    ],
    [
     454,
     690
    ]
   ]
  },
  {
   "from": "feat-7838",
   "to": "feat-7848",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -194,
     560
    ],
    [
     -294,
     560
    ],
    [
     -294,
     690
    ],
    [
     -194,
     690
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7849",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     690
    ],
    [
     254,
     690
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7850",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -690
    ],
    [
     200,
     -690
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7851",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     820
    ],
    [
     -642,
     820
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7852",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     820
    ],
    [
     254,
     820
    ]
   ]
  },
  {
   "from": "feat-7838",
   "to": "feat-7853",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -194,
     560
    ],
    [
     -294,
     560
    ],
    [
     -294,
     820
    ],
    [
     -194,
     820
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-5832",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     780
    ],
    [
     154,
     780
    ],
    [
     154,
     820
    ],
    [
     54,
     820
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4803",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -820
    ],
    [
     400,
     -820
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7854",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     820
    ],
    [
     -442,
     820
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7855",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     820
    ],
    [
     454,
     820
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7856",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     780
    ],
    [
     554,
     780
    ],
    [
     554,
     820
    ],
    [
     654,
     820
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7857",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     950
    ],
    [
     -194,
     950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7858",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     950
    ],
    [
     454,
     950
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-6413",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -950
    ],
    [
     400,
     -950
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7859",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -950
    ],
    [
     200,
     -950
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7860",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -860
    ],
    [
     -300,
     -860
    ],
    [
     -300,
     -950
    ],
    [
     -400,
     -950
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7861",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -860
    ],
    [
     100,
     -860
    ],
    [
     100,
     -950
    ],
    [
     0,
     -950
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7862",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1080
    ],
    [
     454,
     1080
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7863",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1080
    ],
    [
     -642,
     1080
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7864",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1080
    ],
    [
     254,
     1080
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-6266",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -1080
    ],
    [
     400,
     -1080
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7865",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -990
    ],
    [
     100,
     -990
    ],
    [
     100,
     -1080
    ],
    [
     0,
     -1080
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7866",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -1080
    ],
    [
     200,
     -1080
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7867",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1210
    ],
    [
     254,
     1210
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7868",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1210
    ],
    [
     -642,
     1210
    ]
   ]
  },
  {
   "from": "feat-7861",
   "to": "feat-7869",
   "kind": "req",
   "primary": true,
   "points": [
    [
     0,
     -950
    ],
    [
     -100,
     -950
    ],
    [
     -100,
     -1210
    ],
    [
     -200,
     -1210
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-4839",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -1210
    ],
    [
     200,
     -1210
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7870",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     1210
    ],
    [
     -194,
     1210
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7871",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1210
    ],
    [
     454,
     1210
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7872",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1170
    ],
    [
     154,
     1170
    ],
    [
     154,
     1210
    ],
    [
     54,
     1210
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7873",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1340
    ],
    [
     -442,
     1340
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7874",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1300
    ],
    [
     -342,
     1300
    ],
    [
     -342,
     1340
    ],
    [
     -242,
     1340
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7875",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1340
    ],
    [
     -642,
     1340
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7876",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     1340
    ],
    [
     6,
     1340
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7877",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     1470
    ],
    [
     6,
     1470
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7878",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1470
    ],
    [
     254,
     1470
    ]
   ]
  },
  {
   "from": "feat-4803",
   "to": "feat-4849",
   "kind": "req",
   "primary": true,
   "points": [
    [
     400,
     -820
    ],
    [
     500,
     -820
    ],
    [
     500,
     -1340
    ],
    [
     600,
     -1340
    ]
   ]
  },
  {
   "from": "theme-taunt",
   "to": "feat-7879",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -94,
     300
    ],
    [
     -94,
     1470
    ],
    [
     -194,
     1470
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7880",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1600
    ],
    [
     254,
     1600
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7881",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1600
    ],
    [
     -642,
     1600
    ]
   ]
  },
  {
   "from": "theme-intercept",
   "to": "feat-7882",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     -542,
     300
    ],
    [
     -542,
     1600
    ],
    [
     -442,
     1600
    ]
   ]
  },
  {
   "from": "feat-7860",
   "to": "feat-7883",
   "kind": "req",
   "primary": true,
   "points": [
    [
     -400,
     -950
    ],
    [
     -500,
     -950
    ],
    [
     -500,
     -1470
    ],
    [
     -600,
     -1470
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-4857",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1730
    ],
    [
     454,
     1730
    ]
   ]
  },
  {
   "from": "theme-shield",
   "to": "feat-7884",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     300,
     -300
    ],
    [
     300,
     -1600
    ],
    [
     200,
     -1600
    ]
   ]
  },
  {
   "from": "theme-charge",
   "to": "feat-7885",
   "kind": "theme",
   "primary": true,
   "points": [
    [
     354,
     300
    ],
    [
     354,
     1730
    ],
    [
     254,
     1730
    ]
   ]
  }
 ]
};
