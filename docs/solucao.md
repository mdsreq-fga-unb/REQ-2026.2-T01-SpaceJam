# 2. Solução Proposta



## 2.1 Objetivo Geral do Produto

!!! abstract "Objetivo Geral (OG)"
    Tornar mais eficiente o acompanhamento individual dos
    atletas de Lucas, por meio de uma aplicação web responsiva
    capaz de centralizar informações de perfil, resultados de
    testes, planejamento, exercícios, treinos e histórico
    de evolução.

### Proposta de valor

| Público | Contribuição da solução |
| --- | --- |
| Treinador | Acompanhar o progresso individual, identificar necessidades de melhoria e adaptar os treinamentos. |
| Atleta | Consultar suas atividades, receber orientações e acompanhar sua evolução de forma organizada. |

### Acompanhamento remoto

Como complemento aos encontros presenciais, o MVP contempla
o envio privado e opcional de vídeos associados aos exercícios,
permitindo que o treinador forneça feedback individualizado.

Os critérios de aceitação, limites de armazenamento e
procedimentos de privacidade devem ser refinados e validados
ao longo das iterações com o cliente.

!!! note "Limites da solução"
    O acompanhamento remoto não substitui a análise presencial
    do treinador. A plataforma funciona como um recurso
    complementar de organização, acompanhamento e comunicação.

A figura a seguir representa o cenário futuro apoiado pela
solução proposta.

![Rich Picture do cenário futuro apoiado pela solução proposta](imagens/rich_picture_cenario_futuro.png){:  width="667" height="365" }


*Figura 4 — Rich Picture do cenário futuro apoiado pela solução proposta.*



## 2.2 Objetivos Específicos (OE) do Produto

Os objetivos específicos abrangem o produto completo. Cada objetivo apresenta sua cobertura na primeira entrega e as funcionalidades reservadas para evolução posterior.

!!! info "Delimitação do escopo"
    Consulte o [MVP](mvp.md), a [Seção 2.3](#escopo-inicial-do-produto) e o [registro da exclusão dos testes físicos](#exclusao-testes-fisicos) para compreender as justificativas do recorte.

### OE1 — Centralizar as informações dos atletas

Consolidar dados de perfil, testes, planejamento e treinos para facilitar a consulta do histórico individual e a comparação da evolução dos atletas.

=== "MVP"

    **Cobertura parcial, sem testes físicos.**

    - Perfil do atleta: [RF1107](requisitos.md#rf1107), [RF4802](requisitos.md#rf4802) e [RF4810](requisitos.md#rf4810).
    - Objetivos: [RF4808](requisitos.md#rf4808).
    - Histórico de lesões: [RF1111](requisitos.md#rf1111).
    - Planejamentos e treinos realizados: [RF2304](requisitos.md#rf2304), [RF2311](requisitos.md#rf2311) e [RF4807](requisitos.md#rf4807).

    A evolução individual é acompanhada pelo histórico de treinos, sem comparação longitudinal dos resultados de testes físicos.

=== "Pós-MVP"

    - Registro e consulta dos resultados de testes de aptidão física: [RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4803](requisitos.md#rf4803) e [RF4811](requisitos.md#rf4811).
    - Comparação de treinamentos: [RF2305](requisitos.md#rf2305).

### OE2 — Apoiar a organização dos treinamentos

Reunir objetivos, registros de lesões, resultados de testes, exercícios e orientações para auxiliar o treinador no planejamento e na adaptação das atividades.

A responsabilidade pelas adaptações permanece com o treinador, sem recomendações ou decisões automatizadas pelo sistema.

=== "MVP"

    **Cobertura sem utilização de resultados de testes físicos.**

    - Consulta dos objetivos e do histórico de lesões dos atletas.
    - Exercícios, orientações e erros comuns: [RF2413](requisitos.md#rf2413), [RF2416](requisitos.md#rf2416) e [RF2419](requisitos.md#rf2419).
    - Planejamentos e treinos: [RF2301](requisitos.md#rf2301) e [RF2307](requisitos.md#rf2307).
    - Registro da dificuldade em escala de 1 a 5 e relato escrito do atleta: [RF1213](requisitos.md#rf1213) e [RF3608](requisitos.md#rf3608).

=== "Pós-MVP"

    - Utilização dos resultados de testes físicos para subsidiar a adaptação dos treinamentos.
    - Associação de planejamentos e exercícios aos objetivos: [RF2303](requisitos.md#rf2303) e [RF2415](requisitos.md#rf2415).
    - Filtragem de exercícios por fundamento: [RF2414](requisitos.md#rf2414).

### OE3 — Apoiar a comunicação e o feedback individual

Disponibilizar um recurso complementar de acompanhamento que permita relacionar o exercício, o vídeo enviado pelo atleta e o feedback privado do treinador.

=== "MVP"

    **Cobertura do fluxo central.**

    - Envio e substituição de vídeos: [RF3501](requisitos.md#rf3501) e [RF3502](requisitos.md#rf3502).
    - Consulta dos vídeos pelo treinador: [RF4805](requisitos.md#rf4805).
    - Registro, edição e notificação do feedback: [RF3604](requisitos.md#rf3604), [RF3605](requisitos.md#rf3605) e [RF3607](requisitos.md#rf3607).
    - Consulta pelo atleta: [RF4804](requisitos.md#rf4804) e [RF4806](requisitos.md#rf4806).
    - Relato do atleta: [RF3608](requisitos.md#rf3608)–[RF3610](requisitos.md#rf3610).

=== "Pós-MVP"

    - Exclusão de vídeos: [RF3503](requisitos.md#rf3503).
    - Exclusão de feedbacks: [RF3606](requisitos.md#rf3606).

### OE4 — Preservar a privacidade das informações

Proteger as informações pessoais, os conteúdos em vídeo e as orientações individuais dos atletas.

=== "MVP"

    **Cobertura do fluxo central.**

    - Diferenciação dos perfis de acesso e isolamento das informações conforme o vínculo treinador–atleta: [RN02](regras_negocio.md#rn02) e [RN03](regras_negocio.md#rn03).
    - Aceite dos termos de uso e privacidade: [RF4812](requisitos.md#rf4812).
    - Solicitação de exclusão dos próprios dados: [RF4813](requisitos.md#rf4813).
    - Consentimento dos responsáveis legais pelos atletas menores de idade: [RF1101](requisitos.md#rf1101) e [RN16](regras_negocio.md#rn16).

    #### Procedimento de consentimento

    O procedimento utiliza o [Termo de Consentimento v1.0](https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing).

    1. O responsável legal assina o termo.
    2. O treinador arquiva o documento.
    3. O atleta declara a entrega do termo durante o cadastro.

    Consulte a [Seção 2.6.2](#publico-menor-e-recorte-do-piloto) para o detalhamento do procedimento.

=== "Pós-MVP"

    - Automação completa do módulo parental na plataforma: [RF4814](requisitos.md#rf4814).

    Consulte a [Seção 2.6.2](#publico-menor-e-recorte-do-piloto).



## 2.3 Características do Produto

As características apresentadas a seguir foram definidas considerando os objetivos específicos do produto e as necessidades identificadas no contexto do cliente.




<div class="cp-expandable-grid" markdown="1">

??? abstract "CP1 — Gestão das informações do atleta"

    **OE principal:** OE1

    **Contribuição secundária:** OE2

    **Descrição**

    Centralizar informações de perfil, objetivos, histórico de lesões e resultados de testes de cada atleta.

    **Valor de negócio principal**

    Facilitar o acesso, a organização e a consulta das informações individuais.

??? abstract "CP2 — Acompanhamento da evolução"

    **OE principal:** OE1

    **Contribuição secundária:** OE2

    **Descrição**

    Reunir informações históricas de testes e treinos para apoiar a consulta da evolução individual dos atletas.

    **Valor de negócio principal**

    Apoiar a análise da trajetória de desempenho ao longo do tempo.

??? abstract "CP3 — Planejamento e acompanhamento dos treinos"

    **OE principal:** OE2

    **Contribuição secundária:** OE1

    **Descrição**

    Apoiar o registro, a organização e a consulta do planejamento e dos treinos realizados pelos atletas.

    **Valor de negócio principal**

    Facilitar o acompanhamento da rotina e do planejamento de treinamento.

??? abstract "CP4 — Biblioteca de exercícios"

    **OE principal:** OE2

    **Contribuição secundária:** OE1

    **Descrição**

    Organizar exercícios por objetivos e fundamentos, incluindo orientações, erros comuns e materiais demonstrativos.

    **Valor de negócio principal**

    Facilitar a seleção, organização e compreensão dos exercícios.

??? abstract "CP5 — Envio privado de vídeos"

    **OE principal:** OE3

    **Contribuição secundária:** OE4

    **Descrição**

    Permitir que o atleta envie, de forma opcional, um vídeo relacionado à execução de um exercício.

    **Valor de negócio principal**

    Criar um canal complementar de acompanhamento remoto.

??? abstract "CP6 — Feedback privado do treinador"

    **OE principal:** OE3

    **Contribuição secundária:** OE4

    **Descrição**

    Permitir que o treinador registre um feedback vinculado ao vídeo e ao exercício enviado pelo atleta.

    **Valor de negócio principal**

    Melhorar a comunicação e o acompanhamento entre treinador e atleta.

??? abstract "CP7 — Perfis distintos de acesso"

    **OE principal:** OE4

    **Contribuição secundária:** OE3

    **Descrição**

    Diferenciar os acessos e permissões entre treinador e atleta.

    **Valor de negócio principal**

    Garantir que cada usuário visualize somente as informações pertinentes ao seu perfil.

??? abstract "CP8 — Privacidade de dados, vídeos e feedbacks"

    **OE principal:** OE4

    **Contribuição secundária:** OE1

    **Descrição**

    Restringir o acesso aos dados, vídeos e feedbacks individuais de cada atleta.

    **Valor de negócio principal**

    Proteger a confidencialidade das informações armazenadas.

</div>




### Escopo inicial do produto {#escopo-inicial-do-produto}

Nesta etapa do projeto, foram identificadas como capacidades prioritárias da solução a gestão das informações dos atletas, o planejamento e acompanhamento dos treinos, a biblioteca de exercícios, o acompanhamento da evolução e os mecanismos de comunicação e feedback individual.

As oito características (CP1 a CP8) descrevem o **produto completo**. O [MVP](mvp.md) não cobre todas elas integralmente: CP1 e CP2 entram apenas em parte, porque o módulo de testes de aptidão física foi transferido para o pós-MVP ([MVP §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)). A tabela a seguir mostra a cobertura de cada característica no MVP, com base no recorte de 49 RFs do [Backlog](backlog.md).

| ID | Cobertura no MVP | O que entra no MVP | O que fica para o pós-MVP |
|---|---|---|---|
| CP1 | **Parcial** | Cadastro e perfil (altura, peso, envergadura, objetivos e contato), histórico de lesões e consultas do perfil pelo treinador e pelo atleta ([RF1101](requisitos.md#rf1101), [RF1107](requisitos.md#rf1107), [RF1111](requisitos.md#rf1111), [RF4802](requisitos.md#rf4802), [RF4808](requisitos.md#rf4808), [RF4810](requisitos.md#rf4810)). | **Resultados de testes de aptidão física**: registro, edição e consulta ([RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4803](requisitos.md#rf4803), [RF4811](requisitos.md#rf4811)). Exclusão do perfil do aluno ([RF1106](requisitos.md#rf1106)). |
| CP2 | **Parcial** | Evolução por **adesão e execução**: histórico de planejamentos e de treinos, status e conclusão, dificuldade de 1 a 5 e relato do atleta ([RF2304](requisitos.md#rf2304), [RF2311](requisitos.md#rf2311), [RF4807](requisitos.md#rf4807), [RF2312](requisitos.md#rf2312), [RF1215](requisitos.md#rf1215), [RF1213](requisitos.md#rf1213), [RF1212](requisitos.md#rf1212), [RF3608](requisitos.md#rf3608)). | Evolução por **desempenho físico medido** (resultados de testes ao longo do tempo) e comparação de treinamentos ([RF2305](requisitos.md#rf2305), CT 3,08). O MVP também não mantém histórico das medidas do perfil: [RF1107](requisitos.md#rf1107) guarda somente o valor atual. |
| CP3 | **Integral no fluxo central** | Cadastro, edição e consulta de planejamentos e treinos ([RF2301](requisitos.md#rf2301), [RF2302](requisitos.md#rf2302), [RF2307](requisitos.md#rf2307), [RF2308](requisitos.md#rf2308), [RF2310](requisitos.md#rf2310), [RF4809](requisitos.md#rf4809), [RF2306](requisitos.md#rf2306)). | Associação de planejamento a objetivo ([RF2303](requisitos.md#rf2303)) e exclusão de planejamento ([RF2309](requisitos.md#rf2309)). |
| CP4 | **Integral no fluxo central** | Cadastro, edição, consulta e pesquisa de exercícios, com orientações e erros comuns ([RF2413](requisitos.md#rf2413), [RF2416](requisitos.md#rf2416), [RF2418](requisitos.md#rf2418)–[RF2422](requisitos.md#rf2422), [RF2424](requisitos.md#rf2424)). | Filtro por fundamento ([RF2414](requisitos.md#rf2414)), associação a objetivo ([RF2415](requisitos.md#rf2415)), miniatura do vídeo base ([RF2417](requisitos.md#rf2417)) e exclusão ([RF2423](requisitos.md#rf2423)). |
| CP5 | **Integral no fluxo central** | Envio, substituição e consulta de vídeos de execução ([RF3501](requisitos.md#rf3501), [RF3502](requisitos.md#rf3502), [RF4804](requisitos.md#rf4804), [RF4805](requisitos.md#rf4805)). | Exclusão de vídeo enviado ([RF3503](requisitos.md#rf3503)). |
| CP6 | **Integral no fluxo central** | Registro, edição, notificação e consulta do feedback, além do relato do atleta ([RF3604](requisitos.md#rf3604), [RF3605](requisitos.md#rf3605), [RF3607](requisitos.md#rf3607), [RF4806](requisitos.md#rf4806), [RF3608](requisitos.md#rf3608)–[RF3610](requisitos.md#rf3610)). | Exclusão de feedback ([RF3606](requisitos.md#rf3606)). |
| CP7 | **Integral no fluxo central** | Autenticação e perfis de treinador e atleta, com vínculo privado ([RF1102](requisitos.md#rf1102)–[RF1105](requisitos.md#rf1105), [RF1108](requisitos.md#rf1108), [RF1110](requisitos.md#rf1110), [RF4701](requisitos.md#rf4701)). | Edição do perfil do treinador ([RF1109](requisitos.md#rf1109)). |
| CP8 | **Integral no fluxo central** | Isolamento por vínculo ([RN02](regras_negocio.md#rn02), [RN03](regras_negocio.md#rn03)), aceite de termos ([RF4812](requisitos.md#rf4812)), exclusão dos próprios dados ([RF4813](requisitos.md#rf4813)) e consentimento do responsável pelo [Termo de Consentimento v1.0](https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing): o responsável assina, o treinador arquiva e o aluno declara a entrega no cadastro ([RF1101](requisitos.md#rf1101), [RN16](regras_negocio.md#rn16)). | **Automação completa do módulo parental** na plataforma: registro e validação documental do consentimento no sistema ([RF4814](requisitos.md#rf4814), CT 4,08). |

A seleção dessas capacidades foi fundamentada na análise de valor de negócio e esforço técnico realizada pela equipe. Ao longo das iterações do RAD, serão refinados os requisitos, as regras de negócio e os critérios de aceitação de cada funcionalidade, sem que esse refinamento represente, por si só, indefinição sobre a inclusão no MVP das capacidades marcadas acima.

No produto completo, as possibilidades consideradas para a solução incluem o gerenciamento do perfil dos atletas, o registro de testes (pós-MVP), o planejamento individual, a organização de exercícios, o histórico de treinos e a comunicação entre treinador e atleta.

Funcionalidades mais complexas, como análise automática de vídeo, ranking por frequência ou qualidade observada, métricas avançadas, suporte a turmas e expansão para outras modalidades esportivas, não fazem parte da definição inicial  da solução e poderão ser avaliadas posteriormente, caso sejam identificadas como necessidades relevantes e viáveis.



## 2.4 Tecnologias a Serem Utilizadas

A escolha das tecnologias considera o prazo da disciplina, o conhecimento técnico da equipe e a possibilidade de evolução futura do produto.

### Contexto de utilização

O Space Jam foi definido como uma aplicação web responsiva, acessível por computadores, smartphones e tablets, com interfaces adaptadas aos diferentes contextos de utilização.

| Usuário | Dispositivos | Principais atividades |
| --- | --- | --- |
| Treinador | Computadores e smartphones | Gerenciamento de atletas, consulta de informações, organização do planejamento, acompanhamento dos treinos e comunicação. |
| Atleta | Principalmente smartphones | Consulta de exercícios, orientações, planejamento e envio opcional de vídeos. |

### Stack tecnológica

<div class="grid cards sj-tech-cards" markdown>

-   **Frontend**

    ---

    **React**

    Desenvolvimento de interfaces responsivas, organizadas e compostas por componentes reutilizáveis.

-   **Backend**

    ---

    **Python · Django · Django REST Framework**

    Implementação das regras de negócio, gerenciamento de requisições, autenticação e comunicação com o banco de dados.

-   **Banco de dados**

    ---

    **PostgreSQL**

    Armazenamento estruturado das informações referentes aos atletas, testes, exercícios, planejamentos, treinos, vídeos e feedbacks.

-   **Controle de versão**

    ---

    **Git**

    Desenvolvimento colaborativo, acompanhamento das alterações e organização do código produzido pela equipe.

</div>

A especificação da stack tecnológica está relacionada ao [RNF02](requisitos_nao_funcionais.md#rnf02).

!!! note "Especificação e implementação"
    A definição das tecnologias orienta o desenvolvimento, mas não comprova, por si só, que todos os componentes estejam implementados ou integrados.

### Armazenamento de mídia

Considerando que o envio privado de vídeos integra o escopo do MVP, os arquivos de mídia serão armazenados separadamente dos dados estruturados da aplicação.

A tecnologia específica de armazenamento deverá ser definida considerando os seguintes critérios:

| Critério | Aspecto considerado |
| --- | --- |
| Custo | Viabilidade financeira do armazenamento. |
| Capacidade | Volume de arquivos armazenados. |
| Segurança | Proteção dos vídeos e das informações individuais. |
| Integração | Compatibilidade com a aplicação. |
| Gerenciamento | Facilidade de manutenção e administração dos arquivos. |

Os formatos e limites de mídia já declarados estão registrados no [RNF06](requisitos_nao_funcionais.md#rnf06) e no [RNF13](requisitos_nao_funcionais.md#rnf13).

Conforme a especificação, sua confirmação e verificação permanecem pendentes.

??? abstract "Aspectos técnicos a confirmar e verificar"

    **Características dos arquivos**

    - Tamanho máximo dos arquivos.
    - Duração máxima dos vídeos.
    - Formatos de arquivo aceitos.

    **Gerenciamento do armazenamento**

    - Políticas de exclusão dos arquivos.
    - Período de retenção dos vídeos.
    - Custos de armazenamento.

    **Segurança e privacidade**

    - Mecanismos de autenticação e controle de acesso.
    - Regras de acesso aos conteúdos individuais.
    - Necessidade de consentimento para o armazenamento e compartilhamento dos vídeos.
    - Procedimentos de autorização e consentimento, quando aplicável.
    - Eventual acesso dos responsáveis legais, considerando a participação de atletas menores de idade.

### Autenticação e controle de acesso

A aplicação contará com mecanismos de autenticação e controle de acesso, diferenciando as permissões dos perfis de treinador e atleta.

| Perfil | Permissões gerais |
| --- | --- |
| Atleta | Acessar suas próprias informações e os conteúdos relacionados aos seus treinamentos. |
| Treinador | Acessar as informações dos atletas sob seu acompanhamento. |

O detalhamento das permissões, das condições de acesso e das regras de privacidade está disponível nos seguintes artefatos:

- [Catálogo de requisitos](requisitos.md).
- [Requisitos não funcionais](requisitos_nao_funcionais.md).
- [Regras de negócio](regras_negocio.md).
- [Fluxo de consentimento no MVP](#publico-menor-e-recorte-do-piloto).




## 2.5 Pesquisa de Mercado e Análise Competitiva


Foram analisadas plataformas voltadas para treinamento esportivo, basquete, acompanhamento de atletas e feedback por vídeo. A análise tem como objetivo identificar capacidades presentes em soluções existentes e comparar essas capacidades com as características previstas para o produto proposto.

As plataformas analisadas foram **HomeCourt**, **Onform** e **TrainHeroic**.

| Plataforma | Link de Referência |
| :--- | :--- |
| **HomeCourt** | [https://www.homecourt.ai/](https://www.homecourt.ai/) |
| **Onform** | [https://onform.com/](https://onform.com/) |
| **TrainHeroic** | [https://www.trainheroic.com/](https://www.trainheroic.com/) |

A comparação deverá considerar critérios comuns às soluções analisadas, evitando comparar funcionalidades isoladas ou utilizar características presentes em apenas uma plataforma como único parâmetro de avaliação.



| Critério | HomeCourt | Onform | TrainHeroic | Produto proposto |
|---|---|---|---|---|
| Foco em basquete | Sim | Não | Não | Sim |
| Acompanhamento individual | Sim | Sim | Sim | Sim |
| Organização de treinos | Sim | Parcial | Sim | Sim |
| Biblioteca de exercícios | Sim | Não é o foco | Sim | Sim |
| Vídeos demonstrativos | Sim | Sim | Sim | Sim |
| Compartilhamento/análise de vídeos | Sim | Sim | Sim | Sim |
| Feedback individual | Sim | Sim | Sim | Sim |
| Histórico e acompanhamento | Sim | Sim | Sim | Sim |
| Personalização segundo o método do treinador | Não é o foco principal | Não é o foco principal | Não é o foco principal | Sim |
| Integração entre perfil, testes, planejamento e histórico | Parcial | Parcial | Parcial | Sim |

A análise das plataformas indica que existem soluções que oferecem recursos relacionados ao treinamento esportivo, exercícios, acompanhamento individual e vídeo. Entretanto, a proposta deste produto está direcionada ao contexto específico do acompanhamento realizado por Lucas, buscando centralizar informações de perfil, testes, planejamento, exercícios e histórico em um mesmo ambiente.


## 2.6 Viabilidade da Proposta

### Viabilidade técnica

A proposta é considerada viável no contexto da disciplina, principalmente devido à possibilidade de delimitação do escopo e priorização das funcionalidades essenciais para a construção de um MVP funcional.

O produto possui uma estrutura que pode ser dividida em módulos relativamente independentes, como cadastro de atletas, exercícios, planejamento, histórico, comunicação por vídeo e, no pós-MVP, testes de aptidão física. Essa divisão permite que a equipe desenvolva e valide as funcionalidades de maneira incremental e acrescente o módulo de testes sem refazer os demais.

As tecnologias propostas são amplamente utilizadas no desenvolvimento de aplicações web, o que reduz os riscos relacionados à implementação. Além disso, a arquitetura proposta permite que funcionalidades mais complexas sejam deixadas para etapas futuras sem comprometer o funcionamento do MVP.

### Envolvimento do cliente

Outro fator favorável é a possibilidade de contato com o cliente durante o desenvolvimento. A participação do treinador permitirá validar se as funcionalidades desenvolvidas correspondem ao seu método de trabalho.

### Viabilidade do escopo

O recorte do MVP foi definido para enfrentar a dificuldade de acompanhamento contínuo da evolução individual dos atletas, identificada durante a elicitação com o treinador. Para isso, o MVP combina a centralização das informações de perfil, lesões, objetivos e histórico de treinos com recursos de planejamento, acompanhamento de exercícios e comunicação remota. O registro e a consulta de resultados de testes de aptidão física **não fazem parte da entrega atual**: foram transferidos para o pós-MVP, conforme a [Seção 2.3](#escopo-inicial-do-produto) e o [registro da exclusão dos testes físicos](#exclusao-testes-fisicos).

A organização dos registros constitui a base para a consulta do histórico. No MVP, essa consulta mostra a adesão e a execução dos treinos; a comparação do desempenho físico medido depende do módulo de testes do pós-MVP. O planejamento e o fluxo de vídeos e feedback permitem ampliar o acompanhamento para além dos encontros presenciais. Dessa forma, essas funcionalidades são complementares e contribuem para o mesmo objetivo: tornar o acompanhamento esportivo mais organizado, contínuo e individualizado.

### Riscos e limitações

O principal risco está relacionado ao prazo da disciplina, especialmente no desenvolvimento do fluxo de vídeos e no gerenciamento adequado dos dados. Por esse motivo, em consonância com o escopo delimitado no item 2.3, funcionalidades de maior complexidade (como análise automática de vídeos, métricas avançadas, rankings e suporte a múltiplas turmas) foram mantidas fora do MVP inicial. Pelo mesmo motivo de foco no prazo, o módulo de testes de aptidão física e a automação do módulo parental ([RF4814](requisitos.md#rf4814), CT 4,08) também ficaram para o pós-MVP. No MVP, o consentimento dos responsáveis é atendido pelo Termo de Consentimento v1.0 ([Seção 2.6.2](#publico-menor-e-recorte-do-piloto)).

Considerando o escopo preliminar do MVP, as tecnologias propostas, a possibilidade de contato com o cliente e a priorização das funcionalidades essenciais, a equipe considera possível entregar um MVP funcional ao final do semestre.

### Detalhamento das Matrizes de Engenharia de Requisitos e Esforço Técnico

Para fundamentar empiricamente a viabilidade do projeto e orientar a priorização por ciclos do MVP, a equipe elaborou uma matriz quantitativa unificada de Engenharia de Requisitos:

- **Tabela 1 (Rastreabilidade e Valor de Negócio):** Associa cada Requisito Funcional aos Objetivos Específicos (ex.: `OE1 - CP1`), definindo seu escopo e quantificando o **Valor de Negócio** para garantir foco nas entregas de maior impacto.
- **Tabela 2 (Avaliação Individual de Esforço Técnico):** Consolida a estimativa de esforço atribuída individualmente pelos 6 integrantes (*Anderson, Júlia, Thiago, Guilherme, Luiz e Paulo*), calculando a média (`Média1`) para alinhar a complexidade real do código à capacidade do grupo.
- **Tabela 3 (Avaliação de Critério Técnico):** Pondera o nível de risco arquitetural e complexidade de domínio de cada funcionalidade segundo a pontuação de cada membro da equipe, servindo de subsídio direto para o planejamento do projeto e mitigação de riscos no cronograma.

👉 **[Acesse a Planilha Oficial de Esforço e Critério Técnico](https://drive.google.com/open?id=1NsXu36v7VtNlYdEkkLuny1TRThPGN5gy7tsmaVyjv-Y)**


### 2.6.1 Experiência Técnica e Disponibilidade da Equipe

A viabilidade de execução do MVP no prazo restrito da disciplina fundamenta-se na alocação estratégica e na complementaridade das competências técnicas dos 6 integrantes do grupo (*Anderson, Júlia, Thiago, Guilherme, Luiz e Paulo*):

- **Domínio da Stack Tecnológica:** A equipe conta com experiência prévia na construção de aplicações web utilizando a arquitetura proposta (API REST desacoplada em Python/Django, Frontend SPA com React/TypeScript e SGBD PostgreSQL). A experiência técnica declarada pela equipe pode apoiar a implementação. A viabilidade ainda depende da disponibilidade dos integrantes e da verificação dos fluxos de autenticação, permissões, isolamento de dados e integração.
- **Capacidade Operacional e Distribuição de Carga:** A equipe é composta por seis integrantes. A distribuição documentada de frentes, responsáveis e apoios está na [Seção 7](interacao_equipe_cliente.md#71-composicao-e-responsabilidades). Essa organização busca compartilhar conhecimento e reduzir impedimentos nos ciclos; a capacidade de execução precisa ser acompanhada com atividades e evidências.

### 2.6.2 Análise de Dependência e Envolvimento do Cliente (Lucas) e dos Atletas

Para assegurar que o projeto não seja paralisado por restrições externas de agenda, as dependências do contexto real foram mapeadas com estratégias claras de mitigação:

- **Disponibilidade e Dependência do Treinador (Lucas Cordeiro):** Como cliente e especialista de domínio, a dependência do treinador concentra-se no refinamento de regras de negócio, fornecimento do catálogo inicial de exercícios e homologação do fluxo presencial. Para evitar gargalos provocados pela rotina intensa de treinos do Lucas, a comunicação é mantida prioritariamente de forma assíncrona (WhatsApp e reuniões virtuais curtas no Teams), restringindo a necessidade de validação síncrona a marcos específicos (final de iteração/Review).
- **Dependência e Engajamento dos Atletas:** Os atletas são considerados usuários finais da plataforma, especialmente para consulta de treinamentos, acompanhamento da própria evolução e envio opcional de vídeos. Entretanto, nesta etapa eles **não respondem nem participam diretamente** da elicitação, dos testes ou das atividades de validação.

**Por que os atletas não participam diretamente.** Neste MVP, o treinador Lucas Cordeiro **representa a ótica do atleta**. Ele atua como intermediário operacional (é quem prescreve, acompanha e corrige os treinos) e como representante do contexto de uso, sendo o principal responsável por fornecer feedback sobre os requisitos e as entregas ao longo das iterações do RAD. A essa razão somam-se os cuidados com a imagem, os vídeos e os dados pessoais dos atletas, que são **menores de idade**. O Termo de Consentimento v1.0 autoriza o tratamento dos dados na plataforma, mas a participação direta em sessões de elicitação ou validação depende da intermediação de Lucas e da organização dessa etapa com a equipe, o que não ocorreu até o momento.

Essa estratégia reduz a dependência da disponibilidade dos atletas durante o desenvolvimento, mas apresenta como limitação a ausência de validação direta com os usuários finais. Por isso, as necessidades e os fluxos atribuídos aos atletas (consultar treinos e planejamento, enviar vídeos, compreender o feedback, registrar conclusão e dificuldade, usar o celular) permanecem como **premissas/hipóteses derivadas da visão do treinador** até uma validação futura com os atletas, prevista para as férias escolares do início do próximo ano (ver [acordo com o cliente](#acordo-com-o-cliente)). A situação de cada necessidade está na [Seção 1.7 — Necessidades atribuídas aos atletas](cenario_atual.md#necessidades-dos-atletas). A avaliação da usabilidade e da adequação das funcionalidades aos atletas fica restrita, nesta etapa, à perspectiva do treinador.

#### Acordo com o cliente sobre a construção da solução e a participação dos atletas {#acordo-com-o-cliente}

Por meio de análise e consenso em conjunto com o cliente, e considerando a disponibilidade e as restrições contextuais dos stakeholders apresentadas, a equipe e Lucas chegaram a um acordo comum: a solução foi pensada a partir da conversa direta com o treinador Lucas Cordeiro, que conhece bem o dia a dia dos treinos e ajuda a representar os alunos. Assim, é possível montar um sistema que funcione na prática mesmo sem consultar os atletas agora, especialmente porque muitos deles estão em época de provas escolares, trabalhos e ENEM. Com isso, a equipe cria uma base inicial clara e passa a testar o sistema aos poucos com os atletas quando eles tiverem tempo livre e condições de participar, o que deve acontecer nas férias escolares do início do ano.

Esse acordo explica por que as necessidades dos atletas continuam registradas como hipóteses nesta etapa: a validação direta foi **planejada para um momento posterior**, compatível com a rotina escolar dos atletas, e não descartada.

#### Público real menor de idade e fluxo de consentimento no MVP {#publico-menor-e-recorte-do-piloto}

O levantamento feito com o treinador indica que os atletas atendidos no contexto atual são **menores de idade, com 15 e 17 anos** ([Seção 1.6](cenario_atual.md#16-mapa-de-stakeholders) e [Seção 1.7](cenario_atual.md#17-segmentacao-de-clientes-usuarios-da-plataforma)). Lucas confirmou expressamente que **não é possível restringir o sistema a maiores de 18 anos** ([retorno do treinador](https://drive.google.com/file/d/1EBT7bSeFERx_H_HGcY5mm03jAbHnTr3a/view?usp=sharing)). Pela [RN16](regras_negocio.md#rn16), pelo art. 14 da LGPD e pelo ECA Digital, o tratamento de dados pessoais e de vídeos desses atletas exige o **consentimento prévio de um responsável legal**.

Por isso, o MVP **atende os atletas menores de idade** e adota o fluxo do [Termo de Consentimento para Tratamento de Dados de Atleta Menor de 18 Anos (v1.0 — 30/11/2026)](https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing):

1. o responsável legal preenche e assina o termo;
2. o responsável entrega o termo ao treinador, que o arquiva;
3. no cadastro ([RF1101](requisitos.md#rf1101), com data de nascimento conforme a [RN25](regras_negocio.md#rn25)), o aluno declara que o termo foi entregue.

Os Termos v1.0 foram **aprovados pelo treinador em 28/11/2026** ([registro de aprovação](https://docs.google.com/spreadsheets/d/1QTWPxoIPmDA4nXG3FR9wjfd79X6EfqcX_5r1GJ09e_g/edit?usp=sharing)).

O que fica no pós-MVP é apenas a **automação completa do módulo parental** ([RF4814](requisitos.md#rf4814), *Won't Have*, CT 4,08): registrar e validar o consentimento do responsável dentro da plataforma, substituindo o termo arquivado pelo treinador e a declaração do aluno ([MVP §2.3](mvp.md#23-regra-de-corte-e-excecoes-justificadas)). Com esse fluxo, os responsáveis legais já são partes interessadas diretas da operação do MVP, como signatários do termo.


## 2.7 Benefícios Esperados

Os benefícios estão separados em dois grupos: os que **podem ser demonstrados pelo MVP** e os que **dependem de funcionalidades do pós-MVP**. A separação segue a cobertura das características apresentada na [Seção 2.3](#escopo-inicial-do-produto).

### 2.7.1 Benefícios demonstráveis pelo MVP {#beneficios-demonstraveis-mvp}

**Para o treinador (cliente):**

- **Centralização das informações do atleta:** reunir perfil, objetivos, histórico de lesões, planejamentos, treinos, exercícios, vídeos e feedbacks em um único ambiente.
- **Redução da dispersão dos dados:** diminuir a necessidade de consultar Samsung Notes, Word, caderno e WhatsApp para localizar as informações de cada atleta.
- **Consulta do histórico de treinos:** consultar planejamentos passados, treinos realizados, status e conclusão de cada atleta.
- **Apoio à adaptação dos treinamentos:** usar a dificuldade percebida (escala de 1 a 5), o relato escrito do atleta e as correções registradas como subsídio para ajustar o planejamento. A decisão continua sendo do treinador.
- **Melhor organização dos exercícios:** criar e manter uma biblioteca estruturada de exercícios, com orientações, erros comuns e vídeos demonstrativos.
- **Maior rastreabilidade:** relacionar exercício, vídeo enviado pelo atleta e feedback do treinador.
- **Comunicação privada com os atletas:** disponibilizar orientações e feedbacks individuais de forma organizada e com acesso restrito.

**Para os atletas.** Os atletas reais, menores de idade, podem usar o MVP depois da entrega do Termo de Consentimento assinado pelo responsável (ver [Seção 2.6.2](#publico-menor-e-recorte-do-piloto)). Os benefícios abaixo derivam da visão do treinador e não foram validados diretamente com os atletas.

- acesso facilitado aos exercícios, orientações e vídeos demonstrativos;
- consulta do planejamento e dos treinos prescritos;
- visualização do próprio histórico de treinos;
- possibilidade de enviar, de forma opcional, vídeos para avaliação do treinador;
- recebimento de feedback individualizado e possibilidade de relatar dificuldades por escrito;
- maior privacidade dos dados, vídeos e feedbacks.

**Que parte da evolução o MVP permite acompanhar.** O MVP acompanha a evolução do atleta pela **adesão e execução dos treinos**: quais treinos foram feitos e concluídos, como a dificuldade percebida (1 a 5) muda ao longo do tempo, quais vídeos foram enviados e quais correções o treinador registrou. O MVP **não** acompanha a evolução por **desempenho físico medido** (por exemplo, jump height ou standing reach), porque não registra resultados de testes. Também **não mantém histórico das medidas do perfil**: altura, peso e envergadura ([RF1107](requisitos.md#rf1107)) guardam apenas o valor atual, sem série temporal para comparação.

### 2.7.2 Benefícios que dependem do pós-MVP {#beneficios-dependem-pos-mvp}

| Benefício esperado no produto completo | Funcionalidade necessária (pós-MVP) |
|---|---|
| Comparar a evolução do atleta por resultados de testes físicos ao longo do tempo | Registro, edição e consulta de testes de aptidão física ([RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4811](requisitos.md#rf4811)) |
| Permitir que o atleta visualize os próprios resultados de testes | [RF4803](requisitos.md#rf4803), que depende de [RF1216](requisitos.md#rf1216) |
| Usar os resultados de testes como subsídio para adaptar os treinamentos | Módulo de testes físicos ([RF1216](requisitos.md#rf1216), [RF4811](requisitos.md#rf4811)) |
| Comparar treinamentos entre períodos | [RF2305](requisitos.md#rf2305) (CT 3,08, acima do corte de complexidade) |
| Registrar e validar o consentimento dos responsáveis diretamente na plataforma, sem termo arquivado pelo treinador | Automação do módulo parental ([RF4814](requisitos.md#rf4814), [RN16](regras_negocio.md#rn16)) |
| Organizar planejamentos e exercícios por objetivo | [RF2303](requisitos.md#rf2303), [RF2415](requisitos.md#rf2415) |

Em termos gerais, o produto completo deverá reduzir o esforço do treinador para localizar dados individuais e acompanhar a evolução dos atletas, inclusive por medidas físicas. O MVP entrega a parte desse benefício relacionada à rotina de treino; a parte relacionada aos testes físicos depende do pós-MVP.

### 2.7.3 Registro da exclusão dos testes físicos do MVP {#exclusao-testes-fisicos}

**Evidências do cliente.** Na reunião de [26/09/2026](atas/2026-09-26-lucas.md), Lucas esclareceu que os testes físicos são realizados presencialmente e que o sistema deve registrar seus resultados. Na reunião de [08/10/2026](atas/2026-10-08-lucas.md#priorizacao-discutida), a consulta dos resultados de testes do atleta pelo treinador recebeu **valor de negócio 5**, e a consulta dos próprios resultados pelo atleta recebeu valor 3.

**Decisão de escopo.** Na consolidação de escopo de **13/10/2026** (registrada no [MVP §3.1](mvp.md#31-registro-de-decisao-sobre-testes-de-aptidao-fisica)), a equipe transferiu **integralmente** o módulo de testes de aptidão física (registro, edição e consulta de resultados: [RF1216](requisitos.md#rf1216), [RF1217](requisitos.md#rf1217), [RF4803](requisitos.md#rf4803) e [RF4811](requisitos.md#rf4811)) para o **pós-MVP, na primeira onda evolutiva**.

**Por que a decisão foi tomada:**

- **Priorizar o fluxo central da primeira entrega:** prescrição de treinos, envio de vídeos de execução e retorno do treinador. Esse fluxo atende ao acompanhamento à distância, apontado como necessidade principal no [problema central](cenario_atual.md#14-identificacao-da-oportunidade-ou-problema), e foi tratado como diferencial do produto na reunião de 08/10/2026.
- **Reduzir a complexidade do escopo** dentro do prazo da disciplina, mantendo o recorte de 49 RFs viável nas cinco iterações.
- **Manter o foco na rotina diária de treino** antes de incorporar medições físicas presenciais, que dependem de espaço, equipamentos, auxílio e padronização (ver [Seção 1.4](cenario_atual.md#14-identificacao-da-oportunidade-ou-problema)) e cujo formato de registro ainda precisa ser definido com o cliente.
- **Evitar uma consulta vazia:** a consulta de resultados ([RF4811](requisitos.md#rf4811)) depende do registro ([RF1216](requisitos.md#rf1216)). Mantê-la sem o registro produziria uma tela sem dados.

**Efeitos sobre a visão.** Os objetivos OE1 e OE2 e as características CP1 e CP2 ficam **parcialmente atendidos** no MVP, e os benefícios ligados à comparação por resultados de testes passam para a [Seção 2.7.2](#beneficios-dependem-pos-mvp).

**Relação com o acordo com o cliente.** A definição do recorte do MVP seguiu o [acordo firmado com Lucas](#acordo-com-o-cliente): construir primeiro uma base inicial clara, centrada na rotina de treino que o treinador conhece e representa, e incorporar as demais funcionalidades de forma incremental. O adiamento dos testes físicos é coerente com essa abordagem, já que eles dependem de medições presenciais cujo formato ainda precisa ser definido.

**Status: pendente de confirmação específica.** O acordo com o cliente trata da forma de construir a solução e da participação dos atletas, mas não há registro em ata de aceite formal de Lucas especificamente sobre a exclusão dos testes físicos. A própria [ata de 08/10/2026](atas/2026-10-08-lucas.md#revisao-documental-posterior) informa que a revisão de 13/10 não registra uma nova confirmação do cliente. Até esse aceite, a exclusão deve ser lida como decisão de escopo da equipe.

De maneira geral, o produto deverá contribuir para um acompanhamento mais organizado, individualizado e rastreável, funcionando como uma ferramenta de apoio ao trabalho presencial do treinador, sem substituir sua avaliação profissional durante os treinos.


!!! note "Histórico e evolução do escopo"
    As decisões anteriores, alterações de escopo e respectivas justificativas estão disponíveis no [Histórico e Decisões do Projeto](historico.md).

    Os registros históricos são preservados como evidências da evolução do produto, mesmo quando não representam mais o escopo vigente.

??? abstract "Histórico de revisão"

    | Data | Versão | Descrição | Autor |
    | --- | --- | --- | --- |
    | 01/12/2026 | 0.8 | Reorganização da documentação da solução proposta, apresentação dos objetivos em abas, características do produto em cards expansíveis, reorganização das tecnologias e melhoria da navegação interna, preservando a rastreabilidade e os registros históricos. | Seu nome |
    | 30/11/2026 | 0.7 | Inclusão do acordo com o cliente sobre a construção da solução a partir da conversa com o treinador e sobre a participação dos atletas, prevista para as férias escolares do início do ano devido a provas, trabalhos e ENEM (§2.6.2); referência a esse acordo no registro da exclusão dos testes físicos, que mantém o status de pendente de confirmação específica (§2.7.3). | Anderson Fernandes da Silva |
    | 30/11/2026 | 0.6 | Alinhamento ao fluxo do Termo de Consentimento v1.0 (30/11/2026), aprovado pelo treinador em 28/11/2026: o MVP atende os atletas menores (15 e 17 anos), sem restrição a maiores de 18 nem bloqueio de cadastro; o RF4814 no pós-MVP passa a se referir apenas à automação do módulo parental. Ajustes em OE4 (§2.2), CP8 (§2.3, agora integral no fluxo central), §2.6.2 (público menor e fluxo do termo, com evidências) e §2.7 (benefícios para atletas reais e tabela do pós-MVP). | Anderson Fernandes da Silva |
    | 30/11/2026 | 0.5 | Alinhamento da visão ao recorte do MVP (Unidade 3): indicação de cobertura "No MVP" em cada objetivo específico (§2.2); tabela de cobertura por característica, com CP1, CP2 e CP8 parciais (§2.3); remoção da ideia de que os testes físicos fazem parte da entrega atual e explicação de que Lucas representa a ótica do atleta (§2.6, §2.6.2); relação entre público menor de idade (15 e 17 anos), consentimento legal (RN16/LGPD) e bloqueio de cadastro de menores com RF4814 fora do MVP (§2.6.2); divisão dos benefícios em demonstráveis pelo MVP e dependentes do pós-MVP, com explicação da evolução por adesão e execução e registro da exclusão dos testes físicos, pendente de confirmação de Lucas (§2.7). | Anderson Fernandes da Silva |
    | 13/10/2026 | 0.4 | Complementação da Seção 2.6 (Viabilidade) com a experiência técnica e disponibilidade da equipe, além do mapeamento e estratégias de mitigação para as dependências do treinador Lucas e dos atletas. | Anderson Fernandes da Silva |
    | 17/09/2026 | 0.3 | Revisão da solução proposta a partir dos pontos de atenção apresentados na avaliação, incluindo consolidação das características do produto, ajuste dos objetivos, contexto de uso, armazenamento de vídeos, análise competitiva e viabilidade. | Paulo Sergio Rabelo Santana Rios |
    | 07/09/2026 | 0.2 | Adequação da comunicação e da validação às decisões registradas na reunião da equipe. | Paulo Sergio Rabelo Santana Rios |
    | 07/09/2026 | 0.1 | Elaboração inicial da seção de solução proposta. | Júlia Amanda Silva Lima |


