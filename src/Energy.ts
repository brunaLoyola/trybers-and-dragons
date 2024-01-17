// Definição de um tipo que representa os tipos possíveis de energia
export type EnergyType = 'mana' | 'stamina';

// Interface que descreve a estrutura de um objeto de energia
interface Energy {
  // Tipo de energia (mana ou stamina)
  type_: EnergyType;
  
  // Quantidade de energia
  amount: number;
}

export default Energy;
