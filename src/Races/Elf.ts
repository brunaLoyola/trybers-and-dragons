import Race from './Race';

// Classe concreta que representa a raça "Elf", herdando da classe base "Race"
class Elf extends Race {
  protected _maxLifePoints: number;
  protected static _createdInstances = 0;

  constructor(name: string, dexterity: number, maxLifePoints = 99) {
    super(name, dexterity);

    this._maxLifePoints = maxLifePoints;

    Elf._createdInstances += 1;
  }

  // Método para obter os pontos de vida máximos da raça "Elf"
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Método que retorna o número de instâncias criadas da raça "Elf"
  static createdRacesInstances(): number {
    return Elf._createdInstances;
  }
}

export default Elf;
