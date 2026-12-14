import ErroDeTarefa from './ErroDeTarefa.js';
import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

// Etapa 3 (E19). Os dados dizem qual forma usar: quem tem frequência se repete.
export function criarTarefa(dados) {
  if (dados.frequencia) {
    return new TarefaRecorrente(dados);
  }
  return new Tarefa(dados);
}

// Etapa 3 (E19). A lista guarda as tarefas e dá um número (id) a cada uma.
export default class ListaDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

  adicionar(tarefa) {
    // Etapa 4 (E20). Duas pendentes com o mesmo título confundem: a lista recusa.
    const titulo = tarefa.titulo.toLowerCase();
    const pendentes = this.tarefas.filter((outra) => !outra.concluida);
    const repetida = pendentes.some((outra) => outra.titulo.toLowerCase() === titulo);
    if (repetida) {
      throw new ErroDeTarefa('Já existe uma tarefa pendente com esse título.', 'titulo');
    }
    tarefa.id = this.proximoId;
    this.proximoId = this.proximoId + 1;
    this.tarefas.push(tarefa);
    return tarefa;
  }

  buscar(id) {
    return this.tarefas.find((tarefa) => tarefa.id === id);
  }

  concluir(id, hoje) {
    const tarefa = this.buscar(id);
    const proxima = tarefa.concluir(hoje);
    if (proxima !== null) {
      this.adicionar(proxima);
    }
  }

  remover(id) {
    this.tarefas = this.tarefas.filter((tarefa) => tarefa.id !== id);
  }

  // Sua vez (E19). Os três números do topo da tela. A atrasada só conta se estiver pendente.
  resumo(hoje) {
    const pendentes = this.tarefas.filter((tarefa) => !tarefa.concluida);
    const atrasadas = pendentes.filter((tarefa) => tarefa.situacao(hoje) === 'atrasada');
    return {
      pendentes: pendentes.length,
      atrasadas: atrasadas.length,
      concluidas: this.tarefas.length - pendentes.length,
    };
  }

  // Etapa 4 (E20). Acrescenta as tarefas que estão certas, pula as outras e diz quantas entraram.
  importar(listaDeDados) {
    let quantas = 0;
    for (const dados of listaDeDados) {
      try {
        this.adicionar(criarTarefa(dados));
        quantas = quantas + 1;
      } catch (erro) {
        if (erro.name !== 'ErroDeTarefa') {
          throw erro;
        }
      }
    }
    return quantas;
  }
}
