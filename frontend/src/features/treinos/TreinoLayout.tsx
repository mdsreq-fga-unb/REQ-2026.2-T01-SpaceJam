import { useId, type ReactNode, type Ref } from 'react'
import { useInRouterContext } from 'react-router'
import { MarcaV2, MenuPrincipal, PularParaConteudo, type LinksMenu } from '../../components/NavegacaoV2'
import type { Usuario } from '../../types/usuario'
import { SinoNotificacoes } from '../notificacoes/SinoNotificacoes'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-500.css'
import '@fontsource/barlow/latin-700.css'
import '@fontsource/barlow-condensed/latin-700.css'
import './Treino.css'

export type UsuarioTreino = Pick<Usuario, 'id' | 'papel'> &
  Partial<Pick<Usuario, 'first_name' | 'last_name' | 'apelido'>>

interface TreinoLayoutProps {
  usuario: UsuarioTreino
  links?: LinksMenu
  secaoAtiva?: 'Treinos' | 'Histórico' | 'Feedbacks' | 'Alunos'
  children: ReactNode
}

export function TreinoLayout({ usuario, links, secaoAtiva = 'Treinos', children }: TreinoLayoutProps) {
  const conteudo = useId()
  const treinador = usuario.papel === 'TREINADOR'
  const dentroDoRoteador = useInRouterContext()
  const perfil = treinador ? 'Treinador' : 'Aluno'
  const nome = [usuario.first_name, usuario.last_name].filter(Boolean).join(' ') || usuario.apelido

  return (
    <div className="treino-layout">
      <PularParaConteudo destino={conteudo} />
      <header className="treino-cabecalho">
        <MarcaV2 className="treino-marca" />
        {!treinador && dentroDoRoteador && <SinoNotificacoes />}
      </header>
      <MenuPrincipal className="treino-navegacao" papel={usuario.papel} secao={secaoAtiva} links={links} />
      <div className="treino-usuario">
        <span className="treino-usuario-curto">{usuario.first_name || usuario.apelido || perfil}</span>
        <span className="treino-usuario-nome">{nome || perfil}</span>
        {nome && <small>{perfil}</small>}
      </div>
      <div className="treino-rolagem">
        <main className="treino-detalhe" id={conteudo} tabIndex={-1}>{children}</main>
      </div>
    </div>
  )
}

export function TituloTreino({ titulo, detalhe, tituloRef }: {
  titulo: string
  detalhe?: ReactNode
  tituloRef?: Ref<HTMLHeadingElement>
}) {
  return (
    <div className="treino-titulo-pagina">
      <h1 ref={tituloRef} tabIndex={tituloRef ? -1 : undefined}>{titulo}</h1>
      {detalhe && <p>{detalhe}</p>}
    </div>
  )
}
