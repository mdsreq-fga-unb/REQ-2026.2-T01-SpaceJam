# 7. Interação entre Equipe e Cliente

Esta seção apresenta como a equipe organiza o trabalho, mantém a comunicação com o cliente e registra as decisões e validações do projeto. A organização acompanha a abordagem híbrida adotada pela equipe, com ciclo de vida iterativo e incremental e processo RAD, preservando a autoria das contribuições e a rastreabilidade entre atividades, artefatos e feedbacks.

## 7.1 Composição e Responsabilidades

A equipe **Stakeholders Anônimos** é composta por seis integrantes:

| Integrante |
| --- |
| Anderson Fernandes da Silva |
| Guilherme Ferreira Mendes |
| Júlia Amanda Silva Lima |
| Luiz Henrique Pessato da Mota |
| Paulo Sergio Rabelo Santana Rios |
| Thiago Alencar de Oliveira |

A distribuição inicial das frentes de trabalho é:

| Frente | Referência | Apoio inicial (rotativo) | Responsabilidade concreta |
| --- | --- | --- | --- |
| Comunicação com o cliente | Júlia | Paulo | Preparar pautas e perguntas, apresentar os artefatos ao cliente e registrar respostas, decisões e pendências. |
| Backlog, prioridades e rastreabilidade | Guilherme | Anderson | Organizar itens, prioridades, dependências e impedimentos; manter as ligações entre objetivos, requisitos, itens do backlog, protótipos, testes e feedbacks. |
| Declaração e revisão de requisitos | Thiago | Guilherme | Revisar as declarações de requisitos, esclarecer ambiguidades e sobreposições e preparar critérios de aceitação com a equipe. |
| Prototipação e design com usuários | Júlia | Luiz | Preparar telas e fluxos, apresentar ao cliente e aos usuários envolvidos e registrar os ajustes decorrentes da validação. |
| Arquitetura | Luiz | Anderson | Propor e documentar componentes, dados, integrações, permissões e decisões técnicas; revisar a proposta com a equipe antes da implementação. |
| Qualidade | Anderson | Thiago | Preparar testes e checklists a partir dos critérios de aceitação, revisar as entregas e registrar problemas e correções. |
| Privacidade | Guilherme | Luiz | Revisar permissões de acesso, dados e vídeos utilizados pelo sistema e requisitos de consentimento e proteção das informações. |
| Integração e entrega | Paulo | Júlia | Consolidar as mudanças e conferir testes, navegação, documentação e funcionamento integrado antes de preparar cada entrega. |

A pessoa de referência acompanha e organiza a frente; o trabalho permanece compartilhado. O responsável por executar cada atividade pode ser outro integrante e deve constar no item do quadro de acompanhamento, com data prevista, estado e artefatos relacionados.

No início de cada iteração, a equipe revisará a distribuição e trocará os apoios conforme a disponibilidade e o trabalho previsto. O apoio anterior repassará atividades em andamento, evidências e pendências ao novo apoio. As referências também poderão mudar mediante ajuste registrado no quadro e na ata do planejamento.

<span id="72-organizacao-do-trabalho-e-acompanhamento"></span>

## 7.2 Organização do Trabalho e Acompanhamento {#quadro-de-acompanhamento}

O acompanhamento do trabalho usa três registros, cada um com uma função:

| Registro | O que acompanha | Onde consultar |
| --- | --- | --- |
| Planilha de Acompanhamento de USs | Estado de cada história de usuário (`A fazer` a `Concluído`), responsáveis e validação com o cliente. É a referência para o estado dos itens. | [Planilha de Acompanhamento de USs](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0) |
| Frames de iteração no Miro | Distribuição das histórias por iteração e por dupla ("Iteração 1" a "Iteração 4" e "Divisão de USs"). | [Quadro no Miro](https://miro.com/app/board/uXjVHrFoSVo=/) · [situação de cada visualização](artefatos_miro.md#situacao-das-visualizacoes) |
| Issues e pull requests no GitHub | Correções, mudanças de escopo e pendências: cada mudança tem uma issue com a origem e um PR com os arquivos alterados e a revisão de outro integrante. | [Issues](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues) · [Pull requests](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pulls) |

O **GitHub Projects**, previsto na versão 0.5 desta seção, foi descontinuado; a substituição está registrada em [Engenharia de Requisitos](engenharia_requisitos.md) (versão 1.3, 16/11/2026). O widget [Quadro Kanban no Miro](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764643760014086) guarda as tarefas de documentação das primeiras entregas e é mantido como histórico.

Uma mudança de escopo ou pendência percorre esses registros nesta ordem: a issue registra a origem; o PR altera as fichas e os artefatos afetados; o [backlog](backlog.md) e a planilha recebem o novo estado; e o [Registro de mudanças](backlog.md#registro-de-mudancas) liga tudo isso. O exemplo completo é a [MUD-01](backlog.md#mud-01).

O planejamento segue os ciclos iterativos e incrementais do RAD: planejamento de requisitos, design do usuário, construção e cutover. Para acompanhar os itens, o fluxo previsto distingue os seguintes estados:

1. **A fazer:** atividade priorizada e ainda não iniciada;
2. **Em andamento:** atividade em execução por um responsável identificado;
3. **Em revisão:** conteúdo submetido à análise de outro integrante;
4. **Em validação:** artefato que depende da avaliação do cliente, de atletas ou da orientação da disciplina;
5. **Bloqueado:** item que não pode avançar, acompanhado do motivo do impedimento;
6. **Concluído:** atividade revisada, validada quando necessário e registrada no repositório.

A planilha e os frames de iteração devem permitir identificar responsáveis, prazos, dependências e impedimentos. A equipe revisará o fluxo semanalmente e poderá ajustar prioridades conforme o feedback recebido e a capacidade disponível.

A equipe utiliza o **RAD**, conforme a [estratégia de desenvolvimento](estrategia.md), e organiza o trabalho por iterações. As frentes acima não correspondem a cargos de Product Owner ou Scrum Master; a equipe não adota os eventos obrigatórios do Scrum.

## 7.3 Comunicação

### Comunicação interna

A equipe realiza uma reunião fixa às **segundas-feiras, às 10h**, pelo Microsoft Teams. Questões pontuais e avisos são tratados de forma assíncrona pelo WhatsApp. A organização dos encontros distingue os seguintes objetivos:

| Atividade | Momento | Objetivo e registro |
| --- | --- | --- |
| Planejamento | Início da iteração, em bloco da reunião da equipe | Escolher o recorte do backlog, definir critérios de aceitação, executores, revisores, apoios e datas previstas. |
| Acompanhamento | Reunião semanal e atualizações assíncronas durante a execução | Conferir progresso, dependências e impedimentos; atualizar o estado das atividades no quadro. |
| Revisão interna | Quando o artefato estiver pronto para revisão, antes de apresentá-lo ou entregá-lo | Conferir escopo, consistência e critérios de aceitação; registrar correções e evidências. |
| Validação | Encontro semanal com Lucas ou retorno pelo WhatsApp, com atletas nos fluxos que lhes dizem respeito | Avaliar se o artefato atende à necessidade do usuário; registrar feedback e decisão vinculados ao item avaliado. |

Planejamento, acompanhamento e revisão poderão ocupar blocos separados do mesmo encontro. A avaliação do cliente e dos atletas terá seu próprio registro de validação.

| Ferramenta | Utilização no projeto |
| --- | --- |
| WhatsApp | Comunicação assíncrona, avisos, agendamentos e alinhamentos rápidos. |
| Microsoft Teams | Reuniões da equipe e encontros síncronos com o cliente. |
| GitHub | Versionamento dos artefatos e registro das contribuições. |
| GitHub Pages | Publicação e atualização da documentação do projeto. |
| [Miro](#quadro-de-acompanhamento) | Quadro utilizado para organizar artefatos e acompanhar as atividades da equipe. |

As decisões relevantes devem ser sintetizadas na seção de [Reuniões](reunioes.md), informando decisão, responsáveis, prazos e artefatos afetados. Registros brutos podem apoiar a elaboração da ata, mas não substituem a síntese das decisões.

### Comunicação com o cliente

A equipe mantém reuniões com Lucas Cordeiro às **quintas-feiras à noite**, pelo **Microsoft Teams**, combinando a data e o horário com o cliente alguns dias antes. Entre os encontros, todos os integrantes e Lucas participam de um **grupo de WhatsApp**, onde a equipe envia o trabalho em andamento para que ele avalie, opine e indique ajustes.

Júlia, com o apoio de Paulo, organizará a pauta, os materiais e o registro do retorno. Se o encontro não puder ocorrer, a equipe enviará os artefatos e as perguntas pelo grupo e combinará com Lucas outra data. Os itens que dependem desse retorno permanecerão pendentes de validação.

Em **17/09/2026**, a equipe realizou uma reunião pelo Microsoft Teams com Lucas para aprofundar o diagnóstico do contexto atual e discutir o direcionamento inicial da solução. As atas de [17/09](atas/2026-09-17-lucas.md) e [08/10](atas/2026-10-08-lucas.md), disponíveis em [Reuniões](reunioes.md), registram os assuntos e encaminhamentos desses encontros.

As perguntas devem ser contextualizadas e, quando possível, acompanhadas de protótipos, imagens, fluxos ou exemplos. As respostas relevantes serão associadas ao requisito ou artefato correspondente.

Nesta etapa (MVP), os atletas **não participam diretamente** da elicitação nem da validação. O treinador Lucas Cordeiro **representa a ótica do atleta**, como intermediário operacional e representante do contexto de uso. Também pesam os cuidados com imagem, vídeos e dados dos atletas, que são menores de idade (15 e 17 anos). No MVP, o consentimento dos responsáveis é obtido pelo Termo de Consentimento v1.0, e somente a automação desse registro na plataforma ([RF4814](requisitos.md#rf4814)) fica para o pós-MVP. Por isso, quando uma decisão afetar a experiência dos atletas, a equipe a valida com Lucas, usando telas e dados fictícios nas sessões de validação, e as necessidades dos atletas continuam registradas como hipóteses derivadas do treinador ([Seção 1.7](cenario_atual.md#necessidades-dos-atletas) e [Seção 2.6.2](solucao.md#publico-menor-e-recorte-do-piloto)).

A participação de atletas menores de idade conta com procedimento previsto no Termo de Consentimento (v1.0): o termo base pode ser preenchido e assinado pelo responsável legal (à mão ou via `gov.br`) e encaminhado ao treinador Lucas Cordeiro para arquivamento, com declaração obrigatória no cadastro, respeitando a privacidade, o uso de imagem/vídeo e a autorização do responsável. Ainda assim, a participação direta dos atletas em sessões de validação depende da intermediação de Lucas e da organização da etapa com a equipe sem validação direta registrada até o momento. Quando ocorrer, os atletas poderão avaliar a navegação móvel, a consulta do planejamento e do histórico, o envio de vídeos, a privacidade, a clareza das orientações e do feedback e a acessibilidade.

### Comunicação com professor e monitor

O monitor Heitor é o principal contato para dúvidas sobre o projeto, orientação das atividades e feedback sobre os artefatos. A equipe solicitará sua revisão **antes de cada entrega** e poderá consultá-lo durante a execução quando houver dúvidas ou impedimentos. Júlia reunirá e encaminhará as questões, com apoio de Paulo e dos responsáveis pelos artefatos envolvidos.

O professor George Marsicano avalia o projeto e o repositório nas **apresentações previstas no calendário da disciplina**. A equipe tratará dúvidas que precisem de sua orientação durante as aulas, quando necessário. Essa rotina não prevê reuniões extras periódicas com o professor.

Na reunião semanal, a equipe verificará os feedbacks recebidos e as questões ainda sem resposta. Guilherme registrará os encaminhamentos nos itens do backlog; a referência de cada frente acompanhará os ajustes correspondentes. Solicitar revisão não garante retorno antes do prazo e não equivale a aprovação.

## 7.4 Processo de Validação

A validação será contínua e acompanhará a evolução dos itens de trabalho. O processo adotado é:

Júlia coordenará a apresentação ao cliente e aos atletas e o registro das decisões. A referência da frente avaliada preparará o material e os critérios de aceitação; Anderson acompanhará a revisão interna. Guilherme manterá os vínculos com o backlog e a rastreabilidade. A equipe identificará no item quem executa os ajustes e quem os revisa.

1. **Preparação:** selecionar o item do backlog, seus RFs/RNFs, fluxo, protótipo ou incremento; identificar o usuário afetado, a versão e os critérios de aceitação que precisam ser avaliados;
2. **Revisão interna:** verificar clareza, consistência e prontidão do material antes de apresentá-lo;
3. **Apresentação:** realizar a validação com Lucas e, quando aplicável, com atletas, de forma síncrona ou assíncrona;
4. **Registro:** documentar data, canal, participantes, item do backlog, versão do artefato, critérios avaliados, feedback e estado da decisão como aprovado, rejeitado ou pendente;
5. **Atualização:** registrar os ajustes, executores e prazos no quadro de acompanhamento e atualizar os vínculos entre objetivos, CPs, RFs/RNFs, declarações de requisitos, protótipos, código, testes e feedbacks que a alteração afetar;
6. **Confirmação:** reapresentar alterações relevantes antes de considerar o item concluído.

A equipe não interpretará ausência de resposta como aprovação. O item permanecerá em validação ou bloqueado, com o motivo registrado, até que o cliente ou o perfil de usuário previsto avalie os critérios. A revisão interna não substitui essa avaliação.

### Evidências de validação

Para cada validação relevante, devem ser preservados, sempre que aplicável:

- data, canal e participantes;
- usuário afetado;
- item do backlog e RFs/RNFs relacionados;
- versão e link do artefato avaliado;
- critérios de aceitação utilizados e resultado de cada critério;
- feedback recebido;
- estado da decisão;
- alteração decorrente;
- responsável pela validação, executor dos ajustes, revisor e prazo;
- referência à ata ou mensagem e ao artefato atualizado.

Júlia registrará o resultado na ata ou na evidência vinculada ao item. Guilherme atualizará o backlog e os vínculos afetados; a referência da frente e Anderson verificarão os ajustes antes da conclusão.

??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor |
    | --- | --- | --- | --- |
    | 01/12/2026 | 0.9 | Identificação dos registros de acompanhamento em uso (planilha de USs, frames de iteração no Miro e issues/PRs), registro de que o GitHub Projects não foi adotado e ligação com o Registro de mudanças. | Eduardo Oliveira |
    | 30/11/2026 | 0.8 | Ajuste da referência ao RF4814: o consentimento dos responsáveis no MVP é obtido pelo Termo de Consentimento v1.0, e apenas a automação do módulo parental fica para o pós-MVP. | Anderson Fernandes da Silva |
    | 30/11/2026 | 0.7 | Alinhamento com a Visão revisada: explicitação de que não houve participação direta dos atletas na elicitação e na validação até o momento, pois o treinador Lucas Cordeiro representa a ótica do atleta nesta etapa e o envolvimento de menores de idade depende de sua intermediação e da entrega do Termo de Consentimento v1.0 assinado pelo responsável legal; a avaliação direta com atletas permanece prevista para etapa posterior mediante essa articulação. | Anderson Fernandes da Silva |
    | 11/10/2026 | 0.6 | Definição das frentes e apoios rotativos, das rotinas de comunicação e dos responsáveis e registros de validação. | Equipe Space Jam |
    | 19/09/2026 | 0.5 | Alinhamento da organização ao ciclo iterativo e incremental e ao RAD, inclusão do GitHub Projects e registro da reunião com o cliente. | Equipe Space Jam |
    | 14/09/2026 | 0.4 | Adequação da organização do trabalho e da validação, com inclusão da participação de atletas quando aplicável. | Equipe Space Jam |
    | 07/09/2026 | 0.3 | Inclusão do Microsoft Teams como meio para reuniões com o cliente. | Equipe Space Jam |
    | 07/09/2026 | 0.2 | Adequação da comunicação e da validação às decisões registradas na reunião da equipe. | Equipe Space Jam |
    | 07/09/2026 | 0.1 | Elaboração inicial da seção de interação entre equipe e cliente. | Equipe Space Jam |
