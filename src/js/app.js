export class Character {
	constructor(name, type, attack, defence){
		if(name.length < 2 || name.length > 10 || typeof name !== "string"){
			throw new Error("name error")
		}

		if(typeof type !== "string" || ![
			"Bowman",
			"Swordsman", 
			"Magician", 
			"Daemon", 
			"Undead", 
			"Zombie"].includes(type)){
			throw new Error("type not valid")
		}

		this.name = name;
		this.type = type;
		this.level = 1;
		this.health = 100;
		this.attack = attack;
		this.defence = defence;
	}

	levelUp() {
		if(this.health === 0){
			throw new Error("нельзя повысить левел умершего");
		}
		this.level += 1;
		this.attack *= 1.2;
		this.defence *= 1.2;
		this.health = 100;
	}

	damage(point) {
		const damage = point * (1 - this.defence/100);
		this.health <= damage ? this.health = 0 : this.health -= point * (1 - this.defence/100);
	}
}


export class Bowman extends Character {
	constructor(name){
		super(name, "Bowman", 25, 25);
	}
}


export class Swordsman extends Character {
	constructor(name){
		super(name, "Swordsman", 40, 10);
	}
}


export class Magician extends Character {
	constructor(name){
		super(name, "Magician", 10, 40);
	}
}


export class Undead extends Character {
	constructor(name){
		super(name, "Undead", 25, 25);
	}
}


export class Zombie extends Character {
	constructor(name){
		super(name, "Zombie", 40, 10);
	}
}


export class Daemon extends Character {
	constructor(name){
		super(name, "Daemon", 10, 40);
	}
}
