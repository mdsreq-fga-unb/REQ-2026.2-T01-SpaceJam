import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { tokenStorage } from '../src/api/client'
import { simularApi } from './apoio'
import { alunoMe, feedbackLucas, situacao, treino, video } from './us42-apoio'

/**
 * US43 (RF3502) CA01 — Depois do feedback do treinador, "Substituir vídeo" fica inativo (RN10):
 * visível, desabilitado e descrito pelo motivo, nas três telas em que aparece.
 */

const VIDEO_ATUAL = 'GET /api/treinos/exercicios/42/video/'
const avaliado = video({ status: 'AVALIADO', feedbackTreinador: feedbackLucas })

function abrir(caminho: string, rotas: Parameters<typeof simularApi>[0]) {
  tokenStorage.set('token-ficticio')
  const fetch = simularApi({ 'GET /api/auth/me/': alunoMe, ...rotas })
  window.history.replaceState({}, '', caminho)
  render(<App />)
  return { fetch, pessoa: userEvent.setup() }
}

/** O botão travado existe, não responde e explica o porquê; nenhum seletor de arquivo é aberto. */
async function conferirBotaoTravado(
  area: HTMLElement, pessoa: ReturnType<typeof userEvent.setup>, nome: string | RegExp, motivo: RegExp,
) {
  const botao = within(area).getByRole('button', { name: nome })
  expect(botao).toBeVisible()
  expect(botao).toBeDisabled()
  expect(botao).toHaveAccessibleDescription(motivo)
  const abertos = vi.spyOn(HTMLInputElement.prototype, 'click')
  await pessoa.click(botao)
  expect(abertos).not.toHaveBeenCalled()
  expect(screen.queryByTestId(/^seletor-substituir-/)).not.toBeInTheDocument()
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  tokenStorage.clear()
  window.history.replaceState({}, '', '/')
})

describe('US43 CA01 — "Substituir vídeo" inativo depois do feedback', () => {
  it('no exercício do treino: visível, desabilitado e com o motivo', async () => {
    const { pessoa } = abrir('/treinos/14?exercicio=42', {
      'GET /api/treinos/14/': treino({ videoExecucao: avaliado, envioVideo: situacao.avaliado }),
    })
    const cartao = await screen.findByRole('region', { name: 'Vídeo da execução' })
    await conferirBotaoTravado(cartao, pessoa, 'Substituir vídeo', /já deu feedback sobre este vídeo/)
    const feedback = screen.getByRole('region', { name: 'Feedback de Lucas' })
    expect(within(feedback).getByText(feedbackLucas.texto)).toBeVisible()
  })

  it('em Meus vídeos: visível, desabilitado e com o motivo', async () => {
    const { pessoa } = abrir('/treinos/meus-videos', {
      'GET /api/treinos/meus-videos/': {
        corpo: [{
          ...avaliado, exercicioNome: 'Drible alternado', treinoId: 14, treinoNome: 'Treino A',
          atual: true, envio: situacao.avaliado,
        }],
      },
    })
    const cartao = await screen.findByRole('article', { name: 'Drible alternado' })
    await conferirBotaoTravado(cartao, pessoa, 'Substituir vídeo: Drible alternado', /não pode mais ser substituído/)
  })

  it('na tela de assistir (vídeo atual): visível, desabilitado e com o motivo', async () => {
    const { pessoa } = abrir('/treinos/14/exercicios/42/video', {
      'GET /api/treinos/14/': treino({ videoExecucao: avaliado, envioVideo: situacao.avaliado }),
      [VIDEO_ATUAL]: { corpo: { ...avaliado, urlVisualizacao: 'https://storage.exemplo/v.mp4?token=1', validadeSegundos: 600 } },
    })
    await screen.findByLabelText('Vídeo da execução: Drible alternado, tentativa 1')
    await conferirBotaoTravado(document.body, pessoa, 'Substituir vídeo', /já deu feedback sobre este vídeo/)
  })
})

describe('US43 CA01 — o botão só trava quando há feedback', () => {
  it('sem feedback, "Substituir vídeo" continua ativo e abre o seletor', async () => {
    abrir('/treinos/14?exercicio=42', {
      'GET /api/treinos/14/': treino({ videoExecucao: video(), envioVideo: situacao.substituicao }),
    })
    const cartao = await screen.findByRole('region', { name: 'Vídeo da execução' })
    expect(within(cartao).getByRole('button', { name: 'Substituir vídeo' })).toBeEnabled()
    expect(screen.getByTestId('seletor-substituir-42')).toHaveAttribute('type', 'file')
  })

  it('exercício devolvido: só "Enviar nova tentativa", sem "Substituir vídeo"', async () => {
    abrir('/treinos/14?exercicio=42', {
      'GET /api/treinos/14/': treino({ status: 'CORRIGIR', videoExecucao: avaliado, envioVideo: situacao.novaTentativa }),
    })
    const cartao = await screen.findByRole('region', { name: 'Vídeo da execução' })
    expect(within(cartao).getByRole('link', { name: 'Enviar nova tentativa' })).toBeVisible()
    expect(within(cartao).queryByRole('button', { name: 'Substituir vídeo' })).not.toBeInTheDocument()
  })

  it('treino concluído: aviso de bloqueio, sem "Substituir vídeo"', async () => {
    abrir('/treinos/14?exercicio=42', {
      'GET /api/treinos/14/': treino({ videoExecucao: avaliado, envioVideo: situacao.treinoConcluido }),
    })
    const cartao = await screen.findByRole('region', { name: 'Vídeo da execução' })
    expect(within(cartao).getByRole('note')).toHaveTextContent('Treino concluído pelo treinador')
    expect(within(cartao).queryByRole('button', { name: 'Substituir vídeo' })).not.toBeInTheDocument()
  })
})
