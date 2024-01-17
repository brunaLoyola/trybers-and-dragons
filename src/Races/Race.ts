// Classe que representa uma raça genérica
abstract class Race {
  private _name: string;
  private _dexterity: number;

  // Construtor que inicializa os atributos da raça
  constructor(name: string, dexterity: number) {
    this._name = name;
    this._dexterity = dexterity;
  }

  // Método de acesso para obter o nome da raça
  public get name(): string {
    return this._name;
  }

  // Método de acesso para obter a destreza da raça
  public get dexterity(): number {
    return this._dexterity;
  }

  // Método  que deve ser implementado pelas subclasses para obter os pontos de vida máximos
  abstract get maxLifePoints(): number;

  // Método que será implementado nas subclasses para rastrear o número de instâncias criadas
  static createdRacesInstances() {
    throw new Error('Not implemented');
  }
}

export default Race;
