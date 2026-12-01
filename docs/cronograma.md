# 6. Cronograma e Entregas

Planejamento e execução do **Space Jam** de **07/09/2026 a 08/12/2026**, organizado em ciclos curtos com abordagem **híbrida** (ciclo de vida **iterativo e incremental** e processo **RAD**). Os ciclos representam períodos de trabalho — não sprints do Scrum.

!!! note "Fonte única, recorte vigente e regra de atualização"
    - **Marco de planejamento:** o planejamento de **C4 a C11** foi registrado em **12/10/2026**; a passagem do período não comprova execução, que depende de evidências registradas.
    - **Escopo do MVP:** definido pela matriz MoSCoW na página do MVP. Registro e consulta de **testes físicos** constavam na previsão do **C6**, mas estão **fora do MVP documental** e não integram o recorte vigente.
    - **Estado dos fluxos (alcançado vs. pendente):** acesso, cadastro, biblioteca de exercícios, perfil, planejamento/execução de treinos, envio/consulta de vídeos e feedback tiveram entregas encaminhadas via PRs nos ciclos **C8 a C10** e ajustes no **C11**, permanecendo sujeitos à verificação de issues/testes, correções pendentes e validação final até **08/12/2026**.
    - **Etapa final e capacidade:** **C12** (24 h estimadas) concentra integração final, testes, homologação assistida com Lucas e *deploy* dentro do prazo **08/12/2026**.
    - **Ordem de mudança:** MVP → Backlog → Cronograma, preservando o histórico de decisões.

<span id="61-ciclos-realizados-e-em-andamento"></span>

## 6.1 Linha do tempo e status (C1 a C12)

Legenda de situação: **Concluído** | **Concluído c/ pendências** | **Retorno a confirmar** | **Não executado** | **Em andamento** | **Pendente**.

| Ciclo | Período | Status | Foco RAD | Entrega / Trabalho realizado | Evidência principal | Retorno e encaminhamento |
|---|---|---|---|---|---|---|
| **C1** | 07/09–13/09 | Concluído | Requisitos | Revisão da visão inicial e pontos a confirmar com o cliente | [Cenário Atual](cenario_atual.md), [Solução Proposta](solucao.md), [Intervenção Social](intervencao_social.md) | Encaminhado para diagnóstico com Lucas no C2 |
| **C2** | 14/09–20/09 | Concluído | Requisitos | Alinhamento RAD, reunião de diagnóstico com Lucas (17/09) e início do levantamento | [Ata 17/09](atas/2026-09-17-lucas.md), [Reuniões](reunioes.md), [Engenharia de Requisitos](engenharia_requisitos.md) | Priorizar fluxo básico (exercício, vídeo-base, execução e feedback); dúvidas seguem ao C3 |
| **C3** | 21/09–27/09 | Concluído c/ pendências | Requisitos | Apresentação dos requisitos, notas de valor de negócio (1–5) e esclarecimento de fluxos (26/09) | [Ata 26/09](atas/2026-09-26-lucas.md), [Requisitos](requisitos.md) | Autocadastro com aval do treinador, frequência no perfil, testes físicos presenciais, conclusão sem vídeo; pendências sobre RNFs, autorização e corte do MVP |
| **C4** | 12/10–18/10 | Retorno a confirmar | Design | Protótipo de baixa fidelidade do fluxo principal e apresentação na semana de 11/10 | [Protótipo baixa fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864), [Evidência 1](https://drive.google.com/file/d/1_mHjaRBJ6Z71YOovPGnULF7Bke6rGmP1/view?usp=sharing), [Evidência 2](https://drive.google.com/file/d/1pmGqBWL_cVg0mMVM-4yOUJ4UaDGN1jfk/view?usp=sharing) | Relato de aprovação por Lucas; aguarda ata/registro formal para encerrar retorno |
| **C5** | 19/10–25/10 | Não executado | Requisitos | Base técnica não iniciada; ciclo usado para ajustar documentação com feedbacks | Histórico de documentação | Sem validação com o cliente; base técnica movida para o C8 |
| **C6** | 26/10–01/11 | Retorno a confirmar | Design | Protótipo de alta fidelidade (29/10) e correção de issues; testes físicos previstos não seguem no MVP | [Protótipo alta fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123), [Ata 31/10](atas/2026-10-31-lucas.md) | Aprovação sem ata de 29/10; divergência de testes físicos resolvida fora do MVP e cadastro movido para o C8 |
| **C7** | 02/11–08/11 | Concluído | Requisitos | Padronização, rastreabilidade, links, menu do Pages e correção de issues | [Requisitos](requisitos.md), [RNFs](requisitos_nao_funcionais.md), [Backlog](backlog.md) | Revisão via acompanhamento da disciplina e issues; sem validação do cliente no ciclo |
| **C8** | 09/11–15/11 | Concluído | Construção | Base técnica back/front, user stories, organização em iterações e acesso/biblioteca | [Ata 09/11](atas/2026-11-09-equipe.md) / [Validação do protótipo – Iteração 1 (30/11)](https://drive.google.com/file/d/1eW2qO_mK30oWq36yHqaPYlY-OaLCYoE7/view?usp=sharing) / PRs [#76](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/76), [#78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/78), [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79), [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80) | Base para os ciclos de implementação seguintes. Protótipo da It1 aprovado sem ajustes em 30/11 |
| **C9** | 16/11–22/11 | Concluído | Construção | Perfil, acompanhamento de alunos, treinos e decisões de privacidade/consentimento | [Validação do protótipo – Iteração 2 (30/11)](https://drive.google.com/file/d/16tKdEbbLoPs6Dz8NScWNI8oQyoHheQsX/view?usp=drive_link) / PRs [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90), [#91](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/91), [#92](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/92), [#93](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/93), [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/94), [#95](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/95), [#96](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/96), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129) | Privacidade e acesso definidos para suportar o fluxo de vídeo no C10. Protótipo da It2 aprovado sem ajustes em 30/11 |
| **C10** | 23/11–29/11 | Concluído | Construção e Cutover | Entrega conjunta das iterações 3 e 4 (treino, vídeos e feedback) e demo em 29/11 | [Validação do protótipo – Iteração 3 (30/11)](https://drive.google.com/file/d/1j_KNbACqMNesVyTwpjrSeZMZCBEzxZR4/view?usp=sharing), [Validação do protótipo – Iteração 4 (30/11)](https://drive.google.com/file/d/1pq4nZcpy92dvFPuUjF0IBahlprEm06O8/view?usp=sharing) / PRs [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130), [#131](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/131), [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132), [#133](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/133), [#134](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/134), [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135), [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136), [#137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/137), [#138](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/138), [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139), [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140), [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141), [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142), [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143), [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144), [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145), [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146), [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/147), [#148](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/148), [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/149), [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150), [Issue #126](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126) | Demo realizada em 29/11; ajustes e pendências encaminhados ao C11. Protótipos da It3 e It4 aprovados sem ajustes em 30/11 |
| **C11** | 30/11–06/12 | Em andamento | Construção | Correções da entrega conjunta (It3 e It4), sem novas funcionalidades planejadas | PRs [#151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/151), [#155](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155), [#161](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/161), issues e testes | Verificação dos ajustes e preparação para a homologação final |
| **C12** | 07/12–08/12 | Pendente | Cutover | Homologação final, implantação da versão acordada, doc mínima e validações | A registrar na execução | Validação assistida com Lucas e registro de limitações/evoluções |

??? info "Destaques da reunião com Lucas em 08/10 ([Ata 08/10](atas/2026-10-08-lucas.md#priorizacao-discutida))"
    - Uso mobile durante exercícios (**Chrome** e **Safari**).
    - Explicação do exercício e pontos de atenção priorizados frente a título por vídeo.
    - Envio de vídeos e correção do treinador destacados como diferencial, com cuidado de imagem/privacidade.
    - Esquema visual aceito como possibilidade (vermelho escuro e preto citados como alternativa).
    - Priorização consolidada depois na **matriz MoSCoW do MVP** (testes físicos fora do MVP; edição de dificuldade dentro).

??? info "Respostas de Lucas nos formulários de validação dos protótipos (30/11)"
    Cada formulário teve uma resposta, com **nota 5 em todas as perguntas de escala** e resultado **“Aprovados sem necessidade de ajustes”**. Lucas não apontou dificuldades de compreensão nem alterações necessárias antes da implementação.

    | Formulário | Perguntas de escala | Temas avaliados | Destaque de Lucas | Sugestão |
    |---|---|---|---|---|
    | [Iteração 1](https://drive.google.com/file/d/1eW2qO_mK30oWq36yHqaPYlY-OaLCYoE7/view?usp=sharing) | 17 | Cadastro e acesso de aluno e treinador, saída da conta e biblioteca de exercícios | Manejo das informações dos alunos e biblioteca de exercícios | Incluir também uma biblioteca de treinos |
    | [Iteração 2](https://drive.google.com/file/d/16tKdEbbLoPs6Dz8NScWNI8oQyoHheQsX/view?usp=drive_link) | 22 | Conta e senha, lesões, planejamentos, alunos, erros e orientações, termos e privacidade | Biblioteca de erros comuns | Biblioteca de treinos |
    | [Iteração 3](https://drive.google.com/file/d/1j_KNbACqMNesVyTwpjrSeZMZCBEzxZR4/view?usp=sharing) | 23 | Planejamentos, status e conclusão de treinos, vídeos, feedback do aluno e objetivos | Revisão dos vídeos | Nenhuma |
    | [Iteração 4](https://drive.google.com/file/d/1pq4nZcpy92dvFPuUjF0IBahlprEm06O8/view?usp=sharing) | 23 | Dificuldade, históricos, erros e orientações, busca, substituição de vídeo, feedback, notificações e exclusão de dados | Alteração da dificuldade do exercício | Nenhuma |

    - Estes formulários avaliam os **protótipos**; não comprovam teste do sistema implementado.
    - A **biblioteca de treinos** fica registrada como sugestão de evolução futura, sem mudar o escopo do MVP: Lucas aprovou os protótipos sem ajustes e não indicou funcionalidades a acrescentar antes da implementação.
    - As respostas são retrospectivas, dadas após os ciclos, conforme o [registro de verificação e validação (PR #162)](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/dd6624df284b2f1539c5277621d55f6650d0181f/docs/verificacao_validacao.md).

<span id="62-planejamento-dos-proximos-ciclos"></span>

## 6.2 Detalhamento dos ciclos C8 a C12

A intensidade das etapas RAD varia por ciclo; o **negrito** marca a atividade predominante em cada período.

| Ciclo | Período | Objetivo | Requisitos | Design | Construção | Cutover | Resultado esperado / obtido |
|---|---|---|---|---|---|---|---|
| **C8** | 09/11–15/11 | Base técnica, acesso e biblioteca de exercícios | User stories e RFs do MVP por iteração | Reuso do protótipo de alta fidelidade | **Ambiente, cadastro/login e biblioteca** | Definição de homologação (a partir do C9) | Ambiente pronto, acesso e biblioteca de exercícios |
| **C9** | 16/11–22/11 | Perfil, acompanhamento de alunos e treinos | **Privacidade, consentimento, acesso a vídeos e critérios de aceitação** | Termos, privacidade e aviso de cookies | **Perfil, alunos acompanhados e criação de treinos** | Liberação em homologação | Funcionalidades entregues com privacidade registrada |
| **C10** | 23/11–29/11 | Integrar e disponibilizar iterações 3 e 4 | Revisão de critérios e dependências (treino, vídeo e feedback) | Ajustes de usabilidade (foco mobile) | **Entrega conjunta It3 e It4 (treino, vídeo, feedback)** | Demo e validação com Lucas em 29/11 | Incrementos apresentados; pendências ao C11 |
| **C11** | 30/11–06/12 | Corrigir problemas da entrega do C10 | **Análise, priorização e rastreabilidade de correções** | Ajustes de tela para correções | **Correções da entrega do C10 (sem features novas)** | Verificação e preparo para homologação | Correções verificadas; pendências críticas ao C12 |
| **C12** | 07/12–08/12 | Homologar e implantar a versão acordada | Limitações conhecidas e evoluções futuras | Ajustes finais de tela (se necessário) | Correções críticas da homologação | **Homologação assistida, deploy, doc mínima e início de monitoramento** | Versão homologada e implantada |

### 6.2.1 Escopo de RFs por ciclo

| Ciclo | Iteração / Situação | RFs da iteração |
|---|---|---|
| **C8** | It1 — Concluída | Setup (Docker, Django, ReactJS, Postgres), RF1101–RF1105, RF2413, RF2421, RF2422 |
| **C9** | It2 — Concluída | RF1107, RF1108, RF1110, RF1111, RF2301, RF2307, RF2310, RF2419, RF2420, RF4701, RF4802, RF4810, RF4812 |
| **C10** | It3 e It4 — Entregues juntas | **It3:** RF1215, RF2302, RF2304, RF2306, RF2308, RF2312, RF2418, RF3501, RF3608, RF3609, RF4804, RF4805, RF4808, RF4809. **It4:** RF1212–RF1214, RF2311, RF2416, RF2424, RF3502, RF3604, RF3605, RF3607, RF3610, RF4806, RF4807, RF4813 |
| **C11** | Correções da entrega C10 | Sem RFs novos; tratamento de issues, ajustes e correções das iterações 3 e 4 |
| **C12** | It5 — Pendente | Sem RFs novos; homologação assistida com Lucas, correções críticas e deploy |

A divisão por iteração segue os [formulários de validação dos protótipos](#61-linha-do-tempo-e-status-c1-a-c12) respondidos por Lucas em 30/11. A conclusão de cada RF exige rastreabilidade entre backlog, critérios de aceitação, issues, PRs e testes.

### 6.2.2 RNFs, executores e revisores por ciclo

Regra de rotação: **4 executores** e **2 revisores** por ciclo; ninguém revisa o próprio ciclo, e todos participam das revisões ao longo do desenvolvimento.

| Ciclo | RNFs envolvidos | Executores | Revisores |
|---|---|---|---|
| **C8** | Responsividade, stack, navegadores, acessibilidade, RBAC/permissões, biblioteca de exercícios, máscaras/validação, persistência | Julia Amanda, Guilherme Mendes, Paulo Sérgio, Anderson Fernandes | Luiz Henrique, Thiago Oliveira |
| **C9** | LGPD, cookies, isolamento de dados entre atletas, permissões/endpoints, campos de perfil/treino, carregamento de perfil | Luiz Henrique, Guilherme Mendes, Paulo Sérgio, Thiago Oliveira | Julia Amanda, Anderson Fernandes |
| **C10** | Formato de vídeo (.mp4/.mov), progresso de upload, duração/tamanho, envio unitário, armazenamento protegido, acesso a vídeos/feedback, feedback na linha do tempo | Julia Amanda, Luiz Henrique, Anderson Fernandes, Thiago Oliveira | Guilherme Mendes, Paulo Sérgio |
| **C11** | LGPD, permissões, isolamento de dados, armazenamento protegido, persistência e RNFs ligados às correções | Julia Amanda, Paulo Sérgio, Anderson Fernandes, Thiago Oliveira | Luiz Henrique, Guilherme Mendes |
| **C12** | Todos os RNFs na homologação, com foco em navegadores, acessibilidade e carregamento/desempenho | Julia Amanda, Luiz Henrique, Guilherme Mendes, Thiago Oliveira | Anderson Fernandes, Paulo Sérgio |

<span id="623-capacidade-e-risco-por-ciclo"></span>

### 6.2.3 Capacidade, riscos e replanejamento

Premissa de capacidade: **6 pessoas × 2 h/dia** (incluindo fins de semana) = **84 h** por ciclo semanal e **24 h** no **C12** (2 dias). Se a carga exceder a capacidade, o ajuste segue o corte da **matriz MoSCoW** — sem estender **08/12/2026**.

| Ciclo | Carga / Foco | Capacidade | Risco e mitigação |
|---|---|---|---|
| **C8** | 8 RFs + setup | 84 h | Setup técnico; pendências absorvidas nos ciclos seguintes |
| **C9** | 13 RFs | 84 h | Dependência de privacidade antes do vídeo tratada no planejamento |
| **C10** | It3 + It4 juntas | 84 h | Maior concentração de entregas; ajustes encaminhados ao C11 |
| **C11** | Correções do C10 | 84 h | Priorizar funcionamento, segurança, permissões e critérios; sem features novas |
| **C12** | Homologação e deploy | 24 h | Janela curta; focar em homologação, deploy e correções críticas |

| Marco / Ciclo | Mudança registrada | Motivo |
|---|---|---|
| **C4** (12/10–18/10) | Protótipo de baixa fidelidade; aprovação de Lucas a confirmar | Ciclo executado |
| **C5** (19/10–25/10) | Base técnica adiada para o C8; ciclo focado em ajustes de documentação | Priorização da documentação pós-feedbacks |
| **C6** (26/10–01/11) | Protótipo de alta fidelidade (29/10); cadastro movido ao C8; testes físicos fora do MVP | Corte da matriz MoSCoW |
| **C7** (02/11–08/11) | Ciclo de documentação e rastreabilidade; exercícios e treinos movidos para C8/C9 | Correção de issues e rastreabilidade |
| **C8–C9** (09/11–22/11) | Base, acesso, biblioteca, perfil, treinos e decisões de privacidade | Sequência técnica e dependências de vídeo |
| **C10–C12** (23/11–08/12) | It3 e It4 juntas no C10; C11 focado em correções; C12 mantido em 07/12–08/12 | Reorganização da entrega mantendo o prazo final |

### 6.2.4 Verificação, validação e retorno do cliente

| Ciclo | Verificação e validação | Retorno do cliente | Revisão decorrente |
|---|---|---|---|
| **C8** | Acesso, permissões (incluindo mobile Chrome/Safari), ambiente e RNFs | Avaliação do acesso e biblioteca de exercícios | Ajustes no ciclo ou replanejamento no C9 |
| **C9** | Campos, regras, permissões, privacidade/consentimento e criação de treino | Avaliação do treinador sobre perfil, acompanhamento e treinos | Ajustes em campos, regras e telas de termos |
| **C10** | Critérios de It3/It4, fluxos de treino, vídeo e feedback; demo com Lucas | Demonstração em 29/11 e registro de observações/problemas | Correções priorizadas no C11 |
| **C11** | Reexecução de testes, critérios afetados, permissões e persistência | Retorno pontual sobre ajustes, quando aplicável | Novas correções ou pendências críticas no C12 |
| **C12** | Testes E2E, usabilidade, permissões e RNFs; homologação assistida | Validação final com Lucas e feedback de uso | Correções críticas pré-deploy; não críticos viram evoluções |

## 6.3 Condução dos ciclos (fluxo RAD)

1. **Requisitos:** compreender necessidade e revisar requisitos/critérios.
2. **Design:** preparar protótipo ou fluxo de telas quando necessário.
3. **Validação de design:** validar protótipo com Lucas e registrar ajustes.
4. **Construção:** implementar incremento e testar contra critérios de aceitação.
5. **Disponibilização:** publicar em homologação e apresentar ao cliente.
6. **Retorno:** validar incremento e registrar feedback de Lucas.
7. **Decisão:** manter, corrigir ou replanejar no ciclo seguinte (voltando a protótipo se mudar fluxo, ou abrindo issue/PR se for defeito).

## 6.4 Catálogo de evidências por ciclo

Abra cada ciclo para expandir as evidências registradas no repositório.

<details class="sj-requirement" id="ev-c1-c7">
<summary><span class="sj-requirement-id">C1–C7</span><span class="sj-requirement-name">07/09 a 08/11 — Planejamento, Design e Rastreabilidade</span><span class="sj-requirement-tags"><span class="sj-tag sj-tag-mvp">Histórico</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Evidências por ciclo</p>
<ul>
<li><strong>C1:</strong> <a href="../cenario_atual/">Cenário Atual</a>, <a href="../solucao/">Solução Proposta</a>, <a href="../intervencao_social/">Intervenção Social</a>.</li>
<li><strong>C2:</strong> <a href="../atas/2026-09-17-lucas/">Ata 17/09</a>, <a href="../reunioes/">Reuniões</a>, <a href="../engenharia_requisitos/">Engenharia de Requisitos</a>.</li>
<li><strong>C3:</strong> <a href="../atas/2026-09-26-lucas/">Ata 26/09</a>, <a href="../requisitos/">Requisitos</a>.</li>
<li><strong>C4:</strong> <a href="https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864">Protótipo baixa fidelidade</a>; registro da apresentação a anexar.</li>
<li><strong>C5:</strong> Histórico de alterações da documentação e replanejamento da base técnica para o C8.</li>
<li><strong>C6:</strong> <a href="https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123">Protótipo alta fidelidade</a>, <a href="../atas/2026-10-31-lucas/">Ata 31/10</a> e issues de correção; ata de 29/10 a anexar.</li>
<li><strong>C7:</strong> <a href="../requisitos/">Requisitos</a>, <a href="../requisitos_nao_funcionais/">RNFs</a>, <a href="../backlog/">Backlog</a> e issues de documentação/rastreabilidade.</li>
</ul>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

<details class="sj-requirement" id="ev-c8">
<summary><span class="sj-requirement-id">C8</span><span class="sj-requirement-name">09/11 a 15/11 — Construção (Base, Acesso e Biblioteca)</span><span class="sj-requirement-tags"><span class="sj-tag sj-tag-mvp">Concluído</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Pull requests</p>
<ul>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/76">PR #76 — Ambientaliza a develop</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/78">PR #78 — Atualização do backlog e MVP</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79">PR #79 — Implementa biblioteca de exercícios</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80">PR #80 — Backend da biblioteca de exercícios</a></li>
</ul>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

<details class="sj-requirement" id="ev-c9">
<summary><span class="sj-requirement-id">C9</span><span class="sj-requirement-name">16/11 a 22/11 — Construção (Perfil, Acompanhamento e Treinos)</span><span class="sj-requirement-tags"><span class="sj-tag sj-tag-mvp">Concluído</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Pull requests</p>
<ul>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89">PR #89 — Redesign V2 das telas de cadastro e login</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90">PR #90 — Integração do backend de acesso e autenticação</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/91">PR #91 — Consulta dos próprios dados cadastrais</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/92">PR #92 — Consulta do perfil do aluno acompanhado</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/93">PR #93 — Consulta dos alunos acompanhados</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/94">PR #94 — Edição das informações do perfil do aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/95">PR #95 — Troca de senha</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/96">PR #96 — Recuperação de senha</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129">PR #129 — Integração front-end e back-end da Iteração 2</a></li>
</ul>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

<details class="sj-requirement" id="ev-c10">
<summary><span class="sj-requirement-id">C10</span><span class="sj-requirement-name">23/11 a 29/11 — Construção e Cutover (Iterações 3 e 4)</span><span class="sj-requirement-tags"><span class="sj-tag sj-tag-mvp">Concluído</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Entrega conjunta It3 + It4 e validação (29/11)</p>
<ul>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130">PR #130 — Consulta, status do aluno e conclusão de treino</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/131">PR #131 — Registro e edição de feedback do aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132">PR #132 — Integração das funcionalidades da Iteração 3</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/133">PR #133 — Registro de lesões no perfil do aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/134">PR #134 — Consulta dos próprios objetivos do aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135">PR #135 — Informações complementares dos exercícios</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136">PR #136 — Integração das funcionalidades de planejamento e treino</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/137">PR #137 — Consulta do próprio planejamento de treinos</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/138">PR #138 — Consulta de exercícios pelo aluno e documentação de erros</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139">PR #139 — Front-end da Iteração 4: dificuldade, feedback e exclusão de dados</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140">PR #140 — Front-end de associação de erros, busca e históricos</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141">PR #141 — Back-end de associação de erros e históricos</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142">PR #142 — Integração das funcionalidades de planejamento e edição de treinos</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143">PR #143 — Integração da Iteração 4: associação, busca e históricos</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144">PR #144 — Avaliação de dificuldade, consulta de feedback e exclusão de dados</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145">PR #145 — Integração da Iteração 4: dificuldade, feedback e exclusão de dados</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146">PR #146 — Envio e consulta dos próprios vídeos de execução</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/147">PR #147 — Consulta dos vídeos de execução dos alunos pelo treinador</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/148">PR #148 — Substituição de vídeo enviado</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/149">PR #149 — Consulta do feedback recebido pelo aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150">PR #150 — Feedback do treinador e notificação do aluno</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126">Issue #126 — Verificação e validação dos artefatos e acompanhamento das correções</a></li>
<li>Reunião de demonstração e validação com Lucas em 29/11.</li>
</ul>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

<details class="sj-requirement" id="ev-c11">
<summary><span class="sj-requirement-id">C11</span><span class="sj-requirement-name">30/11 a 06/12 — Construção (Correções da Entrega Anterior)</span><span class="sj-requirement-tags"><span class="sj-tag">Em andamento</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Correções e ajustes (sem novos RFs)</p>
<ul>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/151">PR #151 — Padronização da navegação e dos estados visuais</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155">PR #155 — Atualização dos termos e fluxo de consentimento</a></li>
<li><a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/161">PR #161 — Melhorias na navegação mobile de alunos e treinadores</a></li>
<li>Issues, commits e testes ligados às correções pós-demonstração do C10.</li>
</ul>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

<details class="sj-requirement" id="ev-c12">
<summary><span class="sj-requirement-id">C12</span><span class="sj-requirement-name">07/12 a 08/12 — Cutover (Homologação e Implantação)</span><span class="sj-requirement-tags"><span class="sj-tag">Pendente</span></span></summary>
<div class="sj-requirement-body">
<div class="sj-record-full">
<p class="sj-record-label">Evidências previstas após execução</p>
<p>Checklist de homologação final, validação assistida com Lucas, testes ponta a ponta, correções críticas, registro de <em>deploy</em>, documentação mínima de uso e limitações conhecidas.</p>
</div>
<div class="sj-record-full sj-record-return"><a href="#64-catalogo-de-evidencias-por-ciclo">Voltar ao catálogo de evidências ↑</a></div>
</div>
</details>

### 6.4.1 Evidências visuais das telas

Esta tabela relaciona cada história de usuário (US) e seu requisito (RF) ao ciclo, à captura da tela, aos PRs e à rota implementada. O ciclo segue o [escopo por ciclo](#621-escopo-de-rfs-por-ciclo). Por isso, um PR pode ter sido integrado em outro ciclo. As capturas usam dados e vídeos fictícios.

!!! note "Obs.: como ler a coluna Ciclo"
    **C8**, **C9** e **C10** correspondem aos ciclos 8, 9 e 10, descritos na [seção 6.1](#61-linha-do-tempo-e-status-c1-a-c12).

??? info "Rastreabilidade entre histórias, PRs e telas"

    | US / RF | Ciclo | Evidência | PR | Tela e rota |
    |---|---|---|---|---|
    | US01 / [RF1101](requisitos.md#rf1101) | C8 | [Ver evidência](./evidencias/US01_PR77_cadastro-aluno.png) | [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77 "feat(acesso): integrar cadastro, login e sessão de US01–US05 à API")<br>Apoio: [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89 "feat(front): integrar redesign V2 das US01 a US05"), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90 "feat(back): integrar backend das US01 a US05 com ajustes de seguranca") | Cadastro do aluno<br>`/cadastro/aluno` |
    | US02 / [RF1102](requisitos.md#rf1102) | C8 | [Ver evidência](./evidencias/US02_PR77_cadastro-treinador.png) | [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77 "feat(acesso): integrar cadastro, login e sessão de US01–US05 à API")<br>Apoio: [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89 "feat(front): integrar redesign V2 das US01 a US05"), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90 "feat(back): integrar backend das US01 a US05 com ajustes de seguranca") | Cadastro do treinador<br>`/cadastro/treinador` |
    | US03 / [RF1103](requisitos.md#rf1103) | C8 | [Ver evidência](./evidencias/US03_PR77_sair-da-conta.png) | [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77 "feat(acesso): integrar cadastro, login e sessão de US01–US05 à API")<br>Apoio: [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89 "feat(front): integrar redesign V2 das US01 a US05"), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90 "feat(back): integrar backend das US01 a US05 com ajustes de seguranca") | Minha conta (Sair da conta)<br>`/` |
    | US04 / [RF1104](requisitos.md#rf1104) | C8 | [Ver evidência](./evidencias/US04_PR77_login-aluno.png) | [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77 "feat(acesso): integrar cadastro, login e sessão de US01–US05 à API")<br>Apoio: [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89 "feat(front): integrar redesign V2 das US01 a US05"), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90 "feat(back): integrar backend das US01 a US05 com ajustes de seguranca") | Login do aluno<br>`/login` |
    | US05 / [RF1105](requisitos.md#rf1105) | C8 | [Ver evidência](./evidencias/US05_PR77_login-treinador.png) | [#77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/77 "feat(acesso): integrar cadastro, login e sessão de US01–US05 à API")<br>Apoio: [#89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/89 "feat(front): integrar redesign V2 das US01 a US05"), [#90](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/90 "feat(back): integrar backend das US01 a US05 com ajustes de seguranca") | Login do treinador<br>`/login?perfil=treinador` |
    | US07 / [RF1107](requisitos.md#rf1107) | C9 | [Ver evidência](./evidencias/US07_PR94_editar-dados.png) | [#94](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/94 "feat(front): US07 editar informações do perfil do aluno")<br>Apoio: [#100](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/100 "Backend/us07 editar perfil"), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129 "Integração front e back da Iteração 2 (US07, US08, US10, US53 e US61)") | Editar meus dados<br>`/aluno/conta/editar` |
    | US08 / [RF1108](requisitos.md#rf1108) | C9 | [Ver evidência](./evidencias/US08_PR95_trocar-senha.png) | [#95](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/95 "feat(front): US08 trocar senha")<br>Apoio: [#99](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/99 "Backend/us8 trocar senha"), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129 "Integração front e back da Iteração 2 (US07, US08, US10, US53 e US61)") | Trocar minha senha<br>`/conta/senha` |
    | US10 / [RF1110](requisitos.md#rf1110) | C9 | [Ver evidência](./evidencias/US10_PR96_recuperar-senha.png) | [#96](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/96 "feat(front): US10 recuperar senha")<br>Apoio: [#101](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/101 "Backend/us10 recuperar senha"), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129 "Integração front e back da Iteração 2 (US07, US08, US10, US53 e US61)") | Recuperar senha<br>`/recuperar-senha` |
    | US11 / [RF1111](requisitos.md#rf1111) | C9 | [Ver evidência](./evidencias/US11_PR133_registrar-lesao.png) | [#133](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/133 "feat(contas): integre o registro de lesões ao perfil do aluno (US11)") | Registrar lesão<br>`/treinador/alunos/:alunoId` |
    | US12 / [RF1212](requisitos.md#rf1212)<br>US51 / [RF3610](requisitos.md#rf3610) | C10 | [Ver evidência](./evidencias/US12-US51_PR145_dificuldade-e-feedback-do-aluno.png) | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145 "Integração da Iteração 4 — US12, US13, US14, US51 e US64")<br>Apoio: [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139 "Frontend da Iteração 4 — US12, US13, US14, US51 e US64"), [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144 "feat ✨: implementar avaliação de dificuldade, consulta de feedback e exclusão de dados (us12, us13, us14, us51, us64)") | Exercício do treino (treinador)<br>`/treinos/:treinoId` |
    | US13 / [RF1213](requisitos.md#rf1213) | C10 | [Ver evidência](./evidencias/US13_PR145_registrar-dificuldade.png) | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145 "Integração da Iteração 4 — US12, US13, US14, US51 e US64")<br>Apoio: [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139 "Frontend da Iteração 4 — US12, US13, US14, US51 e US64"), [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144 "feat ✨: implementar avaliação de dificuldade, consulta de feedback e exclusão de dados (us12, us13, us14, us51, us64)") | Registrar dificuldade<br>`/treinos/:treinoId` |
    | US14 / [RF1214](requisitos.md#rf1214) | C10 | [Ver evidência](./evidencias/US14_PR145_editar-dificuldade.png) | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145 "Integração da Iteração 4 — US12, US13, US14, US51 e US64")<br>Apoio: [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139 "Frontend da Iteração 4 — US12, US13, US14, US51 e US64"), [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144 "feat ✨: implementar avaliação de dificuldade, consulta de feedback e exclusão de dados (us12, us13, us14, us51, us64)") | Editar dificuldade<br>`/treinos/:treinoId` |
    | US15 / [RF1215](requisitos.md#rf1215) | C10 | [Ver evidência](./evidencias/US15_PR132_concluir-treino.png) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132 "Integre as US23, US29, US15, US49 e US50 da Iteração 3")<br>Apoio: [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130 "feat ✨: implementa consulta, status do aluno e conclusão de treino (us23, us29, us15)") | Concluir treino<br>`/treinos/:treinoId` |
    | US18 / [RF2301](requisitos.md#rf2301) | C9 | [Ver evidência](./evidencias/US18_PR136_novo-planejamento.png) | [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136 "Integracao/us18, us24 e us27") | Novo planejamento<br>`/treinador/novo-planejamento` |
    | US19 / [RF2302](requisitos.md#rf2302) | C10 | [Ver evidência](./evidencias/US19_PR142_editar-planejamento.png) | [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142 "Integracao: das us19, 21 e 25") | Editar planejamento<br>`/treinador/alunos/:alunoId/planejamento/:planejamentoId/editar` |
    | US21 / [RF2304](requisitos.md#rf2304) | C10 | [Ver evidência](./evidencias/US21_PR142_planejamentos-anteriores.png) | [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142 "Integracao: das us19, 21 e 25") | Planejamentos anteriores<br>`/treinador/alunos/:alunoId/planejamentos-anteriores` |
    | US23 / [RF2306](requisitos.md#rf2306) | C10 | [Ver evidência](./evidencias/US23_PR132_status-do-treino.png) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132 "Integre as US23, US29, US15, US49 e US50 da Iteração 3")<br>Apoio: [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130 "feat ✨: implementa consulta, status do aluno e conclusão de treino (us23, us29, us15)") | Status do treino<br>`/treinos/:treinoId` |
    | US24 / [RF2307](requisitos.md#rf2307) | C9 | [Ver evidência](./evidencias/US24_PR136_novo-treino.png) | [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136 "Integracao/us18, us24 e us27") | Novo treino<br>`/treinador/alunos/:alunoId/planejamento/:planejamentoId/novo-treino` |
    | US25 / [RF2308](requisitos.md#rf2308) | C10 | [Ver evidência](./evidencias/US25_PR142_editar-treino.png) | [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142 "Integracao: das us19, 21 e 25") | Editar treino<br>`/treinador/alunos/:alunoId/planejamento/:planejamentoId/treinos/:treinoId/editar` |
    | US27 / [RF2310](requisitos.md#rf2310) | C9 | [Ver evidência](./evidencias/US27_PR136_planejamento-do-aluno.png) | [#136](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/136 "Integracao/us18, us24 e us27") | Planejamento do aluno<br>`/treinador/alunos/:alunoId/planejamento` |
    | US28 / [RF2311](requisitos.md#rf2311) | C10 | [Ver evidência](./evidencias/US28_PR143_historico-do-aluno.png) | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143 "Integração da Iteração 4 — US33, US41, US28 e US58")<br>Apoio: [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140 "Frontend da Iteração 4 — US33, US41, US28 e US58"), [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141 "Back/us33 us41 us28 us58") | Histórico do aluno<br>`/treinador/alunos/:alunoId/historico` |
    | US29 / [RF2312](requisitos.md#rf2312) | C10 | [Ver evidência](./evidencias/US29_PR132_marcar-treino-feito.png) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132 "Integre as US23, US29, US15, US49 e US50 da Iteração 3")<br>Apoio: [#130](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/130 "feat ✨: implementa consulta, status do aluno e conclusão de treino (us23, us29, us15)") | Marcar treino como feito<br>`/treinos/:treinoId` |
    | US30 / [RF2413](requisitos.md#rf2413) | C8 | [Ver evidência](./evidencias/US30_PR102_cadastrar-exercicio.png) | [#102](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/102 "feat: biblioteca de exercícios (US30, US38, US39)")<br>Apoio: [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79 "feat: implementa biblioteca de exercícios"), [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80 "Backend das USs sobre biblioteca de exercícios") | Novo exercício<br>`/exercicios` |
    | US33 / [RF2416](requisitos.md#rf2416) | C10 | [Ver evidência](./evidencias/US33_PR143_associar-erros-orientacoes.png) | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143 "Integração da Iteração 4 — US33, US41, US28 e US58")<br>Apoio: [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140 "Frontend da Iteração 4 — US33, US41, US28 e US58"), [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141 "Back/us33 us41 us28 us58") | Associar erros e orientações<br>`/exercicios/:exercicioId/erros-orientacoes/associar` |
    | US35 / [RF2418](requisitos.md#rf2418) | C10 | [Ver evidência](./evidencias/US35_PR135_informacoes-video-base.png) | [#135](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/135 "Back-front/us35 infos complementares") | Vídeo de demonstração<br>`/exercicios/:exercicioId/video-demonstracao` |
    | US36 / [RF2419](requisitos.md#rf2419) | C9 | [Ver evidência](./evidencias/US36_PR106_documentar-erro-treinador.png) | [#106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/106 "US 37 - Editar Erros e Orientações") | Adicionar orientação (treinador)<br>`/exercicios/:exercicioId/erros-orientacoes/novo` |
    | US36 / [RF2419](requisitos.md#rf2419) | C9 | [Ver evidência](./evidencias/US36_PR138_erros-orientacoes-aluno.png) | [#138](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/138 "Backend/us36 documentar erros exercicio") | Exercício com orientações (aluno)<br>`/aluno/exercicios/:exercicioId` |
    | US37 / [RF2420](requisitos.md#rf2420) | C9 | [Ver evidência](./evidencias/US37_PR106_editar-erro-orientacao.png) | [#106](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/106 "US 37 - Editar Erros e Orientações") | Editar orientação<br>`/exercicios/:exercicioId/erros-orientacoes/:erroId/editar` |
    | US38 / [RF2421](requisitos.md#rf2421) | C8 | [Ver evidência](./evidencias/US38_PR102_detalhes-do-exercicio.png) | [#102](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/102 "feat: biblioteca de exercícios (US30, US38, US39)")<br>Apoio: [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79 "feat: implementa biblioteca de exercícios"), [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80 "Backend das USs sobre biblioteca de exercícios") | Detalhes do exercício<br>`/exercicios/:exercicioId` |
    | US39 / [RF2422](requisitos.md#rf2422) | C8 | [Ver evidência](./evidencias/US39_PR102_editar-exercicio.png) | [#102](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/102 "feat: biblioteca de exercícios (US30, US38, US39)")<br>Apoio: [#79](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/79 "feat: implementa biblioteca de exercícios"), [#80](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/80 "Backend das USs sobre biblioteca de exercícios") | Editar exercício<br>`/exercicios/:exercicioId` |
    | US41 / [RF2424](requisitos.md#rf2424) | C10 | [Ver evidência](./evidencias/US41_PR143_pesquisar-exercicio.png) | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143 "Integração da Iteração 4 — US33, US41, US28 e US58")<br>Apoio: [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140 "Frontend da Iteração 4 — US33, US41, US28 e US58"), [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141 "Back/us33 us41 us28 us58") | Busca na biblioteca<br>`/exercicios` |
    | US42 / [RF3501](requisitos.md#rf3501) | C10 | [Ver evidência](./evidencias/US42_PR146_enviar-video.png) | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146 "US42 e US55 (RF3501, RF4804): enviar vídeo da execução e consultar meus vídeos") | Enviar vídeo<br>`/treinos/:treinoId/exercicios/:itemId/video/enviar` |
    | US43 / [RF3502](requisitos.md#rf3502) | C10 | [Ver evidência](./evidencias/US43_PR148_substituir-video.png) | [#148](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/148 "US43 (RF3502) — Substituir vídeo enviado") | Substituir vídeo<br>`/treinos/:treinoId/exercicios/:itemId/video` |
    | US45 / [RF3604](requisitos.md#rf3604) | C10 | [Ver evidência](./evidencias/US45_PR150_registrar-feedback.png) | [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150 "US45 e US46 (RF3604, RF3605) + US48 (RF3607): feedback do treinador e notificação do aluno") | Avaliar execução<br>`/treinos/:treinoId/exercicios/:itemId/feedback` |
    | US46 / [RF3605](requisitos.md#rf3605) | C10 | [Ver evidência](./evidencias/US46_PR150_editar-feedback.png) | [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150 "US45 e US46 (RF3604, RF3605) + US48 (RF3607): feedback do treinador e notificação do aluno") | Editar feedback<br>`/treinos/:treinoId/exercicios/:itemId/feedback` |
    | US48 / [RF3607](requisitos.md#rf3607) | C10 | [Ver evidência](./evidencias/US48_PR150_notificacoes.png) | [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150 "US45 e US46 (RF3604, RF3605) + US48 (RF3607): feedback do treinador e notificação do aluno") | Notificações<br>`/treinos` |
    | US49 / [RF3608](requisitos.md#rf3608) | C10 | [Ver evidência](./evidencias/US49_PR132_registrar-feedback-aluno.png) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132 "Integre as US23, US29, US15, US49 e US50 da Iteração 3")<br>Apoio: [#131](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/131 "feat✨ :implementa registro e edição de feedback do aluno (us49, us50)") | Registrar feedback do aluno<br>`/treinos/:treinoId` |
    | US50 / [RF3609](requisitos.md#rf3609) | C10 | [Ver evidência](./evidencias/US50_PR132_editar-feedback-aluno.png) | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132 "Integre as US23, US29, US15, US49 e US50 da Iteração 3")<br>Apoio: [#131](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/131 "feat✨ :implementa registro e edição de feedback do aluno (us49, us50)") | Editar feedback do aluno<br>`/treinos/:treinoId` |
    | US52 / [RF4701](requisitos.md#rf4701) | C9 | [Ver evidência](./evidencias/US52_PR93_alunos-acompanhados.png) | [#93](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/93 "feat(front): US52 consultar alunos acompanhados")<br>Apoio: [#105](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/105 "feat(contas): implementa consulta de alunos acompanhados (US52)") | Seus alunos<br>`/treinador/alunos` |
    | US53 / [RF4802](requisitos.md#rf4802) | C9 | [Ver evidência](./evidencias/US53_PR91_meus-dados.png) | [#91](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/91 "feat(front): US53 consultar próprios dados cadastrais")<br>Apoio: [#97](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/97 "Backend/us53 consultar dados cadastrais"), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129 "Integração front e back da Iteração 2 (US07, US08, US10, US53 e US61)") | Minha conta (dados)<br>`/` |
    | US55 / [RF4804](requisitos.md#rf4804) | C10 | [Ver evidência](./evidencias/US55_PR146_meus-videos.png) | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146 "US42 e US55 (RF3501, RF4804): enviar vídeo da execução e consultar meus vídeos") | Meus vídeos<br>`/treinos/meus-videos` |
    | US56 / [RF4805](requisitos.md#rf4805) | C10 | [Ver evidência](./evidencias/US56_PR147_video-do-aluno.png) | [#147](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/147 "Backend/US56 (RF4805): Treinador consulta os vídeos de execução dos seus alunos") | Vídeo do aluno<br>`/treinos/:treinoId/exercicios/:itemId/video` |
    | US57 / [RF4806](requisitos.md#rf4806) | C10 | [Ver evidência](./evidencias/US57_PR149_feedbacks-recebidos.png) | [#149](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/149 "US57(RF4806): consultar feedback recebido") | Feedbacks recebidos<br>`/feedbacks` |
    | US58 / [RF4807](requisitos.md#rf4807) | C10 | [Ver evidência](./evidencias/US58_PR143_meu-historico.png) | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143 "Integração da Iteração 4 — US33, US41, US28 e US58")<br>Apoio: [#140](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/140 "Frontend da Iteração 4 — US33, US41, US28 e US58"), [#141](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/141 "Back/us33 us41 us28 us58") | Meu histórico<br>`/historico` |
    | US59 / [RF4808](requisitos.md#rf4808) | C10 | [Ver evidência](./evidencias/US59_PR134_meus-objetivos.png) | [#134](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/134 "Integracao/us59 consultar proprios objetivos aluno") | Minha conta (objetivos)<br>`/` |
    | US60 / [RF4809](requisitos.md#rf4809) | C10 | [Ver evidência](./evidencias/US60_PR137_meu-planejamento.png) | [#137](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/137 "US60: consulta do próprio planejamento de treinos") | Meu planejamento<br>`/treinos` |
    | US61 / [RF4810](requisitos.md#rf4810) | C9 | [Ver evidência](./evidencias/US61_PR92_perfil-do-aluno.png) | [#92](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/92 "feat(front): US61 consultar perfil do aluno acompanhado")<br>Apoio: [#98](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/98 "feat ✨: implementa consulta do perfil de aluno acompanhado pelo treinador e atualiza docs (us61)"), [#129](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/129 "Integração front e back da Iteração 2 (US07, US08, US10, US53 e US61)") | Perfil do aluno<br>`/treinador/alunos/:alunoId` |
    | US63 / [RF4812](requisitos.md#rf4812) | C9 | [Ver evidência](./evidencias/US63_PR103_aceite-dos-termos.png) | [#103](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/103 "US63 Aceite de Termos de Uso e Política de Privacidade") | Aceite dos termos<br>`/` |
    | US63 / [RF4812](requisitos.md#rf4812) | C9 | [Ver evidência](./evidencias/US63_PR155_consentimento-do-responsavel.png) | [#155](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155 "feat(contas): atualiza termos v1.0 e fluxo de consentimento de menor de idade") | Cadastro com consentimento do responsável<br>`/cadastro/aluno` |
    | US64 / [RF4813](requisitos.md#rf4813) | C10 | [Ver evidência](./evidencias/US64_PR145_excluir-meus-dados.png) | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145 "Integração da Iteração 4 — US12, US13, US14, US51 e US64")<br>Apoio: [#139](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/139 "Frontend da Iteração 4 — US12, US13, US14, US51 e US64"), [#144](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/144 "feat ✨: implementar avaliação de dificuldade, consulta de feedback e exclusão de dados (us12, us13, us14, us51, us64)") | Excluir meus dados<br>`/conta/excluir` |

### Critérios transversais e rastreabilidade

- Manter vínculo entre visão do produto, RFs, RNFs e funcionalidades, e entre exercício, vídeo-base, vídeo de execução e feedback.
- Testar cada incremento antes da integração, considerando mobile (**Chrome** e **Safari**) e permissões/privacidade desde o cadastro.
- Definir acesso a vídeos e dados de acompanhamento antes de implementar esses fluxos.
- Registrar mudanças de ciclo (motivo, decisão e novo período) e separar correções de novas funcionalidades; cada evidência deve identificar ciclo, atividade, artefato e resultado.
??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor(es) |
    | :---: | :---: | --- | --- |
    | 30/11/2026 | 0.8 | Padronização visual, síntese textual e alinhamento de evidências e RNFs no cronograma | Paulo Sérgio Rabelo Santana Rios |
    | 30/11/2026 | 0.7 | Atualização da execução dos ciclos C10, C11 e C12; registro da entrega conjunta das iterações 3 e 4 no C10; C11 reservado às correções da entrega anterior; C12 mantido pendente para homologação e implantação; inclusão do catálogo de evidências por ciclo | A preencher |
    | 16/11/2026 | 0.6 | Alinhamento ao backlog por iterações, inclusão dos RFs e RNFs por ciclo, executores e revisores, análise de capacidade e registro de retornos sem ata como a confirmar | A preencher |
    | 15/11/2026 | 0.5 | Alinhamento do cronograma ao escopo da página do MVP, registro do realizado nos ciclos C4 a C8 e redistribuição do planejamento nos ciclos C8 a C12 | Paulo Sérgio Rabelo Santana Rios |
    | 12/10/2026 | 0.4 | Atualização das fases RAD por ciclo, retorno do cliente e replanejamento do cronograma | Paulo Sérgio Rabelo Santana Rios |
    | 19/09/2026 | 0.3 | Complementação do cronograma com o trabalho realizado nos ciclos iniciais, forma de validação, evidências e regra de atualização | Luiz Henrique Pessato da Mota |
    | 18/09/2026 | 0.2 | Ajuste dos ciclos e alinhamento do cronograma ao processo RAD | Paulo Sérgio Rabelo Santana Rios |
    | 08/09/2026 | 0.1 | Estruturação inicial do cronograma | Anderson Fernandes da Silva |