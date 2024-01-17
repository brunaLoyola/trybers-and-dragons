import Race from './Race';

// Classe que representa a raça "Dwarf", herdando da classe base "Race"
class Dwarf extends Race {
  protected _maxLifePoints: number;
  protected static _createdInstances = 0;

  // Construtor que inicializa os atributos da classe base e específicos do "Dwarf"
  constructor(name: string, dexterity: number, maxLifePoints = 80) {
    super(name, dexterity);

    this._maxLifePoints = maxLifePoints;

    Dwarf._createdInstances += 1;
  }

  // Método para obter os pontos de vida máximos da raça "Dwarf"
  get maxLifePoints(): number {
    return this._maxLifePoints;
  }

  // Método  que retorna o número de instâncias criadas da raça "Dwarf"
  static createdRacesInstances(): number {
    return Dwarf._createdInstances;
  }
}

export default Dwarf;
