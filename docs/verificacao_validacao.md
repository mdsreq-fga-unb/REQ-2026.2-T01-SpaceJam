# Verificação dos artefatos e validação do incremento {#verificacao-validacao-126}

A verificação interna compara o que o catálogo, a regra, a história, o critério e a representação dizem sobre o mesmo comportamento. Registra o problema, o ajuste e o resultado da conferência. A validação com o cliente registra o retorno sobre os fluxos avaliados e as decisões que resultaram desse retorno.

Em 27/11/2026, Luiz comparou catálogo, regras, critérios e representação informal da branch `docs` no commit `be5c5f4`. A verificação interna abaixo registra achados, correções e pontos a retestar. A demonstração ao cliente foi registrada separadamente. [Versão documental examinada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/be5c5f43c0d4c9b2a946088de0fe4aaeda0e8a74/docs)

| Achado | Correção ou encaminhamento | Verificação e situação |
| --- | --- | --- |
| A [US37 CA03](criterios_aceitacao.md#ca-us37-03) exige preservar erros e orientações nos treinos já prescritos. | A prescrição criada na US24 guarda os dados do exercício no momento da inclusão, conforme a [RN23](regras_negocio.md#rn23). | Em 27/11, na `develop` em `6f2c875`, a API com PostgreSQL manteve os dois pares originais nas consultas de aluno e treinador. A nova prescrição, criada depois de editar um par e remover outro, trouxe somente o par atualizado. O teste equivalente da US37 ainda estava ignorado. [PR #106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/106) · [PR #136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136) · [Versão testada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/6f2c875cf5fc5cb7530cccb95032deec4728459b) |
| Na revisão da [US19 CA03](criterios_aceitacao.md#ca-us19-03), confirmar uma remoção já persistia a exclusão antes de salvar. | A remoção passa a valer ao salvar. Cancelar descarta a alteração. | O PR #142 testou remoção seguida de cancelamento, persistência ao salvar e preservação do feedback do aluno. A suíte de treinos registrou 140 testes aprovados com PostgreSQL. [PR #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142) |
| O cenário narrativo atribuía ao atleta o estado “Concluído”. A RN06 descreve estados por exercício e a RN07 descreve estados por treino. | O cenário passa a distinguir a dificuldade por exercício, o treino marcado como “Feito” pelo aluno e a conclusão pelo treinador. | A [representação atualizada](representacao_informal.md#2-historias-do-dia-a-dia) aponta para os critérios de US13, US29 e US15. A representação formal também passou a distinguir avaliação do exercício e conclusão do treino, conforme a conferência abaixo. [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) · [PR #145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145) |
| A [US42 CA02](criterios_aceitacao.md#ca-us42-02) vinculava o progresso do envio a RNF07 e RNF12 no commit `be5c5f4`. | A [RNF07](requisitos_nao_funcionais.md#rnf07) fica no CA02. A [RNF12](requisitos_nao_funcionais.md#rnf12), de privacidade, segue na [US42 CA04](criterios_aceitacao.md#ca-us42-04). | Corrigidos os vínculos entre os critérios e os requisitos. O progresso do upload foi conferido no [ensaio local](aplicacao_dor_dod.md#ensaio-local-rnf07-rnf10). |
| O [bloqueio de cadastro de menores de 24/11](aplicacao_dor_dod.md) impediria o uso pelo público descrito pelo treinador, que informou atender somente menores. O ingresso depende da autorização prevista na [RN16](regras_negocio.md#rn16). | A equipe responsável por contas integrou o cadastro com declaração de consentimento do responsável na [US63, PR #155](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155). | Na `develop`, o [commit `b1fa33c`](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/b1fa33cd9787e332984a23a056881d47b2ef4264) permite o cadastro de menor com a declaração e recusa a submissão sem ela. Cabe à equipe de implantação confirmar a revisão publicada e conferir o fluxo de autorização com o treinador no piloto. [Discussão de 29/11](atas/2026-11-29-demonstracao-incremento.md) |

## Revisão por pares e registro das correções {#revisao-por-pares}

O [PR #160](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/160) registra a inspeção do catálogo, das regras e dos CAs, com resultados e correções nos vínculos. O [PR #157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/157) detalha a proposta de rastreabilidade e informa a atualização correspondente no Miro. Esses registros complementam a comparação feita em 27/11. Os textos abaixo indicam o recorte conferido nos testes e nos artefatos desta proposta.

| Ponto conferido | Tratamento |
| --- | --- |
| Conclusão do treino e seleção de pares (US15 CA01 e US33 CA02) | A conciliação das referências fica no [PR #157](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/157). A conferência aqui registra a RN07 para a conclusão e o comportamento observado no #143: pares sem orientação ficam fora da seleção e a API recusa o ID se enviado. |
| Vínculo e privacidade do vídeo e do feedback (US42 CA04, US45 CA01 e US57 CA01) | A redação desses critérios fica no [PR #158](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/158). A revisão de RNFs e suas referências fica no [PR #165](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/165). Este registro acompanha o que foi verificado. |
| Situação das fichas | As verificações do catálogo preservam o estado registrado para cada versão. Ficha atualizada requer conferência do registro antes de ser exibida como validada. |

## Resultado principal nos critérios selecionados {#resultado-principal-126}

Em 30/11, a revisão aprofundou seis histórias em cinco fluxos do MVP (US15, US21, US29, US33, US42 e US51). A seleção cobre as inconsistências que motivaram a issue: estados de treino, critérios centrados em desempenho ou acesso e divergências entre a regra, a redação e o comportamento da aplicação. Cada linha aponta para a ficha, o resultado funcional e a evidência usada na conferência. O recorte é amostral.

| História | Critério principal conferido | Evidência e encaminhamento |
| --- | --- | --- |
| [RF1215/US15](requisitos.md#rf1215) e [RF2312/US29](requisitos.md#rf2312) | [US15 CA01](criterios_aceitacao.md#ca-us15-01) e [US29 CA01](criterios_aceitacao.md#ca-us29-01) | A conclusão pelo treinador e a marcação **Feito** pelo aluno são ações distintas conforme a RN07. A representação informal usa a mesma distinção. [PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) · [Reteste de US29](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) |
| [RF2304/US21](requisitos.md#rf2304) | [CA02](criterios_aceitacao.md#ca-us21-02) | Exige listar os planejamentos anteriores com seus treinos. O caso funcional fica separado do prazo de carga do CA01. [Implementação e testes no PR #142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142) |
| [RF2416/US33](requisitos.md#rf2416) | [CA03](criterios_aceitacao.md#ca-us33-03) e [CA02](criterios_aceitacao.md#ca-us33-02) | 17 testes de API passaram em `09f22dd` com SQLite. A associação preservou os pares existentes e criou cópias independentes. Pares sem orientação ficaram fora da lista de candidatos, e a API recusou a associação quando um desses IDs foi enviado. Essa constatação orienta a conciliação do CA02 no #157. [Testes de associação](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c/backend/apps/exercicios/tests.py#L1576) |
| [RF3501/US42](requisitos.md#rf3501) | [CA01](criterios_aceitacao.md#ca-us42-01) e [CA02](criterios_aceitacao.md#ca-us42-02) | O limite anterior de 100 MB foi ajustado para os 50 MB que o aplicativo aplica na versão `12dc3db`. Foram alinhados o CA de envio e o [CA de substituição](criterios_aceitacao.md#ca-us43-03), a [RN09](regras_negocio.md#rn09), as fichas de mídia e o [invariante de upload](representacao_formal.md#inv-05-restricoes-tecnicas-de-midia-no-upload). O [PR #146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146) registra também o progresso de um envio real. |
| [RF3610/US51](requisitos.md#rf3610) | [CA01](criterios_aceitacao.md#ca-us51-01) e [CA03](criterios_aceitacao.md#ca-us51-03) | A API retornou o feedback editado ao treinador vinculado no treino concluído. O [ensaio local](aplicacao_dor_dod.md#ensaio-local-rnf07-rnf10) cumpriu cinco segundos com rede emulada e carga simultânea. O resultado se limita ao ensaio local. [Reteste de US51](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) |

**Conferência das referências em 30/11.** O RF01211 consta como código histórico vinculado ao [RF1215](requisitos.md#rf1215). O Backlog proposto no #152 usa os pares RF1215/US15 e RF2312/US29. A [US11 atual](criterios_aceitacao.md#ca-us11) trata do histórico de lesões e dos dados de avaliação do aluno. A [representação formal](representacao_formal.md#op-03-avaliacao-do-exercicio) passou a distinguir o estado do treino do estado do exercício prescrito. O teste da US45 consulta um exercício devolvido enquanto o treino continua *Em andamento*, e a US15 tem uma operação própria para concluir ou devolver o treino. A revisão documental registra essa distinção na versão integrada; o aceite da regra com o cliente segue separado. [Backlog proposto](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/0867a332281ad3ac499cf259cbdf64e55d55ac15/docs/backlog.md#L114-L116) · [Teste de estados da US45](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/7eb596f06e62a99811d722c4bc386ad1f3e8a898/backend/apps/videos/tests.py#L1439-L1448) · [Testes da US15](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/7eb596f06e62a99811d722c4bc386ad1f3e8a898/backend/apps/treinos/tests_execucao.py#L170-L197)

### Conferência documental do MVP {#cobertura-documental-mvp}

A conferência de 30/11 considerou os 49 requisitos com selo MVP nas fichas do catálogo, na [versão à época da revisão](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/tree/d4d8c7f8ac0c70071cb07bedf4cea85b75a47734/docs). Para cada história, a tabela indica o cenário que descreve o resultado principal. As fichas e as seções de critérios vinculadas detalham as condições de acesso, as regras e os RNFs aplicáveis. Esta tabela registra a leitura dos artefatos. A execução dos cenários permanece documentada nas evidências dos fluxos inspecionados acima.

| História e requisito | Critérios consultados | Resultado descrito na documentação |
| --- | --- | --- |
| [US01 · RF1101](requisitos.md#rf1101) | [CA01](criterios_aceitacao.md#ca-us01-01) | Cria a conta do aluno e a vincula ao treinador. |
| [US02 · RF1102](requisitos.md#rf1102) | [CA01](criterios_aceitacao.md#ca-us02-01) | Ativa a conta de treinador e gera o código de vínculo. |
| [US03 · RF1103](requisitos.md#rf1103) | [CA01](criterios_aceitacao.md#ca-us03-01) | Encerra a sessão, volta ao login e invalida o acesso anterior. |
| [US04 · RF1104](requisitos.md#rf1104) | [CA01](criterios_aceitacao.md#ca-us04-01) | Autentica o aluno e abre sua página inicial. |
| [US05 · RF1105](requisitos.md#rf1105) | [CA01](criterios_aceitacao.md#ca-us05-01) | Autentica o treinador e abre sua página inicial. |
| [US07 · RF1107](requisitos.md#rf1107) | [CA01](criterios_aceitacao.md#ca-us07-01) | Salva os dados de perfil que o aluno pode editar. |
| [US08 · RF1108](requisitos.md#rf1108) | [CA01](criterios_aceitacao.md#ca-us08-01) | Atualiza a senha e exige a nova senha no login. |
| [US10 · RF1110](requisitos.md#rf1110) | [CA01](criterios_aceitacao.md#ca-us10-01), [CA03](criterios_aceitacao.md#ca-us10-03), [CA04](criterios_aceitacao.md#ca-us10-04) | **Parcial.** Os cenários verificam o envio do link, a expiração e a senha inválida. O caso de redefinição bem-sucedida com novo login não está explícito. |
| [US11 · RF1111](requisitos.md#rf1111) | [CA01](criterios_aceitacao.md#ca-us11-01) | Verifica a persistência de lesões. A descrição do RF se limita a lesões. A história também cita objetivos e aptidão física, e o CA menciona objetivos. |
| [US12 · RF1212](requisitos.md#rf1212) | [CA02](criterios_aceitacao.md#ca-us12-02), [CA03](criterios_aceitacao.md#ca-us12-03) | Mostra a nota por exercício ou informa que ela não foi registrada. |
| [US13 · RF1213](requisitos.md#rf1213) | [CA02](criterios_aceitacao.md#ca-us13-02) | Salva a nota no exercício do treino e a disponibiliza ao treinador. |
| [US14 · RF1214](requisitos.md#rf1214) | [CA01](criterios_aceitacao.md#ca-us14-01) | Permite ao aluno alterar a nota durante a vigência da edição. |
| [US15 · RF1215](requisitos.md#rf1215) | [CA01](criterios_aceitacao.md#ca-us15-01), [CA02](criterios_aceitacao.md#ca-us15-02) | Conclui o treino pela ação do treinador, inclusive no cenário presencial. |
| [US18 · RF2301](requisitos.md#rf2301) | [CA03](criterios_aceitacao.md#ca-us18-03) | Confirma que o planejamento salvo aparece para o aluno. |
| [US19 · RF2302](requisitos.md#rf2302) | [CA01](criterios_aceitacao.md#ca-us19-01) | Atualiza a prescrição do aluno quando o treinador salva a edição. |
| [US21 · RF2304](requisitos.md#rf2304) | [CA02](criterios_aceitacao.md#ca-us21-02) | Lista os planejamentos anteriores com seus treinos. |
| [US23 · RF2306](requisitos.md#rf2306) | [CA01](criterios_aceitacao.md#ca-us23-01), [CA02](criterios_aceitacao.md#ca-us23-02) | Mostra o estado do treino, incluindo **Feito** enquanto aguarda avaliação. |
| [US24 · RF2307](requisitos.md#rf2307) | [CA01](criterios_aceitacao.md#ca-us24-01) | Estrutura o treino com os exercícios e os parâmetros prescritos. |
| [US25 · RF2308](requisitos.md#rf2308) | [CA01](criterios_aceitacao.md#ca-us25-01) | Salva a nova configuração do treino. |
| [US27 · RF2310](requisitos.md#rf2310) | [CA02](criterios_aceitacao.md#ca-us27-02), [CA03](criterios_aceitacao.md#ca-us27-03) | Mostra os treinos, exercícios e parâmetros do planejamento vigente e prevê o estado vazio. |
| [US28 · RF2311](requisitos.md#rf2311) | [CA01](criterios_aceitacao.md#ca-us28-01), [CA02](criterios_aceitacao.md#ca-us28-02) | Lista as execuções anteriores do aluno acompanhado e seus detalhes. |
| [US29 · RF2312](requisitos.md#rf2312) | [CA01](criterios_aceitacao.md#ca-us29-01) | Registra a execução indicada pelo aluno e mantém a avaliação com o treinador. |
| [US30 · RF2413](requisitos.md#rf2413) | [CA01](criterios_aceitacao.md#ca-us30-01) | Disponibiliza o exercício cadastrado na biblioteca e nas novas prescrições. |
| [US33 · RF2416](requisitos.md#rf2416) | [CA03](criterios_aceitacao.md#ca-us33-03) | Exibe os pares de erro e orientação associados ao exercício. |
| [US35 · RF2418](requisitos.md#rf2418) | [CA01](criterios_aceitacao.md#ca-us35-01), [CA02](criterios_aceitacao.md#ca-us35-02), [CA03](criterios_aceitacao.md#ca-us35-03) | Mostra título e descrição do vídeo-base na consulta e após a edição. |
| [US36 · RF2419](requisitos.md#rf2419) | [CA01](criterios_aceitacao.md#ca-us36-01) | Disponibiliza a orientação registrada na consulta ao exercício. |
| [US37 · RF2420](requisitos.md#rf2420) | [CA01](criterios_aceitacao.md#ca-us37-01), [CA02](criterios_aceitacao.md#ca-us37-02) | Atualiza a orientação ou retira a entrada removida da consulta. |
| [US38 · RF2421](requisitos.md#rf2421) | [CA01](criterios_aceitacao.md#ca-us38-01) | Mostra os dados técnicos do exercício, inclusive orientação e vídeo-base quando disponível. |
| [US39 · RF2422](requisitos.md#rf2422) | [CA01](criterios_aceitacao.md#ca-us39-01) | Mostra a versão editada na biblioteca e a usa nas novas prescrições. |
| [US41 · RF2424](requisitos.md#rf2424) | [CA01](criterios_aceitacao.md#ca-us41-01), [CA02](criterios_aceitacao.md#ca-us41-02) | Retorna exercícios pela busca exata ou parcial, sem diferenciar maiúsculas. |
| [US42 · RF3501](requisitos.md#rf3501) | [CA01](criterios_aceitacao.md#ca-us42-01), [CA04](criterios_aceitacao.md#ca-us42-04) | Valida os limites do arquivo e descreve o vínculo do vídeo salvo ao exercício do treino. |
| [US43 · RF3502](requisitos.md#rf3502) | [CA02](criterios_aceitacao.md#ca-us43-02) | Substitui o vídeo pela nova tentativa enviada enquanto a ação é permitida. |
| [US45 · RF3604](requisitos.md#rf3604) | [CA01](criterios_aceitacao.md#ca-us45-01) | Vincula o feedback registrado pelo treinador ao exercício. |
| [US46 · RF3605](requisitos.md#rf3605) | [CA01](criterios_aceitacao.md#ca-us46-01) | Atualiza o feedback quando o treinador autorizado edita o registro. |
| [US48 · RF3607](requisitos.md#rf3607) | [CA01](criterios_aceitacao.md#ca-us48-01), [CA04](criterios_aceitacao.md#ca-us48-04) | Exibe o alerta de feedback e abre a avaliação correspondente. |
| [US49 · RF3608](requisitos.md#rf3608) | [CA01](criterios_aceitacao.md#ca-us49-01), [CA02](criterios_aceitacao.md#ca-us49-02), [CA03](criterios_aceitacao.md#ca-us49-03) | **Parcial.** Os critérios cobrem texto inválido, registro existente e privacidade. O primeiro salvamento válido está descrito no requisito e foi exercitado no reteste. |
| [US50 · RF3609](requisitos.md#rf3609) | [CA01](criterios_aceitacao.md#ca-us50-01) | Salva o conteúdo editado e indica a edição durante o período permitido. |
| [US51 · RF3610](requisitos.md#rf3610) | [CA01](criterios_aceitacao.md#ca-us51-01) | Mostra ao treinador o relato do aluno por exercício, incluindo a indicação de edição. |
| [US52 · RF4701](requisitos.md#rf4701) | [CA01](criterios_aceitacao.md#ca-us52-01) | Lista os alunos vinculados à carteira do treinador. |
| [US53 · RF4802](requisitos.md#rf4802) | [CA02](criterios_aceitacao.md#ca-us53-02) | Mostra ao aluno os próprios dados de cadastro. |
| [US55 · RF4804](requisitos.md#rf4804) | [CA01](criterios_aceitacao.md#ca-us55-01), [CA03](criterios_aceitacao.md#ca-us55-03) | Lista os vídeos do aluno e permite a reprodução por endereço protegido. |
| [US56 · RF4805](requisitos.md#rf4805) | [CA01](criterios_aceitacao.md#ca-us56-01), [CA02](criterios_aceitacao.md#ca-us56-02), [CA03](criterios_aceitacao.md#ca-us56-03) | Disponibiliza ao treinador os vídeos dos alunos da carteira com contexto e reprodução. |
| [US57 · RF4806](requisitos.md#rf4806) | [CA01](criterios_aceitacao.md#ca-us57-01) | Mostra ao aluno as avaliações que recebeu do treinador. |
| [US58 · RF4807](requisitos.md#rf4807) | [CA01](criterios_aceitacao.md#ca-us58-01), [CA02](criterios_aceitacao.md#ca-us58-02) | Mostra ao aluno o histórico de seus treinos e os detalhes de cada execução. |
| [US59 · RF4808](requisitos.md#rf4808) | [CA01](criterios_aceitacao.md#ca-us59-01), [CA02](criterios_aceitacao.md#ca-us59-02) | Mostra ao aluno os próprios objetivos, inclusive após atualizá-los. |
| [US60 · RF4809](requisitos.md#rf4809) | [CA01](criterios_aceitacao.md#ca-us60-01), [CA02](criterios_aceitacao.md#ca-us60-02) | Mostra os treinos prescritos ao aluno e o detalhe dos exercícios. |
| [US61 · RF4810](requisitos.md#rf4810) | [CA01](criterios_aceitacao.md#ca-us61-01), [CA02](criterios_aceitacao.md#ca-us61-02) | Mostra ao treinador os dados cadastrais, os objetivos e o histórico de lesões do aluno vinculado. |
| [US63 · RF4812](requisitos.md#rf4812) | [CA01](criterios_aceitacao.md#ca-us63-01) | Exige o aceite explícito e registra a data e a versão dos termos. |
| [US64 · RF4813](requisitos.md#rf4813) | [CA01](criterios_aceitacao.md#ca-us64-01) | Processa a exclusão ou a anonimização dos dados da conta. |

Na US11, a [RN04](regras_negocio.md#rn04) permite ao treinador registrar lesões e editar objetivos. Os requisitos do módulo de aptidão física ficaram [fora do MVP](mvp.md#requisitos-fora-do-mvp). Na US49, o [reteste de 30/11](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) registra o primeiro salvamento válido, a edição e a consulta do feedback. Na US10, a [RN12](regras_negocio.md#rn12) descreve o uso do código ou link temporário para redefinir a senha.

## Testes de envio e consulta de vídeos em 29/11 {#testes-video-us42-us55}

**Data da execução:** 29/11/2026. **Versão avaliada:** commit `16803e2` da branch `back_front/us42-enviar-video-execucao`. **Ambiente:** aplicativo e API locais, PostgreSQL no Docker para a suíte de backend e Supabase Storage real nos testes ponta a ponta, com contas e vídeo de teste. O relatório inclui capturas no Microsoft Edge em larguras de 1316 px e 390 px. [Versão testada](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/16803e2b947f0f73c6c528558326009623688941) · [PR #146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146)

| História e critério | Resultado registrado |
| --- | --- |
| US42 · [Limites](criterios_aceitacao.md#ca-us42-01), [progresso](criterios_aceitacao.md#ca-us42-02) e [prévia](criterios_aceitacao.md#ca-us42-03) | O teste conferiu formato, duração e o limite de 50 MB aplicado naquela versão. A prévia foi aberta sem iniciar o envio. A captura de um envio de 12,7 MB mostra a barra a 56%, com 7,1 MB enviados. |
| US42 · [Vínculo e acesso](criterios_aceitacao.md#ca-us42-04) e [substituição](criterios_aceitacao.md#ca-us42-05) | O vídeo ficou vinculado ao exercício. O aluno titular e o treinador vinculado puderam assistir. Nos cenários com outro aluno e outro treinador, a API retornou HTTP 403. Antes da avaliação, a substituição removeu o arquivo anterior do armazenamento. |
| US55 · [Lista própria](criterios_aceitacao.md#ca-us55-01), [bloqueio de terceiros](criterios_aceitacao.md#ca-us55-02), [reprodução protegida](criterios_aceitacao.md#ca-us55-03) e [lista vazia](criterios_aceitacao.md#ca-us55-04) | **Meus vídeos** exibiu somente os envios do aluno autenticado. A tentativa de acesso por outro aluno retornou HTTP 403. A reprodução usou um link temporário com validade de 10 minutos. Sem envios, a tela exibiu **Nenhum vídeo enviado**. |

O PDF **Evidências de entrega · US42 e US55**, compartilhado no grupo Evidências em 30/11, registra **26 de 26 cenários ponta a ponta** executados com o Supabase real. A suíte de backend registrou **416 testes aprovados**, dos quais 72 em `apps.videos`, e um teste ignorado. A suíte de frontend registrou **417 aprovados e 13 ignorados**. As capturas dos fluxos estão nas páginas 7 a 12 e o resumo das suítes na página 13 do PDF.

Os resultados documentam a verificação interna dessa versão. A medição do tempo até o primeiro quadro no ambiente de entrega segue no [ensaio de reprodução hospedada](#reproducao-video-hospedada). A validação com o cliente tem registro próprio na seção seguinte.

## Validação com o cliente {#validacao-cliente}

O [PR #159](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/159) detalha o escopo do vídeo do primeiro protótipo e a devolutiva do treinador. A evidência registra a reação inicial e a sugestão de organizar por fundamentos. A consulta direta aos atletas permanece sem registro.

**Demonstração do aplicativo.** A devolutiva de 22/11 aprova o visual do primeiro protótipo apresentado. Em 29/11, Thiago demonstrou o aplicativo nos perfis de treinador e aluno. Lucas comentou o exemplo de exercício, a associação de erros e orientações e a possibilidade de reaproveitar treinos inteiros. O [registro da reunião](atas/2026-11-29-demonstracao-incremento.md) identifica os participantes e vincula os fluxos e encaminhamentos às minutagens da gravação. A [conferência da versão](atas/2026-11-29-demonstracao-incremento.md#versao-demonstrada) vincula o recorte a `09f22dd`, commit de referência da `develop` no horário da reunião. A URL e o SHA da instância exibida ainda precisam de confirmação. O [reteste interno do feedback](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) cobre a consulta pelo treinador. [Roteiro RAD da equipe](https://docs.google.com/document/d/1pVuvSq5PfPDG7rpzu4ueUvvtmoXinEzKwGMjECMtsxI/edit) · [Primeiro protótipo](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=133-873) · [Issue #126](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126)

### Retorno dos formulários de 30/11 {#formularios-de-avaliacao}

Em 30/11/2026, Júlia enviou seis formulários ao treinador Lucas pelo grupo do projeto. Às 22h22, ele confirmou no grupo que havia respondido. A equipe conferiu uma resposta de Lucas em cada um dos quatro formulários **Validação do Protótipo** e nos dois formulários **Validação do Incremento (Implementação)** já enviados. Em todos os seis, o resultado registrado foi **aprovado sem necessidade de ajustes**, com nota **5 de 5** em todas as perguntas de escala.

| Objeto e versão de referência | Resposta em 30/11 | Fluxos avaliados e observações |
| --- | --- | --- |
| Protótipo da iteração 1 · [primeira versão apresentada, em vinho](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=133-873) | 22h09 | Cadastro e acesso de aluno e treinador, saída da conta e cadastro, consulta e edição de exercícios. Lucas destacou a gestão das informações dos alunos e a biblioteca de exercícios. Também mencionou a biblioteca de treinos. |
| Protótipo da iteração 2 · V2 Escuro · [quadro da iteração 2](https://www.figma.com/design/XbBxhRxrz7L9hsyGYis5JS/Space-Jam--c%C3%B3pia---c%C3%B3pia-?node-id=4236-11369) | 22h15 | Conta e senha, histórico de lesões, planejamento e prescrição, carteira e perfil do aluno, erros e orientações, termos e privacidade. Lucas destacou a biblioteca de erros comuns e voltou a mencionar a biblioteca de treinos. |
| Protótipo da iteração 3 · V2 Escuro · [quadro da iteração 3](https://www.figma.com/design/XbBxhRxrz7L9hsyGYis5JS/Space-Jam--c%C3%B3pia---c%C3%B3pia-?node-id=4236-11371) | 22h20 | Edição e histórico de planejamentos, edição e status de treinos, conclusão ou devolução, vídeos, feedback do aluno, objetivos e consulta do próprio planejamento. Lucas destacou a revisão de vídeos. |
| Protótipo da iteração 4 · V2 Escuro · [quadro da iteração 4](https://www.figma.com/design/XbBxhRxrz7L9hsyGYis5JS/Space-Jam--c%C3%B3pia---c%C3%B3pia-?node-id=4236-11368) | 22h22 | Consulta, registro e edição de dificuldade, históricos, associação de erros e orientações, busca por exercício, substituição de vídeo, feedback e notificações, e exclusão de dados. Lucas destacou a edição da dificuldade. |
| Incremento apresentado da iteração 1 · demonstração em reunião | 22h11 | Acesso, cadastro e biblioteca de exercícios. Lucas não relatou dificuldades, não pediu correções e indicou que o projeto podia seguir. |
| Incremento apresentado da iteração 2 · demonstração em reunião | 22h18 | Conta, planejamento, carteira, acompanhamento e orientações. Lucas não relatou dificuldades, não pediu correções e não indicou novas prioridades. |

O grupo indicou o primeiro desenho em vinho para a iteração 1 e os protótipos com visual revisado para as demais. Os quadros V2 Escuro reúnem as telas de referência de cada iteração. Os formulários de implementação 1 e 2 registram a avaliação dos incrementos apresentados em reunião. O commit `09f22dd` identifica o recorte reproduzível da demonstração de 29/11.

**Aceite dos formulários.** Os aceites dos protótipos e dos incrementos 1 e 2 registram a avaliação retrospectiva do que foi apresentado. As respostas não solicitaram correções.

**Retorno da interação.** Na [demonstração de 29/11](atas/2026-11-29-demonstracao-incremento.md), o treinador perguntou se seria possível atribuir um treino inteiro do histórico a outro atleta. A equipe explicou que a versão demonstrada permite reaproveitar exercícios e pares de erro e orientação. A reutilização do treino inteiro ficou registrada como sugestão. O encontro também esclareceu o perfil etário dos alunos e motivou a conferência da regra de consentimento. Em 30/11, o treinador concordou com o adiamento do módulo de testes físicos. Às 22h56, concordou em testar o site e recebeu o endereço da versão publicada.

### Adiamento dos testes físicos {#adiamento-testes-fisicos}

Em 30/11/2026, entre 19h50 e 19h52, na conversa do grupo da equipe no WhatsApp, a equipe confirmou que o módulo de testes físicos ficou fora do MVP atual. A discussão registrou que o módulo foi concebido pela perspectiva do treinador e que, até aquela data, não houve validação com alunos. O registro documenta uma decisão de escopo e o limite da validação realizada. [Decisão no documento do MVP](mvp.md#requisitos-fora-do-mvp) · [Consulta dos resultados pelo treinador (US62)](requisitos.md#us62)

Às 22h55, no grupo com o cliente, Lucas respondeu que estava de acordo com manter os testes físicos em quadra e continuar anotando os resultados no Samsung Notes enquanto o módulo na aplicação web fica adiado.

## Tentativa de medir a reprodução no ambiente de entrega {#reproducao-video-hospedada}

Na primeira tentativa de 30/11/2026, o endereço temporário via Cloudflare Tunnel retornou `NXDOMAIN`. A tentativa terminou antes da abertura do player. O [GitHub Pages](https://mdsreq-fga-unb.github.io/REQ-2026.2-T01-SpaceJam/) é o endereço da documentação.

Mais tarde no mesmo dia, às 22h56, o grupo compartilhou com o treinador a [instância de entrega no Render](https://spacejam-basquete.onrender.com/). A conferência desse endereço verificou a disponibilidade da página pública, com HTTP 200.

### Conferência interna da navegação pública {#navegacao-publica-render}

Em 30/11, a verificação pelo navegador abriu a tela de login do aluno, alternou para o perfil do treinador, abriu **Esqueci minha senha** e voltou ao login. A partir do perfil do aluno, **Criar conta** abriu o formulário com os campos de código do treinador e data de nascimento. Durante a observação, a caixa de aceite permaneceu desativada enquanto a tela indicava o carregamento dos termos. A conferência foi feita sem sessão autenticada e abrangeu a abertura das telas e a navegação entre elas.

O HTML público apresentou o arquivo `index-gaiMgvMS.js`, que identifica o pacote de frontend servido nessa conferência. O ensaio de reprodução abaixo descreve uma medição distinta, dentro da área autenticada.

### Procedimento de medição da reprodução

Com a instância disponível, abrir um vídeo fictício por **Meus vídeos** ([US55 CA03](criterios_aceitacao.md#ca-us55-03)) e medir, com o cache desativado e Fast 4G, o intervalo entre a ação de abrir e reproduzir o vídeo e o primeiro quadro efetivamente apresentado. Registrar a versão publicada, o tamanho do arquivo e os tempos por tentativa. O alvo de 5 segundos para esse ensaio de reprodução é distinto do escopo da [RNF10](requisitos_nao_funcionais.md#rnf10), que mede o carregamento completo de telas sob concorrência.
