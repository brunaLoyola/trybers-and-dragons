import Fighter, { SimpleFighter } from './Fighter';
import Race, { Elf } from './Races';
import Archetype, { Mage } from './Archetypes';
import Energy from './Energy';
import getRandomInt from './utils';

export default class Character implements Fighter {
  private _race: Race;
  private _archetype: Archetype;
  private _maxLifePoints: number;
  private _lifePoints: number;
  private _strength: number;
  private _defense: number;
  private _dexterity: number;
  private _energy: Energy;

  constructor(name: string) {
    // Atributos básicos são gerados aleatoriamente
    this._dexterity = getRandomInt(1, 10);

    // Raça e arquétipo padrão são definidos
    this._race = new Elf(name, this._dexterity);
    this._archetype = new Mage(name);

    // Pontos de vida, força, defesa e energia são inicializados
    this._maxLifePoints = this._race.maxLifePoints / 2;
    this._lifePoints = this._maxLifePoints;
    this._strength = getRandomInt(1, 10);
    this._defense = getRandomInt(1, 10);
    this._energy = { type_: this._archetype.energyType, amount: getRandomInt(1, 10) };
  }

  get race(): Race {
    return this._race;
  }

  get archetype(): Archetype {
    return this._archetype;
  }

  get lifePoints(): number {
    return this._lifePoints;
  }

  get strength(): number {
    return this._strength;
  }

  get defense(): number {
    return this._defense;
  }

  get dexterity(): number {
    return this._dexterity;
  }

  get energy(): Energy {
    // Retorna uma cópia do objeto de energia para evitar modificações externas
    return { ...this._energy };
  }

  receiveDamage(attackPoints: number): number {
    // Calcula o dano recebido levando em conta a defesa do personagem
    const damage = attackPoints - this._defense;

    // Atualiza os pontos de vida
    if (damage > 0) {
      this._lifePoints -= damage;
    } else {
      this._lifePoints -= 1;
    }

    // Verifica se o personagem foi derrotado
    if (this._lifePoints <= 0) {
      this._lifePoints = -1;
    }

    return this._lifePoints;
  }

  attack(enemy: SimpleFighter): void {
    // Ataque ao inimigo, causando dano igual à força do personagem
    enemy.receiveDamage(this._strength);
  }

  levelUp(): void {
    // Incrementa os atributos ao subir de nível
    this._strength += getRandomInt(1, 10);
    this._dexterity += getRandomInt(1, 10);
    this._defense += getRandomInt(1, 10);

    // Restaura a energia ao subir de nível
    this._energy.amount = 10;

    // Restaura os pontos de vida ao subir de nível
    this._lifePoints = this._maxLifePoints;

    // Incrementa os pontos de vida máximos com uma aleatoriedade
    const incrementMaxLife = getRandomInt(1, 10);

    // Verifica se os pontos de vida máximos ultrapassam o limite da raça
    if (this._maxLifePoints + incrementMaxLife > this.race.maxLifePoints) {
      this._maxLifePoints = this.race.maxLifePoints;
    } else {
      this._maxLifePoints += incrementMaxLife;
    }

    // Atualiza os pontos de vida com os novos valores
    this._lifePoints = this._maxLifePoints;
  }
}
