import { EnergyType } from '../Energy';
import Archetype from './Archetype';

class Mage extends Archetype {
  protected _energyType: EnergyType;

  // Atributo  para rastrear o número de instâncias criadas
  protected static _createdInstances = 0;

  // Construtor que inicializa os atributos da classe base e específicos do "Mage"
  constructor(name: string) {
    super(name);

    // Inicializando o atributo específico
    this._energyType = 'mana';

    // Incrementando o número de instâncias criadas
    Mage._createdInstances += 1;
  }

  // Método de acesso para obter o tipo de energia associado ao "Mage"
  get energyType(): EnergyType {
    return this._energyType;
  }

  // Método que retorna o número de instâncias criadas
  static createdArchetypeInstances(): number {
    return Mage._createdInstances;
  }
}

export default Mage;
