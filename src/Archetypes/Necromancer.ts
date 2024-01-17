import { EnergyType } from '../Energy';
import Archetype from './Archetype';

class Necromancer extends Archetype {
  protected _energyType: EnergyType;

  // Atributo  para rastrear o número de instâncias criadas
  protected static _createdInstances = 0;

  // Construtor que inicializa os atributos da classe base e específicos do "Necromancer"
  constructor(name: string) {
    super(name);

    this._energyType = 'mana';

    Necromancer._createdInstances += 1;
  }

  // Método para obter o tipo de energia associado ao "Necromancer"
  get energyType(): EnergyType {
    return this._energyType;
  }

  // Método que retorna o número de instâncias criadas
  static createdArchetypeInstances(): number {
    return Necromancer._createdInstances;
  }
}
export default Necromancer;
