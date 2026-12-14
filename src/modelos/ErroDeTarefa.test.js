import ErroDeTarefa from './ErroDeTarefa.js';

test('o erro guarda a mensagem, o campo e o nome', () => {
  const erro = new ErroDeTarefa('Escreva o título da tarefa.', 'titulo');
  expect(erro.message).toBe('Escreva o título da tarefa.');
  expect(erro.campo).toBe('titulo');
  expect(erro.name).toBe('ErroDeTarefa');
});

test('sem campo, o campo é null', () => {
  const erro = new ErroDeTarefa('Sem conexão com a internet.');
  expect(erro.campo).toBe(null);
});

test('o erro pode ser lançado e conferido com toThrow', () => {
  function lancar() {
    throw new ErroDeTarefa('Teste');
  }
  expect(lancar).toThrow(ErroDeTarefa);
  expect(lancar).toThrow(Error);
  expect(lancar).toThrow('Teste');
});
