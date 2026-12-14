import Tarefa from './Tarefa.js';

const HOJE = new Date(2026, 10, 10); // 10 de novembro de 2026 (o mês começa em 0)

test('a tarefa guarda o que recebeu', () => {
  const luz = new Tarefa({
    titulo: 'Pagar a conta de luz',
    prioridade: 'alta',
    prazo: '2026-11-12',
  });
  expect(luz.titulo).toBe('Pagar a conta de luz');
  expect(luz.prioridade).toBe('alta');
  expect(luz.prazo).toBe('2026-11-12');
  expect(luz.concluida).toBe(false);
});

test('sem prioridade nem prazo, a tarefa é média, sem prazo e pendente', () => {
  const racao = new Tarefa({ titulo: 'Comprar ração do gato' });
  expect(racao.prioridade).toBe('media');
  expect(racao.prazo).toBe(null);
  expect(racao.concluida).toBe(false);
});

test('concluir marca a tarefa como concluída', () => {
  const regar = new Tarefa({ titulo: 'Regar as plantas' });
  regar.concluir();
  expect(regar.concluida).toBe(true);
});

test('concluir uma tarefa comum devolve null', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz' });
  expect(luz.concluir()).toBe(null);
});

test.each([
  ['alta', 'Alta'],
  ['media', 'Média'],
  ['baixa', 'Baixa'],
])('o rótulo da prioridade %s é %s', (prioridade, rotulo) => {
  const prova = new Tarefa({ titulo: 'Estudar para a prova', prioridade: prioridade });
  expect(prova.rotuloDaPrioridade).toBe(rotulo);
});

test('o peso da tarefa vem da prioridade', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prioridade: 'alta' });
  expect(luz.peso).toBe(3);
});

test('a tarefa com prazo vencido está atrasada', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-09' });
  expect(luz.situacao(HOJE)).toBe('atrasada');
});

test('a tarefa concluída tem a situação concluida', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-09', concluida: true });
  expect(luz.situacao(HOJE)).toBe('concluida');
});

test('o prazo em texto de uma tarefa que vence hoje', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-10' });
  expect(luz.prazoEmTexto(HOJE)).toBe('Vence hoje');
});

test('o prazo em texto de uma tarefa concluída', () => {
  const luz = new Tarefa({ titulo: 'Pagar a conta de luz', prazo: '2026-11-10', concluida: true });
  expect(luz.prazoEmTexto(HOJE)).toBe('Concluída');
});
