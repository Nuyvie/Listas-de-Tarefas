// Etapa 4 (E20). O erro que o app sabe tratar: a mensagem é para a pessoa ler,
// o campo diz onde a tela mostra a mensagem ('titulo', 'prioridade', 'prazo' ou null).
export default class ErroDeTarefa extends Error {
  constructor(mensagem, campo = null) {
    super(mensagem);
    this.name = 'ErroDeTarefa';
    this.campo = campo;
  }
}
