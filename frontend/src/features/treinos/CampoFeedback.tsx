import { useId, type ReactNode, type Ref } from 'react'
import './Treino.css'

/** RNF14 — mesmas regras do backend para o texto de feedback (aluno e treinador). */
export const LIMITE_FEEDBACK = 1000

/** Mensagem de erro do texto, ou '' quando ele pode ser enviado. */
export function validarFeedback(texto: string) {
  if (!texto.trim()) return 'Escreva um feedback antes de salvar.'
  if (Array.from(texto).length > LIMITE_FEEDBACK) return 'Use no máximo 1.000 caracteres.'
  return ''
}

interface CampoFeedbackProps {
  rotulo: ReactNode
  valor: string
  onChange: (valor: string) => void
  /** Erro do próprio campo (validação); ligado ao textarea por aria-describedby. */
  erro?: string
  /** Erro devolvido pelo servidor ao salvar. */
  erroEnvio?: string
  somenteLeitura?: boolean
  textareaRef?: Ref<HTMLTextAreaElement>
}

/** Textarea obrigatório com ajuda e erros acessíveis (US45/US46, US49/US50). */
export function CampoFeedback({ rotulo, valor, onChange, erro, erroEnvio, somenteLeitura, textareaRef }: CampoFeedbackProps) {
  const campo = useId()
  const descricao = useId()
  const aviso = useId()

  return (
    <div className="treino-feedback-campo">
      <label htmlFor={campo}>{rotulo} <span aria-hidden="true">*</span></label>
      <div className="treino-texto">
        <textarea id={campo} ref={textareaRef} value={valor} rows={4} readOnly={somenteLeitura} aria-required="true"
          aria-invalid={Boolean(erro)} aria-describedby={erro ? `${descricao} ${aviso}` : descricao}
          onChange={(evento) => onChange(evento.target.value)} />
        <p id={descricao}>Máximo de 1.000 caracteres. Não é permitido enviar apenas espaços.</p>
        {erro && <p className="treino-erro" id={aviso} role="alert">{erro}</p>}
        {erroEnvio && <p className="treino-erro" role="alert">{erroEnvio}</p>}
      </div>
    </div>
  )
}
