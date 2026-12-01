/**
 * US63 (RF4812, RN15, RNF05, RNF16) — Texto dos Termos de Uso e da Política de Privacidade.
 *
 * Fonte única do texto exibido em /termos-de-uso e /politica-de-privacidade. O espelho para
 * revisão fica em docs/legal/; altere os dois juntos.
 *
 * Marcações inline:
 *   **texto**   → destaque
 *   [texto](url) → link externo, aberto em nova aba
 *   \*         → asterisco literal (ex.: CPF mascarado)
 *   [[texto]]   → pendência institucional/jurídica, exibida em destaque e contada na página.
 *                 Publicar oficialmente exige zero pendências (ver contarPendencias).
 *
 * A versão abaixo deve ser igual a TERMOS_VERSAO_ATUAL no backend: a página avisa se divergir.
 */

export const VERSAO_DOCUMENTOS_LEGAIS = '1.0'

/**
 * RN16 — Modelo do "Termo de Consentimento para Tratamento de Dados de Atleta Menor de 18 Anos",
 * publicado no Google Drive. Exibido no cadastro do aluno menor de idade e citado nos documentos.
 * Link público do PDF no Google Drive (somente leitura).
 */
export const LINK_TERMO_CONSENTIMENTO_MENOR = 'https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing'

export type BlocoDocumento =
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'lista'; itens: string[] }
  | { tipo: 'tabela'; legenda: string; cabecalho: string[]; linhas: string[][] }

export interface SecaoDocumento {
  id: string
  titulo: string
  blocos: BlocoDocumento[]
}

export interface DocumentoLegal {
  titulo: string
  caminho: string
  vigencia: string
  resumo: string[]
  secoes: SecaoDocumento[]
  historico: string
}

const p = (texto: string): BlocoDocumento => ({ tipo: 'paragrafo', texto })
const lista = (...itens: string[]): BlocoDocumento => ({ tipo: 'lista', itens })

const VIGENCIA = '30/11/2026'
const CONTROLADOR = 'Lucas Cordeiro Ferreira'
const EMAIL = 'l.cordeiro.f213@gmail.com'
const WHATSAPP = '+55 61 99594-6975'
const CANAL = `e-mail **${EMAIL}** ou WhatsApp **${WHATSAPP}**`
const PRAZO = '**15 (quinze) dias**'
const MODELO_TERMO = `[Modelo do Termo de Consentimento (PDF)](${LINK_TERMO_CONSENTIMENTO_MENOR})`

export const TERMOS_DE_USO: DocumentoLegal = {
  titulo: 'Termos de Uso',
  caminho: '/termos-de-uso',
  vigencia: VIGENCIA,
  resumo: [
    'O Space Jam organiza o **acompanhamento esportivo de basquete** entre **um treinador** e os **atletas (alunos)** que ele acompanha.',
    'A plataforma é **gratuita para os atletas**.',
    'Para usar, você precisa **criar uma conta** com o código de convite do treinador e **aceitar estes Termos e a Política de Privacidade**. Sem esse aceite, as funções ficam bloqueadas.',
    '**Menores de 18 anos** podem usar a plataforma depois que o **responsável legal assina o Termo de Consentimento** e o entrega ao treinador.',
    '**Sua conta é pessoal**: não compartilhe sua senha.',
    '**O Space Jam não é serviço médico** e não substitui a avaliação de um profissional de saúde.',
    'Você pode **excluir sua conta** a qualquer momento; pedidos pelos canais oficiais são atendidos em até 15 dias.',
  ],
  secoes: [
    {
      id: 'quem-somos',
      titulo: '1. Quem somos e o que estes Termos regulam',
      blocos: [
        p('1.1. O **Space Jam** é uma plataforma on-line que reúne as informações usadas no acompanhamento esportivo de atletas de basquete por um treinador.'),
        p('1.2. A plataforma é disponibilizada sob a responsabilidade de:'),
        lista(
          `**Responsável (Controlador):** ${CONTROLADOR}, pessoa física, treinador responsável`,
          '**CPF:** 078.\\*\\*\\*.\\*\\*\\*-36',
          '**Endereço:** QNM 24, Conjunto L, Casa 16, Brasília/DF',
          `**Canais oficiais de atendimento:** ${CANAL}`,
        ),
        p('1.3. **Modelo de operação.** A plataforma é **gratuita para os atletas**. A gestão das contas, dos treinos e das solicitações dos usuários é feita pelo Controlador. A infraestrutura técnica (hospedagem, banco de dados e segurança) é mantida pela **equipe de desenvolvimento** do projeto.'),
        p('1.4. Estes Termos regulam o uso da plataforma por **Alunos** e pelo **Treinador** (em conjunto, "Usuários"). O tratamento de dados pessoais é descrito na **Política de Privacidade**, que faz parte destes Termos.'),
      ],
    },
    {
      id: 'aceite',
      titulo: '2. Aceite',
      blocos: [
        p('2.1. O aceite é feito marcando a opção **"Li e aceito os Termos de Uso e a Política de Privacidade"** no cadastro ou, para contas já existentes, na tela de atualização exibida no acesso.'),
        p('2.2. **Sem o aceite da versão vigente:**'),
        lista(
          'no cadastro, a conta **não é criada**;',
          'em contas existentes, as funções da plataforma ficam **bloqueadas**. Você continua podendo ler os documentos, aceitar ou sair da conta.',
        ),
        p('2.3. Se os documentos vigentes estiverem **indisponíveis para leitura**, o aceite não é oferecido e o acesso permanece bloqueado até que voltem a ser publicados.'),
        p('2.4. Registramos **a versão aceita, a data e a hora** de cada aceite e se ele ocorreu no cadastro ou depois. Os detalhes estão na Política de Privacidade.'),
        p('2.5. Os Termos de Uso e a Política de Privacidade têm **um único número de versão**. Aceitar uma versão significa aceitar os dois documentos nessa versão.'),
      ],
    },
    {
      id: 'cadastro',
      titulo: '3. Quem pode usar e como criar a conta',
      blocos: [
        p('3.1. **Treinador.**'),
        lista(
          'A plataforma tem **um único Treinador**.',
          'A conta de Treinador só é criada com o **código de ativação** entregue na implantação do sistema. Depois do primeiro cadastro, não é possível criar outra conta de Treinador.',
          'Ao concluir o cadastro, o sistema gera o **código de convite** do Treinador, que os Alunos usam para se cadastrar.',
          'Dados exigidos: nome, sobrenome, apelido, e-mail, telefone e senha.',
        ),
        p('3.2. **Aluno.**'),
        lista(
          'O Aluno cria a conta informando o **código de convite do Treinador** e passa a integrar automaticamente a lista de alunos acompanhados por ele.',
          'Dados exigidos: nome, sobrenome, apelido, e-mail, data de nascimento, altura, peso, envergadura, frequência semanal de atividade física (de 1 a 7 dias), objetivos e senha. O telefone é opcional.',
        ),
        p('3.3. **Atletas menores de 18 anos** (art. 14 da LGPD e ECA). O cadastro é permitido em qualquer idade, mediante o código de convite. Para o menor de 18 anos, o uso exige:'),
        lista(
          'a **assinatura prévia**, pelo pai, mãe ou responsável legal, do **Termo de Consentimento para Tratamento de Dados de Atleta Menor de 18 Anos**, entregue ao Treinador **em papel ou em PDF assinado pelo gov.br**, que o guarda em pasta de acesso restrito;',
          'a **confirmação obrigatória dessa entrega** no formulário de cadastro. Sem ela, a conta não é criada.',
        ),
        p(`3.4. ${MODELO_TERMO}. O modelo também é exibido no formulário de cadastro e pode ser pedido ao Treinador.`),
        p('3.5. **Dados verdadeiros.** Você se compromete a informar dados **verdadeiros, próprios e atualizados**. Medidas incorretas prejudicam o planejamento feito pelo Treinador.'),
      ],
    },
    {
      id: 'conta',
      titulo: '4. Conta, acesso e segurança',
      blocos: [
        p('4.1. O **Aluno** entra com **apelido e senha**; o **Treinador**, com **e-mail e senha**. Apelido e e-mail são **únicos** na plataforma.'),
        p('4.2. A senha deve ter **pelo menos 6 caracteres**. Recomendamos uma senha que você não use em outros serviços.'),
        p('4.3. **A conta é pessoal e intransferível.** O que for feito com o seu login é considerado feito por você. Avise imediatamente pelos canais oficiais se suspeitar de uso indevido.'),
        p('4.4. Por segurança, a sessão **expira automaticamente** e **"Sair da conta"** encerra o acesso também no servidor.'),
        p('4.5. Você pode **trocar a senha** na área da conta e **recuperar o acesso** pela opção "Esqueci minha senha", que envia um link temporário ao e-mail cadastrado.'),
      ],
    },
    {
      id: 'permissoes',
      titulo: '5. O que cada perfil pode fazer',
      blocos: [
        {
          tipo: 'tabela',
          legenda: 'Ações disponíveis para Aluno e Treinador',
          cabecalho: ['Ação', 'Aluno', 'Treinador'],
          linhas: [
            ['Consultar e editar os próprios dados de cadastro', 'Sim', 'Sim (consulta); edição pelos canais oficiais'],
            ['Consultar dados de outros Alunos', '**Não**', 'Somente dos Alunos vinculados a ele'],
            ['Planejamentos e treinos', 'Consulta os próprios e registra a execução', 'Cria, edita e conclui'],
            ['Dificuldade e feedback sobre os exercícios', 'Registra e edita os próprios', 'Consulta'],
            ['Histórico de lesões, dores e restrições físicas', 'Consulta os próprios', 'Registra e consulta'],
            ['Vídeos de execução (opcionais)', 'Envia, substitui antes da avaliação e consulta os próprios', 'Assiste e avalia'],
            ['Feedback do treinador sobre a execução', 'Consulta e recebe aviso', 'Registra e edita'],
            ['Excluir a própria conta', 'Pela plataforma ou pelos canais oficiais', 'Pelos canais oficiais'],
          ],
        },
        p('5.1. Um Aluno **nunca** acessa dados de outro Aluno, mesmo que ambos tenham o mesmo Treinador.'),
      ],
    },
    {
      id: 'regras',
      titulo: '6. Regras de uso',
      blocos: [
        p('Ao usar o Space Jam, você se compromete a:'),
        lista(
          'usar a plataforma **apenas para o acompanhamento esportivo**;',
          '**não tentar acessar** contas, dados ou áreas que não sejam seus;',
          '**não prejudicar o funcionamento** da plataforma (por exemplo, com tentativas de invasão, exploração de falhas ou envio automatizado de requisições);',
          '**não enviar** vídeos ou textos ilícitos, ofensivos ou que exponham terceiros sem autorização;',
          '**tratar com respeito** o Treinador e os demais Alunos.',
        ),
      ],
    },
    {
      id: 'limites',
      titulo: '7. Limites do acompanhamento esportivo',
      blocos: [
        p('7.1. **O Treinador planeja e decide os treinos.** O Space Jam organiza as informações e **não faz recomendações automáticas**, diagnósticos nem decisões sobre o seu treinamento.'),
        p('7.2. **O Space Jam não presta serviço médico ou de saúde** e não substitui avaliação médica, fisioterapêutica ou nutricional. Antes de iniciar ou intensificar atividades físicas, e sempre que sentir dor, desconforto ou suspeitar de lesão, **procure um profissional de saúde**.'),
        p('7.3. O Treinador é responsável pela orientação técnica que presta e pela sua habilitação profissional, quando exigida em lei.'),
        p('7.4. A plataforma **complementa** o acompanhamento presencial e não o substitui.'),
      ],
    },
    {
      id: 'disponibilidade',
      titulo: '8. Disponibilidade',
      blocos: [
        p('8.1. Empregamos esforços razoáveis para manter a plataforma disponível, mas ela pode ficar **temporariamente fora do ar** por manutenção, atualização ou falhas técnicas, sem garantia de funcionamento ininterrupto.'),
        p('8.2. Quando novos recursos que tratem dados pessoais forem liberados, estes Termos e a Política de Privacidade **serão atualizados** e uma **nova versão precisará ser aceita**.'),
      ],
    },
    {
      id: 'encerramento',
      titulo: '9. Suspensão e encerramento',
      blocos: [
        p(`9.1. **Por você:** o Aluno pode **excluir a própria conta** em **Conta → Excluir meus dados**. Pedidos de exclusão ou de revogação feitos pelos canais oficiais são atendidos, com a eliminação definitiva da conta e dos dados, em até ${PRAZO}. A exclusão é **irreversível**.`),
        p('9.2. **Pelo Treinador:** o Treinador pode pedir a remoção do perfil de um Aluno que **não acompanha mais**.'),
        p('9.3. **Pelo Controlador:** a conta pode ser **suspensa ou encerrada** em caso de descumprimento destes Termos, uso fraudulento, risco à segurança, cadastro de menor de 18 anos sem o Termo de Consentimento ou determinação legal. Sempre que possível e sem risco, você será informado do motivo e poderá apresentar esclarecimentos pelos canais oficiais.'),
        p('9.4. Se a conta do Treinador for encerrada, os Alunos serão avisados pelos canais oficiais e poderão pedir a portabilidade ou a exclusão dos seus dados.'),
        p('9.5. Após a exclusão, os dados são tratados como descrito na Política de Privacidade.'),
      ],
    },
    {
      id: 'propriedade-intelectual',
      titulo: '10. Propriedade intelectual',
      blocos: [
        p('10.1. O software, a identidade visual e os textos da plataforma são protegidos pela legislação de propriedade intelectual. O uso da plataforma não transfere esses direitos a você.'),
        p('10.2. **Os dados e os vídeos que você registra continuam sendo seus.** Você autoriza o seu armazenamento e a sua exibição **apenas** para o acompanhamento esportivo, como descrito na Política de Privacidade.'),
      ],
    },
    {
      id: 'responsabilidades',
      titulo: '11. Responsabilidades',
      blocos: [
        p('11.1. Cada Usuário é responsável pela veracidade dos dados que informa, pela guarda da sua senha e pelo uso da sua conta.'),
        p('11.2. O Controlador responde pela proteção dos dados nos termos da LGPD e adota as medidas de segurança descritas na Política de Privacidade.'),
        p('11.3. O Controlador não responde por decisões de treino tomadas pelo Treinador ou pelo Aluno, nem por danos decorrentes de dados falsos informados pelo Usuário ou do uso em desacordo com estes Termos.'),
        p('11.4. O serviço é **gratuito**. Nada nestes Termos afasta direitos garantidos por lei aos Usuários.'),
      ],
    },
    {
      id: 'alteracoes',
      titulo: '12. Alterações destes Termos',
      blocos: [
        p('12.1. Quando estes Termos ou a Política de Privacidade mudarem, **o número da versão será atualizado** e a data de vigência informada no topo.'),
        p('12.2. No acesso seguinte, você verá a nova versão e **precisará aceitá-la para continuar** usando a plataforma. Se não concordar, pode sair da conta e pedir a exclusão.'),
        p('12.3. Se você estiver lendo uma versão anterior quando uma nova for publicada, o aceite da versão antiga **não será registrado** e a versão vigente será exibida para um novo aceite.'),
      ],
    },
    {
      id: 'disposicoes-gerais',
      titulo: '13. Disposições gerais',
      blocos: [
        p('13.1. Se alguma cláusula for considerada inválida, as demais continuam válidas.'),
        p('13.2. A tolerância com o descumprimento de alguma regra não significa renúncia ao direito de exigi-la.'),
        p('13.3. Estes Termos são regidos pelas **leis brasileiras**, em especial o Marco Civil da Internet (Lei nº 12.965/2014), a LGPD (Lei nº 13.709/2018) e o Estatuto da Criança e do Adolescente (Lei nº 8.069/1990).'),
        p('13.4. **Foro:** fica eleito o foro de **Brasília/DF**.'),
        p(`13.5. **Contato:** ${CANAL}.`),
      ],
    },
  ],
  historico: `Versão ${VERSAO_DOCUMENTOS_LEGAIS} (vigente a partir de ${VIGENCIA}): primeira versão oficial, com o cadastro de atletas menores de 18 anos mediante o Termo de Consentimento do responsável legal.`,
}

export const POLITICA_DE_PRIVACIDADE: DocumentoLegal = {
  titulo: 'Política de Privacidade',
  caminho: '/politica-de-privacidade',
  vigencia: VIGENCIA,
  resumo: [
    'Usamos seus dados **só para o acompanhamento esportivo** no Space Jam.',
    '**O Aluno vê apenas os próprios dados. O Treinador vê apenas os dados dos Alunos vinculados a ele.**',
    'Tratamos **dados de saúde** (histórico de lesões, dores e restrições físicas), que são **dados sensíveis**, e **vídeos de execução** (imagem e voz), que são **opcionais**.',
    'Atletas **menores de 18 anos** só usam a plataforma com o **Termo de Consentimento assinado pelo responsável legal**.',
    '**Não vendemos, não alugamos e não usamos seus dados para publicidade.** O aplicativo **não usa cookies**.',
    'Você pode **consultar, corrigir, levar e excluir** seus dados. Pedidos são atendidos em até 15 dias.',
  ],
  secoes: [
    {
      id: 'controlador',
      titulo: '1. Quem é o controlador e como falar conosco',
      blocos: [
        p('1.1. O **controlador** dos seus dados pessoais, isto é, quem decide como eles são tratados (art. 5º, VI, da LGPD), é:'),
        lista(
          `**Nome:** ${CONTROLADOR}, pessoa física, treinador responsável`,
          '**CPF:** 078.\\*\\*\\*.\\*\\*\\*-36',
          '**Endereço:** QNM 24, Conjunto L, Casa 16, Brasília/DF',
        ),
        p(`1.2. **Encarregado pelo tratamento de dados:** o próprio Controlador, ${CONTROLADOR}.`),
        p(`1.3. **Canais oficiais** para pedidos de acesso, correção, portabilidade, revogação ou exclusão: ${CANAL}.`),
        p('1.4. **Operadores:** a **equipe de desenvolvimento** do projeto mantém a infraestrutura técnica (hospedagem, banco de dados, armazenamento de vídeos e segurança) e trata os dados apenas para esse fim, conforme as instruções do Controlador.'),
      ],
    },
    {
      id: 'abrangencia',
      titulo: '2. A quem esta Política se aplica',
      blocos: [
        lista(
          '**Aluno (atleta):** pessoa que se cadastra com o código de convite do Treinador. Se tiver menos de 18 anos, com o Termo de Consentimento do responsável legal (seção 10).',
          '**Responsável legal:** pai, mãe ou responsável que assina o Termo de Consentimento do atleta menor de 18 anos.',
          '**Treinador:** único treinador da plataforma, cadastrado com o código de ativação.',
          '**Visitante:** quem acessa as páginas públicas (login, cadastro, Termos de Uso e esta Política).',
        ),
      ],
    },
    {
      id: 'dados',
      titulo: '3. Dados que tratamos',
      blocos: [
        {
          tipo: 'tabela',
          legenda: 'Categorias de dados pessoais tratados, titulares e finalidades',
          cabecalho: ['Categoria', 'Dados', 'De quem', 'Para quê'],
          linhas: [
            ['Cadastro', 'Nome, sobrenome, apelido, e-mail, telefone, data de nascimento', 'Aluno (telefone opcional) e Treinador (telefone obrigatório)', 'Criar e identificar a conta, verificar a idade e manter contato sobre o acompanhamento'],
            ['Perfil esportivo', 'Altura, peso, envergadura, frequência semanal de atividade física, objetivos', 'Aluno', 'Permitir que o Treinador planeje e acompanhe o treinamento'],
            ['Treinos', 'Planejamentos, treinos, status de execução, dificuldade percebida, feedback do Aluno e avaliações do Treinador', 'Aluno e Treinador', 'Registrar e acompanhar a evolução do treinamento'],
            ['**Dados de saúde (sensíveis)**', 'Histórico de lesões, dores e restrições físicas', 'Aluno', 'Adequar os treinos à condição física do atleta e prevenir lesões'],
            ['**Vídeos de execução (opcionais)**', 'Imagem e voz gravadas nos vídeos enviados', 'Aluno', 'Permitir que o Treinador avalie a execução dos exercícios'],
            ['Consentimento do responsável', 'Confirmação, no cadastro, de que o responsável assinou o Termo de Consentimento, com data e hora', 'Aluno menor de 18 anos', 'Comprovar o requisito do art. 14 da LGPD'],
            ['Vínculo', 'Treinador vinculado; código de convite do Treinador', 'Aluno e Treinador', 'Incluir o Aluno na carteira do Treinador e isolar os dados de cada carteira'],
            ['Credencial', 'Senha, guardada só como resumo criptográfico (hash)', 'Aluno e Treinador', 'Autenticar o acesso'],
            ['Registro de aceite', 'Identificador do usuário, versão aceita, data, hora e origem do aceite', 'Aluno e Treinador', 'Comprovar o aceite e bloquear o acesso sem aceite da versão vigente'],
            ['Dados técnicos', 'Identificadores da sessão, datas de emissão e expiração, avisos de feedback e pedidos de recuperação de senha', 'Aluno e Treinador', 'Manter a sessão, avisar sobre feedbacks e proteger a conta'],
          ],
        },
        p('3.1. **Dados de saúde.** O histórico de lesões, dores e restrições físicas é **dado pessoal sensível** (art. 5º, II, e art. 11 da LGPD). É registrado pelo Treinador a partir das informações do Aluno, consultado apenas pelos dois e usado só para o acompanhamento esportivo.'),
        p('3.2. **Vídeos de execução.** O envio é **opcional**. Os vídeos ficam em armazenamento **privado** e só abrem por um **link temporário de 10 minutos**, gerado para o próprio Aluno ou para o Treinador. Depois que o Treinador avalia um vídeo, ele não pode mais ser substituído.'),
        p('3.3. **O que não coletamos:** localização, contatos do seu celular ou dados para publicidade.'),
      ],
    },
    {
      id: 'bases-legais',
      titulo: '4. Por que podemos tratar seus dados (bases legais)',
      blocos: [
        {
          tipo: 'tabela',
          legenda: 'Finalidades do tratamento e bases legais da LGPD',
          cabecalho: ['Finalidade', 'Base legal (LGPD)'],
          linhas: [
            ['Cadastro, autenticação, vínculo com o Treinador e acompanhamento esportivo', '**Execução de contrato** do qual você é parte, isto é, os Termos de Uso (art. 7º, V)'],
            ['Dados de saúde (lesões, dores e restrições físicas)', '**Consentimento específico e destacado** do titular ou do responsável legal (art. 11, I)'],
            ['Vídeos de execução (imagem e voz)', '**Consentimento** (art. 7º, I), manifestado no envio voluntário de cada vídeo'],
            ['Dados de atleta menor de 18 anos', '**Consentimento específico de pelo menos um responsável legal**, pelo Termo de Consentimento, no melhor interesse do adolescente (art. 14)'],
            ['Registro do aceite e da confirmação do responsável', '**Exercício regular de direitos** e comprovação do consentimento (art. 7º, VI, e art. 8º, § 2º)'],
            ['Segurança da conta, controle de sessão e prevenção de fraudes', '**Legítimo interesse** (art. 7º, IX), limitado ao necessário, e dever de segurança (art. 46)'],
            ['Cumprimento de obrigação legal ou ordem de autoridade', '**Obrigação legal** (art. 7º, II)'],
          ],
        },
      ],
    },
    {
      id: 'acesso',
      titulo: '5. Quem tem acesso aos seus dados',
      blocos: [
        p('5.1. **Você:** acessa os seus próprios dados.'),
        p('5.2. **O Treinador:** acessa os dados **apenas dos Alunos vinculados à carteira dele**. Um Treinador sem vínculo com você não tem acesso.'),
        p('5.3. **Outros Alunos:** **nunca** acessam seus dados.'),
        p('5.4. **Equipe de desenvolvimento:** pode acessar dados apenas para suporte, manutenção, segurança e atendimento a pedidos de titulares, com dever de sigilo.'),
        p('5.5. **Hospedagem:** os dados e os vídeos ficam em provedores de infraestrutura em nuvem contratados para a operação da plataforma. Se houver servidores fora do Brasil, a transferência internacional segue os arts. 33 a 36 da LGPD.'),
        p('5.6. **Autoridades:** apenas mediante obrigação legal ou ordem judicial.'),
        p('5.7. **Não vendemos, não alugamos e não compartilhamos seus dados com anunciantes.**'),
      ],
    },
    {
      id: 'cookies',
      titulo: '6. Cookies e armazenamento no seu navegador',
      blocos: [
        p('6.1. **O aplicativo Space Jam não grava cookies** no navegador de Alunos e do Treinador.'),
        p('6.2. **O que fica guardado no armazenamento local (localStorage) do seu navegador, por ser necessário:**'),
        lista(
          'os **tokens da sua sessão**, para manter você conectado. Eles são apagados quando você sai da conta;',
          'a **sua escolha sobre recursos opcionais**, para que ela seja respeitada.',
        ),
        p('6.3. **Recursos opcionais (estatística ou monitoramento):**'),
        lista(
          '**hoje a plataforma não usa nenhum**;',
          'ficam **desativados até você permitir expressamente** em **Conta → Preferências de privacidade**, onde você também pode **revogar** a permissão quando quiser;',
          'a escolha vale **para o navegador em que foi feita**. Se você limpar os dados do navegador ou trocar de aparelho, volta ao padrão "não permitir";',
          'se algum recurso opcional for adotado, esta Política será atualizada antes, informando qual é, quem o fornece e para quê.',
        ),
        p('6.4. **Fontes tipográficas do Google.** Algumas telas carregam fontes dos servidores do **Google** (Google Fonts). Ao abrir essas telas, o seu navegador informa ao Google dados técnicos como o **endereço IP**, o que pode envolver **transferência internacional de dados**. O Space Jam não envia ao Google nenhum dado da sua conta.'),
        p('6.5. A área administrativa, de acesso restrito, usa cookies técnicos de sessão e de segurança, estritamente necessários ao seu funcionamento.'),
      ],
    },
    {
      id: 'seguranca',
      titulo: '7. Como protegemos seus dados',
      blocos: [
        lista(
          '**Senhas** são guardadas apenas como hash criptográfico com sal (PBKDF2-SHA256): ninguém consegue lê-las, e elas nunca são exibidas.',
          '**Acesso só com login.** A sessão expira após **30 minutos** e pode ser renovada automaticamente por até **1 dia**. **"Sair da conta"** invalida a sessão também no servidor.',
          '**Separação por perfil e por vínculo:** permissões distintas para Aluno e Treinador e isolamento entre carteiras.',
          '**Vídeos privados:** sem link público; cada visualização usa um link temporário de 10 minutos.',
          '**Sem aceite, sem acesso:** as funções ficam bloqueadas enquanto a versão vigente destes documentos não for aceita.',
          '**Mensagens de erro de login** não revelam se o erro está no apelido/e-mail ou na senha.',
          '**Conexão criptografada (HTTPS)** em produção.',
        ),
        p('**Incidentes de segurança:** se ocorrer um incidente que possa causar risco ou dano relevante, comunicaremos a **ANPD** e os titulares afetados, conforme o art. 48 da LGPD.'),
      ],
    },
    {
      id: 'retencao',
      titulo: '8. Por quanto tempo guardamos seus dados',
      blocos: [
        p('8.1. Enquanto a sua conta existir.'),
        p(`8.2. **Na exclusão da conta ou na revogação do consentimento**, eliminamos definitivamente os seus dados pessoais, inclusive vídeos e dados de saúde, em até ${PRAZO} do pedido, ressalvado o que a lei exigir guardar (art. 16 da LGPD). O histórico de aceite dos documentos é mantido **anonimizado**, sem identificar você.`),
        p('8.3. **Cópias de segurança (backup)** mantidas pelos provedores de infraestrutura podem conter os dados até serem sobrescritas automaticamente; nesse período, não são usadas para nenhuma outra finalidade.'),
        p('8.4. **Termo de Consentimento em papel ou PDF:** fica guardado pelo Controlador em pasta de acesso restrito enquanto a conta do atleta existir, e é eliminado junto com ela.'),
      ],
    },
    {
      id: 'direitos',
      titulo: '9. Seus direitos e como exercê-los',
      blocos: [
        p('A LGPD (art. 18) garante a você e, no caso de menor de 18 anos, ao seu responsável legal:'),
        {
          tipo: 'tabela',
          legenda: 'Direitos do titular e como exercê-los',
          cabecalho: ['Direito', 'Como exercer'],
          linhas: [
            ['Confirmar se tratamos seus dados e acessá-los', 'Aluno: **Minha conta**. Ou pelos canais oficiais'],
            ['Corrigir dados incompletos, inexatos ou desatualizados', 'Aluno: **Minha conta → Editar dados**. Ou pelos canais oficiais'],
            ['Anonimizar, bloquear ou eliminar dados desnecessários ou excessivos', 'Pelos canais oficiais'],
            ['**Excluir sua conta e seus dados**', `Aluno: **Conta → Excluir meus dados**. Ou pelos canais oficiais, em até ${PRAZO}. Exclusão **irreversível**`],
            ['Portabilidade dos dados', 'Pelos canais oficiais'],
            ['Saber com quem compartilhamos', 'Seção 5 ou pelos canais oficiais'],
            ['Revogar um consentimento (inclusive o do responsável legal)', `Pelos canais oficiais; os dados são eliminados em até ${PRAZO}`],
            ['Opor-se a tratamento irregular', 'Pelos canais oficiais'],
            ['Peticionar à ANPD', 'www.gov.br/anpd'],
          ],
        },
        p(`9.1. **Prazos:** todas as solicitações são atendidas em até ${PRAZO} do pedido.`),
        p('9.2. Para proteger você, podemos pedir confirmação de identidade antes de atender o pedido.'),
        p('9.3. **Decisões automatizadas:** o Space Jam **não toma decisões automatizadas** sobre você.'),
      ],
    },
    {
      id: 'menores',
      titulo: '10. Crianças e adolescentes',
      blocos: [
        p('10.1. O tratamento de dados de atleta **menor de 18 anos** segue o art. 14 da LGPD e o ECA, sempre no **melhor interesse** do adolescente.'),
        p('10.2. **Como funciona:**'),
        lista(
          'o pai, a mãe ou o responsável legal **assina previamente** o **Termo de Consentimento para Tratamento de Dados de Atleta Menor de 18 Anos**;',
          'o termo assinado é entregue ao Treinador **em papel ou em PDF assinado pelo gov.br** e guardado em **pasta de acesso restrito**;',
          'no cadastro, o atleta **confirma obrigatoriamente** que o termo foi entregue. A plataforma registra essa confirmação com **data e hora**. Sem ela, a conta não é criada.',
        ),
        p(`10.3. ${MODELO_TERMO}.`),
        p(`10.4. O responsável legal pode, a qualquer momento, **acessar, corrigir ou pedir a exclusão** dos dados do atleta e **revogar o consentimento** pelos canais oficiais. Os dados são eliminados em até ${PRAZO}.`),
        p('10.5. Se for identificada uma conta de menor de 18 anos sem o Termo de Consentimento, ela será suspensa e os dados eliminados.'),
      ],
    },
    {
      id: 'alteracoes',
      titulo: '11. Alterações desta Política',
      blocos: [
        p('11.1. Quando esta Política ou os Termos de Uso mudarem, **o número da versão é atualizado**. Os dois documentos compartilham a mesma versão.'),
        p('11.2. No acesso seguinte, você verá a nova versão e **precisará aceitá-la para continuar**. Guardamos o registro de cada aceite com versão, data e hora.'),
      ],
    },
    {
      id: 'contato',
      titulo: '12. Contato e foro',
      blocos: [
        p(`Dúvidas, pedidos ou reclamações: ${CANAL}.`),
        p('Se não ficar satisfeito com a resposta, você pode procurar a **Autoridade Nacional de Proteção de Dados (ANPD)**. Fica eleito o foro de **Brasília/DF**.'),
      ],
    },
  ],
  historico: `Versão ${VERSAO_DOCUMENTOS_LEGAIS} (vigente a partir de ${VIGENCIA}): primeira versão oficial, com dados de saúde, vídeos de execução e o consentimento do responsável para atletas menores de 18 anos.`,
}

const MARCA_PENDENCIA = /\[\[[^\]]+\]\]/g

function textosDe(documento: DocumentoLegal): string[] {
  return [
    documento.vigencia,
    ...documento.resumo,
    ...documento.secoes.flatMap(secao => [secao.titulo, ...secao.blocos.flatMap(bloco => {
      if (bloco.tipo === 'paragrafo') return [bloco.texto]
      if (bloco.tipo === 'lista') return bloco.itens
      return [...bloco.cabecalho, ...bloco.linhas.flat()]
    })]),
  ]
}

/** Quantidade de pendências [[...]] ainda abertas. A publicação oficial exige zero. */
export function contarPendencias(documento: DocumentoLegal): number {
  return textosDe(documento).reduce((total, texto) => total + (texto.match(MARCA_PENDENCIA)?.length ?? 0), 0)
}
