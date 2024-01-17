import Fighter from '../Fighter';

// Classe que representa uma batalha genérica
abstract class Battle {
  // Construtor que recebe um lutador como parâmetro
  constructor(protected player: Fighter) { }

  // Método que simula a luta entre o jogador e um oponente
  // Retorna -1 se o jogador estiver derrotado, ou 1 se o jogador vencer
  
  fight(): number {
    // Verifica se os pontos de vida do jogador estão abaixo ou igual a -1
    // Se sim, o jogador está derrotado, e a batalha retorna -1
    // Caso contrário, o jogador vence e a batalha retorna 1
    return this.player.lifePoints === -1 ? -1 : 1;
  }
}

export default Battle;
