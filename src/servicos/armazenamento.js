import ListaDeTarefas from '../modelos/ListaDeTarefas.js';

// Etapa 5 (E21). Salvar e carregar a lista. Quem chama diz onde guardar: a tela passa o
// localStorage do navegador; os testes passam um armazenamento de mentira.

export const CHAVE = 'lista-de-tarefas';

// Uma Promise que termina depois de ms milissegundos. Imita a demora de um servidor.
export function esperar(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function salvarTarefas(lista, armazenamento) {
  await esperar(300);
  const texto = JSON.stringify(lista.tarefas);
  armazenamento.setItem(CHAVE, texto);
}

export async function carregarTarefas(armazenamento) {
  await esperar(300);
  const texto = armazenamento.getItem(CHAVE) ?? '[]';
  // Sua vez (E21): se o texto salvo estiver quebrado, a lista começa vazia.
  let dados;
  try {
    dados = JSON.parse(texto);
  } catch (erro) {
    dados = [];
  }
  const lista = new ListaDeTarefas();
  lista.importar(dados);
  return lista;
}
