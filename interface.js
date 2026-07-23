(function () {
  "use strict";

  const TD = window.GuthologyTowerDefense;
  const CARD_DATA = window.GuthologyCardData;
  const BALANCE = window.GuthologyBalanceData;
  const TEAM_NAMES = ["Time Aurora", "Time Eclipse"];

  let game;
  let selectedUnitId = null;
  let selectedCardUid = null;
  let selectedWarlord = false;

  const boardEl = document.querySelector("#board");
  const enemyHeartEl = document.querySelector("#enemy-heart");
  const allyHeartEl = document.querySelector("#ally-heart");
  const activeTeamEl = document.querySelector("#active-team");
  const activePlayerEl = document.querySelector("#active-player");
  const turnNumberEl = document.querySelector("#turn-number");
  const turnCardEl = document.querySelector(".turn-card");
  const selectionTitleEl = document.querySelector("#selection-title");
  const selectionHelpEl = document.querySelector("#selection-help");
  const logEl = document.querySelector("#log");
  const modalEl = document.querySelector("#victory-modal");
  const handEl = document.querySelector("#hand");
  const handOwnerEl = document.querySelector("#hand-owner");
  const warlordNameEl = document.querySelector("#warlord-name");
  const manaValueEl = document.querySelector("#mana-value");
  const deckCountEl = document.querySelector("#deck-count");
  const handCountEl = document.querySelector("#hand-count");
  const tacticTargetsEl = document.querySelector("#tactic-targets");
  const warlordCardEl = document.querySelector("#warlord-card");
  const shopEl = document.querySelector("#shop");
  const goldValueEl = document.querySelector("#gold-value");

  function newGame() {
    game = TD.createCardGame(CARD_DATA, { balance: BALANCE });
    selectedUnitId = null;
    selectedCardUid = null;
    selectedWarlord = false;
    game.log.push({ type: "inicio" });
    modalEl.hidden = true;
    render();
  }

  function selectedUnit() {
    return selectedUnitId ? game.units[selectedUnitId] : null;
  }

  function render() {
    if (selectedUnitId && !game.units[selectedUnitId]) selectedUnitId = null;
    activeTeamEl.textContent = TEAM_NAMES[game.activeTeam];
    activePlayerEl.textContent = game.players[game.activeSeat].name;
    turnNumberEl.textContent = `Rodada ${game.round}`;
    turnCardEl.classList.toggle("eclipse", game.activeTeam === 1);
    renderHeart(enemyHeartEl, 1);
    renderHeart(allyHeartEl, 0);
    boardEl.replaceChildren(...TD.LANES.map(renderLane));
    renderSelection();
    renderHand();
    renderShop();
    renderLog();
    if (game.over) showVictory();
  }

  function renderLane(lane) {
    const laneEl = document.createElement("section");
    laneEl.className = "lane";
    laneEl.dataset.lane = lane;
    laneEl.append(
      renderTower(1, lane, "interna"),
      renderZone(1, lane, "interna"),
      renderTower(1, lane, "externa"),
      renderZone(1, lane, "externa"),
      renderDragon(lane),
      renderZone(0, lane, "externa"),
      renderTower(0, lane, "externa"),
      renderZone(0, lane, "interna"),
      renderTower(0, lane, "interna")
    );
    return laneEl;
  }

  function renderDragon(lane) {
    const dragon = Object.values(game.dragons).find(candidate => candidate.lane === lane);
    const attacker = selectedUnit();
    const targetable = dragon && attacker && TD.canAttackDragon(game, attacker.id, dragon.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dragon-pit";
    if (!dragon) { button.innerHTML = "<span>Área neutra</span>"; button.disabled = true; return button; }
    if (dragon.spawned && !dragon.defeated) button.classList.add("active", `dragon-color-${dragon.color}`);
    if (targetable) button.classList.add("targetable");
    button.disabled = !targetable;
    if (dragon.defeated) button.innerHTML = `<span><strong>${dragon.name} derrotado</strong><small>Buff do ${TEAM_NAMES[dragon.defeatedByTeam]}</small></span><span>✓</span>`;
    else if (!dragon.spawned) button.innerHTML = `<span><strong>${dragon.name}</strong><small>Surge na rodada ${dragon.round}</small></span><span>Adormecido</span>`;
    else button.innerHTML = `<span><strong>${dragon.name} · ${dragon.color}</strong><small>Neutro na lane ${lane}</small></span><span>⚔ ${dragon.attack} · ♥ ${dragon.currentHp}/${dragon.hp}</span>`;
    if (targetable) button.addEventListener("click", () => perform(() => TD.attackDragon(game, BALANCE, attacker.id, dragon.id)));
    return button;
  }

  function renderZone(team, lane, zone) {
    const zoneEl = document.createElement("div");
    zoneEl.className = `zone team-${team}`;
    zoneEl.setAttribute("aria-label", `Zona ${zone} do ${TEAM_NAMES[team]}, lane ${lane}`);
    const slots = game.board.slots[TD.zoneKey(team, lane, zone)];
    slots.forEach((unitId, slot) => zoneEl.append(renderSlot(team, lane, zone, slot, unitId)));
    return zoneEl;
  }

  function renderSlot(team, lane, zone, slot, unitId) {
    const slotEl = document.createElement("div");
    slotEl.className = "slot";
    if (unitId) {
      slotEl.append(renderUnit(game.units[unitId]));
      return slotEl;
    }

    const position = { lane, zone, slot };
    const warlordTargetable = selectedWarlord && TD.canPlayWarlord(game, BALANCE, game.activeSeat, position);
    if (warlordTargetable) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "slot targetable";
      button.title = `Jogar o warlord na zona ${zone} da lane ${lane}`;
      button.addEventListener("click", () => perform(() => TD.playWarlord(game, CARD_DATA, BALANCE, game.activeSeat, position)));
      return button;
    }
    const cardTargetable = selectedCardUid && TD.canPlayUnitCard(game, CARD_DATA, game.activeSeat, selectedCardUid, position);
    if (cardTargetable) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "slot targetable";
      button.title = `Jogar a carta na zona ${zone} da lane ${lane}`;
      button.setAttribute("aria-label", button.title);
      button.addEventListener("click", () => perform(() => TD.playUnitCard(game, CARD_DATA, game.activeSeat, selectedCardUid, position, BALANCE)));
      return button;
    }

    const unit = selectedUnit();
    const targetable = unit && team === unit.team && TD.canMoveUnit(game, unit.id, position);
    if (targetable) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "slot targetable";
      button.title = `Mover para a zona ${zone} da lane ${lane}`;
      button.setAttribute("aria-label", button.title);
      button.addEventListener("click", () => perform(() => TD.moveUnit(game, unit.id, position)));
      return button;
    }
    return slotEl;
  }

  function renderUnit(unit) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `unit team-${unit.team}`;
    if (unit.id === selectedUnitId) button.classList.add("selected");
    if (!unit.actionAvailable) button.classList.add("spent");
    const attacker = selectedUnit();
    const selectedEntry = game.players[game.activeSeat].hand.find(entry => entry.uid === selectedCardUid);
    const selectedCard = selectedEntry && CARD_DATA.cards[selectedEntry.cardId];
    const isTacticTarget = selectedCard?.type === "tactic" && selectedCard.targetUnit && TD.canPlayTacticCard(game, CARD_DATA, game.activeSeat, selectedCardUid, { targetUnitId: unit.id });
    const isTarget = attacker && TD.canAttackUnit(game, attacker.id, unit.id);
    if (isTarget || isTacticTarget) button.classList.add("targetable");
    const defenses = `${unit.shield ? ` · Escudo ${unit.shield}` : ""}${unit.protection ? " · Proteção" : ""}`;
    const level = unit.isWarlord ? ` · Nv ${game.players[unit.ownerSeat].warlord.level}` : "";
    button.innerHTML = `<span class="unit-name">${escapeHtml(unit.name || unit.id)}${level}${unit.provocar ? " · Provocar" : ""}</span><span class="unit-stat">⚔ ${unit.attack}</span><span class="unit-stat hp">♥ ${Math.max(0, unit.hp)}/${unit.maxHp}</span><span class="unit-status">${unit.actionAvailable ? "Pronta" : "Ação usada"}${defenses}</span>`;
    button.addEventListener("click", () => {
      if (isTacticTarget) return perform(() => TD.playTacticCard(game, CARD_DATA, game.activeSeat, selectedCardUid, { targetUnitId: unit.id }, BALANCE));
      if (isTarget) return perform(() => TD.attackUnit(game, attacker.id, unit.id, BALANCE));
      if (unit.ownerSeat === game.activeSeat && unit.actionAvailable) {
        selectedCardUid = null;
        selectedWarlord = false;
        selectedUnitId = selectedUnitId === unit.id ? null : unit.id;
        render();
      }
    });
    return button;
  }

  function renderTower(team, lane, zone) {
    const id = TD.towerId(team, lane, zone);
    const tower = game.board.structures[id];
    const attacker = selectedUnit();
    const targetable = attacker && TD.canAttackStructure(game, attacker.id, id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `structure tower team-${team}`;
    if (tower.hp === 0) button.classList.add("destroyed");
    const externalAlive = zone === "interna" && game.board.structures[TD.towerId(team, lane, "externa")].hp > 0;
    if (externalAlive) button.classList.add("locked");
    if (targetable) button.classList.add("targetable");
    button.disabled = !targetable;
    button.innerHTML = structureMarkup(`Torre ${zone}`, tower);
    if (targetable) button.addEventListener("click", () => perform(() => TD.attackStructure(game, attacker.id, id, BALANCE)));
    return button;
  }

  function renderHeart(container, team) {
    const id = TD.heartId(team);
    const heart = game.board.structures[id];
    const attacker = selectedUnit();
    const targetable = attacker && TD.canAttackStructure(game, attacker.id, id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `structure heart team-${team}`;
    if (!TD.allTowersDestroyed(game, team)) button.classList.add("locked");
    if (targetable) button.classList.add("targetable");
    button.disabled = !targetable;
    button.innerHTML = `<span class="heart-icon">♥</span>${structureMarkup(`Coração · ${TEAM_NAMES[team]}`, heart)}`;
    if (targetable) button.addEventListener("click", () => perform(() => TD.attackStructure(game, attacker.id, id, BALANCE)));
    container.replaceChildren(button);
  }

  function structureMarkup(label, structure) {
    const percent = Math.max(0, structure.hp / structure.maxHp * 100);
    return `<span class="structure-main"><span>${label}</span><span>${structure.hp}/${structure.maxHp} HP</span></span><span class="hp-track"><span class="hp-fill" style="width:${percent}%"></span></span>`;
  }

  function perform(action) {
    try {
      action();
      selectedUnitId = null;
      selectedCardUid = null;
      selectedWarlord = false;
      render();
    } catch (error) {
      selectionHelpEl.textContent = error.message;
    }
  }

  function renderSelection() {
    const unit = selectedUnit();
    const cardEntry = game.players[game.activeSeat].hand.find(entry => entry.uid === selectedCardUid);
    const card = cardEntry && CARD_DATA.cards[cardEntry.cardId];
    tacticTargetsEl.hidden = true;
    tacticTargetsEl.replaceChildren();
    if (selectedWarlord) {
      const player = game.players[game.activeSeat];
      const warlord = CARD_DATA.warlords[player.warlordId];
      selectionTitleEl.textContent = warlord.name;
      selectionHelpEl.textContent = `Custa ${TD.currentWarlordCost(game, BALANCE, player.seat)} de mana. Escolha um slot aliado dourado; ele ocupará esse slot como qualquer unidade.`;
      return;
    }
    if (card) {
      selectionTitleEl.textContent = card.name;
      if (card.type === "unit") {
        selectionHelpEl.textContent = `Custa ${card.cost} de mana. Escolha um slot aliado dourado para colocar esta unidade em campo.`;
      } else if (card.targetUnit) {
        selectionHelpEl.textContent = `Custa ${card.cost} de mana. Escolha uma unidade dourada como alvo.`;
      } else {
        selectionHelpEl.textContent = `Custa ${card.cost} de mana. Escolha a lane onde a tática será resolvida.`;
        tacticTargetsEl.hidden = false;
        for (const lane of TD.LANES) {
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = `Lane ${lane}`;
          button.disabled = !TD.canPlayTacticCard(game, CARD_DATA, game.activeSeat, selectedCardUid, { lane });
          button.addEventListener("click", () => perform(() => TD.playTacticCard(game, CARD_DATA, game.activeSeat, selectedCardUid, { lane }, BALANCE)));
          tacticTargetsEl.append(button);
        }
      }
      return;
    }
    if (!unit) {
      selectionTitleEl.textContent = "Escolha uma unidade";
      selectionHelpEl.textContent = `É a vez de ${game.players[game.activeSeat].name}. Jogue uma carta ou selecione uma unidade pronta para mover ou atacar.`;
      return;
    }
    selectionTitleEl.textContent = unit.name;
    selectionHelpEl.textContent = `ATQ ${unit.attack} · HP ${unit.hp}/${unit.maxHp}. Slots dourados movem; unidades e estruturas douradas são alvos de ataque.`;
  }

  function renderHand() {
    const player = game.players[game.activeSeat];
    const warlord = CARD_DATA.warlords[player.warlordId];
    handOwnerEl.textContent = player.name;
    warlordNameEl.textContent = `${warlord.name} · ${player.role === "carry" ? "Carry" : "Suporte"}`;
    manaValueEl.textContent = `${player.mana}/${player.maxMana}`;
    deckCountEl.textContent = player.deck.length;
    handCountEl.textContent = player.hand.length;
    handEl.replaceChildren(...player.hand.map(entry => renderCard(player, entry)));
    renderWarlordCard(player, warlord);
  }

  function renderWarlordCard(player, warlord) {
    const state = player.warlord;
    const profile = BALANCE.warlords[player.warlordId];
    const nextThreshold = state.level < 5 ? BALANCE.xpThresholds[state.level + 1] : 30;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "warlord-button";
    if (selectedWarlord) button.classList.add("selected");
    const cost = TD.currentWarlordCost(game, BALANCE, player.seat);
    const returning = state.returnRound != null;
    const canSelect = state.available && !state.onFieldId && player.mana >= cost;
    button.disabled = !canSelect;
    const status = state.onFieldId ? `Em campo · ${state.items.length}/3 itens` : returning ? `Retorna R${state.returnRound}` : state.available ? `${cost} mana` : "Indisponível";
    button.innerHTML = `<span class="warlord-icon">♛</span><span class="warlord-info"><strong>${escapeHtml(warlord.name)}</strong><small>Nível ${state.level} · XP ${state.xp}/${nextThreshold} · Base ${profile.attack}/${profile.hp}<br>${escapeHtml(profile.entry)}</small></span><span class="warlord-state">${status}</span>`;
    button.addEventListener("click", () => {
      selectedUnitId = null;
      selectedCardUid = null;
      selectedWarlord = !selectedWarlord;
      render();
    });
    warlordCardEl.replaceChildren(button);
  }

  function renderCard(player, entry) {
    const card = CARD_DATA.cards[entry.cardId];
    const isUnit = card.type === "unit" && !card.token;
    const isTactic = card.type === "tactic";
    const shownCost = TD.effectiveCardCost(game, player.seat, card);
    const affordable = shownCost <= player.mana;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "card";
    if (entry.uid === selectedCardUid) button.classList.add("selected");
    if (!affordable) button.classList.add("unaffordable");
    button.disabled = (!isUnit && !isTactic) || !affordable;
    button.title = !affordable ? "Mana insuficiente" : `Jogar ${card.name}`;
    button.innerHTML = `<span class="card-cost">${shownCost}</span><span class="card-type">${card.type === "unit" ? "Unidade" : "Tática"}</span><span class="card-name">${escapeHtml(card.name)}</span><span class="card-text">${escapeHtml(card.text || "")}</span>${isUnit ? `<span class="card-stats"><span class="attack">⚔ ${card.atk}</span><span class="health">♥ ${card.hp}</span></span>` : ""}`;
    button.addEventListener("click", () => {
      selectedUnitId = null;
      selectedWarlord = false;
      if (isTactic && card.global) return perform(() => TD.playTacticCard(game, CARD_DATA, game.activeSeat, entry.uid, {}, BALANCE));
      selectedCardUid = selectedCardUid === entry.uid ? null : entry.uid;
      render();
    });
    return button;
  }

  function renderShop() {
    const player = game.players[game.activeSeat];
    goldValueEl.textContent = player.gold;
    shopEl.replaceChildren(...Object.entries(BALANCE.items).map(([itemId, item]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "shop-item";
      button.disabled = !player.warlord.onFieldId || player.gold < item.cost || player.warlord.items.length >= 3;
      button.innerHTML = `<strong>${escapeHtml(item.name)}</strong><em>${item.cost} gold</em><small>${escapeHtml(item.text)}</small>`;
      button.addEventListener("click", () => perform(() => TD.buyItem(game, BALANCE, player.seat, itemId)));
      return button;
    }));
    document.querySelectorAll("[data-donate]").forEach(button => {
      const amount = Number(button.dataset.donate);
      button.disabled = player.gold < amount;
    });
  }

  function renderLog() {
    const rows = game.log.slice(-12).reverse();
    logEl.replaceChildren(...rows.map(entry => {
      const li = document.createElement("li");
      li.textContent = describeLog(entry);
      return li;
    }));
  }

  function describeLog(entry) {
    if (entry.type === "inicio") return "A batalha começou. As torres externas protegem o caminho até os Corações.";
    if (entry.type === "movimento") return `${unitLabel(entry.unitId)} mudou de posição e gastou sua ação.`;
    if (entry.type === "combate") return `${unitLabel(entry.attackerId)} causou ${entry.dealt} e recebeu ${entry.received} de dano.`;
    if (entry.type === "ataque-estrutura") return `${unitLabel(entry.unitId)} causou ${entry.damage} de dano à estrutura.`;
    if (entry.type === "fim-turno") return `Começou o turno do ${TEAM_NAMES[entry.activeTeam]}.`;
    if (entry.type === "carta-jogada") return `${game.players[entry.seat].name} jogou ${entry.cardName}.`;
    if (entry.type === "tatica-jogada") return `${game.players[entry.seat].name} usou ${entry.cardName}${entry.lane ? ` na lane ${entry.lane}` : ""}.`;
    if (entry.type === "warlord-jogado") return `${game.players[entry.seat].name} colocou ${entry.name} em campo.`;
    if (entry.type === "warlord-nivel") return `${game.players[entry.seat].name}: warlord alcançou o nível ${entry.level}.`;
    if (entry.type === "abate") return `${game.players[entry.seat].name} recebeu ${entry.gold} gold por um abate.`;
    if (entry.type === "item-comprado") return `${game.players[entry.seat].name} comprou ${entry.itemName}.`;
    if (entry.type === "doacao-gold") return `${game.players[entry.fromSeat].name} doou ${entry.amount} gold ao parceiro.`;
    if (entry.type === "dragao-spawn") return `${entry.name} ${entry.color} surgiu na lane ${entry.lane}.`;
    if (entry.type === "dragao-buff") return `${TEAM_NAMES[entry.team]} conquistou o buff do dragão ${entry.color}.`;
    if (entry.type === "ataque-dragao") return `Uma unidade causou ${entry.damage} ao dragão.`;
    return "O campo de batalha mudou.";
  }

  function unitLabel(id) {
    return game.units[id]?.name || "Uma unidade";
  }

  function showVictory() {
    const winner = TEAM_NAMES[game.over.winnerTeam];
    document.querySelector("#victory-title").textContent = `${winner} venceu!`;
    document.querySelector("#victory-message").textContent = "O Coração inimigo foi destruído. A fortaleza caiu.";
    modalEl.hidden = false;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
  }

  document.querySelector("#end-turn").addEventListener("click", () => {
    selectedUnitId = null;
    selectedCardUid = null;
    selectedWarlord = false;
    TD.endTurn(game, BALANCE);
    render();
  });
  document.querySelector("#reset-game").addEventListener("click", newGame);
  document.querySelector("#play-again").addEventListener("click", newGame);
  document.querySelectorAll("[data-donate]").forEach(button => button.addEventListener("click", () => perform(() => TD.donateGold(game, game.activeSeat, Number(button.dataset.donate)))));

  newGame();
})();
