import { SimpleFighter } from './Fighter';

export default class Monster implements SimpleFighter {
  private _lifePoints: number;
  private _strength: number;

  // Construtor que inicializa os pontos de vida e força do monstro
  constructor() {
    this._lifePoints = 85;
    this._strength = 63;
  }

  // Método  para obter a força do monstro
  get strength(): number {
    return this._strength;
  }

  // Método para obter os pontos de vida do monstro
  get lifePoints(): number {
    return this._lifePoints;
  }

  // Método para definir os pontos de vida do monstro
  protected set lifePoints(value: number) {
    this._lifePoints = value;
  }

  // Método de ataque do monstro contra um inimigo (SimpleFighter)
  attack(enemy: SimpleFighter): void {
    // O ataque do monstro é equivalente aos seus pontos de vida atuais
    enemy.receiveDamage(this._lifePoints);
  }

  // Método para receber dano do inimigo e calcular os pontos de vida restantes
  receiveDamage(attackPoints: number): number {
    // Reduz os pontos de vida do monstro com base no ataque recebido
    this._lifePoints -= attackPoints;

    // Verifica se o monstro foi derrotado
    if (this._lifePoints <= 0) {
      this._lifePoints = -1; // Indica que o monstro foi derrotado
    }

    // Retorna os pontos de vida atualizados
    return this._lifePoints;
  }
}
