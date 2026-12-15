# Lista de tarefas

Uma lista de tarefas que roda no navegador (Projeto 3 do curso Programador Mobile).
Cada tarefa tem título, prioridade e prazo. A lista mostra quanto tempo falta, pinta o que
está atrasado, repete as tarefas semanais e diárias, recusa dados errados com mensagens
claras, salva tudo no navegador e importa tarefas de exemplo de uma API na internet.

## Como fica

No computador:

![a lista no computador](docs/computador.png)

No celular:

![a lista no celular](docs/celular.png)

## Como rodar

```bash
npm install
npx serve .
```

Depois, abra `http://localhost:3000/web/` no navegador.

## Como testar

```bash
npm test
```

Os testes não usam a internet nem o `localStorage` de verdade: eles passam um armazenamento
de mentira e uma busca de mentira para as funções.

## O que cada arquivo de `src/` faz

| Arquivo | O que faz |
| --- | --- |
| `utils/datas.js` | As contas com datas (vem pronto no kit) |
| `regras/prazos.js` | `pesoDaPrioridade`, `situacaoDoPrazo`, `proximoPrazo` e `textoDoPrazo` |
| `modelos/Tarefa.js` | A classe `Tarefa`: guarda os dados, confere se estão certos e responde sobre prioridade e prazo |
| `modelos/TarefaRecorrente.js` | Uma `Tarefa` que se repete; ao concluir, devolve a próxima |
| `modelos/ListaDeTarefas.js` | A lista: adiciona, busca, conclui, remove, importa e faz o resumo; também tem o `criarTarefa` |
| `modelos/ErroDeTarefa.js` | O erro do app, com a mensagem e o campo onde a tela a mostra |
| `servicos/armazenamento.js` | `salvarTarefas` e `carregarTarefas`, com `esperar` e a `CHAVE` |
| `servicos/exemplos.js` | `buscarExemplos` e `converterTodo`: traz as tarefas pendentes da API DummyJSON |

A tela (`web/`) é a do kit e não foi alterada.
