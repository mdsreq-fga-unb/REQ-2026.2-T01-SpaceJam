import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { caminhoVideo, formatarDataHora } from '../videos/videosApi'
import { useNotificacoes } from './contexto'
import {
  listarNotificacoes, marcarLida, marcarTodasLidas, textoNotificacao, type Notificacao,
} from './notificacoesApi'
import './Notificacoes.css'

type Lista =
  | { estado: 'carregando' }
  | { estado: 'erro' }
  | { estado: 'pronta'; itens: Notificacao[] }

/** US48 — Sino do aluno: contador de não lidas e, ao abrir, os avisos recentes (CA04: leva ao feedback). */
export function SinoNotificacoes() {
  const notificacoes = useNotificacoes()
  const [aberto, setAberto] = useState(false)
  const [lista, setLista] = useState<Lista>({ estado: 'carregando' })
  const [recarga, setRecarga] = useState(0)
  const painel = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const botao = useRef<HTMLButtonElement>(null)

  // A lista só é pedida com o sino aberto (o polling busca apenas a contagem).
  useEffect(() => {
    if (!aberto) return
    const controle = new AbortController()
    setLista({ estado: 'carregando' })
    listarNotificacoes(controle.signal).then(({ itens }) => {
      if (!controle.signal.aborted) setLista({ estado: 'pronta', itens })
    }).catch(() => {
      if (!controle.signal.aborted) setLista({ estado: 'erro' })
    })
    return () => controle.abort()
  }, [aberto, recarga])

  useEffect(() => {
    if (!aberto) return
    function foraDoSino(evento: PointerEvent) {
      if (!raiz.current?.contains(evento.target as Node)) setAberto(false)
    }
    function comEsc(evento: KeyboardEvent) {
      if (evento.key !== 'Escape') return
      setAberto(false)
      botao.current?.focus()
    }
    document.addEventListener('pointerdown', foraDoSino)
    document.addEventListener('keydown', comEsc)
    return () => {
      document.removeEventListener('pointerdown', foraDoSino)
      document.removeEventListener('keydown', comEsc)
    }
  }, [aberto])

  if (!notificacoes) return null
  const { naoLidas, atualizar, descontar } = notificacoes
  const naoLidasNaLista = lista.estado === 'pronta' ? lista.itens.filter(item => !item.lida).length : 0

  function abrirAviso(item: Notificacao) {
    setAberto(false)
    if (item.lida) return
    descontar()
    void marcarLida(item.id).catch(() => undefined).finally(atualizar)
  }

  function lerTodas() {
    if (lista.estado !== 'pronta') return
    descontar(naoLidas)
    setLista({ estado: 'pronta', itens: lista.itens.map(item => ({ ...item, lida: true })) })
    // O botão "Marcar todas" some: o foco volta ao sino para não se perder.
    botao.current?.focus()
    void marcarTodasLidas().catch(() => undefined).finally(atualizar)
  }

  return (
    <div className="sino" ref={raiz} onBlur={evento => {
      if (!evento.currentTarget.contains(evento.relatedTarget)) setAberto(false)
    }}>
      <button ref={botao} className="sino-botao" type="button" aria-expanded={aberto} aria-controls={painel}
        aria-label={naoLidas ? `Notificações, ${naoLidas} não lidas` : 'Notificações'}
        onClick={() => setAberto(valor => !valor)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
          <path fill="currentColor" d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1l-2-2Z" />
        </svg>
        {naoLidas > 0 && <span className="sino-contador" aria-hidden="true">{naoLidas > 9 ? '9+' : naoLidas}</span>}
      </button>

      {aberto && (
        <div id={painel} className="sino-painel" role="region" aria-label="Notificações">
          <div className="sino-painel-topo">
            <h2>Notificações</h2>
            <button className="sino-acao" type="button" aria-label="Fechar notificações" onClick={() => {
              botao.current?.focus()
              setAberto(false)
            }}>Fechar</button>
            {naoLidasNaLista > 0 && (
              <button className="sino-acao" type="button" onClick={lerTodas}>Marcar todas como lidas</button>
            )}
          </div>
          {lista.estado === 'carregando' && <p role="status">Carregando…</p>}
          {lista.estado === 'erro' && (
            <p role="alert">
              Não foi possível carregar as notificações.{' '}
              <button className="sino-acao" type="button" onClick={() => setRecarga(valor => valor + 1)}>
                Tentar novamente
              </button>
            </p>
          )}
          {lista.estado === 'pronta' && (lista.itens.length === 0
            ? <p>Nenhuma notificação por enquanto.</p>
            : (
                <ul className="sino-lista">
                  {lista.itens.map(item => (
                    <li key={item.id} data-lida={item.lida}>
                      <Link to={caminhoVideo(item.treinoId, item.exercicioId)} onClick={() => abrirAviso(item)}>
                        {!item.lida && <span className="sino-sr">Não lida: </span>}
                        {textoNotificacao(item)}
                        <small>{formatarDataHora(item.criadaEm)}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
        </div>
      )}
    </div>
  )
}
