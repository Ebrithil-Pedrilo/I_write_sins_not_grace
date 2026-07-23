(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.GuthologyCardData = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  return Object.freeze({
  "warlords": {
    "raven": {
      "id": "raven",
      "name": "Blood, o Ceifador",
      "icon": "🩸",
      "roles": [
        "carry"
      ],
      "faction": "raven",
      "hp": 12,
      "blurb": "Corvo — pressão, mobilidade e dano cirúrgico.",
      "passive": "Couraça de Almas: dano direto contra a vida do time é reduzido em 1 (mínimo 1).",
      "power": {
        "name": "Ceifar o Fraco",
        "cost": 2,
        "target": "enemy",
        "text": "Cause 1 de dano a uma unidade inimiga. Se ela morrer, cure 1 da vida do seu time.",
        "kind": "raven"
      },
      "deck": [
        "raven_rat",
        "raven_spy",
        "raven_blade",
        "raven_saboteur",
        "raven_duelist",
        "raven_rider",
        "raven_knight",
        "raven_chief",
        "raven_feint",
        "raven_allin"
      ]
    },
    "viking": {
      "id": "viking",
      "name": "Ragnhild, Coração da Tempestade",
      "icon": "⚡",
      "roles": [
        "carry"
      ],
      "faction": "viking",
      "hp": 14,
      "blurb": "Fiorde — feridos ficam mais perigosos; agressão que se sustenta.",
      "power": {
        "name": "Prova de Sangue",
        "cost": 2,
        "target": "ally",
        "text": "Cause 1 de dano a um aliado; se ele sobreviver, recebe +3 ATQ permanente.",
        "kind": "viking"
      },
      "deck": [
        "viking_scout",
        "viking_skald",
        "viking_maiden",
        "viking_raider",
        "viking_berserker",
        "viking_huscarl",
        "viking_valkyrie",
        "viking_jarl",
        "viking_chant",
        "viking_valhalla"
      ]
    },
    "vale": {
      "id": "vale",
      "name": "Rainha Ysabet, Bastião Vivo",
      "icon": "👸",
      "roles": [
        "support"
      ],
      "faction": "vale",
      "hp": 20,
      "blurb": "Valebruma — muralha, formação e provocar; segura a linha.",
      "power": {
        "name": "Ordem do Bastião",
        "cost": 1,
        "target": "ally",
        "text": "Conceda +2 de Escudo a uma unidade aliada.",
        "kind": "vale"
      },
      "deck": [
        "vale_page",
        "vale_scout",
        "vale_shield",
        "vale_spear",
        "vale_sister",
        "vale_guard",
        "vale_marshal",
        "vale_rally",
        "vale_barricade",
        "vale_laststand"
      ]
    },
    "miku": {
      "id": "miku",
      "name": "Gabs Kimiko Kikamuito",
      "icon": "🎧",
      "roles": [
        "support"
      ],
      "faction": "miku",
      "hp": 16,
      "blurb": "Concerto — cura o time, buffa e escuda; salva no fio.",
      "power": {
        "name": "Refrão Impossível",
        "cost": 2,
        "target": "ally",
        "text": "Cure 2 de uma unidade aliada; cura excedente vira Escudo.",
        "kind": "miku"
      },
      "deck": [
        "miku_note",
        "miku_backup",
        "miku_duet",
        "miku_dancer",
        "miku_sonic",
        "miku_arranger",
        "miku_diva",
        "miku_encore",
        "miku_leek",
        "miku_world"
      ]
    },
    "priest": {
      "id": "priest",
      "name": "Sumo Sacerdote Marcelo Horse",
      "icon": "✠️",
      "roles": [
        "support"
      ],
      "faction": "priest",
      "hp": 20,
      "blurb": "Santuário — anjos, cura precisa e proteções contra grandes golpes.",
      "power": {
        "name": "Prece Restauradora",
        "cost": 2,
        "target": "ally",
        "filter": "wounded",
        "text": "Cure 1 de uma unidade aliada ferida. Não cura a vida da dupla.",
        "kind": "priestHeal"
      },
      "deck": [
        "priest_novice",
        "priest_cherub",
        "priest_sentinel",
        "priest_deaconess",
        "priest_annunciation",
        "priest_raphael",
        "priest_blessing",
        "priest_light_protection",
        "priest_assumptio",
        "priest_healing_circle"
      ]
    },
    "enchantress": {
      "id": "enchantress",
      "name": "Maelis, Tecelã Prismática",
      "icon": "🪄",
      "roles": [
        "support"
      ],
      "faction": "enchantress",
      "hp": 18,
      "blurb": "Ressonância — escudos preparados se transformam em cura e poder permanente.",
      "power": {
        "name": "Ponto de Ressonância",
        "cost": 1,
        "target": "ally",
        "text": "Dê +2 Escudo; se o alvo já tinha Escudo, também recebe +1 ATQ.",
        "kind": "enchantPower"
      },
      "deck": [
        "ench_threadling",
        "ench_rune_apprentice",
        "ench_mirror_guard",
        "ench_heartweaver",
        "ench_prism_familiar",
        "ench_archweaver",
        "ench_silver_thread",
        "ench_giant_stitch",
        "ench_vital_mending",
        "ench_prism_barrier"
      ]
    },
    "druid": {
      "id": "druid",
      "name": "Aldren, Guardião das Duas Luas",
      "icon": "🌿",
      "roles": [
        "carry",
        "support"
      ],
      "faction": "druid",
      "hp": 16,
      "hpByRole": {
        "carry": 15,
        "support": 16
      },
      "blurb": "Bosque — cria feras, fortalece a matilha e segura lanes com plantas antigas.",
      "power": {
        "name": "Chamado das Duas Luas",
        "cost": 2,
        "target": "lane",
        "choices": [
          {
            "id": "wolf",
            "name": "Lobo 2/1 · Ímpeto",
            "icon": "🐺"
          },
          {
            "id": "vulture",
            "name": "Urubu 1/2 · Provocar",
            "icon": "🦅"
          }
        ],
        "text": "Escolha: Lobo 2/1 com Ímpeto ou Urubu 1/2 exausto com Provocar.",
        "kind": "druid"
      },
      "deck": [
        "druid_acorn_scout",
        "druid_clearing_cub",
        "druid_bark_guard",
        "druid_moon_tender",
        "druid_packcaller",
        "druid_rootweaver",
        "druid_ancient_bear",
        "druid_grove_titan",
        "druid_wild_growth",
        "druid_call_pair"
      ]
    },
    "arena": {
      "id": "arena",
      "name": "Vexa, Mestra da Arena",
      "icon": "⚔️",
      "roles": [
        "support"
      ],
      "faction": "arena",
      "hp": 15,
      "blurb": "Arena — dá Ímpeto, aumenta a pressão e obriga confrontos imediatos.",
      "power": {
        "name": "Soltem as Feras!",
        "cost": 3,
        "target": "ally",
        "filter": "enemyInLane",
        "text": "Briga: o aliado e o inimigo legal mais frágil causam ATQ um ao outro. Respeita Provocar.",
        "kind": "arenaFight"
      },
      "deck": [
        "arena_heckler",
        "arena_sprinter",
        "arena_banner",
        "arena_hound",
        "arena_referee",
        "arena_drummer",
        "arena_champion",
        "arena_chainmaster",
        "arena_rush_order",
        "arena_gauntlet"
      ]
    },
    "succubus": {
      "id": "succubus",
      "name": "Velistra, Rosa da Agonia",
      "icon": "🌹",
      "roles": [
        "carry"
      ],
      "faction": "succubus",
      "hp": 14,
      "blurb": "Corte Rubra — transforma dor real em crescimento e luta no limite da própria vida.",
      "power": {
        "name": "Carícia Dolorosa",
        "cost": 2,
        "target": "ally",
        "filter": "canBleed1",
        "text": "Cause 1 de dano à Vida de um aliado. Se sobreviver, recebe +1/+1 permanente.",
        "kind": "succubus"
      },
      "deck": [
        "succ_imp",
        "succ_confessor",
        "succ_martyr",
        "succ_lasher",
        "succ_dancer",
        "succ_painweaver",
        "succ_matron",
        "succ_rapture",
        "succ_ecstasy",
        "succ_invitation"
      ]
    },
    "pirate": {
      "id": "pirate",
      "name": "Almirante Vhalmar, Rei do Naufrágio",
      "icon": "🏴‍☠️",
      "roles": [
        "carry"
      ],
      "faction": "pirate",
      "hp": 13,
      "blurb": "Naufrágio — tripulação agressiva e mortos consumidos para erguer Afogados.",
      "power": {
        "name": "Todos Voltam do Mar",
        "cost": 2,
        "target": "lane",
        "text": "Consuma o morto aliado mais recente e invoque um Afogado 1/1 com Ímpeto na lane.",
        "kind": "pirate"
      },
      "deck": [
        "pirate_deckhand",
        "pirate_lookout",
        "pirate_boarder",
        "pirate_anchor",
        "pirate_gunner",
        "pirate_mistblade",
        "pirate_boatswain",
        "pirate_dreadcaptain",
        "pirate_broadside",
        "pirate_allhands"
      ]
    },
    "bloodlord": {
      "id": "bloodlord",
      "name": "Lord Vesper, Soberano Hemático",
      "icon": "🩸",
      "roles": [
        "carry"
      ],
      "faction": "bloodlord",
      "hp": 15,
      "blurb": "Corte Hemática — paga a vida da dupla para ferir, drenar e alimentar seus aliados.",
      "power": {
        "name": "Tributo Escarlate",
        "cost": 2,
        "target": "enemy",
        "damage": 3,
        "text": "Pague 1 de vida da dupla e cause 3. Se causar dano à Vida, cure 1 de uma unidade aliada ferida.",
        "kind": "bloodlord"
      },
      "deck": [
        "blood_novice",
        "blood_scribe",
        "blood_thrall",
        "blood_leechguard",
        "blood_physician",
        "blood_coagulate",
        "blood_reaver",
        "blood_archon",
        "blood_lancet",
        "blood_transfusion"
      ]
    },
    "rats": {
      "id": "rats",
      "name": "Gym Rat, Rei do Supino",
      "icon": "🐀",
      "roles": [
        "carry",
        "support"
      ],
      "faction": "rats",
      "hp": 15,
      "hpByRole": {
        "carry": 13,
        "support": 17
      },
      "blurb": "Homens-Rato — enxame híbrido, sucata, buffs de matilha e um botão nuclear.",
      "power": {
        "name": "Hora do Pump",
        "cost": 7,
        "target": "lane",
        "onceGame": true,
        "text": "Uma vez por partida: invoque o Avatar Gym Rat 7/7 exausto e dê +2 ATQ aos outros Ratos aliados da lane.",
        "kind": "ratsAvatar"
      },
      "deck": [
        "rats_runner",
        "rats_scrounger",
        "rats_shield",
        "rats_alchemist",
        "rats_pack",
        "rats_assassin",
        "rats_abomination",
        "rats_coach",
        "rats_scraprain",
        "ratomanocu"
      ]
    }
  },
  "cards": {
    "raven_rat": {
      "f": "raven",
      "name": "Rato de Estrada",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "🗡️",
      "text": "Batedor barato."
    },
    "raven_spy": {
      "f": "raven",
      "name": "Espião do Corvo",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🐦‍⬛",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "raven_blade": {
      "f": "raven",
      "name": "Lâmina Mercenária",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "⚔️",
      "text": "Ataque justo."
    },
    "raven_saboteur": {
      "f": "raven",
      "name": "Sabotadora da Ponte",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "💣",
      "text": "Ao entrar: 2 de dano no maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 2,
        "t": "big"
      }
    },
    "raven_duelist": {
      "f": "raven",
      "name": "Duelista Rubra",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 3,
      "icon": "🤺",
      "text": "Ao entrar: +2 ATQ nela mesma.",
      "onPlay": {
        "k": "selfAtk",
        "n": 2
      }
    },
    "raven_rider": {
      "f": "raven",
      "name": "Cavaleiro do Corvo",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 3,
      "icon": "🐎",
      "text": "Ímpeto: pode agir na hora.",
      "passive": "charge"
    },
    "raven_knight": {
      "f": "raven",
      "name": "Cavaleiro Negro",
      "type": "unit",
      "cost": 4,
      "atk": 6,
      "hp": 5,
      "icon": "♞",
      "text": "Ameaça ofensiva pesada."
    },
    "raven_chief": {
      "f": "raven",
      "name": "Chefe da Companhia",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "🪶",
      "text": "Ao entrar: +2 ATQ no aliado mais forte da lane.",
      "onPlay": {
        "k": "allyAtk",
        "n": 2,
        "t": "strong"
      }
    },
    "raven_feint": {
      "f": "raven",
      "name": "Finta Cruel",
      "type": "tactic",
      "cost": 1,
      "icon": "🩸",
      "text": "2 de dano no maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 2,
        "t": "big"
      }
    },
    "raven_allin": {
      "f": "raven",
      "name": "Tudo ou Nada",
      "type": "tactic",
      "cost": 3,
      "icon": "🔥",
      "text": "+1 ATQ em todos os seus aliados da lane.",
      "onPlay": {
        "k": "allyAtk",
        "n": 1,
        "t": "all"
      }
    },
    "viking_scout": {
      "f": "viking",
      "name": "Batedor do Fiorde",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "🛶",
      "text": "Ao entrar: +1 DEF nela mesma.",
      "onPlay": {
        "k": "selfDef",
        "n": 1
      }
    },
    "viking_skald": {
      "f": "viking",
      "name": "Skald Aprendiz",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🪕",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "viking_maiden": {
      "f": "viking",
      "name": "Donzela do Escudo",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 4,
      "icon": "🛡️",
      "text": "Ao entrar: cura 1 do aliado mais ferido.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "most"
      }
    },
    "viking_raider": {
      "f": "viking",
      "name": "Saqueador",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "🔨",
      "text": "Ao entrar: 2 de dano no maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 2,
        "t": "big"
      }
    },
    "viking_berserker": {
      "f": "viking",
      "name": "Berserker Marcado",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 4,
      "icon": "🪓",
      "text": "Fúria: +2 ATQ ao atacar se estiver ferido.",
      "rage": 2
    },
    "viking_huscarl": {
      "f": "viking",
      "name": "Huscarl Juramentado",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 3,
      "icon": "⚔️",
      "text": "Ao entrar: +1 ATQ nela mesma.",
      "onPlay": {
        "k": "selfAtk",
        "n": 1
      }
    },
    "viking_valkyrie": {
      "f": "viking",
      "name": "Valquíria do Ocaso",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 6,
      "icon": "🪽",
      "text": "Ao entrar: cura 2 do aliado mais ferido.",
      "onPlay": {
        "k": "heal",
        "n": 2,
        "t": "most"
      }
    },
    "viking_jarl": {
      "f": "viking",
      "name": "Jarl da Tempestade",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "🌩️",
      "text": "Ao entrar: +2 ATQ no aliado mais forte da lane.",
      "rage": 2,
      "onPlay": {
        "k": "allyAtk",
        "n": 2,
        "t": "strong"
      }
    },
    "viking_chant": {
      "f": "viking",
      "name": "Canto de Guerra",
      "type": "tactic",
      "cost": 1,
      "icon": "📯",
      "text": "+2 ATQ no aliado mais forte da lane.",
      "onPlay": {
        "k": "allyAtk",
        "n": 2,
        "t": "strong"
      }
    },
    "viking_valhalla": {
      "f": "viking",
      "name": "Até Valhalla!",
      "type": "tactic",
      "cost": 3,
      "icon": "🌌",
      "text": "+1 ATQ em todos os seus aliados da lane.",
      "onPlay": {
        "k": "allyAtk",
        "n": 1,
        "t": "all"
      }
    },
    "vale_page": {
      "f": "vale",
      "name": "Pajem do Portão",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "🛡️",
      "text": "Ao entrar: +1 DEF nela mesma.",
      "onPlay": {
        "k": "selfDef",
        "n": 1
      }
    },
    "vale_scout": {
      "f": "vale",
      "name": "Batedora da Muralha",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🦅",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "vale_shield": {
      "f": "vale",
      "name": "Porta-Escudo",
      "type": "unit",
      "cost": 2,
      "atk": 1,
      "hp": 5,
      "icon": "🔰",
      "text": "Provocar: inimigos miram nela primeiro.",
      "passive": "taunt"
    },
    "vale_spear": {
      "f": "vale",
      "name": "Lanceiro do Fosso",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "🔱",
      "text": "Ao entrar: 1 de dano no maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 1,
        "t": "big"
      }
    },
    "vale_sister": {
      "f": "vale",
      "name": "Irmã da Capela",
      "type": "unit",
      "cost": 3,
      "atk": 1,
      "hp": 4,
      "icon": "🕯️",
      "text": "Ao entrar: +2 Escudo no aliado mais frágil.",
      "onPlay": {
        "k": "allyShield",
        "n": 2,
        "t": "fragile"
      }
    },
    "vale_guard": {
      "f": "vale",
      "name": "Guarda do Portão",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 5,
      "icon": "⚔️",
      "text": "Provocar: inimigos miram nela primeiro.",
      "passive": "taunt"
    },
    "vale_marshal": {
      "f": "vale",
      "name": "Marechal de Valebruma",
      "type": "unit",
      "cost": 5,
      "atk": 4,
      "hp": 7,
      "icon": "👑",
      "text": "Ao entrar: +1 Escudo em todos os aliados da lane.",
      "onPlay": {
        "k": "allyShield",
        "n": 1,
        "t": "all"
      }
    },
    "vale_rally": {
      "f": "vale",
      "name": "Reagrupar!",
      "type": "tactic",
      "cost": 1,
      "icon": "📯",
      "text": "+2 ATQ no seu aliado de menor ATQ na lane.",
      "onPlay": {
        "k": "allyAtk",
        "n": 2,
        "t": "weak"
      }
    },
    "vale_barricade": {
      "f": "vale",
      "name": "Erguer Barricadas",
      "type": "tactic",
      "cost": 2,
      "icon": "🪵",
      "text": "+2 Escudo em todos os aliados da lane.",
      "onPlay": {
        "k": "allyShield",
        "n": 2,
        "t": "all"
      }
    },
    "vale_laststand": {
      "f": "vale",
      "name": "Segurar a Linha",
      "type": "tactic",
      "cost": 3,
      "icon": "🏰",
      "text": "+4 Escudo no seu aliado mais frágil da lane.",
      "onPlay": {
        "k": "allyShield",
        "n": 4,
        "t": "fragile"
      }
    },
    "miku_note": {
      "f": "miku",
      "name": "Miku de Abertura",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "🎼",
      "text": "Ao entrar: +1 DEF nela mesma.",
      "onPlay": {
        "k": "selfDef",
        "n": 1
      }
    },
    "miku_backup": {
      "f": "miku",
      "name": "Fã do Glowstick",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🩵",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "miku_duet": {
      "f": "miku",
      "name": "Miku de Dueto",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "🎶",
      "text": "Ao entrar: +1 ATQ nela mesma.",
      "onPlay": {
        "k": "selfAtk",
        "n": 1
      }
    },
    "miku_dancer": {
      "f": "miku",
      "name": "Dançarina Holográfica",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 4,
      "icon": "💃",
      "text": "Ao entrar: cura 1 do aliado mais ferido.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "most"
      }
    },
    "miku_sonic": {
      "f": "miku",
      "name": "Miku Sonic",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 3,
      "icon": "💫",
      "text": "Ímpeto: pode agir na hora.",
      "passive": "charge"
    },
    "miku_arranger": {
      "f": "miku",
      "name": "Arranjadora de Harmonia",
      "type": "unit",
      "cost": 3,
      "atk": 2,
      "hp": 4,
      "icon": "🎹",
      "text": "Ao entrar: +2 Escudo no aliado mais frágil.",
      "onPlay": {
        "k": "allyShield",
        "n": 2,
        "t": "fragile"
      }
    },
    "miku_diva": {
      "f": "miku",
      "name": "Diva Holográfica",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 6,
      "icon": "🪩",
      "text": "Ao entrar: cura 1 de todos os aliados da lane.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "all"
      }
    },
    "miku_encore": {
      "f": "miku",
      "name": "Encore Infinito",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "🎤",
      "text": "Ao entrar: cura 1 e +1 ATQ em todos os aliados da lane.",
      "onPlay": {
        "k": "encore"
      }
    },
    "miku_leek": {
      "f": "miku",
      "name": "Batida de Alho-Poró",
      "type": "tactic",
      "cost": 1,
      "icon": "🥬",
      "text": "Cura 1 do aliado mais ferido da lane.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "most"
      }
    },
    "miku_world": {
      "f": "miku",
      "name": "O Mundo é Meu!",
      "type": "tactic",
      "cost": 3,
      "icon": "🌐",
      "text": "+1 ATQ e cura 1 em todos os aliados da lane.",
      "onPlay": {
        "k": "worldbuff"
      }
    },
    "priest_novice": {
      "f": "priest",
      "name": "Noviço do Corcel",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "📜",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "priest_cherub": {
      "f": "priest",
      "name": "Querubim do Alvorecer",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "👼",
      "text": "Ao entrar: cure 1 do aliado mais ferido da lane.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "most"
      }
    },
    "priest_sentinel": {
      "f": "priest",
      "name": "Sentinela Angelical",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 5,
      "icon": "👼",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "priest_deaconess": {
      "f": "priest",
      "name": "Diaconisa da Aurora",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🕯️",
      "text": "Ao entrar: cure 2 do aliado mais ferido da lane.",
      "onPlay": {
        "k": "heal",
        "n": 2,
        "t": "most"
      }
    },
    "priest_annunciation": {
      "f": "priest",
      "name": "Anjo da Anunciação",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 4,
      "icon": "📯",
      "text": "Ao entrar: outro aliado frágil recebe +1/+1 permanente.",
      "onPlay": {
        "k": "allyStats",
        "atk": 1,
        "hp": 1,
        "t": "fragile",
        "excludeSelf": true
      }
    },
    "priest_raphael": {
      "f": "priest",
      "name": "Arcanjo Rafael",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "👼",
      "text": "Ao entrar: cure 2 de todos os aliados da lane.",
      "onPlay": {
        "k": "heal",
        "n": 2,
        "t": "all"
      }
    },
    "priest_blessing": {
      "f": "priest",
      "name": "Bênção",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 1,
      "icon": "🙏",
      "text": "Um aliado recebe +2 ATQ e +2 Vida permanentes.",
      "onPlay": {
        "k": "bless",
        "n": 2
      }
    },
    "priest_light_protection": {
      "f": "priest",
      "name": "Proteção da Luz",
      "type": "tactic",
      "targetUnit": "ally",
      "targetFilter": "noWard",
      "cost": 3,
      "icon": "✨",
      "text": "Um aliado ignora por completo a próxima fonte de dano.",
      "onPlay": {
        "k": "ward"
      }
    },
    "priest_assumptio": {
      "f": "priest",
      "name": "Assumptio",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 2,
      "icon": "🕊️",
      "text": "Um aliado reduz em 2 todo dano por um ciclo completo de turnos.",
      "onPlay": {
        "k": "assumptio",
        "n": 2
      }
    },
    "priest_healing_circle": {
      "f": "priest",
      "name": "Círculo de Cura",
      "type": "tactic",
      "cost": 3,
      "icon": "⭕",
      "text": "Cure 2 de todos os aliados feridos da lane.",
      "onPlay": {
        "k": "heal",
        "n": 2,
        "t": "all"
      }
    },
    "ench_threadling": {
      "f": "enchantress",
      "name": "Fada do Dedal",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🧚",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "ench_rune_apprentice": {
      "f": "enchantress",
      "name": "Aprendiz de Runa",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "🔮",
      "text": "Ao entrar: +1 Escudo no aliado mais frágil.",
      "onPlay": {
        "k": "allyShield",
        "n": 1,
        "t": "fragile"
      }
    },
    "ench_mirror_guard": {
      "f": "enchantress",
      "name": "Guardiã do Espelho",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🪞",
      "text": "Provocar. Entra com +2 Escudo.",
      "passive": "taunt",
      "onPlay": {
        "k": "selfShield",
        "n": 2
      }
    },
    "ench_heartweaver": {
      "f": "enchantress",
      "name": "Bordadeira de Corações",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🧵",
      "text": "Cure 1 do mais ferido; cure 2 se ele já tinha Escudo.",
      "onPlay": {
        "k": "resonantHeal",
        "base": 1,
        "bonus": 1
      }
    },
    "ench_prism_familiar": {
      "f": "enchantress",
      "name": "Familiar Prismático",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 4,
      "icon": "💈",
      "text": "Buffa um aliado com Escudo; sem alvo, recebe +2 Escudo.",
      "onPlay": {
        "k": "prismFamiliar",
        "atk": 1,
        "hp": 1,
        "fallbackShield": 2
      }
    },
    "ench_archweaver": {
      "f": "enchantress",
      "name": "Arquiencantadora",
      "type": "unit",
      "cost": 5,
      "atk": 4,
      "hp": 6,
      "icon": "🪄",
      "text": "+1 Escudo a todos; quem já tinha Escudo também cura 1.",
      "onPlay": {
        "k": "resonantLane",
        "shield": 1,
        "healExisting": 1
      }
    },
    "ench_silver_thread": {
      "f": "enchantress",
      "name": "Fio de Prata",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 1,
      "icon": "🧶",
      "text": "+2 Escudo; se já tinha Escudo, cure 1.",
      "onPlay": {
        "k": "resonantShield",
        "shield": 2,
        "healExisting": 1
      }
    },
    "ench_giant_stitch": {
      "f": "enchantress",
      "name": "Encanto do Gigante",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 2,
      "icon": "🪡",
      "text": "+1 ATQ/+2 Vida; com Escudo, recebe +2 ATQ.",
      "onPlay": {
        "k": "resonantStats",
        "atk": 1,
        "hp": 2,
        "bonusAtk": 1
      }
    },
    "ench_vital_mending": {
      "f": "enchantress",
      "name": "Remendo Vital",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 2,
      "icon": "🩹",
      "text": "Cure 2 e conceda +1 Escudo.",
      "onPlay": {
        "k": "healShield",
        "heal": 2,
        "shield": 1
      }
    },
    "ench_prism_barrier": {
      "f": "enchantress",
      "name": "Barreira Prismática",
      "type": "tactic",
      "cost": 3,
      "icon": "🌈",
      "text": "+2 Escudo a todos; quem já tinha recebe +1 ATQ.",
      "onPlay": {
        "k": "resonantLane",
        "shield": 2,
        "atkExisting": 1
      }
    },
    "druid_acorn_scout": {
      "f": "druid",
      "name": "Batedora da Bolota",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🌰",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "druid_clearing_cub": {
      "f": "druid",
      "tribe": "beast",
      "name": "Filhote da Clareira",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "🐾",
      "text": "Fera jovem e eficiente."
    },
    "druid_bark_guard": {
      "f": "druid",
      "tribe": "plant",
      "name": "Guarda-Casca",
      "type": "unit",
      "cost": 2,
      "atk": 1,
      "hp": 5,
      "icon": "🌳",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "druid_moon_tender": {
      "f": "druid",
      "name": "Cuidadora Lunar",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🌙",
      "text": "Ao entrar: cure 1 do aliado mais ferido.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "most"
      }
    },
    "druid_packcaller": {
      "f": "druid",
      "name": "Chamador da Alcateia",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 4,
      "icon": "📯",
      "text": "Ao entrar: outras Feras da lane recebem +1 ATQ permanente.",
      "onPlay": {
        "k": "tribeAtk",
        "tribe": "beast",
        "n": 1,
        "excludeSelf": true
      }
    },
    "druid_rootweaver": {
      "f": "druid",
      "tribe": "plant",
      "name": "Tecelã de Raízes",
      "type": "unit",
      "cost": 3,
      "atk": 2,
      "hp": 4,
      "icon": "🪴",
      "text": "Ao entrar: cure 2 do aliado mais ferido.",
      "onPlay": {
        "k": "heal",
        "n": 2,
        "t": "most"
      }
    },
    "druid_ancient_bear": {
      "f": "druid",
      "tribe": "beast",
      "name": "Urso Ancestral",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 6,
      "icon": "🐻",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "druid_grove_titan": {
      "f": "druid",
      "tribe": "plant",
      "name": "Titã do Bosque",
      "type": "unit",
      "cost": 5,
      "atk": 4,
      "hp": 7,
      "icon": "🌲",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "druid_wild_growth": {
      "f": "druid",
      "name": "Crescimento Selvagem",
      "type": "tactic",
      "cost": 2,
      "icon": "🍃",
      "text": "Todas as Feras aliadas da lane recebem +1/+1 permanente.",
      "onPlay": {
        "k": "tribePack",
        "tribe": "beast",
        "atk": 1,
        "hp": 1
      }
    },
    "druid_call_pair": {
      "f": "druid",
      "name": "Chamado da Dupla",
      "type": "tactic",
      "cost": 3,
      "icon": "🌕",
      "text": "Invoque exaustos um Lobo 2/1 e um Urubu 1/2. Requer 2 espaços.",
      "onPlay": {
        "k": "summonTokens",
        "ids": [
          "druid_wolf_token",
          "druid_vulture_token"
        ],
        "exhausted": true,
        "requireSlots": 2
      }
    },
    "druid_wolf_token": {
      "f": "druid",
      "tribe": "beast",
      "token": true,
      "name": "Lobo Lunar",
      "type": "unit",
      "cost": 0,
      "atk": 2,
      "hp": 1,
      "icon": "🐺",
      "text": "Token Fera 2/1 com Ímpeto.",
      "passive": "charge"
    },
    "druid_vulture_token": {
      "f": "druid",
      "tribe": "beast",
      "token": true,
      "name": "Urubu Solar",
      "type": "unit",
      "cost": 0,
      "atk": 1,
      "hp": 2,
      "icon": "🦅",
      "text": "Token Fera 1/2 com Provocar.",
      "passive": "taunt"
    },
    "arena_heckler": {
      "f": "arena",
      "name": "Provocador da Arquibancada",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "📣",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "arena_sprinter": {
      "f": "arena",
      "name": "Corredora da Arena",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 1,
      "icon": "🏃",
      "text": "Ímpeto.",
      "passive": "charge"
    },
    "arena_banner": {
      "f": "arena",
      "name": "Porta-Estandarte Rubro",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🚩",
      "text": "Ao entrar: o aliado de menor ATQ recebe +1 ATQ permanente.",
      "onPlay": {
        "k": "allyAtk",
        "n": 1,
        "t": "weak"
      }
    },
    "arena_hound": {
      "f": "arena",
      "name": "Cão de Combate",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 2,
      "icon": "🐕",
      "text": "Ímpeto.",
      "passive": "charge"
    },
    "arena_referee": {
      "f": "arena",
      "name": "Árbitro de Ferro",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 4,
      "icon": "🛎️",
      "text": "Ao entrar: Briga com o inimigo legal mais frágil (dano simultâneo).",
      "onPlay": {
        "k": "autoFight",
        "fighter": "self"
      }
    },
    "arena_drummer": {
      "f": "arena",
      "name": "Tambor da Investida",
      "type": "unit",
      "cost": 3,
      "atk": 2,
      "hp": 4,
      "icon": "🥁",
      "text": "Ao entrar: outros aliados da lane recebem +1 ATQ permanente.",
      "onPlay": {
        "k": "allyAtk",
        "n": 1,
        "t": "all"
      }
    },
    "arena_champion": {
      "f": "arena",
      "name": "Campeã da Jaula",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 4,
      "icon": "🏆",
      "text": "Ímpeto.",
      "passive": "charge"
    },
    "arena_chainmaster": {
      "f": "arena",
      "name": "Mestre das Correntes",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "⛓️",
      "text": "Ao entrar: o outro aliado mais forte Briga com um inimigo legal.",
      "onPlay": {
        "k": "autoFight",
        "fighter": "strongOther"
      }
    },
    "arena_rush_order": {
      "f": "arena",
      "name": "Ordem de Investida",
      "type": "tactic",
      "cost": 1,
      "icon": "⚡",
      "text": "Prepare a unidade aliada mais forte que entrou neste turno e ainda não agiu.",
      "onPlay": {
        "k": "grantCharge"
      }
    },
    "arena_gauntlet": {
      "f": "arena",
      "name": "Luva do Desafio",
      "type": "tactic",
      "cost": 2,
      "icon": "🥊",
      "text": "Seu aliado mais forte que ainda não Brigou nesta rodada enfrenta o inimigo legal mais frágil.",
      "onPlay": {
        "k": "autoFight",
        "fighter": "strong"
      }
    },
    "succ_imp": {
      "f": "succubus",
      "name": "Diabrete Rosado",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "😈",
      "text": "Pequeno, rápido e imprudente."
    },
    "succ_confessor": {
      "f": "succubus",
      "name": "Confessor das Cicatrizes",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "🕯️",
      "text": "Ao entrar: sofre 1 de dano; se sobreviver, compre 1.",
      "onPlay": {
        "k": "selfPainDraw",
        "n": 1,
        "draw": 1
      }
    },
    "succ_martyr": {
      "f": "succubus",
      "name": "Mártir do Desejo",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 4,
      "icon": "🥀",
      "text": "Provocar. Ao perder Vida e sobreviver, recebe +1 ATQ.",
      "passive": "taunt",
      "painAtk": 1
    },
    "succ_lasher": {
      "f": "succubus",
      "name": "Açoitadora Carmesim",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "🪢",
      "text": "Pressão direta."
    },
    "succ_dancer": {
      "f": "succubus",
      "name": "Dançarina da Lâmina",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 3,
      "icon": "💃",
      "text": "Ímpeto.",
      "passive": "charge"
    },
    "succ_painweaver": {
      "f": "succubus",
      "name": "Tecelã da Dor",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 5,
      "icon": "🕸️",
      "text": "Ao perder Vida e sobreviver, recebe +1 ATQ.",
      "painAtk": 1
    },
    "succ_matron": {
      "f": "succubus",
      "name": "Matriarca da Rosa",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 6,
      "icon": "🌹",
      "text": "Ao entrar: sofre 1 de dano; se sobreviver, compre 1.",
      "onPlay": {
        "k": "selfPainDraw",
        "n": 1,
        "draw": 1
      }
    },
    "succ_rapture": {
      "f": "succubus",
      "name": "Êxtase Encarnado",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 7,
      "icon": "🖤",
      "text": "Ao perder Vida e sobreviver, recebe +1 ATQ.",
      "painAtk": 1
    },
    "succ_ecstasy": {
      "f": "succubus",
      "name": "Êxtase Cruel",
      "type": "tactic",
      "targetUnit": "ally",
      "cost": 1,
      "icon": "💋",
      "text": "Um aliado recebe +2 ATQ permanente.",
      "onPlay": {
        "k": "targetAtk",
        "n": 2
      }
    },
    "succ_invitation": {
      "f": "succubus",
      "name": "Convite Irrecusável",
      "type": "tactic",
      "targetUnit": "enemy",
      "targetFilter": "fightable",
      "cost": 2,
      "icon": "💌",
      "text": "Seu aliado mais forte que ainda não Brigou nesta rodada enfrenta o inimigo escolhido.",
      "onPlay": {
        "k": "forcedFight"
      }
    },
    "pirate_deckhand": {
      "f": "pirate",
      "name": "Marujo do Convés Partido",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 1,
      "icon": "🪝",
      "text": "Agressor barato."
    },
    "pirate_lookout": {
      "f": "pirate",
      "name": "Vigia do Nevoeiro",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🔭",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "pirate_boarder": {
      "f": "pirate",
      "name": "Abordador Encharcado",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "⚓",
      "text": "Tripulante eficiente."
    },
    "pirate_anchor": {
      "f": "pirate",
      "name": "Portador da Âncora",
      "type": "unit",
      "cost": 2,
      "atk": 1,
      "hp": 5,
      "icon": "⚓",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "pirate_gunner": {
      "f": "pirate",
      "name": "Artilheira do Casco Oco",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 3,
      "icon": "💣",
      "text": "Ao entrar: cause 1 ao maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 1,
        "t": "big"
      }
    },
    "pirate_mistblade": {
      "f": "pirate",
      "name": "Lâmina da Bruma",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 2,
      "icon": "🌫️",
      "text": "Ímpeto.",
      "passive": "charge"
    },
    "pirate_boatswain": {
      "f": "pirate",
      "name": "Contramestre sem Pulso",
      "type": "unit",
      "cost": 4,
      "atk": 3,
      "hp": 5,
      "icon": "☠️",
      "text": "Ao entrar: se houver espaço, invoque um Afogado 1/1 exausto.",
      "onPlay": {
        "k": "summon",
        "cardId": "pirate_drowned_token",
        "count": 1,
        "exhausted": true
      }
    },
    "pirate_dreadcaptain": {
      "f": "pirate",
      "name": "Capitão do Abismo",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 7,
      "icon": "🦑",
      "text": "A maré sempre cobra."
    },
    "pirate_broadside": {
      "f": "pirate",
      "name": "Bordada Fantasma",
      "type": "tactic",
      "cost": 2,
      "icon": "💥",
      "text": "Cause 2 ao maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 2,
        "t": "big"
      }
    },
    "pirate_allhands": {
      "f": "pirate",
      "name": "Todos ao Convés!",
      "type": "tactic",
      "cost": 3,
      "icon": "🏴‍☠️",
      "text": "Invoque até 2 Afogados 1/1 com Ímpeto.",
      "onPlay": {
        "k": "summonTokens",
        "ids": [
          "pirate_drowned_token",
          "pirate_drowned_token"
        ],
        "exhausted": false
      }
    },
    "pirate_drowned_token": {
      "f": "pirate",
      "tribe": "drowned",
      "token": true,
      "drowned": true,
      "name": "Tripulante Afogado",
      "type": "unit",
      "cost": 0,
      "atk": 1,
      "hp": 1,
      "icon": "🧟",
      "text": "Token 1/1 com Ímpeto. Não volta ao cemitério.",
      "passive": "charge"
    },
    "blood_novice": {
      "f": "bloodlord",
      "name": "Noviço Hemático",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "🩸",
      "text": "Sangue novo."
    },
    "blood_scribe": {
      "f": "bloodlord",
      "name": "Escriba de Veias",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 3,
      "icon": "📕",
      "text": "Ao entrar: sofre 1 de dano; se sobreviver, compre 1.",
      "onPlay": {
        "k": "selfPainDraw",
        "n": 1,
        "draw": 1
      }
    },
    "blood_thrall": {
      "f": "bloodlord",
      "name": "Servo Escarlate",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 3,
      "icon": "🗡️",
      "text": "Infantaria da corte."
    },
    "blood_leechguard": {
      "f": "bloodlord",
      "name": "Guarda-Sanguessuga",
      "type": "unit",
      "cost": 2,
      "atk": 3,
      "hp": 4,
      "icon": "🪱",
      "text": "Dreno 1: ao causar dano à Vida, cure até 1 da vida da dupla.",
      "drain": 1
    },
    "blood_physician": {
      "f": "bloodlord",
      "name": "Médica da Corte Rubra",
      "type": "unit",
      "targetUnit": "ally",
      "targetFilter": "wounded",
      "cost": 3,
      "atk": 2,
      "hp": 4,
      "icon": "🩺",
      "text": "Entre na lane do aliado escolhido e cure 2 dele.",
      "onPlay": {
        "k": "targetHeal",
        "n": 2
      }
    },
    "blood_coagulate": {
      "f": "bloodlord",
      "name": "Cavaleiro Coagulado",
      "type": "unit",
      "cost": 3,
      "atk": 2,
      "hp": 5,
      "icon": "🛡️",
      "text": "Provocar.",
      "passive": "taunt"
    },
    "blood_reaver": {
      "f": "bloodlord",
      "name": "Ceifador de Artérias",
      "type": "unit",
      "cost": 4,
      "atk": 5,
      "hp": 5,
      "icon": "🪓",
      "text": "Ao perder Vida e sobreviver, recebe +1 ATQ.",
      "painAtk": 1
    },
    "blood_archon": {
      "f": "bloodlord",
      "name": "Arconte da Hemomancia",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 7,
      "icon": "🦇",
      "text": "Dreno 2: ao causar dano à Vida, cure até 2 da vida da dupla.",
      "drain": 2
    },
    "blood_lancet": {
      "f": "bloodlord",
      "name": "Lanceta Rubra",
      "type": "tactic",
      "targetUnit": "enemy",
      "cost": 1,
      "icon": "🩸",
      "text": "Cause 1 a um inimigo; dano à Vida cura até 1 da vida da dupla.",
      "onPlay": {
        "k": "bloodDrain",
        "n": 1,
        "h": 1
      }
    },
    "blood_transfusion": {
      "f": "bloodlord",
      "name": "Transfusão Profana",
      "type": "tactic",
      "targetUnit": "ally",
      "targetFilter": "noDrain",
      "cost": 2,
      "icon": "🧪",
      "text": "Um aliado ganha Dreno 1 permanentemente. Não acumula.",
      "onPlay": {
        "k": "grantDrain",
        "n": 1
      }
    },
    "rats_runner": {
      "f": "rats",
      "tribe": "rat",
      "name": "Rato Corre-Cano",
      "type": "unit",
      "cost": 1,
      "atk": 2,
      "hp": 2,
      "icon": "🐀",
      "text": "Barato, rápido e suspeitamente musculoso."
    },
    "rats_scrounger": {
      "f": "rats",
      "tribe": "rat",
      "name": "Catador de Migalhas",
      "type": "unit",
      "cost": 1,
      "atk": 1,
      "hp": 2,
      "icon": "🧀",
      "text": "Ao entrar: compre 1.",
      "onPlay": {
        "k": "draw",
        "n": 1
      }
    },
    "rats_shield": {
      "f": "rats",
      "tribe": "rat",
      "name": "Tampa-Escudo",
      "type": "unit",
      "cost": 2,
      "atk": 1,
      "hp": 5,
      "icon": "🛡️",
      "text": "Provocar: uma tampa de bueiro surpreendentemente firme.",
      "passive": "taunt"
    },
    "rats_alchemist": {
      "f": "rats",
      "tribe": "rat",
      "name": "Alquimista do Esgoto",
      "type": "unit",
      "cost": 2,
      "atk": 2,
      "hp": 3,
      "icon": "🧪",
      "text": "Ao entrar: cause 1 de dano ao maior inimigo da lane.",
      "onPlay": {
        "k": "damage",
        "n": 1,
        "t": "big"
      }
    },
    "rats_pack": {
      "f": "rats",
      "tribe": "rat",
      "name": "Capitão da Matilha",
      "type": "unit",
      "cost": 3,
      "atk": 3,
      "hp": 4,
      "icon": "👑",
      "text": "Ao entrar: outros Homens-Rato aliados da lane recebem +1 ATQ permanente.",
      "onPlay": {
        "k": "ratAtk",
        "n": 1
      }
    },
    "rats_assassin": {
      "f": "rats",
      "tribe": "rat",
      "name": "Assassino do Sino",
      "type": "unit",
      "cost": 3,
      "atk": 4,
      "hp": 2,
      "icon": "🔔",
      "text": "Ímpeto: pode agir na hora.",
      "passive": "charge"
    },
    "rats_abomination": {
      "f": "rats",
      "tribe": "rat",
      "name": "Abominação Costurada",
      "type": "unit",
      "cost": 4,
      "atk": 4,
      "hp": 6,
      "icon": "🧵",
      "text": "Ao entrar: cure 1 de todos os aliados da lane.",
      "onPlay": {
        "k": "heal",
        "n": 1,
        "t": "all"
      }
    },
    "rats_coach": {
      "f": "rats",
      "tribe": "rat",
      "name": "Personal Ratainer",
      "type": "unit",
      "cost": 5,
      "atk": 5,
      "hp": 6,
      "icon": "🏋️",
      "text": "Ao entrar: Homens-Rato aliados da lane recebem +1 ATQ e +1 DEF permanentes.",
      "onPlay": {
        "k": "ratPack",
        "n": 1
      }
    },
    "rats_scraprain": {
      "f": "rats",
      "name": "Chuva de Sucata",
      "type": "tactic",
      "cost": 2,
      "icon": "🔩",
      "text": "Seus aliados da lane recebem +1 ATQ e +1 Escudo.",
      "onPlay": {
        "k": "packBuff",
        "n": 1
      }
    },
    "ratomanocu": {
      "f": "rats",
      "name": "Ratomanocu",
      "type": "tactic",
      "global": true,
      "cost": 5,
      "icon": "💥",
      "text": "Limpa TODAS as unidades da arena. Não causa dano à vida dos times.",
      "onPlay": {
        "k": "ratomanocu"
      }
    },
    "rats_avatar": {
      "f": "rats",
      "tribe": "rat",
      "token": true,
      "name": "Avatar do Gym Rat",
      "type": "unit",
      "cost": 7,
      "atk": 7,
      "hp": 7,
      "icon": "🏋️",
      "text": "7/7 exausto. Veio direto da área dos Warlords."
    },
    "neutral_coin": {
      "f": "neutral",
      "name": "A Moeda",
      "type": "tactic",
      "global": true,
      "cost": 0,
      "icon": "🪙",
      "text": "Ganhe +1 Mana nesta vez.",
      "onPlay": {
        "k": "coin",
        "n": 1
      }
    }
  }
});
});
