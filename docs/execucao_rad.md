
# Aplicação do RAD no Space Jam

## Visão geral

O Space Jam adota uma abordagem híbrida, com ciclo de vida
iterativo e incremental e utilização do processo
Rapid Application Development (RAD).

A definição e a justificativa do processo estão disponíveis
na página de [Engenharia de Software](estrategia.md).

Esta página apresenta a aplicação efetiva do processo,
relacionando as atividades realizadas, os resultados
obtidos, as evidências e as adaptações ocorridas durante
o desenvolvimento.

!!! info "Organização da documentação"

    - **Processo:** [Estratégia de Engenharia de Software](estrategia.md).
    - **Planejamento e evidências:** [Cronograma](cronograma.md).
    - **Escopo:** [MVP](mvp.md) e [Backlog](backlog.md).
    - **Critérios de prontidão e conclusão:** [DoR e DoD](dor_dod.md).
    - **Decisões anteriores:** [Histórico e Decisões](historico.md).

## 1. Aplicação das etapas do RAD

<div class="grid cards sj-tech-cards" markdown>

-   **Requirements Planning**

    ---

    Compreensão das necessidades, definição e refinamento
    dos requisitos, priorização e preparação dos itens
    para desenvolvimento.

-   **User Design**

    ---

    Representação das funcionalidades por protótipos,
    discussão dos fluxos e refinamento da solução
    a partir das avaliações.

-   **Construction**

    ---

    Desenvolvimento das funcionalidades, integração,
    revisão de código e verificação dos critérios
    de aceitação.

-   **Cutover**

    ---

    Disponibilização dos incrementos, demonstração,
    avaliação pelo cliente, correções e implantação
    da versão acordada.

</div>

As etapas não foram conduzidas como uma sequência rígida
e isolada em todos os ciclos. A intensidade de cada
atividade variou conforme as necessidades do projeto,
as dependências técnicas e a disponibilidade dos envolvidos.

## 2. Evolução da execução

| Ciclos | Foco predominante | Resultado |
| --- | --- | --- |
| C1–C3 | Requirements Planning | Visão do produto, levantamento e refinamento inicial dos requisitos. |
| C4–C7 | User Design e refinamento | Protótipos, revisão documental e reorganização do desenvolvimento. |
| C8 | Construction — Iteração 1 | Base técnica, acesso e biblioteca de exercícios. |
| C9 | Construction — Iteração 2 | Perfil, acompanhamento e organização dos treinamentos. |
| C10 | Construction e Cutover parcial | Entrega conjunta das iterações 3 e 4 e demonstração. |
| C11 | Refinamento e Construction | Correções e tratamento das pendências. |
| C12 | Cutover | Homologação e implantação planejadas. |

Consulte a [linha do tempo completa](cronograma.md#61-linha-do-tempo-e-status-c1-a-c12)
para verificar os períodos, os estados e os resultados
registrados em cada ciclo.

## 3. Planejamento inicial e refinamento — C1 a C7

??? abstract "C1 — Visão inicial do produto"

    A equipe estruturou o entendimento inicial do problema,
    da solução pretendida e dos impactos sociais do produto.

    **Resultados e evidências**

    - [Cenário atual](cenario_atual.md).
    - [Solução proposta](solucao.md).
    - [Intervenção social](intervencao_social.md).

??? abstract "C2 — Diagnóstico com o cliente"

    A reunião de 17/09 permitiu aprofundar a compreensão
    da rotina do treinador e iniciar a identificação
    das necessidades do acompanhamento esportivo.

    **Resultado:** direcionamento dos fluxos prioritários
    e identificação de dúvidas para refinamento posterior.

    [Ata de 17/09](atas/2026-09-17-lucas.md)

??? abstract "C3 — Análise e priorização"

    Os requisitos foram discutidos com Lucas, incluindo
    atribuição de valor de negócio e esclarecimento
    dos comportamentos esperados.

    **Resultado:** refinamento dos fluxos de cadastro,
    execução dos exercícios, envio de vídeos e comunicação.

    Permaneceram pendências relacionadas aos requisitos
    não funcionais, às permissões e ao recorte do MVP.

    [Ata de 26/09](atas/2026-09-26-lucas.md)

??? abstract "C4 — Prototipação de baixa fidelidade"

    Foi elaborado um protótipo do fluxo principal
    para representar a solução proposta.

    **Resultado:** representação inicial das interfaces
    e dos fluxos de utilização.

    O retorno positivo atribuído ao cliente ainda
    necessita de confirmação por registro formal.

    [Protótipo de baixa fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=31-864)

??? abstract "C5 — Adaptação do planejamento"

    A preparação da base técnica, inicialmente prevista
    para este ciclo, não foi executada no período.

    A equipe direcionou o trabalho para ajustes na
    documentação decorrentes dos feedbacks recebidos.

    **Impacto:** transferência da preparação técnica
    para o C8.

    A ausência da entrega técnica não significa ausência
    de atividades no ciclo.

??? abstract "C6 — Prototipação de alta fidelidade"

    A equipe produziu a representação de alta fidelidade
    e realizou ajustes nos artefatos do projeto.

    **Resultados:**

    - Refinamento da representação da solução.
    - Revisão do recorte do MVP.
    - Transferência das atividades de cadastro para C8.

    A confirmação formal do retorno sobre o protótipo
    apresentado em 29/10 permanece pendente.

    [Protótipo de alta fidelidade](https://www.figma.com/design/HJ5ukxYtbpQDmzD2OO7Jw3/Space-Jam?node-id=168-1123)

    [Ata de 31/10](atas/2026-10-31-lucas.md)

??? abstract "C7 — Padronização e rastreabilidade"

    O ciclo foi direcionado ao tratamento das inconsistências
    documentais e à organização dos artefatos.

    **Resultado:** refinamento da documentação que orienta
    os ciclos posteriores de construção.

    Não houve validação direta com o cliente neste ciclo,
    conforme o registro do cronograma.

    [Catálogo de requisitos](requisitos.md) ·
    [Backlog](backlog.md)

## 4. Execução das iterações de desenvolvimento

A organização das funcionalidades em quatro iterações
orientou a construção incremental do MVP.

A relação entre requisitos, responsáveis, revisores,
capacidade e evidências técnicas está disponível no
[detalhamento dos ciclos](cronograma.md#62-detalhamento-dos-ciclos-c8-a-c12).

!!! note "Validação retrospectiva dos protótipos"

    Os formulários referentes às quatro iterações foram
    respondidos por Lucas em 30/11/2026, após os períodos
    de construção correspondentes.

    Essas avaliações constituem evidências de validação
    dos protótipos, mas não demonstram que a avaliação
    formal ocorreu antes da implementação.

    Também não substituem os testes e a homologação
    do software construído.

### 4.1 Iteração 1 — C8

**Período:** 09/11 a 15/11/2026.

**Objetivo:** estabelecer a estrutura necessária ao
desenvolvimento e disponibilizar os fluxos iniciais.

=== "Requirements Planning"

    A equipe organizou as histórias de usuário e os
    requisitos selecionados para a primeira iteração.

    O planejamento considerou as dependências da
    infraestrutura, autenticação e biblioteca de exercícios.

    **Evidências**

    - [Ata da equipe de 09/11](atas/2026-11-09-equipe.md).
    - [Backlog](backlog.md).
    - [Escopo de RFs por ciclo](cronograma.md#621-escopo-de-rfs-por-ciclo).

=== "User Design"

    Foram utilizadas as representações de alta fidelidade
    dos fluxos previstos para a iteração.

    A avaliação formal posterior contemplou cadastro,
    acesso, saída da conta e biblioteca de exercícios.

    **Resultado da avaliação de 30/11:** aprovação
    do protótipo sem necessidade de ajustes.

    [Formulário de validação da Iteração 1](https://drive.google.com/file/d/1eW2qO_mK30oWq36yHqaPYlY-OaLCYoE7/view?usp=sharing)

=== "Construction"

    O trabalho compreendeu a preparação dos ambientes
    frontend e backend e o desenvolvimento das
    funcionalidades iniciais.

    **Entregas registradas**

    - Configuração da base técnica.
    - Cadastro e autenticação.
    - Biblioteca de exercícios.

    **Evidências**

    [Consultar PRs e evidências do C8](cronograma.md#64-catalogo-de-evidencias-por-ciclo).

=== "Cutover"

    O cronograma registra a preparação da disponibilização
    em homologação para os ciclos seguintes.

    Não há, nos registros consultados, confirmação
    suficiente de uma homologação individual do
    incremento da Iteração 1 durante o C8.

    A avaliação retrospectiva do protótipo permanece
    registrada separadamente.

**Resultado da iteração:** estabelecimento da base
necessária ao desenvolvimento dos demais fluxos.

### 4.2 Iteração 2 — C9

**Período:** 16/11 a 22/11/2026.

**Objetivo:** ampliar os recursos de acompanhamento
individual e organização dos treinos.

=== "Requirements Planning"

    O refinamento considerou as condições de privacidade,
    consentimento, permissões e dependências dos fluxos
    posteriores de vídeo e feedback.

    **Artefatos relacionados**

    - [Requisitos](requisitos.md).
    - [Requisitos não funcionais](requisitos_nao_funcionais.md).
    - [Regras de negócio](regras_negocio.md).
    - [Backlog](backlog.md).

=== "User Design"

    A representação contemplou os fluxos de perfil,
    conta, planejamento, acompanhamento dos atletas,
    orientações e privacidade.

    **Resultado da avaliação de 30/11:** aprovação
    do protótipo sem necessidade de ajustes.

    [Formulário de validação da Iteração 2](https://drive.google.com/file/d/16tKdEbbLoPs6Dz8NScWNI8oQyoHheQsX/view?usp=drive_link)

=== "Construction"

    Foram encaminhadas entregas relacionadas ao perfil,
    acompanhamento dos atletas, planejamento e treinos.

    A rastreabilidade entre funcionalidades e alterações
    de código está registrada no catálogo de evidências.

    [Consultar PRs e evidências do C9](cronograma.md#64-catalogo-de-evidencias-por-ciclo).

=== "Cutover"

    A disponibilização em homologação consta na estratégia
    registrada para este período.

    Entretanto, ainda é necessário identificar a versão
    disponibilizada e o resultado de eventual avaliação
    individual do incremento com o cliente.

**Resultado da iteração:** ampliação das funcionalidades
de acompanhamento e preparação das dependências para
os fluxos seguintes.

### 4.3 Iterações 3 e 4 — C10

**Período:** 23/11 a 29/11/2026.

**Objetivo:** avançar na integração dos fluxos de
planejamento, execução de treinos, vídeos e feedback.

!!! info "Entrega conjunta"

    As iterações 3 e 4 mantiveram escopos individuais
    de requisitos, mas foram apresentadas conjuntamente
    no C10.

    A documentação considera essa execução conjunta
    sem pressupor duas homologações independentes.

=== "Requirements Planning"

    O trabalho foi direcionado às dependências entre
    os fluxos de execução, acompanhamento, comunicação
    e avaliação individual.

    A distribuição das funcionalidades de cada
    iteração permanece registrada no cronograma.

    [Escopo de RFs por ciclo](cronograma.md#621-escopo-de-rfs-por-ciclo).

=== "User Design"

    As representações contemplaram os fluxos de treino,
    históricos, dificuldade, vídeos, feedback e notificações.

    Os dois protótipos receberam aprovação sem
    necessidade de ajustes em 30/11.

    **Evidências**

    - [Validação do protótipo — Iteração 3](https://drive.google.com/file/d/1j_KNbACqMNesVyTwpjrSeZMZCBEzxZR4/view?usp=sharing).
    - [Validação do protótipo — Iteração 4](https://drive.google.com/file/d/1pq4nZcpy92dvFPuUjF0IBahlprEm06O8/view?usp=sharing).

=== "Construction"

    Os esforços de construção e integração abrangeram
    funcionalidades das duas iterações.

    **Exemplos de evidências de desenvolvimento**

    | Funcionalidade | PR |
    | --- | --- |
    | Status e conclusão do treino | [#132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) |
    | Edição de planejamento e treino | [#142](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/142) |
    | Histórico e orientações | [#143](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/143) |
    | Registro e edição da dificuldade | [#145](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145) |
    | Envio e consulta de vídeos | [#146](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146) |
    | Substituição de vídeo | [#148](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/148) |
    | Feedback e notificações | [#150](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/150) |

    [Consultar catálogo completo de evidências](cronograma.md#64-catalogo-de-evidencias-por-ciclo).

=== "Cutover"

    O cronograma registra a demonstração conjunta
    dos incrementos em 29/11/2026.

    | Informação | Registro |
    | --- | --- |
    | Data | 29/11/2026 |
    | Objeto | Incrementos das iterações 3 e 4 |
    | Cliente | Lucas Cordeiro |
    | Versão apresentada | Identificação técnica a complementar |
    | Ambiente utilizado | A complementar |
    | Demais participantes | A complementar |
    | Encaminhamento | Correções no C11 |

    A demonstração representa uma atividade de avaliação
    do incremento, mas não equivale à homologação
    definitiva do MVP.

**Resultado:** apresentação conjunta dos incrementos,
com encaminhamento de ajustes para o ciclo seguinte.

## 5. Refinamento e correções — C11

**Período:** 30/11 a 06/12/2026.

**Situação:** em andamento.

O ciclo foi destinado ao tratamento das pendências
resultantes da entrega conjunta anterior, sem previsão
de ampliação do escopo funcional.

| Etapa RAD | Atividade |
| --- | --- |
| Requirements Planning | Análise e priorização das pendências. |
| User Design | Refinamento das interfaces afetadas pelas correções, quando necessário. |
| Construction | Correção dos problemas e verificação dos comportamentos afetados. |
| Cutover | Preparação da versão para homologação final. |

**Evidências de alterações registradas**

- [PR #151](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/151).
- [PR #155](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/155).
- [PR #161](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/161).

Os resultados finais das correções e dos testes devem
ser registrados após a conclusão das respectivas
atividades.

## 6. Homologação e implantação — C12

**Período planejado:** 07/12 a 08/12/2026.

**Situação:** pendente.

O último ciclo concentra as atividades de preparação,
avaliação e disponibilização da versão acordada.

### Atividades previstas

- Verificação dos critérios de aceitação.
- Testes dos fluxos integrados.
- Verificação das permissões e requisitos não funcionais.
- Homologação assistida com Lucas.
- Tratamento de problemas críticos identificados.
- Implantação da versão acordada.
- Registro das limitações e evoluções futuras.

### Registro da homologação

| Informação | Resultado |
| --- | --- |
| Data efetiva | A registrar |
| Versão ou commit apresentado | A registrar |
| Ambiente e endereço de acesso | A registrar |
| Participantes | A registrar |
| Funcionalidades avaliadas | A registrar |
| Resultado dos testes | A registrar |
| Retorno do cliente | A registrar |
| Pendências identificadas | A registrar |
| Decisão de homologação | A registrar |
| Evidência de implantação | A registrar |

!!! warning "Atividades planejadas"

    As informações desta seção representam o planejamento
    do C12. Sua conclusão depende da realização das
    atividades e do registro das respectivas evidências.

## 7. Feedback e evolução dos requisitos

### 7.1 Registro da execução sem obrigatoriedade de vídeo

Este caso demonstra a influência das necessidades
apresentadas pelo cliente no refinamento dos requisitos
e na organização dos fluxos de desenvolvimento.

| Etapa | Registro |
| --- | --- |
| Necessidade | Acompanhar a realização dos exercícios mesmo fora dos encontros presenciais. |
| Questão analisada | Dependência entre registro da execução e envio de vídeo. |
| Alternativa discutida | Permitir o acompanhamento da execução independentemente do envio de mídia. |
| Retorno do cliente | Em 26/09, Lucas esclareceu que o atleta deveria poder registrar a conclusão e suas dificuldades sem enviar vídeo. |
| Decisão | Tratar o vídeo como recurso complementar e opcional. |
| Efeito | Refinamento dos requisitos e separação dos fluxos de execução e comunicação por vídeo. |
| Construção | Implementações registradas para execução, dificuldade e envio de vídeos. |
| Validação | Aprovação retrospectiva dos protótipos das iterações correspondentes. |

**Evidência da discussão**

[Ata de 26/09 — Status do exercício e envio opcional de vídeo](atas/2026-09-26-lucas.md#trechos-de-referencia).

**Evidências relacionadas à construção**

- [PR #132 — Status e conclusão de treino](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132).
- [PR #145 — Dificuldade](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145).
- [PR #146 — Envio e consulta de vídeo](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146).

A confirmação do comportamento integrado, incluindo
a possibilidade de concluir atividades sem vídeo,
depende da verificação dos critérios de aceitação
e dos testes correspondentes.

### 7.2 Sugestão de biblioteca de treinos

Durante a avaliação dos protótipos das iterações 1 e 2,
realizada em 30/11, Lucas sugeriu a inclusão de uma
biblioteca de treinos.

A sugestão foi registrada como possibilidade de evolução
do produto, sem alteração imediata do recorte do MVP.

| Informação | Registro |
| --- | --- |
| Origem | Formulários de avaliação dos protótipos. |
| Sugestão | Biblioteca de treinos. |
| Encaminhamento | Evolução futura. |
| Impacto no MVP | Sem alteração do escopo vigente. |

Os registros das avaliações estão disponíveis no
[cronograma](cronograma.md#61-linha-do-tempo-e-status-c1-a-c12).

## 8. Rastreabilidade da construção e integração

O código e as alterações de desenvolvimento estão
disponíveis no repositório do projeto.

[Repositório Space Jam](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam)

[Pull Requests do projeto](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pulls)

O catálogo de evidências do cronograma estabelece
ligações entre ciclos, histórias de usuário, requisitos,
alterações de código e capturas das interfaces.

[Catálogo de evidências por ciclo](cronograma.md#64-catalogo-de-evidencias-por-ciclo).

### Critérios para caracterização de um incremento

| Evidência | Finalidade |
| --- | --- |
| História e requisito | Identificar o comportamento planejado. |
| Pull Request ou commit | Identificar as alterações realizadas. |
| Registro de revisão | Evidenciar a análise das alterações. |
| Resultado de testes | Verificar o comportamento implementado. |
| Evidência de integração | Verificar a comunicação entre os componentes. |
| Aplicação da DoD | Avaliar as condições de conclusão. |
| Avaliação do cliente | Validar a adequação da solução às necessidades. |

A existência de um PR ou captura de tela, isoladamente,
não comprova o atendimento integral dos critérios
de aceitação.

Os registros de revisão, testes e integração devem
ser associados às funcionalidades correspondentes.

## 9. Adaptações e limitações do processo

| Adaptação | Efeito na execução |
| --- | --- |
| Priorização da documentação nos ciclos iniciais | Postergação de atividades técnicas. |
| Preparação técnica transferida para C8 | Reorganização das dependências de construção. |
| Revisão do escopo | Concentração dos esforços nas funcionalidades do MVP. |
| Entrega conjunta das iterações 3 e 4 | Concentração das atividades de integração e demonstração no C10. |
| Avaliação retrospectiva dos protótipos | Formalização posterior do retorno do cliente. |
| C11 destinado a correções | Priorização da estabilização do incremento. |
| C12 reservado à homologação | Concentração das atividades finais de avaliação e implantação. |

Essas adaptações demonstram que a execução do processo
não correspondeu integralmente à previsão inicial.

Os motivos e efeitos das mudanças de planejamento
estão registrados no [Cronograma](cronograma.md)
e devem ser complementados no
[Histórico e Decisões](historico.md).

## 10. Considerações sobre a execução

A aplicação do RAD no Space Jam combinou atividades
de planejamento de requisitos, prototipação,
construção incremental e avaliação da solução.

A execução apresentou adaptações em relação à
estratégia inicial, especialmente na distribuição
dos ciclos e no momento das avaliações formais.

A continuidade do acompanhamento deve priorizar
a verificação das funcionalidades integradas,
o tratamento das pendências e a homologação
da versão final.

??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor |
    | --- | --- | --- | --- |
    | 01/12/2026 | 1.0 | Estruturação das evidências de aplicação do RAD, relacionando planejamento, execução, validação e adaptações dos ciclos. | Júlia Amanda |
