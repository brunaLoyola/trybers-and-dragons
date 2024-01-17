import Monster from './Monster';

export default class Dragon extends Monster {
  constructor() {
    super();

    // Inicializando os pontos de vida do dragão com um valor alto
    this.lifePoints = 999;
  }
}
