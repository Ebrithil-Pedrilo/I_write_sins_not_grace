"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const TD = require("./engine.js");
const CARD_DATA = require("./card-data.js");
const BALANCE = require("./balance-data.js");

test("o tabuleiro nasce com 24 slots, 8 torres e 2 Corações", () => {
  const game = TD.createGame();
  assert.equal(Object.values(game.board.slots).flat().length, 24);
  assert.equal(Object.values(game.board.structures).filter(s => s.kind === "torre").length, 8);
  assert.equal(Object.values(game.board.structures).filter(s => s.kind === "coracao").length, 2);
  assert.ok(Object.values(game.board.structures).filter(s => s.kind === "torre").every(s => s.hp === 20));
  assert.ok(Object.values(game.board.structures).filter(s => s.kind === "coracao").every(s => s.hp === 10));
});

test("uma zona aceita no máximo três unidades", () => {
  const game = TD.createGame();
  for (let slot = 0; slot < 3; slot++) {
    TD.placeUnit(game, { id: `u${slot}`, team: 0, attack: 1, hp: 1 }, { lane: "direita", zone: "externa", slot });
  }
  assert.throws(() => TD.placeUnit(game, { id: "u3", team: 0 }, { lane: "direita", zone: "externa", slot: 3 }), /Slot inválido/);
  assert.throws(() => TD.placeUnit(game, { id: "outra", team: 0 }, { lane: "direita", zone: "externa", slot: 0 }), /Slot ocupado/);
});

test("atacar uma torre da lane consome a única ação da unidade", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "soldado", team: 0, attack: 4, hp: 3 }, { lane: "esquerda", zone: "externa", slot: 0 });
  const tower = TD.towerId(1, "esquerda", "externa");
  assert.equal(TD.attackStructure(game, "soldado", tower).hpRemaining, 16);
  assert.equal(game.units.soldado.actionAvailable, false);
  assert.throws(() => TD.attackStructure(game, "soldado", tower), /Ataque inválido/);
});

test("a torre interna fica protegida enquanto a externa da lane estiver de pé", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "cerco", team: 0, attack: 5, hp: 5 }, { lane: "direita", zone: "externa", slot: 0 });
  const outer = TD.towerId(1, "direita", "externa");
  const inner = TD.towerId(1, "direita", "interna");
  assert.equal(TD.canAttackStructure(game, "cerco", inner), false);
  game.board.structures[outer].hp = 0;
  assert.equal(TD.canAttackStructure(game, "cerco", inner), true);
});

test("mover consome a ação e atualiza os dois slots", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "batedora", team: 0, attack: 2, hp: 3 }, { lane: "esquerda", zone: "interna", slot: 0 });
  TD.moveUnit(game, "batedora", { lane: "direita", zone: "externa", slot: 2 });
  assert.equal(game.board.slots[TD.zoneKey(0, "esquerda", "interna")][0], null);
  assert.equal(game.board.slots[TD.zoneKey(0, "direita", "externa")][2], "batedora");
  assert.equal(game.units.batedora.actionAvailable, false);
});

test("combate é simultâneo e remove as unidades derrotadas dos slots", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "a", team: 0, attack: 3, hp: 2 }, { lane: "esquerda", zone: "externa", slot: 0 });
  TD.placeUnit(game, { id: "b", team: 1, attack: 2, hp: 3 }, { lane: "esquerda", zone: "externa", slot: 0 });
  assert.deepEqual(TD.attackUnit(game, "a", "b"), { dealt: 3, received: 2, attackerDied: true, defenderDied: true });
  assert.equal(game.units.a, undefined);
  assert.equal(game.units.b, undefined);
  assert.equal(game.board.slots[TD.zoneKey(0, "esquerda", "externa")][0], null);
  assert.equal(game.board.slots[TD.zoneKey(1, "esquerda", "externa")][0], null);
});

test("Provocar restringe os alvos de combate na lane", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "a", team: 0, attack: 1, hp: 4 }, { lane: "direita", zone: "externa", slot: 0 });
  TD.placeUnit(game, { id: "guarda", team: 1, attack: 1, hp: 4, provocar: true }, { lane: "direita", zone: "externa", slot: 0 });
  TD.placeUnit(game, { id: "arqueira", team: 1, attack: 2, hp: 2 }, { lane: "direita", zone: "interna", slot: 0 });
  assert.deepEqual(TD.legalUnitTargets(game, "a"), ["guarda"]);
});

test("Fúria aumenta o dano quando a unidade ferida ataca", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "furiosa", team: 0, attack: 2, hp: 2, maxHp: 4, furia: 3 }, { lane: "esquerda", zone: "externa", slot: 0 });
  const target = TD.towerId(1, "esquerda", "externa");
  assert.equal(TD.attackStructure(game, "furiosa", target).damage, 5);
});

test("encerrar o turno alterna o time e renova suas ações", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "b", team: 1, attack: 1, hp: 2, actionAvailable: false }, { lane: "direita", zone: "externa", slot: 0 });
  assert.equal(TD.endTurn(game), 1);
  assert.equal(game.units.b.actionAvailable, true);
  assert.equal(game.turn, 1);
});

test("uma unidade não ataca torre de outra lane", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "soldado", team: 0, attack: 4, hp: 3 }, { lane: "esquerda", zone: "externa", slot: 0 });
  assert.equal(TD.canAttackStructure(game, "soldado", TD.towerId(1, "direita", "externa")), false);
});

test("o Coração só libera após as quatro torres do time caírem", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "campea", team: 0, attack: 10, hp: 8 }, { lane: "direita", zone: "externa", slot: 0 });
  const heart = TD.heartId(1);
  assert.equal(TD.canAttackStructure(game, "campea", heart), false);
  for (const lane of TD.LANES) for (const zone of TD.ZONES) game.board.structures[TD.towerId(1, lane, zone)].hp = 0;
  assert.equal(TD.canAttackStructure(game, "campea", heart), true);
  const result = TD.attackStructure(game, "campea", heart);
  assert.deepEqual(result.gameOver, { winnerTeam: 0, reason: "Coração inimigo destruído." });
});

test("o estado completo pode ser serializado para snapshots da rede", () => {
  const original = TD.createGame();
  TD.placeUnit(original, { id: "u1", team: 1, attack: 2, hp: 4 }, { lane: "esquerda", zone: "interna", slot: 2 });
  assert.deepEqual(JSON.parse(JSON.stringify(original)), original);
});

test("300 corridas headless chegam à destruição de um Coração", () => {
  for (let match = 0; match < 300; match++) {
    const game = TD.createGame();
    for (const team of [0, 1]) {
      TD.LANES.forEach((lane, index) => {
        TD.placeUnit(game, { id: `${team}-${lane}`, team, attack: 2 + ((match + index + team) % 3), hp: 8 }, { lane, zone: "externa", slot: 0 });
      });
    }

    let turns = 0;
    while (!game.over && turns < 80) {
      const team = game.activeTeam;
      for (const lane of TD.LANES) {
        const unitId = `${team}-${lane}`;
        const outer = TD.towerId(1 - team, lane, "externa");
        const inner = TD.towerId(1 - team, lane, "interna");
        const heart = TD.heartId(1 - team);
        const target = [outer, inner, heart].find(id => TD.canAttackStructure(game, unitId, id));
        if (target) TD.attackStructure(game, unitId, target);
        if (game.over) break;
      }
      if (!game.over) TD.endTurn(game);
      turns++;
    }
    assert.ok(game.over, `partida ${match} não terminou`);
    assert.ok(turns < 80);
  }
});

test("partida TCG cria quatro mãos e baralhos individuais de 20 cartas", () => {
  assert.equal(Object.keys(CARD_DATA.cards).length, 125);
  assert.equal(Object.keys(CARD_DATA.warlords).length, 12);
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  assert.equal(game.players.length, 4);
  for (const player of game.players) {
    assert.equal(player.hand.length, 4);
    assert.equal(player.deck.length, 16);
  }
  assert.equal(game.activeSeat, 0);
  assert.equal(game.players[0].mana, 1);
  assert.equal(game.players[0].maxMana, 1);
});

test("ordem 0, 2, 1, 3 compra carta e aumenta mana por rodada", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  const observed = [game.activeSeat];
  for (let i = 0; i < 4; i++) observed.push(TD.endTurn(game));
  assert.deepEqual(observed, [0, 2, 1, 3, 0]);
  assert.equal(game.round, 2);
  assert.equal(game.players[0].mana, 2);
  assert.equal(game.players[0].hand.length, 5);
  assert.equal(game.players[2].hand.length, 5);
});

test("jogar unidade remove a carta da mão, paga mana e ocupa o slot", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  const player = game.players[0];
  player.mana = 8;
  const affordable = player.hand.find(entry => {
    const card = CARD_DATA.cards[entry.cardId];
    return card.type === "unit" && card.cost <= player.mana;
  });
  assert.ok(affordable, "a mão deveria oferecer ao menos uma unidade");
  const beforeMana = player.mana;
  const card = CARD_DATA.cards[affordable.cardId];
  const unit = TD.playUnitCard(game, CARD_DATA, 0, affordable.uid, { lane: "esquerda", zone: "interna", slot: 0 });
  assert.equal(player.hand.some(entry => entry.uid === affordable.uid), false);
  assert.equal(player.mana, beforeMana - card.cost);
  assert.equal(unit.ownerSeat, 0);
  assert.equal(game.board.slots[TD.zoneKey(0, "esquerda", "interna")][0], unit.id);
});

test("Escudo absorve dano antes da Vida e Proteção bloqueia uma fonte", () => {
  const game = TD.createGame();
  TD.placeUnit(game, { id: "alvo", team: 1, attack: 0, hp: 5, shield: 2, protection: 1 }, { lane: "direita", zone: "externa", slot: 0 });
  const unit = game.units.alvo;
  assert.equal(TD.dealDamageToUnit(game, unit, 4).blocked, true);
  assert.equal(unit.hp, 5);
  assert.equal(TD.dealDamageToUnit(game, unit, 4).absorbed, 2);
  assert.equal(unit.hp, 3);
});

test("efeito Ao entrar compra carta e é resolvido depois da invocação", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  const player = game.players[0];
  player.mana = 8;
  player.hand = [{ uid: "spy", cardId: "raven_spy" }];
  player.deck = [{ uid: "extra", cardId: "raven_rat" }];
  TD.playUnitCard(game, CARD_DATA, 0, "spy", { lane: "esquerda", zone: "externa", slot: 0 });
  assert.deepEqual(player.hand, [{ uid: "extra", cardId: "raven_rat" }]);
  assert.equal(player.deck.length, 0);
});

test("tática de alvo paga mana e fortalece a unidade escolhida", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  const player = game.players[0];
  player.mana = 8;
  player.hand = [{ uid: "buff", cardId: "succ_ecstasy" }];
  TD.placeUnit(game, { id: "aliada", ownerSeat: 0, team: 0, attack: 2, hp: 3 }, { lane: "direita", zone: "interna", slot: 0 });
  TD.playTacticCard(game, CARD_DATA, 0, "buff", { targetUnitId: "aliada" });
  assert.equal(game.units.aliada.attack, 4);
  assert.equal(player.hand.length, 0);
  assert.equal(player.graveyard[0], "succ_ecstasy");
});

test("tática de lane aplica o efeito a aliados das duas zonas", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  const player = game.players[0];
  player.mana = 8;
  player.hand = [{ uid: "barreira", cardId: "vale_barricade" }];
  TD.placeUnit(game, { id: "u1", ownerSeat: 0, team: 0, attack: 1, hp: 2 }, { lane: "esquerda", zone: "externa", slot: 0 });
  TD.placeUnit(game, { id: "u2", ownerSeat: 1, team: 0, attack: 1, hp: 2 }, { lane: "esquerda", zone: "interna", slot: 0 });
  TD.playTacticCard(game, CARD_DATA, 0, "barreira", { lane: "esquerda" });
  assert.equal(game.units.u1.shield, 2);
  assert.equal(game.units.u2.shield, 2);
});

test("todas as táticas do catálogo resolvem sem quebrar o estado", () => {
  const tactics = Object.entries(CARD_DATA.cards).filter(([, card]) => card.type === "tactic");
  for (const [cardId, card] of tactics) {
    const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
    const player = game.players[0];
    player.mana = 99;
    player.hand = [{ uid: "t", cardId }];
    TD.placeUnit(game, { id: "ally", ownerSeat: 0, team: 0, attack: 3, hp: 2, maxHp: 4, tribe: "beast" }, { lane: "esquerda", zone: "interna", slot: 0 });
    TD.placeUnit(game, { id: "enemy", ownerSeat: 2, team: 1, attack: 2, hp: 4 }, { lane: "esquerda", zone: "interna", slot: 0 });
    const choice = card.targetUnit
      ? { targetUnitId: card.targetUnit === "enemy" ? "enemy" : "ally" }
      : card.global ? {} : { lane: "esquerda" };
    assert.doesNotThrow(() => TD.playTacticCard(game, CARD_DATA, 0, "t", choice), cardId);
    assert.equal(player.hand.length, 0, cardId);
  }
});

test("todos os efeitos Ao entrar do catálogo resolvem sem quebrar o estado", () => {
  const units = Object.entries(CARD_DATA.cards).filter(([, card]) => card.type === "unit" && !card.token && card.onPlay);
  for (const [cardId] of units) {
    const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
    const player = game.players[0];
    player.mana = 99;
    player.hand = [{ uid: "u", cardId }];
    player.deck = [{ uid: "draw", cardId: "raven_rat" }];
    TD.placeUnit(game, { id: "ally", ownerSeat: 0, team: 0, attack: 2, hp: 2, maxHp: 4, tribe: "beast", shield: 1 }, { lane: "esquerda", zone: "interna", slot: 0 });
    TD.placeUnit(game, { id: "enemy", ownerSeat: 2, team: 1, attack: 2, hp: 5 }, { lane: "esquerda", zone: "interna", slot: 0 });
    assert.doesNotThrow(() => TD.playUnitCard(game, CARD_DATA, 0, "u", { lane: "esquerda", zone: "externa", slot: 1 }), cardId);
  }
});

test("gold é individual e só pode ser doado ao parceiro em 1, 3 ou 5", () => {
  const game = TD.createCardGame(CARD_DATA, {}, () => 0.5);
  game.players[0].gold = 7;
  assert.deepEqual(TD.donateGold(game, 0, 3), { from: 4, to: 3 });
  assert.throws(() => TD.donateGold(game, 0, 2), /1, 3 ou 5/);
  assert.throws(() => TD.donateGold(game, 0, 5), /insuficiente/);
});

test("tabela decidida de retorno do warlord escala após suas mortes", () => {
  assert.deepEqual(TD.warlordReturnRule(1, 4), { rounds: 2, manaCost: 4 });
  assert.deepEqual(TD.warlordReturnRule(2, 4), { rounds: 2, manaCost: 5 });
  assert.deepEqual(TD.warlordReturnRule(3, 4), { rounds: 3, manaCost: 6 });
  assert.deepEqual(TD.warlordReturnRule(7, 4), { rounds: 3, manaCost: 7 });
});

test("warlord ocupa slot, sobe até o nível 5 sem zerar XP e mantém progresso", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  game.players[0].mana = 99;
  const unit = TD.playWarlord(game, CARD_DATA, BALANCE, 0, { lane: "direita", zone: "interna", slot: 0 });
  assert.equal(unit.isWarlord, true);
  assert.equal(game.board.slots[TD.zoneKey(0, "direita", "interna")][0], unit.id);
  TD.gainWarlordXp(game, BALANCE, 0, 16);
  assert.equal(game.players[0].warlord.level, 4);
  assert.equal(game.players[0].warlord.xp, 16);
  TD.gainWarlordXp(game, BALANCE, 0, 14);
  assert.equal(game.players[0].warlord.level, 5);
  assert.equal(game.players[0].warlord.xp, 30);
});

test("abate concede gold igual ao custo de mana da unidade derrotada", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  TD.placeUnit(game, { id: "vitima", ownerSeat: 2, team: 1, attack: 1, hp: 2, manaCost: 4 }, { lane: "esquerda", zone: "externa", slot: 0 });
  TD.dealDamageToUnit(game, game.units.vitima, 2, 0, BALANCE, null);
  assert.equal(game.players[0].gold, 4);
});

test("warlord perde itens ao morrer e agenda retorno com custo escalado", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  game.players[0].mana = 99;
  game.players[0].gold = 20;
  const unit = TD.playWarlord(game, CARD_DATA, BALANCE, 0, { lane: "direita", zone: "interna", slot: 0 });
  TD.buyItem(game, BALANCE, 0, "sword");
  assert.equal(game.players[0].warlord.items.length, 1);
  TD.dealDamageToUnit(game, unit, 99, 2, BALANCE, null);
  assert.equal(game.players[0].warlord.items.length, 0);
  assert.equal(game.players[0].warlord.deaths, 1);
  assert.equal(game.players[0].warlord.returnRound, game.round + 2);
});

test("loja limita o warlord a três equipamentos", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  game.players[0].mana = 99;
  game.players[0].gold = 99;
  const unit = TD.playWarlord(game, CARD_DATA, BALANCE, 0, { lane: "esquerda", zone: "externa", slot: 0 });
  const attackBefore = unit.attack;
  TD.buyItem(game, BALANCE, 0, "sword");
  TD.buyItem(game, BALANCE, 0, "shield");
  TD.buyItem(game, BALANCE, 0, "boots");
  assert.equal(unit.attack, attackBefore + 2);
  assert.equal(game.players[0].warlord.items.length, 3);
  assert.throws(() => TD.buyItem(game, BALANCE, 0, "taunt"), /três itens/);
});

test("dragões surgem nas rodadas 3 e 7 dentro de suas lanes", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  for (let i = 0; i < 8; i++) TD.endTurn(game, BALANCE);
  assert.equal(game.round, 3);
  assert.equal(game.dragons.young.spawned, true);
  assert.equal(game.dragons.young.lane, "direita");
  assert.equal(game.dragons.adult.spawned, false);
  for (let i = 0; i < 16; i++) TD.endTurn(game, BALANCE);
  assert.equal(game.round, 7);
  assert.equal(game.dragons.adult.spawned, true);
  assert.equal(game.dragons.adult.lane, "esquerda");
});

test("unidade pode escolher atacar e derrotar o dragão da própria lane", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  for (let i = 0; i < 8; i++) TD.endTurn(game, BALANCE);
  TD.placeUnit(game, { id: "cacadora", ownerSeat: 0, team: 0, attack: 12, hp: 6, manaCost: 3 }, { lane: "direita", zone: "externa", slot: 0 });
  const result = TD.attackDragon(game, BALANCE, "cacadora", "young");
  assert.equal(result.defeated, true);
  assert.equal(game.dragons.young.defeatedByTeam, 0);
  assert.equal(game.teams[0].attackBonus, 1);
});

test("dragão azul jovem concede mana permanente à dupla", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  const dragon = game.dragons.young;
  dragon.spawned = true;
  dragon.color = "blue";
  dragon.currentHp = 1;
  TD.placeUnit(game, { id: "cacadora", ownerSeat: 0, team: 0, attack: 1, hp: 5 }, { lane: "direita", zone: "externa", slot: 0 });
  TD.attackDragon(game, BALANCE, "cacadora", "young");
  assert.equal(game.teams[0].manaBonus, 1);
  TD.endTurn(game, BALANCE);
  TD.endTurn(game, BALANCE);
  TD.endTurn(game, BALANCE);
  TD.endTurn(game, BALANCE);
  assert.equal(game.players[0].maxMana, Math.min(game.round, 8) + 1);
});

test("dragão negro adulto reduz em 10 o HP máximo das torres inimigas", () => {
  const game = TD.createCardGame(CARD_DATA, { balance: BALANCE }, () => 0.5);
  const dragon = game.dragons.adult;
  dragon.spawned = true;
  dragon.color = "black";
  dragon.currentHp = 1;
  TD.placeUnit(game, { id: "cacadora", ownerSeat: 0, team: 0, attack: 1, hp: 5 }, { lane: "esquerda", zone: "externa", slot: 0 });
  TD.attackDragon(game, BALANCE, "cacadora", "adult");
  for (const lane of TD.LANES) for (const zone of TD.ZONES) {
    const tower = game.board.structures[TD.towerId(1, lane, zone)];
    assert.equal(tower.maxHp, 10);
    assert.equal(tower.hp, 10);
  }
});
