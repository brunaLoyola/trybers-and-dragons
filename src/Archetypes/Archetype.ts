import { EnergyType } from '../Energy';

abstract class Archetype {
  // Atributos protegidos que armazenam informações básicas sobre o arquétipo
  protected _name: string;
  protected _special: number;
  protected _cost: number;

  constructor(name: string, special = 0, cost = 0) {
    this._name = name;
    this._special = special;
    this._cost = cost;
  }

  // Métodos de acesso para obter os atributos do arquétipo
  get name(): string {
    return this._name;
  }

  get special(): number {
    return this._special;
  }

  get cost(): number {
    return this._cost;
  }

  // Método  que será implementado pelas classes filhas
  static createdArchetypeInstances() {
    throw new Error('Not implemented');
  }

  // Método para obter o tipo de energia associado ao arquétipo
  abstract get energyType(): EnergyType;
}

export default Archetype;
