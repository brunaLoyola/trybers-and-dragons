import Race from './Race';

// Classe concreta que representa a raça "Orc", herdando da classe base "Race"
class Orc extends Race {
  protected _maxLifePoints: number;

  protected static _createdInstances = 0;

  // Construtor que inicializa os atributos da classe base e específicos do "Orc"
  constructor(name: string, dexterity: number, maxLifePoints = 74) {
    super(name, dexterity);

    this._maxLifePoints = maxLifePoints;

    Orc._createdInstances += 1;
  }

  // Método para obter os pontos de vida máximos da raça "Orc"
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Método que retorna o número de instâncias criadas da raça "Orc"
  static createdRacesInstances(): number {
    return Orc._createdInstances;
  }
}

export default Orc;
