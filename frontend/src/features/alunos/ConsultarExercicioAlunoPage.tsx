import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useAuth } from '../../auth/useAuth'
import type { Exercicio } from '../../types/exercicio'
import { consultarExercicio } from '../exercicios/exerciciosApi'
import ExerciseDetails from '../exercicios/components/ExerciseDetails'
import { TituloTreino, TreinoLayout } from '../treinos/TreinoLayout'

type Consulta =
  | { estado: 'carregando' }
  | { estado: 'erro' }
  | { estado: 'pronta'; exercicio: Exercicio }

export function ConsultarExercicioAlunoPage() {
  const { usuario } = useAuth()
  const { exercicioId } = useParams()
  const [consulta, setConsulta] = useState<Consulta>({ estado: 'carregando' })

  useEffect(() => {
    if (!exercicioId || !/^\d+$/.test(exercicioId)) {
      setConsulta({ estado: 'erro' })
      return
    }

    const controle = new AbortController()
    const { signal } = controle
    setConsulta({ estado: 'carregando' })
    consultarExercicio(Number(exercicioId), signal)
      .then((exercicio) => {
        if (!signal.aborted) setConsulta({ estado: 'pronta', exercicio })
      })
      .catch(() => {
        if (!signal.aborted) setConsulta({ estado: 'erro' })
      })
    return () => controle.abort()
  }, [exercicioId])

  if (!usuario) return null

  return (
    <TreinoLayout usuario={usuario}>
      <div className="treino-tela">
        <Link className="treino-botao treino-botao--voltar" to="/treinos">Voltar aos treinos</Link>
        {consulta.estado === 'carregando' && <p role="status">Carregando exercício...</p>}
        {consulta.estado === 'erro' && (
          <section className="treino-cartao" role="alert">
            <TituloTreino titulo="Exercício indisponível" detalhe="Não foi possível carregar os dados deste exercício." />
          </section>
        )}
        {consulta.estado === 'pronta' && <ExerciseDetails exercicio={consulta.exercicio} somenteConsulta />}
      </div>
    </TreinoLayout>
  )
}
