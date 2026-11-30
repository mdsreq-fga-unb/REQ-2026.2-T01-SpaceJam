# 6. Cronograma e Entregas

O cronograma do **Space Jam** organiza a evolução do produto em ciclos curtos. A equipe adotou uma **abordagem híbrida**, com ciclo de vida **iterativo e incremental** e processo **RAD**. O planejamento considera o período de **07/09/2026 a 08/12/2026**.

Os ciclos representam períodos de trabalho, e não sprints do Scrum. Em cada período, a equipe pode trabalhar com requisitos, protótipos, construção e validação em intensidades diferentes.

!!! note "Fonte única do escopo"
    O escopo do MVP é o definido na página do MVP (matriz MoSCoW, com a linha de corte). A distribuição dos RFs por iteração é a do **backlog por iterações**, e este cronograma registra sua execução e seus ajustes. As iterações do backlog correspondem aos ciclos C8 a C12. A execução conjunta das iterações 3 e 4 no C10 foi uma decisão de replanejamento. O C11 foi reservado às correções da entrega, e o C12 permanece destinado à homologação final e implantação. O projeto termina em **08/12/2026**. Quando o escopo mudar, a alteração é feita primeiro na página do MVP, depois no backlog e por fim aqui, sem apagar o histórico das decisões anteriores.

## 6.1 Ciclos realizados e em andamento

Os ciclos abaixo registram o trabalho realizado pela equipe, em vez de apresentar funcionalidades ainda não implementadas. Quando não há ata ou registro anexado, o retorno do cliente aparece como **a confirmar**.

| Ciclo | Período | Situação | Atividade RAD predominante | Trabalho realizado | Evidência ou resultado | Retorno do cliente e revisão |
|---|---|---|---|---|---|---|
| C1 | 07/09 a 13/09 | Concluído | Planejamento de Requisitos | Revisão da visão inicial do produto e análise dos pontos que precisavam de correção ou confirmação com o cliente | Artefatos da visão revisados no Pages, com histórico registrado em [Cenário Atual](cenario_atual.md), [Solução Proposta](solucao.md) e [Intervenção Social](intervencao_social.md) | Os pontos que precisavam de correção ou confirmação com o cliente levaram à conversa de diagnóstico com Lucas, realizada no C2 |
| C2 | 14/09 a 20/09 | Concluído | Planejamento de Requisitos | Alinhamento do processo RAD, preparação e realização da conversa de diagnóstico com Lucas (17/09, pelo Teams) e início do levantamento dos requisitos | Tópico de [Engenharia de Requisitos](engenharia_requisitos.md) reorganizado; ata de 17/09 registrada na página de [Reuniões](reunioes.md); lista inicial de RFs e RNFs | Lucas reconheceu o valor de centralizar as informações dos atletas, descreveu o fluxo que liga exercício, vídeo-base, vídeo de execução e feedback e recomendou começar pelo funcionamento básico. A equipe passou a priorizar o básico e a manter essa associação. Os pontos a esclarecer seguiram para o C3 |
| C3 | 21/09 a 27/09 | Concluído com pendências | Planejamento de Requisitos | Apresentação dos requisitos a Lucas, avaliação do valor de negócio em escala de 1 a 5 e esclarecimento dos fluxos de cadastro, treinos, vídeos e feedback (reunião de 26/09) | Ata de 26/09, com notas de valor de negócio revisadas e encaminhamentos | Lucas pediu que o atleta possa fazer o próprio cadastro, com autorização do treinador, e que o perfil inclua a frequência de atividade física. Esclareceu que os testes físicos são presenciais e apenas têm os resultados registrados no sistema, que o atleta pode registrar conclusão ou dificuldades sem enviar vídeo e que a duração do vídeo depende do exercício. As observações entraram na revisão dos requisitos. Permaneceram pendências sobre avaliação dos RNFs, autorização do cadastro e recorte do MVP |
| C4 | 12/10 a 18/10 | Concluído (retorno do cliente a confirmar) | Design do Usuário | Protótipo de baixa fidelidade do fluxo principal e apresentação ao Lucas, na semana de 11/10 | [Protótipo de baixa fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864) | A equipe relata que Lucas aprovou o protótipo, mas a ata da demonstração ainda não foi registrada. O resultado só será considerado fechado quando a ata ou outro registro for anexado |
| C5 | 19/10 a 25/10 | Não executado conforme o planejado | Planejamento de Requisitos | A base técnica prevista (ambiente, modelo de dados e acesso) não foi iniciada. O período foi usado para ajustar a documentação a partir dos feedbacks recebidos | Ajustes na documentação | Sem validação com o cliente neste ciclo. A base técnica foi replanejada para o C8 |
| C6 | 26/10 a 01/11 | Concluído (retorno do cliente a confirmar) | Design do Usuário | Protótipo de alta fidelidade e apresentação ao Lucas em 29/10; correção das issues abertas no repositório | [Protótipo de alta fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123) e issues corrigidas | A equipe relata que Lucas aprovou o protótipo como imaginava, mas não há ata de 29/10 registrada. Os testes físicos saíram do MVP, e o cadastro previsto para este ciclo foi replanejado para o C8 |
| C7 | 02/11 a 08/11 | Concluído | Planejamento de Requisitos | Melhoria da documentação e da rastreabilidade: hiperlinks, tabelas de requisitos mais enxutas, consulta de entregas e condições dos requisitos, evidências rastreáveis, evolução com justificativa, reorganização do menu do Pages e correção das issues abertas no repositório | Páginas de requisitos, RNFs e backlog atualizadas: [Requisitos](requisitos.md), [RNFs](requisitos_nao_funcionais.md) e [Backlog](backlog.md) | Sem validação com o cliente neste ciclo. A revisão veio do acompanhamento da disciplina e foi tratada por issues |
| C8 | 09/11 a 15/11 | Concluído | Construção | Preparação da base técnica do back-end e do front-end, escrita das user stories e organização dos RFs em iterações | Ambiente de desenvolvimento e quadro de iterações | A execução serviu de base para a continuidade da implementação nos ciclos seguintes |
| C9 | 16/11 a 22/11 | Concluído | Construção | Implementação dos recursos de perfil, acompanhamento dos alunos, planejamento e criação de treinos, além das decisões de privacidade e consentimento | Funcionalidades implementadas e registradas no repositório, conforme backlog e pull requests | As decisões de privacidade e acesso foram consideradas na preparação do fluxo de vídeos do ciclo seguinte |
| C10 | 23/11 a 29/11 | Concluído | Construção e Cutover | Entrega conjunta das iterações 3 e 4, contemplando a execução de treinos, envio e consulta de vídeos e registro e edição de feedback. Demonstração da entrega ao cliente em 29/11 | Incrementos integrados e apresentados em homologação; pull requests e registros da entrega no GitHub | Demonstração realizada em 29/11. Os retornos identificados foram encaminhados para análise e correção no C11 |
| C11 | 30/11 a 06/12 | Em andamento | Construção | Correções e ajustes decorrentes da entrega conjunta das iterações 3 e 4. Não contempla uma nova rodada de funcionalidades planejadas | Issues, commits e pull requests de correção vinculados aos problemas identificados na entrega anterior | Os ajustes devem ser verificados pela equipe e, quando necessário, submetidos a nova validação |
| C12 | 07/12 a 08/12 | Pendente | Cutover | Homologação final, implantação da versão acordada, documentação mínima de uso e validações finais | A registrar após a execução | Homologação assistida e registro do resultado final com o cliente |

Retorno de Lucas na reunião de 08/10 (ata registrada na página de Reuniões):

- destacou o uso pelo celular durante os exercícios (Chrome e Safari);
- considerou a explicação do exercício e seus pontos de atenção mais importante do que um título para cada vídeo;
- apontou o envio de vídeos e a correção do treinador como diferencial do produto;
- discutiu cuidados com a imagem e os vídeos dos atletas;
- aceitou o esquema visual apresentado como possibilidade, citando vermelho escuro e preto como alternativa;
- discutiu a priorização de funcionalidades, conforme a [ata de 08/10](atas/2026-10-08-lucas.md#priorizacao-discutida).

A priorização foi depois consolidada na matriz MoSCoW da página do MVP, que prevalece sobre os valores daquela ata. Por exemplo, os testes físicos ficaram fora do MVP e a edição de dificuldade ficou dentro.

## 6.2 Planejamento dos ciclos C8 a C12

!!! note "Leitura do planejamento e do escopo"
    As datas e atividades abaixo registram o planejamento e suas alterações. A execução posterior é acompanhada por evidências. Períodos encerrados não significam, por si só, que todas as atividades originalmente previstas tenham sido concluídas. A entrega conjunta das iterações 3 e 4 no C10 alterou a distribuição inicialmente prevista. O C11 passou a concentrar correções da entrega anterior, enquanto o C12 permanece reservado à homologação e implantação.

Em cada ciclo, a equipe percorre as quatro etapas do RAD. O que muda de um ciclo para outro é a intensidade de cada etapa: o texto em **negrito** indica a atividade predominante.

| Ciclo | Período | Objetivo | Planejamento de Requisitos | Design do Usuário | Construção | Cutover | Resultado esperado ou obtido |
|---|---|---|---|---|---|---|---|
| C8 | 09/11 a 15/11 | Preparar a base técnica, o acesso e a biblioteca de exercícios | Escrita das user stories e organização dos RFs do MVP em iterações | Reaproveitamento do protótipo de alta fidelidade | **Ambiente integrado, cadastro e login, e biblioteca de exercícios** | Definição do ambiente de homologação usado a partir do C9 | Ambiente de desenvolvimento preparado, acesso ao sistema e biblioteca de exercícios |
| C9 | 16/11 a 22/11 | Construir perfil, acompanhamento dos alunos e planejamento de treinos | **Fechamento das decisões de privacidade, consentimento e acesso aos vídeos e dos critérios de aceitação** | Telas de termos de uso, política de privacidade e aviso de cookies, conforme o protótipo | **Perfil do aluno, consulta de alunos acompanhados, planejamento e criação de treino com exercícios** | Liberação em homologação para validação dos fluxos | Perfil, acompanhamento e criação de treinos implementados, com decisões de privacidade registradas |
| C10 | 23/11 a 29/11 | Integrar e disponibilizar as entregas das iterações 3 e 4 | Revisão dos critérios de aceitação e das dependências dos fluxos de treino, vídeo e feedback | Ajustes de usabilidade, especialmente nas telas utilizadas pelo celular | **Entrega conjunta das iterações 3 e 4, incluindo execução do treino, vídeos e feedback** | Demonstração e validação da entrega com Lucas em 29/11 | Incrementos das duas iterações apresentados ao cliente; pendências encaminhadas para correção |
| C11 | 30/11 a 06/12 | Corrigir problemas identificados na entrega anterior | **Análise, priorização e rastreabilidade das correções** | Ajustes de tela necessários para corrigir problemas encontrados | **Correções e ajustes da entrega do C10, sem inclusão de novas funcionalidades planejadas** | Verificação das correções e preparação para homologação final | Correções prioritárias implementadas e verificadas; pendências registradas para o C12, se necessário |
| C12 | 07/12 a 08/12 | Homologar e implantar a versão acordada | Registro das limitações conhecidas e das evoluções futuras | Ajustes finais de tela, se necessário | Correções críticas identificadas durante a homologação | **Homologação assistida, implantação, documentação mínima de uso e monitoramento inicial** | Versão homologada e implantada, com registro das limitações conhecidas |

### 6.2.1 RFs por ciclo (reprodução do backlog e registro da execução)

A tabela abaixo preserva a distribuição originalmente planejada e registra a alteração ocorrida na execução. As iterações 3 e 4 foram entregues conjuntamente no C10. O C11 não representa uma nova iteração de funcionalidades: seu escopo é corrigir problemas da entrega anterior. O C12 não prevê RFs novos.

| Ciclo | Iteração / situação | RFs previstos no planejamento |
|---|---|---|
| C8 | It1 — concluída | Setup (Docker, Django, ReactJS e Postgres), RF1101, RF1102, RF1103, RF1104, RF1105, RF2413, RF2418, RF2421, RF2422 |
| C9 | It2 — concluída | RF1107, RF1108, RF4701, RF4810, RF2301, RF2307, RF2310, RF4802, RF4812, RF1111, RF2419, RF2420 |
| C10 | It3 e It4 — entregues conjuntamente | **It3:** RF4809, RF4808, RF2308, RF2302, RF2312, RF2306, RF1215, RF3501, RF4804, RF4805, RF3604, RF3605. **It4:** RF1110, RF4813, RF2416, RF2424, RF2304, RF2311, RF4807, RF1212, RF1213, RF1214, RF3502, RF4806, RF3607 |
| C11 | Correções da entrega anterior | Sem RFs novos planejados. Tratamento de issues, ajustes e correções identificadas na entrega conjunta das iterações 3 e 4 |
| C12 | It5 — pendente | Sem RFs novos: homologação assistida com Lucas, correções críticas encontradas e implantação |

**Observação:** a relação de RFs acima registra a distribuição do planejamento. A confirmação de conclusão de cada requisito deve ser feita pela rastreabilidade entre backlog, critérios de aceitação, issues, pull requests e testes. A entrega conjunta no C10 não elimina essa rastreabilidade.

### 6.2.2 RNFs, executores e revisores por ciclo

Os RNFs de cada ciclo seguem a rastreabilidade das páginas de requisitos e de RNFs. Executores e revisores são os responsáveis pela entrega do ciclo (um executor pode ser mais de uma pessoa; o revisor não deve ser o executor do mesmo item).

| Ciclo | RNFs de referência | Executores | Revisores |
|---|---|---|---|
| C8 | RNF01 (responsividade), RNF02 (stack), RNF03 (navegadores), RNF04 (acessibilidade), RNF09 (RBAC no login e nas permissões), RNF12 (biblioteca de exercícios), RNF15 (máscaras e validação nos formulários), RNF18 (persistência) | Julia Amanda, Guilherme Mendes, Paulo Sérgio, Anderson Fernandes | Luiz Henrique, Thiago Oliveira |
| C9 | RNF05 (LGPD), RNF17 (cookies), RNF10 (isolamento de dados entre atletas), RNF09 (endpoints do treinador), RNF15 (campos do perfil e do treino); RNF11 já verificado no carregamento do perfil | Luiz Henrique, Guilherme Mendes, Paulo Sérgio, Thiago Oliveira | Julia Amanda, Anderson Fernandes |
| C10 | RNF06 (formato .mp4 e .mov), RNF07 (progresso do upload), RNF14 (duração e tamanho), RNF16 (um arquivo por envio), RNF13 (armazenamento protegido), RNF10 e RNF09 (acesso a vídeos e feedback); RNF08 (feedback anotado na linha do tempo), conforme decisão de escopo | Julia Amanda, Luiz Henrique, Anderson Fernandes, Thiago Oliveira | Guilherme Mendes, Paulo Sérgio |
| C11 | RNFs relacionados às correções realizadas, com atenção a RNF05 (LGPD), RNF09 (permissões), RNF10 (isolamento de dados), RNF13 (armazenamento protegido), RNF18 (persistência) e aos requisitos afetados por cada correção | Julia Amanda, Paulo Sérgio, Anderson Fernandes, Thiago Oliveira | Luiz Henrique, Guilherme Mendes |
| C12 | RNF01 a RNF18 na homologação, com atenção a RNF03, RNF04 e RNF11 | Julia Amanda, Luiz Henrique, Guilherme Mendes, Thiago Oliveira | Anderson Fernandes, Paulo Sérgio |

A distribuição é rotativa: em cada ciclo, os seis integrantes atuam, quatro como executores e dois como revisores, e ninguém revisa o próprio ciclo. Ao longo dos ciclos de desenvolvimento, todos devem participar das revisões.

### 6.2.3 Capacidade e risco por ciclo

O número de RFs por ciclo mostra onde a carga se concentra. A premissa inicial de capacidade é de 6 pessoas, em média 2 horas por dia cada, em todos os dias do período (inclusive fins de semana), o que dá 84 horas por ciclo de uma semana. Essas horas cobrem tudo o que o ciclo exige (requisitos, protótipo, construção, testes, reuniões e documentação), e não só a codificação.

| Ciclo | Carga considerada | Capacidade disponível | Risco e como será absorvido |
|---|---|---|---|
| C8 | 9 RFs mais o setup | 84 h (6 pessoas × 2 h × 7 dias) | Setup técnico; atividades não concluídas foram absorvidas pelo replanejamento dos ciclos seguintes |
| C9 | 12 RFs | 84 h | Decisões de privacidade precisavam preceder o fluxo de vídeo; dependências foram consideradas na reorganização do cronograma |
| C10 | Iterações 3 e 4 entregues conjuntamente | 84 h | Concentração de entregas elevou a carga do ciclo; problemas identificados foram encaminhados ao C11 |
| C11 | Correções da entrega anterior | 84 h | A prioridade é corrigir problemas que afetem funcionamento, segurança, permissões e critérios de aceitação. Não incluir novas funcionalidades como parte deste ciclo |
| C12 | Homologação e implantação | 24 h (6 pessoas × 2 h × 2 dias) | Prazo reduzido; priorizar homologação, implantação e correções críticas. Itens não críticos devem ser registrados como evoluções futuras |

A capacidade representa uma estimativa de planejamento, não uma comprovação de horas efetivamente trabalhadas. Se a capacidade disponível for menor que a carga prevista, a regra é replanejar pela linha de corte da matriz MoSCoW, e não estender a data final.

### 6.2.4 Registro do replanejamento

A previsão registrada anteriormente foi atualizada com o que de fato ocorreu e com a redistribuição das atividades. A data final do projeto (**08/12/2026**) foi mantida.

| Previsão anterior | O que aconteceu ou novo plano | Motivo |
|---|---|---|
| C4 (12/10 a 18/10): protótipo navegável do fluxo principal | Concluído com protótipo de baixa fidelidade; aprovação do Lucas a confirmar | Ciclo executado |
| C5 (19/10 a 25/10): base técnica e acesso | Não executado; período usado para ajustar a documentação. A base técnica passou para o C8 | Priorização da documentação a partir dos feedbacks recebidos |
| C6 (26/10 a 01/11): cadastro, perfil e testes físicos | Protótipo de alta fidelidade apresentado em 29/10; cadastro passou para o C8; testes físicos saíram do MVP | Matriz MoSCoW da página do MVP |
| C7 (02/11 a 08/11): exercícios e planos de treino | Ciclo de documentação e rastreabilidade; exercícios passaram para C8 e C9; planos de treino para C9 | Correção das issues e melhoria da rastreabilidade |
| C8 (09/11 a 15/11): preparação da base técnica | Base técnica, acesso e biblioteca de exercícios | Necessidade de preparar o ambiente antes das funcionalidades seguintes |
| C9 (16/11 a 22/11): perfil, acompanhamento e treinos | Atividades implementadas e decisões de privacidade tratadas | Preparação das dependências do fluxo de vídeo |
| C10 (23/11 a 29/11): iteração 3 | Entrega conjunta das iterações 3 e 4, com demonstração ao cliente em 29/11 | Reorganização da entrega e concentração dos incrementos |
| C11 (30/11 a 06/12): complementos e implantação | Correções da entrega conjunta das iterações 3 e 4, sem novas funcionalidades planejadas | Necessidade de tratar os problemas identificados na entrega |
| C12 (07/12 a 08/12) | Homologação final, implantação e validações finais — pendente | Preservação da data final do projeto |

### 6.2.5 Verificação, validação e retorno do cliente por ciclo

Cada ciclo termina com uma avaliação. O retorno do cliente pode gerar uma revisão que volta ao Planejamento de Requisitos ou ao Design do Usuário do ciclo seguinte.

| Ciclo | Verificação e validação | Retorno do cliente | Revisão decorrente |
|---|---|---|---|
| C8 | Testes de cadastro, login e permissões, inclusive pelo celular em Chrome e Safari; verificação do ambiente e dos RNFs relacionados | Avaliação do fluxo de acesso e da biblioteca de exercícios | Correção no próprio ciclo ou replanejamento no C9 |
| C9 | Verificação dos campos, regras e permissões; revisão das decisões de privacidade e consentimento; validação do fluxo de criação de treino | Avaliação do treinador sobre perfil, acompanhamento e treinos | Ajuste dos campos, regras e telas de termos |
| C10 | Verificação dos critérios de aceitação das iterações 3 e 4, testes dos fluxos de treino, vídeo e feedback e demonstração ao cliente | Demonstração realizada em 29/11; observações e problemas identificados na entrega | Correções priorizadas e encaminhadas ao C11 |
| C11 | Reexecução dos testes relacionados às correções, verificação dos critérios de aceitação afetados e revisão de permissões e persistência | Retorno sobre os ajustes, quando aplicável | Correções adicionais registradas para análise; pendências críticas seguem para C12 |
| C12 | Testes ponta a ponta, usabilidade, permissões e RNFs; homologação assistida com o treinador | Resultado da homologação final e feedback sobre o uso | Correções críticas antes da implantação; itens não críticos viram evoluções futuras |

## 6.3 Como os ciclos serão conduzidos

Antes de implementar uma funcionalidade, a equipe deverá compreender a necessidade, revisar os requisitos relacionados e, quando necessário, preparar um protótipo. Depois da avaliação do fluxo, o incremento poderá ser construído, testado e apresentado.

As etapas do RAD não precisam ter a mesma duração em todos os ciclos. Nos ciclos iniciais, o trabalho está mais concentrado no Planejamento de Requisitos e no Design do Usuário. A Construção ganha espaço conforme os requisitos ficam prontos, enquanto o Cutover concentra a homologação, a implantação e o acompanhamento inicial da versão entregue.

O quadro abaixo mostra o caminho de um ciclo e onde entra o retorno do cliente:

| Passo | O que acontece | Etapa do RAD | Resultado |
|---|---|---|---|
| 1 | Compreensão da necessidade e revisão dos requisitos relacionados | Planejamento de Requisitos | Requisitos e critérios de aceitação revisados |
| 2 | Preparação do protótipo, quando necessário | Design do Usuário | Protótipo ou fluxo de telas |
| 3 | Validação do protótipo com Lucas | Design do Usuário | Ajustes solicitados registrados |
| 4 | Construção do incremento e verificação interna com base nos critérios de aceitação | Construção | Incremento testado |
| 5 | Disponibilização do incremento em homologação e apresentação ao cliente | Cutover | Incremento apresentado |
| 6 | Validação do incremento e coleta do retorno do cliente | Cutover | Retorno registrado |
| 7 | Decisão sobre o retorno: manter, corrigir ou replanejar | Planejamento de Requisitos do ciclo seguinte | Backlog e cronograma atualizados |

Quando o retorno do cliente altera um fluxo, a equipe volta ao protótipo (passos 2 e 3) antes de reconstruir a funcionalidade. Quando o retorno identifica um defeito em uma entrega já implementada, a equipe registra a issue, prioriza a correção e verifica novamente o comportamento afetado.

## 6.4 Catálogo de evidências por ciclo

Este catálogo reúne as evidências da aplicação do processo RAD e da evolução do Space Jam. Os registros estão organizados por ciclo e incluem documentos, atas, protótipos, pull requests e issues que demonstram as atividades realizadas.

### C1 — 07/09 a 13/09

**Etapa predominante:** Planejamento de Requisitos.

- [Cenário Atual](cenario_atual.md) — revisão da visão inicial do produto.
- [Solução Proposta](solucao.md) — registro da solução inicialmente planejada.
- [Intervenção Social](intervencao_social.md) — contextualização do problema e da proposta.

### C2 — 14/09 a 20/09

**Etapa predominante:** Planejamento de Requisitos.

- [Reuniões](reunioes.md) — ata da conversa de diagnóstico com Lucas, realizada em 17/09.
- [Engenharia de Requisitos](engenharia_requisitos.md) — reorganização do levantamento de requisitos e registro das informações obtidas com o cliente.

### C3 — 21/09 a 27/09

**Etapa predominante:** Planejamento de Requisitos.

- [Reuniões](reunioes.md) — ata da reunião de 26/09, com esclarecimentos dos fluxos e avaliação de valor de negócio.
- [Requisitos](requisitos.md) — registro dos requisitos funcionais e das revisões decorrentes do levantamento.

### C4 — 12/10 a 18/10

**Etapa predominante:** Design do Usuário.

- [Protótipo de baixa fidelidade no Figma](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864) — representação inicial do fluxo principal.
- Registro da apresentação ao cliente — ata ou evidência complementar a anexar.

### C5 — 19/10 a 25/10

**Etapa predominante:** Planejamento de Requisitos.

- Histórico de alterações da documentação — ajustes realizados a partir dos feedbacks recebidos.
- Registro do replanejamento da base técnica para o C8.

### C6 — 26/10 a 01/11

**Etapa predominante:** Design do Usuário.

- [Protótipo de alta fidelidade no Figma](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123) — evolução visual e funcional dos fluxos.
- Issues do repositório relacionadas às correções realizadas no período.
- Registro da apresentação ao cliente — ata ou evidência complementar a anexar.

### C7 — 02/11 a 08/11

**Etapa predominante:** Planejamento de Requisitos.

- [Requisitos](requisitos.md) — revisão e organização dos requisitos funcionais.
- [Requisitos não funcionais](requisitos_nao_funcionais.md) — revisão e organização dos RNFs.
- [Backlog](backlog.md) — reorganização e rastreabilidade das entregas.
- Issues do repositório relacionadas às melhorias de documentação.

### C8 — 09/11 a 15/11

**Etapa predominante:** Construção.

- [PR #76 — Ambientaliza a develop](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/76) — organização do ambiente de desenvolvimento e centralização do código.
- [PR #78 — Atualização do backlog e MVP](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/78) — integração das alterações de documentação.
- [PR #79 — Implementa biblioteca de exercícios](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79) — implementação inicial da interface da biblioteca.
- [PR #80 — Backend da biblioteca de exercícios](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80) — implementação do back-end das operações da biblioteca.

### C9 — 16/11 a 22/11

**Etapa predominante:** Construção.

- [PR #89 — Redesign V2 das telas de cadastro e login](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89).
- [PR #90 — Integração do backend de acesso e autenticação](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90).
- [PR #91 — Consulta dos próprios dados cadastrais](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/91).
- [PR #92 — Consulta do perfil do aluno acompanhado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/92).
- [PR #93 — Consulta dos alunos acompanhados](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/93).
- [PR #94 — Edição das informações do perfil do aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/94).
- [PR #95 — Troca de senha](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/95).
- [PR #96 — Recuperação de senha](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/96).
- [PR #129 — Integração front-end e back-end da Iteração 2](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129).

Os pull requests representam as integrações registradas no repositório. A conclusão do ciclo também considera os demais itens planejados e entregues, mesmo quando não possuem um PR individual.

### C10 — 23/11 a 29/11

**Etapa predominante:** Construção e Cutover.

O ciclo concentrou a entrega conjunta das iterações 3 e 4, incluindo funcionalidades de execução de treino, vídeos, feedback, históricos e complementos do fluxo de exercícios.

- [PR #130 — Consulta, status do aluno e conclusão de treino](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130).
- [PR #131 — Registro e edição de feedback do aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/131).
- [PR #132 — Integração das funcionalidades da Iteração 3](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132).
- [PR #133 — Registro de lesões no perfil do aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/133).
- [PR #134 — Consulta dos próprios objetivos do aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/134).
- [PR #135 — Informações complementares dos exercícios](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135).
- [PR #136 — Integração das funcionalidades de planejamento e treino](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136).
- [PR #137 — Consulta do próprio planejamento de treinos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/137).
- [PR #138 — Consulta de exercícios pelo aluno e documentação de erros](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/138).
- [PR #139 — Front-end da Iteração 4: dificuldade, feedback e exclusão de dados](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139).
- [PR #140 — Front-end de associação de erros, busca e históricos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140).
- [PR #141 — Back-end de associação de erros e históricos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141).
- [PR #142 — Integração das funcionalidades de planejamento e edição de treinos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142).
- [PR #143 — Integração da Iteração 4: associação, busca e históricos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143).
- [PR #144 — Avaliação de dificuldade, consulta de feedback e exclusão de dados](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144).
- [PR #145 — Integração da Iteração 4: dificuldade, feedback e exclusão de dados](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145).
- [PR #146 — Envio e consulta dos próprios vídeos de execução](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146).
- [PR #147 — Consulta dos vídeos de execução dos alunos pelo treinador](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/147).
- [PR #148 — Substituição de vídeo enviado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/148).
- [PR #149 — Consulta do feedback recebido pelo aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/149).
- [PR #150 — Feedback do treinador e notificação do aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150).
- [Issue #126 — Verificação e validação dos artefatos e acompanhamento das correções](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126) — registro dos apontamentos de revisão e validação da entrega.
- Reunião de demonstração e validação com Lucas em 29/11.

### C11 — 30/11 a 06/12

**Etapa predominante:** Construção.

Este ciclo é destinado exclusivamente às correções e aos ajustes decorrentes da entrega anterior. Os registros abaixo documentam atividades de manutenção e refinamento, não uma nova entrega de funcionalidades planejadas.

- [PR #151 — Padronização da navegação e dos estados visuais](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/151).
- [PR #155 — Atualização dos termos e fluxo de consentimento](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155).
- [PR #161 — Melhorias na navegação mobile de alunos e treinadores](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/161).
- Issues, commits e testes relacionados às correções identificadas após a demonstração do C10.

### C12 — 07/12 a 08/12

**Etapa predominante:** Cutover.

**Situação:** Pendente.

Evidências a serem registradas após a execução:

- Checklist de homologação final;
- Registro da validação assistida com Lucas;
- Evidências dos testes ponta a ponta;
- Registro das correções críticas realizadas;
- Pull request ou registro da implantação (*deploy*);
- Documentação mínima de uso e registro das limitações conhecidas.

### Critério de rastreabilidade das evidências

Cada evidência deve permitir identificar o ciclo, a atividade relacionada, o artefato produzido e o resultado obtido. Os pull requests demonstram alterações integradas ao repositório, enquanto as issues registram apontamentos, decisões e acompanhamento de problemas.

A ausência de um pull request individual não significa que uma atividade não foi entregue. A confirmação deve considerar também os testes, commits, documentos e demais registros disponíveis.

### 6.4.1 Critérios para considerar uma evidência válida

Para manter a rastreabilidade, cada evidência deve permitir identificar:

- **Ciclo:** período ao qual a atividade pertence;
- **Atividade:** etapa RAD ou trabalho realizado;
- **Origem:** documento, ata, protótipo, issue, commit, pull request ou teste;
- **Resultado:** o que foi produzido, verificado ou decidido;
- **Situação:** concluído, em andamento, pendente ou a confirmar.

Os registros de retorno do cliente só são considerados confirmados quando há ata ou registro equivalente anexado. Até lá, devem aparecer como **a confirmar**.

## 6.5 Cuidados contínuos

Algumas atividades acompanharão todo o desenvolvimento:

- manter a ligação entre características do produto, RFs, RNFs e funcionalidades;
- manter a associação entre exercício, vídeo-base, vídeo de execução e feedback;
- testar cada incremento antes de integrá-lo ao produto;
- considerar o uso pelo celular (Chrome e Safari) nos fluxos usados durante os exercícios;
- considerar permissões e proteção dos dados desde o cadastro dos atletas;
- definir o acesso aos vídeos e às informações de acompanhamento antes da implementação desses fluxos;
- atualizar o cronograma quando a página do MVP ou o backlog mudar, quando houver indisponibilidade do cliente ou dificuldade técnica;
- registrar as correções por meio de issues e pull requests, mantendo a ligação com os requisitos e critérios de aceitação afetados.

Quando um item precisar mudar de ciclo, a equipe registrará o motivo, a decisão tomada e o novo período previsto. Correções de uma entrega anterior devem ser identificadas como correções, sem serem apresentadas como novas funcionalidades concluídas.

??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor(es) |
    | :---: | :---: | --- | --- |
    | 30/11/2026 | 0.7 | Atualização da execução dos ciclos C10, C11 e C12; registro da entrega conjunta das iterações 3 e 4 no C10; C11 reservado às correções da entrega anterior; C12 mantido pendente para homologação e implantação; inclusão do catálogo de evidências por ciclo | A preencher |
    | 16/11/2026 | 0.6 | Alinhamento ao backlog por iterações, inclusão dos RFs e RNFs por ciclo, executores e revisores, análise de capacidade e registro de retornos sem ata como a confirmar | A preencher |
    | 15/11/2026 | 0.5 | Alinhamento do cronograma ao escopo da página do MVP, registro do realizado nos ciclos C4 a C8 e redistribuição do planejamento nos ciclos C8 a C12 | Paulo Sérgio Rabelo Santana Rios |
    | 12/10/2026 | 0.4 | Atualização das fases RAD por ciclo, retorno do cliente e replanejamento do cronograma | Paulo Sérgio Rabelo Santana Rios |
    | 19/09/2026 | 0.3 | Complementação do cronograma com o trabalho realizado nos ciclos iniciais, forma de validação, evidências e regra de atualização | Luiz Henrique Pessato da Mota |
    | 18/09/2026 | 0.2 | Ajuste dos ciclos e alinhamento do cronograma ao processo RAD | Paulo Sérgio Rabelo Santana Rios |
    | 08/09/2026 | 0.1 | Estruturação inicial do cronograma | Anderson Fernandes da Silva |