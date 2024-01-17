import Race from './Race';

// Classe concreta que representa a raça "Halfling", herdando da classe base "Race"
class Halfling extends Race {
  protected _maxLifePoints: number;
  protected static _createdInstances = 0;

  // Construtor que inicializa os atributos da classe base e específicos do "Halfling"
  constructor(name: string, dexterity: number, maxLifePoints = 60) {
    super(name, dexterity);

    this._maxLifePoints = maxLifePoints;

    Halfling._createdInstances += 1;
  }

  // Método para obter os pontos de vida máximos da raça "Halfling"
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Método que retorna o número de instâncias criadas da raça "Halfling"
  static createdRacesInstances(): number {
    return Halfling._createdInstances;
  }
}

export default Halfling;
