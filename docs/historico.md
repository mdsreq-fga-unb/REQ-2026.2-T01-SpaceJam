
# Histórico e Decisões do Projeto

Esta página registra a evolução do Space Jam ao longo
do desenvolvimento, preservando entendimentos anteriores,
alternativas consideradas, decisões substituídas e
alterações no planejamento.

O objetivo é manter a memória do projeto e demonstrar
como as atividades de Engenharia de Requisitos e os
ciclos de desenvolvimento influenciaram a evolução
da solução.

!!! info "Sobre os registros históricos"
    Os registros desta página não representam
    necessariamente o escopo ou os requisitos vigentes.
    Para consultar a versão atual, acesse o respectivo
    artefato na documentação do projeto.

## Evolução do entendimento do problema

### HD01 — Reformulação do problema central

| Informação | Registro |
| --- | --- |
| Entendimento inicial | Dispersão das informações e dos registros dos atletas. |
| Entendimento atualizado | Dificuldade de acompanhar continuamente o desenvolvimento individual dos atletas, inclusive à distância. |
| Motivação | Refinamento do entendimento da rotina e das necessidades do treinador. |
| Impacto | Revisão da visão do produto, dos objetivos e do direcionamento da solução. |
| Situação | Entendimento inicial substituído. |

A organização das informações passou a ser considerada
um recurso de apoio ao acompanhamento contínuo, e não
a finalidade principal do produto.

**Artefatos relacionados:**

- [Cenário atual](cenario_atual.md)
- [Solução proposta](solucao.md)
- [Registros de reuniões](reunioes.md)

## Evolução dos requisitos e da solução

### HD02 — Registro da execução sem envio de vídeo

| Informação | Registro |
| --- | --- |
| Data da decisão | 26/09/2026 |
| Questão analisada | Relação entre execução do exercício, registro de dificuldades e envio de vídeo. |
| Decisão | Permitir o registro da execução e das dificuldades independentemente do envio de vídeo. |
| Origem | Discussão com o treinador. |
| Impacto | Refinamento do fluxo de execução dos exercícios e dos requisitos relacionados. |

O vídeo constitui um recurso complementar de
acompanhamento e não uma condição obrigatória
para registrar a execução de um exercício.

**Artefatos relacionados:**

- [Reunião de 26/09/2026](atas/2026-09-26-lucas.md)
- [Catálogo de requisitos](requisitos.md)
- [Regras de negócio](regras_negocio.md)
- [Critérios de aceitação](criterios_aceitacao.md)

## Evolução do escopo e do MVP

### HD03 — Transferência dos testes físicos para o pós-MVP

| Informação | Registro |
| --- | --- |
| Data da decisão | 13/10/2026 |
| Necessidade identificada | Registro e consulta dos resultados de testes físicos. |
| Decisão da equipe | Transferir o módulo de testes físicos para o pós-MVP. |
| Motivação | Redução da complexidade e priorização do fluxo central de acompanhamento dos treinos. |
| Impacto | Alteração do recorte da primeira entrega e dos benefícios demonstráveis pelo MVP. |
| Validação | Confirmação específica pelo cliente pendente, conforme registro de decisão. |

A necessidade de acompanhar o desempenho físico
continua fazendo parte da visão do produto completo.
A alteração refere-se ao escopo da primeira entrega.

**Requisitos relacionados:**

- [RF1216](requisitos.md#rf1216)
- [RF1217](requisitos.md#rf1217)
- [RF4803](requisitos.md#rf4803)
- [RF4811](requisitos.md#rf4811)

**Evidências:**

- [Reunião de 26/09/2026](atas/2026-09-26-lucas.md)
- [Reunião de 08/10/2026](atas/2026-10-08-lucas.md)
- [Registro da decisão sobre testes físicos](solucao.md#exclusao-testes-fisicos)
- [Definição do MVP](mvp.md)

## Evolução das decisões de privacidade e consentimento

### HD04 — Participação de atletas menores de idade

| Informação | Registro |
| --- | --- |
| Decisão anterior | Restrição do cadastro de menores e utilização de dados fictícios no piloto. |
| Decisão atualizada | Permitir a participação dos atletas menores mediante o fluxo de consentimento definido para o MVP. |
| Motivação | Confirmação da faixa etária dos atletas atendidos e da necessidade de contemplar o público real. |
| Aprovação registrada | 28/11/2026 |
| Atualização documental | 30/11/2026 |
| Situação | Decisão anterior substituída. |

Na abordagem atualizada, o responsável legal assina
o termo de consentimento, o treinador arquiva o documento
e o atleta declara sua entrega durante o cadastro.

A automação completa do módulo parental permanece
prevista para o pós-MVP.

**Artefatos relacionados:**

- [Cenário atual](cenario_atual.md)
- [Fluxo de consentimento](solucao.md#publico-menor-e-recorte-do-piloto)
- [RF1101](requisitos.md#rf1101)
- [RF4814](requisitos.md#rf4814)
- [RN16](regras_negocio.md#rn16)

**Evidências:**

- [Termo de Consentimento v1.0](https://drive.google.com/file/d/1AzZxZ0BTCBjzgwiGta2gL4it9rUDl7Ge/view?usp=sharing)
- [Registro de aprovação dos termos](https://docs.google.com/spreadsheets/d/1QTWPxoIPmDA4nXG3FR9wjfd79X6EfqcX_5r1GJ09e_g/edit?usp=sharing)

## Evolução do planejamento

Esta seção reúne as alterações realizadas na organização
dos ciclos, na distribuição das atividades e no
planejamento das entregas.

Os registros devem identificar a previsão anterior,
o motivo do replanejamento, a decisão adotada e os
efeitos sobre os ciclos seguintes.

- [Cronograma e planejamento](cronograma.md)
- [Backlog do produto](backlog.md)

## Versões e entregas anteriores

As entregas acadêmicas representam o estado da
documentação em diferentes momentos do projeto.

Os registros anteriores devem ser preservados mesmo
quando suas decisões forem substituídas por versões
posteriores.

- [Entregas acadêmicas](entregas.md)
- [Atas de reunião](reunioes.md)
- [Histórico de alterações no GitHub](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commits/docs/)
- [Lições aprendidas](licoes-aprendidas.md)

## Histórico de revisão

| Data | Versão | Descrição | Autor |
| --- | --- | --- | --- |
| 01/12/2026 | 1.0 | Criação da página de histórico e decisões do projeto. | A preencher |
