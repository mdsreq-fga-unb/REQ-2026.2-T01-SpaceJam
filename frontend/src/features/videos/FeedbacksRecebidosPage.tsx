import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ApiError } from '../../api/client'
import { useAuth } from '../../auth/useAuth'
import { TituloTreino, TreinoLayout } from '../treinos/TreinoLayout'
import { navegacaoAluno } from '../treinos/navegacao'
import {
  caminhoExercicio, caminhoVideo, formatarDiaMes, listarMeusVideos, textoAguardandoAvaliacao, type MeuVideo,
} from './videosApi'
import './Videos.css'
import './MeusVideos.css'

type Consulta =
  | { estado: 'carregando' }
  | { estado: 'erro'; mensagem: string; tentarNovamente?: () => void }
  | { estado: 'pronto'; videos: MeuVideo[] }

interface ExercicioComFeedback {
  atual: MeuVideo
  anteriores: MeuVideo[]
}

interface TreinoComFeedbacks {
  id: number
  nome: string
  exercicios: ExercicioComFeedback[]
}

const foiAvaliado = (video: MeuVideo) => video.status === 'AVALIADO'

/** Um item por exercício (a tentativa atual), agrupado por treino; os avaliados vêm primeiro. */
function agrupar(videos: MeuVideo[]): TreinoComFeedbacks[] {
  const porExercicio = new Map<number, MeuVideo[]>()
  for (const video of videos) {
    porExercicio.set(video.exercicioId, [...(porExercicio.get(video.exercicioId) ?? []), video])
  }

  const treinos = new Map<number, TreinoComFeedbacks>()
  for (const lista of porExercicio.values()) {
    const atual = lista.find(video => video.atual) ?? lista[0]
    const anteriores = lista.filter(video => video !== atual).sort((a, b) => b.tentativa - a.tentativa)
    let treino = treinos.get(atual.treinoId)
    if (!treino) {
      treino = { id: atual.treinoId, nome: atual.treinoNome, exercicios: [] }
      treinos.set(treino.id, treino)
    }
    treino.exercicios.push({ atual, anteriores })
  }

  const resultado = Array.from(treinos.values())
  for (const treino of resultado) {
    treino.exercicios.sort((a, b) => Number(foiAvaliado(b.atual)) - Number(foiAvaliado(a.atual)))
  }
  return resultado
}

function CartaoFeedback({ treinoId, exercicio }: { treinoId: number; exercicio: ExercicioComFeedback }) {
  const { atual: video, anteriores } = exercicio
  const avaliado = foiAvaliado(video)
  return (
    <article className="treino-cartao meus-videos-cartao" aria-labelledby={`feedback-video-${video.id}`}>
      <div className="meus-videos-cabecalho">
        <h3 id={`feedback-video-${video.id}`}>{video.exercicioNome}</h3>
        <span className="video-status" data-status={video.status}>{avaliado ? 'Avaliado' : 'Aguardando'}</span>
      </div>
      <p>Tentativa {video.tentativa} · enviado em {formatarDiaMes(video.substituidoEm ?? video.enviadoEm)}</p>
      {video.feedbackTreinador ? (
        <blockquote className="meus-videos-feedback" aria-label="Feedback do treinador">
          <p>{video.feedbackTreinador.texto}</p>
        </blockquote>
      ) : (
        <p>{textoAguardandoAvaliacao}</p>
      )}
      <div className="meus-videos-acoes">
        <Link className="treino-atalho" to={caminhoExercicio(treinoId, video.exercicioId)}
          aria-label={`Abrir exercício: ${video.exercicioNome}`}>
          Abrir exercício
        </Link>
      </div>
      {anteriores.length > 0 && (
        <p className="meus-videos-anteriores">
          Tentativas anteriores:{' '}
          {anteriores.map((anterior, indice) => (
            <span key={anterior.id}>
              {indice > 0 && ', '}
              <Link className="treino-atalho" to={caminhoVideo(treinoId, video.exercicioId, anterior.tentativa)}>
                Tentativa {anterior.tentativa}
              </Link>
            </span>
          ))}
        </p>
      )}
    </article>
  )
}

function ListaFeedbacks() {
  const [consulta, setConsulta] = useState<Consulta>({ estado: 'carregando' })
  const [recarga, setRecarga] = useState(0)
  const titulo = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const controle = new AbortController()
    listarMeusVideos(controle.signal).then(videos => {
      if (!controle.signal.aborted) setConsulta({ estado: 'pronto', videos })
    }).catch((erro: unknown) => {
      if (controle.signal.aborted) return
      setConsulta(erro instanceof ApiError && erro.status === 401
        ? { estado: 'erro', mensagem: 'Sua sessão expirou. Entre novamente para consultar seus feedbacks.' }
        : {
            estado: 'erro', mensagem: 'Não foi possível carregar seus feedbacks. Confira sua conexão e tente novamente.',
            tentarNovamente: () => { setConsulta({ estado: 'carregando' }); setRecarga(valor => valor + 1) },
          })
    })
    return () => controle.abort()
  }, [recarga])

  useEffect(() => {
    if (consulta.estado !== 'carregando') titulo.current?.focus()
  }, [consulta.estado])

  if (consulta.estado === 'carregando') return <p className="treino-cartao" role="status">Carregando seus feedbacks…</p>

  if (consulta.estado === 'erro') {
    return (
      <section className="treino-tela video-tela">
        <TituloTreino titulo="Feedbacks recebidos" tituloRef={titulo} />
        <p className="treino-cartao" role="alert">{consulta.mensagem}</p>
        {consulta.tentarNovamente && (
          <div className="treino-acoes">
            <button className="treino-botao treino-botao--principal" type="button" onClick={consulta.tentarNovamente}>
              Tentar novamente
            </button>
          </div>
        )}
      </section>
    )
  }

  if (consulta.videos.length === 0) {
    return (
      <section className="treino-tela video-tela">
        <TituloTreino titulo="Nenhum feedback ainda" tituloRef={titulo}
          detalhe="Quando você enviar a execução de um exercício e o treinador avaliar, o feedback aparece aqui." />
        <div className="treino-acoes">
          <Link className="treino-botao treino-botao--principal" to="/treinos">Consultar treinos</Link>
        </div>
      </section>
    )
  }

  const treinos = agrupar(consulta.videos)
  const atuais = treinos.flatMap(treino => treino.exercicios.map(exercicio => exercicio.atual))
  const avaliados = atuais.filter(foiAvaliado).length
  const aguardando = atuais.length - avaliados
  const resumo = [
    avaliados > 0 && `${avaliados} ${avaliados === 1 ? 'avaliado' : 'avaliados'}`,
    aguardando > 0 && `${aguardando} aguardando avaliação`,
  ].filter(Boolean).join(' · ')

  return (
    <section className="treino-tela video-tela">
      <TituloTreino titulo="Feedbacks recebidos" detalhe={resumo} tituloRef={titulo} />
      {treinos.map(treino => (
        <section key={treino.id} className="meus-videos-treino" aria-labelledby={`feedbacks-treino-${treino.id}`}>
          <h2 id={`feedbacks-treino-${treino.id}`}>{treino.nome}</h2>
          <ul className="meus-videos-lista">
            {treino.exercicios.map(exercicio => (
              <li key={exercicio.atual.exercicioId}>
                <CartaoFeedback treinoId={treino.id} exercicio={exercicio} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="treino-acoes">
        <Link className="treino-botao" to="/treinos">Voltar aos treinos</Link>
      </div>
    </section>
  )
}

/** US57 — Feedbacks que o treinador registrou nos vídeos do próprio aluno (somente leitura). */
export function FeedbacksRecebidosPage() {
  const { usuario } = useAuth()
  if (!usuario) return null
  return (
    <TreinoLayout usuario={usuario} links={navegacaoAluno}      secaoAtiva="Feedbacks">
      <ListaFeedbacks />
    </TreinoLayout>
  )
}