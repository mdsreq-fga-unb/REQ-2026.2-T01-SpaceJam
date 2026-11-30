# Demonstração do incremento com Lucas — 29/11/2026

| Informação | Registro |
| --- | --- |
| Reunião | **Iteração**, Microsoft Teams, canal Geral do Space Jam. A gravação começou às 13h14, horário de Brasília. |
| Participantes identificados | Lucas Cordeiro, Thiago Alencar de Oliveira, Júlia Amanda Silva Lima, Paulo Sergio Rabelo Santana Rios e Guilherme Ferreira Mendes. |
| Objeto | Demonstração do aplicativo em desenvolvimento nos perfis de treinador e aluno, conduzida por Thiago por compartilhamento de tela. |
| Versão de referência | [`09f22dd`][base-demo], commit da `develop` no início da gravação. [Conferência da versão](#versao-demonstrada). |
| Fonte | [Gravação e transcrição no Teams][gravacao], em **Geral → Compartilhado → Recordings**. A abertura depende das permissões da equipe. As minutagens são relativas ao início da gravação. Registro preparado a partir da transcrição automática e da conferência visual do trecho de Treinos. |

## Identificação da versão demonstrada {#versao-demonstrada}

O [PR #145][pr145] entrou na `develop` em 29/11 às **13h02min10s**. A gravação começou às **13h14min03s**. O commit [`09f22dd`][base-demo] era o mais recente da `develop` naquele momento e tem o mesmo conteúdo do commit `3658778` testado no PR. Todos os horários são de Brasília.

Aos **21:43**, a gravação mostra a tela **Dificuldade do exercício** com as cinco opções e o botão **Salvar nota**. Esse formulário está no [código de `09f22dd`][codigo-dificuldade] e foi adicionado entre a [versão anterior `6eb90b1` e `09f22dd`][diff-demo]. Aos **26:06**, Thiago explicou que a parte de vídeos ainda estava em revisão. A primeira integração do envio de vídeos, o [PR #146][pr146], entrou às **18h39**, depois da reunião.

A ordem dos merges e a tela exibida sustentam `09f22dd` como referência para reproduzir o recorte. O compartilhamento mostra o conteúdo do aplicativo. A URL e o SHA da instância aberta por Thiago seguem sem registro nas fontes consultadas.

## O que foi demonstrado e o que Lucas comentou

| Minutagem | Fluxo ou assunto | Evidência da reunião |
| --- | --- | --- |
| **04:12–06:48** | Recorte da demonstração | Thiago explicou a limitação da hospedagem anterior e do armazenamento de vídeos. A equipe combinou encaminhar um acesso para avaliação e o formulário de validação. |
| **06:52–09:21** | Cadastro de menores e autorização | Lucas confirmou ter respondido ao formulário de Termos e Privacidade e reiterou que atende apenas alunos menores de idade. A equipe discutiu solicitar autorização aos responsáveis. O procedimento e o fluxo no aplicativo ficaram para definição. |
| **13:08–17:12** | Perfil do treinador e planejamento | Thiago demonstrou a consulta à ficha e ao histórico de lesões de um aluno de teste, a criação de planejamento e treino com exercícios da biblioteca e a consulta de status. Explicou as ações de concluir e devolver para correção. |
| **17:56–20:37** | Biblioteca e erros e orientações | Lucas sugeriu um exercício de drible e passe e o objetivo de melhorar o passe após o drible. Thiago demonstrou o cadastro e a associação de pares de erro e orientação. A reação de Lucas à associação foi positiva em **20:01**. |
| **20:57–23:42** | Perfil do aluno e execução | A gravação mostra a tela **Meu planejamento** com o estado **Corrigir/Refazer**. Thiago apresentou os exercícios prescritos, o registro e a edição da dificuldade, o formulário de feedback do aluno, a marcação do treino como **Feito** e o histórico. A consulta desse feedback no perfil do treinador ficou para reteste. |
| **23:52–25:35** | Reaproveitamento de treinos | Lucas perguntou se poderia atribuir um treino pronto do histórico a outro atleta. Thiago explicou o reaproveitamento dos exercícios e das orientações e encaminhou a reutilização do treino inteiro como sugestão futura. |
| **26:06–26:35** | Próxima rodada | A equipe informou que vídeos e feedback do treinador ainda estavam em revisão e combinou encaminhar o acesso para Lucas avaliar a versão disponibilizada. |

## Conferência interna do feedback do aluno {#reteste-feedback}

Na gravação, aos **22:51**, Thiago apresentou o salvamento do feedback no perfil do aluno e explicou onde o treinador o veria. A consulta pelo treinador ficou para conferência. O PR #145 já registrava o fluxo HTTP com PostgreSQL. Em **30/11**, quatro testes de API passaram em uma cópia de [`09f22dd`][base-demo] com SQLite. Os testes cobrem registro do feedback (US49), edição durante o estado **Corrigir/Refazer** (US50), marcação do treino como **Feito** (US29) e leitura pelo treinador vinculado após conclusão (US51 CA01 a CA03), incluindo a recusa ao treinador de fora da carteira. [Testes de execução][testes-execucao] · [PR #145][pr145]

## O que falta Lucas testar {#teste-pendente}

A evidência de 29/11 comprova a demonstração guiada e a participação de Lucas nas discussões. O teste de uso com Lucas na versão de entrega segue pendente. Registrar a URL, a versão, a data, quem participou, as tarefas executadas, o retorno por tarefa e os ajustes ou pendências resultantes.

| Tarefa de validação | Resultado a observar |
| --- | --- |
| **Treinos no perfil do treinador** | Lucas cria um planejamento e um treino para um aluno de teste, consulta o estado e devolve ou conclui o treino conforme o cenário. |
| **Treinos no perfil do aluno** | Com uma conta de teste, Lucas localiza o planejamento, interpreta **Corrigir/Refazer**, abre a execução, registra dificuldade ou feedback do aluno e marca o treino como **Feito**. Conferir o que aparece para o treinador. |
| **Vídeos e feedback do treinador** | Quando o fluxo estiver no ambiente de entrega, conferir um vídeo de teste vinculado ao exercício, registrar feedback como treinador e verificar o que o aluno recebe. |
| **Associação de erros e orientações · US33** | Se a biblioteca fizer parte da rodada, confirmar a expectativa sobre editar a cópia sem mudar o par original. A demonstração registrou o retorno sobre associar pares. |

Para os Termos e o cadastro de menores, a manifestação de Lucas é evidência para a decisão de escopo. O fluxo de autorização dos responsáveis e sua disponibilidade no piloto precisam de registro próprio. O pedido de reutilizar treinos fica como sugestão a avaliar, com a decisão registrada no planejamento.

## Vínculo com a issue #126

Este registro identifica a reunião, os participantes, os fluxos apresentados, as observações de Lucas e os encaminhamentos. O fechamento depende da revisão do conjunto de evidências e da confirmação da instância usada na demonstração e do retorno de uso na versão de entrega. [Issue #126][issue126] · [Registro de avaliação do RAD][rad]

[gravacao]: https://unbbr.sharepoint.com/sites/SpaceJam-Requisitos/_layouts/15/stream.aspx?id=%2Fsites%2FSpaceJam%2DRequisitos%2FDocumentos%20Compartilhados%2FGeneral%2FRecordings%2FItera%C3%A7%C3%A3o%2D20261129%5F131403%2DGrava%C3%A7%C3%A3o%20de%20Reuni%C3%A3o%2Emp4
[issue126]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/issues/126
[rad]: https://docs.google.com/document/d/1pVuvSq5PfPDG7rpzu4ueUvvtmoXinEzKwGMjECMtsxI/edit
[base-demo]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/commit/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c
[pr145]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/145
[pr146]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146
[codigo-dificuldade]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c/frontend/src/features/registros-treino/DificuldadeDoAluno.tsx
[diff-demo]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/compare/6eb90b1...09f22dd
[testes-execucao]: https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/blob/09f22dddf4318c7f42d27ed4013e3eb91c9bcc4c/backend/apps/treinos/tests_execucao.py
