import Tarefa from './Tarefa.js';
import ErroDeTarefa from './ErroDeTarefa.js';
import { proximoPrazo } from '../regras/prazos.js';

// Etapa 3 (E19). Uma tarefa que se repete: tem tudo o que a Tarefa tem, mais a frequência.
export default class TarefaRecorrente extends Tarefa {
  constructor(dados) {
    super(dados);
    if (this.prazo === null) {
      throw new ErroDeTarefa('Tarefa que se repete precisa de prazo.', 'prazo');
    }
    this.frequencia = dados.frequencia ?? 'semanal';
  }

  // Concluir faz o que toda tarefa faz e devolve a próxima vez desta.
  concluir(hoje) {
    super.concluir();
    return new TarefaRecorrente({
      titulo: this.titulo,
      prioridade: this.prioridade,
      prazo: proximoPrazo(this.prazo, this.frequencia, hoje),
      frequencia: this.frequencia,
    });
  }
}
