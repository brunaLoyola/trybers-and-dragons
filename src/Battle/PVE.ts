import Fighter, { SimpleFighter } from '../Fighter';
import Battle from './Battle';

// Classe que representa uma batalha entre um jogador e vários monstros em um ambiente PvE (Player vs Environment)
export default class PVE extends Battle {
  constructor(character: Fighter, private monsters: SimpleFighter[]) {
    super(character);
  }

  // Método que simula a batalha entre o jogador e os monstros
  fight(): number {
    this.monsters.forEach((monster) => {
      // Realiza a batalha enquanto o jogador e o monstro ainda têm pontos de vida
      while (this.player.lifePoints > 0 && monster.lifePoints > 0) {
        // O jogador ataca o monstro
        this.player.attack(monster);

        // O monstro ataca o jogador
        monster.attack(this.player);
      }
    });

    // Retorna o resultado da batalha usando o método da classe pai (Battle)
    return super.fight();
  }
}
