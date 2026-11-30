import { useRef } from 'react'
import { useNavigate } from 'react-router'
import { guardarArquivoEscolhido } from './arquivoEscolhido'
import { aceiteDaGaleria } from './verificacaoVideo'
import { caminhoEnvio, rotuloDoModo } from './videosApi'

interface BotaoSubstituirVideoProps {
  treinoId: number
  itemId: number
  className: string
  /** Nome acessível quando o texto do botão sozinho é ambíguo (ex.: lista de Meus vídeos). */
  rotuloAcessivel?: string
  /**
   * US43 CA01 — id do texto que explica por que a troca está travada (vídeo já avaliado).
   * Com ele, o botão aparece desabilitado e descrito por esse motivo, sem seletor de arquivo.
   */
  motivoId?: string
}

/**
 * US42 CA05 — "Substituir vídeo" abre o seletor da galeria no próprio clique, como
 * "Escolher da galeria" e "Escolher outro vídeo", e leva o arquivo direto para a revisão.
 * US43 CA01 — Depois do feedback do treinador, o botão continua visível, mas inativo (RN10).
 */
export function BotaoSubstituirVideo({
  treinoId, itemId, className, rotuloAcessivel, motivoId,
}: BotaoSubstituirVideoProps) {
  const seletor = useRef<HTMLInputElement>(null)
  const navegar = useNavigate()

  if (motivoId) {
    return (
      <button className={className} type="button" disabled aria-describedby={motivoId} aria-label={rotuloAcessivel}>
        {rotuloDoModo.SUBSTITUICAO}
      </button>
    )
  }

  function abrir() {
    if (!seletor.current) return
    // Limpa antes de abrir (permite escolher o mesmo arquivo de novo), como na tela de envio.
    seletor.current.value = ''
    seletor.current.click()
  }

  function escolher(arquivo: File | undefined) {
    if (!arquivo) return
    guardarArquivoEscolhido(itemId, arquivo)
    navegar(caminhoEnvio(treinoId, itemId))
  }

  return (
    <>
      <button className={className} type="button" onClick={abrir} aria-label={rotuloAcessivel}>
        {rotuloDoModo.SUBSTITUICAO}
      </button>
      <input ref={seletor} className="treino-sr" type="file" accept={aceiteDaGaleria()} tabIndex={-1}
        aria-hidden="true" data-testid={`seletor-substituir-${itemId}`}
        onChange={evento => escolher(evento.target.files?.[0])} />
    </>
  )
}
