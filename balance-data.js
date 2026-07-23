(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  else root.GuthologyBalanceData = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const warlords = {
    raven: { cost: 3, attack: 4, hp: 4, entry: "Cause 1 de dano ao inimigo mais forte da lane.", entryEffect: { kind: "damageEnemy", amount: 1 }, levels: {
      2: { text: "Lâmina Faminta: +1 ATQ.", attack: 1 }, 3: { text: "Passo nas Sombras: entra com Proteção.", protection: 1 }, 4: { text: "Ceifador Veterano: +1 ATQ e +1 Vida.", attack: 1, hp: 1 }, 5: { text: "Morte Súbita: ganha Ímpeto e +1 gold por abate.", impeto: true, goldOnKill: 1 } } },
    viking: { cost: 4, attack: 4, hp: 6, furia: 2, entry: "Entra ferida em 1 e recebe Fúria 2.", entryEffect: { kind: "selfDamage", amount: 1 }, levels: {
      2: { text: "Sangue Forte: +1 Vida.", hp: 1 }, 3: { text: "Fúria da Tempestade: Fúria aumenta em 1.", furia: 1 }, 4: { text: "Machado do Trovão: +2 ATQ.", attack: 2 }, 5: { text: "Último Trovão: reflete 2 de dano ao ser ferida.", thorns: 2 } } },
    vale: { cost: 5, attack: 2, hp: 9, provocar: true, entry: "Entra com Provocar e Escudo 2.", entryEffect: { kind: "selfShield", amount: 2 }, levels: {
      2: { text: "Muralha Viva: +2 Vida.", hp: 2 }, 3: { text: "Formação Real: entra com +2 Escudo.", shield: 2 }, 4: { text: "Pedra e Juramento: reduz todo dano em 1.", damageReduction: 1 }, 5: { text: "Bastião Supremo: aliados da lane recebem Escudo 1 quando entra.", teamShieldOnSpawn: 1 } } },
    miku: { cost: 4, attack: 2, hp: 7, entry: "Cure 2 do aliado mais ferido da lane.", entryEffect: { kind: "healAlly", amount: 2 }, levels: {
      2: { text: "Primeiro Refrão: +1 Vida.", hp: 1 }, 3: { text: "Harmonia Protetora: entra com Escudo 2.", shield: 2 }, 4: { text: "Solo Impossível: +2 ATQ.", attack: 2 }, 5: { text: "Encore: ao atacar, cura 1 do aliado mais ferido da lane.", healTeamOnAttack: 1 } } },
    priest: { cost: 5, attack: 2, hp: 9, entry: "Concede Proteção ao aliado mais frágil da lane.", entryEffect: { kind: "protectAlly", amount: 1 }, levels: {
      2: { text: "Benção Vital: +2 Vida.", hp: 2 }, 3: { text: "Luz Guardiã: entra com Proteção.", protection: 1 }, 4: { text: "Fé Inabalável: reduz todo dano em 1.", damageReduction: 1 }, 5: { text: "Milagre: ao abater, cura 2 de si mesmo.", healOnKill: 2 } } },
    enchantress: { cost: 4, attack: 3, hp: 7, entry: "Concede Escudo 2 ao aliado mais frágil da lane.", entryEffect: { kind: "shieldAlly", amount: 2 }, levels: {
      2: { text: "Fio Reforçado: +1 Vida.", hp: 1 }, 3: { text: "Prisma Vivo: entra com Escudo 2.", shield: 2 }, 4: { text: "Trama Ofensiva: +2 ATQ.", attack: 2 }, 5: { text: "Barreira Perfeita: entra com Proteção e Escudo 2 adicionais.", protection: 1, shield: 2 } } },
    druid: { cost: 4, attack: 4, hp: 6, entry: "Feras aliadas da lane recebem +1 Vida.", entryEffect: { kind: "fortifyTribe", tribe: "beast", hp: 1 }, levels: {
      2: { text: "Casca Antiga: +2 Vida.", hp: 2 }, 3: { text: "Instinto Lunar: +1 ATQ.", attack: 1 }, 4: { text: "Guardião Duplo: entra com Escudo 2.", shield: 2 }, 5: { text: "Lua Cheia: ganha Provocar e Fúria 2.", provocar: true, furia: 2 } } },
    arena: { cost: 3, attack: 4, hp: 5, impeto: true, entry: "Ímpeto: pode agir imediatamente.", levels: {
      2: { text: "Aplausos: +1 Vida.", hp: 1 }, 3: { text: "Favorita da Multidão: +1 ATQ.", attack: 1 }, 4: { text: "Armadura da Arena: entra com Escudo 2.", shield: 2 }, 5: { text: "Campeã Invicta: +2 ATQ e reflete 1 de dano.", attack: 2, thorns: 1 } } },
    succubus: { cost: 4, attack: 5, hp: 5, painAtk: 1, entry: "Sofre 1 de dano; ao sobreviver, recebe +1 ATQ.", entryEffect: { kind: "selfDamage", amount: 1 }, levels: {
      2: { text: "Dor Doce: +1 Vida.", hp: 1 }, 3: { text: "Desejo Crescente: ganha +1 ATQ ao sobreviver a dano.", painAtk: 1 }, 4: { text: "Rosa Cruel: +2 ATQ.", attack: 2 }, 5: { text: "Agonia Perfeita: cura 2 ao abater uma unidade.", healOnKill: 2 } } },
    pirate: { cost: 4, attack: 4, hp: 5, entry: "Invoque um Afogado 1/1 exausto na lane, se houver espaço.", entryEffect: { kind: "summon", cardId: "pirate_drowned_token" }, levels: {
      2: { text: "Casco Reforçado: +1 Vida.", hp: 1 }, 3: { text: "Vento Favorável: ganha Ímpeto.", impeto: true }, 4: { text: "Canhão Fantasma: +2 ATQ.", attack: 2 }, 5: { text: "Rei do Naufrágio: invoca dois Afogados ao entrar.", extraSummon: 1 } } },
    bloodlord: { cost: 5, attack: 5, hp: 7, entry: "Cure 1 de si para cada aliado ferido na lane, até 2.", entryEffect: { kind: "bloodMend", amount: 2 }, levels: {
      2: { text: "Sangue Antigo: +1 Vida.", hp: 1 }, 3: { text: "Sede: cura 1 ao abater uma unidade.", healOnKill: 1 }, 4: { text: "Arconte Rubro: +2 ATQ.", attack: 2 }, 5: { text: "Imortalidade: entra com Proteção e +2 Vida.", protection: 1, hp: 2 } } },
    rats: { cost: 4, attack: 4, hp: 7, entry: "Homens-Rato aliados da lane recebem +1 ATQ.", entryEffect: { kind: "buffTribe", tribe: "rat", attack: 1 }, levels: {
      2: { text: "Mais Repetições: +1 ATQ.", attack: 1 }, 3: { text: "Tampa de Academia: entra com Escudo 2.", shield: 2 }, 4: { text: "Rei do Supino: +2 Vida e Provocar.", hp: 2, provocar: true }, 5: { text: "Personal Lendário: ratos da lane recebem também +1 Vida ao entrar.", teamTribeHpOnSpawn: 1 } } }
  };

  const items = {
    sword: { name: "Espada", cost: 4, text: "+2 ATQ.", attack: 2 },
    shield: { name: "Escudo", cost: 4, text: "+3 Vida máxima e atual.", hp: 3 },
    boots: { name: "Bota", cost: 5, text: "Concede Ímpeto.", impeto: true },
    thorns: { name: "Armadura de Espinhos", cost: 6, text: "+2 Vida e reflete 2 de dano.", hp: 2, thorns: 2 },
    stealth: { name: "Anel da Furtividade", cost: 5, text: "Concede Proteção ao ser equipado.", protection: 1 },
    taunt: { name: "Chamariz de Combate", cost: 3, text: "Concede Provocar.", provocar: true }
  };

  const dragons = {
    young: { name: "Dragão Jovem", round: 3, lane: "direita", hp: 12, attack: 3 },
    adult: { name: "Dragão Adulto", round: 7, lane: "esquerda", hp: 24, attack: 5 }
  };

  return Object.freeze({ warlords, items, dragons, xpThresholds: Object.freeze({ 2: 2, 3: 6, 4: 14, 5: 30 }) });
});
