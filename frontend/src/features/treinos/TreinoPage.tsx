import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { api, ApiError } from '../../api/client'
import { useAuth } from '../../auth/useAuth'
import { useNotificacoes } from '../notificacoes/contexto'
import { listarNotificacoes, marcarLida, textoNotificacao, type Notificacao } from '../notificacoes/notificacoesApi'
import { caminhoVideo, type SituacaoEnvio, type VideoExecucao } from '../videos/videosApi'
import { DetalheTreino, type ConsultaTreino } from './DetalheTreino'
import type { StatusTreino } from './EstadoTreino'
import type { AlteracaoFeedback, FeedbackAluno } from './FeedbackExercicio'
import type { AlteracaoDificuldade } from '../registros-treino/DificuldadeDoAluno'
import type { NotaDificuldade } from '../registros-treino/RegistroCartoes'
import type { UsuarioTreino } from './TreinoLayout'
import { navegacaoAluno, navegacaoTreinador as navegacaoTreino, origemPerfilAluno } from './navegacao'

type StatusApi = 'EM_ANDAMENTO' | 'FEITO' | 'CORRIGIR_REFAZER' | 'CONCLUIDO'

interface DetalheApi {
  nome: string
  titulo?: string
  alunoId: number
  alunoNome: string
  treinadorNome: string
  statusSlug: StatusTreino
  objetivo?: string
  data?: string | null
  exercicios: {
    id: number
    nome: string
    parametros: string
    resumo?: string
    orientacoes: string
    errosComuns: string
    errosOrientacoes?: { erro: string; orientacao_corretiva: string }[]
    videoTitulo?: string
    videoDescricao?: string
    feedback?: FeedbackAluno | null
    videoExecucao?: VideoExecucao | null
    envioVideo?: SituacaoEnvio
    dificuldade?: { nota: NotaDificuldade } | null
  }[]
}

function useNavegacaoDoTreino() {
  const local = useLocation()
  const navegar = useNavigate()
  const veioDoPerfil = local.state?.origem === origemPerfilAluno.origem
  const avisoVideo = (local.state as { avisoVideo?: string } | null)?.avisoVideo
  const [retorno] = useState(() => ({
    exercicio: Number(new URLSearchParams(local.search).get('exercicio')) || undefined,
    aviso: avisoVideo,
  }))

  useEffect(() => {
    // Consome os dados do vídeo uma vez, preservando a origem do planejamento.
    if (local.search || avisoVideo !== undefined) {
      navegar(local.pathname, { replace: true, state: veioDoPerfil ? origemPerfilAluno : null })
    }
  }, [local.pathname, local.search, avisoVideo, veioDoPerfil, navegar])

  return { ...retorno, veioDoPerfil }
}

/** US48 — Aviso não lido de feedback deste treino, para o destaque "Você tem um feedback". */
function useAvisoFeedback(treinoId: number, aluno: boolean) {
  const notificacoes = useNotificacoes()
  const ativo = aluno && notificacoes !== null
  const [aviso, setAviso] = useState<Notificacao>()

  useEffect(() => {
    if (!ativo) return
    const controle = new AbortController()
    listarNotificacoes(controle.signal).then(({ itens }) => {
      if (!controle.signal.aborted) setAviso(itens.find(item => !item.lida && item.treinoId === treinoId))
    }).catch(() => undefined) // sem o destaque, o sino continua avisando
    return () => controle.abort()
  }, [ativo, treinoId])

  return aviso && notificacoes ? {
    aviso,
    marcarComoLido: () => {
      notificacoes.descontar()
      void marcarLida(aviso.id).catch(() => undefined).finally(notificacoes.atualizar)
    },
  } : undefined
}

const dataCurta = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' })

function dadosDoTreino(detalhe: DetalheApi): ConsultaTreino {
  const { statusSlug, data, ...dados } = detalhe
  return {
    ...dados,
    estado: 'disponivel',
    status: statusSlug,
    data: data ? dataCurta.format(new Date(data + 'T00:00:00Z')) : undefined,
  }
}

function TelaTreino({ usuario, id }: { usuario: UsuarioTreino; id: number }) {
  const [consulta, setConsulta] = useState<ConsultaTreino>({ estado: 'carregando' })
  const [tentativa, setTentativa] = useState(0)
  const requisicao = useRef<AbortController>(null)
  const navegar = useNavigate()
  const { exercicio, aviso, veioDoPerfil } = useNavegacaoDoTreino()
  const rota = '/treinos/' + id + '/'

  useEffect(() => {
    const controle = new AbortController()
    const { signal } = controle
    requisicao.current = controle
    api<DetalheApi>(rota, { signal }).then(detalhe => {
      if (!signal.aborted) setConsulta(dadosDoTreino(detalhe))
    }).catch((erro: unknown) => {
      if (signal.aborted) return
      const status = erro instanceof ApiError ? erro.status : undefined
      if (status === 403) {
        setConsulta({ estado: 'erro', mensagem: 'Você não tem permissão para consultar este treino.' })
      } else if (status === 404) {
        setConsulta({ estado: 'erro', mensagem: 'Treino não encontrado.' })
      } else if (status === 401) {
        setConsulta({ estado: 'erro', mensagem: 'Sua sessão expirou. Entre novamente para consultar o treino.' })
      } else {
        setConsulta({
          estado: 'erro',
          tentarNovamente: () => {
            setConsulta({ estado: 'carregando' })
            setTentativa(valor => valor + 1)
          },
        })
      }
    })
    return () => controle.abort()
  }, [rota, tentativa])

  async function atualizarAposConflito(erro: unknown, signal?: AbortSignal) {
    if (!(erro instanceof ApiError) || erro.status !== 409 || signal?.aborted) return

    const detalhe = await api<DetalheApi>(rota, { signal }).catch(() => null)
    if (detalhe && !signal?.aborted) setConsulta(dadosDoTreino(detalhe))
  }

  async function enviarStatus(acao: 'feito' | 'concluir', status: StatusApi) {
    const signal = requisicao.current?.signal
    try {
      const resposta = await api<Pick<DetalheApi, 'statusSlug'>>(rota + acao + '/', {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        signal,
      })
      if (!signal?.aborted) {
        setConsulta(atual => atual.estado === 'disponivel' ? { ...atual, status: resposta.statusSlug } : atual)
      }
    } catch (erro) {
      await atualizarAposConflito(erro, signal)
      throw erro
    }
  }

  async function salvarFeedback(itemId: number, { tipo, texto }: AlteracaoFeedback) {
    const signal = requisicao.current?.signal
    try {
      const feedback = await api<FeedbackAluno>('/treinos/exercicios/' + itemId + '/feedback-aluno/', {
        method: tipo === 'registrar' ? 'POST' : 'PATCH',
        body: JSON.stringify({ texto }),
        signal,
      })
      if (!signal?.aborted) {
        setConsulta(atual => atual.estado === 'disponivel' ? {
          ...atual,
          exercicios: atual.exercicios.map(item => item.id === itemId ? { ...item, feedback } : item),
        } : atual)
      }
    } catch (erro) {
      await atualizarAposConflito(erro, signal)
      throw erro
    }
  }

  async function salvarDificuldade(itemId: number, { operacao, nota }: AlteracaoDificuldade) {
    const signal = requisicao.current?.signal
    try {
      const dificuldade = await api<{ nota: NotaDificuldade }>('/treinos/exercicios/' + itemId + '/dificuldade/', {
        method: operacao === 'registrar' ? 'POST' : 'PATCH',
        body: JSON.stringify({ nota }),
        signal,
      })
      if (!signal?.aborted) {
        setConsulta(atual => atual.estado === 'disponivel' ? {
          ...atual,
          exercicios: atual.exercicios.map(item => item.id === itemId ? { ...item, dificuldade } : item),
        } : atual)
      }
      return dificuldade.nota
    } catch (erro) {
      await atualizarAposConflito(erro, signal)
      throw erro
    }
  }

  const aluno = usuario.papel === 'ALUNO'
  const feedbackNovo = useAvisoFeedback(id, aluno)
  const consultaComAviso = feedbackNovo && consulta.estado === 'disponivel'
    ? { ...consulta, avisoFeedback: textoNotificacao(feedbackNovo.aviso) }
    : consulta
  return <DetalheTreino usuario={usuario} consulta={consultaComAviso} navegacao={aluno ? navegacaoAluno : navegacaoTreino}
    onMarcarFeito={aluno ? () => enviarStatus('feito', 'FEITO') : undefined}
    onDesfazerFeito={aluno ? () => enviarStatus('feito', 'EM_ANDAMENTO') : undefined}
    onDevolver={!aluno ? () => enviarStatus('concluir', 'CORRIGIR_REFAZER') : undefined}
    onConcluir={!aluno ? () => enviarStatus('concluir', 'CONCLUIDO') : undefined}
    onVoltarPlanejamento={aluno ? () => navegar('/treinos')
      : consulta.estado === 'disponivel'
        ? () => navegar('/treinador/alunos/' + consulta.alunoId + '/planejamento', {
          state: veioDoPerfil ? origemPerfilAluno : undefined,
        })
        : undefined}
    onSalvarFeedback={aluno ? salvarFeedback : undefined}
    onSalvarDificuldade={aluno ? salvarDificuldade : undefined}
    onVerFeedback={feedbackNovo && (() => {
      feedbackNovo.marcarComoLido()
      navegar(caminhoVideo(feedbackNovo.aviso.treinoId, feedbackNovo.aviso.exercicioId))
    })}
    treinoId={id} exercicioInicial={exercicio} avisoVideo={aviso}
  />
}

export function TreinoPage() {
  const { usuario } = useAuth()
  const { treinoId } = useParams()
  if (!usuario) return null

  const id = Number(treinoId)
  if (!treinoId || !/^\d+$/.test(treinoId) || !Number.isSafeInteger(id) || id < 1) {
    return <DetalheTreino usuario={usuario} navegacao={usuario.papel === 'ALUNO' ? navegacaoAluno : navegacaoTreino}
      consulta={{ estado: 'erro', mensagem: 'Treino não encontrado.' }} />
  }
  return <TelaTreino key={usuario.id + ':' + id} usuario={usuario} id={id} />
}
