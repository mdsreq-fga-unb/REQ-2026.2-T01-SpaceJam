import { createContext, useContext } from 'react'

export interface NotificacoesContexto {
  naoLidas: number
  /** Busca a contagem de novo (ex.: depois de marcar como lida). */
  atualizar: () => void
  /** Desconta localmente uma notificação lida, sem esperar a próxima contagem. */
  descontar: (quantidade?: number) => void
}

export const ContextoNotificacoes = createContext<NotificacoesContexto | null>(null)

/** null fora do provedor ou para quem não é aluno: aí não há sino. */
export function useNotificacoes() {
  return useContext(ContextoNotificacoes)
}
