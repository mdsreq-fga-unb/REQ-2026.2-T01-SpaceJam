import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import { ApiError } from '../../api/client'
import { useAuth } from '../../auth/useAuth'
import { escala } from '../registros-treino/RegistroCartoes'
import { TituloTreino, TreinoLayout } from '../treinos/TreinoLayout'
import { navegacaoAluno, navegacaoTreinador } from '../treinos/navegacao'
import { formatarDuracao, formatarTamanho } from './verificacaoVideo'
import {
  caminhoEnvio, caminhoExercicio, caminhoFeedback, caminhoMeusVideos, caminhoVideo, consultarExercicioComVideo, consultarVideo,
  consultarVideoDoAluno, formatarDataHora, formatarDiaMes, idValido, quemAvalia, rotuloDoModo, textoDoBloqueio,
  textoDoStatus,
  type ExercicioComVideo, type FeedbackDoAluno, type VideoParaAssistir,
} from './videosApi'
import { BotaoSubstituirVideo } from './BotaoSubstituirVideo'
import { PlayerVideo } from './PlayerVideo'
import './Videos.css'
import './AssistirVideo.css'

/** US56 — Só o treinador recebe: nome do aluno e o relato dele sobre o exercício. */
interface DadosAluno {
  nome: string
  feedback: FeedbackDoAluno | null
  /** US45/US46 — com o treino concluído, o feedback não pode mais ser registrado nem editado. */
  treinoConcluido: boolean
}

type Consulta =
  | { estado: 'carregando' }
  | { estado: 'sem-video' }
  | { estado: 'erro'; mensagem: string; tentarNovamente?: () => void }
  | { estado: 'pronto'; contexto: ExercicioComVideo; video: VideoParaAssistir; dadosAluno: DadosAluno | null }

/** O aluno usa a rota do próprio vídeo; o treinador, a rota exclusiva dele (US56, CA04). */
async function buscarVideo(
  aluno: boolean, itemId: number, tentativa?: number, signal?: AbortSignal,
): Promise<{ video: VideoParaAssistir; dadosAluno: DadosAluno | null }> {
  if (aluno) return { video: await consultarVideo(itemId, tentativa, signal), dadosAluno: null }
  const resposta = await consultarVideoDoAluno(itemId, tentativa, signal)
  return {
    video: resposta.video,
    dadosAluno: {
      nome: resposta.alunoNome, feedback: resposta.feedbackAluno, treinoConcluido: resposta.treinoStatus === 'CONCLUIDO',
    },
  }
}

/** Erros em que tentar de novo não adianta. */
function erroDefinitivo(erro: unknown) {
  if (erro instanceof ApiError) {
    if (erro.status === 401) return 'Sua sessão expirou. Entre novamente para assistir ao vídeo.'
    if (erro.status === 403) return 'Você não tem permissão para assistir a este vídeo.'
    if (erro.status === 404) return 'Exercício não encontrado.'
  }
  return null
}

/** US42 CA04 — O vídeo só toca por um link temporário pedido ao servidor (RNF12). */
function TelaVideo({ treinoId, itemId, tentativa, aluno, veioDeMeusVideos }: {
  treinoId: number
  itemId: number
  tentativa?: number
  aluno: boolean
  veioDeMeusVideos: boolean
}) {
  const [consulta, setConsulta] = useState<Consulta>({ estado: 'carregando' })
  const [recarga, setRecarga] = useState(0)
  const titulo = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const controle = new AbortController()
    const { signal } = controle
    Promise.all([
      consultarExercicioComVideo(treinoId, itemId, signal),
      buscarVideo(aluno, itemId, tentativa, signal),
    ]).then(([contexto, { video, dadosAluno }]) => {
      if (!signal.aborted) setConsulta({ estado: 'pronto', contexto, video, dadosAluno })
    }).catch((erro: unknown) => {
      if (signal.aborted) return
      if (erro instanceof ApiError && erro.codigo === 'VIDEO_NAO_ENCONTRADO') {
        setConsulta({ estado: 'sem-video' })
        return
      }
      const definitivo = erroDefinitivo(erro)
      setConsulta(definitivo
        ? { estado: 'erro', mensagem: definitivo }
        : {
            estado: 'erro',
            // 503 do Storage traz a própria mensagem; rede ou 500, a genérica.
            mensagem: erro instanceof ApiError && erro.codigo === 'ARMAZENAMENTO_INDISPONIVEL'
              ? erro.message
              : 'Não foi possível carregar o vídeo. Confira sua conexão e tente novamente.',
            tentarNovamente: () => { setConsulta({ estado: 'carregando' }); setRecarga(valor => valor + 1) },
          })
    })
    return () => controle.abort()
  }, [treinoId, itemId, tentativa, recarga, aluno])

  useEffect(() => {
    if (consulta.estado !== 'carregando') titulo.current?.focus()
  }, [consulta.estado])

  function renovarLink() {
    return buscarVideo(aluno, itemId, tentativa).then(({ video }) => {
      setConsulta(atual => atual.estado === 'pronto' ? { ...atual, video } : atual)
    }).catch(() => {
      setConsulta({
        estado: 'erro', mensagem: 'O vídeo não pôde ser reproduzido. Tente novamente.',
        tentarNovamente: () => { setConsulta({ estado: 'carregando' }); setRecarga(valor => valor + 1) },
      })
    })
  }

  const voltar = (
    <Link className="treino-botao treino-botao--voltar"
      to={veioDeMeusVideos ? caminhoMeusVideos : caminhoExercicio(treinoId, itemId)}>
      {veioDeMeusVideos ? 'Voltar aos meus vídeos' : 'Voltar ao exercício'}
    </Link>
  )

  if (consulta.estado === 'carregando') return <p className="treino-cartao" role="status">Carregando o vídeo…</p>

  if (consulta.estado !== 'pronto') {
    const semVideo = consulta.estado === 'sem-video'
    return (
      <section className="treino-tela video-tela">
        <TituloTreino titulo={semVideo ? 'Nenhum vídeo enviado' : 'Não foi possível concluir'} tituloRef={titulo}
          detalhe={semVideo
            ? (aluno ? 'Envie sua execução a partir do exercício do treino.' : 'O aluno ainda não enviou vídeo deste exercício.')
            : undefined} />
        {voltar}
        {!semVideo && <p className="treino-cartao" role="alert">{consulta.mensagem}</p>}
        {!semVideo && consulta.tentarNovamente && (
          <div className="treino-acoes">
            <button className="treino-botao treino-botao--principal" type="button" onClick={consulta.tentarNovamente}>
              Tentar novamente
            </button>
          </div>
        )}
      </section>
    )
  }

  const { contexto, video, dadosAluno } = consulta
  const { exercicio, treino } = contexto
  const dificuldade = escala.find(item => item.nota === exercicio.dificuldade?.nota)
  const treinador = quemAvalia(treino.treinadorNome)
  const atual = exercicio.videoExecucao
  const ehAtual = !atual || atual.tentativa === video.tentativa
  const envio = exercicio.envioVideo
  const totalTentativas = atual?.tentativa ?? video.tentativa
  const bloqueio = aluno && ehAtual && envio && !envio.permitido && envio.motivo
    ? textoDoBloqueio(envio.motivo, treino.treinadorNome)
    : null
  const enviadoEm = formatarDataHora(video.substituidoEm ?? video.enviadoEm)
  // US45/US46 — o feedback vale para a tentativa atual, enquanto o treino não foi concluído.
  const podeAvaliar = Boolean(dadosAluno && !dadosAluno.treinoConcluido && ehAtual)

  return (
    <section className="treino-tela video-tela">
      {dadosAluno?.nome ? (
        <TituloTreino titulo={`Execução de ${dadosAluno.nome}`} tituloRef={titulo}
          detalhe={`${exercicio.nome} · ${treino.nome} · ${formatarDiaMes(video.substituidoEm ?? video.enviadoEm)}`
            + (totalTentativas > 1 ? ` · Tentativa ${video.tentativa}${ehAtual ? '' : ' (anterior)'}` : '')} />
      ) : (
        <TituloTreino titulo={exercicio.nome} tituloRef={titulo}
          detalhe={`${treino.nome} · Tentativa ${video.tentativa}${ehAtual ? '' : ' (anterior)'} · enviado em ${enviadoEm}`} />
      )}
      {voltar}
      <div className="treino-colunas video-assistir">
        <PlayerVideo video={video} rotulo={`Vídeo da execução: ${exercicio.nome}, tentativa ${video.tentativa}`}
          onRenovarLink={renovarLink}>
          <p className="video-assistir-info">
            {formatarDuracao(video.duracaoSegundos)} · {formatarTamanho(video.tamanhoBytes)} · {video.formato === 'video/quicktime' ? 'MOV' : 'MP4'}
            {video.substituido && ' · vídeo substituído antes da avaliação'}
          </p>
        </PlayerVideo>

        <div className="video-assistir-lateral">
          {dadosAluno && (
            <>
              <section className="treino-cartao" aria-labelledby="video-dificuldade">
                <h2 id="video-dificuldade">Dificuldade registrada</h2>
                <p>{dificuldade ? `${dificuldade.nota} de 5 · ${dificuldade.rotulo}` : 'O aluno não registrou a dificuldade deste exercício.'}</p>
              </section>

              <section className="treino-cartao" aria-labelledby="video-feedback-aluno">
                <h2 id="video-feedback-aluno" className="treino-feedback-titulo">
                  Feedback do aluno
                  {dadosAluno.feedback?.editado && <> · <span>editado</span></>}
                </h2>
                {dadosAluno.feedback
                  ? <p className="treino-feedback-texto">{dadosAluno.feedback.texto}</p>
                  : <p>O aluno ainda não registrou feedback deste exercício.</p>}
              </section>
            </>
          )}

          {(aluno || video.feedbackTreinador) && (
            <section className="treino-cartao" aria-labelledby="video-avaliacao">
              <h2 id="video-avaliacao">Avaliação</h2>
              <span className="video-status" data-status={video.status}>{textoDoStatus(video.status, treino.treinadorNome, !aluno)}</span>
              {video.feedbackTreinador ? (
                <>
                  <p className="treino-feedback-texto video-feedback">{video.feedbackTreinador.texto}</p>
                  <p className="video-feedback-data">
                    {video.feedbackTreinador.editadoEm ? 'Editado em ' : 'Registrado em '}
                    {formatarDataHora(video.feedbackTreinador.editadoEm ?? video.feedbackTreinador.criadoEm)}
                  </p>
                  {podeAvaliar && (
                    <Link className="treino-atalho" to={caminhoFeedback(treinoId, itemId)}>Editar feedback</Link>
                  )}
                </>
              ) : (
                <p>
                  {!aluno
                    ? 'Este vídeo ainda não tem feedback do treinador.'
                    : `Quando ${treinador} avaliar, o feedback aparece aqui.${ehAtual && envio?.modo === 'SUBSTITUICAO'
                      ? ' Até lá, você ainda pode substituir o vídeo.' : ''}`}
                </p>
              )}
            </section>
          )}

          {bloqueio && (
            <section className="treino-cartao treino-aviso" role="note">
              <h2>{bloqueio.titulo}</h2>
              <p id="video-motivo-bloqueio">{bloqueio.texto}</p>
            </section>
          )}

          {totalTentativas > 1 && (
            <nav className="treino-cartao" aria-label="Tentativas deste exercício">
              <h2>Tentativas</h2>
              <ul className="video-tentativas">
                {Array.from({ length: totalTentativas }, (_, indice) => totalTentativas - indice).map(numero => (
                  <li key={numero}>
                    {numero === video.tentativa
                      ? <span aria-current="page">Tentativa {numero}{numero === totalTentativas ? ' (atual)' : ''}</span>
                      : (
                          <Link className="treino-atalho" to={caminhoVideo(treinoId, itemId, numero === totalTentativas ? undefined : numero)}
                            state={veioDeMeusVideos ? { veioDeMeusVideos: true } : undefined}>
                            Tentativa {numero}{numero === totalTentativas ? ' (atual)' : ''}
                          </Link>
                        )}
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <div className="treino-acoes">
        {aluno && ehAtual && envio?.permitido && envio.modo === 'SUBSTITUICAO' && (
          <BotaoSubstituirVideo treinoId={treinoId} itemId={itemId} className="treino-botao treino-botao--principal" />
        )}
        {/* US43 CA01 — Vídeo atual já avaliado: botão visível, mas inativo (RN10). */}
        {aluno && ehAtual && envio?.motivo === 'VIDEO_AVALIADO' && (
          <BotaoSubstituirVideo treinoId={treinoId} itemId={itemId} className="treino-botao"
            motivoId="video-motivo-bloqueio" />
        )}
        {aluno && ehAtual && envio?.permitido && envio.modo === 'NOVA_TENTATIVA' && (
          <Link className="treino-botao treino-botao--principal" to={caminhoEnvio(treinoId, itemId)}>
            {rotuloDoModo[envio.modo]}
          </Link>
        )}
        {podeAvaliar && !video.feedbackTreinador && (
          <Link className="treino-botao treino-botao--principal" to={caminhoFeedback(treinoId, itemId)}>
            Registrar feedback
          </Link>
        )}
      </div>
    </section>
  )
}

export function AssistirVideoPage() {
  const { usuario } = useAuth()
  const params = useParams()
  const { state } = useLocation()
  const [busca] = useSearchParams()
  if (!usuario) return null
  const aluno = usuario.papel === 'ALUNO'
  const treinoId = idValido(params.treinoId)
  const itemId = idValido(params.itemId)
  const tentativa = idValido(busca.get('tentativa') ?? undefined) ?? undefined
  const links = aluno
    ? navegacaoAluno
    : navegacaoTreinador

  return (
    <TreinoLayout usuario={usuario} links={links}>
      {treinoId && itemId
        ? <TelaVideo key={`${treinoId}:${itemId}:${tentativa ?? ''}`} treinoId={treinoId} itemId={itemId}
            tentativa={tentativa} aluno={aluno} veioDeMeusVideos={aluno && state?.veioDeMeusVideos === true} />
        : <p className="treino-cartao" role="alert">Vídeo não encontrado.</p>}
    </TreinoLayout>
  )
}
