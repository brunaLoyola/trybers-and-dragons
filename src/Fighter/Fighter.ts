import Energy from '../Energy';
import SimpleFighter from './SimpleFighter';

// Interface que representa um lutador avançado, estendendo a interface SimpleFighter
export default interface Fighter extends SimpleFighter {
  // Atributo que representa a defesa do lutador
  defense: number;

  // Atributo opcional que representa a energia do lutador
  energy?: Energy;

  // Método opcional que representa a habilidade especial do lutador
  special?(enemy: Fighter): void;

  // Método que representa o avanço de nível do lutador
  levelUp(): void;
}
