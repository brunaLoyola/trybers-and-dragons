import { EnergyType } from '../Energy';
import Archetype from './Archetype';

class Ranger extends Archetype {
  protected _energyType: EnergyType;
  protected static _createdInstances = 0;

  constructor(name: string) {
    super(name);
    this._energyType = 'stamina';

    // Incrementando o número de instâncias criadas
    Ranger._createdInstances += 1;
  }

  // Método para obter o tipo de energia associado ao "Ranger"
  get energyType(): EnergyType {
    return this._energyType;
  }

  // Método que retorna o número de instâncias criadas
  static createdArchetypeInstances(): number {
    return Ranger._createdInstances;
  }
}

export default Ranger;
