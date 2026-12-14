import { diasAte, somarDias } from '../utils/datas.js';

// Etapa 1 (E17). O peso de cada prioridade: quanto maior, mais urgente.
export function pesoDaPrioridade(prioridade) {
  switch (prioridade) {
    case 'alta':
      return 3;
    case 'media':
      return 2;
    case 'baixa':
      return 1;
    default:
      return 0;
  }
}

// Etapa 1 (E17). A situação do prazo. O texto devolvido é também a cor da tarefa na tela.
export function situacaoDoPrazo(prazo, hoje) {
  if (prazo === null) {
    return 'sem-prazo';
  }
  const dias = diasAte(prazo, hoje);
  if (dias < 0) {
    return 'atrasada';
  } else if (dias === 0) {
    return 'vence-hoje';
  } else {
    return 'em-dia';
  }
}

// Etapa 1 (E17). O prazo da próxima vez de uma tarefa que se repete.
// A próxima data fica sempre depois de hoje: enquanto não ficar, pula mais um período.
export function proximoPrazo(prazo, frequencia, hoje) {
  const dias = frequencia === 'diaria' ? 1 : 7;
  let novo = somarDias(prazo, dias);
  while (diasAte(novo, hoje) <= 0) {
    novo = somarDias(novo, dias);
  }
  return novo;
}

// Etapa 1 (E17). O prazo em palavras, como 'Vence em 5 dias'.
export function textoDoPrazo(prazo, hoje) {
  if (prazo === null) {
    return 'Sem prazo';
  }
  const dias = diasAte(prazo, hoje);
  if (dias < 0) {
    const atraso = -dias;
    return `Atrasada há ${atraso} ${atraso === 1 ? 'dia' : 'dias'}`;
  } else if (dias === 0) {
    return 'Vence hoje';
  } else if (dias === 1) {
    return 'Vence amanhã';
  } else {
    return `Vence em ${dias} dias`;
  }
}
