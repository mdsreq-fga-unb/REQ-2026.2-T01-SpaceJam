import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { ApiError } from '../../api/client'
import { useAuth } from '../../auth/useAuth'
import { ContextoNotificacoes } from './contexto'
import { contarNaoLidas } from './notificacoesApi'

/** US48 CA01 — sem tempo real: a contagem é consultada neste intervalo com a aba visível. */
export const INTERVALO_NOTIFICACOES_MS = 60_000

/**
 * Fonte única da contagem de não lidas do aluno: um só polling para o app inteiro.
 *
 * Busca ao entrar, ao trocar de tela, a cada 60 s com a aba visível e ao voltar à aba.
 * Para tudo ao receber 401 (a sessão já cuida do login) e volta só com outro usuário.
 */
export function NotificacoesProvider({ children }: { children: ReactNode }) {
  const { usuario } = useAuth()
  const { pathname } = useLocation()
  const [naoLidas, setNaoLidas] = useState(0)
  const [semSessaoPara, setSemSessaoPara] = useState<number | null>(null)
  const requisicao = useRef<AbortController | null>(null)
  const ativo = usuario?.papel === 'ALUNO' && semSessaoPara !== usuario.id

  const atualizar = useCallback(() => {
    if (!ativo || !usuario) return
    requisicao.current?.abort()
    const controle = new AbortController()
    requisicao.current = controle
    contarNaoLidas(controle.signal).then(({ naoLidas: total }) => {
      if (!controle.signal.aborted) setNaoLidas(total)
    }).catch((erro: unknown) => {
      if (controle.signal.aborted) return
      if (erro instanceof ApiError && erro.status === 401) setSemSessaoPara(usuario.id)
      // Outras falhas (rede, 5xx): mantém o número atual e tenta no próximo ciclo.
    })
  }, [ativo, usuario])

  useEffect(() => {
    atualizar()
  }, [atualizar, pathname])

  useEffect(() => {
    if (!ativo) return
    const seVisivel = () => { if (document.visibilityState === 'visible') atualizar() }
    const intervalo = window.setInterval(seVisivel, INTERVALO_NOTIFICACOES_MS)
    document.addEventListener('visibilitychange', seVisivel)
    window.addEventListener('focus', seVisivel)
    return () => {
      window.clearInterval(intervalo)
      document.removeEventListener('visibilitychange', seVisivel)
      window.removeEventListener('focus', seVisivel)
      requisicao.current?.abort()
    }
  }, [ativo, atualizar])

  const valor = useMemo(() => ({
    naoLidas,
    atualizar,
    descontar: (quantidade = 1) => setNaoLidas(total => Math.max(0, total - quantidade)),
  }), [naoLidas, atualizar])

  return (
    <ContextoNotificacoes.Provider value={ativo ? valor : null}>
      {children}
    </ContextoNotificacoes.Provider>
  )
}
