import ErroDeTarefa from '../modelos/ErroDeTarefa.js';

// Etapa 6 (E22). Tarefas de exemplo da API DummyJSON. Quem chama passa a função que
// busca na internet: a tela passa o fetch; os testes passam uma de mentira.

export const URL_DOS_EXEMPLOS = 'https://dummyjson.com/todos?limit=10';

// Sua vez (E22). A API fala inglês: um todo dela vira a ficha de uma tarefa.
export function converterTodo(todo) {
  return { titulo: todo.todo, prioridade: 'media', prazo: null };
}

export async function buscarExemplos(buscar) {
  let resposta;
  try {
    resposta = await buscar(URL_DOS_EXEMPLOS);
  } catch (erro) {
    throw new ErroDeTarefa('Sem conexão com a internet. Confira e tente de novo.');
  }
  if (!resposta.ok) {
    throw new ErroDeTarefa(
      `O servidor de exemplos respondeu ${resposta.status}. Tente mais tarde.`,
    );
  }
  const dados = await resposta.json();
  const pendentes = dados.todos.filter((todo) => !todo.completed);
  return pendentes.map(converterTodo);
}
