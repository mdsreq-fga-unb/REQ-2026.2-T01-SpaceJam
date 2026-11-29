import { useId } from 'react'
import { formatarDataHora, textoAguardandoAvaliacao, type FeedbackTreinador } from './videosApi'
import './Videos.css'
import './AssistirVideo.css'

interface FeedbackTreinadorCartaoProps {
  feedback: FeedbackTreinador | null
  treinadorNome?: string
}

/** US57 — Feedback do treinador sobre o vídeo, só para leitura: sem editar nem excluir (CA02, RN11). */
export function FeedbackTreinadorCartao({ feedback, treinadorNome }: FeedbackTreinadorCartaoProps) {
  const titulo = useId()
  return (
    <section className="treino-cartao" aria-labelledby={titulo}>
      <h2 id={titulo}>{treinadorNome ? `Feedback de ${treinadorNome}` : 'Feedback do treinador'}</h2>
      {feedback ? (
        <>
          <p className="treino-feedback-texto">{feedback.texto}</p>
          <p className="video-feedback-data">
            {feedback.editadoEm ? 'Editado em ' : 'Registrado em '}
            {formatarDataHora(feedback.editadoEm ?? feedback.criadoEm)}
          </p>
        </>
      ) : (
        <p>{textoAguardandoAvaliacao}</p>
      )}
    </section>
  )
}