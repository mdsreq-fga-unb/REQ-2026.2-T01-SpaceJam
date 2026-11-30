import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { tokenStorage } from '../src/api/client'
import type { Usuario } from '../src/types/usuario'

const treinador: Usuario = {
  id: 1,
  apelido: 'lucas',
  first_name: 'Lucas',
  last_name: 'Treinador',
  email: 'lucas@example.invalid',
  telefone: '',
  papel: 'TREINADOR',
  termos_pendentes: false,
}

function abrirComTreinador(rota: string, responder?: (url: string) => Response | undefined) {
  tokenStorage.set('token-teste')
  const buscar = vi.fn(async (url: string) => {
    const resposta = responder?.(url)
    if (resposta) return resposta
    if (url.endsWith('/api/alunos-acompanhados/')) {
      return Response.json({ alunos: [], codigo_convite: null })
    }
    return Response.json(treinador)
  })
  vi.stubGlobal('fetch', buscar)
  window.history.replaceState({}, '', rota)
  render(<App />)
  return buscar
}

afterEach(() => {
  vi.unstubAllGlobals()
  window.history.replaceState({}, '', '/')
})

describe('Integração de navegação do treinador', () => {
  it('o treinador navega da conta para a lista e abre o perfil pelo ID retornado', async () => {
    const requisicoes = abrirComTreinador('/', (url) => {
      if (url.endsWith('/api/alunos-acompanhados/')) {
        return Response.json({
          alunos: [{ id: 21, first_name: 'Beatriz', last_name: 'Costa', apelido: 'bia' }],
          codigo_convite: 'TRN-ABC123',
        })
      }
      if (url.endsWith('/api/contas/alunos/21/')) {
        return Response.json({
          id: 21, first_name: 'Beatriz', last_name: 'Costa', apelido: 'bia',
          email: 'bia@example.invalid', objetivos: 'Melhorar o arremesso',
        })
      }
      if (url.endsWith('/api/treinos/alunos/21/planejamento-vigente/')) {
        return Response.json({
          aluno: { id: 21, nome: 'Beatriz Costa' },
          planejamento: { id: 5, nome: 'Controle de bola', criado_em: '2026-11-26T12:00:00Z', treinos: [] },
        })
      }
    })
    const botao = await screen.findByRole('button', { name: 'Consultar alunos' })
    fireEvent.click(botao)
    await waitFor(() => expect(window.location.pathname).toBe('/treinador/alunos'))
    expect(await screen.findByRole('heading', { name: 'Seus alunos' })).toBeTruthy()
    const perfil = await screen.findByRole('link', { name: 'Ver perfil de Beatriz Costa' })
    expect(screen.getByText('TRN-ABC123')).toBeTruthy()
    fireEvent.click(perfil)
    expect(await screen.findByRole('heading', { name: 'Beatriz Costa' })).toBeTruthy()
    expect(window.location.pathname).toBe('/treinador/alunos/21')
    expect(await screen.findByText('Controle de bola')).toBeTruthy()
    const rotas = requisicoes.mock.calls.map(([url]) => url)
    expect(rotas).toEqual([
      '/api/auth/me/',
      '/api/alunos-acompanhados/',
      '/api/contas/alunos/21/',
      '/api/treinos/alunos/21/planejamento-vigente/',
    ])
  })

  it('abre o planejamento do aluno e volta ao perfil de origem (US27)', async () => {
    abrirComTreinador('/treinador/alunos/21', (url) => {
      if (url.endsWith('/api/contas/alunos/21/')) {
        return Response.json({
          id: 21, first_name: 'Beatriz', last_name: 'Costa', apelido: 'bia',
          email: 'bia@example.invalid', objetivos: 'Melhorar o arremesso',
        })
      }
      if (url.endsWith('/api/treinos/alunos/21/planejamento-vigente/')) {
        return Response.json({ aluno: { id: 21, nome: 'Beatriz Costa' }, planejamento: null })
      }
    })
    expect(await screen.findByText('Nenhum planejamento vigente')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Ver planejamento' }))
    await waitFor(() => expect(window.location.pathname).toBe('/treinador/alunos/21/planejamento'))
    expect(await screen.findByRole('heading', { name: 'Nenhum planejamento vigente' })).toBeTruthy()
    fireEvent.click(screen.getByRole('link', { name: 'Voltar ao perfil do aluno' }))
    expect(await screen.findByRole('heading', { name: 'Beatriz Costa' })).toBeVisible()
    expect(window.location.pathname).toBe('/treinador/alunos/21')
  })

  it.each([
    ['/treinador/alunos/21', 'Voltar ao perfil do aluno', '/treinador/alunos/21'],
    ['/treinador/alunos/21/planejamento', 'Voltar aos planejamentos', '/treinador/planejamentos'],
  ])('preserva a origem %s ao consultar um treino e voltar', async (rota, rotulo, destino) => {
    abrirComTreinador(rota, (url) => {
      if (url.endsWith('/api/contas/alunos/21/')) {
        return Response.json({ id: 21, first_name: 'Beatriz', last_name: 'Costa', apelido: 'bia' })
      }
      if (url.endsWith('/api/treinos/alunos/21/planejamento-vigente/')) {
        return Response.json({
          aluno: { id: 21, nome: 'Beatriz Costa' },
          planejamento: { id: 5, nome: 'Controle de bola', treinos: [{ id: 4, nome: 'Treino A', status: 'FEITO', total_exercicios: 0 }] },
        })
      }
      if (url.endsWith('/api/treinos/4/')) {
        return Response.json({ nome: 'Treino A', alunoId: 21, alunoNome: 'Beatriz Costa', statusSlug: 'feito', exercicios: [] })
      }
    })

    if (rota === '/treinador/alunos/21') {
      await screen.findByText('Controle de bola')
      fireEvent.click(await screen.findByRole('button', { name: 'Ver planejamento' }))
    }
    fireEvent.click(await screen.findByRole('link', { name: 'Consultar treino Treino A' }))
    fireEvent.click(await screen.findByRole('button', { name: 'Voltar ao planejamento' }))
    expect(await screen.findByRole('link', { name: rotulo })).toHaveAttribute('href', destino)
  })

  it('mantém Alunos como seção ativa na lista e no detalhe do histórico do aluno', async () => {
    const treino = { id: 7, nome: 'Treino concluído', alunoId: 21, status: 'CONCLUIDO', statusLabel: 'Concluído', quantidadeExercicios: 0 }
    abrirComTreinador('/treinador/alunos/21/historico', (url) => {
      if (url.includes('/api/treinos/alunos/21/historico/')) {
        return Response.json({ results: [treino], aluno: { id: 21, nome: 'Beatriz Costa' } })
      }
      if (url.endsWith('/api/treinos/7/')) return Response.json({ ...treino, exercicios: [] })
    })

    const menu = await screen.findByRole('navigation', { name: 'Seções do treinador' })
    expect(within(menu).getByRole('link', { name: 'Alunos', current: 'page' })).toBeVisible()
    fireEvent.click(await screen.findByRole('link', { name: 'Consultar Treino concluído' }))
    expect(await screen.findByRole('heading', { name: 'Treino concluído' })).toBeVisible()
    expect(within(menu).getByRole('link', { name: 'Alunos', current: 'page' })).toBeVisible()
  })

  it('o treinador volta do perfil demonstrativo para a lista real', async () => {
    const requisicoes = abrirComTreinador('/treinador/alunos/previa')
    expect(await screen.findByRole('heading', { name: 'Beatriz Costa' })).toBeTruthy()
    const voltar = screen.getByRole('button', { name: 'Voltar aos alunos' })
    fireEvent.click(voltar)
    await waitFor(() => expect(window.location.pathname).toBe('/treinador/alunos'))
    expect(await screen.findByRole('heading', { name: 'Seus alunos' })).toBeTruthy()
    expect(await screen.findByRole('heading', { name: 'Nenhum aluno vinculado' })).toBeTruthy()
    expect(requisicoes.mock.calls.map(([url]) => url)).toEqual(['/api/auth/me/', '/api/alunos-acompanhados/'])
  })

  it('distingue falha da API de uma carteira vazia', async () => {
    abrirComTreinador('/treinador/alunos', (url) => {
      if (url.endsWith('/api/alunos-acompanhados/')) {
        return Response.json({ detail: 'Serviço indisponível' }, { status: 503 })
      }
    })
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível consultar os alunos')
    expect(screen.queryByRole('heading', { name: 'Nenhum aluno vinculado' })).toBeNull()
  })

  it.each(['Menu do treinador', 'Seções do treinador'])('abre a biblioteca a partir de %s', async (menu) => {
    abrirComTreinador('/treinador/alunos', (url) => {
      if (url.endsWith('/api/exercicios/')) return Response.json([])
    })
    const navegacao = await screen.findByRole('navigation', { name: menu })
    fireEvent.click(within(navegacao).getByRole('link', { name: 'Biblioteca' }))
    expect(await screen.findByRole('heading', { name: 'Biblioteca de exercícios' })).toBeTruthy()
    expect(window.location.pathname).toBe('/exercicios')
    fireEvent.click(screen.getByRole('link', { name: 'Alunos' }))
    expect(await screen.findByRole('heading', { name: 'Seus alunos' })).toBeTruthy()
  })

  it('mostra o erro ao abrir o endereço de um exercício inexistente', async () => {
    abrirComTreinador('/exercicios/999', (url) => {
      if (url.endsWith('/api/exercicios/999/')) {
        return Response.json({ detail: 'Exercício não encontrado.' }, { status: 404 })
      }
      if (url.endsWith('/api/exercicios/')) return Response.json([])
    })
    expect((await screen.findByRole('alert')).textContent).toBe('Exercício não encontrado.')
    expect(window.location.pathname).toBe('/exercicios/999')
  })
})
