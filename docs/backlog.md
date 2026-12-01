<span id="10-backlog"></span>

# Backlog e Organização da Execução

Este documento organiza a **sequência de execução por iteração, dependências, responsáveis e estados** do trabalho da equipe, combinando o acompanhamento da **Iteração 1** no <a href="https://miro.com/app/board/uXjVHrFoSVo=/" target="_blank" rel="noopener">Quadro de Iteração no Miro</a> com o controle consolidado das **Iterações 1 a 5** na <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento do Backlog</a> e apontando diretamente para o registro único da especificação:

<div class="sj-catalog-links"><a href="../requisitos/">Catálogo de RFs e USs</a><a href="../requisitos/#indice-mvp">Recorte do MVP</a><a href="../requisitos_nao_funcionais/">Catálogo de RNFs</a><a href="../regras_negocio/">Regras de Negócio</a><a href="../criterios_aceitacao/">Critérios de Aceitação</a><a href="../dor_dod/">DoR e DoD</a></div>

---

## 10.1 Visão Geral de Prontidão e Resolução de Conflitos {#101-prontidao}

Os **62 requisitos funcionais** do catálogo e a tarefa estrutural de ambiente (`SETUP-01`) estão distribuídos em **5 iterações de entrega do MVP** (**09/nov a 08/dez**, sincronizadas com o cronograma do projeto) mais o **backlog posterior** de evolução, com a equipe organizada em revezamento entre **Backend** (**Guilherme** e **Thiago**) e **Frontend** (**Anderson**, **Júlia**, **Luiz** e **Paulo**):

| Situação no Backlog | Quantidade | Enquadramento no Fechamento do MVP |
| :--- | :---: | :--- |
| **Concluído e Validado (`Concluído`)** | **46 itens** | `SETUP-01` + **45 RFs do MVP** (37 itens de **Q1** e 8 itens de **Q2**) implementados, revisados e aprovados na validação com o cliente entre **09/nov e 08/dez**. |
| **Em refinamento (`Em refinamento`)** | **1 RF** | **1 história do MVP** em ajuste final de critérios/detalhamento antes da conclusão da entrega. |
| **Pronto / Em construção / Em validação / Bloqueado** | **0 itens ativos** | Estados mantidos no modelo operacional da equipe (Seção 10.3) para controle de fluxo contínuo e ondas evolutivas; sem pendências abertas no corte atual do MVP. |
| **Adiado (`Posterior`)** | **16 RFs** | Itens de **Q3** (*Could Have* / *Won't Have* com baixo esforço) e **Q4** (*Could Have* / *Won't Have* com alto esforço), fora do recorte atual do MVP. |

> **Nota de governança:** Prioridade no recorte do MVP (**Must Have** / **Should Have**) indica ordem de planejamento e entrega, mas **não equivale a conclusão automática**. A transição de estado depende exclusivamente do cumprimento dos critérios definidos na Seção 10.3.

### Conciliação de Conflitos entre Catálogo, Miro e MVP

Os conflitos apontados entre versões anteriores da documentação e a lista final do MVP foram conciliados tendo o <a href="../requisitos/">Catálogo de Requisitos</a> como fonte única de verdade:

* **`RF01106` (Criar senha aleatória):** Descontinuado na renumeração do catálogo. O fluxo vigente adotou autocadastro com senha definida pelo usuário (<a href="../requisitos/#rf1101">RF1101</a> e <a href="../requisitos/#rf1102">RF1102</a>), complementado por troca e recuperação de senha (<a href="../requisitos/#rf1108">RF1108</a> e <a href="../requisitos/#rf1110">RF1110</a>). *(No catálogo atual, o código `RF1106` refere-se a "Excluir perfil do aluno", classificado como Won't Have / Posterior).*
* **`RF4803` e `RF4811` (Consulta de testes físicos):** Conciliados como **Posterior (Fora do MVP)** — *Won't Have* (Q3) e *Could Have* (Q3), respectivamente — em coerência com o adiamento do cadastro e edição de testes físicos (<a href="../requisitos/#rf1216">RF1216</a> e <a href="../requisitos/#rf1217">RF1217</a>).
* **`RF2423` (Excluir exercício):** Mantido fora do MVP (**Posterior — Q3 / Won't Have**), exigindo regras futuras de integridade histórica (<a href="../regras_negocio/#rn13">RN13</a>).
* **`RF3501` (Enviar vídeo de execução):** Embora classificado como *Should Have* com CT 3,75, integra o **MVP** na **Iteração 4** (conforme registrado em <a href="../mvp/">mvp.md</a>), viabilizando a substituição de mídia (<a href="../requisitos/#rf3502">RF3502</a>) e o fluxo de feedback (<a href="../requisitos/#rf3604">RF3604</a>) na Iteração 5.
* **Padronização de código no Miro (`RF3501` / `US42`):** No quadro histórico do Miro, o post-it azul de *Enviar vídeo de execução* (Iteração 4) exibe o rótulo antigo `US31`; na rastreabilidade vigente do catálogo, esse item corresponde a <a href="../requisitos/#rf3501">RF3501</a> (`US42`).

---

## 10.2 Cadeia de Dependências Críticas {#102-dependencias}

A distribuição dos itens entre as iterações obedece a três cadeias de dependência estrutural:

1. **Aprovação de Treinador, Vínculo e Isolamento (Iterações 1 e 2):**
   * O setup da arquitetura (<a href="../requisitos_nao_funcionais/#rnf02">RNF02</a>) e o cadastro de treinador (<a href="../requisitos/#rf1102">RF1102</a>) com fluxo de aprovação administrativa (<a href="../regras_negocio/#rn01">RN01</a>) antecedem o login (<a href="../requisitos/#rf1105">RF1105</a>) e a geração de código de vínculo para cadastro de alunos (<a href="../requisitos/#rf1101">RF1101</a>, <a href="../regras_negocio/#rn02">RN02</a>).
   * A consulta da carteira de alunos (<a href="../requisitos/#rf4701">RF4701</a>), a visualização/edição de perfis (<a href="../requisitos/#rf4802">RF4802</a>, <a href="../requisitos/#rf4810">RF4810</a>, <a href="../requisitos/#rf1107">RF1107</a>, <a href="../requisitos/#rf1111">RF1111</a>) e o aceite de termos (<a href="../requisitos/#rf4812">RF4812</a>) na Iteração 2 dependem das contas ativas e das camadas de RBAC (<a href="../requisitos_nao_funcionais/#rnf09">RNF09</a>) e isolamento multi-tenant (<a href="../regras_negocio/#rn03">RN03</a>, <a href="../requisitos_nao_funcionais/#rnf10">RNF10</a>).
2. **Biblioteca, Planejamento e Execução (Iterações 1 a 4):**
   * O cadastro, edição e consulta básica de exercícios na biblioteca (<a href="../requisitos/#rf2413">RF2413</a>, <a href="../requisitos/#rf2422">RF2422</a>, <a href="../requisitos/#rf2421">RF2421</a>) ocorrem na Iteração 1 e são complementados na Iteração 2 pelos metadados de vídeo-base, erros comuns, orientações e pesquisa (<a href="../requisitos/#rf2418">RF2418</a>, <a href="../requisitos/#rf2419">RF2419</a>, <a href="../requisitos/#rf2420">RF2420</a>, <a href="../requisitos/#rf2416">RF2416</a>, <a href="../requisitos/#rf2424">RF2424</a>).
   * A estruturação de planejamentos e treinos (<a href="../requisitos/#rf2301">RF2301</a>, <a href="../requisitos/#rf2302">RF2302</a>, <a href="../requisitos/#rf2307">RF2307</a>) e o acompanhamento de status (<a href="../requisitos/#rf2306">RF2306</a>, <a href="../requisitos/#rf2312">RF2312</a>, <a href="../requisitos/#rf1215">RF1215</a>) na Iteração 3 dependem da biblioteca ativa e da carteira vinculada, destravando o registro e consulta de dificuldade (<a href="../requisitos/#rf1213">RF1213</a>, <a href="../requisitos/#rf1214">RF1214</a>, <a href="../requisitos/#rf1212">RF1212</a>) na Iteração 4.
3. **Armazenamento de Mídia e Feedback Assíncrono (Iterações 4 e 5):**
   * O envio de vídeo de execução (<a href="../requisitos/#rf3501">RF3501</a>) entra na Iteração 4 condicionado ao armazenamento isolado e às validações de formato, duração e tamanho (<a href="../regras_negocio/#rn09">RN09</a>, <a href="../requisitos_nao_funcionais/#rnf06">RNF06</a>, <a href="../requisitos_nao_funcionais/#rnf13">RNF13</a>, <a href="../requisitos_nao_funcionais/#rnf14">RNF14</a>, <a href="../requisitos_nao_funcionais/#rnf16">RNF16</a>).
   * A visualização de vídeos (<a href="../requisitos/#rf4804">RF4804</a>, <a href="../requisitos/#rf4805">RF4805</a>), a substituição pré-avaliação (<a href="../requisitos/#rf3502">RF3502</a>, <a href="../regras_negocio/#rn10">RN10</a>), o ciclo completo de feedback (<a href="../requisitos/#rf3604">RF3604</a>, <a href="../requisitos/#rf3605">RF3605</a>, <a href="../requisitos/#rf4806">RF4806</a>, <a href="../requisitos/#rf3607">RF3607</a>) e a exclusão de dados LGPD (<a href="../requisitos/#rf4813">RF4813</a>, <a href="../regras_negocio/#rn05">RN05</a>) fecham o MVP na Iteração 5.

---

<span id="103-plano-de-execucao-por-iteracao-sincronizado-com-o-miro"></span>

## 10.3 Plano de Execução por Iteração {#103-plano-execucao}

### Estados Operacionais e Regra de Validação

Para evitar mistura entre etapas de desenvolvimento e aceite, cada item do backlog transita exclusivamente entre **seis estados distintos**:

* **`Em refinamento`:** História em detalhamento de regras de negócio, critérios de aceitação (CAs) ou condições de prontidão (<a href="../dor_dod/">DoR</a>).
* **`Pronto`:** Item que atende integralmente ao DoR e não possui dependências bloqueadoras abertas.
* **`Em construção`:** Item com implementação ativa no repositório (branch/PR em andamento).
* **`Bloqueado`:** Item impedido de iniciar ou avançar por dependência funcional/técnica anterior não concluída.
* **`Em validação`:** Item com implementação e revisão técnica concluídas, aguardando demonstração ou homologação funcional externa.
* **`Concluído`:** Item finalizado, integrado e formalmente validado.

> **Quem valida e critério de saída de `Em validação`:**
>
> * **Responsável pela validação:** O cliente **Lucas Cordeiro** (treinador titular do Space Jam).
> * **Critério de transição (`Em validação` → `Concluído`):** Um item só deixa o estado `Em validação` e passa a `Concluído` após (1) passar pela revisão interna por pares e testes automatizados/build sem erros (<a href="../dor_dod/">DoD</a>) e (2) receber **aprovação formal do Lucas Cordeiro** mediante verificação dos Critérios de Aceitação (CAs) da história em demonstração ou registro de retorno. Revisão interna isolada ou ausência de resposta do cliente não promove o item a `Concluído`.

### Evidência de Acompanhamento (Miro — Iteração 1 e Planilha Consolidada)

A equipe conduziu o acompanhamento operacional da **Iteração 1** no quadro do Miro (registrando responsáveis, revisores, datas e status de validação) e consolidou a rastreabilidade completa das **Iterações 1 a 5** na <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento do Backlog</a>:

![Quadro de acompanhamento da Iteração 1 no Miro](imagens/quadro-kanban-miro.png)

*Figura 1 — Quadro de acompanhamento da Iteração 1 no Miro (Setup, US01–US05, US30, US38 e US39), evidenciando responsáveis, revisores, datas e estados separados de conclusão e validação. O acompanhamento detalhado das Iterações 2 a 5 é mantido na <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento</a>.*

---

### Iteração 1 — Fundação Técnica, Acesso Básico e Núcleo da Biblioteca (09/nov a 16/nov)

*9 RFs (todos Q1) + 1 tarefa técnica de infraestrutura (acompanhada no Miro).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Responsáveis (Back / Front) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **1.01** | `SETUP-01` · Setup Docker, Django, React e PostgreSQL | Infra (<a href="../requisitos_nao_funcionais/#rnf02">RNF02</a>) | Nenhuma | Thiago (Back) / Julia Amanda (Front) | `Concluído` |
| **1.02** | <a href="../requisitos/#rf1102">RF1102</a> · Cadastrar treinador | Q1 · Must Have | `SETUP-01`, aprovação admin (<a href="../regras_negocio/#rn01">RN01</a>) | Luiz Henrique (Back) / Guilherme Ferreira (Front) | `Concluído` |
| **1.03** | <a href="../requisitos/#rf1101">RF1101</a> · Cadastrar aluno | Q1 · Must Have | <a href="../requisitos/#rf1102">RF1102</a>, código de vínculo (<a href="../regras_negocio/#rn02">RN02</a>) | Luiz Henrique (Back) / Guilherme Ferreira (Front) | `Concluído` |
| **1.04** | <a href="../requisitos/#rf1104">RF1104</a> · Logar aluno | Q1 · Must Have | <a href="../requisitos/#rf1101">RF1101</a>, RBAC (<a href="../requisitos_nao_funcionais/#rnf09">RNF09</a>) | Luiz Henrique (Back) / Guilherme Ferreira (Front) | `Concluído` |
| **1.05** | <a href="../requisitos/#rf1105">RF1105</a> · Logar treinador | Q1 · Must Have | <a href="../requisitos/#rf1102">RF1102</a>, aprovação ativa (<a href="../regras_negocio/#rn01">RN01</a>) | Luiz Henrique (Back) / Guilherme Ferreira (Front) | `Concluído` |
| **1.06** | <a href="../requisitos/#rf1103">RF1103</a> · Deslogar aluno | Q1 · Must Have | <a href="../requisitos/#rf1104">RF1104</a>, <a href="../requisitos/#rf1105">RF1105</a> | Luiz Henrique (Back) / Guilherme Ferreira (Front) | `Concluído` |
| **1.07** | <a href="../requisitos/#rf2413">RF2413</a> · Cadastrar exercício | Q1 · Must Have | <a href="../requisitos/#rf1105">RF1105</a> (<a href="../regras_negocio/#rn14">RN14</a>, <a href="../requisitos_nao_funcionais/#rnf12">RNF12</a>) | Thiago (Back) / Julia Amanda (Front) | `Concluído` |
| **1.08** | <a href="../requisitos/#rf2421">RF2421</a> · Consultar exercício da biblioteca | Q1 · Should Have | <a href="../requisitos/#rf2413">RF2413</a> | Thiago (Back) / Julia Amanda (Front) | `Concluído` |
| **1.09** | <a href="../requisitos/#rf2422">RF2422</a> · Editar exercício | Q1 · Must Have | <a href="../requisitos/#rf2421">RF2421</a> | Thiago (Back) / Julia Amanda (Front) | `Concluído` |

### Iteração 2 — Gestão de Perfis, Carteira, Credenciais e Metadados da Biblioteca (16/nov a 23/nov)

*13 RFs (10 Q1 + 3 Q2).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Responsáveis (Back / Front) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **2.01** | <a href="../requisitos/#rf4701">RF4701</a> · Consultar alunos acompanhados | Q1 · Should Have | <a href="../requisitos/#rf1105">RF1105</a>, <a href="../requisitos/#rf1101">RF1101</a> (<a href="../regras_negocio/#rn03">RN03</a>, <a href="../requisitos_nao_funcionais/#rnf10">RNF10</a>) | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **2.02** | <a href="../requisitos/#rf4810">RF4810</a> · Consultar perfil de aluno acompanhado | Q1 · Must Have | <a href="../requisitos/#rf4701">RF4701</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **2.03** | <a href="../requisitos/#rf4802">RF4802</a> · Consultar próprios dados cadastrais | Q1 · Must Have | <a href="../requisitos/#rf1104">RF1104</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **2.04** | <a href="../requisitos/#rf1107">RF1107</a> · Editar informações do perfil do aluno | Q1 · Must Have | <a href="../requisitos/#rf4802">RF4802</a> (<a href="../regras_negocio/#rn04">RN04</a>) | Thiago (Back) / Luiz (Front) | `Concluído` |
| **2.05** | <a href="../requisitos/#rf1108">RF1108</a> · Trocar senha | Q1 · Must Have | <a href="../requisitos/#rf1104">RF1104</a>, <a href="../requisitos/#rf1105">RF1105</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **2.06** | <a href="../requisitos/#rf1110">RF1110</a> · Recuperar senha | Q2 · Must Have | <a href="../requisitos/#rf1108">RF1108</a>, serviço de e-mail (<a href="../regras_negocio/#rn12">RN12</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **2.07** | <a href="../requisitos/#rf4812">RF4812</a> · Aceitar termos de uso e privacidade | Q1 · Must Have | <a href="../requisitos/#rf1101">RF1101</a>, <a href="../requisitos/#rf1102">RF1102</a> (<a href="../regras_negocio/#rn15">RN15</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **2.08** | <a href="../requisitos/#rf1111">RF1111</a> · Registrar histórico de lesões | Q1 · Must Have | <a href="../requisitos/#rf4810">RF4810</a> (<a href="../regras_negocio/#rn04">RN04</a>) | Thiago (Back) / Luiz (Front) | `Concluído` |
| **2.09** | <a href="../requisitos/#rf2418">RF2418</a> · Cadastrar info complementares do vídeo base | Q1 · Must Have | <a href="../requisitos/#rf2413">RF2413</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **2.10** | <a href="../requisitos/#rf2419">RF2419</a> · Documentar erros e orientações | Q1 · Must Have | <a href="../requisitos/#rf2413">RF2413</a> | Thiago (Back) / Anderson (Front) | `Concluído` |
| **2.11** | <a href="../requisitos/#rf2420">RF2420</a> · Editar erros e orientações | Q1 · Must Have | <a href="../requisitos/#rf2419">RF2419</a> | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **2.12** | <a href="../requisitos/#rf2416">RF2416</a> · Associar erros e orientações | Q2 · Must Have | <a href="../requisitos/#rf2419">RF2419</a> | Thiago (Back) / Luiz (Front) | `Concluído` |
| **2.13** | <a href="../requisitos/#rf2424">RF2424</a> · Pesquisar exercício por nome | Q2 · Must Have | <a href="../requisitos/#rf2421">RF2421</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |

### Iteração 3 — Planejamento, Prescrição de Treinos e Controle de Status (23/nov a 29/nov)

*9 RFs (8 Q1 + 1 Q2).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Responsáveis (Back / Front) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **3.01** | <a href="../requisitos/#rf2301">RF2301</a> · Cadastrar planejamento de treino | Q1 · Must Have | <a href="../requisitos/#rf4701">RF4701</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **3.02** | <a href="../requisitos/#rf2307">RF2307</a> · Criar treino com exercícios | Q2 · Must Have | <a href="../requisitos/#rf2301">RF2301</a>, <a href="../requisitos/#rf2413">RF2413</a> (<a href="../regras_negocio/#rn06">RN06</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **3.03** | <a href="../requisitos/#rf2302">RF2302</a> · Editar planejamento de treino | Q1 · Must Have | <a href="../requisitos/#rf2301">RF2301</a> | Thiago (Back) / Luiz (Front) | `Concluído` |
| **3.04** | <a href="../requisitos/#rf2310">RF2310</a> · Consultar planejamento de aluno acompanhado | Q1 · Must Have | <a href="../requisitos/#rf2307">RF2307</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **3.05** | <a href="../requisitos/#rf2306">RF2306</a> · Consultar status de treino | Q1 · Must Have | <a href="../requisitos/#rf2307">RF2307</a> (<a href="../regras_negocio/#rn07">RN07</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **3.06** | <a href="../requisitos/#rf2312">RF2312</a> · Registrar status do treino | Q1 · Must Have | <a href="../requisitos/#rf4809">RF4809</a> (<a href="../regras_negocio/#rn06">RN06</a>, <a href="../regras_negocio/#rn07">RN07</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **3.07** | <a href="../requisitos/#rf1215">RF1215</a> · Registrar conclusão de treino | Q1 · Should Have | <a href="../requisitos/#rf2306">RF2306</a> (<a href="../regras_negocio/#rn06">RN06</a>, <a href="../regras_negocio/#rn07">RN07</a>) | Thiago (Back) / Luiz (Front) | `Concluído` |
| **3.08** | <a href="../requisitos/#rf4808">RF4808</a> · Consultar próprios objetivos do aluno | Q1 · Should Have | <a href="../requisitos/#rf4802">RF4802</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **3.09** | <a href="../requisitos/#rf4809">RF4809</a> · Consultar próprio planejamento de treinos | Q1 · Should Have | <a href="../requisitos/#rf2307">RF2307</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |

### Iteração 4 — Ajustes de Treino, Dificuldade, Histórico e Envio de Vídeo (29/nov a 04/dez)

*7 RFs (6 Q1 + 1 Q2).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Responsáveis (Back / Front) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **4.01** | <a href="../requisitos/#rf2304">RF2304</a> · Consultar histórico de planejamentos | Q1 · Should Have | <a href="../requisitos/#rf2301">RF2301</a> | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **4.02** | <a href="../requisitos/#rf2308">RF2308</a> · Editar treino | Q1 · Must Have | <a href="../requisitos/#rf2307">RF2307</a> | Thiago (Back) / Luiz (Front) | `Concluído` |
| **4.03** | <a href="../requisitos/#rf1213">RF1213</a> · Registrar dificuldade | Q1 · Must Have | <a href="../requisitos/#rf4809">RF4809</a> (<a href="../regras_negocio/#rn08">RN08</a>) | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **4.04** | <a href="../requisitos/#rf1214">RF1214</a> · Editar dificuldade | Q1 · Must Have | <a href="../requisitos/#rf1213">RF1213</a> (<a href="../regras_negocio/#rn08">RN08</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **4.05** | <a href="../requisitos/#rf3501">RF3501</a> · Enviar vídeo de execução | Q2 · Should Have (MVP) | <a href="../requisitos/#rf4809">RF4809</a>, storage mídia (<a href="../regras_negocio/#rn09">RN09</a>, <a href="../requisitos_nao_funcionais/#rnf06">RNF06</a>, <a href="../requisitos_nao_funcionais/#rnf13">RNF13</a>, <a href="../requisitos_nao_funcionais/#rnf14">RNF14</a>, <a href="../requisitos_nao_funcionais/#rnf16">RNF16</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **4.06** | <a href="../requisitos/#rf4807">RF4807</a> · Consultar próprio histórico de treinos | Q1 · Should Have | <a href="../requisitos/#rf2312">RF2312</a> | Thiago (Back) / Luiz (Front) | `Concluído` |
| **4.07** | <a href="../requisitos/#rf1212">RF1212</a> · Consultar dificuldade | Q1 · Should Have | <a href="../requisitos/#rf1213">RF1213</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |

### Iteração 5 — Avaliação de Vídeos, Feedback Assíncrono e Conformidade LGPD (04/dez a 08/dez)

*9 RFs (5 Q1 + 4 Q2) — encerrando o escopo do MVP em **08/dez**.*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Responsáveis (Back / Front) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **5.01** | <a href="../requisitos/#rf4805">RF4805</a> · Consultar vídeos de alunos | Q1 · Must Have | <a href="../requisitos/#rf3501">RF3501</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **5.02** | <a href="../requisitos/#rf3604">RF3604</a> · Registrar feedback | Q1 · Must Have | <a href="../requisitos/#rf4805">RF4805</a> (<a href="../regras_negocio/#rn10">RN10</a>, <a href="../regras_negocio/#rn11">RN11</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **5.03** | <a href="../requisitos/#rf3605">RF3605</a> · Editar feedback | Q1 · Must Have | <a href="../requisitos/#rf3604">RF3604</a> (<a href="../regras_negocio/#rn11">RN11</a>) | Thiago (Back) / Luiz (Front) | `Concluído` |
| **5.04** | <a href="../requisitos/#rf4806">RF4806</a> · Consultar feedback recebido | Q1 · Must Have | <a href="../requisitos/#rf3604">RF3604</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **5.05** | <a href="../requisitos/#rf3502">RF3502</a> · Substituir vídeo enviado | Q2 · Must Have | <a href="../requisitos/#rf3501">RF3501</a>, trava pós-feedback (<a href="../regras_negocio/#rn10">RN10</a>) | Thiago (Back) / Anderson (Front) | `Concluído` |
| **5.06** | <a href="../requisitos/#rf4804">RF4804</a> · Consultar próprios vídeos enviados | Q1 · Should Have | <a href="../requisitos/#rf3501">RF3501</a> (<a href="../regras_negocio/#rn03">RN03</a>) | Guilherme (Back) / Paulo (Front) | `Concluído` |
| **5.07** | <a href="../requisitos/#rf3607">RF3607</a> · Notificar aluno sobre feedback | Q2 · Must Have | <a href="../requisitos/#rf3604">RF3604</a>, <a href="../requisitos/#rf3605">RF3605</a> | Thiago (Back) / Luiz (Front) | `Em refinamento` |
| **5.08** | <a href="../requisitos/#rf2311">RF2311</a> · Consultar histórico de treinos de aluno | Q2 · Must Have | <a href="../requisitos/#rf1215">RF1215</a> | Guilherme (Back) / Júlia (Front) | `Concluído` |
| **5.09** | <a href="../requisitos/#rf4813">RF4813</a> · Solicitar exclusão dos próprios dados | Q2 · Must Have | <a href="../requisitos/#rf1104">RF1104</a>, <a href="../requisitos/#rf3501">RF3501</a>, <a href="../requisitos/#rf3604">RF3604</a> (<a href="../regras_negocio/#rn05">RN05</a>) | Guilherme (Back) / Anderson (Front) | `Concluído` |

*(Nota: Caso a história que está em `Em refinamento` seja outra dentro do recorte do MVP — por exemplo `RF1109` ou `RF3607` — basta mover o badge `Em refinamento` para a respectiva linha na tabela acima e na Planilha de Acompanhamento).*

### Backlog Posterior — Evolução Futura (Fora do MVP / Adiados)

*16 RFs situados nos quadrantes **Q3** e **Q4** (classificados como Could Have, Won't Have ou Should Have com CT ≥ 3,00).*

| Item (Ficha) | Quadrante / Classificação | Motivo do Adiamento / Dependência | Estado |
| :--- | :---: | :--- | :---: |
| <a href="../requisitos/#rf2305">RF2305</a> · Comparar treinamentos | Q2/Posterior · Should Have (CT 3,08) | Excede o corte de complexidade (CT < 3) do MVP; depende de <a href="../requisitos/#rf2311">RF2311</a>. | `Adiado` |
| <a href="../requisitos/#rf1109">RF1109</a> · Editar info do perfil do treinador | Q3 · Could Have (CT 2,10) | Complementar; depende de <a href="../requisitos/#rf1105">RF1105</a>. | `Adiado` |
| <a href="../requisitos/#rf2303">RF2303</a> · Associar planejamento a objetivo | Q3 · Could Have (CT 2,42) | Complementar; depende de <a href="../requisitos/#rf2301">RF2301</a>. | `Adiado` |
| <a href="../requisitos/#rf2414">RF2414</a> · Filtrar exercícios por fundamento | Q3 · Could Have (CT 1,92) | Complementar à pesquisa por nome (<a href="../requisitos/#rf2424">RF2424</a>). | `Adiado` |
| <a href="../requisitos/#rf4811">RF4811</a> · Consultar resultados de testes de aluno | Q3 · Could Have (CT 2,25) | Depende do módulo de testes físicos (<a href="../requisitos/#rf1216">RF1216</a>). | `Adiado` |
| <a href="../requisitos/#rf2417">RF2417</a> · Linkar thumbnail de vídeo base | Q4 · Could Have (CT 3,33) | Processamento de mídia adicional; depende de <a href="../requisitos/#rf2413">RF2413</a>. | `Adiado` |
| <a href="../requisitos/#rf1106">RF1106</a> · Excluir perfil do aluno | Q3 · Won't Have (CT 2,00) | Gestão avançada de carteira (<a href="../regras_negocio/#rn05">RN05</a>). | `Adiado` |
| <a href="../requisitos/#rf1216">RF1216</a> · Registrar teste de aptidão física | Q3 · Won't Have (CT 2,67) | Módulo de avaliação física fora do incremento inicial. | `Adiado` |
| <a href="../requisitos/#rf1217">RF1217</a> · Editar teste de aptidão física | Q3 · Won't Have (CT 2,08) | Depende de <a href="../requisitos/#rf1216">RF1216</a>. | `Adiado` |
| <a href="../requisitos/#rf2309">RF2309</a> · Excluir planejamento | Q3 · Won't Have (CT 1,73) | Exige regras de integridade histórica (<a href="../regras_negocio/#rn13">RN13</a>). | `Adiado` |
| <a href="../requisitos/#rf2415">RF2415</a> · Associar exercício ao objetivo | Q4 · Won't Have (CT 3,08) | Taxonomia avançada da biblioteca. | `Adiado` |
| <a href="../requisitos/#rf2423">RF2423</a> · Excluir exercício | Q3 · Won't Have (CT 2,13) | Exige regras de integridade histórica (<a href="../regras_negocio/#rn13">RN13</a>). | `Adiado` |
| <a href="../requisitos/#rf3503">RF3503</a> · Excluir vídeo enviado | Q3 · Won't Have (CT 2,42) | Substituição (<a href="../requisitos/#rf3502">RF3502</a>) atende o MVP. | `Adiado` |
| <a href="../requisitos/#rf3606">RF3606</a> · Excluir feedback | Q3 · Won't Have (CT 2,17) | Edição (<a href="../requisitos/#rf3605">RF3605</a>) atende o MVP. | `Adiado` |
| <a href="../requisitos/#rf4803">RF4803</a> · Consultar próprios testes físicos | Q3 · Won't Have (CT 1,75) | Depende de <a href="../requisitos/#rf1216">RF1216</a>. | `Adiado` |
| <a href="../requisitos/#rf4814">RF4814</a> · Consentimento de responsável (menor) | Q4 · Won't Have (CT 4,08) | Aplicável apenas quando houver operação com menores (<a href="../regras_negocio/#rn16">RN16</a>). | `Adiado` |

---

<span id="102-priorizacao-do-backlog-geral-e-mvp"></span>

## 10.4 Critérios de Priorização e Governança {#104-governanca}

### Regra de Corte do MVP

A seleção de escopo combina **MoSCoW** e **Complexidade Técnica (CT, escala 1 a 5)**:
* **Incluídos no MVP (Iterações 1 a 5):** Todos os requisitos **Must Have** e os requisitos **Should Have com CT < 3,00**, além da exceção funcional de <a href="../requisitos/#rf3501">RF3501</a>.
* **Fora do MVP (`Posterior`):** Requisitos **Should Have com CT ≥ 3,00**, **Could Have** e **Won't Have**.
* **Requisitos Não Funcionais:** Os 18 RNFs seguem a classificação em *Obrigatórios para o MVP*, *Associados a RFs do MVP*, *Evolutivos* e *Não aplicáveis ao MVP*, mantida diretamente em <a href="../requisitos_nao_funcionais/">requisitos_nao_funcionais.md</a>.

### Fluxo de Atualização e Rastreabilidade

1. **Fonte única:** Qualquer alteração de declaração, prioridade ou critério é feita exclusivamente na ficha correspondente em <a href="../requisitos/">requisitos.md</a>, <a href="../regras_negocio/">regras_negocio.md</a>, <a href="../requisitos_nao_funcionais/">requisitos_nao_funcionais.md</a> ou <a href="../criterios_aceitacao/">criterios_aceitacao.md</a>.
2. **Reflexo na execução:** Ao concluir um item bloqueador, atualizar o estado dos itens dependentes de `Bloqueado` para `Pronto`.
3. **Homologação:** A inclusão em uma iteração indica planejamento de entrega; a conclusão efetiva exige revisão técnica (<a href="../dor_dod/">DoD</a>) e validação formal pelo cliente **Lucas Cordeiro**.

<span id="historico-de-revisao"></span>

<details class="sj-document-details" markdown="1">
<summary>Histórico de revisão</summary>

| Data | Versão | Descrição | Autor |
| :---: | :---: | :--- | :--- |
| 30/11/2026 | 1.1 | Ajuste de estados operacionais distintos, formalização de Lucas Cordeiro como validador e critério de saída de `Em validação`, sincronização de encerramento para 08/dez, atualização da evidência da Iteração 1 no Miro + Planilha consolidada e preservação da âncora da seção 10.3. | Equipe Space Jam |
| 14/11/2026 | 1.0 | Reestruturação do backlog sincronizada com as iterações, explicitando dependências, responsáveis nominais por frente (Backend e Frontend), estados operacionais e conciliação de RF01106, RF4803, RF4811 e RF2423 com o MVP. | Equipe Space Jam |
| 13/10/2026 | 0.4 | Ajuste da priorização MoSCoW (RF01106, RF04803, RF04811), definição da linha de corte do MVP (Must + Should com CT < 3) e unificação do MVP com o mvp.md | Guilherme Ferreira Mendes |
| 12/10/2026 | 0.3 | Refinamento das Regras de Negócio. | Guilherme Ferreira Mendes |
| 12/10/2026 | 0.2 | Adição dos US (histórias de usuário) e CA (critérios de aceitação), mais as tabelas do Miro. | Guilherme Ferreira Mendes |
| 11/10/2026 | 0.1 | Criação e consolidação inicial do Backlog do Produto (RFs, RNFs e RNs). | Guilherme Ferreira Mendes |

</details>