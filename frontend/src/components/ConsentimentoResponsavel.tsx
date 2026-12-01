import { LINK_TERMO_CONSENTIMENTO_MENOR } from '../features/termos/documentosLegais'

/**
 * RN16 / art. 14 da LGPD — Aluno menor de 18 anos confirma que o responsável legal já assinou o
 * Termo de Consentimento entregue ao treinador. Sem a confirmação, o cadastro não avança.
 */
export function ConsentimentoResponsavel({ confirmado, alterar, desabilitado = false, erro }: {
  confirmado: boolean; alterar: (valor: boolean) => void; desabilitado?: boolean; erro?: string
}) {
  return <div className="aceite-termos consentimento-responsavel">
    <p>Como você tem menos de 18 anos, o Termo de Consentimento deve ser assinado pelo seu responsável legal e
      entregue ao treinador. Você pode continuar o cadastro: marque a caixa abaixo para confirmar que o termo
      já foi assinado e entregue.</p>
    <p><a href={LINK_TERMO_CONSENTIMENTO_MENOR} target="_blank" rel="noopener noreferrer">
      Visualizar/baixar modelo do Termo de Consentimento (PDF)</a></p>
    <label><input id="consentimento-responsavel" type="checkbox" checked={confirmado}
      onChange={evento => alterar(evento.target.checked)} disabled={desabilitado} aria-required="true"
      aria-invalid={erro ? true : undefined} aria-describedby={erro ? 'erro-consentimento' : undefined} />
      Meu responsável legal já assinou o Termo de Consentimento entregue ao treinador.</label>
    {erro && <p className="erro-campo" id="erro-consentimento">{erro}</p>}
  </div>
}
