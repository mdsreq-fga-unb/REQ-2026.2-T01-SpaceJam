import { useId, type ReactNode } from 'react'
import { MarcaV2, MenuPrincipal, PularParaConteudo } from '../../components/NavegacaoV2'
import type { Usuario } from '../../types/usuario'
import { SinoNotificacoes } from '../notificacoes/SinoNotificacoes'
import './MinhaContaAluno.css'

type LayoutAlunoProps = {
  usuario: Usuario
  secao: 'Treinos' | 'Conta'
  children: ReactNode
}

export function LayoutAluno({ usuario, secao, children }: LayoutAlunoProps) {
  const conteudo = useId()
  const nome = [usuario.first_name, usuario.last_name].filter(Boolean).join(' ') || usuario.apelido
  const nomeCurto = usuario.first_name || usuario.apelido

  return (
    <div className="conta-aluno">
      <PularParaConteudo destino={conteudo} />
      <header className="conta-aluno__cabecalho">
        <MarcaV2 className="conta-aluno__marca" />
        <SinoNotificacoes />
        <MenuPrincipal className="conta-aluno__navegacao" papel="ALUNO" secao={secao} rotulo="Seções do sistema" />

        <div className="conta-aluno__usuario">
          <span className="conta-aluno__nome-curto">{nomeCurto}</span>
          <div className="conta-aluno__perfil-desktop">
            <strong>{nome}</strong>
            <span>Aluno</span>
          </div>
        </div>
      </header>

      <main className="conta-aluno__conteudo" id={conteudo} tabIndex={-1}>{children}</main>
    </div>
  )
}
