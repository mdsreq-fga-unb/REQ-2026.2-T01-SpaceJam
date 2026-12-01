import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { tokenStorage } from '../src/api/client'
import { enviadosPara, simularApi } from './apoio'
import { feedbackLucas, treinadorMe, treino, video } from './us42-apoio'

const VIDEO_ALUNO = 'GET /api/treinos/exercicios/42/video-aluno/'
const FEEDBACK = '/api/treinos/exercicios/42/video/feedback/'
const TEXTO = 'Mantenha o olhar à frente e reduza a altura do drible.'

function execucao(extra: Record<string, unknown> = {}, videoExtra: Record<string, unknown> = {}) {
  return {
    corpo: {
      alunoId: 2, alunoNome: 'Beatriz Costa', exercicioId: 42, exercicioNome: 'Drible alternado',
      treinoId: 14, treinoNome: 'Treino A', enviadoEm: '2026-11-17T13:00:00Z',
      video: { ...video(videoExtra), urlVisualizacao: 'https://storage.exemplo/v.mp4?token=1', validadeSegundos: 600 },
      feedbackAluno: null, exercicioStatus: 'FEITO', treinoStatus: 'FEITO',
      ...extra,
    },
  }
}

const avaliado = { status: 'AVALIADO', feedbackTreinador: feedbackLucas }

function abrir(caminho: string, rotas: Parameters<typeof simularApi>[0]) {
  tokenStorage.set('token-ficticio')
  const fetch = simularApi({ 'GET /api/auth/me/': treinadorMe, ...rotas })
  window.history.replaceState({}, '', caminho)
  render(<App />)
  return { fetch, pessoa: userEvent.setup() }
}

const campoFeedback = () => screen.getByRole('textbox', { name: /Seu feedback/ })

afterEach(() => {
  vi.unstubAllGlobals()
  tokenStorage.clear()
  window.history.replaceState({}, '', '/')
})

describe('US45/US46 — acesso pela execução do aluno', () => {
  it('sem feedback, oferece "Registrar feedback" como ação principal', async () => {
    abrir('/treinos/14/exercicios/42/video', { 'GET /api/treinos/14/': treino(), [VIDEO_ALUNO]: execucao() })

    const registrar = await screen.findByRole('link', { name: 'Registrar feedback' })
    expect(registrar).toHaveAttribute('href', '/treinos/14/exercicios/42/feedback')
    expect(registrar).toHaveClass('treino-botao--principal')
    expect(screen.queryByRole('button', { name: /Notificações/ })).not.toBeInTheDocument()
  })

  it('com feedback, oferece "Editar feedback" no cartão da avaliação', async () => {
    abrir('/treinos/14/exercicios/42/video', {
      'GET /api/treinos/14/': treino({ videoExecucao: video(avaliado) }),
      [VIDEO_ALUNO]: execucao({}, avaliado),
    })

    expect(await screen.findByRole('link', { name: 'Editar feedback' }))
      .toHaveAttribute('href', '/treinos/14/exercicios/42/feedback')
    expect(screen.queryByRole('link', { name: 'Registrar feedback' })).not.toBeInTheDocument()
    expect(screen.getByText('Avaliado por você')).toBeVisible()
  })

  it('com o treino concluído, não oferece registrar nem editar', async () => {
    abrir('/treinos/14/exercicios/42/video', {
      'GET /api/treinos/14/': treino({ videoExecucao: video(avaliado) }),
      [VIDEO_ALUNO]: execucao({ treinoStatus: 'CONCLUIDO' }, avaliado),
    })

    await screen.findByRole('heading', { name: 'Execução de Beatriz Costa' })
    expect(screen.queryByRole('link', { name: /feedback/ })).not.toBeInTheDocument()
  })
})

describe('US45 — registrar feedback', () => {
  it('CA02: texto vazio ou só com espaços é barrado sem chamar a API', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: execucao() })
    await screen.findByRole('heading', { name: 'Avaliar execução' })

    await pessoa.type(campoFeedback(), '   ')
    await pessoa.click(screen.getByRole('button', { name: 'Publicar feedback' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Escreva um feedback antes de salvar.')
    expect(campoFeedback()).toHaveAttribute('aria-invalid', 'true')
    expect(enviadosPara(fetch, `POST ${FEEDBACK}`)).toHaveLength(0)
  })

  it('publica texto e avaliação e destaca "Voltar ao treino" como próximo passo', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', {
      [VIDEO_ALUNO]: execucao(),
      [`POST ${FEEDBACK}`]: { status: 201, corpo: { ...feedbackLucas, texto: TEXTO, exercicioStatus: 'CORRIGIR' } },
    })
    await screen.findByRole('heading', { name: 'Avaliar execução' })
    expect(screen.getByLabelText('Vídeo da execução: Drible alternado'))
      .toHaveAttribute('src', 'https://storage.exemplo/v.mp4?token=1')

    await pessoa.type(campoFeedback(), TEXTO)
    const corrigir = screen.getByRole('button', { name: /Corrigir \/ Refazer/ })
    await pessoa.click(corrigir)
    expect(corrigir).toHaveAttribute('aria-pressed', 'true')
    await pessoa.click(screen.getByRole('button', { name: 'Publicar feedback' }))

    const titulo = await screen.findByRole('heading', { name: 'Feedback publicado' })
    await waitFor(() => expect(titulo).toHaveFocus())
    expect(enviadosPara(fetch, `POST ${FEEDBACK}`)).toEqual([{ texto: TEXTO, avaliacao: 'CORRIGIR' }])
    expect(screen.getByText(TEXTO)).toBeVisible()
    expect(screen.getByText('Corrigir / Refazer')).toBeVisible()
    const voltar = screen.getByRole('link', { name: 'Voltar ao treino' })
    expect(voltar).toHaveClass('treino-botao--principal')
    expect(voltar).toHaveAttribute('href', '/treinos/14')
    expect(screen.getByRole('button', { name: 'Editar feedback' })).not.toHaveClass('treino-botao--principal')
  })

  it('a avaliação é opcional e pode ser desmarcada antes de publicar', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', {
      [VIDEO_ALUNO]: execucao(),
      [`POST ${FEEDBACK}`]: { status: 201, corpo: { ...feedbackLucas, texto: TEXTO, exercicioStatus: 'FEITO' } },
    })
    await screen.findByRole('heading', { name: 'Avaliar execução' })

    await pessoa.type(campoFeedback(), TEXTO)
    const concluido = screen.getByRole('button', { name: /Concluído/ })
    await pessoa.click(concluido)
    await pessoa.click(concluido)
    expect(concluido).toHaveAttribute('aria-pressed', 'false')
    await pessoa.click(screen.getByRole('button', { name: 'Publicar feedback' }))

    await screen.findByRole('heading', { name: 'Feedback publicado' })
    expect(enviadosPara(fetch, `POST ${FEEDBACK}`)).toEqual([{ texto: TEXTO }])
    expect(screen.getByText('Sem avaliação do exercício')).toBeVisible()
  })

  it('409: outro registro chegou antes; mostra o motivo, recarrega e mantém o texto digitado', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', {
      [VIDEO_ALUNO]: [execucao(), execucao({}, avaliado)],
      [`POST ${FEEDBACK}`]: {
        status: 409,
        corpo: { detail: 'Este vídeo já foi avaliado. Use a edição para alterar o feedback.', code: 'FEEDBACK_JA_REGISTRADO' },
      },
    })
    await screen.findByRole('heading', { name: 'Avaliar execução' })

    await pessoa.type(campoFeedback(), TEXTO)
    await pessoa.click(screen.getByRole('button', { name: 'Publicar feedback' }))

    expect(await screen.findByRole('heading', { name: 'Editar feedback' })).toBeVisible()
    expect(screen.getByRole('alert')).toHaveTextContent('Este vídeo já foi avaliado.')
    expect(campoFeedback()).toHaveValue(TEXTO)
    expect(fetch.mock.calls.filter(([url]) => url === '/api/treinos/exercicios/42/video-aluno/')).toHaveLength(2)
  })

  it('403 ao carregar: explica que não há permissão', async () => {
    abrir('/treinos/14/exercicios/42/feedback', {
      [VIDEO_ALUNO]: { status: 403, corpo: { detail: 'Sem permissão.', code: 'SEM_PERMISSAO' } },
    })

    expect(await screen.findByText('Você não tem permissão para avaliar este vídeo.')).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Tentar novamente' })).not.toBeInTheDocument()
  })

  it('com o treino concluído, não abre o formulário', async () => {
    abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: execucao({ treinoStatus: 'CONCLUIDO' }) })

    expect(await screen.findByRole('heading', { name: 'Treino concluído' })).toBeVisible()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })
})

describe('US46 — editar feedback', () => {
  const comFeedback = execucao({ exercicioStatus: 'CORRIGIR' }, avaliado)

  it('abre com o texto e a avaliação salvos, sem opção de excluir', async () => {
    abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: comFeedback })

    await screen.findByRole('heading', { name: 'Editar feedback' })
    expect(campoFeedback()).toHaveValue(feedbackLucas.texto)
    expect(screen.getByRole('button', { name: /Corrigir \/ Refazer/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/receberá uma notificação/)).toBeVisible()
    expect(screen.queryByRole('button', { name: /Excluir/ })).not.toBeInTheDocument()
  })

  it('CA04: cancelar volta ao vídeo sem enviar nada', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: comFeedback })
    await screen.findByRole('heading', { name: 'Editar feedback' })

    await pessoa.clear(campoFeedback())
    await pessoa.type(campoFeedback(), 'Texto descartado.')
    await pessoa.click(screen.getByRole('button', { name: 'Cancelar' }))

    await waitFor(() => expect(window.location.pathname).toBe('/treinos/14/exercicios/42/video'))
    expect(enviadosPara(fetch, `PATCH ${FEEDBACK}`)).toHaveLength(0)
  })

  it('CA02: apagar todo o texto bloqueia o envio', async () => {
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: comFeedback })
    await screen.findByRole('heading', { name: 'Editar feedback' })

    await pessoa.clear(campoFeedback())
    await pessoa.click(screen.getByRole('button', { name: 'Salvar alterações' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Escreva um feedback antes de salvar.')
    expect(enviadosPara(fetch, `PATCH ${FEEDBACK}`)).toHaveLength(0)
  })

  it('CA01: salva a edição com PATCH e confirma', async () => {
    const novo = 'Abaixe o quadril antes de mudar de direção.'
    const { fetch, pessoa } = abrir('/treinos/14/exercicios/42/feedback', {
      [VIDEO_ALUNO]: comFeedback,
      [`PATCH ${FEEDBACK}`]: {
        corpo: { ...feedbackLucas, texto: novo, editadoEm: '2026-11-28T10:00:00Z', exercicioStatus: 'CONCLUIDO' },
      },
    })
    await screen.findByRole('heading', { name: 'Editar feedback' })

    await pessoa.clear(campoFeedback())
    await pessoa.type(campoFeedback(), novo)
    await pessoa.click(screen.getByRole('button', { name: /Concluído/ }))
    await pessoa.click(screen.getByRole('button', { name: 'Salvar alterações' }))

    expect(await screen.findByRole('heading', { name: 'Alterações salvas' })).toBeVisible()
    expect(enviadosPara(fetch, `PATCH ${FEEDBACK}`)).toEqual([{ texto: novo, avaliacao: 'CONCLUIDO' }])
    expect(screen.getByText('Concluído')).toBeVisible()
  })

  it('uma avaliação já salva pode ser trocada, mas não desfeita', async () => {
    const { pessoa } = abrir('/treinos/14/exercicios/42/feedback', { [VIDEO_ALUNO]: comFeedback })
    await screen.findByRole('heading', { name: 'Editar feedback' })

    const corrigir = screen.getByRole('button', { name: /Corrigir \/ Refazer/ })
    await pessoa.click(corrigir)

    expect(corrigir).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('US45 — selo do vídeo no exercício, visto pelo treinador', () => {
  it('diz "Aguardando sua avaliação" em vez do nome do próprio treinador', async () => {
    abrir('/treinos/14?exercicio=42', { 'GET /api/treinos/14/': treino({ videoExecucao: video() }) })

    expect(await screen.findByText('Aguardando sua avaliação')).toBeVisible()
    expect(screen.queryByText(/Aguardando a avaliação de/)).not.toBeInTheDocument()
  })
})
