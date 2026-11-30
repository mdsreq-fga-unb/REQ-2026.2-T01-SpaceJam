# Registros de aplicação de DoR e DoD

Os registros distinguem preparação, execução, revisão e validação. Um critério sem comprovação permanece **Não atendido**; a justificativa de **Não se aplica** vale apenas para o tipo de entrega indicado.

[Definições e critérios](dor_dod.md) · [Análise documental de 08/11](analise_upload_desempenho.md)

## Resumo da conferência {#resumo}

**Entrega em revisão.** Os atendimentos abaixo valem para o recorte e a versão indicados. Comprovação parcial mantém o critério pendente; não significa aprovação nem conclusão.

| Entrega ou histórias | Resultado documentado | O que falta |
| --- | --- | --- |
| [Análise documental de 08/11](#caso-historico) | DoR histórico registrado para a análise delimitada. No [DoD da análise](#dod-documental), DoD01/03/04 atendidos nesse recorte. A publicação foi conferida no DoD05. DoD06 fora do escopo. | Falta registrar a revisão independente no DoD02 e confirmar a atribuição da conferência do DoD05. |
| [Backlog/MVP, PR #68, `56497c3` e `b91dd82`](#aplicacao-backlog-mvp) | DoD03 parcialmente comprovado. DoD01/02/04/05/06 não atendidos. Há feedback externo do monitor, que não cumpre DoD02. | Correções de escopo e vínculos, revisão independente da equipe, publicação e confirmações do cliente. |
| [US01–US05, US30, US38 e US39](#conferencia-iteracao1) | No PDF de DoR01–DoR05: US01 não pronta; US02/03/30/38 prontas nos critérios avaliados; US04/05/39 com os registros e ressalvas indicados. | DoR06 parcialmente comprovado nas oito: faixa de esforço registrada no Miro. Resta conciliar responsáveis e disponibilidade. Decisão inicial coletiva não comprovada; RN16 bloqueia US01. |
| [Frontend de US01–US05, PR #77, `29397dd`](#disponibilidade-historias) | DoD01/03/04 com comprovação parcial; DoD02/05 não atendidos; DoD06 depende do objetivo de validação. Os 54 testes locais usam respostas simuladas. | Integração, critérios de aceitação restantes e revisão independente. As histórias não estão concluídas. |
| [Upload e desempenho](#conciliacao-rnfs) | Divergências de RNF07/RNF11 e aceites identificadas por versão. | Conciliar obrigatoriedade e condições de medição; não há decisão unilateral ou teste de produto neste registro. |
| [Iteração 4 e conferência de 29/11](#evidencias-iteracao4) | Atribuição das histórias, integração do PR #145 e retestes de correções registrados. | Compatibilidade entre esforço e disponibilidade, decisão de início, revisão do artefato documental e validação de ambiente e do cliente. |

**Equipe:** completar os registros de DoR06 e da decisão de início, corrigir Backlog/MVP, executar revisão por integrante diferente do autor e conciliar RNFs/aceites. A [conferência do DoD05 no site](#dod05-publicacao) registra a publicação da análise documental e a pendência de atribuição. [Consultar encaminhamentos](#pendencias).

**Cliente:** vincular os retornos de Lucas à versão examinada e confirmar mudanças ainda não cobertas, incluindo consentimento de menores e os compromissos de produto aplicáveis. As atas históricas não aprovam automaticamente os requisitos atuais. [Consultar retornos e limites](#retornos-cliente).

O [registro de consulta da reunião de 16/11](reunioes.md#reuniao-equipe-2026-11-16) reúne os encaminhamentos utilizados nesta análise. A [fonte integral](#fonte-reuniao) permanece no ambiente institucional restrito; não foi localizada ata formal dessa ocorrência.

## Aplicação ao Backlog e ao MVP {#aplicacao-backlog-mvp}

**Artefatos:** [Backlog](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/56497c32cbe6d376ef5093123a666d477c744e29/docs/backlog.md) e [MVP](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/56497c32cbe6d376ef5093123a666d477c744e29/docs/mvp.md), commit `56497c32cbe6d376ef5093123a666d477c744e29`, no [PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/68). **Feedback externo do monitor:** Heitor (`HeitorM50`). **Conferência deste registro:** 16/11/2026.

O [feedback externo do monitor](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/68#pullrequestreview-5914462128) foi registrado como `COMMENTED` em 15/11, às 23h44 de Brasília (16/11, às 02h44 UTC). Os [achados publicados](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/68#issuecomment-6906143763) e a [correção posterior sobre RN01](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/68#issuecomment-6926603105) não constituem aprovação da entrega.
Esse registro de feedback externo não cumpre o DoD02. A revisão exigida deve ser feita por integrante da equipe diferente do autor, com conferência das correções.

| Critério | Resultado e evidência |
| --- | --- |
| DoD01 | Não atendido: o documento registra 62 RFs/46 no MVP; o catálogo comparado tem 65/49. Faltam RF3608–RF3610 no planejamento e a revisão da capacidade do recorte. |
| DoD02 | Não atendido: o feedback externo do monitor não é revisão independente por integrante da equipe. Após Guilherme realizar os ajustes, outro integrante, diferente do autor, deve revisar a versão e verificar as correções bloqueantes. |
| DoD03 | Não atendido integralmente: há verificação documental executada e registrada nos achados sobre contagens, requisitos ausentes, capacidade e consentimento. A cobertura das demais verificações de regras, RNFs e vínculos da entrega não está comprovada; o feedback externo não comprova todas elas. |
| DoD04 | Não atendido: conciliar códigos, responsáveis, escopo, consentimento de menores e a regra de treinador único com as versões dos requisitos. |
| DoD05 | Não atendido: a versão do Backlog/MVP está disponível no PR #68 para consulta, sem evidência de integração e publicação final. O [registro publicado pelo PR #74](#dod05-publicacao) contém a análise documental. A publicação desse registro cobre um artefato distinto do Backlog/MVP. |
| DoD06 | Não atendido para apresentar este recorte como validado pelo cliente: os comentários apontam decisões de escopo sem retorno da versão examinada vinculado. As atas anteriores não confirmam automaticamente as mudanças posteriores. |

**Registro necessário após os ajustes de Guilherme:** nome do integrante revisor, data, versão ou commit examinado, apontamentos, correções verificadas e resultado. Não há revisão de equipe concluída atribuída ao monitor.

**Resultado:** artefatos com feedback externo e achados verificáveis, ainda pendentes pelo DoD e sem revisão independente comprovada de integrante da equipe. Guilherme precisa tratar os ajustes do Backlog/MVP com os responsáveis pelos requisitos; a análise abaixo de 08/11 permanece como caso histórico complementar.

**Reavaliação do PR #68 em 16/11 — versão posterior `b91dd82`:** o commit integra a branch de requisitos, e o PR #78 foi mesclado nessa branch. Os arquivos [Backlog](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/b91dd82c2d889a2dc95d23defd468c8452ba3d5b/docs/backlog.md) e [MVP](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/b91dd82c2d889a2dc95d23defd468c8452ba3d5b/docs/mvp.md) permanecem idênticos aos de `56497c3`. Continuam as contagens 62/46, a ausência de RF3608–RF3610 no planejamento e a conclusão de capacidade baseada em 9,2 RFs por iteração. O Backlog ainda exige aprovação administrativa de treinador, enquanto a RN01 agora presente nessa versão define treinador único com código de ativação. Esses apontamentos continuam pendentes. Não foi localizada revisão independente de integrante da equipe registrada para a versão posterior; o merge não atende automaticamente ao DoD02.

## Caso histórico: análise documental de 08/11 {#caso-historico}

**Item:** DOC-ANALISE-01. **Encaminhamento:** Luiz. **Resultado esperado:** localizar os compromissos de RNF07/RNF11, comparar seus aceites e registrar divergências e decisões necessárias, sem alterar exigências.

O registro de preparação datado de 08/11 informa que antecedeu o levantamento. A análise e sua conferência foram preservadas com fontes identificadas. Não foi reconstruído um DoR anterior ao trabalho de 04/11, nem atribuída uma decisão coletiva à preparação individual.

| Critério | Resultado na preparação registrada |
| --- | --- |
| DoR01 | Atendido: item, objetivo, saída e limites definidos. |
| DoR02 | Atendido para a análise: prioridade de examinar a inconsistência apontada na revisão e fontes identificadas. Não reclassifica a prioridade dos RFs. |
| DoR03 | Atendido: relatório com trechos verificáveis, vínculos e separação entre constatação e proposta. |
| DoR04 | Atendido para analisar documentos; insuficiente para escolher um novo compromisso de produto. |
| DoR05 | Atendido: documentos e recursos disponíveis para o levantamento. |
| DoR06 | Atendido no registro original para a tarefa delimitada, com encaminhamento de Luiz e três etapas previstas na sessão. Não contém estimativa numérica nem comprova capacidade para implementar os RFs. |

**Decisão registrada em 08/11:** iniciar o levantamento documental delimitado e manter pendente qualquer escolha de nova regra ou meta. A estimativa limitada não foi completada retroativamente.

## DoD da entrega documental {#dod-documental}

**Entrega avaliada:** análise de 08/11 nas fontes do commit `89afb0e`. **Reavaliação documental:** 16/11/2026. **Revisão por integrante diferente do autor:** pendente.

| Critério | Resultado e evidência |
| --- | --- |
| DoD01 | Atendido no recorte de identificar e descrever as divergências: [relatório e fontes](analise_upload_desempenho.md). Não corresponde a resolver os compromissos dos RFs. |
| DoD02 | Não atendido: falta integrante diferente do autor conferir a versão, registrar os apontamentos e verificar as correções bloqueantes. Feedback externo do monitor não substitui essa revisão. |
| DoD03 | Atendido para a análise: trechos, códigos e vínculos confrontados com as fontes preservadas. A integridade das 16 fontes e do diff foi reconferida em 16/11. Não houve teste do produto. |
| DoD04 | Atendido no recorte histórico: fontes por versão e códigos da época preservados. A consolidação dos demais documentos continua separada. |
| DoD05 | Publicação e disponibilidade conferidas. O PR #74 foi integrado em `docs`, o deploy foi concluído e os três destinos foram verificados em 27/11. O registro ainda precisa identificar a atribuição da conferência. [Evidência de publicação](#dod05-publicacao). |
| DoD06 | Não se aplica à análise delimitada: ela não altera compromissos nem apresenta requisitos como validados. Qualquer decisão posterior de escopo exige o retorno pertinente. |

**Resultado:** análise executada e publicação conferida. A conclusão pelo DoD depende da revisão independente e do registro de quem conferiu a publicação.

## Conferência atual {#conferencia-atual}

**Data:** 16/11/2026. As versões examinadas abaixo não foram presumidas integradas entre si ou publicadas no Pages.

| Fonte | Versão examinada |
| --- | --- |
| RFs, histórias, regras e aceites | [Documentação de requisitos](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/36dce72a771daabce8cb5017d2431baac97568b4/docs), commit `36dce72`. |
| RNFs e aceites do PR #70 | [RNFs](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/c0c98224dc7adf17f7cd17a302506718284c0843/docs/requisitos_nao_funcionais.md) e [aceites](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/c0c98224dc7adf17f7cd17a302506718284c0843/docs/criterios_aceitacao.md), commit `c0c9822`. |
| Backlog e MVP — avaliação inicial | [Versão do PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/56497c32cbe6d376ef5093123a666d477c744e29/docs), commit `56497c3`. |
| Backlog e MVP — reavaliação posterior | [Versão atualizada do PR #68](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/b91dd82c2d889a2dc95d23defd468c8452ba3d5b/docs), commit `b91dd82`; os dois arquivos avaliados não mudaram. |
| API disponível | [Rotas de contas](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/6e66cf4f9ac0f85296958039958478a5a8a006e1/backend/apps/contas/urls.py) e [modelo](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/6e66cf4f9ac0f85296958039958478a5a8a006e1/backend/apps/contas/models.py), commit `6e66cf4`, integrado em `develop` pelo PR #76. |
| Frontend de acesso | [Código publicado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/29397ddd21f181020f4cb58e11c74f77df4acc3c/frontend), commit `29397dd`, no Draft PR #77. |

### Conferência técnica anterior de US01–US05

A [conferência encaminhada por Thiago em 16/11](arquivos/conferencia-dor-iteracao1-2026-11-16.pdf) foi localizada após a leitura técnica abaixo. Ela cobre DoR01–DoR05 de US01–US05, US30, US38 e US39 e exclui expressamente DoR06. Seus resultados e ressalvas estão preservados na [complementação da Iteração 1](#conferencia-iteracao1). A tabela abaixo mantém a leitura técnica anterior, focada nas dependências da implementação; não substitui a avaliação documental do PDF. Implementação ausente não comprova, por si só, falta de prontidão para começar a construção.

**Executor do frontend:** Luiz, identificado nos commits e no escopo do [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77), para US01–US05. Isso comprova contribuição executada, não atribuição formal anterior. A transcrição da reunião de 16/11 contém um encaminhamento de continuidade para Luiz/Guilherme, descrito abaixo com seus limites; não foi localizada uma decisão coletiva anterior de liberar as oito histórias com os seis critérios conferidos.

<details class="sj-document-details" markdown="1"><summary>Consultar a leitura técnica anterior à conferência do Thiago</summary>

| Critério | US01 — aluno | US02 — treinador | US03 — saída | US04 — acesso aluno | US05 — acesso treinador |
| --- | --- | --- | --- | --- | --- |
| DoR01 | Atendido nas fontes | Atendido nas fontes | Atendido para saída do aluno | Atendido nas fontes | Atendido nas fontes |
| DoR02 | Atendido nas referências identificadas | Atendido nas referências identificadas | Atendido nas referências identificadas | Atendido nas referências identificadas | Atendido nas referências identificadas |
| DoR03 | Atendido para os cenários declarados | Atendido para os cenários declarados | Atendido para os cenários declarados | Atendido para os cenários declarados | Atendido para os cenários declarados |
| DoR04 | Não atendido: termos/versionamento e consentimento de menores a conciliar | Não atendido: termos/versionamento e fluxo de ativação a vincular | Atendido para a saída declarada | Não atendido: fluxo de aceite dos termos a vincular | Não atendido: fluxo de aceite dos termos a vincular |
| DoR05 | Não atendido: API de cadastro e vínculo ausentes | Não atendido: API de cadastro, ativação e geração do código ausentes | Não atendido: revogação do token sem contrato | Não atendido: destino final e restrições integradas não comprovados | Não atendido: API por e-mail e destino final ausentes |
| DoR06 | Não atendido: frontend identificado; esforço e demais executores a confirmar | Não atendido: frontend identificado; esforço e demais executores a confirmar | Não atendido: frontend identificado; esforço e demais executores a confirmar | Não atendido: frontend identificado; esforço e demais executores a confirmar | Não atendido: frontend identificado; esforço e demais executores a confirmar |

DoR06 exige responsável e estimativa de esforço do item compatível com a disponibilidade na iteração; não exige uma unidade específica nem necessariamente horas. O [Backlog consultado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/56497c32cbe6d376ef5093123a666d477c744e29/docs/backlog.md) contém responsáveis previstos que precisam ser conciliados com a divisão atual. A [planilha de avaliações](https://docs.google.com/spreadsheets/d/1NsXu36v7VtNlYdEkkLuny1TRThPGN5gy7tsmaVyjv-Y/edit#gid=0) possui notas de esforço e de critério técnico, mas ainda usa requisitos antigos: por exemplo, RF01102 significa login genérico, não o cadastro de treinador do RF1102 atual. Não transferir as notas automaticamente; confirmar item, versão, executor e capacidade. CT não substitui a estimativa de esforço.

Na [área de DoR/DoD do Miro](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764686745506649), o exemplo consultado continua identificado como ilustrativo. A consulta somente leitura de 16/11 foi ampliada às oito histórias da Iteração 1, às tabelas de histórias, esforço e MVP e aos quadros de tarefas, conforme as fontes e limites da complementação abaixo. O PDF original e as faixas de esforço agora estão vinculados. Falta comprovar a compatibilidade com a capacidade por item.

Uma tarefa delimitada de interface pode avançar com campos e validações definidos, sem inventar contratos. Essa preparação não cumpre o DoR da história integrada nem cria uma decisão coletiva de início.

</details>

### Complementação da Iteração 1 {#conferencia-iteracao1}

**Conferência documental:** Luiz, em 16/11/2026. **Finalidade:** vincular a avaliação existente e procurar os elementos de DoR06 e da decisão de início, sem refazer DoR01–DoR05.

#### Avaliação original localizada

O [PDF original, com nove páginas](arquivos/conferencia-dor-iteracao1-2026-11-16.pdf), foi fornecido nesta revisão como a conferência do Thiago. Em consulta somente leitura, foi confirmado o envio por ele de um documento com esse título e nove páginas ao grupo de evidências em 16/11, às 17h02 de Brasília. A cópia foi preservada integralmente, com SHA-256 `0d78163df7f6a93ba943b0fdf283a457c813033b09968e7f16760da3c0995272`. O documento informa consulta nessa data a requisitos, aceites, regras, DoR/DoD v1.0 e RNFs no Miro; não identifica os commits dessas fontes. Não foi atribuída retroativamente a ele a versão `36dce72`.

| US / RF | Resultado registrado no PDF para DoR01–DoR05 |
| --- | --- |
| US01 / RF1101 | Não pronta: DoR04 não atendido pelo comportamento indefinido do consentimento de menores, RN16. |
| US02 / RF1102 | Pronta. |
| US03 / RF1103 | Pronta, com observações de escopo e regra específica no corpo do documento. |
| US04 / RF1104 | Pronta após registro: dependência de termos/versionamento, RF4812. |
| US05 / RF1105 | Pronta após registro: dependência de RF4812 e autenticação do treinador por e-mail. |
| US30 / RF2413 | Pronta. |
| US38 / RF2421 | Pronta. |
| US39 / RF2422 | Pronta após registro: dependência do CA02 com RF2307/US24. O checklist da página 8 já assinala esse registro como realizado. |

As ressalvas e marcações das páginas 8–9 permanecem no original. A marcação de uma providência no PDF não comprova sua integração nas branches atuais. A expressão “pronta” acima reproduz o alcance da conferência de cinco critérios: **não atesta atendimento do DoR06 nem dos seis critérios em conjunto**. A exclusão de DoR06, atribuída pelo PDF à equipe, não modifica o acordo oficial.

#### Fontes para complementar DoR06

- **F1 — Proposta de planejamento em revisão:** [Backlog do PR #68, linhas 53–67](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/56497c32cbe6d376ef5093123a666d477c744e29/docs/backlog.md#L53-L67). Há nomes por RF e frente, mas não estimativa por item; a distribuição diverge da divisão atual informada para o frontend.
- **F2 — Miro, consulta somente leitura em 16/11:** [Iteração 1, 09 a 16/nov](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764690472698622), com setup e oito cartões de US; [histórias](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764690194521193), com código, descrição e RNFs; [escala de esforço](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764685043486898), com níveis 1–5; [entregas](https://miro.com/app/board/uXjVHrFoSVo=/?moveToWidget=3458764686839425108), com responsáveis por documentos e estimativas vazias nos registros examinados. Os cartões da iteração trazem o código e o nome, sem executor ou nota de esforço. Na consulta de 30/11, a [matriz de valor e esforço no mesmo quadro](https://miro.com/app/board/uXjVHrFoSVo=/) mostrou as oito histórias da Iteração 1 no quadrante de valor maior que 3 e esforço menor que 3. A escala define os níveis 1 e 2 como muito baixo e baixo. A matriz permite vincular essa faixa a cada história. O [cronograma](cronograma.md#623-capacidade-e-risco-por-ciclo) registra a capacidade planejada de 84 h da equipe por ciclo semanal. Esse total ainda precisa ser conciliado com as estimativas das histórias e a disponibilidade dos executores. Não foram localizados dados de disponibilidade por executor nesses recortes; isso não afirma que inexistam em toda a conta.
- **F3 — Reunião de 16/11:** a [referência à fonte completa e aos minutos conferidos](#fonte-reuniao) indica como consultar a gravação e a transcrição no ambiente institucional, com as permissões existentes. O documento fornecido foi conferido pelo SHA-256 `759a33f7983810ba7f3c3f2728d0f4f486512931a04e3416b10e666c9a092550`. A leitura continua parcial para atribuição formal por item e decisão inicial, sem validação integral pelo áudio.
- **F4 — Execução disponível:** [PR #77, frontend de US01–US05](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77), em `29397dd`, e [commit de Thiago na branch de US30](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/ac1c207ea8cde6d5981649e23bcca7f67e1ad1f4), com alterações no backend. Identificam contribuição e versão, não a atribuição formal no planejamento nem o atendimento do DoD.

A divisão comunicada entre Luiz, no acesso, e Júlia, na biblioteca, precisa ser conciliada com F1. O relato posterior de Thiago sobre uma divisão anterior de back/front não identifica estimativa ou capacidade por item. Seu relato sobre o início informal da implementação está registrado abaixo, sem ser convertido em decisão formal por US.

#### Resultado por história

**Classificação das fontes:** Comprovada quando o registro sustenta a informação delimitada; Parcialmente comprovada quando faltam elementos ou consulta pública; Desatualizada quando a distribuição diverge da comunicada; Não localizada quando o dado não apareceu nas fontes examinadas. A situação do critério exige os três elementos juntos: responsável, esforço e compatibilidade com a disponibilidade.

| US | Responsável: registro e alcance | Estimativa | Disponibilidade | Evidência | Situação do DoR06 |
| --- | --- | --- | --- | --- | --- |
| US01 | F1: Thiago (Back) / Anderson (Front), distribuição a conciliar. Luiz identificado no Front por F3/F4; backend de cadastro relatado por Guilherme, sem atribuição individual conciliada. | Faixa 1–2 no Miro (F2). | Janela da iteração registrada; capacidade individual não localizada. | F1–F4. | Parcialmente comprovada; não atendido integralmente. |
| US02 | F1: Guilherme (Back) / Júlia (Front), distribuição a conciliar. Luiz identificado no Front por F3/F4; relato de Guilherme abrange cadastro/login. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1–F4. | Parcialmente comprovada; não atendido integralmente. |
| US03 | F1: Guilherme (Back) / Júlia (Front), distribuição a conciliar. Luiz identificado no Front por F3/F4; responsável atual da revogação a confirmar. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1–F4. | Parcialmente comprovada; não atendido integralmente. |
| US04 | F1: Guilherme (Back) / Paulo (Front), distribuição a conciliar. Luiz identificado no Front por F3/F4; relato de Guilherme abrange cadastro/login. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1–F4. | Parcialmente comprovada; não atendido integralmente. |
| US05 | F1: Thiago (Back) / Luiz (Front). Front de Luiz identificado; backend a conciliar com o relato de Guilherme sobre cadastro/login. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1–F4. | Parcialmente comprovada; não atendido integralmente. |
| US30 | F1: Thiago (Back) / Anderson (Front). Há atividade de Thiago no Back em F4; Júlia foi indicada para a biblioteca na divisão comunicada, a vincular ao item. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1/F2/F4; divisão comunicada. | Parcialmente comprovada; não atendido integralmente. |
| US38 | F1: Guilherme (Back) / Paulo (Front). Distribuição a conciliar com Júlia no Front da biblioteca; atribuição atual por item não localizada. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1/F2; divisão comunicada. | Parcialmente comprovada; não atendido integralmente. |
| US39 | F1: Thiago (Back) / Luiz (Front). Distribuição a conciliar com Júlia no Front da biblioteca; atribuição atual por item não localizada. | Faixa 1–2 no Miro (F2). | Capacidade individual não localizada. | F1/F2; divisão comunicada. | Parcialmente comprovada; não atendido integralmente. |

Os nomes previstos em F1 são comprovados como conteúdo daquela versão; sua vigência atual não foi presumida. O quadrante fornece a faixa de esforço. A compatibilidade dessa faixa com a capacidade por executor ainda precisa de registro. CT mede critério técnico. Notas dos RFs antigos dependem de correspondência de código e escopo antes de serem usadas. Não se exige unidade em horas. O calendário de 09–16/nov e o relato de que as atividades caberiam no prazo não demonstram a capacidade individual nem a compatibilidade da soma dos itens com o ciclo.

#### Decisão de início e encaminhamento localizado

A transcrição F3 contém um encaminhamento identificável de **continuidade**: em 45:28, Thiago orienta a revisão de Luiz e a continuidade de Guilherme, no contexto de cadastro/login. Há data, interlocutor e recorte, mas faltam versão específica, confirmação por item e elementos do DoR06. A transcrição original foi consultada no Teams, com acesso restrito, conforme a referência abaixo; não foi validada integralmente pelo áudio. O encaminhamento continua parcialmente comprovado para fins da decisão de início.

Esse trecho não é a decisão inicial de liberar coletivamente as oito histórias. O PDF comprova uma avaliação documental existente; a divisão de tarefas e o código publicado comprovam outros fatos. Nenhuma dessas fontes foi tratada isoladamente como aprovação coletiva ou como dispensa do DoR06.

**Relato posterior de Thiago, informado em 16/11:** ele e Guilherme decidiram informalmente iniciar a implementação, sem registro formal contemporâneo dessa decisão. O relato não identifica a data original, o conjunto de histórias liberado nem o tratamento dos bloqueios. Ele foi acrescentado como relato posterior, sem comprovar aprovação coletiva ou completar o DoR06. A regularização do planejamento e qualquer decisão atual de continuidade devem manter a data real, os responsáveis, as estimativas e as condições ainda pendentes.

#### Comprovação de prontidão por história {#comprovacao-dor06}

O PDF de 16/11 reúne os resultados de DoR01 a DoR05 das oito histórias. O registro da reunião indica continuidade no recorte de cadastro e login. Para completar a [issue #115](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/115), a faixa de esforço de cada história já tem uma fonte. Falta conciliá-la com a atribuição e a disponibilidade dos executores e vincular a data, a versão e a decisão de iniciar, refinar ou bloquear.

Quando a fonte original estiver disponível, registre a decisão da época com sua referência. Se a decisão só for formalizada depois, use a data da decisão efetiva e indique quais informações foram recuperadas do histórico. Para a US01, o bloqueio de cadastro de menores adotado em 24/11 documenta um encaminhamento posterior. A preparação do fluxo de consentimento continua dependente de decisão própria. [Alteração integrada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/ba3be2019b8060830419407406159bc2e54f5fa1) · [RN16](regras_negocio.md#rn16)

### Fonte completa da reunião de 16/11 {#fonte-reuniao}

**Registro na seção de reuniões:** [Reunião da equipe de 16/11 — registro de consulta](reunioes.md#reuniao-equipe-2026-11-16). A página identifica a origem, as minutagens e os limites dos trechos usados, com os [excertos literais da transcrição automática](reunioes.md#trechos-transcricao-2026-11-16) como evidência complementar. Não foi localizada uma ata formal para comparar com as falas; o registro foi preparado posteriormente a partir da transcrição automática.

**Origem:** Microsoft Teams/SharePoint da equipe Space Jam - Requisitos. **Registro:** Reunião Semanal de 16/11/2026, gravação iniciada às 10h35, duração de 47min04s. A transcrição completa foi consultada no ambiente institucional; **não está publicada no GitHub**.

Em 16/11/2026, às 19h35 de Brasília, foi recuperada uma exportação oficial completa em DOCX, com início e encerramento da transcrição e falas até 47:01 em um registro de 47min04s. O DOCX fornecido inicialmente, identificado em F3 pelo SHA-256 `759a33f7983810ba7f3c3f2728d0f4f486512931a04e3416b10e666c9a092550`, e a exportação oficial, identificada em Reuniões pelo SHA-256 `ccc86925d2ff53a378978ad496268c887743c9d61c04907381c6b7ce4dc6e359`, têm texto principal e imagens idênticos. Os hashes dos arquivos diferem porque os metadados e as relações internas dos pacotes DOCX são diferentes. As cópias integrais permanecem fora do repositório público, sem validação integral pelo áudio.

**Consulta por contas já autorizadas:** no Teams, abrir **Space Jam - Requisitos → Geral → Compartilhado → General → Recordings** e o arquivo **Reunião Semanal-20261116_103543-Gravação de Reunião.mp4**; selecionar **Ler a transcrição**. Também é possível abrir **Reunião Semanal → Recapitulação → 16/11/2026** e consultar a transcrição dessa ocorrência.

**Trechos de referência:** em 35:16, Júlia identifica o trabalho de Luiz no frontend de US01–US05; em 35:41–35:44, Guilherme e Thiago tratam do backend. Em 44:17, Guilherme identifica cadastro/login como sua parte; em 45:28, Thiago orienta a revisão de Luiz e a continuidade de Guilherme. Os trechos de 35:16, 35:41 e 45:28 foram localizados na transcrição original exibida no Teams e conciliados com o documento fornecido. Não individualizam todas as tarefas de backend nem comprovam a decisão inicial coletiva ou o DoR06.

**Acesso e limites:** a consulta depende das permissões existentes no site institucional. O acesso individual do monitor não foi confirmado; se necessário, os responsáveis pelo ambiente devem conferir sua permissão antes de encaminhar a referência no canal autorizado. Não houve criação de link de compartilhamento nem mudança de permissões nesta conferência. A transcrição é automática e não houve validação integral pelo áudio. A gravação, a transcrição completa e a URL restrita permanecem fora do repositório público.

### RF3501 — conciliação de upload e desempenho {#conciliacao-rnfs}

RF3501/US42 possui aceites na versão consultada, mas a conciliação de seus compromissos continua pendente, inclusive no [comentário de revisão do PR #70](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/70#issuecomment-6926600139).

| Relação nas fontes identificadas | Divergência e encaminhamento |
| --- | --- |
| RNF07 / US42 CA02, em `c0c9822` | RNF07 é evolutivo e exige progresso de 1% a 99%, término em 100% e confirmação em até 1 s. O aceite já exige barra de 1% a 99%. Definir o piso obrigatório do incremento e a conclusão do indicador; alinhar classificação e aceite. |
| RNF11 / US21 CA01 e US51 CA04, em `c0c9822` | Os aceites exigem cinco segundos; RNF11 é evolutivo e especifica Fast 4G, até 50 requisições simultâneas, p95 e zero erros 5xx. Conciliar obrigatoriedade, abrangência e condições de medição. |
| Condição de carga de RNF11 | A declaração usa 50 requisições simultâneas; o último item do checklist menciona 50 req/s. São condições diferentes. Na versão atual, o checklist de RNF10 foi alinhado às 50 requisições simultâneas já previstas na descrição e na métrica. |
| Correspondência de versões | O desempenho é RNF11 no PR #70, mas RNF10 na branch `36dce72`, onde RNF11 trata da integridade da biblioteca. Conciliar os vínculos; manter RNF11 nas fontes históricas de 08/11. |

**Conferência de 30/11.** O [CA02 da US42](criterios_aceitacao.md#ca-us42-02) exige a barra de 1% a 99% enquanto o vídeo é enviado. A [RNF07](requisitos_nao_funcionais.md#rnf07) detalha o ensaio em redes 3G/4G e a confirmação em até 1 segundo após o término do envio. Os [CAs da US21](criterios_aceitacao.md#ca-us21-01) e da [US51](criterios_aceitacao.md#ca-us51-04) pedem carregamento em até 5 segundos. A [RNF10](requisitos_nao_funcionais.md#rnf10) especifica carregamento completo em Fast 4G com até 50 requisições simultâneas, p95 de até 5 segundos e zero erros 5xx. Os CAs e os ensaios continuam registrados. A classificação evolutiva das duas RNFs ainda precisa ser conciliada com o que será cobrado no aceite do MVP.

O [PR #146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146) registra progresso durante o envio real de um arquivo de teste. O [ensaio local abaixo](#ensaio-local-rnf07-rnf10) complementa essa evidência. A [RNF12](requisitos_nao_funcionais.md#rnf12) já classifica armazenamento privado, transporte TLS e acesso controlado como obrigatórios no MVP. O PR registra armazenamento privado e acesso com URL temporária. A configuração do ambiente de entrega e a exclusão efetiva de mídia precisam de verificação própria.

**Responsáveis a consultar:** Anderson, Thiago e Guilherme, nas frentes de RNFs, requisitos e planejamento. Quando a decisão mudar o comportamento ou o nível de serviço combinado, confirmar com Lucas. As metas e os aceites vigentes permanecem registrados. As medições do upload e da carga devem indicar o ambiente e as condições usadas. O DoR completo de RF3501 também depende de recursos, contratos, responsáveis e esforço identificados.

#### Ensaio local de upload e carregamento em 30/11 {#ensaio-local-rnf07-rnf10}

Foi usado o build de produção de [`12dc3db`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/12dc3db7d18147724d462c28b7da35db7ab0d2d8), com Chrome, API Django, SQLite e dados fictícios. O perfil do treinador tinha 10 planejamentos anteriores, com três treinos de cinco exercícios em cada um. O tempo de tela inclui a navegação, a exibição do conteúdo esperado e o carregamento das fontes.

| Verificação | Resultado |
| --- | --- |
| US21 CA01 · Abrir os planejamentos anteriores e consultar os treinos de um deles | Oito aberturas em rede emulada de 9 Mb/s de download, 1,5 Mb/s de upload e 60 ms de latência. Máximo de **1,338 s**. |
| US51 CA04 · Abrir o treino concluído e ler o feedback do aluno | Oito aberturas nas mesmas condições. Máximo de **1,203 s**. |
| US21 e US51 sob carga no mesmo ensaio | Três aberturas por fluxo com 50 clientes locais repetindo consultas até a tela renderizar. Máximos de **2,710 s** (US21) e **1,861 s** (US51). As 1867 consultas do gerador de carga retornaram HTTP 200. |
| Lote separado de 50 consultas à API | **50 respostas HTTP 200**, com p95 de **0,356 s** nas rotas de lista, detalhe do planejamento e detalhe do treino. |
| US42 CA02 e RNF07 · Enviar um MP4 sintético de cerca de 2 MiB | Com rede emulada de 4 Mb/s de download, 1,5 Mb/s de upload e 100 ms de latência, foram observadas atualizações durante a transferência até **99%**. A API confirmou o envio com HTTP 201 e a mensagem **Vídeo enviado** apareceu **0,398 s** após o fim da transferência. |

O envio usou armazenamento de teste local. A interface manteve a barra em 99% durante a confirmação e voltou ao exercício com a mensagem de sucesso. Na versão `12dc3db`, a passagem visual para **100%** prevista na RNF07 divergia do [comportamento implementado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/12dc3db7d18147724d462c28b7da35db7ab0d2d8/frontend/src/features/videos/EnviarVideoPage.tsx#L391-L405). Os tempos medidos descrevem o ambiente local. O ensaio com os navegadores homologados e a infraestrutura de entrega continua pendente.

**Suítes complementares.** Os 17 testes de API da associação da US33 passaram na mesma versão, incluindo a recusa de par sem orientação. Nas duas suítes de frontend executadas, 25 testes passaram e um falhou. No cenário de exercício devolvido, o botão **Enviar nova tentativa** apareceu e o texto do aviso estava diferente do esperado pelo [teste](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/12dc3db7d18147724d462c28b7da35db7ab0d2d8/frontend/tests/us42-envio-video.test.tsx#L112-L121).

#### Reteste da confirmação de upload e do aviso de devolução {#reteste-upload-confirmado}

No [commit `017017f`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/017017f68c2b99122caed5068a1ffc6f7351913d), a barra fica em **99%** enquanto a API confirma o envio e mostra **100%** com a mensagem **Envio confirmado** quando recebe a resposta de sucesso. O estado fica visível por 600 ms antes do retorno automático ao exercício.

Em 30/11, no Chrome com rede emulada, API Django e armazenamento de teste local, os 100% apareceram **0,172 s** depois do fim da transferência no primeiro envio (HTTP 201) e **0,208 s** na substituição com tela emulada de celular (HTTP 200). As duas medições ficaram abaixo de 1 segundo. A medição no ambiente de entrega ainda precisa ser registrada.

O aviso do exercício devolvido foi corrigido no [PR #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/151). Na base `7eb596f`, o teste que antes falhava passou. No Chrome, o exercício devolvido mostrou a explicação de que o vídeo anterior permanece no histórico e o link **Enviar nova tentativa**.

No commit da confirmação, passaram 460 testes de frontend, com 13 ignorados. Lint e build de produção passaram.

#### Tentativa de medir a reprodução no ambiente de entrega {#reproducao-video-hospedada}

Em 30/11/2026, o endereço de demonstração compartilhado pela equipe via Cloudflare Tunnel não resolveu no DNS local nem no resolvedor público consultado (`NXDOMAIN`). O [GitHub Pages do projeto](https://mdsreq-fga-unb.github.io/REQ-2026.2-T01-SpaceJam/) respondeu com HTTP 200 e publicou a documentação. O GitHub registrava apenas o ambiente `github-pages` e a consulta não encontrou um endereço alternativo confirmado para o aplicativo.

O aplicativo ainda não foi publicado no ambiente de entrega. A medição ficou **pendente de hospedagem** e o tempo até o primeiro quadro é desconhecido. Os ensaios locais de upload e de carregamento das telas não fornecem essa medida.

Com a instância disponível, abrir um vídeo fictício por **Meus vídeos** ([US55 CA03](criterios_aceitacao.md#ca-us55-03)) e medir, com o cache desativado e Fast 4G, o intervalo entre a ação de abrir e reproduzir o vídeo e o primeiro quadro efetivamente apresentado. Registrar a versão publicada, o tamanho do arquivo e os tempos por tentativa. O alvo de 5 segundos para esse ensaio de reprodução é distinto do escopo da [RNF10](requisitos_nao_funcionais.md#rnf10), que mede o carregamento completo de telas sob concorrência.

### Retornos do cliente e DoD06 {#retornos-cliente}

As atas preservam retornos do cliente nas datas registradas. A correspondência abaixo é por significado; não constitui aceite de todas as condições das fichas atuais.

| Item relacionado | Retorno documentado | Alcance e pendência |
| --- | --- | --- |
| RF1101 — cadastro do aluno | [26/09](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/89afb0ef6ebb58d1a7a12bba042ddc671d5bf302/docs/atas/2026-09-26-lucas.md): autocadastro sujeito à autorização do treinador e frequência de atividade física. | Confirma a demanda discutida, não automaticamente o código de vínculo, todos os campos e os aceites posteriores. |
| RF3501 — vídeo e RF3608 — relato do aluno | [26/09](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/89afb0ef6ebb58d1a7a12bba042ddc671d5bf302/docs/atas/2026-09-26-lucas.md): vídeo opcional e utilidade do relato textual do aluno. [08/10](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/89afb0ef6ebb58d1a7a12bba042ddc671d5bf302/docs/atas/2026-10-08-lucas.md): avaliação e correção pelo treinador. | Não comprova os limites de mídia, o percentual de progresso ou todas as regras posteriores do feedback do aluno. |
| RNF01/RNF03 — uso móvel e navegadores | [08/10](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/89afb0ef6ebb58d1a7a12bba042ddc671d5bf302/docs/atas/2026-10-08-lucas.md): uso pelo celular e menção a Chrome/Safari. | Não confirma automaticamente 360 px nem a baseline completa de versões e sistemas do PR #70. |
| RN01/US02 — treinador único e ativação | Regra definida nas versões consultadas; o [PR #70](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/70#issuecomment-6926600139) pede o registro do cliente ou identificação como proposta. | Confirmação específica da versão atual por Lucas não localizada nas atas examinadas. |
| RNF07 e desempenho — RNF11 histórico/RNF10 na branch RF | Metas identificadas nos documentos e aceites, com divergências acima. | Retorno de Lucas sobre os compromissos atuais não localizado nas fontes vinculadas. |

Não foi localizada uma relação completa de requisitos atuais confirmados por Lucas, com versões e decisões. A confirmação interna dos 65 RFs não a substitui. Quem acompanhou as validações precisa vincular os registros existentes; mudanças ainda não confirmadas permanecem pendentes. Não classificar todos como aprovados nem todos como rejeitados por ausência desse vínculo.

### Disponibilidade e estado das histórias {#disponibilidade-historias}

O [PR #74](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/74) disponibilizou este registro para revisão em 16/11 e foi integrado a `docs` em 17/11. A [conferência de publicação](#dod05-publicacao) apresenta o resultado dessa entrega documental. A situação das histórias abaixo tem evidências próprias.

Nenhuma das cinco histórias foi declarada concluída. Em US01/US02 faltam persistência, códigos, unicidade e termos; o consentimento de menores em RN16 precisa ser conciliado com RF4814, atualmente fora do MVP. US03 não comprova revogação no servidor. US04/US05 precisam de destinos, termos e permissões integrados; US05 ainda depende da API por e-mail.

O frontend foi disponibilizado para revisão no [Draft PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77), commit `29397ddd21f181020f4cb58e11c74f77df4acc3c`. A execução local dessa versão em 16/11, às 16h51 de Brasília, aprovou 54 testes Vitest, lint e build. Os testes usam requisições simuladas e não comprovam integração com API e banco. A [identificação da versão examinada](arquivos/verificacao-interface-2026-11-16.json) contém os 22 hashes, comandos, ambiente e trechos das saídas reais. A execução anterior de 38 testes pertence a um registro histórico local, sem commit público correspondente, e não é usada como evidência desta versão.

Para o DoD das histórias, DoD01/DoD03/DoD04 têm comprovação parcial; DoD02 e DoD05 não estão atendidos, e DoD06 depende da validação pertinente ao objetivo da entrega. O PR #77 comprova disponibilidade para revisão do código, não integração nem conclusão. A revisão independente das USs continua pendente.

### Conferência do DoD05 após o merge {#dod05-publicacao}

**Publicação e disponibilidade verificadas.** A conferência abrangeu o registro de aplicação de DoR/DoD e seus anexos. A revisão independente do artefato permanece pendente no DoD02.

| Etapa | Resultado | Evidência |
| --- | --- | --- |
| Integração em `docs` | PR #74 mesclado em 17/11/2026 no commit `9ad209c`. | [PR #74](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/74) |
| Deploy | Job `deploy` concluído com sucesso em 17/11/2026. | [Execução 44029779749](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/actions/runs/44029779749) |
| Conferência no site | Em 27/11/2026 às 20h35, no horário de Brasília, abriram a página, o PDF e o JSON. Os anexos coincidiram byte a byte com `docs` em `be5c5f4`. | [Página](https://mdsreq-fga-unb.github.io/REQ-2026.2-T01-SpaceJam/aplicacao_dor_dod/) · [PDF](https://mdsreq-fga-unb.github.io/REQ-2026.2-T01-SpaceJam/arquivos/conferencia-dor-iteracao1-2026-11-16.pdf) · [JSON](https://mdsreq-fga-unb.github.io/REQ-2026.2-T01-SpaceJam/arquivos/verificacao-interface-2026-11-16.json) · [Versão publicada `c7cc80c`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/c7cc80c3ba907ca78e978676c220c6b8332890d5) |
| Atribuição da conferência | Pendente de confirmação no registro interno. | A data, os destinos e as versões constam acima. |

A conferência se refere à entrega documental do PR #74. A aplicação do DoD ao Backlog/MVP segue em [registro próprio](#aplicacao-backlog-mvp).

## Evidências da Iteração 4 e conferência de 29/11/2026 {#evidencias-iteracao4}

### #115 · Prontidão para construção {#dor-iteracao4-115}

O registro de conformidade da dupla, compartilhado em 28/11, relaciona escopo, códigos, critérios, regras e dependências para DoR01 a DoR05. A conferência de 29/11 vinculou esse registro às fichas de aceite e à atribuição exibida no acompanhamento da equipe. [Issue #115](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/115) · [Planilha de acompanhamento, USs da Iteração 4](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRt8Ud_3TcOtCYKyHtc/edit#gid=0&range=O10:S14)

| História | Recorte documentado no DoR01–DoR05 |
| --- | --- |
| [US12 · RF1212](criterios_aceitacao.md#ca-us12) | Consulta da nota por exercício prescrito. Depende do registro da nota e do item de treino. |
| [US13 · RF1213](criterios_aceitacao.md#ca-us13) | Registro de nota de 1 a 5 por exercício prescrito, com bloqueio após conclusão do treino. |
| [US14 · RF1214](criterios_aceitacao.md#ca-us14) | Edição de nota existente, com o mesmo bloqueio após conclusão. |
| [US51 · RF3610](criterios_aceitacao.md#ca-us51) | Consulta do feedback do aluno e indicação de edição. Depende dos registros de criação e edição do feedback. |
| [US64 · RF4813](criterios_aceitacao.md#ca-us64) | Exclusão pelo titular aluno com autenticação, confirmação e protocolo. O aceite de remoção de mídias depende da integração com o fluxo de vídeo. |

**DoR06 parcialmente comprovado nas cinco histórias.** A planilha atribui US12, US13, US14, US51 e US64 a Guilherme e Luiz e registra o estado “Concluída”, na fase “Validação”. Ela documenta a atribuição e a situação em 29/11. Na matriz consultada em 30/11, US12, US13, US14 e US51 estão na faixa de esforço 1–2 e US64 na faixa 3–5. Falta registrar se a carga de cada história cabia na disponibilidade dos executores. O CT de 1,60 informado para a US51 é critério técnico. A decisão de início também precisa de fonte datada e vinculada à versão. Uma confirmação posterior deve usar sua data efetiva. [Acordo de DoR](dor_dod.md)

**Conferência de 30/11.** O Backlog proposto no #152 materializa a atribuição das cinco histórias e as registra em validação. Nessa proposta, US12, US13 e US14 aparecem na Iteração 4 e US51 e US64 aparecem na Iteração 5. Já os PRs de frontend e backend abrangem as cinco histórias na mesma integração. A diferença de agrupamento fica registrada com as respectivas fontes. As aberturas dos PRs em 27/11 (frontend) e 28/11 (backend) datam a apresentação do trabalho para integração. A compatibilidade entre esforço e disponibilidade da dupla e a decisão anterior à construção ainda precisam de fonte própria. [Backlog proposto no #152](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/0867a332281ad3ac499cf259cbdf64e55d55ac15/docs/backlog.md#L126-L151) · [Frontend #139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139) · [Backend #144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144)

### #115 · Decisão de integrar a US33 {#dor-us33-integracao}

Em 27/11/2026, Thiago comunicou a conclusão do backend e autorizou Luiz a iniciar a integração da US33. O recorte partiu da prévia do frontend em `3d4b842` e do contrato da API em `8c7f3e3`. A conferência de 30/11 reúne os registros da decisão e da implementação. [Frontend #140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140) · [Backend #141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141)

| Critério | O que estava definido para a integração |
| --- | --- |
| DoR01 | [RF2416/US33](requisitos.md#rf2416) identifica o treinador e o objetivo de associar pares de erro e orientação a um exercício cadastrado. |
| DoR02 | RF2416 está no MVP, com prioridade Must Have. Os PRs #140, #141 e #143 identificam a associação no recorte da Iteração 4. |
| DoR03 | Os [CAs da US33](criterios_aceitacao.md#ca-us33) cobrem a exibição ao aluno, a orientação obrigatória, vários pares e o acesso restrito. O contrato do #141 permite verificar a cópia independente e a atualização da lista após salvar. |
| DoR04 | O #141 define que cada par é copiado para o exercício de destino, a seleção só admite orientação preenchida e somente o treinador pode associar. A confirmação da cópia independente com o cliente ficou para a validação. [RN14](regras_negocio.md#rn14) · [RNF08](requisitos_nao_funcionais.md#rnf08) · [RNF14](requisitos_nao_funcionais.md#rnf14) |
| DoR05 | O frontend identificou a dúvida sobre a origem dos pares no #140. O #141 definiu a busca de pares e a associação sobre a estrutura existente. O #143 integrou os dois, preservando as orientações na prescrição (RN23). |
| DoR06 | Thiago entregou o backend e Luiz assumiu o frontend e a integração. O [quadrante de valor e esforço no Miro](https://miro.com/app/board/uXjVHrFoSVo=/) situa a US33 na faixa de esforço 3–5. A disponibilidade para esse trabalho ainda precisa de registro. |

**Decisão registrada.** Seguir com a integração do frontend ao contrato do backend e encaminhar a confirmação da cópia independente para a validação com o cliente. O [PR #143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143) preserva o escopo, os resultados de teste e essa pendência. A decisão se aplica à integração, etapa posterior à construção do frontend e do backend.

### #116 · DoD aplicado à entrega da US35 {#dod-iteracao4-116}

**Exemplo principal · PR #135.** Anderson pediu no grupo da equipe uma revisão da US35. Na [US35 CA03](criterios_aceitacao.md#ca-us35-03), Luiz revisou em 27/11 o commit `911445a` de Anderson no PR #135 e confirmou com PostgreSQL que a prescrição preservava título e descrição do vídeo-base. O revisor identificou que os campos ainda faltavam na resposta e na tela do aluno. O commit `2376981` corrigiu os dois pontos e acrescentou testes. Anderson pediu uma nova conferência no grupo, e Luiz integrou o PR depois da correção. Em 30/11, as três suítes de frontend de detalhe de treino, tela e API da demonstração passaram (21 testes, commit `684936d`). Na versão integrada `004b2c5`, passaram 19 testes de API com SQLite, incluindo os cenários de cadastro, atualização, prescrição, leitura pelo aluno e acesso restrito. [Merge do PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/004b2c5cc860dc4910c0f1b12e539b232990c66c) · [Revisão do PR #135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135#issuecomment-7220913084) · [Correção e evidências](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135#issuecomment-7221969463) · [Versão testada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/684936d688e1f02d4a5cd4c60b145acc4b12095a)

**Alcance do exemplo.** A revisão por outro integrante (DoD02), os testes do critério (DoD03) e a integração (DoD05) têm evidência para esse recorte da US35. A ficha liga o [RF2418](requisitos.md#rf2418) aos critérios da [US35](criterios_aceitacao.md#ca-us35) e o CA03 à [RN14](regras_negocio.md#rn14).

| Critério da US35 | Evidência na versão integrada `004b2c5` |
| --- | --- |
| [CA01](criterios_aceitacao.md#ca-us35-01) | O treinador cadastra título e descrição. A consulta retorna os dois campos. |
| [CA02](criterios_aceitacao.md#ca-us35-02) | A atualização substitui os textos e a alteração de um campo preserva o outro. |
| [CA03](criterios_aceitacao.md#ca-us35-03) | A prescrição copia os metadados e o detalhe do treino devolve os valores ao aluno. A renderização também foi retestada no frontend em `684936d`. |
| [CA04](criterios_aceitacao.md#ca-us35-04) | A tentativa de alterar os campos com perfil de aluno recebe 403 e os textos ficam intactos. |

[Testes da biblioteca](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/004b2c5cc860dc4910c0f1b12e539b232990c66c/backend/apps/exercicios/tests.py#L1246) · [Teste da consulta pelo aluno](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/004b2c5cc860dc4910c0f1b12e539b232990c66c/backend/apps/treinos/tests_execucao.py#L68)

| Critério do DoD | Alcance da evidência da US35 |
| --- | --- |
| DoD01 | Os quatro CAs da entrega de metadados do vídeo-base têm evidência na tabela acima, incluindo a consulta pelo aluno. |
| DoD02 | A revisão de outro integrante, o problema apontado e o commit de correção constam no #135. |
| DoD03 | Os testes cobrem registro, alteração, preservação na prescrição, consulta e restrição por perfil. A correção também foi retestada no frontend. |
| DoD04 | RF2418, os quatro CAs, RN14 e os testes estão vinculados neste registro. A conferência cobre os metadados e a preservação da prescrição. |
| DoD05 | Código integrado à develop em 27/11, no commit identificado acima. O PR também reúne as evidências da revisão. |
| DoD06 | A validação com o cliente permanece sem registro específico para a US35. O exemplo comprova a entrega técnica revisada e integrada. |

**Histórico da publicação.** A análise documental do PR #74 tem [registro de publicação no Pages](#dod05-publicacao), com versão, execução do deploy e conferência dos anexos. Em 29/11, o GitHub ainda não listava uma submissão de revisão no PR. Para comprovar o DoD02 desse documento, falta vincular uma revisão de integrante diferente do autor, com versão, data, resultado e tratamento dos apontamentos. [Issue #116](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/116) · [PR #74](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/74)

**Evidência complementar.** O PR #145 integrou as cinco histórias à `develop` em 29/11/2026 às 13h02, horário de Brasília, no merge `09f22dd`. Na versão verificada antes do merge, `3658778`, passaram 355 testes de frontend, com 13 ignorados, e 345 de backend com PostgreSQL, com um ignorado. Lint, build, checagem e aplicação das migrações também passaram. [PR #145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145) · [Commit integrado](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c)

**Revisão de interface.** Em 26/11, Thiago testou o registro de lesões na US11 e sugeriu separar as entradas do histórico em uma lista legível. Luiz atualizou o perfil em `f3c1e6a`. Após conferir o ajuste, Thiago integrou o PR naquele dia. [Commit do ajuste](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/f3c1e6a401af068607794539848832735983c3e5) · [PR #133](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/133)

| Aceite de ambiente | Resultado registrado | Verificação restante |
| --- | --- | --- |
| [US51 CA04](criterios_aceitacao.md#ca-us51-04) | 50 consultas simultâneas à API em rede local, com 100 respostas HTTP válidas e máximo de 2,42 s. | Medir o carregamento da tela completa no ambiente de entrega, com Fast 4G e as condições da RNF10. |
| [US64 CA03](criterios_aceitacao.md#ca-us64-03) | A exclusão removeu o registro do vídeo do PostgreSQL e o arquivo do armazenamento simulado. | Com a US42 no ambiente de entrega, repetir com conta fictícia e vídeo no Supabase. Confirmar a remoção e a perda de acesso. |

O merge comprova a integração do código à `develop`. Os dois aceites permanecem pendentes no DoD do produto. Os compromissos de RNFs e o recorte de MVP seguem [em conciliação](#conciliacao-rnfs).

**Escopo dos aceites de mídia e desempenho.** O CA02 da US42 cobra a barra durante a transferência. O término em 100% e a confirmação em até 1 segundo pertencem ao ensaio da RNF07, com reteste local na branch de correção. Os CAs de desempenho que já citam 5 segundos continuam exigindo medição. O ensaio completo da RNF10 acrescenta Fast 4G, carga concorrente e o cálculo do p95. As proteções básicas da RNF12 já são obrigatórias no MVP. A publicação do aplicativo permite verificar essas condições no ambiente de entrega. A classificação de RNF07 e RNF10 continua sujeita a decisão registrada da equipe.

### #126 · Verificação de correções e validação com o cliente {#verificacao-validacao-126}

A verificação interna compara o que o catálogo, a regra, a história, o critério e a representação dizem sobre o mesmo comportamento. Registra o problema, o ajuste e o resultado da conferência. A validação com o cliente registra o retorno sobre os fluxos avaliados e as decisões que resultaram desse retorno.

Em 27/11/2026, Luiz comparou catálogo, regras, critérios e representação informal da branch `docs` no commit `be5c5f4`. A verificação interna abaixo registra achados, correções e pontos a retestar. A demonstração ao cliente foi registrada separadamente. [Versão documental examinada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/be5c5f43c0d4c9b2a946088de0fe4aaeda0e8a74/docs)

| Achado | Correção ou encaminhamento | Verificação e situação |
| --- | --- | --- |
| A [US37 CA03](criterios_aceitacao.md#ca-us37-03) exige preservar erros e orientações nos treinos já prescritos. | A prescrição criada na US24 guarda os dados do exercício no momento da inclusão, conforme a [RN23](regras_negocio.md#rn23). | Em 27/11, na `develop` em `6f2c875`, a API com PostgreSQL manteve os dois pares originais nas consultas de aluno e treinador. A nova prescrição, criada depois de editar um par e remover outro, trouxe somente o par atualizado. O teste equivalente da US37 ainda estava ignorado. [PR #106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/106) · [PR #136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136) · [Versão testada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/6f2c875cf5fc5cb7530cccb95032deec4728459b) |
| Na revisão da [US19 CA03](criterios_aceitacao.md#ca-us19-03), confirmar uma remoção já persistia a exclusão antes de salvar. | A remoção passa a valer ao salvar. Cancelar descarta a alteração. | O PR #142 testou remoção seguida de cancelamento, persistência ao salvar e preservação do feedback do aluno. A suíte de treinos registrou 140 testes aprovados com PostgreSQL. [PR #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142) |
| O cenário narrativo atribuía ao atleta o estado “Concluído”. A RN06 descreve estados por exercício e a RN07 descreve estados por treino. | O cenário passa a distinguir a dificuldade por exercício, o treino marcado como “Feito” pelo aluno e a conclusão pelo treinador. | A [representação atualizada](representacao_informal.md#2-historias-do-dia-a-dia) aponta para os critérios de US13, US29 e US15. A representação formal também passou a distinguir avaliação do exercício e conclusão do treino, conforme a conferência abaixo. [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) · [PR #145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145) |
| A [US42 CA02](criterios_aceitacao.md#ca-us42-02) vinculava o progresso do envio a RNF07 e RNF12 no commit `be5c5f4`. | A [RNF07](requisitos_nao_funcionais.md#rnf07) fica no CA02. A [RNF12](requisitos_nao_funcionais.md#rnf12), de privacidade, segue na [US42 CA04](criterios_aceitacao.md#ca-us42-04). | Corrigidos os vínculos entre os critérios e os requisitos. A classificação da RNF07 e a comprovação do progresso no produto seguem [em conciliação](#conciliacao-rnfs). |

#### Resultado principal nos critérios selecionados {#resultado-principal-126}

Em 30/11, a revisão relacionou a ficha e o CA que cobre o comportamento principal nos fluxos inspecionados. As versões e o alcance da evidência estão registrados abaixo.

| História | Critério principal conferido | Evidência e encaminhamento |
| --- | --- | --- |
| [RF1215/US15](requisitos.md#rf1215) e [RF2312/US29](requisitos.md#rf2312) | [US15 CA01](criterios_aceitacao.md#ca-us15-01) e [US29 CA01](criterios_aceitacao.md#ca-us29-01) | A conclusão pelo treinador e a marcação **Feito** pelo aluno são ações distintas conforme a RN07. A representação informal usa a mesma distinção. [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) · [Reteste de US29](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) |
| [RF2304/US21](requisitos.md#rf2304) | [CA02](criterios_aceitacao.md#ca-us21-02) | Exige listar os planejamentos anteriores com seus treinos. O caso funcional fica separado do prazo de carga do CA01. [Implementação e testes no PR #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142) |
| [RF2416/US33](requisitos.md#rf2416) | [CA03](criterios_aceitacao.md#ca-us33-03) e [CA02](criterios_aceitacao.md#ca-us33-02) | 17 testes de API passaram em `09f22dd` com SQLite. A associação preservou os pares existentes, criou cópias independentes e recusou par sem orientação. O CA02 foi alinhado ao fluxo de seleção de pares já cadastrados. Um par sem orientação fica indisponível para seleção e a API recusa a associação caso ele seja enviado. [Testes de associação](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c/backend/apps/exercicios/tests.py#L1576) |
| [RF3501/US42](requisitos.md#rf3501) | [CA01](criterios_aceitacao.md#ca-us42-01) e [CA02](criterios_aceitacao.md#ca-us42-02) | O limite anterior de 100 MB foi ajustado para os 50 MB que o aplicativo aplica na versão `12dc3db`. Foram alinhados o CA de envio e o [CA de substituição](criterios_aceitacao.md#ca-us43-03), a [RN09](regras_negocio.md#rn09), as fichas de mídia e o [invariante de upload](representacao_formal.md#inv-05-restricoes-tecnicas-de-midia-no-upload). O [PR #146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146) registra também o progresso de um envio real. |
| [RF3610/US51](requisitos.md#rf3610) | [CA01](criterios_aceitacao.md#ca-us51-01) e [CA03](criterios_aceitacao.md#ca-us51-03) | A API retornou o feedback editado ao treinador vinculado no treino concluído. O [ensaio local](#ensaio-local-rnf07-rnf10) cumpriu cinco segundos com rede emulada e carga simultânea. A medição do CA04 na versão de entrega segue pendente. [Reteste de US51](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) |

**Conferência das referências em 30/11.** O RF01211 consta como código histórico vinculado ao [RF1215](requisitos.md#rf1215). O Backlog proposto no #152 usa os pares RF1215/US15 e RF2312/US29. A [US11 atual](criterios_aceitacao.md#ca-us11) trata do histórico de lesões e dos dados de avaliação do aluno. A [representação formal](representacao_formal.md#op-03-avaliacao-do-exercicio) passou a distinguir o estado do treino do estado do exercício prescrito. O teste da US45 consulta um exercício devolvido enquanto o treino continua *Em andamento*, e a US15 tem uma operação própria para concluir ou devolver o treino. A revisão documental registra essa distinção na versão integrada; o aceite da regra com o cliente segue separado. [Backlog proposto](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/0867a332281ad3ac499cf259cbdf64e55d55ac15/docs/backlog.md#L114-L116) · [Teste de estados da US45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/7eb596f06e62a99811d722c4bc386ad1f3e8a898/backend/apps/videos/tests.py#L1439-L1448) · [Testes da US15](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/7eb596f06e62a99811d722c4bc386ad1f3e8a898/backend/apps/treinos/tests_execucao.py#L170-L197)

**Validação com o cliente.** A devolutiva de 22/11 aprova o visual do primeiro protótipo apresentado. Em 29/11, Thiago demonstrou o aplicativo nos perfis de treinador e aluno. Lucas comentou o exemplo de exercício, a associação de erros e orientações e a possibilidade de reaproveitar treinos inteiros. O [registro da reunião](atas/2026-11-29-demonstracao-incremento.md) identifica os participantes e vincula os fluxos e encaminhamentos às minutagens da gravação. A [conferência da versão](atas/2026-11-29-demonstracao-incremento.md#versao-demonstrada) vincula o recorte a `09f22dd`, commit de referência da `develop` no horário da reunião. A URL e o SHA da instância exibida ainda precisam de confirmação. O [reteste interno do feedback](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) cobre a consulta pelo treinador. Falta registrar o retorno do uso da versão de entrega pelo cliente. [Roteiro RAD da equipe](https://docs.google.com/document/d/1pVuvSq5PfPDG7rpzu4ueUvvtmoXinEzKwGMjECMtsxI/edit) · [Primeiro protótipo](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=133-873) · [Issue #126](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126)

## Pendências para concluir as issues {#pendencias}

| Pendência | Encaminhamento |
| --- | --- |
| Avaliação e decisão de início da Iteração 1 | PDF original localizado e vinculado, preservando DoR01–DoR05. Falta identificar os commits das fontes dele. Thiago relata posteriormente início informal com Guilherme, sem registro formal contemporâneo; a transcrição comprova continuidade, não liberação coletiva. A equipe precisa registrar o planejamento e a decisão atual com data real, sem reconstruir aprovação anterior. |
| DoR06 dos oito itens | Conferência parcial acima: conciliar nomes do Backlog com a divisão atual, usar a faixa de esforço por US já localizada e demonstrar compatibilidade com a capacidade. Thiago/executores: fornecer o registro existente ou completar o planejamento com a data real. |
| DoD02 e correções do Backlog/MVP | Guilherme: corrigir os achados. Outro integrante, diferente do autor: registrar nome, data, versão/commit, apontamentos, correções verificadas e resultado. O monitor fornece feedback externo e não substitui essa revisão. |
| Confirmações de requisitos | A demonstração de 29/11 tem commit de referência e retorno inicial documentados. Falta confirmar a instância exibida e completar o RAD com o [teste de uso na versão de entrega](atas/2026-11-29-demonstracao-incremento.md#teste-pendente). |
| Upload e desempenho | Anderson, Thiago e Guilherme: conciliar RNFs, aceites e recorte, com decisão registrada. |
| DoD05 da entrega documental | Merge, deploy e conferência dos destinos registrados. Confirmar a atribuição da conferência no registro interno. [Ver evidências](#dod05-publicacao). |

As issues #59 e #60 continuam abertas enquanto faltarem essas comprovações. As pendências não impedem publicar correções factuais já verificadas, mas impedem declarar o DoR/DoD integralmente cumprido.

**Revisão das issues #115, #116 e #126.** A devolutiva do monitor sobre se o material atende ao pedido e o fechamento das issues permanecem pendentes. No DoR06, há evidência de esforço por faixa e de capacidade planejada do ciclo. Falta vincular a disponibilidade dos executores e a decisão de início. No DoD02, as revisões dos PRs #135 e #133 estão comprovadas. A revisão independente do artefato do PR #74 segue pendente. O retorno de Lucas e as verificações de ambiente completam os pontos de validação descritos acima. [#115](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/115) · [#116](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/116) · [#126](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126)
