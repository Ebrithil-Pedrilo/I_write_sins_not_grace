(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.GuthologyTowerDefense = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const LANES = Object.freeze(["esquerda", "direita"]);
  const ZONES = Object.freeze(["externa", "interna"]);
  const SLOT_COUNT = 3;
  const TOWER_HP = 20;
  const HEART_HP = 10;
  const TURN_ORDER = Object.freeze([0, 2, 1, 3]);
  const MANA_CAP = 8;

  function assertTeam(team) {
    if (team !== 0 && team !== 1) throw new Error("Time inválido.");
  }

  function assertLane(lane) {
    if (!LANES.includes(lane)) throw new Error("Lane inválida.");
  }

  function towerId(team, lane, zone) {
    return `torre-${team}-${lane}-${zone}`;
  }

  function heartId(team) {
    return `coracao-${team}`;
  }

  function createTower(team, lane, zone) {
    return { id: towerId(team, lane, zone), kind: "torre", team, lane, zone, hp: TOWER_HP, maxHp: TOWER_HP };
  }

  function createHeart(team) {
    return { id: heartId(team), kind: "coracao", team, hp: HEART_HP, maxHp: HEART_HP };
  }

  function createBoard() {
    const slots = {};
    const structures = {};

    for (const team of [0, 1]) {
      for (const lane of LANES) {
        for (const zone of ZONES) {
          const key = zoneKey(team, lane, zone);
          slots[key] = Array(SLOT_COUNT).fill(null);
          const tower = createTower(team, lane, zone);
          structures[tower.id] = tower;
        }
      }
      const heart = createHeart(team);
      structures[heart.id] = heart;
    }

    return { lanes: [...LANES], slots, structures };
  }

  function createGame() {
    return {
      mode: "tower-defense",
      version: 1,
      board: createBoard(),
      units: {},
      turn: 0,
      activeTeam: 0,
      over: null,
      log: []
    };
  }

  function teamOfSeat(seat) {
    if (![0, 1, 2, 3].includes(seat)) throw new Error("Assento inválido.");
    return seat < 2 ? 0 : 1;
  }

  function roleOfSeat(seat) {
    return seat % 2 === 0 ? "carry" : "support";
  }

  function shuffle(list, rnd) {
    const result = list.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function createCardGame(catalog, config = {}, rnd = Math.random) {
    if (!catalog?.cards || !catalog?.warlords) throw new Error("Catálogo de cartas inválido.");
    const warlordIds = config.warlords || ["viking", "vale", "raven", "priest"];
    const names = config.names || ["Aurora Carry", "Aurora Suporte", "Eclipse Carry", "Eclipse Suporte"];
    if (warlordIds.length !== 4) throw new Error("A partida precisa de quatro warlords.");
    const game = createGame();
    let nextCardUid = 1;
    const makeEntry = cardId => ({ uid: `c${nextCardUid++}`, cardId });

    const balance = config.balance || null;
    game.players = warlordIds.map((warlordId, seat) => {
      const warlord = catalog.warlords[warlordId];
      if (!warlord) throw new Error(`Warlord desconhecido: ${warlordId}.`);
      if (!warlord.roles.includes(roleOfSeat(seat))) throw new Error(`Warlord incompatível com o assento ${seat}.`);
      const recipe = warlord.deck.flatMap(cardId => cardId === "ratomanocu" ? [cardId] : [cardId, cardId]);
      if (warlordId === "rats") recipe.push("rats_runner");
      const deck = shuffle(recipe, rnd).map(makeEntry);
      const hand = [];
      for (let i = 0; i < 4 && deck.length; i++) hand.push(deck.pop());
      return {
        seat,
        team: teamOfSeat(seat),
        role: roleOfSeat(seat),
        name: names[seat] || `Jogador ${seat + 1}`,
        warlordId,
        mana: 0,
        maxMana: 0,
        gold: 0,
        deck,
        hand,
        graveyard: []
        ,warlord: { available: true, onFieldId: null, deaths: 0, returnRound: null, xp: 0, level: 1, items: [] }
      };
    });

    game.round = 1;
    game.turnIndex = 0;
    game.activeSeat = TURN_ORDER[0];
    game.activeTeam = teamOfSeat(game.activeSeat);
    game.nextCardUid = nextCardUid;
    game.nextUnitUid = 1;
    game.teams = [0, 1].map(() => ({ manaBonus: 0, costReduction: 0, attackBonus: 0, dragonBuffs: [] }));
    game.dragons = balance ? Object.fromEntries(Object.entries(balance.dragons).map(([id, dragon]) => [id, {
      id, ...dragon, color: ["blue", "red", "black"][Math.floor(rnd() * 3)], spawned: false, defeated: false, currentHp: dragon.hp
    }])) : {};
    startPlayerTurn(game, false, balance);
    return game;
  }

  function drawCards(game, seat, count = 1) {
    const player = game.players?.[seat];
    if (!player) throw new Error("Jogador inválido.");
    let drawn = 0;
    while (drawn < count && player.deck.length) {
      player.hand.push(player.deck.pop());
      drawn++;
    }
    return drawn;
  }

  function partnerSeat(seat) {
    return seat === 0 ? 1 : seat === 1 ? 0 : seat === 2 ? 3 : seat === 3 ? 2 : null;
  }

  function donateGold(game, fromSeat, amount) {
    if (![1, 3, 5].includes(amount)) throw new Error("Doação deve ser de 1, 3 ou 5 gold.");
    const from = game.players?.[fromSeat];
    const to = game.players?.[partnerSeat(fromSeat)];
    if (!from || !to || from.gold < amount) throw new Error("Gold insuficiente para a doação.");
    from.gold -= amount;
    to.gold += amount;
    game.log.push({ type: "doacao-gold", fromSeat, toSeat: to.seat, amount });
    return { from: from.gold, to: to.gold };
  }

  function warlordReturnRule(deathCount, originalCost) {
    if (!Number.isInteger(deathCount) || deathCount < 1) throw new Error("Número de mortes inválido.");
    if (deathCount === 1) return { rounds: 2, manaCost: originalCost };
    if (deathCount === 2) return { rounds: 2, manaCost: originalCost + 1 };
    if (deathCount === 3) return { rounds: 3, manaCost: originalCost + 2 };
    return { rounds: 3, manaCost: originalCost + 3 };
  }

  function startPlayerTurn(game, draw = true, balance = null) {
    const player = game.players[game.activeSeat];
    player.maxMana = Math.min(game.round, MANA_CAP) + (game.teams?.[player.team]?.manaBonus || 0);
    player.mana = player.maxMana;
    if (draw) drawCards(game, player.seat, 1);
    if (player.warlord?.returnRound != null && game.round >= player.warlord.returnRound) {
      player.warlord.available = true;
      player.warlord.returnRound = null;
    }
    for (const unit of Object.values(game.units)) {
      if (unit.ownerSeat === player.seat) unit.actionAvailable = true;
      if (unit.damageReductionExpires != null && game.turn >= unit.damageReductionExpires) {
        unit.damageReduction = 0;
        delete unit.damageReductionExpires;
      }
    }
  }

  function effectiveCardCost(game, seat, card) {
    return Math.max(0, (card.cost || 0) - (game.teams?.[teamOfSeat(seat)]?.costReduction || 0));
  }

  function activeControlsUnit(game, unit) {
    return game.players
      ? unit.ownerSeat === game.activeSeat
      : unit.team === game.activeTeam;
  }

  function zoneKey(team, lane, zone) {
    assertTeam(team);
    assertLane(lane);
    if (!ZONES.includes(zone)) throw new Error("Zona inválida.");
    return `${team}:${lane}:${zone}`;
  }

  function placeUnit(game, unit, position) {
    if (game.over) throw new Error("A partida já terminou.");
    if (!unit || typeof unit.id !== "string" || !unit.id) throw new Error("Unidade sem id válido.");
    if (game.units[unit.id]) throw new Error("Já existe uma unidade com esse id.");
    assertTeam(unit.team);
    const key = zoneKey(unit.team, position.lane, position.zone);
    const slot = position.slot;
    if (!Number.isInteger(slot) || slot < 0 || slot >= SLOT_COUNT) throw new Error("Slot inválido.");
    if (game.board.slots[key][slot] !== null) throw new Error("Slot ocupado.");

    game.units[unit.id] = {
      ...unit,
      attack: Math.max(0, Number(unit.attack) || 0),
      hp: Math.max(1, Number(unit.hp) || 1),
      maxHp: Math.max(1, Number(unit.maxHp) || Number(unit.hp) || 1),
      actionAvailable: unit.actionAvailable !== false,
      position: { lane: position.lane, zone: position.zone, slot }
    };
    game.board.slots[key][slot] = unit.id;
    return game.units[unit.id];
  }

  function removeUnit(game, unitId) {
    const unit = game.units[unitId];
    if (!unit) return false;
    const key = zoneKey(unit.team, unit.position.lane, unit.position.zone);
    game.board.slots[key][unit.position.slot] = null;
    delete game.units[unitId];
    return true;
  }

  function handleUnitDefeat(game, unit, sourceSeat = null, balance = null, sourceUnit = null) {
    const victimPlayer = game.players?.[unit.ownerSeat];
    if (sourceSeat != null && game.players?.[sourceSeat] && sourceSeat !== unit.ownerSeat) {
      const bounty = Math.max(0, unit.manaCost || 0) + (sourceUnit?.goldOnKill || 0);
      game.players[sourceSeat].gold += bounty;
      if (sourceUnit?.healOnKill && game.units[sourceUnit.id]) sourceUnit.hp = Math.min(sourceUnit.maxHp, sourceUnit.hp + sourceUnit.healOnKill);
      game.log.push({ type: "abate", seat: sourceSeat, victimId: unit.id, gold: bounty });
    }
    if (unit.isWarlord && victimPlayer?.warlord) {
      victimPlayer.warlord.deaths += 1;
      victimPlayer.warlord.onFieldId = null;
      victimPlayer.warlord.available = false;
      victimPlayer.warlord.items = [];
      const baseCost = balance?.warlords?.[victimPlayer.warlordId]?.cost || unit.baseManaCost || 0;
      const rule = warlordReturnRule(victimPlayer.warlord.deaths, baseCost);
      victimPlayer.warlord.returnRound = game.round + rule.rounds;
    } else if (victimPlayer && unit.cardId) {
      victimPlayer.graveyard.unshift(unit.cardId);
    }
    removeUnit(game, unit.id);
  }

  function dealDamageToUnit(game, unit, amount, sourceSeat = null, balance = null, sourceUnit = null) {
    if (!unit || !game.units[unit.id]) return { hpDamage: 0, absorbed: 0, reduced: 0, blocked: false, killed: false };
    let remaining = Math.max(0, Number(amount) || 0);
    const reduced = Math.min(remaining, unit.damageReduction || 0);
    remaining -= reduced;
    if (remaining > 0 && unit.protection) {
      unit.protection = Math.max(0, unit.protection - 1);
      return { hpDamage: 0, absorbed: remaining, reduced, blocked: true, killed: false };
    }
    const absorbed = Math.min(remaining, unit.shield || 0);
    unit.shield = Math.max(0, (unit.shield || 0) - absorbed);
    remaining -= absorbed;
    const hpDamage = Math.min(unit.hp, remaining);
    unit.hp -= remaining;
    const killed = unit.hp <= 0;
    if (!killed && hpDamage > 0 && unit.painAtk) unit.attack += unit.painAtk;
    if (killed) handleUnitDefeat(game, unit, sourceSeat, balance, sourceUnit);
    return { hpDamage, absorbed, reduced, blocked: false, killed };
  }

  function canMoveUnit(game, unitId, position) {
    const unit = game.units[unitId];
    if (!unit || game.over || !unit.actionAvailable || !activeControlsUnit(game, unit)) return false;
    let key;
    try { key = zoneKey(unit.team, position.lane, position.zone); }
    catch (_) { return false; }
    return Number.isInteger(position.slot)
      && position.slot >= 0
      && position.slot < SLOT_COUNT
      && game.board.slots[key][position.slot] === null;
  }

  function moveUnit(game, unitId, position) {
    if (!canMoveUnit(game, unitId, position)) throw new Error("Movimento inválido.");
    const unit = game.units[unitId];
    const previous = { ...unit.position };
    game.board.slots[zoneKey(unit.team, previous.lane, previous.zone)][previous.slot] = null;
    game.board.slots[zoneKey(unit.team, position.lane, position.zone)][position.slot] = unitId;
    unit.position = { lane: position.lane, zone: position.zone, slot: position.slot };
    unit.actionAvailable = false;
    game.log.push({ type: "movimento", unitId, from: previous, to: { ...unit.position } });
    return unit;
  }

  function allTowersDestroyed(game, team) {
    assertTeam(team);
    return LANES.every(lane => ZONES.every(zone => game.board.structures[towerId(team, lane, zone)].hp === 0));
  }

  function attackingPower(unit) {
    const rageBonus = unit.furia && unit.hp < unit.maxHp ? unit.furia : 0;
    return Math.max(0, Number(unit.attack) || 0) + rageBonus;
  }

  function canAttackStructure(game, unitId, structureId) {
    const unit = game.units[unitId];
    const target = game.board.structures[structureId];
    if (!unit || !target || game.over || !unit.actionAvailable || !activeControlsUnit(game, unit) || target.hp <= 0 || unit.team === target.team) return false;
    if (target.kind === "torre") {
      if (target.lane !== unit.position.lane) return false;
      if (target.zone === "interna") {
        return game.board.structures[towerId(target.team, target.lane, "externa")].hp === 0;
      }
      return true;
    }
    return target.kind === "coracao" && allTowersDestroyed(game, target.team);
  }

  function attackStructure(game, unitId, structureId, balance = null) {
    if (!canAttackStructure(game, unitId, structureId)) throw new Error("Ataque inválido contra esta estrutura.");
    const unit = game.units[unitId];
    const target = game.board.structures[structureId];
    const damage = attackingPower(unit);
    if (unit.isWarlord) gainWarlordXp(game, balance, unit.ownerSeat, 1);
    target.hp = Math.max(0, target.hp - damage);
    unit.actionAvailable = false;
    game.log.push({ type: "ataque-estrutura", unitId, structureId, damage, hpRestante: target.hp });

    if (target.kind === "coracao" && target.hp === 0) {
      game.over = { winnerTeam: unit.team, reason: "Coração inimigo destruído." };
    }
    return { damage, hpRemaining: target.hp, gameOver: game.over };
  }

  function legalUnitTargets(game, unitId) {
    const unit = game.units[unitId];
    if (!unit) return [];
    const enemies = Object.values(game.units).filter(other => other.team !== unit.team && other.position.lane === unit.position.lane);
    const provocadores = enemies.filter(other => other.provocar === true);
    return (provocadores.length ? provocadores : enemies).map(other => other.id);
  }

  function canAttackUnit(game, attackerId, defenderId) {
    const attacker = game.units[attackerId];
    return Boolean(attacker
      && game.units[defenderId]
      && !game.over
      && activeControlsUnit(game, attacker)
      && attacker.actionAvailable
      && legalUnitTargets(game, attackerId).includes(defenderId));
  }

  function attackUnit(game, attackerId, defenderId, balance = null) {
    if (!canAttackUnit(game, attackerId, defenderId)) throw new Error("Ataque inválido contra esta unidade.");
    const attacker = game.units[attackerId];
    const defender = game.units[defenderId];
    const dealt = attackingPower(attacker);
    const received = Math.max(0, Number(defender.attack) || 0);
    attacker.actionAvailable = false;
    if (attacker.isWarlord) gainWarlordXp(game, balance, attacker.ownerSeat, 1);
    if (defender.isWarlord) gainWarlordXp(game, balance, defender.ownerSeat, 1);
    const hitDefender = dealDamageToUnit(game, defender, dealt, attacker.ownerSeat, balance, attacker);
    const hitAttacker = dealDamageToUnit(game, attacker, received, defender.ownerSeat, balance, defender);
    if (hitDefender.hpDamage > 0 && defender.thorns && game.units[attacker.id]) dealDamageToUnit(game, attacker, defender.thorns, defender.ownerSeat, balance, defender);
    if (hitAttacker.hpDamage > 0 && attacker.thorns && game.units[defender.id]) dealDamageToUnit(game, defender, attacker.thorns, attacker.ownerSeat, balance, attacker);
    if (attacker.healTeamOnAttack && game.units[attacker.id]) {
      const ally = chooseUnit(laneUnits(game, attacker.team, attacker.position.lane), "most");
      if (ally) ally.hp = Math.min(ally.maxHp, ally.hp + attacker.healTeamOnAttack);
    }
    const defenderDied = hitDefender.killed;
    const attackerDied = hitAttacker.killed;
    game.log.push({ type: "combate", attackerId, defenderId, dealt, received, attackerDied, defenderDied });
    return { dealt, received, attackerDied, defenderDied };
  }

  function refreshTeamActions(game, team) {
    assertTeam(team);
    for (const unit of Object.values(game.units)) {
      if (unit.team === team) unit.actionAvailable = true;
    }
  }

  function laneUnits(game, team, lane) {
    return Object.values(game.units).filter(unit => unit.team === team && unit.position.lane === lane);
  }

  function chooseUnit(units, mode) {
    if (!units.length) return null;
    if (mode === "strong" || mode === "big") return units.slice().sort((a, b) => b.attack - a.attack)[0];
    if (mode === "weak") return units.slice().sort((a, b) => a.attack - b.attack)[0];
    if (mode === "fragile") return units.slice().sort((a, b) => (a.hp + (a.shield || 0)) - (b.hp + (b.shield || 0)))[0];
    if (mode === "most") return units.slice().sort((a, b) => (b.maxHp - b.hp) - (a.maxHp - a.hp))[0];
    return units[0];
  }

  function firstFreePosition(game, team, lane) {
    for (const zone of ["externa", "interna"]) {
      const slots = game.board.slots[zoneKey(team, lane, zone)];
      const slot = slots.indexOf(null);
      if (slot >= 0) return { lane, zone, slot };
    }
    return null;
  }

  function summonToken(game, catalog, seat, cardId, lane, actionAvailable) {
    const player = game.players[seat];
    const card = catalog.cards[cardId];
    const position = firstFreePosition(game, player.team, lane);
    if (!card || !position) return null;
    return placeUnit(game, {
      id: `unit-${game.nextUnitUid++}`,
      cardId,
      ownerSeat: seat,
      team: player.team,
      name: card.name,
      attack: card.atk + (game.teams?.[player.team]?.attackBonus || 0),
      hp: card.hp,
      maxHp: card.hp,
      tribe: card.tribe || null,
      provocar: card.passive === "taunt",
      impeto: card.passive === "charge",
      manaCost: 0,
      actionAvailable
    }, position);
  }

  function applyCardEffect(game, catalog, seat, lane, effect, selfUnit = null, explicitTarget = null, balance = null) {
    if (!effect) return;
    const player = game.players[seat];
    const allies = lane ? laneUnits(game, player.team, lane) : [];
    const enemies = lane ? laneUnits(game, 1 - player.team, lane) : [];
    const n = effect.n || 0;
    const select = (pool, mode, excludeSelf = false) => {
      const available = excludeSelf && selfUnit ? pool.filter(unit => unit.id !== selfUnit.id) : pool;
      return mode === "all" ? available : [chooseUnit(available, mode)].filter(Boolean);
    };
    const heal = (unit, amount) => { unit.hp = Math.min(unit.maxHp, unit.hp + amount); };
    const fortify = (unit, attack, hp) => { unit.attack += attack || 0; unit.hp += hp || 0; unit.maxHp += hp || 0; };

    switch (effect.k) {
      case "draw": drawCards(game, seat, n); break;
      case "selfAtk": if (selfUnit) selfUnit.attack += n; break;
      case "selfDef": if (selfUnit) fortify(selfUnit, 0, n); break;
      case "selfShield": if (selfUnit) selfUnit.shield = (selfUnit.shield || 0) + n; break;
      case "selfPainDraw":
        if (selfUnit && !dealDamageToUnit(game, selfUnit, n, null, balance, null).killed) drawCards(game, seat, effect.draw || 1);
        break;
      case "allyAtk": for (const unit of select(allies, effect.t, Boolean(selfUnit))) unit.attack += n; break;
      case "allyShield": for (const unit of select(allies, effect.t)) unit.shield = (unit.shield || 0) + n; break;
      case "allyStats": for (const unit of select(allies, effect.t, effect.excludeSelf)) fortify(unit, effect.atk, effect.hp); break;
      case "heal": for (const unit of select(allies, effect.t)) heal(unit, n); break;
      case "damage": { const target = chooseUnit(enemies, effect.t); if (target) dealDamageToUnit(game, target, n, seat, balance, selfUnit); break; }
      case "encore":
      case "worldbuff": for (const unit of allies.filter(unit => effect.k === "worldbuff" || !selfUnit || unit.id !== selfUnit.id)) { unit.attack += 1; heal(unit, 1); } break;
      case "bless": if (explicitTarget) fortify(explicitTarget, n, n); break;
      case "targetAtk": if (explicitTarget) explicitTarget.attack += n; break;
      case "targetHeal": { const target = explicitTarget || chooseUnit(allies, "most"); if (target) heal(target, n); break; }
      case "ward": if (explicitTarget) explicitTarget.protection = Math.max(1, explicitTarget.protection || 0); break;
      case "assumptio": if (explicitTarget) { explicitTarget.damageReduction = Math.max(explicitTarget.damageReduction || 0, n); explicitTarget.damageReductionExpires = game.turn + 4; } break;
      case "bloodDrain": if (explicitTarget) dealDamageToUnit(game, explicitTarget, n, seat, balance, selfUnit); break;
      case "grantDrain": if (explicitTarget) explicitTarget.drain = Math.max(explicitTarget.drain || 0, n); break;
      case "healShield": if (explicitTarget) { heal(explicitTarget, effect.heal || 0); explicitTarget.shield = (explicitTarget.shield || 0) + (effect.shield || 0); } break;
      case "resonantHeal": { const target = chooseUnit(allies, "most"); if (target) heal(target, (effect.base || 1) + ((target.shield || 0) > 0 ? effect.bonus || 0 : 0)); break; }
      case "resonantShield": if (explicitTarget) { const had = (explicitTarget.shield || 0) > 0; explicitTarget.shield = (explicitTarget.shield || 0) + (effect.shield || 0); if (had) heal(explicitTarget, effect.healExisting || 0); } break;
      case "resonantStats": if (explicitTarget) fortify(explicitTarget, (effect.atk || 0) + ((explicitTarget.shield || 0) > 0 ? effect.bonusAtk || 0 : 0), effect.hp || 0); break;
      case "resonantLane": {
        const previouslyShielded = new Set(allies.filter(unit => (unit.shield || 0) > 0).map(unit => unit.id));
        for (const unit of allies) {
          unit.shield = (unit.shield || 0) + (effect.shield || 0);
          if (previouslyShielded.has(unit.id)) { heal(unit, effect.healExisting || 0); unit.attack += effect.atkExisting || 0; }
        }
        break;
      }
      case "prismFamiliar": { const target = chooseUnit(allies.filter(unit => unit.id !== selfUnit?.id && (unit.shield || 0) > 0), "fragile"); if (target) fortify(target, effect.atk, effect.hp); else if (selfUnit) selfUnit.shield = (selfUnit.shield || 0) + (effect.fallbackShield || 0); break; }
      case "tribeAtk": for (const unit of allies.filter(unit => unit.tribe === effect.tribe && (!effect.excludeSelf || unit.id !== selfUnit?.id))) unit.attack += n; break;
      case "tribePack": for (const unit of allies.filter(unit => unit.tribe === effect.tribe)) fortify(unit, effect.atk, effect.hp); break;
      case "ratAtk": for (const unit of allies.filter(unit => unit.tribe === "rat" && unit.id !== selfUnit?.id)) unit.attack += n; break;
      case "ratPack": for (const unit of allies.filter(unit => unit.tribe === "rat" && unit.id !== selfUnit?.id)) fortify(unit, n, n); break;
      case "packBuff": for (const unit of allies) { unit.attack += n; unit.shield = (unit.shield || 0) + n; } break;
      case "coin": player.mana += n || 1; break;
      case "summon": for (let i = 0; i < (effect.count || 1); i++) summonToken(game, catalog, seat, effect.cardId, lane, effect.exhausted === false); break;
      case "summonTokens": for (const cardId of effect.ids || []) summonToken(game, catalog, seat, cardId, lane, effect.exhausted === false); break;
      case "grantCharge": { const target = chooseUnit(allies.filter(unit => unit.ownerSeat === seat && !unit.actionAvailable), "strong"); if (target) target.actionAvailable = true; break; }
      case "autoFight": {
        const pool = allies.filter(unit => effect.fighter !== "strongOther" || unit.id !== selfUnit?.id);
        const fighter = effect.fighter === "self" ? selfUnit : chooseUnit(pool, "strong");
        const target = chooseUnit(enemies.filter(unit => !enemies.some(other => other.provocar) || unit.provocar), "fragile");
        if (fighter && target) { const toTarget = attackingPower(fighter); const back = target.attack; dealDamageToUnit(game, target, toTarget, fighter.ownerSeat, balance, fighter); dealDamageToUnit(game, fighter, back, target.ownerSeat, balance, target); fighter.actionAvailable = false; }
        break;
      }
      case "forcedFight": {
        const fighter = chooseUnit(allies, "strong");
        if (fighter && explicitTarget) { const toTarget = attackingPower(fighter); const back = explicitTarget.attack; dealDamageToUnit(game, explicitTarget, toTarget, fighter.ownerSeat, balance, fighter); dealDamageToUnit(game, fighter, back, explicitTarget.ownerSeat, balance, explicitTarget); fighter.actionAvailable = false; }
        break;
      }
      case "ratomanocu": for (const unit of Object.values(game.units)) handleUnitDefeat(game, unit, null, balance, null); break;
    }
  }

  function cardFromHand(game, catalog, seat, cardUid) {
    const player = game.players?.[seat];
    const entry = player?.hand.find(item => item.uid === cardUid);
    return entry ? { player, entry, card: catalog.cards[entry.cardId] } : null;
  }

  function canPlayUnitCard(game, catalog, seat, cardUid, position) {
    const found = cardFromHand(game, catalog, seat, cardUid);
    if (!found || game.over || game.activeSeat !== seat || found.card?.type !== "unit" || found.card.token || effectiveCardCost(game, seat, found.card) > found.player.mana) return false;
    let key;
    try { key = zoneKey(found.player.team, position.lane, position.zone); }
    catch (_) { return false; }
    return Number.isInteger(position.slot)
      && position.slot >= 0
      && position.slot < SLOT_COUNT
      && game.board.slots[key][position.slot] === null;
  }

  function validTacticTarget(game, seat, card, targetUnitId) {
    const target = game.units[targetUnitId];
    if (!target) return false;
    const team = teamOfSeat(seat);
    if (card.targetUnit === "ally" && target.team !== team) return false;
    if (card.targetUnit === "enemy" && target.team === team) return false;
    if (card.targetFilter === "wounded" && target.hp >= target.maxHp) return false;
    if (card.targetFilter === "noWard" && target.protection) return false;
    if (card.targetFilter === "noDrain" && target.drain) return false;
    return true;
  }

  function canPlayTacticCard(game, catalog, seat, cardUid, choice = {}) {
    const found = cardFromHand(game, catalog, seat, cardUid);
    if (!found || game.over || game.activeSeat !== seat || found.card?.type !== "tactic" || effectiveCardCost(game, seat, found.card) > found.player.mana) return false;
    if (found.card.targetUnit) return validTacticTarget(game, seat, found.card, choice.targetUnitId);
    if (found.card.global) return true;
    return LANES.includes(choice.lane);
  }

  function playTacticCard(game, catalog, seat, cardUid, choice = {}, balance = null) {
    if (!canPlayTacticCard(game, catalog, seat, cardUid, choice)) throw new Error("Não é possível usar esta tática nesse alvo.");
    const { player, entry, card } = cardFromHand(game, catalog, seat, cardUid);
    const target = choice.targetUnitId ? game.units[choice.targetUnitId] : null;
    const lane = choice.lane || target?.position.lane || null;
    player.mana -= effectiveCardCost(game, seat, card);
    player.hand = player.hand.filter(item => item.uid !== cardUid);
    player.graveyard.unshift(entry.cardId);
    applyCardEffect(game, catalog, seat, lane, card.onPlay, null, target, balance);
    game.log.push({ type: "tatica-jogada", seat, cardId: entry.cardId, cardName: card.name, lane, targetUnitId: choice.targetUnitId || null });
    return true;
  }

  function playUnitCard(game, catalog, seat, cardUid, position, balance = null) {
    if (!canPlayUnitCard(game, catalog, seat, cardUid, position)) throw new Error("Não é possível jogar esta carta nesse slot.");
    const { player, entry, card } = cardFromHand(game, catalog, seat, cardUid);
    const paidCost = effectiveCardCost(game, seat, card);
    player.mana -= paidCost;
    player.hand = player.hand.filter(item => item.uid !== cardUid);
    const unitId = `unit-${game.nextUnitUid++}`;
    const unit = placeUnit(game, {
      id: unitId,
      cardId: entry.cardId,
      ownerSeat: seat,
      team: player.team,
      name: card.name,
      attack: card.atk + (game.teams?.[player.team]?.attackBonus || 0),
      hp: card.hp,
      maxHp: card.hp,
      provocar: card.passive === "taunt",
      impeto: card.passive === "charge",
      furia: card.rage || 0,
      tribe: card.tribe || null,
      shield: 0,
      protection: 0,
      damageReduction: 0,
      drain: card.drain || 0,
      painAtk: card.painAtk || 0,
      manaCost: card.cost,
      actionAvailable: card.passive === "charge"
    }, position);
    applyCardEffect(game, catalog, seat, position.lane, card.onPlay, unit, null, balance);
    game.log.push({ type: "carta-jogada", seat, cardId: entry.cardId, cardName: card.name, unitId });
    return unit;
  }

  function applyModifiers(unit, modifiers, addCurrentHp = true) {
    if (!unit || !modifiers) return;
    unit.attack += modifiers.attack || 0;
    const hp = modifiers.hp || 0;
    unit.maxHp += hp;
    if (addCurrentHp) unit.hp += hp;
    unit.shield = (unit.shield || 0) + (modifiers.shield || 0);
    unit.protection = (unit.protection || 0) + (modifiers.protection || 0);
    unit.furia = (unit.furia || 0) + (modifiers.furia || 0);
    unit.damageReduction = Math.max(unit.damageReduction || 0, modifiers.damageReduction || 0);
    unit.thorns = Math.max(unit.thorns || 0, modifiers.thorns || 0);
    unit.healOnKill = Math.max(unit.healOnKill || 0, modifiers.healOnKill || 0);
    unit.goldOnKill = Math.max(unit.goldOnKill || 0, modifiers.goldOnKill || 0);
    unit.healTeamOnAttack = Math.max(unit.healTeamOnAttack || 0, modifiers.healTeamOnAttack || 0);
    unit.provocar = unit.provocar || modifiers.provocar === true;
    unit.impeto = unit.impeto || modifiers.impeto === true;
  }

  function warlordProfile(balance, warlordId, level) {
    const base = balance?.warlords?.[warlordId];
    if (!base) return null;
    const profile = { ...base, attack: base.attack, hp: base.hp, levels: base.levels };
    for (let current = 2; current <= level; current++) {
      const upgrade = base.levels[current];
      if (!upgrade) continue;
      profile.attack += upgrade.attack || 0;
      profile.hp += upgrade.hp || 0;
      for (const key of ["shield", "protection", "furia", "damageReduction", "thorns", "healOnKill", "goldOnKill", "healTeamOnAttack"]) profile[key] = Math.max(profile[key] || 0, upgrade[key] || 0);
      profile.provocar = profile.provocar || upgrade.provocar === true;
      profile.impeto = profile.impeto || upgrade.impeto === true;
      profile.teamShieldOnSpawn = Math.max(profile.teamShieldOnSpawn || 0, upgrade.teamShieldOnSpawn || 0);
      profile.extraSummon = Math.max(profile.extraSummon || 0, upgrade.extraSummon || 0);
      profile.teamTribeHpOnSpawn = Math.max(profile.teamTribeHpOnSpawn || 0, upgrade.teamTribeHpOnSpawn || 0);
    }
    return profile;
  }

  function currentWarlordCost(game, balance, seat) {
    const player = game.players[seat];
    const baseCost = balance.warlords[player.warlordId].cost;
    if (!player.warlord.deaths) return Math.max(0, baseCost - (game.teams[player.team].costReduction || 0));
    return Math.max(0, warlordReturnRule(player.warlord.deaths, baseCost).manaCost - (game.teams[player.team].costReduction || 0));
  }

  function canPlayWarlord(game, balance, seat, position) {
    const player = game.players?.[seat];
    if (!player || game.over || game.activeSeat !== seat || !player.warlord.available || player.warlord.onFieldId || currentWarlordCost(game, balance, seat) > player.mana) return false;
    let key;
    try { key = zoneKey(player.team, position.lane, position.zone); } catch (_) { return false; }
    return Number.isInteger(position.slot) && position.slot >= 0 && position.slot < SLOT_COUNT && game.board.slots[key][position.slot] === null;
  }

  function applyWarlordEntry(game, catalog, balance, player, unit, profile) {
    const allies = laneUnits(game, player.team, unit.position.lane).filter(other => other.id !== unit.id);
    const enemies = laneUnits(game, 1 - player.team, unit.position.lane);
    const effect = profile.entryEffect;
    if (effect?.kind === "damageEnemy") { const target = chooseUnit(enemies, "strong"); if (target) dealDamageToUnit(game, target, effect.amount, player.seat, balance, unit); }
    if (effect?.kind === "selfDamage") dealDamageToUnit(game, unit, effect.amount, null, balance, null);
    if (effect?.kind === "selfShield") unit.shield += effect.amount;
    if (effect?.kind === "healAlly") { const target = chooseUnit(allies, "most"); if (target) target.hp = Math.min(target.maxHp, target.hp + effect.amount); }
    if (effect?.kind === "protectAlly") { const target = chooseUnit(allies, "fragile"); if (target) target.protection = (target.protection || 0) + effect.amount; }
    if (effect?.kind === "shieldAlly") { const target = chooseUnit(allies, "fragile"); if (target) target.shield = (target.shield || 0) + effect.amount; }
    if (effect?.kind === "fortifyTribe") for (const ally of allies.filter(other => other.tribe === effect.tribe)) { ally.maxHp += effect.hp; ally.hp += effect.hp; }
    if (effect?.kind === "summon") for (let i = 0; i < 1 + (profile.extraSummon || 0); i++) summonToken(game, catalog, player.seat, effect.cardId, unit.position.lane, false);
    if (effect?.kind === "bloodMend") unit.hp = Math.min(unit.maxHp, unit.hp + Math.min(effect.amount, allies.filter(other => other.hp < other.maxHp).length));
    if (effect?.kind === "buffTribe") for (const ally of allies.filter(other => other.tribe === effect.tribe)) ally.attack += effect.attack || 0;
    if (profile.teamShieldOnSpawn) for (const ally of allies) ally.shield = (ally.shield || 0) + profile.teamShieldOnSpawn;
    if (profile.teamTribeHpOnSpawn) for (const ally of allies.filter(other => other.tribe === "rat")) { ally.maxHp += profile.teamTribeHpOnSpawn; ally.hp += profile.teamTribeHpOnSpawn; }
  }

  function playWarlord(game, catalog, balance, seat, position) {
    if (!canPlayWarlord(game, balance, seat, position)) throw new Error("Não é possível jogar este warlord nesse slot.");
    const player = game.players[seat];
    const profile = warlordProfile(balance, player.warlordId, player.warlord.level);
    const cost = currentWarlordCost(game, balance, seat);
    player.mana -= cost;
    const unit = placeUnit(game, {
      id: `warlord-${seat}-${player.warlord.deaths + 1}`,
      isWarlord: true,
      ownerSeat: seat,
      team: player.team,
      name: catalog.warlords[player.warlordId].name,
      attack: profile.attack,
      hp: profile.hp,
      maxHp: profile.hp,
      manaCost: cost,
      baseManaCost: balance.warlords[player.warlordId].cost,
      provocar: Boolean(profile.provocar), impeto: Boolean(profile.impeto), furia: profile.furia || 0,
      shield: profile.shield || 0, protection: profile.protection || 0, damageReduction: profile.damageReduction || 0,
      thorns: profile.thorns || 0, painAtk: profile.painAtk || 0, healOnKill: profile.healOnKill || 0,
      goldOnKill: profile.goldOnKill || 0, healTeamOnAttack: profile.healTeamOnAttack || 0,
      actionAvailable: Boolean(profile.impeto)
    }, position);
    player.warlord.available = false;
    player.warlord.onFieldId = unit.id;
    applyWarlordEntry(game, catalog, balance, player, unit, profile);
    game.log.push({ type: "warlord-jogado", seat, unitId: unit.id, name: unit.name, cost });
    return unit;
  }

  function gainWarlordXp(game, balance, seat, amount = 1) {
    const state = game.players?.[seat]?.warlord;
    if (!state || !balance) return 1;
    state.xp += amount;
    let nextLevel = state.level;
    for (const level of [2, 3, 4, 5]) if (state.xp >= balance.xpThresholds[level]) nextLevel = level;
    const unit = state.onFieldId ? game.units[state.onFieldId] : null;
    while (state.level < nextLevel) {
      state.level += 1;
      if (unit) applyModifiers(unit, balance.warlords[game.players[seat].warlordId].levels[state.level]);
      game.log.push({ type: "warlord-nivel", seat, level: state.level, xp: state.xp });
    }
    return state.level;
  }

  function buyItem(game, balance, seat, itemId) {
    const player = game.players?.[seat];
    const item = balance?.items?.[itemId];
    const unit = player?.warlord?.onFieldId ? game.units[player.warlord.onFieldId] : null;
    if (!player || game.activeSeat !== seat || !item || !unit) throw new Error("Item indisponível.");
    if (player.warlord.items.length >= 3) throw new Error("Limite de três itens atingido.");
    if (player.gold < item.cost) throw new Error("Gold insuficiente.");
    player.gold -= item.cost;
    player.warlord.items.push(itemId);
    applyModifiers(unit, item);
    game.log.push({ type: "item-comprado", seat, itemId, itemName: item.name, cost: item.cost });
    return unit;
  }

  function spawnDragonsForRound(game) {
    for (const dragon of Object.values(game.dragons || {})) {
      if (!dragon.spawned && !dragon.defeated && game.round >= dragon.round) {
        dragon.spawned = true;
        game.log.push({ type: "dragao-spawn", dragonId: dragon.id, name: dragon.name, lane: dragon.lane, color: dragon.color });
      }
    }
  }

  function canAttackDragon(game, unitId, dragonId) {
    const unit = game.units[unitId];
    const dragon = game.dragons?.[dragonId];
    return Boolean(unit && dragon && dragon.spawned && !dragon.defeated && dragon.currentHp > 0 && unit.actionAvailable && activeControlsUnit(game, unit) && unit.position.lane === dragon.lane);
  }

  function applyDragonBuff(game, team, dragon) {
    const effects = game.teams[team];
    effects.dragonBuffs.push(`${dragon.color}-${dragon.id}`);
    if (dragon.color === "blue" && dragon.id === "young") effects.manaBonus += 1;
    if (dragon.color === "blue" && dragon.id === "adult") effects.costReduction += 1;
    if (dragon.color === "red") {
      const amount = dragon.id === "young" ? 1 : 2;
      effects.attackBonus += amount;
      for (const unit of Object.values(game.units)) if (unit.team === team && !unit.isWarlord) unit.attack += amount;
    }
    if (dragon.color === "black" && dragon.id === "young") {
      for (const player of game.players.filter(candidate => candidate.team !== team)) {
        const discarded = player.hand.pop();
        if (discarded) player.graveyard.unshift(discarded.cardId);
      }
    }
    if (dragon.color === "black" && dragon.id === "adult") {
      for (const structure of Object.values(game.board.structures)) {
        if (structure.kind !== "torre" || structure.team === team || structure.hp <= 0) continue;
        structure.maxHp = Math.max(1, structure.maxHp - 10);
        structure.hp = Math.min(structure.hp, structure.maxHp);
      }
    }
    game.log.push({ type: "dragao-buff", team, dragonId: dragon.id, color: dragon.color });
  }

  function attackDragon(game, balance, unitId, dragonId) {
    if (!canAttackDragon(game, unitId, dragonId)) throw new Error("Ataque inválido contra o dragão.");
    const unit = game.units[unitId];
    const dragon = game.dragons[dragonId];
    const damage = attackingPower(unit);
    unit.actionAvailable = false;
    if (unit.isWarlord) gainWarlordXp(game, balance, unit.ownerSeat, 1);
    dragon.currentHp = Math.max(0, dragon.currentHp - damage);
    if (dragon.currentHp === 0) {
      dragon.defeated = true;
      dragon.defeatedByTeam = unit.team;
      applyDragonBuff(game, unit.team, dragon);
    } else {
      dealDamageToUnit(game, unit, dragon.attack, null, balance, null);
    }
    game.log.push({ type: "ataque-dragao", unitId, dragonId, damage, hpRestante: dragon.currentHp });
    return { damage, hpRemaining: dragon.currentHp, defeated: dragon.defeated };
  }

  function endTurn(game, balance = null) {
    if (game.over) throw new Error("A partida já terminou.");
    game.turn += 1;
    if (game.players) {
      game.turnIndex = (game.turnIndex + 1) % TURN_ORDER.length;
      if (game.turnIndex === 0) game.round += 1;
      game.activeSeat = TURN_ORDER[game.turnIndex];
      game.activeTeam = teamOfSeat(game.activeSeat);
      startPlayerTurn(game, true, balance);
      spawnDragonsForRound(game);
      game.log.push({ type: "fim-turno", activeSeat: game.activeSeat, activeTeam: game.activeTeam, turn: game.turn, round: game.round });
      return game.activeSeat;
    }
    game.activeTeam = 1 - game.activeTeam;
    refreshTeamActions(game, game.activeTeam);
    game.log.push({ type: "fim-turno", activeTeam: game.activeTeam, turn: game.turn });
    return game.activeTeam;
  }

  return Object.freeze({
    LANES, ZONES, SLOT_COUNT, TOWER_HP, HEART_HP, TURN_ORDER, MANA_CAP,
    createBoard, createGame, createCardGame, teamOfSeat, roleOfSeat, drawCards, effectiveCardCost,
    partnerSeat, donateGold, warlordReturnRule,
    zoneKey, towerId, heartId,
    placeUnit, removeUnit, canMoveUnit, moveUnit,
    allTowersDestroyed, canAttackStructure, attackStructure,
    legalUnitTargets, canAttackUnit, attackUnit, refreshTeamActions,
    dealDamageToUnit, canPlayUnitCard, playUnitCard,
    canPlayTacticCard, playTacticCard,
    warlordProfile, currentWarlordCost, canPlayWarlord, playWarlord, gainWarlordXp, buyItem,
    spawnDragonsForRound, canAttackDragon, attackDragon, endTurn
  });
});
