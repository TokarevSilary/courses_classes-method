export class Character {
	constructor(name, type){
		const types = ["Bowman","Swordsman", "Magician", "Daemon", "Undead", "Zombie"];

		if(name.length < 2 || name.length > 10 || typeof name !== "string"){
			throw new Error("name error")
		}else {
			this.name = name;
		}

		if(!types.includes(type)){
			throw new Error("type not valid")
		}else{
			this.type = type;
		}

		
		this.type = type;
		this.level = 1;
		this.health = 100;
		this.attack = undefined;
		this.defence = undefined;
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

