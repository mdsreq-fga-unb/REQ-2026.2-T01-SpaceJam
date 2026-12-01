# Regras de negócio

Condições que orientam permissões e comportamentos do produto. Abra uma regra para ler sua declaração e consultar os requisitos relacionados. Cada regra é mantida em um único registro.

[Catálogo funcional](requisitos.md) · [Critérios de aceitação](criterios_aceitacao.md)

<p class="sj-reference-status">Em revisão: o fluxo de cadastro de menores de idade (RN16) ainda precisa de confirmação.</p>

## Consultar regras

## RN01 · Treinador Único com Código de Ativação {#rn01}
 
A plataforma permite o cadastro de apenas um usuário com o perfil "Treinador", mediante código de ativação definido na implantação e entregue ao treinador. Caso já exista um treinador cadastrado, novos cadastros desse perfil não ficam disponíveis e são bloqueados pelo sistema. Caso o código informado seja inválido, o cadastro é rejeitado sem criar a conta (detalhes de validação e mensagens de interface constam nos critérios de aceitação da US02).

 
## RN02 · Vínculo Obrigatório do Aluno pelo Código do Treinador {#rn02}
 
O cadastro de uma conta com perfil "Aluno" exige o código do treinador, gerado automaticamente no cadastro do treinador e exibido no perfil dele. O código vincula o aluno automaticamente à carteira do treinador no ato do registro.
 
## RN03 · Isolamento de Dados da Carteira do Treinador {#rn03}
 
Os dados, treinos e mídias dos alunos pertencem à carteira do treinador e só podem ser visualizados, planejados e avaliados por ele. Um aluno pode acessar exclusivamente os seus próprios registros, sem visibilidade sobre dados de outros alunos.
 
## RN04 · Segregação de Edição Cadastral e Clínica {#rn04}
 
Cada usuário possui permissão para editar apenas seus próprios dados pessoais básicos; no caso do atleta, isso inclui suas métricas corporais primárias (nome, apelido, contato, altura, peso, envergadura e foto) e seus objetivos. O treinador também pode registrar e editar os objetivos do atleta. O registro e a edição de histórico de lesões e testes de aptidão física são prerrogativas exclusivas do treinador.
 
## RN05 · Política de Exclusão de Conta e Dados (LGPD) {#rn05}
 
O aluno autenticado pode solicitar a exclusão da própria conta e dos seus dados pessoais, vídeos e feedbacks. A solicitação exibe um aviso de que a ação é irreversível e só é executada após confirmação explícita. Depois da exclusão, as credenciais antigas deixam de dar acesso e os vídeos são removidos do armazenamento. Dados que precisem ser mantidos por obrigação legal são anonimizados ou retidos apenas pelo prazo exigido. A exclusão também atende à revogação do consentimento do responsável [RN16](#rn16).
 
## RN06 · Estrutura e Ciclo de Vida dos Exercícios {#rn06}

Um planejamento de treinamento é composto por treinos, os quais organizam exercícios selecionados da biblioteca com seus respectivos parâmetros de execução (séries, repetições ou duração). Todo exercício inicia com o estado **"A fazer"**; após a execução, o aluno pode alterá-lo para **"Feito"** (ou retorná-lo para **"A fazer"** enquanto não avaliado), sem exigir o envio de vídeo. Cabe exclusivamente ao treinador validá-lo como **"Concluído"** ou devolvê-lo como **"Corrigir/Refazer"**. Ao receber **"Corrigir/Refazer"**, o aluno realiza nova tentativa e marca **"Feito"** novamente; as tentativas anteriores e seus feedbacks são preservados no histórico. Um exercício **"Concluído"** não pode mais ser alterado pelo aluno.

## RN07 · Estados e Conclusão do Treino {#rn07}

O estado do treino resulta da situação de seus exercícios (RN06). Enquanto houver exercício que não esteja "Feito" ou "Concluído", o treino permanece **"Em andamento"**. Quando todos os exercícios estiverem "Feito" ou "Concluído", o aluno pode marcar o treino como **"Feito"**, que fica aguardando validação. Cabe exclusivamente ao treinador registrar a conclusão formal do treino (**"Concluído"**), com base em análise presencial ou dos vídeos enviados; ao fazê-lo, os exercícios ainda não validados passam para "Concluído". Se o treinador devolver algum exercício como **"Corrigir/Refazer"**, o treino volta para "Em andamento".

## RN08 · Escala e Vigência da Percepção de Dificuldade {#rn08}

O registro da percepção de dificuldade de um exercício pelo aluno deve obedecer à escala inteira fixa de **1 a 5**. O aluno pode registrar e alterar a nota enquanto o exercício não estiver **"Concluído"** e o treino correspondente não estiver **"Concluído"**. Em nova tentativa (após "Corrigir/Refazer"), a nota pode ser registrada novamente.

## RN09 · Limite de Mídia por Submissão de Exercício {#rn09}
 
Cada tentativa de envio [RN32](#rn32) aceita exatamente 1 (um) arquivo de vídeo, nos formatos `.mp4` ou `.mov`, com duração máxima de **60 segundos** e tamanho máximo de **50 MB**. Uma nova tentativa só é aberta quando o treinador devolve o exercício para "Corrigir/Refazer" [RN06](#rn06).
 
## RN10 · Imutabilidade de Vídeo Após Feedback {#rn10}
 
O aluno pode substituir o vídeo da tentativa atual somente enquanto o treinador não tiver registrado feedback sobre ela. Depois do feedback, o vídeo dessa tentativa não pode mais ser alterado.
 
## RN11 · Exclusividade do Treinador sobre o Feedback {#rn11}
 
Somente o treinador registra e edita o feedback textual vinculado a uma tentativa de vídeo do aluno [RN32](#rn32). O texto do feedback não pode ficar vazio nem conter só espaços. O aluno apenas consulta esse feedback. No MVP não há exclusão de feedback.

## RN12 · Política de Recuperação de Senha {#rn12}

A redefinição de senha esquecida ocorre por link enviado ao e-mail cadastrado, válido por 1 hora e de uso único. Um novo pedido invalida o link anterior. A resposta ao pedido é a mesma para e-mail cadastrado ou não, sem revelar se ele existe. A nova senha deve atender à política da [RN24](#rn24).

## RN13 · Integridade Referencial na Exclusão de Planejamentos e Exercícios {#rn13}
 
A exclusão de um exercício da biblioteca ou de um planejamento de treino deve preservar intactos o histórico e os registros de treinos já realizados pelos alunos, impedindo apenas sua utilização em novas prescrições.
 
## RN14 · Gestão da Biblioteca de Exercícios {#rn14}
 
A biblioteca de exercícios é única e acessível somente ao treinador. O cadastro, a consulta, a pesquisa e a edição de exercícios, vídeos-base, erros comuns e orientações corretivas são restritos a ele. O aluno vê os exercícios apenas nos treinos prescritos para ele, com os dados vigentes no momento da prescrição [RN23](#rn23).
 
## RN15 · Obrigatoriedade de Aceite dos Termos e Privacidade {#rn15}
 
O acesso às funcionalidades da plataforma é condicionado ao aceite expresso dos Termos de Uso e da Política de Privacidade vigentes no cadastro ou primeiro acesso (com registro de data e versão), sendo exigido novo aceite sempre que houver atualização dos termos.
 
## RN16 · Consentimento do Responsável para Aluno Menor de Idade {#rn16}

O aluno com menos de 18 anos, identificado pela data de nascimento, só recebe o código do treinador depois que um responsável legal assina o termo de consentimento entregue pelo treinador. O termo cobre os dados cadastrais, os dados de saúde (lesões) e os vídeos de execução, e o treinador guarda o documento assinado. No cadastro, o aluno menor declara que o termo foi assinado; sem essa declaração, o cadastro não é concluído. A revogação do consentimento segue a exclusão de dados da [RN05](#rn05).
 
## RN17 · Unicidade do Feedback do Aluno por Exercício {#rn17}
 
Cada aluno pode ter no máximo **1 (um)** feedback textual por exercício em cada treino. Para alterar o que escreveu, o aluno edita esse feedback em vez de criar um novo.
 
## RN18 · Visibilidade do Feedback do Aluno {#rn18}
 
O feedback do aluno só pode ser visto pelo próprio aluno e pelo treinador.
 
## RN19 · Obrigatoriedade e Limite do Feedback do Aluno {#rn19}
 
O feedback do aluno não pode estar vazio nem ter só espaços em branco, e tem no máximo **1.000 caracteres**.
 
## RN20 · Autoria e Vigência da Edição do Feedback do Aluno {#rn20}
 
Só o aluno que escreveu o feedback pode registrá-lo e editá-lo, e apenas enquanto o exercício e o treino correspondentes não estiverem **"Concluído"**, o que inclui o período em que o exercício está devolvido para **"Corrigir/Refazer"**. A edição substitui o texto anterior, sem histórico de versões, e o feedback passa a indicar que foi editado. O treinador consulta o feedback do aluno, mas nunca o edita nem exclui.
 
## RN21 · Preservação do Feedback do Aluno no Histórico {#rn21}
 
O feedback do aluno faz parte do histórico do treino. No MVP, o aluno não pode excluí-lo; o feedback só é removido pela exclusão de dados do titular [RN05](#rn05). Depois que o treino é concluído, o feedback fica somente para leitura e continua disponível para consulta do treinador.

## RN22 · Dados Obrigatórios do Exercício {#rn22}
 
Todo exercício da biblioteca deve ter nome, fundamento e objetivo preenchidos. São opcionais, e independentes entre si:as orientações, os erros comuns, o vídeo-base, o título do vídeo-base (até 120 caracteres), a descrição do vídeo-base (até 500 caracteres). O fundamento é escolhido de uma lista fechada: Arremesso, Drible, Passe, Defesa, Rebote e Condicionamento físico.
 
## RN23 · Preservação do Exercício Prescrito {#rn23}
 
Ao ser incluído em um treino, o exercício é registrado no treino com os dados vigentes naquele momento. A edição posterior do exercício na biblioteca vale apenas para novas prescrições e não altera treinos já prescritos, em andamento ou concluídos.

## RN24 · Credenciais e Unicidade de Identificadores {#rn24}

A senha de qualquer usuário deve ter no mínimo 6 caracteres e, na troca, ser diferente da atual. O aluno entra com apelido e senha; o treinador entra com e-mail e senha. O apelido e o e-mail são únicos no sistema. Em caso de falha no login, a mensagem não informa qual dos dois dados está incorreto.

## RN25 · Dados Obrigatórios de Cadastro {#rn25}

O cadastro do aluno exige: código do treinador, nome, sobrenome, apelido, e-mail, data de nascimento, altura(centímetros), envergadura(centímetros), com duas casas decimais; peso, em quilogramas, com duas casas decimais; frequência de atividade física, em dias por semana, de 1 a 7; objetivos (até 500 caracteres) e senha. O cadastro do treinador exige código de ativação, nome, sobrenome, apelido, telefone, e-mail e senha. Nos dois cadastros, o aceite dos termos [RN15](#rn15) é obrigatório. Para o aluno menor de idade, também é obrigatória a declaração da [RN16](#rn16).

## RN26 · Consulta de Dados Cadastrais {#rn26}

A consulta de dados cadastrais mostra os dados do cadastro (RN25), os objetivos e o histórico de lesões, sempre somente para leitura, e nunca expõe credenciais (senha ou tokens). O aluno consulta apenas os próprios dados e é identificado pela sessão, sem informar ID. O treinador consulta apenas os alunos da sua carteira (RN03).
 
## RN27 · Planejamento Vigente Único {#rn27}

Cada aluno possui no máximo um planejamento vigente. A criação de um novo planejamento pelo treinador encerra automaticamente o vigente anterior, que passa ao histórico do aluno. Os treinos do planejamento encerrado são preservados no estado em que se encontravam e ficam somente para leitura (RN13). Novos treinos só podem ser criados em um planejamento vigente.
 
## RN28 · Histórico de Lesões do Aluno {#rn28}

O histórico de lesões é uma lista de registros do aluno. Cada registro tem uma descrição obrigatória (de 1 a 300 caracteres, sem ser só espaços) e a data de registro gerada pelo sistema. Novos registros se somam aos anteriores. Só o treinador registra (RN04), e o aluno apenas consulta (RN26). No MVP não há edição nem exclusão de registros.
 
## RN29 · Edição de Treino Prescrito {#rn29}

O treinador pode editar o nome e os exercícios de um treino de planejamento vigente enquanto o treino não estiver "Concluído". Exercícios incluídos na edição são copiados da biblioteca no momento da inclusão (RN23). Se o treino estiver "Feito", incluir um exercício o devolve para "Em andamento". Treinos "Concluídos" ou de planejamentos no histórico ficam somente para leitura (RN13, RN27).
 
## RN30 · Edição de Planejamento {#rn30}

O treinador pode alterar o nome de um planejamento vigente de um aluno da sua carteira e remover dele os treinos ainda não executados, isto é, os que estão "Em andamento". O aluno vinculado não muda. Treinos executados não podem ser removidos (RN13), e planejamentos no histórico ficam somente para leitura (RN27).
 
## RN31 · Erros Comuns e Orientações Corretivas {#rn31}

Erros comuns e orientações corretivas pertencem a um exercício da biblioteca. Cada erro exige uma orientação corretiva de até 1.000 caracteres. Só o treinador cadastra, edita, associa ou remove esses pares (RN14). O aluno vê os pares apenas nos exercícios prescritos nos seus treinos, com os dados copiados no momento da prescrição (RN23), e nunca acessa a biblioteca. A ausência de pares não impede a consulta nem a prescrição do exercício (RN22).
 
## RN32 · Vídeo e Feedback por Tentativa {#rn32}

Cada envio de vídeo do aluno é uma tentativa vinculada a um exercício do treino. O feedback do treinador fica associado a uma única tentativa. Uma nova tentativa só é aberta quando o treinador devolve o exercício para "Corrigir/Refazer" ([RN06](#rn06), [RN09](#rn09)). Ela começa sem feedback e não herda o feedback da anterior. As tentativas anteriores, com os respectivos feedbacks, continuam disponíveis para consulta.