/**
 * US42 — Vídeo escolhido fora da tela de envio (ex.: botão "Substituir vídeo").
 *
 * O seletor de arquivos só abre dentro do clique do usuário, então ele é aberto no próprio
 * botão e o arquivo segue para a tela de envio por aqui, só em memória: nada fica no
 * histórico do navegador nem sobrevive a um recarregamento (RNF15).
 */
let pendente: { itemId: number; arquivo: File } | null = null

export function guardarArquivoEscolhido(itemId: number, arquivo: File) {
  pendente = { itemId, arquivo }
}

/** Arquivo escolhido para este exercício, sem retirá-lo (a tela retira ao começar a verificação). */
export function arquivoEscolhidoPara(itemId: number) {
  return pendente?.itemId === itemId ? pendente.arquivo : null
}

export function descartarArquivoEscolhido(itemId: number) {
  if (pendente?.itemId === itemId) pendente = null
}
