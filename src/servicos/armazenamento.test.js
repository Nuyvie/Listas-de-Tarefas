import { CHAVE, carregarTarefas, esperar, salvarTarefas } from './armazenamento.js';
import ListaDeTarefas from '../modelos/ListaDeTarefas.js';
import Tarefa from '../modelos/Tarefa.js';
import TarefaRecorrente from '../modelos/TarefaRecorrente.js';

// Um armazenamento de mentira: guarda os textos num objeto, sem tocar no localStorage.
class ArmazenamentoFalso {
  constructor() {
    this.guardado = {};
  }

  getItem(chave) {
    return chave in this.guardado ? this.guardado[chave] : null;
  }

  setItem(chave, texto) {
    this.guardado[chave] = String(texto);
  }
}

test('esperar faz o código esperar o tempo pedido', async () => {
  const antes = Date.now();
  await esperar(300);
  const depois = Date.now();
  expect(depois - antes >= 290).toBe(true); // 10 ms de folga: o relógio não é exato
});

test('salvarTarefas guarda a lista em texto JSON', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const salvas = JSON.parse(armazenamento.getItem(CHAVE));
  expect(salvas.length).toBe(1);
  expect(salvas[0].titulo).toBe('Pagar a conta de luz');
});

test('carregarTarefas devolve o que foi salvo', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' }));
  lista.adicionar(new Tarefa({ titulo: 'Comprar ração do gato', concluida: true }));
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas.length).toBe(2);
  expect(carregada.buscar(1).prioridade).toBe('alta');
  expect(carregada.buscar(2).concluida).toBe(true);
});

test('carregarTarefas sem nada salvo devolve uma lista vazia', async () => {
  const carregada = await carregarTarefas(new ArmazenamentoFalso());
  expect(carregada.tarefas.length).toBe(0);
});

test('carregarTarefas com o texto salvo quebrado devolve uma lista vazia', async () => {
  const armazenamento = new ArmazenamentoFalso();
  armazenamento.setItem(CHAVE, '{quebrado');
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.tarefas.length).toBe(0);
});

test('carregarTarefas devolve a recorrente como recorrente', async () => {
  const lista = new ListaDeTarefas();
  lista.adicionar(
    new TarefaRecorrente({
      titulo: 'Regar as plantas',
      prazo: '2026-11-10',
      frequencia: 'semanal',
    }),
  );
  const armazenamento = new ArmazenamentoFalso();
  await salvarTarefas(lista, armazenamento);
  const carregada = await carregarTarefas(armazenamento);
  expect(carregada.buscar(1).frequencia).toBe('semanal');
});
