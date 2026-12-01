<span id="10-backlog"></span>

# Backlog e Organização da Execução

Este documento organiza a **sequência de execução por iteração, dependências, responsáveis e estados** do trabalho da equipe entre **09/nov e 08/dez/2026** (sincronizado com os **4 ciclos C8 a C11** do [Cronograma RAD](cronograma.md)), articulando o quadro visual da **Iteração 1** no <a href="https://miro.com/app/board/uXjVHrFoSVo=/" target="_blank" rel="noopener">Miro</a>, a <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento de USs</a> (que consolida o andamento das **Iterações 1 a 4**) e o registro único da especificação:

[Catálogo de RFs e USs](requisitos.md) · [Recorte do MVP](requisitos.md#indice-mvp) · [Cronograma RAD](cronograma.md) · [Catálogo de RNFs](requisitos_nao_funcionais.md) · [Regras de Negócio](regras_negocio.md) · [Critérios de Aceitação](criterios_aceitacao.md) · [DoR e DoD](dor_dod.md)

---

## 10.1 Artefatos de Acompanhamento e Visão Geral de Prontidão

Os **65 requisitos funcionais** do catálogo ([US01](criterios_aceitacao.md#ca-us01) a [US65](criterios_aceitacao.md#ca-us65)) e a tarefa estrutural de ambiente estão distribuídos em **4 iterações de entrega do MVP** (**09/nov a 08/dez/2026**) mais o **backlog posterior** de evolução, com a equipe organizada em **três duplas mistas** — **Guilherme e Luiz**, **Júlia e Thiago**, e **Paulo e Anderson** — nas quais **Guilherme, Thiago e Paulo** atuaram como responsáveis pelo **Backend** e **Luiz, Júlia e Anderson** pelo **Frontend**:

| Situação no Backlog | Quantidade | Enquadramento |
| :--- | :---: | :--- |
| **Concluído e validado (`Concluído`)** | **20 RFs + `SETUP-01`** | Itens das **Iterações 1 e 2** completamente implementados, revisados internamente e validados com o cliente **Lucas Cordeiro** (8 RFs + `SETUP-01` da Iteração 1 e 12 RFs da Iteração 2). |
| **Em validação (`Em validação`)** | **28 RFs** | Itens das **Iterações 3 e 4** (14 RFs em cada iteração) implementados pela equipe e atualmente aguardando validação final do cliente **Lucas Cordeiro** na <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento de USs</a>. |
| **Em refinamento (`Em refinamento`)** | **1 RF** | [RF4812 · Aceitar termos de uso e privacidade](requisitos.md#rf4812) ([US63](criterios_aceitacao.md#ca-us63)), pendente de fechamento final da definição para menores de idade ([RN16](regras_negocio.md#rn16) / [RN25](regras_negocio.md#rn25)). |
| **Adiado (`Posterior`)** | **16 RFs** | Itens de **Q3** (*Could Have* / *Won't Have* com baixo esforço), **Q4** (*Could Have* / *Won't Have* com alto esforço) e [RF2305](requisitos.md#rf2305) (*Should Have* com $\text{CT} \ge 3{,}00$), fora do recorte atual do MVP. |

> **Nota sobre o escopo do MVP (`49 RFs`) e a evolução em relação ao cronograma inicial:** A previsão inicial do [Cronograma RAD](cronograma.md) estimava 46 RFs no MVP; após a incorporação de [RF3608](requisitos.md#rf3608), [RF3609](requisitos.md#rf3609) e [RF3610](requisitos.md#rf3610) (*Must Have* de feedback do aluno), o recorte consolidado do MVP totaliza **49 RFs** (**40 de Q1** + **9 de Q2**), reorganizados em **4 iterações** com encerramento em **08/12/2026**. Como a construção das 4 iterações já foi concluída, não há itens em `A fazer`, `Em andamento` ou `Bloqueado` no recorte ativo — os 6 estados do fluxo operacional permanecem vigentes para o encerramento da validação das Iterações 3 e 4, o refinamento de `RF4812` e as ondas evolutivas.

### Conciliação de Conflitos entre Catálogo, Miro e MVP

Os conflitos apontados entre versões anteriores da documentação e a lista final do MVP foram conciliados tendo o [Catálogo de requisitos](requisitos.md) como fonte única de verdade:

* **`RF3608`, `RF3609` e `RF3610` (Feedback do aluno — [US49](criterios_aceitacao.md#ca-us49) a [US51](criterios_aceitacao.md#ca-us51)):** Incorporados ao catálogo (`OE3 - CP6`) como *Must Have* ($\text{VB} = 5$) no **Quadrante Q1** ($\text{CT} = 2{,}37$, $2{,}00$ e $1{,}60$, respectivamente) e alocados nas **Iterações 3 e 4** (`C10` e `C11`) do MVP, elevando o recorte consolidado de 46 para **49 RFs**. Permitem que o atleta registre e edite relatos textuais sobre os exercícios enquanto o treino não estiver concluído ([RN17](regras_negocio.md#rn17)–[RN21](regras_negocio.md#rn21)) e que o treinador os consulte em modo somente leitura.
* **`RF01106` (Criar senha aleatória):** Descontinuado na renumeração do catálogo. O fluxo vigente adotou autocadastro com senha definida pelo usuário ([RF1101](requisitos.md#rf1101) e [RF1102](requisitos.md#rf1102), conforme [RN24](regras_negocio.md#rn24) e [RN25](regras_negocio.md#rn25)), complementado por troca e recuperação de senha ([RF1108](requisitos.md#rf1108) e [RF1110](requisitos.md#rf1110)). *(No catálogo atual, [RF1106](requisitos.md#rf1106) refere-se a "Excluir perfil do aluno", classificado como Won't Have / Posterior).*
* **`RF4803` e `RF4811` (Consulta de testes físicos):** Conciliados como **Posterior (Fora do MVP)** — *Won't Have* (Q3) e *Could Have* (Q3), respectivamente — em coerência com o adiamento do cadastro e edição de testes físicos ([RF1216](requisitos.md#rf1216) e [RF1217](requisitos.md#rf1217)), acordado formalmente com o cliente **Lucas Cordeiro** em **30/11/2026** (ver [mvp.md §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)).
* **`RF2423` (Excluir exercício):** Mantido fora do MVP (**Posterior — Q3 / Won't Have**), exigindo regras futuras de integridade histórica ([RN13](regras_negocio.md#rn13)).
* **`RF3501` (Enviar vídeo de execução):** Embora classificado como *Should Have* com CT 3,75, integra o [Recorte do MVP](requisitos.md#indice-mvp) na **Iteração 4** (`Ciclo C11`), viabilizando a substituição de mídia ([RF3502](requisitos.md#rf3502)) e o fluxo de feedback ([RF3604](requisitos.md#rf3604)).
* **Padronização de código no Miro (`RF3501` / `US42` e numeração `US01`–`US65`):** No quadro de iterações do Miro, o post-it azul de *Enviar vídeo de execução* exibe o rótulo histórico `US31`; na rastreabilidade vigente do catálogo e na planilha de acompanhamento, esse item corresponde a [RF3501](requisitos.md#rf3501) ([US42](criterios_aceitacao.md#ca-us42)), e as histórias subsequentes de CP7 e CP8 foram renumeradas de [US52](criterios_aceitacao.md#ca-us52) a [US65](criterios_aceitacao.md#ca-us65) após a inclusão de `US49`–`US51`.

---

## 10.2 Cadeia de Dependências Críticas

A distribuição dos itens entre as **4 iterações** obedece a três cadeias de dependência estrutural:

1. **Treinador Único, Vínculo e Isolamento (Iterações 1 e 2):**
   * O setup da arquitetura ([RNF02](requisitos_nao_funcionais.md#rnf02)) e o cadastro do treinador único mediante código de ativação definido na implantação ([RF1102](requisitos.md#rf1102), [RN01](regras_negocio.md#rn01), [RN24](regras_negocio.md#rn24), [RN25](regras_negocio.md#rn25)) antecedem o login ([RF1105](requisitos.md#rf1105)) e a geração automática do código de vínculo do treinador para o cadastro de alunos, incluindo a declaração de entrega do Termo de Consentimento do responsável no caso de menores de 18 anos ([RF1101](requisitos.md#rf1101), [RN02](regras_negocio.md#rn02), [RN16](regras_negocio.md#rn16)).
   * A consulta da carteira de alunos ([RF4701](requisitos.md#rf4701)), a visualização/edição de perfis ([RF4802](requisitos.md#rf4802), [RF4810](requisitos.md#rf4810), [RF1107](requisitos.md#rf1107), [RF1111](requisitos.md#rf1111)) e o aceite auditável de termos ([RF4812](requisitos.md#rf4812), [RN15](regras_negocio.md#rn15), [RNF16](requisitos_nao_funcionais.md#rnf16)) na Iteração 2 dependem das contas ativas e das camadas de RBAC ([RNF08](requisitos_nao_funcionais.md#rnf08)) e isolamento multi-inquilino ([RN03](regras_negocio.md#rn03), [RNF09](requisitos_nao_funcionais.md#rnf09)).
2. **Biblioteca, Planejamento e Execução (Iterações 1 a 4):**
   * O cadastro, consulta e edição básica de exercícios na biblioteca ([RF2413](requisitos.md#rf2413), [RF2421](requisitos.md#rf2421), [RF2422](requisitos.md#rf2422), [RN22](regras_negocio.md#rn22), [RNF11](requisitos_nao_funcionais.md#rnf11)) ocorrem na Iteração 1 e são complementados na Iteração 2 pelos metadados de vídeo-base, erros comuns, orientações e pesquisa ([RF2418](requisitos.md#rf2418), [RF2419](requisitos.md#rf2419), [RF2420](requisitos.md#rf2420), [RF2416](requisitos.md#rf2416), [RF2424](requisitos.md#rf2424)).
   * A estruturação de planejamentos e treinos com preservação da versão prescrita ([RF2301](requisitos.md#rf2301), [RF2302](requisitos.md#rf2302), [RF2307](requisitos.md#rf2307), [RN06](regras_negocio.md#rn06), [RN23](regras_negocio.md#rn23)), o acompanhamento de status ([RF2306](requisitos.md#rf2306), [RF2312](requisitos.md#rf2312), [RF1215](requisitos.md#rf1215), [RN07](regras_negocio.md#rn07)), o histórico de planejamentos/treinos e a edição de treino ([RF2304](requisitos.md#rf2304), [RF2308](requisitos.md#rf2308), [RF4807](requisitos.md#rf4807)) ocorrem na Iteração 3, destravando o ciclo de dificuldade, mídia e feedback na Iteração 4.
3. **Dificuldade, Armazenamento de Mídia, Feedback Bidirecional e LGPD (Iterações 3 e 4 · Ciclos C10 e C11):**
   * O registro/edição de feedback textual pelo aluno ([RF3608](requisitos.md#rf3608), [RF3609](requisitos.md#rf3609), [RN17](regras_negocio.md#rn17)–[RN21](regras_negocio.md#rn21)) inicia-se na Iteração 3 e integra-se na Iteração 4 com o registro/consulta de dificuldade ([RF1213](requisitos.md#rf1213), [RF1214](requisitos.md#rf1214), [RF1212](requisitos.md#rf1212), [RN08](regras_negocio.md#rn08)), o envio e substituição de vídeo de execução ([RF3501](requisitos.md#rf3501), [RF3502](requisitos.md#rf3502), [RN09](regras_negocio.md#rn09), [RN10](regras_negocio.md#rn10), [RNF06](requisitos_nao_funcionais.md#rnf06), [RNF12](requisitos_nao_funcionais.md#rnf12), [RNF13](requisitos_nao_funcionais.md#rnf13), [RNF15](requisitos_nao_funcionais.md#rnf15)), a visualização de vídeos ([RF4804](requisitos.md#rf4804), [RF4805](requisitos.md#rf4805)), o ciclo completo de feedback do treinador ([RF3604](requisitos.md#rf3604), [RF3605](requisitos.md#rf3605), [RF4806](requisitos.md#rf4806), [RF3607](requisitos.md#rf3607), [RN11](regras_negocio.md#rn11)), a consulta somente leitura do feedback do aluno ([RF3610](requisitos.md#rf3610)) e a exclusão de dados LGPD ([RF4813](requisitos.md#rf4813), [RN05](regras_negocio.md#rn05), [RNF05](requisitos_nao_funcionais.md#rnf05)), encerrando a homologação do MVP até **08/dez/2026**.

---

<span id="103-plano-execucao"></span>

## 10.3 Plano de Execução por Iteração (Sincronizado com Cronograma, Miro e Planilha)

O acompanhamento operacional distingue explicitamente os **6 estados do fluxo da equipe**, sem mesclar etapas de implementação com aceite do cliente: **`Em refinamento`**, **`A fazer`** *(Pronto)*, **`Em andamento`** *(Em construção)*, **`Em validação`**, **`Bloqueado`** e **`Concluído`** *(Validado)*.

* **Quadro da Iteração 1 no Miro:** O quadro abaixo registra o acompanhamento inicial da **Iteração 1** (Ciclo C8 — 09/nov a 15/nov), já integralmente concluída e validada:

![Quadro de acompanhamento da Iteração 1 no Miro](imagens/quadro-kanban-miro.png)

* **Planilha Consolidada (Iterações 1 a 4):** A <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento de USs</a> centraliza o controle das **4 iterações** até o fechamento do MVP em **08/dez/2026**, registrando **20 RFs + `SETUP-01` `Concluído`** (Iterações 1 e 2 validadas), **28 RFs `Em validação`** (Iterações 3 e 4 aguardando aceite do cliente **Lucas Cordeiro**) e **1 RF `Em refinamento`** (`RF4812`).

### Iteração 1 — Ciclo C8: Fundação Técnica, Acesso Básico e Núcleo da Biblioteca (09/nov a 15/nov)

*8 RFs (todos Q1) + 1 tarefa técnica de infraestrutura — Disponibilização da base de acesso e biblioteca inicial (validada com o cliente).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Dupla Responsável (Front + Back) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **1.01** | `SETUP-01` · Setup Docker, Django, React e PostgreSQL | Infra ([RNF02](requisitos_nao_funcionais.md#rnf02)) | Nenhuma | Guilherme e Luiz | `Concluído` |
| **1.02** | [RF1102 · Cadastrar treinador](requisitos.md#rf1102) | Q1 · Must Have | `SETUP-01`, código de ativação ([RN01](regras_negocio.md#rn01), [RN25](regras_negocio.md#rn25)) | Guilherme e Luiz | `Concluído` |
| **1.03** | [RF1101 · Cadastrar aluno](requisitos.md#rf1101) | Q1 · Must Have | [RF1102](requisitos.md#rf1102), código de vínculo ([RN02](regras_negocio.md#rn02), [RN16](regras_negocio.md#rn16), [RN25](regras_negocio.md#rn25)) | Júlia e Thiago | `Concluído` |
| **1.04** | [RF1104 · Logar aluno](requisitos.md#rf1104) | Q1 · Must Have | [RF1101](requisitos.md#rf1101), RBAC ([RN24](regras_negocio.md#rn24), [RNF08](requisitos_nao_funcionais.md#rnf08)) | Paulo e Anderson | `Concluído` |
| **1.05** | [RF1105 · Logar treinador](requisitos.md#rf1105) | Q1 · Must Have | [RF1102](requisitos.md#rf1102) ([RN01](regras_negocio.md#rn01), [RN24](regras_negocio.md#rn24), [RNF08](requisitos_nao_funcionais.md#rnf08)) | Guilherme e Luiz | `Concluído` |
| **1.06** | [RF1103 · Deslogar aluno](requisitos.md#rf1103) | Q1 · Must Have | [RF1104](requisitos.md#rf1104), [RF1105](requisitos.md#rf1105) ([RNF08](requisitos_nao_funcionais.md#rnf08)) | Júlia e Thiago | `Concluído` |
| **1.07** | [RF2413 · Cadastrar exercício](requisitos.md#rf2413) | Q1 · Must Have | [RF1105](requisitos.md#rf1105) ([RN14](regras_negocio.md#rn14), [RN22](regras_negocio.md#rn22), [RNF11](requisitos_nao_funcionais.md#rnf11)) | Paulo e Anderson | `Concluído` |
| **1.08** | [RF2421 · Consultar exercício da biblioteca](requisitos.md#rf2421) | Q1 · Should Have | [RF2413](requisitos.md#rf2413) ([RNF11](requisitos_nao_funcionais.md#rnf11)) | Guilherme e Luiz | `Concluído` |
| **1.09** | [RF2422 · Editar exercício](requisitos.md#rf2422) | Q1 · Must Have | [RF2421](requisitos.md#rf2421) ([RN22](regras_negocio.md#rn22), [RN23](regras_negocio.md#rn23)) | Júlia e Thiago | `Concluído` |

### Iteração 2 — Ciclo C9: Gestão de Perfis, Carteira, Credenciais e Metadados da Biblioteca (16/nov a 22/nov)

*13 RFs (10 Q1 + 3 Q2) — 12 RFs validados (`Concluído`) e 1 RF (`RF4812`) `Em refinamento`.*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Dupla Responsável (Front + Back) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **2.01** | [RF4701 · Consultar alunos acompanhados](requisitos.md#rf4701) | Q1 · Should Have | [RF1105](requisitos.md#rf1105), [RF1101](requisitos.md#rf1101) ([RN03](regras_negocio.md#rn03), [RNF08](requisitos_nao_funcionais.md#rnf08), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Paulo e Anderson | `Concluído` |
| **2.02** | [RF4810 · Consultar perfil de aluno acompanhado](requisitos.md#rf4810) | Q1 · Must Have | [RF4701](requisitos.md#rf4701) ([RN03](regras_negocio.md#rn03), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Guilherme e Luiz | `Concluído` |
| **2.03** | [RF4802 · Consultar próprios dados cadastrais](requisitos.md#rf4802) | Q1 · Must Have | [RF1104](requisitos.md#rf1104) ([RN03](regras_negocio.md#rn03), [RNF05](requisitos_nao_funcionais.md#rnf05), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Júlia e Thiago | `Concluído` |
| **2.04** | [RF1107 · Editar informações do perfil do aluno](requisitos.md#rf1107) | Q1 · Must Have | [RF4802](requisitos.md#rf4802) ([RN04](regras_negocio.md#rn04)) | Paulo e Anderson | `Concluído` |
| **2.05** | [RF1108 · Trocar senha](requisitos.md#rf1108) | Q1 · Must Have | [RF1104](requisitos.md#rf1104), [RF1105](requisitos.md#rf1105) ([RN12](regras_negocio.md#rn12), [RN24](regras_negocio.md#rn24)) | Guilherme e Luiz | `Concluído` |
| **2.06** | [RF1110 · Recuperar senha](requisitos.md#rf1110) | Q2 · Must Have | [RF1108](requisitos.md#rf1108), serviço de e-mail ([RN12](regras_negocio.md#rn12)) | Júlia e Thiago | `Concluído` |
| **2.07** | [RF4812 · Aceitar termos de uso e privacidade](requisitos.md#rf4812) | Q1 · Must Have | [RF1101](requisitos.md#rf1101), [RF1102](requisitos.md#rf1102) ([RN15](regras_negocio.md#rn15), [RN16](regras_negocio.md#rn16), [RNF16](requisitos_nao_funcionais.md#rnf16)) | Paulo e Anderson | `Em refinamento` |
| **2.08** | [RF1111 · Registrar histórico de lesões](requisitos.md#rf1111) | Q1 · Must Have | [RF4810](requisitos.md#rf4810) ([RN04](regras_negocio.md#rn04)) | Guilherme e Luiz | `Concluído` |
| **2.09** | [RF2418 · Cadastrar info complementares do vídeo base](requisitos.md#rf2418) | Q1 · Must Have | [RF2413](requisitos.md#rf2413) ([RN14](regras_negocio.md#rn14)) | Júlia e Thiago | `Concluído` |
| **2.10** | [RF2419 · Documentar erros e orientações](requisitos.md#rf2419) | Q1 · Must Have | [RF2413](requisitos.md#rf2413) ([RN14](regras_negocio.md#rn14)) | Paulo e Anderson | `Concluído` |
| **2.11** | [RF2420 · Editar erros e orientações](requisitos.md#rf2420) | Q1 · Must Have | [RF2419](requisitos.md#rf2419) ([RN14](regras_negocio.md#rn14)) | Guilherme e Luiz | `Concluído` |
| **2.12** | [RF2416 · Associar erros e orientações](requisitos.md#rf2416) | Q2 · Must Have | [RF2419](requisitos.md#rf2419) ([RN14](regras_negocio.md#rn14)) | Júlia e Thiago | `Concluído` |
| **2.13** | [RF2424 · Pesquisar exercício por nome](requisitos.md#rf2424) | Q2 · Must Have | [RF2421](requisitos.md#rf2421) ([RNF11](requisitos_nao_funcionais.md#rnf11)) | Paulo e Anderson | `Concluído` |

### Iteração 3 — Ciclo C10: Planejamento, Prescrição, Execução e Feedback Textual do Atleta (23/nov a 29/nov)

*14 RFs (13 Q1 + 1 Q2) — Implementados e aguardando validação final do cliente Lucas Cordeiro (`Em validação`).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Dupla Responsável (Front + Back) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **3.01** | [RF2301 · Cadastrar planejamento de treino](requisitos.md#rf2301) | Q1 · Must Have | [RF4701](requisitos.md#rf4701) ([RN03](regras_negocio.md#rn03), [RN06](regras_negocio.md#rn06)) | Guilherme e Luiz | `Em validação` |
| **3.02** | [RF2307 · Criar treino com exercícios](requisitos.md#rf2307) | Q2 · Must Have | [RF2301](requisitos.md#rf2301), [RF2413](requisitos.md#rf2413) ([RN06](regras_negocio.md#rn06), [RN23](regras_negocio.md#rn23)) | Júlia e Thiago | `Em validação` |
| **3.03** | [RF2302 · Editar planejamento de treino](requisitos.md#rf2302) | Q1 · Must Have | [RF2301](requisitos.md#rf2301) ([RN06](regras_negocio.md#rn06)) | Paulo e Anderson | `Em validação` |
| **3.04** | [RF2310 · Consultar planejamento de aluno acompanhado](requisitos.md#rf2310) | Q1 · Must Have | [RF2307](requisitos.md#rf2307) ([RN03](regras_negocio.md#rn03)) | Guilherme e Luiz | `Em validação` |
| **3.05** | [RF2306 · Consultar status de treino](requisitos.md#rf2306) | Q1 · Must Have | [RF2307](requisitos.md#rf2307) ([RN07](regras_negocio.md#rn07)) | Júlia e Thiago | `Em validação` |
| **3.06** | [RF2312 · Registrar status do treino](requisitos.md#rf2312) | Q1 · Must Have | [RF4809](requisitos.md#rf4809) ([RN06](regras_negocio.md#rn06), [RN07](regras_negocio.md#rn07)) | Paulo e Anderson | `Em validação` |
| **3.07** | [RF1215 · Registrar conclusão de treino](requisitos.md#rf1215) | Q1 · Should Have | [RF2306](requisitos.md#rf2306) ([RN06](regras_negocio.md#rn06), [RN07](regras_negocio.md#rn07)) | Guilherme e Luiz | `Em validação` |
| **3.08** | [RF4808 · Consultar próprios objetivos do aluno](requisitos.md#rf4808) | Q1 · Should Have | [RF4802](requisitos.md#rf4802) ([RN03](regras_negocio.md#rn03), [RN04](regras_negocio.md#rn04)) | Júlia e Thiago | `Em validação` |
| **3.09** | [RF4809 · Consultar próprio planejamento de treinos](requisitos.md#rf4809) | Q1 · Should Have | [RF2307](requisitos.md#rf2307) ([RN03](regras_negocio.md#rn03)) | Paulo e Anderson | `Em validação` |
| **3.10** | [RF2304 · Consultar histórico de planejamentos](requisitos.md#rf2304) | Q1 · Should Have | [RF2301](requisitos.md#rf2301) ([RN03](regras_negocio.md#rn03), [RN13](regras_negocio.md#rn13)) | Guilherme e Luiz | `Em validação` |
| **3.11** | [RF2308 · Editar treino](requisitos.md#rf2308) | Q1 · Must Have | [RF2307](requisitos.md#rf2307) ([RN06](regras_negocio.md#rn06)) | Júlia e Thiago | `Em validação` |
| **3.12** | [RF4807 · Consultar próprio histórico de treinos](requisitos.md#rf4807) | Q1 · Should Have | [RF2312](requisitos.md#rf2312) ([RN03](regras_negocio.md#rn03)) | Paulo e Anderson | `Em validação` |
| **3.13** | [RF3608 · Registrar feedback do aluno](requisitos.md#rf3608) | Q1 · Must Have *(CT 2,37)* | [RF2307](requisitos.md#rf2307), [RF4809](requisitos.md#rf4809) ([RN03](regras_negocio.md#rn03), [RN17](regras_negocio.md#rn17), [RN18](regras_negocio.md#rn18), [RN19](regras_negocio.md#rn19)) | Guilherme e Luiz | `Em validação` |
| **3.14** | [RF3609 · Editar feedback do aluno](requisitos.md#rf3609) | Q1 · Must Have *(CT 2,00)* | [RF3608](requisitos.md#rf3608), [RF1215](requisitos.md#rf1215) ([RN19](regras_negocio.md#rn19), [RN20](regras_negocio.md#rn20), [RN21](regras_negocio.md#rn21)) | Júlia e Thiago | `Em validação` |

### Iteração 4 — Ciclo C11: Dificuldade, Vídeos, Feedback Assíncrono, LGPD e Homologação Final (30/nov a 08/dez)

*14 RFs (9 Q1 + 5 Q2) — Implementados e aguardando validação final do cliente Lucas Cordeiro (`Em validação`).*

| Ordem | Item (Ficha) | Quadrante / MoSCoW | Dependências | Dupla Responsável (Front + Back) | Estado |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **4.01** | [RF1213 · Registrar dificuldade](requisitos.md#rf1213) | Q1 · Must Have | [RF4809](requisitos.md#rf4809) ([RN08](regras_negocio.md#rn08)) | Paulo e Anderson | `Em validação` |
| **4.02** | [RF1214 · Editar dificuldade](requisitos.md#rf1214) | Q1 · Must Have | [RF1213](requisitos.md#rf1213) ([RN08](regras_negocio.md#rn08)) | Guilherme e Luiz | `Em validação` |
| **4.03** | [RF1212 · Consultar dificuldade](requisitos.md#rf1212) | Q1 · Should Have | [RF1213](requisitos.md#rf1213) ([RN03](regras_negocio.md#rn03)) | Júlia e Thiago | `Em validação` |
| **4.04** | [RF3501 · Enviar vídeo de execução](requisitos.md#rf3501) | Q2 · Should Have (MVP) | [RF4809](requisitos.md#rf4809), storage mídia ([RN09](regras_negocio.md#rn09), [RNF06](requisitos_nao_funcionais.md#rnf06), [RNF12](requisitos_nao_funcionais.md#rnf12), [RNF13](requisitos_nao_funcionais.md#rnf13), [RNF15](requisitos_nao_funcionais.md#rnf15)) | Paulo e Anderson | `Em validação` |
| **4.05** | [RF4805 · Consultar vídeos de alunos](requisitos.md#rf4805) | Q1 · Must Have | [RF3501](requisitos.md#rf3501) ([RN03](regras_negocio.md#rn03), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Guilherme e Luiz | `Em validação` |
| **4.06** | [RF3604 · Registrar feedback](requisitos.md#rf3604) | Q1 · Must Have | [RF4805](requisitos.md#rf4805) ([RN10](regras_negocio.md#rn10), [RN11](regras_negocio.md#rn11)) | Júlia e Thiago | `Em validação` |
| **4.07** | [RF3605 · Editar feedback](requisitos.md#rf3605) | Q1 · Must Have | [RF3604](requisitos.md#rf3604) ([RN11](regras_negocio.md#rn11)) | Paulo e Anderson | `Em validação` |
| **4.08** | [RF4806 · Consultar feedback recebido](requisitos.md#rf4806) | Q1 · Must Have | [RF3604](requisitos.md#rf3604) ([RN03](regras_negocio.md#rn03), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Guilherme e Luiz | `Em validação` |
| **4.09** | [RF3502 · Substituir vídeo enviado](requisitos.md#rf3502) | Q2 · Must Have | [RF3501](requisitos.md#rf3501), trava pós-feedback ([RN10](regras_negocio.md#rn10), [RNF15](requisitos_nao_funcionais.md#rnf15)) | Júlia e Thiago | `Em validação` |
| **4.10** | [RF4804 · Consultar próprios vídeos enviados](requisitos.md#rf4804) | Q1 · Should Have | [RF3501](requisitos.md#rf3501) ([RN03](regras_negocio.md#rn03), [RNF09](requisitos_nao_funcionais.md#rnf09)) | Paulo e Anderson | `Em validação` |
| **4.11** | [RF3607 · Notificar aluno sobre feedback](requisitos.md#rf3607) | Q2 · Must Have | [RF3604](requisitos.md#rf3604), [RF3605](requisitos.md#rf3605) ([RN03](regras_negocio.md#rn03)) | Guilherme e Luiz | `Em validação` |
| **4.12** | [RF2311 · Consultar histórico de treinos de aluno](requisitos.md#rf2311) | Q2 · Must Have | [RF1215](requisitos.md#rf1215) ([RN03](regras_negocio.md#rn03), [RN13](regras_negocio.md#rn13)) | Júlia e Thiago | `Em validação` |
| **4.13** | [RF4813 · Solicitar exclusão dos próprios dados](requisitos.md#rf4813) | Q2 · Must Have | [RF1104](requisitos.md#rf1104), [RF3501](requisitos.md#rf3501), [RF3604](requisitos.md#rf3604), [RF3608](requisitos.md#rf3608) ([RN05](regras_negocio.md#rn05), [RN21](regras_negocio.md#rn21), [RNF05](requisitos_nao_funcionais.md#rnf05)) | Paulo e Anderson | `Em validação` |
| **4.14** | [RF3610 · Consultar feedback do aluno](requisitos.md#rf3610) | Q1 · Must Have *(CT 1,60)* | [RF3608](requisitos.md#rf3608), [RF4701](requisitos.md#rf4701) ([RN03](regras_negocio.md#rn03), [RN18](regras_negocio.md#rn18), [RN20](regras_negocio.md#rn20), [RN21](regras_negocio.md#rn21)) | Guilherme e Luiz | `Em validação` |

### Backlog Posterior — Evolução Futura (Fora do MVP / Adiados)

*16 RFs situados nos quadrantes **Q3** e **Q4** (classificados como Could Have, Won't Have ou Should Have com CT ≥ 3,00).*

| Item (Ficha · US) | Quadrante / Classificação | Motivo do Adiamento / Dependência | Estado |
| :--- | :---: | :--- | :---: |
| [RF2305 · Comparar treinamentos](requisitos.md#rf2305) ([US22](criterios_aceitacao.md#ca-us22)) | Q2/Posterior · Should Have (CT 3,08) | Excede o corte de complexidade ($\text{CT} < 3{,}00$) do MVP; depende de [RF2311](requisitos.md#rf2311). | `Adiado` |
| [RF1109 · Editar info do perfil do treinador](requisitos.md#rf1109) ([US09](criterios_aceitacao.md#ca-us09)) | Q3 · Could Have (CT 2,10) | Complementar; depende de [RF1105](requisitos.md#rf1105). | `Adiado` |
| [RF2303 · Associar planejamento a objetivo](requisitos.md#rf2303) ([US20](criterios_aceitacao.md#ca-us20)) | Q3 · Could Have (CT 2,42) | Complementar; depende de [RF2301](requisitos.md#rf2301). | `Adiado` |
| [RF2414 · Filtrar exercícios por fundamento](requisitos.md#rf2414) ([US31](criterios_aceitacao.md#ca-us31)) | Q3 · Could Have (CT 1,92) | Complementar à pesquisa por nome ([RF2424](requisitos.md#rf2424)). | `Adiado` |
| [RF4811 · Consultar resultados de testes de aluno](requisitos.md#rf4811) ([US62](criterios_aceitacao.md#ca-us62)) | Q3 · Could Have (CT 2,25) | Depende do módulo de testes físicos ([RF1216](requisitos.md#rf1216)); adiamento confirmado com o cliente em 30/11/2026 ([mvp.md §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)). | `Adiado` |
| [RF2417 · Linkar thumbnail de vídeo base](requisitos.md#rf2417) ([US34](criterios_aceitacao.md#ca-us34)) | Q4 · Could Have (CT 3,33) | Processamento de mídia adicional; depende de [RF2413](requisitos.md#rf2413). | `Adiado` |
| [RF1106 · Excluir perfil do aluno](requisitos.md#rf1106) ([US06](criterios_aceitacao.md#ca-us06)) | Q3 · Won't Have (CT 2,00) | Gestão avançada de carteira ([RN05](regras_negocio.md#rn05)). | `Adiado` |
| [RF1216 · Registrar teste de aptidão física](requisitos.md#rf1216) ([US16](criterios_aceitacao.md#ca-us16)) | Q3 · Won't Have (CT 2,67) | Módulo de avaliação física fora do incremento inicial; confirmado com o cliente em 30/11/2026 ([mvp.md §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)). | `Adiado` |
| [RF1217 · Editar teste de aptidão física](requisitos.md#rf1217) ([US17](criterios_aceitacao.md#ca-us17)) | Q3 · Won't Have (CT 2,08) | Depende de [RF1216](requisitos.md#rf1216). | `Adiado` |
| [RF2309 · Excluir planejamento](requisitos.md#rf2309) ([US26](criterios_aceitacao.md#ca-us26)) | Q3 · Won't Have (CT 1,73) | Exige regras de integridade histórica ([RN13](regras_negocio.md#rn13)). | `Adiado` |
| [RF2415 · Associar exercício ao objetivo](requisitos.md#rf2415) ([US32](criterios_aceitacao.md#ca-us32)) | Q4 · Won't Have (CT 3,08) | Taxonomia avançada da biblioteca. | `Adiado` |
| [RF2423 · Excluir exercício](requisitos.md#rf2423) ([US40](criterios_aceitacao.md#ca-us40)) | Q3 · Won't Have (CT 2,13) | Exige regras de integridade histórica ([RN13](regras_negocio.md#rn13)). | `Adiado` |
| [RF3503 · Excluir vídeo enviado](requisitos.md#rf3503) ([US44](criterios_aceitacao.md#ca-us44)) | Q3 · Won't Have (CT 2,42) | Substituição ([RF3502](requisitos.md#rf3502)) atende o MVP. | `Adiado` |
| [RF3606 · Excluir feedback](requisitos.md#rf3606) ([US47](criterios_aceitacao.md#ca-us47)) | Q3 · Won't Have (CT 2,17) | Edição ([RF3605](requisitos.md#rf3605)) atende o MVP. | `Adiado` |
| [RF4803 · Consultar próprios testes físicos](requisitos.md#rf4803) ([US54](criterios_aceitacao.md#ca-us54)) | Q3 · Won't Have (CT 1,75) | Depende de [RF1216](requisitos.md#rf1216). | `Adiado` |
| [RF4814 · Consentimento de responsável (menor)](requisitos.md#rf4814) ([US65](criterios_aceitacao.md#ca-us65)) | Q4 · Won't Have (CT 4,08) | Validação documental automatizada adiada; no MVP, menores são atendidos mediante aceite dos Termos v1.0 e declaração do responsável legal no cadastro ([RF1101](requisitos.md#rf1101)/[RF4812](requisitos.md#rf4812), conforme [RN16](regras_negocio.md#rn16) e [RN25](regras_negocio.md#rn25); ver [mvp.md §2.3](mvp.md#23-regra-de-corte-e-excecoes-justificadas)). | `Adiado` |

---

<span id="102-priorizacao-do-backlog-geral-e-mvp"></span>

## 10.4 Critérios de Priorização e Governança

### Regra de Corte do MVP

A seleção de escopo combina **MoSCoW** e **Complexidade Técnica (CT, escala 1 a 5)** sobre os **65 RFs** do catálogo:

* **Incluídos no MVP (49 RFs — Iterações 1 a 4 / Ciclos C8 a C11):** Todos os requisitos **Must Have** (incluindo [RF3608](requisitos.md#rf3608) com CT 2,37, [RF3609](requisitos.md#rf3609) com CT 2,00 e [RF3610](requisitos.md#rf3610) com CT 1,60) e os requisitos **Should Have com $\text{CT} < 3{,}00$**, além da exceção funcional de [RF3501](requisitos.md#rf3501).
* **Fora do MVP (16 RFs — `Posterior`):** Requisitos **Should Have com $\text{CT} \ge 3{,}00$**, **Could Have** e **Won't Have** (incluindo [RF4814](requisitos.md#rf4814), com justificativa de exclusão e salvaguarda da [RN16](regras_negocio.md#rn16) registradas em [mvp.md §2.3](mvp.md#23-regra-de-corte-e-excecoes-justificadas)).
* **Requisitos Não Funcionais:** Os **17 RNFs** (`RNF01` a `RNF17`) seguem a classificação em *Obrigatório* (11), *Associado a RFs do MVP* (2) e *Evolutivos* (4), mantida diretamente em [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md).

### Fluxo de Atualização, Validação e Rastreabilidade

1. **Fonte única:** Qualquer alteração de declaração, prioridade ou critério é feita exclusivamente na ficha correspondente em [requisitos.md](requisitos.md), [regras_negocio.md](regras_negocio.md), [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md) ou [criterios_aceitacao.md](criterios_aceitacao.md).
2. **Busca de impacto e registro:** Ao alterar uma regra ou requisito, procurar o código alterado nos demais documentos e nas tabelas do Miro, ajustar cada ocorrência e registrar a mudança, com origem, artefatos afetados e PR, no [Registro de mudanças](#registro-de-mudancas) (exemplo completo: [MUD-01](#mud-01)).
3. **Reflexo na execução:** Ao concluir um item bloqueador, atualizar o estado dos itens dependentes de `Bloqueado` para `A fazer` na planilha de acompanhamento e nesta página.
4. **Prioridade vs. Validação (Papel do Validador e Saída de `Em validação`):** A inclusão de um requisito no MVP indica **prioridade de construção**, não entrega concluída. Após a implementação e a revisão por pares interna, o item avança para **`Em validação`**, onde o responsável pela homologação é o cliente **Lucas Cordeiro** (treinador titular do Space Jam). Um item somente transita de **`Em validação`** para **`Concluído`** mediante:
   * Cumprimento integral dos critérios de aceitação individualizados ([criterios_aceitacao.md](criterios_aceitacao.md)) e do [DoD](dor_dod.md); e
   * Demonstração funcional ou retorno formal do cliente **Lucas Cordeiro** aprovando o comportamento esperado sem pendências bloqueantes (apenas revisão interna ou ausência de retorno do cliente mantém o item em `Em validação`).

### Registro de mudanças nos requisitos {#registro-de-mudancas}

Esta subseção mostra o fluxo acima aplicado a mudanças concretas: da origem (reunião, validação ou revisão) até as regras, os requisitos, as histórias, os critérios de aceitação e o planejamento. Cada nova mudança relevante ganha uma linha em [Outras mudanças registradas](#outras-mudancas), com origem, situação vigente e artefatos atualizados.

#### MUD-01 · Execução do exercício sem vídeo e relato do aluno {#mud-01}

| Campo | Registro |
| --- | --- |
| Origem | [Reunião com Lucas de 26/09/2026](atas/2026-09-26-lucas.md). Trechos: 00:30:37–00:32:03 (status do exercício e envio opcional de vídeo) e 00:46:19–00:47:00 (relato do próprio atleta). |
| Decisão | O aluno pode registrar a execução de um exercício e relatar dificuldades sem enviar vídeo. O relato do aluno é distinto do feedback do treinador. |
| Situação | Incorporada ao catálogo, ao planejamento e à construção. Itens do backlog em `Em validação` com o cliente (backlog v1.5, 01/12/2026). |

##### Caminho da mudança {#mud-01-caminho}

| Etapa | Artefato | Como a decisão aparece | Quando e onde |
| --- | --- | --- | --- |
| 1. Origem | [Ata de 26/09](atas/2026-09-26-lucas.md) | Encaminhamentos: avaliar o registro da execução dos exercícios e diferenciar o relato do atleta do feedback do treinador. | Ata registrada em 10/10 (commit `5ae4374`) |
| 2. Planejamento | [Cronograma, ciclo C3](cronograma.md#61-ciclos-realizados-e-em-andamento) | O retorno do cliente no C3 registra que o atleta pode registrar conclusão ou dificuldades sem enviar vídeo. | Cronograma |
| 3. Protótipo | [Protótipo de baixa fidelidade](reunioes.md#validacao-do-prototipo-inicial) ([Figma](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864)) | Fluxos do atleta e do treinador com a execução do exercício, apresentados ao Lucas antes da construção. | Ciclo C4, semana de 11/10 ([cronograma](cronograma.md#61-ciclos-realizados-e-em-andamento)) |
| 4. Regras | [RN06](regras_negocio.md#rn06), [RN07](regras_negocio.md#rn07), [RN08](regras_negocio.md#rn08) | O aluno marca o exercício como "Feito" sem exigir vídeo; o treinador valida ou devolve com base em análise presencial ou no vídeo; a dificuldade usa escala de 1 a 5. | Estados por exercício: [PR #167](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/167) (issue #110), 30/11 |
| 4. Regras | [RN17](regras_negocio.md#rn17) a [RN21](regras_negocio.md#rn21) | Relato do aluno: um por exercício, até 1.000 caracteres, visível só ao aluno e ao treinador, editável enquanto não houver conclusão. | Commit `b5a86d9`, 15/11 |
| 5. Requisitos | [RF2312](requisitos.md#rf2312), [RF1215](requisitos.md#rf1215), [CP5](requisitos.md#cp5) | Marcação "Feito" sem vídeo; validação pelo treinador "com base na análise presencial ou no vídeo enviado (quando houver)"; envio de vídeo descrito como opcional. | Catálogo |
| 5. Requisitos | [RF1213](requisitos.md#rf1213), [RF1214](requisitos.md#rf1214), [RF1212](requisitos.md#rf1212) | Registro, edição e consulta da dificuldade, sem depender de vídeo. | Catálogo |
| 5. Requisitos | [RF3608](requisitos.md#rf3608), [RF3609](requisitos.md#rf3609), [RF3610](requisitos.md#rf3610) | Registro, edição e consulta do relato do aluno, separados do feedback do treinador ([RF3604](requisitos.md#rf3604)). | Commit `b5a86d9`, 15/11 |
| 6. Histórias e CAs | [US29](criterios_aceitacao.md#ca-us29) | CA06 (sem vídeo) e CA07 (marcação por exercício). | Critérios |
| 6. Histórias e CAs | [US15](criterios_aceitacao.md#ca-us15) | CA02 (conclusão presencial, sem marcação prévia do aluno) e CA05 (devolução do exercício). | Critérios |
| 6. Histórias e CAs | [US13](criterios_aceitacao.md#ca-us13), [US49](criterios_aceitacao.md#ca-us49) a [US51](criterios_aceitacao.md#ca-us51) | Dificuldade e relato do aluno, com bloqueio após a conclusão. | Critérios |
| 7. Backlog | [Iteração 3](#iteracao-3-ciclo-c10-planejamento-prescricao-execucao-e-feedback-textual-do-atleta-23nov-a-29nov) e [Iteração 4](#iteracao-4-ciclo-c11-dificuldade-videos-feedback-assincrono-lgpd-e-homologacao-final-30nov-a-08dez) | RF2312, RF1215, RF3608 e RF3609 na Iteração 3; RF1213, RF1214, RF1212 e RF3610 na Iteração 4. Todos em `Em validação`. | Backlog v1.5, 01/12 |
| 8. Acompanhamento | [Planilha de Acompanhamento de USs](https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0) | Estado das histórias US13, US15, US29 e US49 a US51 durante a validação com Lucas. | Planilha |

##### Pontos que estavam parciais e foram corrigidos {#mud-01-correcoes}

A mudança de estados para o nível do exercício (issue #110) atualizou a RN06, a RN07 e a RN08, mas outras regras e critérios que dependiam delas continuaram falando em "treino devolvido". A busca de impacto (passo 3) encontrou e corrigiu:

| Onde | Antes | Depois |
| --- | --- | --- |
| [RN09](regras_negocio.md#rn09) e [RN32](regras_negocio.md#rn32) | A nova tentativa abria quando o treinador devolvia o **treino**. | A nova tentativa abre quando o treinador devolve o **exercício** (RN06). |
| [RN20](regras_negocio.md#rn20) | O relato podia ser editado enquanto o **treino** não estivesse concluído, "inclusive devolvido". | O relato pode ser editado enquanto o **exercício e o treino** não estiverem concluídos, inclusive com o exercício devolvido. |
| [US29](criterios_aceitacao.md#ca-us29) CA01 e CA02 | O treino podia estar em "Corrigir/Refazer"; ao desfazer a marcação, o estado voltava para "Em andamento". | Quem fica em "Corrigir/Refazer" é o exercício; ao desfazer a marcação, o exercício volta para "A fazer" e o treino, se estava "Feito", volta para "Em andamento". |
| [US19](criterios_aceitacao.md#ca-us19) CA05, [US15](criterios_aceitacao.md#ca-us15) CA03 e CA07, [US45](criterios_aceitacao.md#ca-us45) CA06 | Citavam o treino em "Corrigir/Refazer" ou a devolução do treino. | Citam o exercício devolvido. |
| `criterios_aceitacao.md` | Os CAs da US15, da US29 e da US42 estavam dentro de blocos de código; o bloco da US42 não era fechado, e as páginas seguintes apareciam como código. | Blocos removidos; os critérios voltam a ser exibidos como fichas. |


#### Outras mudanças registradas {#outras-mudancas}

| Código | Mudança | Origem | Situação vigente | Artefatos atualizados |
| --- | --- | --- | --- | --- |
| MUD-02 | Testes de aptidão física fora do MVP | [Ata de 26/09](atas/2026-09-26-lucas.md) (testes presenciais) e [ata de 08/10](atas/2026-10-08-lucas.md#priorizacao-discutida); recorte de 13/10 | Confirmada com o cliente em 30/11 ([MVP §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)). RF1216, RF1217, RF4803 e RF4811 ficam no backlog posterior. | [MVP §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica), [Backlog §10.1](#conciliacao-de-conflitos-entre-catalogo-miro-e-mvp), [Cronograma §6.2](cronograma.md#62-planejamento-dos-proximos-ciclos) |
| MUD-03 | Aprovação administrativa do treinador substituída por treinador único com código de ativação; vínculo do aluno pelo código do treinador | [Ata de 26/09](atas/2026-09-26-lucas.md) (autocadastro do atleta, com autorização do treinador); regra do treinador único com código de ativação incluída em 16/11 (commit `08153cc`) | [RN01](regras_negocio.md#rn01) e [RN02](regras_negocio.md#rn02) | [US01](criterios_aceitacao.md#ca-us01) e [US02](criterios_aceitacao.md#ca-us02); [Reuniões](reunioes.md). A [representação formal](representacao_formal.md), que ainda descrevia aprovação administrativa, foi descontinuada e marcada como histórica |

<span id="historico-de-revisao"></span>

<details class="sj-document-details" markdown="1"><summary>Histórico de revisão</summary>

| Data | Versão | Descrição | Autor |
| :---: | :---: | :--- | :--- |
| 01/12/2026 | 1.6 | Inclusão da busca de impacto e do registro de mudanças no fluxo de atualização, e da subseção Registro de mudanças, com a MUD-01 rastreada de ponta a ponta e as mudanças MUD-02 e MUD-03. | Eduardo Oliveira |
| 01/12/2026 | 1.5 | Ajuste dos estados para refletir que apenas os itens das Iterações 1 e 2 estão completamente validados (`Concluído`: 20 RFs + `SETUP-01`), mantendo os 28 RFs das Iterações 3 e 4 em `Em validação` e 1 RF (`RF4812`) `Em refinamento` conforme a Planilha de Acompanhamento de USs. | Equipe Space Jam |
| 30/11/2026 | 1.4 | Consolidação do plano em 4 iterações (ciclos C8 a C11, 09/nov a 08/dez/2026); atualização da organização da equipe em 3 duplas mistas (Guilherme, Thiago e Paulo no Backend; Luiz, Júlia e Anderson no Frontend); alinhamento do fluxo de menores de idade com consentimento do responsável (RN16/RN25). | Equipe Space Jam |
| 30/11/2026 | 1.3 | Sincronização completa das iterações com o `cronograma.md` (09/nov a 08/dez/2026), consolidação dos estados reais de execução/validação com a Planilha de Acompanhamento, registro da imagem atualizada da Iteração 1 no Miro e explicitação do cliente Lucas Cordeiro e dos critérios de saída de `Em validação`. | Equipe Space Jam |
| 30/11/2026 | 1.2 | Incorporação da planilha de acompanhamento de USs, atualização da imagem do quadro da Iteração 1 no Miro, formalização do validador (Lucas Cordeiro) e dos critérios de saída de `Em validação` (Issue #117). | Equipe Space Jam |
| 16/11/2026 | 1.1 | Atualização da contagem para 65 RFs (49 no MVP: 40 Q1 + 9 Q2; e 16 no Posterior); inclusão de RF3608 (CT 2,37), RF3609 (CT 2,00) e RF3610 (CT 1,60) com dependências, responsáveis e estados; alinhamento do fluxo de treinador único com código de ativação (RN01), das regras RN17–RN25 e da numeração vigente dos 17 RNFs (RNF01–RNF17). | Equipe Space Jam |
| 14/11/2026 | 1.0 | Reestruturação inicial do backlog sincronizada com o Miro, explicitando dependências, responsáveis nominais, estados operacionais, remoção de duplicações com os catálogos e conciliação de RF01106, RF4803, RF4811 e RF2423 com o MVP. | Equipe Space Jam |
| 13/10/2026 | 0.4 | Ajuste da priorização MoSCoW (RF01106, RF04803, RF04811), definição da linha de corte do MVP (Must + Should com CT < 3) e unificação do MVP com o mvp.md | Guilherme Ferreira Mendes |
| 12/10/2026 | 0.3 | Refinamento das Regras de Negócio. | Guilherme Ferreira Mendes |
| 12/10/2026 | 0.2 | Adição dos US (histórias de usuário) e CA (critérios de aceitação), mais as tabelas do Miro. | Guilherme Ferreira Mendes |
| 11/10/2026 | 0.1 | Criação e consolidação inicial do Backlog do Produto (RFs, RNFs e RNs). | Guilherme Ferreira Mendes |

</details>