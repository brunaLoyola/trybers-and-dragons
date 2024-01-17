interface SimpleFighter {
  // Atributo que representa os pontos de vida do lutador
  lifePoints: number;

  // Atributo que representa a força do lutador
  strength: number;

  // Método que representa o ataque do lutador contra um inimigo
  attack(enemy: SimpleFighter): void;

  // Método que representa o recebimento de dano pelo lutador
  // Retorna os pontos de vida atualizados após o recebimento do ataque
  receiveDamage(attackPoints: number): number;
}

export default SimpleFighter;
