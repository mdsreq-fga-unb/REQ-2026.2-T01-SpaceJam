import { screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LINK_TERMO_CONSENTIMENTO_MENOR } from '../src/features/termos/documentosLegais'
import { abrir, enviadosPara, preencherCadastro, simularApi } from './apoio'

const CADASTRO = 'POST /api/auth/cadastro/aluno/'
const contaCriada = {
  corpo: { id: 9, apelido: 'aluno', papel: 'ALUNO', codigo_convite: null, termos_pendentes: false },
  status: 201,
}
const caixaResponsavel = () => screen.queryByRole('checkbox', { name: /responsável legal já assinou/i })

function nascimentoComIdade(anos: number) {
  const data = new Date()
  data.setFullYear(data.getFullYear() - anos)
  return data.toISOString().slice(0, 10)
}

afterEach(() => {
  vi.unstubAllGlobals()
  window.history.replaceState({}, '', '/')
})

describe('RN16 — cadastro de aluno menor de 18 anos com Termo de Consentimento do responsável', () => {
  it('maior de idade não vê a caixa do responsável e cadastra normalmente', async () => {
    const requisicoes = simularApi({ [CADASTRO]: contaCriada })
    const pessoa = abrir('/cadastro/aluno')
    await preencherCadastro(pessoa, 'aluno', nascimentoComIdade(20))

    expect(caixaResponsavel()).toBeNull()
    await pessoa.click(screen.getByRole('checkbox', { name: /aceito/i }))
    await pessoa.click(screen.getByRole('button', { name: 'Cadastre-se', exact: true }))

    expect(await screen.findByRole('heading', { name: 'Sua conta foi criada' })).toBeTruthy()
    expect(enviadosPara(requisicoes, CADASTRO)[0]).toMatchObject({ consentimento_responsavel: false })
  })

  it('menor de idade vê a caixa obrigatória com o link do modelo do termo', async () => {
    simularApi()
    const pessoa = abrir('/cadastro/aluno')
    await preencherCadastro(pessoa, 'aluno', nascimentoComIdade(15))

    expect(caixaResponsavel()).toBeTruthy()
    const link = screen.getByRole('link', { name: /modelo do Termo de Consentimento/i })
    expect(link.getAttribute('href')).toBe(LINK_TERMO_CONSENTIMENTO_MENOR)
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('menor de idade sem marcar a caixa não envia o cadastro e vê a validação', async () => {
    const requisicoes = simularApi({ [CADASTRO]: contaCriada })
    const pessoa = abrir('/cadastro/aluno')
    await preencherCadastro(pessoa, 'aluno', nascimentoComIdade(15))
    await pessoa.click(screen.getByRole('checkbox', { name: /aceito/i }))

    await pessoa.click(screen.getByRole('button', { name: 'Cadastre-se', exact: true }))

    expect(await screen.findByText(/Confirme que o seu responsável legal já assinou/i)).toBeTruthy()
    expect(caixaResponsavel()?.getAttribute('aria-invalid')).toBe('true')
    expect(enviadosPara(requisicoes, CADASTRO)).toEqual([])
  })

  it('menor de idade com a caixa marcada envia a confirmação e cadastra', async () => {
    const requisicoes = simularApi({ [CADASTRO]: contaCriada })
    const pessoa = abrir('/cadastro/aluno')
    await preencherCadastro(pessoa, 'aluno', nascimentoComIdade(15))
    await pessoa.click(caixaResponsavel()!)
    await pessoa.click(screen.getByRole('checkbox', { name: /aceito/i }))

    await pessoa.click(screen.getByRole('button', { name: 'Cadastre-se', exact: true }))

    expect(await screen.findByRole('heading', { name: 'Sua conta foi criada' })).toBeTruthy()
    expect(enviadosPara(requisicoes, CADASTRO)[0]).toMatchObject({ consentimento_responsavel: true })
  })

  it('mostra na caixa o erro do servidor quando ele exige a confirmação', async () => {
    simularApi({
      [CADASTRO]: { status: 400, corpo: { consentimento_responsavel: ['Para menores de 18 anos, confirme o termo.'] } },
    })
    const pessoa = abrir('/cadastro/aluno')
    await preencherCadastro(pessoa, 'aluno', nascimentoComIdade(15))
    await pessoa.click(caixaResponsavel()!)
    await pessoa.click(screen.getByRole('checkbox', { name: /aceito/i }))

    await pessoa.click(screen.getByRole('button', { name: 'Cadastre-se', exact: true }))

    expect(await screen.findByText('Para menores de 18 anos, confirme o termo.')).toBeTruthy()
  })
})
