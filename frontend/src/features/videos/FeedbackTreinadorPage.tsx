import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ApiError } from '../../api/client'
import { useAuth } from '../../auth/useAuth'
import { CampoFeedback, validarFeedback } from '../treinos/CampoFeedback'
import { TituloTreino, TreinoLayout } from '../treinos/TreinoLayout'
import { navegacaoTreinador } from '../treinos/navegacao'
import { PlayerVideo } from './PlayerVideo'
import {
  caminhoVideo, consultarVideoDoAluno, formatarDiaMes, idValido, rotuloAvaliacao, salvarFeedbackTreinador,
  type AvaliacaoExercicio, type FeedbackSalvo, type StatusExercicio, type VideoDoAluno,
} from './videosApi'
import './FeedbackTreinador.css'

type Consulta =
  | { estado: 'carregando' }
  | { estado: 'erro'; mensagem: string; tentarNovamente?: () => void }
  | { estado: 'pronto'; dados: VideoDoAluno }

type Tela = { tipo: 'formulario' } | { tipo: 'publicado'; salvo: FeedbackSalvo; edicao: boolean }

const AVALIACOES: AvaliacaoExercicio[] = ['CONCLUIDO', 'CORRIGIR']

function avaliacaoDoStatus(status: StatusExercicio): AvaliacaoExercicio | undefined {
  return status === 'CONCLUIDO' || status === 'CORRIGIR' ? status : undefined
}

/** Erros em que tentar de novo não adianta. */
function erroDefinitivo(erro: unknown) {
  if (erro instanceof ApiError) {
    if (erro.status === 401) return 'Sua sessão expirou. Entre novamente para avaliar o vídeo.'
    if (erro.status === 403) return 'Você não tem permissão para avaliar este vídeo.'
    if (erro.status === 404) return erro.codigo === 'VIDEO_NAO_ENCONTRADO'
      ? 'O aluno ainda não enviou vídeo deste exercício.'
      : 'Exercício não encontrado.'
  }
  return null
}

/** US45 (registrar) e US46 (editar) — o treinador orienta o aluno sobre a execução enviada. */
function TelaFeedback({ treinoId, itemId }: { treinoId: number; itemId: number }) {
  const navegar = useNavigate()
  const [consulta, setConsulta] = useState<Consulta>({ estado: 'carregando' })
  const [recarga, setRecarga] = useState(0)
  const [tela, setTela] = useState<Tela>({ tipo: 'formulario' })
  const [texto, setTexto] = useState('')
  const [avaliacao, setAvaliacao] = useState<AvaliacaoExercicio>()
  const [erroCampo, setErroCampo] = useState('')
  const [erroEnvio, setErroEnvio] = useState('')
  const [salvando, setSalvando] = useState(false)
  const envioEmCurso = useRef(false)
  // O texto vem do servidor só na 1ª carga; uma recarga (ex.: após 409) não apaga o que foi digitado.
  const preenchido = useRef(false)
  const titulo = useRef<HTMLHeadingElement>(null)
  const textarea = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const controle = new AbortController()
    const { signal } = controle
    consultarVideoDoAluno(itemId, undefined, signal).then(dados => {
      if (signal.aborted) return
      setConsulta({ estado: 'pronto', dados })
      if (preenchido.current) return
      preenchido.current = true
      setTexto(dados.video.feedbackTreinador?.texto ?? '')
      setAvaliacao(avaliacaoDoStatus(dados.exercicioStatus))
    }).catch((erro: unknown) => {
      if (signal.aborted) return
      setConsulta({
        estado: 'erro',
        mensagem: erroDefinitivo(erro) ?? 'Não foi possível carregar a execução. Confira sua conexão e tente novamente.',
        tentarNovamente: erroDefinitivo(erro) ? undefined : () => {
          setConsulta({ estado: 'carregando' })
          setRecarga(valor => valor + 1)
        },
      })
    })
    return () => controle.abort()
  }, [itemId, recarga])

  useEffect(() => {
    if (consulta.estado !== 'carregando') titulo.current?.focus()
  }, [consulta.estado, tela.tipo])

  const voltarAoVideo = caminhoVideo(treinoId, itemId)

  if (consulta.estado === 'carregando') return <p className="treino-cartao" role="status">Carregando a execução…</p>

  if (consulta.estado === 'erro') {
    return (
      <section className="treino-tela">
        <TituloTreino titulo="Não foi possível concluir" tituloRef={titulo} />
        <p className="treino-cartao" role="alert">{consulta.mensagem}</p>
        <div className="treino-acoes">
          {consulta.tentarNovamente && (
            <button className="treino-botao treino-botao--principal" type="button" onClick={consulta.tentarNovamente}>
              Tentar novamente
            </button>
          )}
          <Link className="treino-botao" to={voltarAoVideo}>Voltar ao vídeo</Link>
        </div>
      </section>
    )
  }

  const { dados } = consulta
  const feedbackAtual = dados.video.feedbackTreinador
  const edicao = Boolean(feedbackAtual)
  const avaliacaoSalva = avaliacaoDoStatus(dados.exercicioStatus)
  const detalhe = `${dados.alunoNome} · ${dados.exercicioNome}`

  if (tela.tipo === 'publicado') {
    const { salvo } = tela
    const exercicio = avaliacaoDoStatus(salvo.exercicioStatus)
    return (
      <section className="treino-tela">
        <TituloTreino titulo={tela.edicao ? 'Alterações salvas' : 'Feedback publicado'} tituloRef={titulo}
          detalhe={`Notificação enviada a ${dados.alunoNome}. O feedback fica disponível no exercício correspondente.`} />
        <div className="treino-colunas treino-colunas--cartoes">
          <section className="treino-cartao">
            <h2>Orientação registrada</h2>
            <p className="treino-feedback-texto">{salvo.texto}</p>
          </section>
          <section className="treino-cartao">
            <h2>Exercício</h2>
            <p>{exercicio ? rotuloAvaliacao[exercicio] : 'Sem avaliação do exercício'}</p>
          </section>
        </div>
        {/* O próximo passo mais comum é avaliar o exercício seguinte; editar é a exceção. */}
        <div className="treino-acoes">
          <Link className="treino-botao treino-botao--principal" to={`/treinos/${treinoId}`}>Voltar ao treino</Link>
          <button className="treino-botao" type="button" onClick={() => {
            setConsulta({
              estado: 'pronto',
              dados: { ...dados, exercicioStatus: salvo.exercicioStatus, video: { ...dados.video, feedbackTreinador: salvo } },
            })
            setTexto(salvo.texto)
            setAvaliacao(exercicio)
            setTela({ tipo: 'formulario' })
          }}>
            Editar feedback
          </button>
        </div>
      </section>
    )
  }

  if (dados.treinoStatus === 'CONCLUIDO') {
    return (
      <section className="treino-tela">
        <TituloTreino titulo="Treino concluído" tituloRef={titulo} detalhe={detalhe} />
        <p className="treino-cartao" role="note">
          Este treino já foi concluído, então o feedback não pode mais ser registrado nem alterado.
        </p>
        <div className="treino-acoes">
          <Link className="treino-botao" to={voltarAoVideo}>Voltar ao vídeo</Link>
        </div>
      </section>
    )
  }

  async function publicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (envioEmCurso.current) return
    setErroEnvio('')
    const erro = validarFeedback(texto)
    setErroCampo(erro)
    if (erro) {
      textarea.current?.focus()
      return
    }

    envioEmCurso.current = true
    setSalvando(true)
    try {
      const salvo = await salvarFeedbackTreinador(itemId, { texto, avaliacao }, edicao)
      setTela({ tipo: 'publicado', salvo, edicao })
    } catch (falha) {
      if (falha instanceof ApiError && falha.codigo === 'FEEDBACK_INVALIDO') {
        setErroCampo(falha.campos.texto?.[0] ?? falha.message)
      } else if (falha instanceof ApiError && falha.status === 409) {
        // Outro registro chegou antes ou o treino foi concluído: recarrega o que vale agora.
        setErroEnvio(falha.message)
        setRecarga(valor => valor + 1)
      } else {
        setErroEnvio(erroDefinitivo(falha) ?? 'Não foi possível salvar o feedback. Tente novamente.')
      }
    } finally {
      envioEmCurso.current = false
      setSalvando(false)
    }
  }

  function alternarAvaliacao(opcao: AvaliacaoExercicio) {
    // Sem escolha o status não muda; por isso uma avaliação já salva só pode ser trocada, não desfeita.
    setAvaliacao(atual => atual === opcao && !avaliacaoSalva ? undefined : opcao)
  }

  return (
    <form className="treino-tela treino-feedback-form feedback-treinador" onSubmit={publicar} aria-busy={salvando} noValidate>
      <TituloTreino titulo={edicao ? 'Editar feedback' : 'Avaliar execução'} tituloRef={titulo} detalhe={detalhe} />
      <div className={edicao ? 'treino-colunas' : 'treino-colunas video-assistir'}>
        {!edicao && (
          <PlayerVideo video={dados.video} rotulo={`Vídeo da execução: ${dados.exercicioNome}`}
            onRenovarLink={() => consultarVideoDoAluno(itemId).then(novo => {
              setConsulta(atual => atual.estado === 'pronto' ? { ...atual, dados: { ...atual.dados, video: novo.video } } : atual)
            }).catch(() => setErroEnvio('O vídeo não pôde ser reproduzido. Recarregue a página.'))}>
            <p className="video-assistir-info">
              {dados.treinoNome} · Enviado em {formatarDiaMes(dados.video.substituidoEm ?? dados.video.enviadoEm)}
            </p>
          </PlayerVideo>
        )}

        <div className="feedback-treinador-campos">
          <CampoFeedback rotulo="Seu feedback" valor={texto} erro={erroCampo} erroEnvio={erroEnvio}
            somenteLeitura={salvando} textareaRef={textarea}
            onChange={(valor) => {
              setTexto(valor)
              setErroCampo('')
              setErroEnvio('')
            }} />

          <fieldset className="feedback-avaliacao">
            <legend>Avaliação do exercício <span>(opcional)</span></legend>
            <div className="feedback-avaliacao-opcoes">
              {AVALIACOES.map(opcao => (
                <button key={opcao} className="treino-botao" type="button" aria-pressed={avaliacao === opcao}
                  disabled={salvando} onClick={() => alternarAvaliacao(opcao)}>
                  {avaliacao === opcao && <span aria-hidden="true">✓ </span>}{rotuloAvaliacao[opcao]}
                </button>
              ))}
            </div>
            <p>
              {avaliacao === 'CORRIGIR'
                ? 'O aluno poderá enviar uma nova tentativa deste exercício.'
                : avaliacao === 'CONCLUIDO'
                  ? 'O exercício fica validado e não recebe novos vídeos.'
                  : 'Sem escolha, o status do exercício não muda.'}
            </p>
          </fieldset>

          <section className={`treino-cartao${edicao ? '' : ' treino-aviso'}`}>
            <h2>{edicao ? `Aviso a ${dados.alunoNome}` : 'Depois da avaliação'}</h2>
            <p>
              {edicao
                ? 'O aluno receberá uma notificação e verá a versão atualizada no exercício.'
                : 'O aluno é notificado e o vídeo avaliado não poderá mais ser substituído.'}
            </p>
          </section>
        </div>
      </div>

      <div className="treino-acoes">
        <button className="treino-botao treino-botao--principal" type="submit" disabled={salvando}>
          {salvando ? (edicao ? 'Salvando…' : 'Publicando…') : (edicao ? 'Salvar alterações' : 'Publicar feedback')}
        </button>
        {/* US46 CA04 — cancelar não envia nada: o feedback anterior continua valendo. */}
        <button className="treino-botao" type="button" disabled={salvando} onClick={() => navegar(voltarAoVideo)}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export function FeedbackTreinadorPage() {
  const { usuario } = useAuth()
  const params = useParams()
  if (!usuario) return null
  const treinoId = idValido(params.treinoId)
  const itemId = idValido(params.itemId)

  return (
    <TreinoLayout usuario={usuario} links={navegacaoTreinador}>
      {treinoId && itemId
        ? <TelaFeedback key={`${treinoId}:${itemId}`} treinoId={treinoId} itemId={itemId} />
        : <p className="treino-cartao" role="alert">Exercício não encontrado.</p>}
    </TreinoLayout>
  )
}
