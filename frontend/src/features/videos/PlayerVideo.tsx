import { useRef, useState, type ReactNode } from 'react'
import type { VideoParaAssistir } from './videosApi'
import './Videos.css'
import './AssistirVideo.css'

interface PlayerVideoProps {
  video: VideoParaAssistir
  rotulo: string
  /** Pede um link novo ao servidor e troca o `video`. Quem chama trata a falha. */
  onRenovarLink: () => Promise<void>
  /** Linha de informações abaixo do player. */
  children?: ReactNode
}

/** US42 CA04 / US56 — O vídeo só toca por um link temporário pedido ao servidor (RNF12).
 *
 * O link vale 10 min: se vencer com a tela aberta, pede outro uma vez e volta ao mesmo ponto.
 */
export function PlayerVideo({ video, rotulo, onRenovarLink, children }: PlayerVideoProps) {
  const player = useRef<HTMLVideoElement>(null)
  const retomarEm = useRef(0)
  const linkRenovado = useRef(false)
  const [naoReproduz, setNaoReproduz] = useState(false)

  function renovarLink() {
    if (linkRenovado.current) {
      // Falhou de novo com link novo: o problema é o formato neste navegador, não o link.
      setNaoReproduz(true)
      return
    }
    linkRenovado.current = true
    retomarEm.current = player.current?.currentTime ?? 0
    void onRenovarLink()
  }

  return (
    <div className="video-assistir-player">
      <video ref={player} key={video.urlVisualizacao} className="video-player" src={video.urlVisualizacao}
        controls playsInline preload="metadata" aria-label={rotulo}
        onError={renovarLink}
        onLoadedMetadata={() => {
          if (retomarEm.current && player.current) player.current.currentTime = retomarEm.current
          retomarEm.current = 0
          linkRenovado.current = false
        }} />
      {naoReproduz && (
        <p className="treino-erro" role="alert">
          Este navegador não conseguiu reproduzir o vídeo. Tente em outro navegador ou no celular.
        </p>
      )}
      {children}
    </div>
  )
}
