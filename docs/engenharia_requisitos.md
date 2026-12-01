# 5. Engenharia de Requisitos {#5-engenharia-de-requisitos}

No projeto **Space Jam**, o processo de Engenharia de Requisitos (ER) está organizado de forma integrada às quatro fases do modelo *Rapid Application Development* (RAD): **Planejamento de Requisitos**, **Design do Usuário**, **Construção** e **Cutover**. Essas fases orientam as atividades de elicitação, análise, declaração, representação, verificação, validação e organização/atualização dos requisitos. O processo contempla a elaboração de protótipos e a validação dos fluxos junto ao treinador Lucas Cordeiro e, futuramente, junto aos atletas, conforme a disponibilidade dos envolvidos.

## 5.1 Atividades e Técnicas de ER

A seguir, são descritas as atividades e técnicas de Engenharia de Requisitos aplicadas ao longo das quatro fases do RAD, explicitando **como cada técnica foi executada, os resultados obtidos e os impactos concretos sobre os requisitos, regras, critérios e protótipos**. A manutenção do escopo textual está centralizada no [catálogo](requisitos.md), com as [orientações de atualização do backlog](backlog.md#historico-de-revisao). Para acompanhar o andamento das entregas, a equipe usa a **[Planilha de Acompanhamento de Histórias de Usuário](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)**, os frames de iteração no **[Miro](https://miro.com/app/board/uXjVHrFoSVo=/)** e as issues e pull requests do repositório, conforme a [seção 7.2](interacao_equipe_cliente.md#quadro-de-acompanhamento); o uso previsto anteriormente do GitHub Projects foi descontinuado. As mudanças nos requisitos são registradas no [Registro de mudanças](backlog.md#registro-de-mudancas).

### Planejamento de Requisitos

#### Elicitação e Descoberta

- **Entrevista com o stakeholder:** entrevistas semiestruturadas com o treinador Lucas Cordeiro para compreender o acompanhamento em quadra, a rotina de treinos e as oportunidades de melhoria, registradas nas atas de [17/09/2026](atas/2026-09-17-lucas.md), [26/09/2026](atas/2026-09-26-lucas.md) e [08/10/2026](atas/2026-10-08-lucas.md).
  - *Impacto direto das decisões de 26/09 e 08/10 nos artefatos:*
    - **Autocadastro e vínculo por convite (`RN01`–`RN03`):** substituiu o fluxo inicial de geração de senha aleatória pelo treinador ([RF1106](requisitos.md#rf1106), descontinuado) pelo autocadastro do aluno ([RF1101](requisitos.md#rf1101)) e do treinador ([RF1102](requisitos.md#rf1102)) mediante código de convite privado e código de ativação do treinador titular.
    - **Execução sem envio obrigatório de vídeo:** definiu que o envio de vídeo pelo atleta ([RF3501](requisitos.md#rf3501)) é opcional durante a execução, permitindo ao treinador concluir treinos com base na observação presencial em quadra ou no vídeo enviado ([RF1215](requisitos.md#rf1215)).
    - **Revisão de estados e feedback:** originou a separação entre o feedback avaliativo privado do treinador ([RF3604](requisitos.md#rf3604)–[RF3607](requisitos.md#rf3607), [RN10](regras_negocio.md#rn10)–[RN11](regras_negocio.md#rn11)) e o relato textual/dificuldade registrados pelo aluno ([RF1213](requisitos.md#rf1213), [RF3608](requisitos.md#rf3608)–[RF3610](requisitos.md#rf3610), [RN17](regras_negocio.md#rn17)–[RN21](regras_negocio.md#rn21)), além da revisão dos estados do treino ([RN06](regras_negocio.md#rn06)–[RN07](regras_negocio.md#rn07)) refletida nas fichas, critérios de aceitação e telas do protótipo navegável no Figma.
- **Brainstorming interno:** reuniões da equipe de desenvolvimento para levantar hipóteses de solução para a biblioteca de exercícios e o acompanhamento de métricas, evidenciada na [reunião de alinhamento com o brainstorm](reunioes.md#6-reuniao-de-alinhamento-com-o-brainstorm).
- **Análise documental:** exame dos artefatos reais utilizados pelo treinador Lucas em sua rotina atual, cuja síntese completa está documentada na [evidência de análise documental](reunioes.md#analise-documental):
  - *Fichas individuais no **Samsung Notes** (nota "Atletas"):* revelaram registros em texto livre com nome, idade (incluindo menores de 15 e 17 anos), altura, peso, salto vertical, histórico de lesões e posição/objetivo tático, além de campos deixados em branco quando ausentes. Dessas informações derivaram os campos obrigatórios e opcionais do perfil ([RF1101](requisitos.md#rf1101), [RF1107](requisitos.md#rf1107), [RN25](regras_negocio.md#rn25)), a restrição de edição de dados clínicos e objetivos táticos ao treinador vinculado ([RN04](regras_negocio.md#rn04)), o suporte futuro a testes físicos ([RF1216](requisitos.md#rf1216)) e os requisitos de conformidade com a LGPD e proteção de menores ([RF4813](requisitos.md#rf4813), [RF4814](requisitos.md#rf4814), [RNF05](requisitos_nao_funcionais.md#rnf05), [RN15](regras_negocio.md#rn15)–[RN16](regras_negocio.md#rn16)).
  - *Planejamentos no **Microsoft Word**:* evidenciaram a montagem manual de sessões e sequências de exercícios por aluno em documentos separados, originando a biblioteca centralizada de exercícios ([RF2413](requisitos.md#rf2413)–[RF2418](requisitos.md#rf2418)) e a prescrição estruturada de planejamentos e treinos vinculados ([RF2301](requisitos.md#rf2301), [RF2307](requisitos.md#rf2307)).
  - *Anotações em **caderno físico de quadra**:* demonstraram anotações pontuais de execução e correções técnicas realizadas durante os treinos presenciais, fundamentando o registro estruturado de dificuldade percebida ([RF1213](requisitos.md#rf1213)), vídeo de execução ([RF3501](requisitos.md#rf3501)), feedback avaliativo privado ([RF3604](requisitos.md#rf3604)) e histórico cronológico ([RF4807](requisitos.md#rf4807), [RF2311](requisitos.md#rf2311)).

#### Análise e Consenso

- **Matriz Valor × Esforço e análise de custo-benefício:** avaliação do valor de negócio ($\text{VB}$) em relação à Complexidade Técnica ($\text{CT}$), distribuindo os 65 requisitos em quatro quadrantes (Q1 a Q4), conforme detalhado em [mvp.md](mvp.md) e [backlog.md](backlog.md).
- **Priorização MoSCoW:** mapeamento determinístico 1-para-1 a partir do Valor de Negócio (*Must have*, *Should have*, *Could have* e *Won't have*), apoiando a definição do escopo do Produto Mínimo Viável (MVP).
- **Negociação de escopo e conciliação de divergências:** alinhamento entre a equipe e o treinador Lucas (ata de [08/10/2026](atas/2026-10-08-lucas.md) e encontros posteriores), tratando explicitamente as diferenças entre o valor discutido inicialmente e o recorte consolidado em [mvp.md](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica):
  - *Adiamento do módulo de testes físicos:* embora a consulta de resultados pelo treinador ([RF4811](requisitos.md#rf4811)) tenha recebido $\text{VB}=5$ na reunião de 08/10, em conversa posterior com o treinador Lucas os integrantes da equipe apontaram que o módulo não era tão prioritário para a proposta inicial da solução web e exigiria implementar fluxos duplos — um para o treinador registrar e acompanhar os resultados ([RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4811](requisitos.md#rf4811)) e outro para o atleta acompanhar seus próprios testes físicos ([RF4803](requisitos.md#rf4803)) —, o que dificultaria a entrega do MVP no prazo. Com o acordo do treinador, todo o módulo de testes físicos foi adiado para o backlog evolutivo pós-MVP, priorizando o ciclo central de prescrição, execução e feedback entre 09/nov e 08/dez/2026.
  - *Exceções e bloqueio preventivo no MVP:* inclusão excepcional de [RF3501](requisitos.md#rf3501) (enviar vídeo, $\text{CT} \ge 3{,}00$) por ser pré-requisito funcional para [RF3502](requisitos.md#rf3502) e [RF3604](requisitos.md#rf3604), e adiamento de [RF4814](requisitos.md#rf4814) (consentimento parental) compensado pelo bloqueio preventivo de menores de 18 anos no cadastro ([RF1101](requisitos.md#rf1101), [RN16](regras_negocio.md#rn16), [RN25](regras_negocio.md#rn25)).
  - *Pendências sujeitas a confirmação formal com o cliente:* permanência da irreversibilidade da conclusão do treino pelo treinador ([RF1215](requisitos.md#rf1215)), tratamento do treino como instância única sem repetição semanal automática no MVP ([RF2307](requisitos.md#rf2307)) e restrição dos estados intermediários por exercício ([RN06](regras_negocio.md#rn06)) frente ao estado consolidado por treino ([RN07](regras_negocio.md#rn07)).

#### Declaração de Requisitos

- **Documento de Visão:** registro dos Objetivos Específicos (OEs), das restrições de negócio, dos requisitos de alto nível e das características gerais do Space Jam.
- **Especificação de requisitos funcionais, não funcionais e regras de negócio:** documentação estruturada dos 65 RFs no [catálogo de requisitos](requisitos.md), dos 17 RNFs em [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md) e das 26 Regras de Negócio em [regras_negocio.md](regras_negocio.md), incluindo requisitos voltados à privacidade, à LGPD e à proteção de dados de menores.

#### Verificação e Validação

- **Validação do escopo:** apresentação do escopo de alto nível ao treinador Lucas para confirmar o alinhamento com as necessidades identificadas. **Situação da participação dos atletas:** até o momento, não houve sessão direta de elicitação ou validação com os atletas (em razão de o contato ser mediado pelo treinador e envolver atletas menores de idade na equipe local); as necessidades atribuídas ao perfil de aluno foram derivadas da perspectiva operacional do treinador e permanecem sinalizadas como pendentes de validação direta.
- **Verificação sistemática de requisitos, modelos e código:** inspeção interna contínua para eliminar referências incorretas a regras, ambiguidades e critérios insuficientes, registrada na [seção de revisão por pares](reunioes.md#revisao-por-pares) e nas conferências de *Definition of Ready* (DoR):
  - *Artefatos revisados:* catálogo de requisitos (`requisitos.md`), regras de negócio (`regras_negocio.md`), requisitos não funcionais (`requisitos_nao_funcionais.md`), critérios de aceitação (`criterios_aceitacao.md`), escopo e plano (`mvp.md` e `backlog.md`), [Matriz Consolidada de Permissões e Acessos](https://docs.google.com/document/d/1_6J8LWkFLCoRqjBAPhsyps4IfjCPU20Rf6IHtn7pYzM/edit?tab=t.0#heading=h.scqgboim3nm1), protótipos no Figma e os incrementos de frontend (`US01`–`US05`) e backend (`CP4` / `US20`–`US25`).
  - *Problemas identificados e corrigidos:* referências cruzadas incorretas a regras (ex.: citação de `RN02` em vez de `RN04` na edição de perfil), divergências de estados entre `RN06` e `RN07`, lacunas de dependências (`Depende de:`) e `CT a registrar` nas fichas, critérios de aceitação insuficientes para cenários de borda, permissões negadas (`HTTP 401/403`) e conflitos de estado (`HTTP 409`), mistura de escopo entre `RNF15` e `RNF16`, além de falhas pontuais de validação/UX detectadas na revisão do código (`US01`, `US02` e `CP4`).
  - *Acompanhamento das correções:* cada achado foi registrado na [tabela de revisão por pares](reunioes.md#revisao-por-pares) com responsável e status (*Concluído*, *Pendente (Próximo Incremento)* ou *Catalogado*), verificado antes da codificação por meio de conferências de DoR, acompanhado na **[Planilha de Acompanhamento de USs](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)** e consolidado via *Pull Requests* revisados na branch `docs` e nas branches de implementação, com rastreamento visual no **quadro Kanban do [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)**.

#### Organização e Atualização

- **Organização do escopo e rastreabilidade:** elaboração do recorte do MVP, da priorização MoSCoW, da matriz Valor × Esforço, da matriz de rastreabilidade, da **[Planilha de Acompanhamento de Histórias de Usuário](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)** e do **quadro Kanban no [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)**, utilizados em conjunto para organizar as iterações, os responsáveis, o fluxo de trabalho e as interações da equipe.

---

### Design do Usuário

#### Elicitação e Descoberta

- **Análise de tarefas:** mapeamento comparativo de como o treinador e os atletas executam suas atividades no **cenário atual** e no **cenário futuro** (aplicação Web), detalhando passos, decisões, dificuldades e exceções na [evidência de análise de tarefas](reunioes.md#analise-de-tarefas).
  - *Compreensão dos fluxos e decisões derivadas:*
    1. **Preparar o treino:** identificou o retrabalho de reescrever exercícios no Word por atleta, motivando a criação de uma biblioteca compartilhada de exercícios reutilizáveis ([RN14](regras_negocio.md#rn14)) com parâmetros individualizados por treino ([RF2307](requisitos.md#rf2307)).
    2. **Orientar o atleta:** evidenciou a falta de referência visual padronizada fora da quadra, resultando na obrigatoriedade de vídeo-base, descrição e erros comuns no cadastro de exercícios ([RF2413](requisitos.md#rf2413), [RN22](regras_negocio.md#rn22)) e na visualização pelo aluno ([RF4809](requisitos.md#rf4809)).
    3. **Registrar a execução:** esclareceu que o atleta nem sempre dispõe de estrutura para gravar vídeos em todas as sessões, motivando a marcação simples de conclusão pelo aluno ([RF2312](requisitos.md#rf2312)), o registro de dificuldade (`1–5`, [RF1213](requisitos.md#rf1213)), o relato textual opcional ([RF3608](requisitos.md#rf3608)) e o envio opcional de vídeo ([RF3501](requisitos.md#rf3501)).
    4. **Fornecer feedback:** demonstrou que vídeos e áudios se perdiam no WhatsApp sem vínculo com o exercício prescrito, originando o feedback avaliativo privado vinculado ao exercício/vídeo ([RF3604](requisitos.md#rf3604)), o isolamento estrito entre contas ([RN03](regras_negocio.md#rn03)) e a trava de imutabilidade do vídeo após a avaliação ([RF3502](requisitos.md#rf3502), [RN10](regras_negocio.md#rn10)).
- **Entrevistas e cocriação:** conversas com o treinador para discutir fluxos operacionais, avaliar telas (baixa e alta fidelidade) e identificar exceções relevantes para a interface.

#### Declaração e Representação

- **Prototipação navegável no Figma:** criação e evolução de telas de baixa e [alta fidelidade com navegação interativa](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123&t=A0Cp6Y2IzX1Yzgec-0), simulando ponta a ponta os fluxos de cadastro, acompanhamento do atleta, montagem de treinos, envio de vídeos e registro de feedback.
- **Modelagem complementar de requisitos:**
  - *Artefatos adotados:* **fluxos de interação** cobertos pelo [protótipo navegável de alta fidelidade no Figma](reunioes.md#prototipo-alta-fidelidade-navegavel) (adotado em substituição a diagramas estáticos de interação, conforme a abordagem iterativa do RAD), [Matriz Consolidada de Permissões e Acessos por Perfil (RBAC e Data Isolation)](https://docs.google.com/document/d/1_6J8LWkFLCoRqjBAPhsyps4IfjCPU20Rf6IHtn7pYzM/edit?tab=t.0#heading=h.scqgboim3nm1) e diagramas simples de contexto: Rich Pictures do [cenário atual](cenario_atual.md#13-rich-picture) e do [cenário futuro](solucao.md#21-objetivo-geral-do-produto), [diagrama de Ishikawa](cenario_atual.md#14-identificacao-da-oportunidade-ou-problema) e [mapa de stakeholders](cenario_atual.md#16-mapa-de-stakeholders). A [representação informal](representacao_informal.md) complementa esses diagramas com cenários de uso e esboços das telas.
  - *Artefato em elaboração:* **modelo conceitual de dados** para formalizar as entidades e relacionamentos do banco de dados.
- **Histórias de usuário e critérios de aceitação:** descrição do comportamento esperado por meio de 65 histórias de usuário (INVEST), acompanhadas de critérios de aceitação individuais no formato *Dado/Quando/Então* em [criterios_aceitacao.md](criterios_aceitacao.md).
- **Definition of Ready (DoR):** definição de critérios de prontidão para que uma história de usuário tenha requisitos, modelos e critérios de aceitação suficientes antes de iniciar o desenvolvimento. O DoR atua como acordo de trabalho da equipe e guia a verificação prévia de cada história antes da codificação.

#### Análise e Consenso

- **Revisão das prioridades MoSCoW:** ajuste das prioridades conforme o feedback sobre os protótipos, a usabilidade e as necessidades do negócio (incluindo a separação dos treinos por fundamento solicitada no protótipo de baixa fidelidade e os ajustes visuais apontados nas validações de alta fidelidade).

#### Verificação e Validação

- **Validação dos protótipos e fluxos:** avaliação dos protótipos com o treinador Lucas (confirmando aderência à rotina de treino em [reunioes.md#validacao-do-prototipo-inicial](reunioes.md#validacao-do-prototipo-inicial) e [reunioes.md#prototipo-alta-fidelidade-navegavel](reunioes.md#prototipo-alta-fidelidade-navegavel)) e validação futura com os atletas (para verificar clareza e usabilidade da interface antes ou durante os ciclos incrementais).

#### Organização e Atualização

- **Atualização dos registros, da planilha e do quadro Kanban:** manutenção dos vínculos entre requisitos, histórias, modelos e interfaces no [catálogo](requisitos.md), atualização do status das histórias na **[Planilha de Acompanhamento](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)** e movimentação contínua dos cards no **quadro Kanban do [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)**.

---

### Construção

> **Delimitação conceitual:** Nesta fase do RAD, o desenvolvimento do código-fonte corresponde à atividade de *Construção de Software*, orientada pelos artefatos de requisitos. As atividades de Engenharia de Requisitos na Construção concentram-se em manter as representações e critérios atualizados, verificar a conformidade dos incrementos, validar entregas com o cliente e gerenciar mudanças no escopo.

#### Declaração e Representação

- **Refinamento contínuo de regras e critérios de aceitação durante a construção:** atualização das fichas de requisitos, regras de negócio (como `RN24`–`RN26`), critérios de aceitação BDD e protótipos sempre que a implementação incremental evidencia lacunas de validação, contratos de API ou regras de permissão, garantindo que a especificação permaneça sincronizada com o comportamento construído.

#### Verificação e Validação

- **Verificação interna:** revisão por pares por meio de *Pull Requests* (PRs), conferência dos critérios de aceitação e aplicação de testes unitários e de integração automatizados para módulos críticos (como autenticação, cadastro e biblioteca de exercícios) e testes funcionais manuais para as demais funcionalidades.
- **Validação incremental com o cliente:** demonstração de funcionalidades prontas ao treinador Lucas (e aos atletas, conforme disponibilidade) para validar a aderência à rotina real de treino e retroalimentar o backlog.

O [registro de verificação e validação](verificacao_validacao.md) reúne os achados da revisão interna, as correções acompanhadas e o retorno do cliente por iteração. A [aplicação do RAD no caso do vídeo opcional](estrategia.md#aplicacao-do-rad) relaciona essas evidências à execução do projeto.

#### Organização e Atualização

- **Gestão do fluxo no quadro Kanban (Miro) e Planilha de Acompanhamento:** acompanhamento visual e tabular das tarefas, responsáveis, prioridades, dependências e estados de execução nas iterações por meio do **quadro Kanban do [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)** e da **[Planilha de Acompanhamento de USs](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)**, refletindo mudanças e replanejamentos no [backlog](backlog.md).

---

### Cutover

#### Verificação e Validação

- **Homologação e testes de aceitação:** execução de testes de aceitação e validação final do MVP com o treinador Lucas e os atletas (conforme disponibilidade) antes da disponibilização em produção.

#### Declaração de Requisitos

- **Documentação da entrega:** elaboração ou atualização das notas de versão (*release notes*) e das orientações de uso correspondentes à versão entregue.

#### Organização e Atualização

- **Fechamento do ciclo e backlog evolutivo:** atualização final do **quadro Kanban no [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)**, da **[Planilha de Acompanhamento](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)** e do [backlog](backlog.md) para registrar os itens concluídos, homologados e as demandas evolutivas adiadas para versões futuras (como o módulo de testes físicos).

---

## 5.2 Estrutura do Processo de ER: Dimensão Temporal e Atividades

O processo de Engenharia de Requisitos do Space Jam articula a **dimensão temporal**, representada pelas quatro fases do ciclo de vida RAD, e a **dimensão funcional**, formada pelas atividades de Engenharia de Requisitos. O [catálogo](requisitos.md) centraliza a especificação textual, enquanto o **quadro Kanban no [Miro](https://miro.com/app/board/uXjVHrFoSVo=/)** e a **[Planilha de Acompanhamento de Histórias de Usuário](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0)** organizam o fluxo de trabalho, os responsáveis, as iterações e o acompanhamento das entregas.

### Cadeia de Rastreabilidade

A rastreabilidade do projeto conecta as necessidades identificadas no negócio aos artefatos de especificação, modelagem, acompanhamento e verificação:

**Problema → Objetivo Específico (OE) → Característica do Produto (CP) → RF/RNF e Regra de Negócio (RN) → História de Usuário (US) → Modelos e Protótipos (Figma / Matriz de Permissões) → Planilha de Acompanhamento / Card no Kanban (Miro) → Código/PR → Teste → Feedback**

Essa cadeia depende da manutenção explícita de links e identificadores entre os documentos do repositório, a planilha de acompanhamento e o quadro visual no Miro.

### Síntese Causal: Técnica Aplicada → Resultado Obtido → Efeito nos Requisitos

<details class="sj-document-details" markdown="1">
<summary>Consultar a rastreabilidade entre técnicas aplicadas, resultados e efeitos nos requisitos</summary>

| Técnica / Prática Aplicada | Resultado Obtido | Efeito Concreto nos Requisitos, Regras, Critérios e Protótipos |
| :--- | :--- | :--- |
| **Análise documental** (Samsung Notes, Word e caderno físico) | Identificação de campos biométricos/clínicos reais, registros incompletos, presença de atletas menores (15 e 17 anos) e duplicação manual de treinos. | Criação dos campos obrigatórios/opcionais de perfil (`RF1101`, `RF1107`, `RN25`), segregação de edição clínica (`RN04`), requisitos de LGPD/menores (`RF4813`, `RF4814`, `RN16`), biblioteca compartilhada (`RF2413`–`RF2418`, `RN14`) e histórico cronológico (`RF4807`, `RF2311`). |
| **Entrevistas semiestruturadas** (atas de [26/09](atas/2026-09-26-lucas.md) e [08/10](atas/2026-10-08-lucas.md)) | Definição de treinador único, autocadastro por convite, execução sem obrigatoriedade de vídeo e distinção entre relato do aluno e feedback do treinador. | Descontinuação de `RF1106`; criação de `RF1101`/`RF1102` com convite (`RN01`–`RN03`); vídeo opcional em `RF3501`/`RF1215`; inclusão de relato do aluno (`RF3608`–`RF3610`, `RN17`–`RN21`); atualização das telas de execução e feedback no Figma. |
| **Análise de tarefas** (Cenário Atual vs. Cenário Futuro) | Mapeamento de passos, decisões e gargalos nas atividades de preparar treino, orientar atleta, registrar execução e fornecer feedback. | Estruturação de vídeos-base e erros comuns (`RF2413`, `RN22`), controle de status (`RF2312`, `RF1215`, `RN07`), dificuldade percebida (`RF1213`) e bloqueio de alteração de vídeo após avaliação (`RF3502`, `RN10`). |
| **Priorização e negociação de escopo** (Matriz Valor × Esforço, MoSCoW e reavaliação com Lucas) | Conciliação entre valor de negócio, complexidade técnica ($\text{CT} < 3{,}00$) e prazo de entrega (09/nov a 08/dez/2026), ponderando que testes físicos exigem fluxos duplos (treinador e atleta) não prioritários para a versão web inicial. | Adiamento consensual com Lucas de todo o módulo de testes físicos (`RF1216`, `RF1217`, `RF4803`, `RF4811`) para o pós-MVP; inclusão excepcional de `RF3501` no MVP; corte de `RF4814` com bloqueio preventivo de menores (`RN16`/`RN25`). |
| **Prototipação navegável, diagramas simples e Matriz de Permissões** (Rich Pictures, Ishikawa e mapa de stakeholders) | Validação visual dos fluxos de atleta e treinador, do contexto do problema e das partes interessadas, e consolidação comunicável das regras de acesso, isolamento e estados críticos. | Separação de treinos por fundamento no protótipo; regras explícitas de RBAC e Data Isolation (`RNF08`, `RNF09`, `RN03`) consolidadas na [Matriz de Permissões](https://docs.google.com/document/d/1_6J8LWkFLCoRqjBAPhsyps4IfjCPU20Rf6IHtn7pYzM/edit?tab=t.0#heading=h.scqgboim3nm1) e aplicadas diretamente nas RNs e CAs. |
| **Verificação sistemática, conferência de DoR e revisão por pares** | Detecção de referências incorretas a RNs, critérios BDD insuficientes, lacunas de dependências e desvios de validação na implementação. | Correção de vínculos (`RN04`, `RN24`–`RN26`), padronização de retornos HTTP (`401/403/404/405/409`) nos CAs (`criterios_aceitacao.md`), sincronização de dependências nas fichas (`requisitos.md`) e registro de correções/pendências em [reunioes.md](reunioes.md#revisao-por-pares). |

</details>

### Mapeamento das atividades de ER às fases do RAD

<details class="sj-document-details" markdown="1">
<summary>Consultar o mapeamento completo das atividades de ER</summary>

| Fase do RAD | Momento do ciclo | Atividade de ER | Técnica ou prática | Resultado / Evidência no Projeto |
| :--- | :--- | :--- | :--- | :--- |
| **Planejamento de Requisitos** | Início do projeto e descoberta | Elicitação e Descoberta | Entrevistas com o treinador, brainstorming e análise documental (Samsung Notes, Word e caderno) | Rotina compreendida; atas de [17/09](atas/2026-09-17-lucas.md), [26/09](atas/2026-09-26-lucas.md) e [08/10](atas/2026-10-08-lucas.md) e [análise documental](reunioes.md#analise-documental) registradas. |
| **Planejamento de Requisitos** | Definição de escopo | Análise e Consenso | Matriz Valor × Esforço (Q1–Q4), priorização MoSCoW e negociação de escopo | Recorte do MVP, justificativas de corte e prioridades definidos em [mvp.md](mvp.md) e [backlog.md](backlog.md). |
| **Planejamento de Requisitos** | Definição de escopo | Declaração de Requisitos | Documento de Visão e especificação de RFs, RNFs e RNs | Objetivos, restrições, 65 RFs, 17 RNFs e 26 RNs documentados no [catálogo](requisitos.md) e arquivos vinculados. |
| **Planejamento de Requisitos** | Qualidade e alinhamento | Verificação e Validação | Validação de escopo com o treinador, conferências de DoR e revisão por pares | Escopo validado com Lucas; permissões consolidadas na [Matriz de Permissões](https://docs.google.com/document/d/1_6J8LWkFLCoRqjBAPhsyps4IfjCPU20Rf6IHtn7pYzM/edit?tab=t.0#heading=h.scqgboim3nm1) e [revisão por pares](reunioes.md#revisao-por-pares) registrada. Participação de atletas pendente. |
| **Planejamento de Requisitos** | Organização dos artefatos | Organização e Atualização | Matriz de rastreabilidade, backlog, Planilha de Acompanhamento e quadro Kanban no Miro | Escopo e iterações organizados no [quadro Kanban do Miro](https://miro.com/app/board/uXjVHrFoSVo=/) e na [Planilha de Acompanhamento](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0). |
| **Design do Usuário** | Refinamento operacional | Elicitação e Descoberta | Análise de tarefas (cenário atual e futuro) e cocriação de fluxos | Passos, decisões, dificuldades e exceções documentados na [análise de tarefas](reunioes.md#analise-de-tarefas). |
| **Design do Usuário** | Especificação e modelagem | Declaração e Representação | [Protótipo navegável de alta fidelidade no Figma](reunioes.md#prototipo-alta-fidelidade-navegavel) (fluxos de interação), Rich Pictures do [cenário atual](cenario_atual.md#13-rich-picture) e do [cenário futuro](solucao.md#21-objetivo-geral-do-produto), [diagrama de Ishikawa](cenario_atual.md#14-identificacao-da-oportunidade-ou-problema) e [mapa de stakeholders](cenario_atual.md#16-mapa-de-stakeholders), [Matriz de Permissões](https://docs.google.com/document/d/1_6J8LWkFLCoRqjBAPhsyps4IfjCPU20Rf6IHtn7pYzM/edit?tab=t.0#heading=h.scqgboim3nm1), US (INVEST), critérios de aceitação e DoR | Fluxos de interação navegáveis, diagramas de contexto e regras de permissão concluídos; modelo conceitual de dados em elaboração. |
| **Design do Usuário** | Refinamento de prioridades | Análise e Consenso | Revisão das prioridades MoSCoW após feedback de protótipo | Ajustes de prioridade e organização por fundamento registrados nas validações de protótipo e na reunião de [08/10/2026](atas/2026-10-08-lucas.md). |
| **Design do Usuário** | Avaliação da solução | Verificação e Validação | Validação dos protótipos e fluxos com o treinador (e futuramente com atletas) | Retornos de Lucas registrados em [reunioes.md](reunioes.md#validacao-do-prototipo-inicial) e [reunioes.md](reunioes.md#prototipo-alta-fidelidade-navegavel); validação de usabilidade com atletas pendente. |
| **Design do Usuário** | Organização dos artefatos | Organização e Atualização | Atualização do catálogo, da Planilha de Acompanhamento e do quadro Kanban no Miro | Vínculos entre requisitos, histórias e telas mantidos nos artefatos. |
| **Construção** | Ciclos de desenvolvimento | Declaração e Representação | Refinamento contínuo de critérios de aceitação e regras de negócio (`RN24`–`RN26`) durante a codificação | Especificações e critérios BDD atualizados para refletir regras descobertas e orientar a implementação incremental. |
| **Construção** | Revisão técnica e testes | Verificação e Validação | Revisão de PRs, conferência de critérios de aceitação e testes automatizados/manuais | Incrementos verificados em relação aos requisitos e critérios de aceitação, com achados registrados na [revisão por pares](reunioes.md#revisao-por-pares). |
| **Construção** | Avaliação de incrementos | Verificação e Validação | Demonstração funcional ao treinador e coleta de feedback | Ajustes e novos aprendizados incorporados ao backlog e ao Kanban. |
| **Construção** | Gestão do fluxo | Organização e Atualização | Quadro Kanban no Miro e Planilha de Acompanhamento de USs | Acompanhamento visual e tabular do progresso, responsáveis e impedimentos no [Miro](https://miro.com/app/board/uXjVHrFoSVo=/) e na [Planilha](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0). |
| **Cutover** | Preparação para entrega | Verificação e Validação | Testes de aceitação e homologação com o cliente | Evidências de aceitação registradas antes da entrega final. |
| **Cutover** | Documentação final | Declaração de Requisitos | Notas de versão (*release notes*) e orientações de uso | Documentação de apoio à operação da versão entregue. |
| **Cutover** | Encerramento de ciclo | Organização e Atualização | Atualização final do quadro Kanban no Miro, da Planilha e do backlog | Itens concluídos e demandas evolutivas pós-MVP consolidados. |

</details>

---

??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor |
    | --- | --- | :--- | :--- |
    | 01/12/2026 | 1.5 | Identificação dos registros de acompanhamento em uso (planilha de USs, frames de iteração no Miro e issues/PRs) e referência ao registro de mudanças do backlog; Rich Pictures, Ishikawa e mapa de stakeholders indicados como representação adotada no lugar da representação formal, retirada da documentação. | Eduardo Oliveira |
    | 30/11/2026 | 1.4 | Explicitação da relação causal entre técnicas aplicadas, resultados obtidos e impactos nos requisitos (análise documental, atas de 26/09 e 08/10, análise de tarefas, conciliação de priorização/escopo e verificação sistemática); inclusão da Planilha de Acompanhamento de USs no fluxo de gestão; registro da descontinuação da representação formal matemática mantendo a Matriz Consolidada de Permissões. | Guilherme Ferreira Mendes |
    | 16/11/2026 | 1.3 | Substituição do GitHub Projects pelo quadro Kanban no Miro; separação conceitual entre Construção do produto e atividades de Representação de ER; vinculação das evidências de análise documental, análise de tarefas, Matriz Consolidada de Permissões e protótipo navegável de alta fidelidade (em substituição aos diagramas estáticos de fluxo de interação); registro do status da revisão por pares e da participação dos atletas. | Guilherme Ferreira Mendes |
    | 12/10/2026 | 1.2 | Atualização da seção 5 com a organização dos artefatos de requisitos no Miro e o acompanhamento do desenvolvimento no GitHub Projects, sem adoção formal do framework Kanban; padronização de "Cutover" e de CP (Característica do Produto); inclusão da Issue na cadeia de rastreabilidade; descrição da matriz Valor × Esforço conforme a Seção 10. | Guilherme Ferreira Mendes |
    | 06/10/2026 | 1.1 | Ajuste conceitual do DoR, inclusão da dimensão temporal na tabela e explicitação da cadeia de rastreabilidade. | Guilherme Ferreira Mendes |
    | 17/09/2026 | 1.0 | Reestruturação do tópico 5 alinhada às quatro fases do RAD. | Guilherme Ferreira Mendes |
    | 08/09/2026 | 0.3 | Reorganização da seção 5.1 conforme as atividades de Engenharia de Requisitos. | Guilherme Ferreira Mendes |
    | 07/09/2026 | 0.2 | Correção do histórico de versões. | Guilherme Ferreira Mendes |
    | 07/09/2026 | 0.1 | Estruturação inicial do tópico 5 — Engenharia de Requisitos. | Guilherme Ferreira Mendes |
