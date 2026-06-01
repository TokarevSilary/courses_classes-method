import { expect } from "@jest/globals";
import { Character } from "../classes/Character.js";
import { Bowman } from "../classes/Bowman.js";
import { Swordsman } from "../classes/Swordsman.js";
import { Magician } from "../classes/Magician.js";
import { Daemon  } from "../classes/Daemon.js";
import { Undead  } from "../classes/Undead.js";
import { Zombie } from "../classes/Zombie.js";





test("Name less number error", ()=>{
	const name = "O"
	expect(()=> {
		new Character(name);
	}).toThrow("name error");
});


test("Wrong type", ()=>{
	const type = "something"
	expect(()=> {
		new Character(type);
	}).toThrow("type not valid");
});


test.each([
	["Bowman", Bowman, 25, 25],
  	["Swordsman", Swordsman, 40, 10],
  	["Magician", Magician, 10, 40],
  	["Daemon", Daemon, 10, 40],
  	["Undead", Undead, 25, 25],
  	["Zombie", Zombie, 40, 10],
])("%s character create", (type, Class, attack, defence)=>{
	const result = new Class("Semen");
	expect(result.type).toBe(type);
	expect(result.attack).toBe(attack);
	expect(result.defence).toBe(defence);
});


test("more than death", ()=>{
	const character = new Swordsman("Petr");
	const moreThanDeath = (character.health)/(1 - character.defence/100) + 1;
	character.damage(moreThanDeath);
	expect(character.health).toBe(0);
})

test("pucnch", ()=>{
	const character = new Swordsman("Petr");
	const damagePunch = 40;
	const result = (100) - (40 * (1 - character.defence/100)) ;
	character.damage(damagePunch);
	expect(character.health).toBe(result);
})


test("levelUp death character", ()=>{
	const character = new Swordsman("Petr2");
	const moreThanDeath = (character.health)/(1 - character.defence/100);
	character.damage(moreThanDeath);
	expect(() => {
		character.levelUp()
	}).toThrow("нельзя повысить левел умершего");
})


test.each([
	[Bowman, 25, 25],
])("%s character create", (Class, attack, defence)=>{
	const result = new Class("Semen");
	result.damage(1);
	result.levelUp();
	expect(result.level).toBe(2);
	expect(result.attack).toBe(attack * 1.2);
	expect(result.defence).toBe(defence * 1.2);
	expect(result.health).toBe(100);

});