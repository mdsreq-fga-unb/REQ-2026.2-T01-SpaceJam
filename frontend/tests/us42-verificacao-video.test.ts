import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../src/api/client'
import {
  AVISO_DURACAO_NAO_VERIFICADA, LIMITE_BYTES, formatarDuracao, formatarTamanho, lerDuracao, lerDuracaoPeloPlayer,
  verificarVideo,
} from '../src/features/videos/verificacaoVideo'
import { FalhaArmazenamento, FalhaConexao, classificarErro } from '../src/features/videos/videosApi'
import { arquivoMp4, arquivoSemAcesso, arquivoSemCabecalho, bytesMp4 } from './us42-apoio'

describe('US42 — duração lida no cabeçalho do vídeo (RNF13)', () => {
  it.each([
    ['moov no início', {}],
    ['moov no fim (depois do mdat)', { moovNoFim: true }],
    ['mvhd versão 1', { versao: 1 as const }],
    ['MP4 fragmentado (mvex/mehd)', { fragmentado: true }],
  ])('lê a duração com %s', async (_, opcoes) => {
    expect(await lerDuracao(new Blob([bytesMp4(42.5, opcoes)]))).toBeCloseTo(42.5)
  })

  it('recusa um arquivo que não tem a estrutura MP4/MOV (ex.: .avi renomeado)', async () => {
    await expect(lerDuracao(new Blob([new TextEncoder().encode('RIFF....AVI LIST')]))).rejects.toThrow()
  })

  it('recusa um arquivo truncado', async () => {
    await expect(lerDuracao(new Blob([bytesMp4(10, { moovNoFim: true }).slice(0, -12)]))).rejects.toThrow()
  })
})

describe('US42 — verificação local antes de qualquer envio (RN09, RNF06, RNF15)', () => {
  it('aceita .mp4 de até 60 s e 50 MB e devolve tipo e duração para o servidor', async () => {
    const resultado = await verificarVideo(arquivoMp4('execucao.mp4', 42))
    expect(resultado).toMatchObject({ ok: true, tipo: 'video/mp4' })
    expect(resultado.ok && resultado.duracaoSegundos).toBeCloseTo(42)
  })

  it('usa a extensão quando o navegador não informa o tipo do .mov', async () => {
    expect(await verificarVideo(arquivoMp4('iphone.mov', 35, ''))).toMatchObject({ ok: true, tipo: 'video/quicktime' })
  })

  it('diz qual regra falhou e o valor encontrado (H9)', async () => {
    const resultado = await verificarVideo(arquivoMp4('quadra.mp4', 72))
    expect(resultado.ok).toBe(false)
    if (resultado.ok) return
    expect(resultado.motivo).toBe('O vídeo tem 1min12s, acima do limite de 60 segundos.')
    expect(resultado.regras).toEqual([
      expect.objectContaining({ regra: 'formato', ok: true, valor: 'MP4' }),
      expect.objectContaining({ regra: 'duracao', ok: false, valor: '1min12s' }),
      expect.objectContaining({ regra: 'tamanho', ok: true }),
    ])
  })

  it('recusa acima de 50 MB', async () => {
    const resultado = await verificarVideo(arquivoMp4('jogada_4k.mp4', 48, 'video/mp4', LIMITE_BYTES + 1))
    expect(resultado).toMatchObject({ ok: false, motivo: expect.stringContaining('acima do limite de 50 MB') })
  })

  it('recusa formato não aceito sem tentar ler o arquivo', async () => {
    const resultado = await verificarVideo(new File(['x'], 'aquecimento.avi', { type: 'video/x-msvideo' }))
    expect(resultado).toMatchObject({ ok: false, motivo: 'O formato do arquivo não é aceito.' })
    expect(!resultado.ok && resultado.regras[0]).toMatchObject({ ok: false, valor: 'AVI' })
  })

  it('lê a duração de MP4 com caixa extra depois do ftyp (vídeo repassado pelo WhatsApp)', async () => {
    const arquivo = new File([bytesMp4(26, { caixaExtra: 'beam' })], 'whatsapp.mp4', { type: 'video/mp4' })
    const resultado = await verificarVideo(arquivo, { lerPeloPlayer: vi.fn() })
    expect(resultado.ok && resultado.duracaoSegundos).toBeCloseTo(26)
  })
})

describe('US42 — duração pelo player quando o cabeçalho falha', () => {
  it('usa a duração do player se o cabeçalho não puder ser lido', async () => {
    const lerPeloPlayer = vi.fn().mockResolvedValue(30.5)
    const resultado = await verificarVideo(arquivoSemCabecalho(), { lerPeloPlayer })
    expect(resultado).toMatchObject({ ok: true, duracaoSegundos: 30.5 })
    expect(resultado.ok && resultado.aviso).toBeFalsy()
    expect(lerPeloPlayer).toHaveBeenCalledOnce()
  })

  it('bloqueia pela duração do player acima de 60 s', async () => {
    const resultado = await verificarVideo(arquivoSemCabecalho(), { lerPeloPlayer: vi.fn().mockResolvedValue(75) })
    expect(resultado).toMatchObject({ ok: false, motivo: expect.stringContaining('acima do limite de 60 segundos') })
  })

  it('não bloqueia quando nem o cabeçalho nem o player leem a duração: segue com aviso', async () => {
    const resultado = await verificarVideo(arquivoSemCabecalho(), {
      lerPeloPlayer: vi.fn().mockRejectedValue(new Error('sem player')),
    })
    expect(resultado).toMatchObject({ ok: true, duracaoSegundos: null, aviso: AVISO_DURACAO_NAO_VERIFICADA })
    expect(resultado.regras[1]).toMatchObject({ regra: 'duracao', ok: true, valor: 'conferida no envio' })
  })

  it('sem duração, formato e tamanho continuam bloqueando', async () => {
    const semPlayer = { lerPeloPlayer: vi.fn().mockRejectedValue(new Error('sem player')) }
    const grande = arquivoSemCabecalho()
    Object.defineProperty(grande, 'size', { value: LIMITE_BYTES + 1 })
    expect(await verificarVideo(grande, semPlayer)).toMatchObject({ ok: false, motivo: expect.stringContaining('50 MB') })
    expect(await verificarVideo(new File(['x'], 'clipe.avi', { type: 'video/x-msvideo' }), semPlayer))
      .toMatchObject({ ok: false, motivo: 'O formato do arquivo não é aceito.' })
  })

  it.each([
    ['tipo genérico (application/octet-stream) com .mp4', new File([bytesMp4(20)], 'VID_0001.mp4', { type: 'application/octet-stream' }), 'video/mp4'],
    ['tipo vazio com extensão maiúscula', new File([bytesMp4(20)], 'VID_0001.MP4', { type: '' }), 'video/mp4'],
    ['nome sem extensão com tipo de vídeo', new File([bytesMp4(20)], 'PXL_20261128_123456', { type: 'video/mp4' }), 'video/mp4'],
    ['.MOV sem tipo', new File([bytesMp4(20)], 'IMG_0001.MOV', { type: '' }), 'video/quicktime'],
  ])('aceita vídeo do seletor do Android com %s', async (_, arquivo, tipo) => {
    const resultado = await verificarVideo(arquivo, { lerPeloPlayer: vi.fn() })
    expect(resultado).toMatchObject({ ok: true, tipo })
    expect(resultado.regras[0]).toMatchObject({ regra: 'formato', ok: true })
  })

  it.each([
    ['sem extensão e sem tipo', new File([bytesMp4(20)], 'video_123', { type: '' })],
    ['sem extensão e tipo genérico', new File([bytesMp4(20)], 'video_123', { type: 'application/octet-stream' })],
    ['extensão errada mesmo com tipo de vídeo', new File([bytesMp4(20)], 'clipe.avi', { type: 'video/mp4' })],
  ])('continua recusando o formato %s', async (_, arquivo) => {
    expect(await verificarVideo(arquivo, { lerPeloPlayer: vi.fn() }))
      .toMatchObject({ ok: false, motivo: 'O formato do arquivo não é aceito.' })
  })

  it('vídeo vazio (0 bytes, só na nuvem) explica o motivo em vez de dizer "acima do limite"', async () => {
    const lerPeloPlayer = vi.fn()
    const resultado = await verificarVideo(new File([], 'VID_nuvem.mp4', { type: 'video/mp4' }), { lerPeloPlayer })
    expect(resultado).toMatchObject({
      ok: false, motivo: 'O vídeo veio vazio do aparelho.', dica: expect.stringContaining('Baixe o vídeo para o celular'),
    })
    expect(!resultado.ok && resultado.motivo).not.toContain('acima do limite')
    expect(lerPeloPlayer).not.toHaveBeenCalled()
  })

  it('se o cabeçalho for negado pelo aparelho, ainda tenta o player antes de desistir', async () => {
    const resultado = await verificarVideo(arquivoSemAcesso(), { lerPeloPlayer: vi.fn().mockResolvedValue(30) })
    expect(resultado).toMatchObject({ ok: true, duracaoSegundos: 30 })
  })

  it('quando nada lê o arquivo (NotReadableError e player), explica e indica outro caminho', async () => {
    const resultado = await verificarVideo(arquivoSemAcesso(), { lerPeloPlayer: vi.fn().mockRejectedValue(new Error('x')) })
    expect(resultado).toMatchObject({
      ok: false,
      motivo: 'Não foi possível acessar o arquivo no aparelho.',
      dica: expect.stringContaining('Google Fotos'),
    })
    expect(!resultado.ok && resultado.dica).toContain('Gravar agora')
  })

  it('o player padrão desiste na hora num navegador sem player de vídeo', async () => {
    await expect(lerDuracaoPeloPlayer(arquivoSemCabecalho())).rejects.toThrow('Sem player de vídeo.')
  })

  it('formata duração e tamanho em pt-BR', () => {
    expect(formatarDuracao(42.4)).toBe('42 s')
    expect(formatarDuracao(60)).toBe('1min')
    expect(formatarDuracao(72)).toBe('1min12s')
    expect(formatarTamanho(28.5 * 1024 * 1024)).toBe('28,5 MB')
  })
})

describe('US42 — erros padronizados {detail, code} viram a tela certa', () => {
  const erroApi = (status: number, code?: string, detail = 'Mensagem do servidor.') =>
    new ApiError(status, detail, { detail: [detail] }, code)

  it.each([
    [erroApi(409, 'VIDEO_AVALIADO'), { tipo: 'bloqueado', mensagem: 'Mensagem do servidor.' }],
    [erroApi(409, 'TREINO_CONCLUIDO'), { tipo: 'bloqueado' }],
    [erroApi(400, 'ARQUIVO_INVALIDO'), { tipo: 'arquivo' }],
    [erroApi(401, 'NAO_AUTENTICADO'), { tipo: 'sessao' }],
    [erroApi(503, 'ARMAZENAMENTO_INDISPONIVEL'), { tipo: 'geral', mensagem: 'Mensagem do servidor.' }],
    [erroApi(400, 'COMPROVANTE_INVALIDO'), { tipo: 'geral' }],
    [erroApi(500, undefined, 'Erro 500'), { tipo: 'geral', mensagem: expect.stringContaining('servidor não respondeu') }],
    [new FalhaConexao(), { tipo: 'conexao' }],
    [new TypeError('Failed to fetch'), { tipo: 'conexao' }],
    [new FalhaArmazenamento(413), { tipo: 'arquivo' }],
    [new FalhaArmazenamento(500), { tipo: 'geral' }],
  ])('%s', (erro, esperado) => {
    expect(classificarErro(erro)).toMatchObject(esperado)
  })
})
