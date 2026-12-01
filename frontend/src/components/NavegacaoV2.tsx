import { Link, useInRouterContext } from 'react-router'
import type { Usuario } from '../types/usuario'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-700.css'
import '@fontsource/barlow-condensed/latin-700.css'

const rotas = {
  ALUNO: { Treinos: '/treinos', Histórico: '/historico', Feedbacks: '/feedbacks', Conta: '/' },
  TREINADOR: { Alunos: '/treinador/alunos', Treinos: '/treinador/planejamentos', Biblioteca: '/exercicios', Conta: '/' },
} as const

export type SecaoMenuTreinador = keyof typeof rotas.TREINADOR
type SecaoMenu = SecaoMenuTreinador | keyof typeof rotas.ALUNO
export type LinksMenu = Partial<Record<SecaoMenu, string>>

const nomesMenus = { ALUNO: 'Seções do aluno', TREINADOR: 'Seções do treinador' }

export function PularParaConteudo({ destino }: { destino: string }) {
  return <a className="pular-conteudo" href={'#' + destino}>Pular para o conteúdo principal</a>
}

export function MarcaV2({ className }: { className: string }) {
  return (
    <div className={className + ' marca-v2'}>
      <picture className="marca-v2__imagem">
        <source media="(min-width: 900px)" srcSet="/space-jam-logo-v2-desktop.png" />
        <img src="/space-jam-logo-v2-mobile.png" alt="" width="36" height="38" />
      </picture>
      <span className="marca-v2__nome">SPACE JAM</span>
    </div>
  )
}

export function MenuPrincipal({ className, papel, secao, rotulo, links }: {
  className: string
  papel: Usuario['papel']
  secao: SecaoMenu
  rotulo?: string
  links?: LinksMenu
}) {
  const dentroDoRoteador = useInRouterContext()
  const itens = Object.entries(rotas[papel]) as [SecaoMenu, string][]

  return (
    <nav className={className + ' menu-v2'} aria-label={rotulo ?? nomesMenus[papel]}>
      {itens.map(([titulo, rota]) => {
        const destino = links?.[titulo] ?? rota
        const atual = titulo === secao ? 'page' : undefined
        return dentroDoRoteador
          ? <Link key={titulo} className="menu-v2__item" to={destino} aria-current={atual}>{titulo}</Link>
          : <a key={titulo} className="menu-v2__item" href={destino} aria-current={atual}>{titulo}</a>
      })}
    </nav>
  )
}
