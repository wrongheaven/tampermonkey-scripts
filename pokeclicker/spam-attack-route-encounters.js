// ==UserScript==
// @name         Spam Click Attack
// @namespace    http://tampermonkey.net/
// @version      0.1.1
// @description  Adds a checkbox to enable spam clicking the attack button in route, gym, and dungeon encounters.
// @author       wrongheaven
// @match        https://www.pokeclicker.com/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=pokeclicker.com
// @grant        none
// ==/UserScript==

/* eslint-disable no-undef */

"use strict";

/** @returns {boolean} */
function isInRouteBattle() {
	const routeBattleContainer = document.getElementById("routeBattleContainer");
	return routeBattleContainer && routeBattleContainer.children.length > 0;
}

/** @param {InputEvent} e */
function onCheckboxChange(e) {
	if (!e.target.checked) {
		clearInterval(window.spamClickInterval);
		return;
	}

	window.spamClickInterval = setInterval(() => {
		switch (App.game.gameState) {
			case GameConstants.GameState.fighting:
				return Battle.clickAttack();
			case GameConstants.GameState.gym:
				return GymBattle.clickAttack();
			case GameConstants.GameState.dungeon:
				return DungeonBattle.clickAttack();
			default:
				return;
		}
	});
}

function main() {
	const floatingDiv = document.createElement("div");
	floatingDiv.style.position = "fixed";
	floatingDiv.style.bottom = "0.5rem";
	floatingDiv.style.left = "0.5rem";
	floatingDiv.style.display = "flex";
	floatingDiv.style.alignItems = "center";
	floatingDiv.style.gap = "1.5rem";
	floatingDiv.style.backgroundColor = "rgba(0,0,0,0.7)";
	floatingDiv.style.color = "white";
	floatingDiv.style.padding = "1rem";
	floatingDiv.style.borderRadius = "0.5rem";
	floatingDiv.style.zIndex = "9999";

	const label = document.createElement("label");
	label.setAttribute("for", "spam-click");
	label.textContent = "Spam Click Attack";
	label.style.fontSize = "2rem";
	label.style.marginBottom = "0.15rem";

	const checkbox = document.createElement("input");
	checkbox.type = "checkbox";
	checkbox.id = "spam-click";
	checkbox.style.width = "4rem";
	checkbox.style.height = "4rem";
	checkbox.addEventListener("change", onCheckboxChange);

	floatingDiv.appendChild(label);
	floatingDiv.appendChild(checkbox);
	document.body.appendChild(floatingDiv);
}

document.onreadystatechange = () => document.readyState === "complete" && main();
