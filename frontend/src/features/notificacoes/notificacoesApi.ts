/** US48 (RF3607) / US46 CA03 — Avisos ao aluno sobre o feedback do treinador (backend `apps/notificacoes`). */
import { api } from '../../api/client'

export type TipoNotificacao = 'FEEDBACK_REGISTRADO' | 'FEEDBACK_EDITADO'

export interface Notificacao {
  id: number
  tipo: TipoNotificacao
  lida: boolean
  criadaEm: string
  treinadorNome: string
  treinoId: number
  exercicioId: number
  exercicioNome: string
  tentativa: number
}

export interface ListaNotificacoes {
  naoLidas: number
  itens: Notificacao[]
}

/** Leve: é a chamada repetida a cada 60 s. */
export function contarNaoLidas(signal?: AbortSignal) {
  return api<{ naoLidas: number }>('/notificacoes/contagem/', { signal })
}

/** As 20 mais recentes; só ao abrir o sino ou o treino. */
export function listarNotificacoes(signal?: AbortSignal) {
  return api<ListaNotificacoes>('/notificacoes/', { signal })
}

export function marcarLida(id: number) {
  return api<void>(`/notificacoes/${id}/lida/`, { method: 'PATCH' })
}

export function marcarTodasLidas() {
  return api<void>('/notificacoes/lidas/', { method: 'POST' })
}

export function textoNotificacao({ tipo, treinadorNome, exercicioNome }: Notificacao) {
  const acao = tipo === 'FEEDBACK_EDITADO' ? 'editou o feedback' : 'registrou um feedback'
  return `${treinadorNome} ${acao} em ${exercicioNome}.`
}
