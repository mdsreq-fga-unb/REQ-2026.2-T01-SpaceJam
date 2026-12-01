<span id="minimo-produto-viavel-mvp-projeto-space-jam"></span>

# Mínimo Produto Viável — Space Jam

O MVP concentra o fluxo essencial entre treinador e atleta: autenticação e vínculo privado, biblioteca de exercícios, prescrição e acompanhamento de treinos, registro de execução/dificuldade, envio de vídeo e feedback bidirecional privado. O recorte consolidado reúne **49 Requisitos Funcionais** — distribuídos nas **4 iterações** do [Plano de Execução](backlog.md#103-plano-execucao) (**09/nov a 08/dez/2026**, ciclos **C8 a C11** do [Cronograma RAD](cronograma.md)) — e os requisitos não funcionais aplicáveis mantidos em [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md).

[Explorar requisitos do MVP](requisitos.md#indice-mvp) · [Catálogo funcional](requisitos.md) · [Backlog e iterações](backlog.md) · [Catálogo de RNFs](requisitos_nao_funcionais.md) · [DoR e DoD](dor_dod.md)

---

<span id="1-visao-geral-do-mvp"></span>

## 1. Objetivo do Incremento

Comprovar, em ambiente funcional e com isolamento de dados por vínculo treinador–atleta ([RN02](regras_negocio.md#rn02), [RN03](regras_negocio.md#rn03)), que:

* O **treinador** consegue ativar sua conta única ([RN01](regras_negocio.md#rn01)), cadastrar exercícios com orientações e erros comuns ([RN14](regras_negocio.md#rn14), [RN22](regras_negocio.md#rn22)), estruturar planejamentos e treinos individualizados ([RN06](regras_negocio.md#rn06), [RN23](regras_negocio.md#rn23)), avaliar vídeos enviados e consultar os relatos escritos por seus atletas ([RN11](regras_negocio.md#rn11), [RN20](regras_negocio.md#rn20)).
* O **atleta** (maior de idade ou menor devidamente autorizado por responsável legal conforme [RN16](regras_negocio.md#rn16)) consegue vincular-se ao treinador, consultar suas prescrições e orientações técnicas, registrar status, nível de dificuldade e feedback textual sobre os exercícios ([RN07](regras_negocio.md#rn07), [RN08](regras_negocio.md#rn08), [RN17](regras_negocio.md#rn17)–[RN21](regras_negocio.md#rn21)), enviar vídeos de execução ([RN09](regras_negocio.md#rn09), [RN10](regras_negocio.md#rn10)) e acompanhar as avaliações recebidas.

---

<span id="2-linha-de-corte-do-mvp"></span>

## 2. Linha de Corte e Critérios Consolidados

A seleção do MVP cruza **Valor de Negócio (VB / MoSCoW)** e **Complexidade Técnica (CT)** sobre os **65 Requisitos Funcionais** do catálogo ([requisitos.md](requisitos.md)).

### 2.1 Escala Determinística de Valor de Negócio e MoSCoW

Para eliminar ambiguidades entre faixas, cada requisito recebeu uma nota inteira de **Valor de Negócio (1 a 5)** mapeada de forma determinística na classificação **MoSCoW**:

| Nota VB | Classificação MoSCoW | Critério de Enquadramento |
| :---: | :---: | :--- |
| **5** | **Must Have** | Indispensável para o fluxo central de ponta a ponta (acesso, vínculo, prescrição, execução, vídeo, feedback bidirecional e conformidade LGPD). |
| **4** | **Should Have** | Alta relevância para acompanhamento e histórico do treino, mas o fluxo primário permanece operável caso entregue em ondas intermediárias. |
| **3** | **Could Have** | Melhorias desejáveis de usabilidade, filtros secundários, edição de perfil do treinador ou consulta de testes físicos. |
| **1 ou 2** | **Won't Have** | Exclusões definitivas com impacto em integridade histórica ([RN13](regras_negocio.md#rn13)), cadastro/edição de testes físicos e fluxos automatizados avançados fora do escopo inicial. |

### 2.2 Definição e Cálculo da Complexidade Técnica (CT)

Para evitar confundir esforço operacional com risco estrutural em uma única estimativa subjetiva, o eixo horizontal da matriz — denominado **Complexidade Técnica (CT)** — consolida **duas avaliações distintas** pontuadas individualmente pelos **6 integrantes da equipe** (escala de **1 a 5**), seguidas da **média aritmética entre ambas as rubricas**:

$$\text{CT} = \frac{\overline{\text{Critério Técnico}} + \overline{\text{Esforço}}}{2}$$

**Avaliação de Critério Técnico (arquitetura, dados e regras):**

* **1 — Muito baixa:** Funcionalidade simples, com poucas regras e poucas informações envolvidas *(ex.: exibir lista de exercícios)*.
* **2 — Baixa:** Funcionalidade simples envolvendo algumas informações relacionadas *(ex.: cadastrar exercício com nome, objetivo e fundamento)*.
* **3 — Média:** Envolve várias informações ou regras que precisam ser controladas *(ex.: criar planejamento relacionando atleta, exercícios e objetivos)*.
* **4 — Alta:** Envolve várias partes do sistema e exige cuidados maiores para operar corretamente *(ex.: enviar vídeos e relacioná-los a exercícios e atletas)*.
* **5 — Muito alta:** Envolve muitas partes do sistema, regras complexas ou cuidados especiais de proteção *(ex.: controle detalhado de acesso a dados, vídeos e feedbacks por atleta)*.

**Avaliação de Esforço (tempo de implementação, testes e integração):**

* **1 — Muito baixo:** Feito rapidamente por uma pessoa *(ex.: exibir uma informação simples)*.
* **2 — Baixo:** Exige pouco tempo e poucas alterações no sistema *(ex.: criar cadastro simples de exercício)*.
* **3 — Médio:** Exige cerca de 2 dias de trabalho e envolve mais de uma parte do sistema *(ex.: cadastro e acompanhamento de planejamento)*.
* **4 — Alto:** Exige de 3 a 5 dias de aplicação, testes e integração entre partes do sistema *(ex.: envio, armazenamento e visualização de vídeos)*.
* **5 — Muito alto:** Exige trabalho da equipe por mais de 5 dias em várias etapas e módulos *(ex.: controle de acesso e proteção de dados e vídeos)*.

A partir da média final ($\text{CT}$), os requisitos são posicionados nos quadrantes:

* **Baixa Complexidade ($\text{CT} < 3{,}00$):** Quadrantes **Q1** ($\text{VB} > 3$) e **Q3** ($\text{VB} \le 3$).
* **Alta Complexidade ($\text{CT} \ge 3{,}00$):** Quadrantes **Q2** ($\text{VB} > 3$) e **Q4** ($\text{VB} \le 3$).

### 2.3 Regra de Corte e Exceções Justificadas

Integram o MVP todos os requisitos **Must Have ($\text{VB} = 5$)** — independentemente da complexidade — e os requisitos **Should Have com baixa complexidade ($\text{VB} = 4$ e $\text{CT} < 3{,}00$)**, totalizando **49 RFs** (**40 itens em Q1** e **9 itens em Q2**), observadas quatro decisões explícitas de conciliação:

* **Inclusão por dependência estrutural — [RF3501 · Enviar vídeo de execução](requisitos.md#rf3501) ($\text{VB} = 4$, *Should Have*, $\text{CT} = 3{,}75$):** Mantido no MVP porque é pré-requisito funcional obrigatório para [RF3502 · Substituir vídeo enviado](requisitos.md#rf3502) e [RF3604 · Registrar feedback](requisitos.md#rf3604) (ambos *Must Have*).
* **Inclusão de requisitos *Must Have* de feedback do aluno — [RF3608 · Registrar feedback do aluno](requisitos.md#rf3608) ($\text{CT} = 2{,}37$), [RF3609 · Editar feedback do aluno](requisitos.md#rf3609) ($\text{CT} = 2{,}00$) e [RF3610 · Consultar feedback do aluno](requisitos.md#rf3610) ($\text{CT} = 1{,}60$):** Incorporados em refinamento posterior para viabilizar o relato escrito do atleta sobre dificuldades e desconfortos na execução ([RN17](regras_negocio.md#rn17)–[RN21](regras_negocio.md#rn21)). Por possuírem $\text{VB} = 5$ (*Must Have*) e $\text{CT} < 3{,}00$, os três itens enquadram-se diretamente no **Quadrante Q1** e foram alocados nas **Iterações 3 e 4** do [Plano de Execução](backlog.md#103-plano-execucao).
* **Exclusão de alta complexidade — [RF2305 · Comparar treinamentos](requisitos.md#rf2305) ($\text{VB} = 4$, *Should Have*, $\text{CT} = 3{,}08$):** Mantido no backlog posterior por ultrapassar o corte de complexidade ($\text{CT} \ge 3{,}00$) sem bloquear entregas essenciais.
* **Automação do módulo parental no pós-MVP e salvaguarda da [RN16](regras_negocio.md#rn16) — [RF4814 · Registrar consentimento de responsável por aluno menor](requisitos.md#rf4814) ($\text{VB} = 2$, *Won't Have*, $\text{CT} = 4{,}08$):** O que fica fora do MVP é apenas a **automação completa do módulo parental na plataforma** (registro e validação documental do consentimento do responsável dentro do sistema). A alta complexidade desse fluxo ($\text{CT} = 4{,}08$) e o foco no fluxo central de treino, vídeo e feedback justificam o adiamento. O MVP **atende atletas menores de idade**.
    * **Público real:** todos os atletas atuais de Lucas são **menores de idade (15 e 17 anos)** ([Seção 1.7](cenario_atual.md#17-segmentacao-de-clientes-usuarios-da-plataforma)), e o treinador confirmou expressamente que não é possível restringir o sistema a maiores de 18 anos ([retorno do treinador](https://drive.google.com/file/d/1EBT7bSeFERx_H_HGcY5mm03jAbHnTr3a/view?usp=sharing)).
    * **Fluxo de consentimento adotado no MVP:** para atender à [RN16](regras_negocio.md#rn16), ao art. 14 da LGPD e ao ECA Digital sem construir o módulo parental automatizado, adota-se o [Termo de Consentimento para Tratamento de Dados de Atleta Menor de 18 Anos (v1.0 — 30/11/2026)](https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing):
        1. o responsável legal preenche e assina o termo;
        2. o responsável entrega o termo ao treinador, que o arquiva;
        3. no cadastro ([RF1101](requisitos.md#rf1101), com data de nascimento conforme a [RN25](regras_negocio.md#rn25)), o aluno declara que o termo foi entregue.
    * **Aprovação do cliente:** os Termos v1.0 foram aprovados pelo treinador em 28/11/2026 ([registro de aprovação](https://docs.google.com/spreadsheets/d/1QTWPxoIPmDA4nXG3FR9wjfd79X6EfqcX_5r1GJ09e_g/edit?usp=sharing)).
    * **Pós-MVP ([RF4814](requisitos.md#rf4814)):** substituir o termo em papel e a declaração do aluno pelo registro e pela validação do consentimento do responsável diretamente na plataforma.

---

<span id="3-requisitos-funcionais-do-mvp"></span>

## 3. Composição Funcional e Decisões Conciliadas

A composição detalhada dos **49 RFs do MVP** (**40 em Q1** e **9 em Q2**) está centralizada no [Índice do MVP](requisitos.md#indice-mvp), enquanto o sequenciamento por ciclo/iteração, responsáveis e o catálogo completo de itens adiados são mantidos no [Backlog](backlog.md#103-plano-execucao).

### 3.1 Registro de Decisão sobre Testes de Aptidão Física

Na reunião de elicitação de **08/10**, a consulta aos resultados de testes físicos pelo treinador ([RF4811](requisitos.md#rf4811)) recebeu avaliação inicial de alto valor ($\text{VB} = 5$). Contudo, nas conversas subsequentes de alinhamento sobre a rotina prática em quadra — formalizadas com o treinador titular **Lucas Cordeiro** em **30/11/2026** via grupo oficial do projeto no WhatsApp (*Space Jam*) —, confirmou-se que os testes físicos são pontuais, aplicados presencialmente em quadra e anotados pelo treinador no **Samsung Notes**, não sendo bloqueadores para a primeira entrega web. Com o acordo explícito do cliente (**"Nn, sem objeções"**, às 22:55 de 30/11/2026), o módulo de testes físicos ([RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4803](requisitos.md#rf4803) e [RF4811](requisitos.md#rf4811)) foi integralmente postergado para a primeira onda evolutiva pós-MVP:

* **Justificativa:** Priorização do fluxo central de prescrição de treinos, envio de vídeos e feedback assíncrono no primeiro incremento. O cadastro e edição de testes ([RF1216](requisitos.md#rf1216) e [RF1217](requisitos.md#rf1217)) foram classificados como *Won't Have* ($\text{VB} = 2$), e [RF4811](requisitos.md#rf4811) foi reclassificado para *Could Have* ($\text{VB} = 3$), aguardando especificação detalhada do formato de avaliação física com o treinador após o MVP.

<span id="requisitos-fora-do-mvp"></span>
* **Justificativa:** O cadastro e edição de testes ([RF1216](requisitos.md#rf1216) e [RF1217](requisitos.md#rf1217)) foram classificados como *Won't Have* ($\text{VB} = 2$) para priorizar o núcleo de prescrição e acompanhamento de treinos dentro do prazo. Como [RF4811](requisitos.md#rf4811) depende da existência de testes registrados no sistema, mantê-lo no MVP geraria uma consulta vazia sem entrada correspondente. Por isso, [RF4811](requisitos.md#rf4811) foi reclassificado para *Could Have* ($\text{VB} = 3$), permanecendo pronto para a primeira onda evolutiva após validação do formato de avaliação física com o cliente.
* **Motivo da priorização:** a primeira entrega concentra-se no fluxo central de prescrição de treinos, envio de vídeos de execução e feedback do treinador, que atende ao acompanhamento à distância. Isso reduz a complexidade do escopo dentro do prazo e mantém o foco na rotina diária de treino antes de incorporar medições físicas presenciais, cujo formato de registro ainda precisa ser definido com o cliente.
* **Evidências do cliente:** na [reunião de 26/09/2026](atas/2026-09-26-lucas.md), Lucas informou que os testes são presenciais e que seus resultados deveriam ser registrados no sistema. Na [reunião de 08/10/2026](atas/2026-10-08-lucas.md#priorizacao-discutida), a consulta dos resultados pelo treinador recebeu valor de negócio 5.
* **Efeito sobre a Visão:** sem o módulo de testes, os objetivos OE1 e OE2 e as características CP1 e CP2 ficam **parcialmente atendidos**. No MVP, a evolução do atleta é acompanhada pela adesão e execução dos treinos (status, conclusão, dificuldade de 1 a 5, vídeos e feedbacks), e não por desempenho físico medido. A cobertura detalhada e os benefícios que dependem do pós-MVP estão em [Solução §2.3](solucao.md#escopo-inicial-do-produto) e [§2.7](solucao.md#beneficios-dependem-pos-mvp).
- **Status: confirmado com o cliente.** A exclusão foi inicialmente decidida pela equipe na consolidação de escopo de 13/10/2026 (quando ainda não havia aceite formal registrado em ata, conforme [ata de 08/10/2026 — revisão documental posterior](atas/2026-10-08-lucas.md#revisao-documental-posterior)) e confirmada expressamente pelo treinador Lucas Cordeiro em **30/11/2026** via WhatsApp para o pós-MVP.

<span id="requisitos-fora-do-mvp"></span>

![Evidência 1 — Formalização com o cliente Lucas Cordeiro sobre o adiamento dos testes físicos e manutenção no Samsung Notes (30/11/2026)](imagens/evidencia-testes-fisicos-whatsapp-1.png)

![Evidência 2 — Confirmação expressa do treinador Lucas Cordeiro sem objeções ao adiamento dos testes físicos para pós-MVP (30/11/2026)](imagens/evidencia-testes-fisicos-whatsapp-2.png)


### 3.2 Confronto de Viabilidade: Capacidade, Dependências e Validação

Para assegurar que os **49 RFs** do MVP coubessem no horizonte de execução (**09/nov a 08/dez/2026**, ciclos **C8 a C11** do [cronograma.md](cronograma.md) e [Plano de Execução](backlog.md#103-plano-execucao)), o recorte foi confrontado com quatro fatores operacionais:

* **Capacidade e organização em duplas mistas:** A equipe de **6 integrantes** organizou-se em **três duplas mistas** — **Guilherme e Luiz**, **Júlia e Thiago**, e **Paulo e Anderson** — nas quais **Guilherme, Thiago e Paulo** atuaram como responsáveis pelo **Backend** e **Luiz, Júlia e Anderson** pelo **Frontend**, reduzindo gargalos entre camadas na entrega de cada item. Distribuídos em **4 iterações** (média de **12,25 RFs por iteração**), os **49 RFs** correspondem a uma referência de **~2,04 RFs por pessoa/semana** na implementação funcional base, concentrada em fluxos CRUD e registros textuais de baixa complexidade (**40 itens em Q1 com $\text{CT} < 3{,}00$**: 8 RFs + `SETUP-01` na Iteração 1, 13 RFs na Iteração 2, 14 RFs na Iteração 3 e 14 RFs na Iteração 4).
* **Estimativa de esforço além da codificação (integração, revisão, testes e homologação):** A referência de **~2,04 RFs por pessoa/semana** cobre apenas o desenvolvimento funcional inicial; o tempo total de entrega considera também as etapas subsequentes do fluxo de trabalho:
  * **Integração (Backend + Frontend e dependências):** ~20% do esforço do item nos requisitos de CRUD/regras de Q1 (alinhamento de contratos, estados e permissões/isolamento) e ~30% a 35% nos itens de Q2 (armazenamento de mídia, notificações e fluxos assíncronos).
  * **Revisão por pares (code review e DoR/DoD):** ~10% a 15% do esforço do item, aplicada antes do avanço da implementação para validação.
  * **Testes (cenários de aceitação, regras de negócio e regressão):** ~15% a 20% do esforço do item nos fluxos de Q1 e ~25% nos fluxos de Q2 (validações de mídia, travas pós-feedback e exclusão LGPD), verificando os cenários de [criterios_aceitacao.md](criterios_aceitacao.md).
  * **Homologação com o cliente:** ~10% do esforço de ciclo dedicado à demonstração funcional, coleta de retorno e ajustes pontuais junto ao treinador **Lucas Cordeiro** para transição de `Em validação` para `Concluído`.
  * **Absorção do esforço total:** Somando integração, revisão, testes e homologação, o esforço total por requisito aumenta em cerca de 45% a 55% nos itens de Q1 e 65% a 75% nos itens de Q2 em relação à codificação base. Para absorver esse volume até **08/12/2026**, a equipe aplicou *scope freeze*, reaproveitou a estrutura relacional de exercícios/treinos e feedbacks textuais ([RF3608](requisitos.md#rf3608), [RF3609](requisitos.md#rf3609) e [RF3610](requisitos.md#rf3610)) e concentrou os esforços finais da **Iteração 4 (Ciclo C11)** na estabilização e homologação.
  * *Nota metodológica:* Os cálculos, médias e estimativas de esforço desta seção foram elaborados com o auxílio de Inteligência Artificial (IA) e revisados pela equipe para aderência ao contexto do projeto.
* **Situação atual e trabalho restante:** Conforme a <a href="https://docs.google.com/spreadsheets/d/1cq5NVIBo6hYCsHS9eitCjV6RRtT8Ud_3TcOtCYKyHtc/edit?gid=0#gid=0" target="_blank" rel="noopener">Planilha de Acompanhamento de USs</a> e o [Backlog](backlog.md#101-artefatos-de-acompanhamento-e-visao-geral-de-prontidao), a codificação das iterações já foi concluída (sem itens em `A fazer` ou `Em andamento`), restando: **20 RFs + `SETUP-01` `Concluído`** (Iterações 1 e 2 validadas), **28 RFs `Em validação`** (Iterações 3 e 4 aguardando homologação final de **Lucas Cordeiro**) e **1 RF `Em refinamento`** ([RF4812 · Aceitar termos de uso e privacidade](requisitos.md#rf4812), para fechamento da definição de menores de idade conforme [RN16](regras_negocio.md#rn16)).
* **Confirmação do recorte com o cliente:** O escopo consolidado de **49 RFs**, o adiamento dos 16 itens posteriores e a manutenção dos testes físicos fora da primeira entrega web foram acompanhados ao longo das iterações e formalizados com **Lucas Cordeiro** em **30/11/2026**.

---

<span id="4-requisitos-nao-funcionais-rnfs-essenciais-para-o-mvp"></span>

## 4. Condições Não Funcionais e Acessibilidade no MVP

<span id="obrigatorios-para-o-mvp"></span>
<span id="associados-a-rfs-do-mvp"></span>

A classificação vigente dos **17 Requisitos Não Funcionais** (`RNF01` a `RNF17` — divididos em *Obrigatório*, *Associado a RFs do MVP* e *Evolutivos*) é mantida exclusivamente em [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md) para evitar divergências de atualização.

### 4.1 Patamar Inicial de Acessibilidade ([RNF04](requisitos_nao_funcionais.md#rnf04))

Embora [RNF04 · Acessibilidade Digital](requisitos_nao_funcionais.md#rnf04) esteja classificado como **Evolutivo** em [requisitos_nao_funcionais.md](requisitos_nao_funcionais.md#rnf04) após validação com o treinador titular, a equipe estabeleceu boas práticas básicas de construção desde o MVP, postergando os critérios formais de auditoria WCAG para a onda evolutiva:

**Diretrizes Básicas Adotadas na Construção do MVP:**

* **Contraste visual:** Busca pela razão mínima de **4,5:1** entre texto/ícones essenciais e plano de fundo nos componentes principais (botões, formulários, status de treino e feedbacks).
* **Independência de cor:** Estados de treino e mensagens de erro exibem rótulos textuais e ícones explícitos, sem depender exclusivamente de cor.
* **Semântica básica:** Associação de `<label>` em formulários e ordem lógica de foco nos fluxos críticos de login, consulta de treino e envio de vídeo.

**Escopo Evolutivo Pós-MVP ([RNF04](requisitos_nao_funcionais.md#rnf04)):**

* Adequação formal integral à **WCAG 2.1 nível AA**, auditorias automatizadas (Lighthouse / axe DevTools), testes assistivos com leitores de tela e ajustes específicos levantados após a rodada de validação com os atletas.

<span id="historico-de-revisao"></span>

<details class="sj-document-details" markdown="1"><summary>Histórico de revisão</summary>

| Data | Versão | Descrição | Autor |
| :---: | :---: | :--- | :--- |
| 01/12/2026 | 1.6 | Ajuste da Seção 3.2 para registrar que apenas as Iterações 1 e 2 estão completamente validadas (`20 RFs + SETUP-01` `Concluído`), com `28 RFs` das Iterações 3 e 4 em `Em validação` e `1 RF` (`RF4812`) `Em refinamento`. | Equipe Space Jam |
| 30/11/2026 | 1.5 | Correção da formatação Markdown das listas da página; inclusão da evidência do WhatsApp (30/11/2026) sobre o adiamento dos testes físicos (§3.1); alinhamento com o atendimento a menores de idade com consentimento do responsável conforme RN16 e Termos v1.0 (§2.3); atualização da Seção 3.2 com as 3 duplas mistas (Guilherme, Thiago e Paulo no Backend; Luiz, Júlia e Anderson no Frontend) e estimativa de integração/testes/validação. | Equipe Space Jam |
| 30/11/2026 | 1.4 | Consolidação do MVP em 4 iterações (09/nov a 08/dez/2026, ciclos C8 a C11 do `cronograma.md`) conforme o quadro atualizado do Miro e recálculo da capacidade média para 12,25 RFs/iteração (§3.2). | Equipe Space Jam |
| 30/11/2026 | 1.3 | Alinhamento do horizonte de execução e encerramento do MVP ao `cronograma.md` e registro explícito de que a redução de valor de negócio e o adiamento do módulo de testes físicos (`RF1216`, `RF1217`, `RF4803` e `RF4811`) foram reavaliados e acordados em reuniões com o treinador Lucas (§3.1). | Equipe Space Jam |
| 16/11/2026 | 1.2 | Atualização para 65 RFs no catálogo e 49 RFs no MVP (40 em Q1 e 9 em Q2) com registro dos CTs de RF3608 (2,37), RF3609 (2,00) e RF3610 (1,60); revisão da conclusão de viabilidade (§3.2); alinhamento com RN01–RN25 e RNF01–RNF17. | Equipe Space Jam |
| 14/11/2026 | 1.1 | Remoção de informações duplicadas com `backlog.md` e `requisitos_nao_funcionais.md`; consolidação do recorte inicial, detalhamento das rubricas de Critério Técnico e Esforço no cálculo de CT, mapeamento determinístico VB/MoSCoW, confronto de capacidade/prazo e patamar mínimo de acessibilidade (RNF04). | Equipe Space Jam |
| 13/10/2026 | 0.2 | Ajuste da regra de corte (Must Have + Should Have com CT < 3) e conciliação inicial com o catálogo. | Guilherme Ferreira Mendes |
| 11/10/2026 | 0.1 | Criação inicial da especificação do Mínimo Produto Viável. | Guilherme Ferreira Mendes |

</details>