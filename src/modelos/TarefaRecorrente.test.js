import ErroDeTarefa from './ErroDeTarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

const HOJE = new Date(2026, 10, 10); // 10 de novembro de 2026 (o mês começa em 0)

test('a recorrente tem tudo o que a tarefa tem, mais a frequência', () => {
  const regar = new TarefaRecorrente({
    titulo: 'Regar as plantas',
    prazo: '2026-11-10',
    frequencia: 'diaria',
  });
  expect(regar.titulo).toBe('Regar as plantas');
  expect(regar.prioridade).toBe('media');
  expect(regar.rotuloDaPrioridade).toBe('Média');
  expect(regar.frequencia).toBe('diaria');
});

test('sem frequência, a recorrente é semanal', () => {
  const regar = new TarefaRecorrente({ titulo: 'Regar as plantas', prazo: '2026-11-10' });
  expect(regar.frequencia).toBe('semanal');
});

test('concluir a recorrente conclui esta e devolve a próxima', () => {
  const regar = new TarefaRecorrente({
    titulo: 'Regar as plantas',
    prazo: '2026-11-10',
    frequencia: 'semanal',
  });
  const proxima = regar.concluir(HOJE);
  expect(regar.concluida).toBe(true);
  expect(proxima.titulo).toBe('Regar as plantas');
  expect(proxima.prazo).toBe('2026-11-17');
  expect(proxima.concluida).toBe(false);
  expect(proxima.frequencia).toBe('semanal');
});

test('a próxima diária vence amanhã', () => {
  const remedio = new TarefaRecorrente({
    titulo: 'Tomar o remédio',
    prazo: '2026-11-10',
    frequencia: 'diaria',
  });
  expect(remedio.concluir(HOJE).prazo).toBe('2026-11-11');
});

test('a recorrente recusa ficar sem prazo', () => {
  const criar = () => new TarefaRecorrente({ titulo: 'Regar as plantas', frequencia: 'semanal' });
  expect(criar).toThrow(ErroDeTarefa);
  expect(criar).toThrow('Tarefa que se repete precisa de prazo.');
  try {
    criar();
  } catch (erro) {
    expect(erro.campo).toBe('prazo');
  }
});
