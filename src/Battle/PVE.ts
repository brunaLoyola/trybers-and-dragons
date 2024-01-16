import Fighter, { SimpleFighter } from '../Fighter';
import Battle from './Battle';

export default class PVE extends Battle {
  constructor(_charater: Fighter, private _monster: SimpleFighter[]) {
    super(_charater);
  }

  fight(): number { 
    this._monster.forEach((monster) => {
      while (this.player.lifePoints > 0 && monster.lifePoints > 0) {
        this.player.attack(monster);
        monster.attack(this.player);
      }
    });
    return super.fight();
  }
}