import Fighter from '../Fighter';
import Battle from './Battle';

// Classe que representa uma batalha PvP (Player vs Player) entre um jogador e um oponente
export default class PVP extends Battle {
  constructor(player: Fighter, protected enemy: Fighter) {
    super(player);
  }

  // Método que simula a batalha PvP entre o jogador e o oponente
  fight(): number {
    // Realiza a batalha enquanto o jogador e o oponente ainda têm pontos de vida
    while (this.player.lifePoints > 0 && this.enemy.lifePoints > 0) {
      // O jogador ataca o oponente
      this.player.attack(this.enemy);

      // O oponente ataca o jogador
      this.enemy.attack(this.player);
    }

    // Retorna -1 se o jogador estiver derrotado, caso contrário, retorna 1
    return this.player.lifePoints === -1 ? -1 : 1;
  }
}
