import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { tokenStorage } from '../src/api/client'
import { INTERVALO_NOTIFICACOES_MS } from '../src/features/notificacoes/NotificacoesProvider'
import { simularApi } from './apoio'
import { alunoMe, treino } from './us42-apoio'

const CONTAGEM = 'GET /api/notificacoes/contagem/'
const LISTA = 'GET /api/notificacoes/'

const aviso = (extra: Record<string, unknown> = {}) => ({
  id: 5, tipo: 'FEEDBACK_REGISTRADO', lida: false, criadaEm: '2026-11-28T10:00:00Z', treinadorNome: 'Lucas',
  treinoId: 14, exercicioId: 42, exercicioNome: 'Drible alternado', tentativa: 1, ...extra,
})

function abrir(caminho: string, rotas: Parameters<typeof simularApi>[0]) {
  tokenStorage.set('token-ficticio')
  const fetch = simularApi({ 'GET /api/auth/me/': alunoMe, 'GET /api/treinos/meus-videos/': { corpo: [] }, ...rotas })
  window.history.replaceState({}, '', caminho)
  render(<App />)
  return { fetch, pessoa: userEvent.setup() }
}

const chamadas = (fetch: ReturnType<typeof simularApi>, rota: string) =>
  fetch.mock.calls.filter(([url, opcoes = {}]) => `${(opcoes as RequestInit).method ?? 'GET'} ${url}` === rota).length

function definirVisibilidade(estado: 'visible' | 'hidden') {
  Object.defineProperty(document, 'visibilityState', { value: estado, configurable: true })
  document.dispatchEvent(new Event('visibilitychange'))
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  tokenStorage.clear()
  definirVisibilidade('visible')
  window.history.replaceState({}, '', '/')
})

describe('US48 — sino de notificações do aluno', () => {
  it('mostra o contador sem carregar a lista; a lista vem só ao abrir o sino', async () => {
    const { fetch, pessoa } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: { corpo: { naoLidas: 2 } },
      [LISTA]: { corpo: { naoLidas: 2, itens: [aviso(), aviso({ id: 6, tipo: 'FEEDBACK_EDITADO', exercicioNome: 'Bandeja' })] } },
    })

    const sino = await screen.findByRole('button', { name: 'Notificações, 2 não lidas' })
    expect(chamadas(fetch, LISTA)).toBe(0)

    await pessoa.click(sino)

    expect(sino).toHaveAttribute('aria-expanded', 'true')
    expect(await screen.findByRole('link', { name: /Lucas registrou um feedback em Drible alternado/ }))
      .toHaveAttribute('href', '/treinos/14/exercicios/42/video')
    expect(screen.getByRole('link', { name: /Lucas editou o feedback em Bandeja/ })).toBeVisible()
    expect(chamadas(fetch, LISTA)).toBe(1)
  })

  it('CA04: abrir um aviso marca como lido e leva ao feedback no exercício', async () => {
    const { fetch, pessoa } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: [{ corpo: { naoLidas: 1 } }, { corpo: { naoLidas: 0 } }],
      [LISTA]: { corpo: { naoLidas: 1, itens: [aviso()] } },
      'PATCH /api/notificacoes/5/lida/': { status: 204, corpo: null },
    })

    await pessoa.click(await screen.findByRole('button', { name: 'Notificações, 1 não lidas' }))
    await pessoa.click(await screen.findByRole('link', { name: /Drible alternado/ }))

    await waitFor(() => expect(window.location.pathname).toBe('/treinos/14/exercicios/42/video'))
    await waitFor(() => expect(chamadas(fetch, 'PATCH /api/notificacoes/5/lida/')).toBe(1))
    expect(await screen.findByRole('button', { name: 'Notificações' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('marca todas como lidas e fecha com Esc devolvendo o foco ao sino', async () => {
    const { fetch, pessoa } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: [{ corpo: { naoLidas: 1 } }, { corpo: { naoLidas: 0 } }],
      [LISTA]: { corpo: { naoLidas: 1, itens: [aviso()] } },
      'POST /api/notificacoes/lidas/': { status: 204, corpo: null },
    })

    const sino = await screen.findByRole('button', { name: 'Notificações, 1 não lidas' })
    await pessoa.click(sino)
    await pessoa.click(await screen.findByRole('button', { name: 'Marcar todas como lidas' }))

    expect(chamadas(fetch, 'POST /api/notificacoes/lidas/')).toBe(1)
    expect(sino).toHaveAccessibleName('Notificações')
    await pessoa.keyboard('{Escape}')
    expect(sino).toHaveAttribute('aria-expanded', 'false')
    expect(sino).toHaveFocus()
  })

  it('lista vazia avisa que não há notificações', async () => {
    const { pessoa } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: { corpo: { naoLidas: 0 } },
      [LISTA]: { corpo: { naoLidas: 0, itens: [] } },
    })

    await pessoa.click(await screen.findByRole('button', { name: 'Notificações' }))

    expect(await screen.findByText('Nenhuma notificação por enquanto.')).toBeVisible()
  })

  it('fecha com a ação do painel ou quando Tab leva o foco para fora', async () => {
    const { pessoa } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: { corpo: { naoLidas: 0 } },
      [LISTA]: { corpo: { naoLidas: 0, itens: [] } },
    })
    const sino = await screen.findByRole('button', { name: 'Notificações' })

    await pessoa.click(sino)
    const fechar = screen.getByRole('button', { name: 'Fechar notificações' })
    await pessoa.click(fechar)
    expect(sino).toHaveFocus()
    expect(sino).toHaveAttribute('aria-expanded', 'false')

    await pessoa.click(sino)
    await pessoa.tab()
    expect(screen.getByRole('button', { name: 'Fechar notificações' })).toHaveFocus()
    await pessoa.tab()
    expect(sino).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('link', { name: 'Treinos', exact: true })).toHaveFocus()
  })
})

describe('US48 CA01 — atualização periódica da contagem', () => {
  it('consulta a cada 60 s com a aba visível, pausa oculta e volta ao retornar à aba', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const { fetch } = abrir('/treinos/meus-videos', { [CONTAGEM]: { corpo: { naoLidas: 0 } } })
    await screen.findByRole('button', { name: 'Notificações' })
    const inicial = chamadas(fetch, CONTAGEM)

    await act(async () => { vi.advanceTimersByTime(INTERVALO_NOTIFICACOES_MS) })
    expect(chamadas(fetch, CONTAGEM)).toBe(inicial + 1)

    act(() => definirVisibilidade('hidden'))
    await act(async () => { vi.advanceTimersByTime(INTERVALO_NOTIFICACOES_MS * 2) })
    expect(chamadas(fetch, CONTAGEM)).toBe(inicial + 1)

    act(() => definirVisibilidade('visible'))
    expect(chamadas(fetch, CONTAGEM)).toBe(inicial + 2)
  })

  it('para de consultar depois de um 401', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const { fetch } = abrir('/treinos/meus-videos', {
      [CONTAGEM]: { status: 401, corpo: { detail: 'Sessão expirada.', code: 'NAO_AUTENTICADO' } },
    })
    await waitFor(() => expect(chamadas(fetch, CONTAGEM)).toBe(1))
    // A chamada já foi registrada, mas o 401 ainda precisa ser processado pelo provedor.
    await act(async () => { await vi.advanceTimersByTimeAsync(0) })

    await act(async () => { await vi.advanceTimersByTimeAsync(INTERVALO_NOTIFICACOES_MS * 3) })
    act(() => definirVisibilidade('visible'))

    expect(chamadas(fetch, CONTAGEM)).toBe(1)
  })
})

describe('US48 — destaque do feedback no treino', () => {
  it('mostra o aviso não lido do treino e "Ver feedback" abre o vídeo avaliado', async () => {
    const { fetch, pessoa } = abrir('/treinos/14', {
      'GET /api/treinos/14/': treino(),
      [CONTAGEM]: { corpo: { naoLidas: 1 } },
      [LISTA]: { corpo: { naoLidas: 1, itens: [aviso({ tipo: 'FEEDBACK_EDITADO' })] } },
      'PATCH /api/notificacoes/5/lida/': { status: 204, corpo: null },
    })

    expect(await screen.findByText('Lucas editou o feedback em Drible alternado.')).toBeVisible()
    await pessoa.click(screen.getByRole('button', { name: 'Ver feedback' }))

    await waitFor(() => expect(window.location.pathname).toBe('/treinos/14/exercicios/42/video'))
    expect(chamadas(fetch, 'PATCH /api/notificacoes/5/lida/')).toBe(1)
  })

  it('aviso de outro treino não aparece no destaque', async () => {
    abrir('/treinos/14', {
      'GET /api/treinos/14/': treino(),
      [CONTAGEM]: { corpo: { naoLidas: 1 } },
      [LISTA]: { corpo: { naoLidas: 1, itens: [aviso({ treinoId: 99 })] } },
    })

    expect(await screen.findAllByRole('heading', { name: /Treino A/ })).not.toHaveLength(0)
    expect(screen.queryByRole('button', { name: 'Ver feedback' })).not.toBeInTheDocument()
  })
})
