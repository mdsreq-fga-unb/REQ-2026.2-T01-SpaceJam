## 4.1 Abordagem, Ciclo de Vida e Processo

| Elemento | Escolha |
|---|---|
| **Abordagem** | Híbrida |
| **Ciclo de Vida** | Iterativo e Incremental |
| **Processo** | Rapid Application Development (RAD) |

---

## 4.2 Comparação entre Processos

Para definir o processo de desenvolvimento mais adequado ao projeto Space Jam, foram analisados os processos **Rapid Application Development (RAD)** e **Extreme Programming (XP)**. A comparação considera as principais características dos dois processos e sua adequação ao contexto do projeto.

| Características | RAD | XP |
|---|---|---|
| **Abordagem Geral** | Desenvolvimento orientado à rapidez, prototipação, colaboração com usuários e refinamento progressivo da solução. | Desenvolvimento baseado em ciclos curtos, feedback frequente, simplicidade, adaptação e práticas técnicas de desenvolvimento. |
| **Foco em Arquitetura** | Prioriza a construção e evolução da solução por meio de protótipos e modelos necessários ao desenvolvimento. | Prioriza design simples e evolução contínua da estrutura do sistema, evitando planejamento excessivo antecipadamente. |
| **Estrutura de Processos** | Organiza-se em planejamento de requisitos, design do usuário, construção e implementação final, utilizando prototipação e refinamento. | Organiza o desenvolvimento em ciclos curtos, envolvendo planejamento, implementação, testes, integração e pequenas entregas. |
| **Flexibilidade de Requisitos** | Permite que os requisitos sejam refinados durante a prototipação e a partir do feedback dos usuários. | Permite mudanças frequentes nos requisitos ao longo dos ciclos de desenvolvimento. |
| **Colaboração com Cliente** | Possui forte participação do usuário em workshops, prototipação e validação das soluções. | Valoriza a participação do cliente na definição, priorização e validação das funcionalidades. |
| **Complexidade do Processo** | Enfatiza rapidez e prototipação, mas sua aplicação tradicional depende de participação frequente dos usuários. | Possui práticas bem definidas, mas exige disciplina e coordenação para manter sua aplicação contínua. |
| **Qualidade Técnica** | A prototipação e a validação frequente permitem identificar problemas de usabilidade e lacunas funcionais antecipadamente. | Possui forte ênfase em qualidade técnica por meio de testes, refatoração, integração contínua e programação em pares. |
| **Práticas de Desenvolvimento** | Prototipagem rápida, modelagem, colaboração com usuários, construção e refinamento progressivo. | Programação em pares, testes, integração contínua, refatoração, design simples e pequenas entregas. |
| **Adaptação ao Projeto do Space Jam** | Adequado à necessidade de validar interfaces e fluxos da aplicação, desde que a participação do cliente seja planejada de acordo com sua disponibilidade. | Possui práticas relevantes para a qualidade técnica, porém algumas exigem maior coordenação e disponibilidade dos integrantes. |
| **Documentação** | Prioriza os artefatos necessários para apoiar a comunicação, o desenvolvimento, a validação e a rastreabilidade do projeto. | Valoriza comunicação e código funcionando, mantendo a documentação formal reduzida. |
| **Controle de Qualidade** | Utiliza prototipação, revisão, validação e testes para identificar problemas e verificar se a solução atende aos requisitos. | Utiliza testes automatizados, testes de aceitação, integração contínua e refatoração como práticas centrais. |
| **Escalabilidade** | Pode apresentar limitações quando há grande complexidade ou quando a participação dos usuários não pode ser mantida com frequência. | É orientado a equipes colaborativas e possui práticas que podem ser difíceis de manter quando a coordenação entre os integrantes é limitada. |
| **Suporte às Equipes de Desenvolvimento** | Favorece equipes que conseguem trabalhar de forma colaborativa e realizar ciclos de prototipação e validação. | Favorece equipes pequenas e altamente colaborativas, com disponibilidade para aplicar continuamente suas práticas técnicas. |

---

## 4.3 Justificativa da Escolha

Após a comparação entre os processos **RAD** e **XP**, optou-se pelo **Rapid Application Development (RAD)**, integrado a uma **abordagem híbrida** e a um ciclo de vida **iterativo e incremental**, considerando as características do projeto, do cliente e da equipe.

- **Prototipação e refinamento dos requisitos:** alguns requisitos podem ser melhor compreendidos por meio de representações visuais. Os protótipos permitem que o cliente avalie interfaces e fluxos e contribua para o refinamento da solução. Além disso, prototipação do RAD permite representar as funcionalidades e identificar problemas de entendimento ou usabilidade durante o desenvolvimento.

- **Participação do cliente:** o RAD valoriza a participação frequente do usuário, portanto a equipe se reunirá semanalmente, pelo Microsoft Teams, para validação dos protótipos, ou quando acontecer algum imprevisto, o time estará em contato constante pelo WhatsApp.

- **Documentação:** será produzida a documentação necessária para comunicação, desenvolvimento, validação e rastreabilidade dos requisitos. 

- **Cronograma apertado:** o RAD aparece como uma opção para projetos com cronograma curto, o que favorece sua consideração diante do tempo limitado disponível para o desenvolvimento acadêmico.

- **Testes:** os testes serão considerados parte do desenvolvimento e planejados de acordo com os requisitos e riscos do sistema. A equipe utilizar práticas como testes automatizados e integração contínua quando forem relevantes para a qualidade do produto.

- **Abordagem híbrida:** a abordagem híbrida permite combinar a flexibilidade e a adaptação do RAD com práticas mais estruturadas de documentação, testes, revisão e acompanhamento quando necessárias, adequando o processo às restrições do projeto.

**OBS:** O XP não foi escolhido como processo principal porque a estratégia do projeto prioriza a prototipação e a validação com o cliente, em vez da adoção formal do conjunto de práticas de engenharia característico do XP. Isso não impede que a equipe utilize práticas isoladas do XP, como testes automatizados e integração contínua, durante o desenvolvimento.

## 4.4 Como aplicamos o RAD no Space Jam {#aplicacao-do-rad}

**Caso: registrar a execução sem obrigar o envio de vídeo.** O vídeo pode ajudar o treinador a avaliar a técnica. Nas conversas sobre o fluxo de treino, a equipe precisou definir se ele seria uma condição para o aluno registrar a execução ou relatar uma dificuldade.

| Fase | O que a equipe fez e qual foi o resultado |
| --- | --- |
| **Planejamento de Requisitos** | Em 26/09, Lucas explicou que o aluno precisava registrar a execução e relatar dificuldades mesmo sem gravar um vídeo. A equipe definiu o envio como opcional e separou o relato do aluno do feedback do treinador. [Ata de 26/09](atas/2026-09-26-lucas.md) |
| **Design do Usuário** | A equipe apresentou os fluxos de atleta e treinador no protótipo de baixa fidelidade. A [MUD-01](backlog.md#mud-01-caminho) reúne o protótipo, a decisão e seus efeitos nos requisitos e critérios. O retorno que fundamenta a decisão sobre o vídeo está registrado na reunião de 26/09. [Registro da apresentação do protótipo](reunioes.md#validacao-do-prototipo-inicial) |
| **Construção** | A equipe integrou a marcação de execução e o relato textual do aluno. A verificação interna cobriu a marcação como **Feito**, o envio de um relato válido e sua consulta pelo treinador vinculado. [US29 e US49 no PR #132](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/132) · [Reteste](atas/2026-11-29-demonstracao-incremento.md#reteste-feedback) |
| **Cutover** | Em 29/11, a equipe demonstrou o fluxo de treino e o registro do relato para Lucas. O envio de vídeo ainda estava em revisão durante a reunião. Em 30/11, os formulários registraram o aceite dos quatro protótipos e das duas demonstrações iniciais. O teste de uso de Lucas na versão publicada segue sem registro. [Demonstração de 29/11](atas/2026-11-29-demonstracao-incremento.md) · [Retorno dos formulários](verificacao_validacao.md#formularios-de-avaliacao) |

O [Cronograma](cronograma.md#64-catalogo-de-evidencias-por-ciclo) reúne as atividades, os resultados e as evidências de cada ciclo. O [registro de verificação e validação](verificacao_validacao.md) identifica as versões examinadas, os resultados dos testes internos e o retorno do cliente.




