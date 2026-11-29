import { MarcaV2, MenuPrincipal, type SecaoMenuTreinador } from '../../components/NavegacaoV2'
import { useId, type ReactNode } from 'react'
import './AlunosAcompanhados.css'
import './LayoutTreinador.css'

export function LayoutTreinador({ nome, secao, children }: {
  nome: string
  secao: SecaoMenuTreinador
  children: ReactNode
}) {
  const conteudo = useId()
  const marca = (
    <MarcaV2 className="sj52__marca" />
  )
  return (
    <div className="sj52 treinador-v2">
      <a className="sj52__pular-conteudo" href={'#' + conteudo}>Pular para o conteúdo principal</a>
      <aside className="sj52__lateral">
        {marca}
        <MenuPrincipal className="sj52__menu" papel="TREINADOR" secao={secao} rotulo="Menu do treinador" />
        <div className="sj52__usuario-lateral"><strong>{nome}</strong><span>Treinador</span></div>
      </aside>
      <div className="sj52__area">
        <header className="sj52__cabecalho-mobile">{marca}<span>{nome}</span></header>
        <main className="sj52__conteudo" id={conteudo} tabIndex={-1}>{children}</main>
      </div>
    </div>
  )
}
