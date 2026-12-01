# Requisitos não funcionais

Metas de qualidade e restrições técnicas do produto. Abra um item para consultar a declaração, sua aplicação no MVP e os requisitos relacionados.

[Catálogo funcional](requisitos.md) · [Método de priorização](backlog.md#102-priorizacao-do-backlog-geral-e-mvp)

## Condições gerais {#rnfs-gerais}

<p class="sj-reference-status">Metas documentadas, ainda sujeitas a confirmação e verificação. O atendimento de cada RNF precisa de método, ambiente e resultado registrados.</p>

Os itens de escopo Global se aplicam transversalmente. Vínculos específicos por história são consultáveis nas fichas. A aplicação por comportamento precisa ser confirmada durante o refinamento.

## Consultar condições {#consultar-condicoes}

## RNF01 · Responsividade Mobile {#rnf01}

**Categoria:** Usabilidade

**MVP:** Obrigatório

**Descrição:** A interface deve adaptar-se a telas a partir de 360px, priorizando o uso em smartphones.

**Origem e perfis:**

- Global
- Todos os utilizadores (Atleta e Treinador)
**Verificação e validação:**

- **Verificação (Métrica):** Inspeção responsiva dos fluxos essenciais em viewports a partir de `360px` de largura (ex.: `360×800 px`, `390×844 px` e `1280×720 px`) com `0` barras de rolagem horizontal indesejadas, `0` sobreposições de elementos interativos e `100%` dos botões e formulários legíveis e acionáveis.
- **Validação (Justificativa):** Garante que os atletas em conjunto com o treinador consigam acessar treinos, enviar vídeos e registrar feedbacks diretamente pelo smartphone em quadra ou ginásio sem perda de usabilidade.

**Checklist estruturado:**

- [ ] Todas as telas principais renderizam sem rolagem horizontal em largura mínima de 360px
- [ ] Textos, formulários, botões e players de vídeo permanecem legíveis e clicáveis sem corte ou sobreposição em smartphones
- [ ] A navegação principal e ações críticas são facilmente acessíveis em telas móveis (mobile-first)
- [ ] O layout mantém proporção, legibilidade e funcionalidade sem rolagem horizontal (overflow-x) nas resoluções de tablet (768 × 1024 px) e desktop (1280 × 720 px e 1920 × 1080 px) no DevTools

## RNF02 · Arquitetura e Stack Tecnológica {#rnf02}

**Categoria:** Requisitos de Implementação

**MVP:** Obrigatório

**Descrição:** O sistema deve ser desenvolvido utilizando React (v18+) com TypeScript no frontend, Python (3.11+) com Django / Django REST Framework no backend e PostgreSQL (v15+) como SGBD relacional.

**Origem e perfis:**

- Global
- Equipe de Desenvolvimento / Todos os utilizadores (Atleta e Treinador)

**Verificação e validação:**

- **Verificação (Métrica):** Inspeção dos arquivos de dependências e ambiente (`package.json`, `requirements.txt`/`pyproject.toml` e configuração do banco) confirmando `React >= 18` com `TypeScript`, `Python >= 3.11` com `Django` / `djangorestframework` e instância ativa de `PostgreSQL >= 15` (`100%` de aderência às versões mínimas declaradas).
- **Validação (Justificativa):** Padroniza a stack tecnológica do projeto, assegurando tipagem estática no frontend, produtividade e maturidade na API REST, além da integridade relacional na persistência dos dados.

**Checklist estruturado:**

- [ ] O frontend está estruturado em React (v18+) com TypeScript ativo no build e checagem de tipos
- [ ] O backend está implementado em Python (3.11+) utilizando Django e Django REST Framework
- [ ] A camada de persistência relacional opera sobre PostgreSQL (v15+)
- [ ] Os arquivos de configuração e dependências do repositório refletem as versões mínimas homologadas

## RNF03 · Suporte a Navegadores Web {#rnf03}

**Categoria:** Suportabilidade

**MVP:** Obrigatório

**Descrição:** A aplicação web deve operar sem falhas críticas todos os fluxos essenciais (autenticação, cadastro, prescrição, envio e visualização de vídeos e acompanhamento de métricas) sem erros bloqueantes de interface, layout ou persistência de dados nas versões mínimas de referência estabelecidas: em desktop (Windows, macOS e Linux), Google Chrome ≥ 130, Mozilla Firefox ≥ 131, Microsoft Edge ≥ 130, Apple Safari ≥ 17.5 (macOS) e Opera ≥ 114; em dispositivos móveis, Google Chrome ≥ 130 (Android) e Apple Safari ≥ 17.5 (iOS/iPadOS), bem como nas versões estáveis subsequentes lançadas durante o ciclo do projeto.

**Origem e perfis:**

- Global
- Todos os utilizadores (Atleta e Treinador)
**Verificação e validação:**

- **Verificação (Métrica):** Execução bem-sucedida de 100% da suíte E2E / checklist de fluxos críticos com 0 erros não tratados no console (`Uncaught Error` ou falhas de persistência) e 0 quebras de layout bloqueantes nas versões mínimas de referência desktop (Chrome 130+, Firefox 131+, Edge 130+, Safari 17.5+, Opera 114+) e mobile (Chrome 130+ Android, Safari 17.5+ iOS/iPadOS).
- **Validação (Justificativa):** Fixa uma linha de base reproduzível de navegadores, versões mínimas e sistemas operacionais para auditoria e testes de regressão, eliminando a ambiguidade de "versões mais atuais".

**Checklist estruturado:**

- [ ] Os fluxos críticos de autenticação, cadastro, treino e envio de vídeo operam sem bloqueios nas versões mínimas definidas em desktop e mobile
- [ ] Não ocorrem erros de JavaScript não tratados no console durante a navegação nos navegadores homologados
- [ ] Componentes visuais, formulários e players de vídeo mantêm legibilidade e funcionamento íntegro, com todos os botões e controles visíveis e clicáveis nas resoluções testadas (sem cortes ou sobreposição)
- [ ] A persistência de dados e o armazenamento de sessão funcionam corretamente em todas as plataformas de referência

## RNF04 · Acessibilidade Digital {#rnf04}

**Categoria:** Usabilidade

**MVP:** Obrigatório

**Descrição:** A interface web deve garantir acessibilidade visual focada em daltonismo e baixa visão, aplicando paleta de cores com contraste mínimo de 4,5:1 (conforme WCAG 2.1 AA - Critério 1.4.3) e independência de cor como único meio de transmitir informação.

**Origem e perfis:**

- Global
- Todos os utilizadores (Atleta e Treinador)

**Decisão de escopo:**

- O MVP contempla um patamar mínimo obrigatório de acessibilidade, conforme registrado na seção 4.1 de `mvp.md`.
- São obrigatórios o contraste mínimo de `4,5:1` nos componentes principais, a independência de cor como único meio de comunicação e os recursos básicos de semântica e navegação por teclado nos fluxos críticos.
- A adequação integral à WCAG 2.1 AA e os testes assistivos com usuários permanecem no escopo evolutivo pós-MVP.

**Verificação e validação:**

- **Verificação (Métrica):** Auditoria automatizada e inspeção visual das telas principais (via Lighthouse Accessibility / axe DevTools) comprovando relação de contraste `≥ 4.5:1` em `100%` dos textos normais (WCAG 2.1 AA - Critério 1.4.3) e `0` estados críticos (erros, status de treino ou alertas) comunicados exclusivamente por cor (sem ícone, rótulo ou padrão textual complementar).
- **Validação (Justificativa):** Assegura legibilidade e compreensão inequívoca da interface para usuários com daltonismo ou baixa visão, evitando barreiras visuais na leitura de métricas, feedbacks e status de exercícios.

**Checklist estruturado:**

- [ ] Os textos e componentes principais dos fluxos críticos atendem ao contraste mínimo de 4,5:1 conforme WCAG 2.1 AA (Critério 1.4.3)
- [ ] Mensagens de erro, validações de formulário e status de execução utilizam ícones ou textos descritivos além da diferenciação por cor
- [ ] Gráficos, indicadores de progresso e feedbacks visuais permanecem distinguíveis em simulação de daltonismo (protanopia, deuteranopia e tritanopia)

**Registro de evidências da verificação:**

- **Método:** auditoria automatizada com Lighthouse Accessibility ou axe DevTools, complementada por inspeção visual das telas principais e testes de navegação por teclado nos fluxos críticos.
- **Ambiente:** ambiente de homologação do MVP, utilizando os navegadores homologados e as principais telas dos perfis de visitante, aluno e professor.
- **Resultado esperado:** contraste mínimo de 4,5:1 nos textos e componentes principais dos fluxos críticos, ausência de estados importantes comunicados exclusivamente por cor e navegação por teclado funcional nesses fluxos.
- **Evidências:** relatórios do Lighthouse ou axe DevTools, registros das medições de contraste e capturas de tela dos testes de navegação por teclado.
- **Status:** pendente de validação em ambiente de homologação, até a execução dos testes.

## RNF05 · Proteção de Dados Pessoais e Direitos do Titular (LGPD) {#rnf05}

**Categoria:** Segurança (Privacidade / LGPD)

**MVP:** Obrigatório

**Descrição:** O sistema deve assegurar a proteção e a privacidade dos dados pessoais em conformidade com a LGPD (Lei nº 13.709/2018, com destaque para os arts. 5º, 14, 18 e 46), coletando e armazenando exclusivamente os dados estritamente necessários ao acompanhamento esportivo (dados cadastrais, métricas de desempenho, vídeos de execução e feedbacks). O acesso a essas informações deve ser restrito apenas ao próprio atleta e ao treinador atualmente vinculado ao seu perfil, mantendo-se a retenção somente enquanto houver vínculo ativo de acompanhamento ou enquanto a conta permanecer ativa. Por fim, o sistema deve garantir a eliminação definitiva e irreversível dos dados pessoais, vídeos e feedbacks mediante solicitação do titular, encerramento da conta ou desvinculação pelo treinador, ressalvadas as hipóteses de anonimização de registros históricos ou guarda obrigatória por força de lei, conforme previsto no art. 16 da referida lei.

**Origem e perfis:**

- Global / CP8
- Atleta e Treinador

**Regras de negócio associadas:**

- [RN02 · Vínculo Obrigatório do Aluno pelo Código do Treinador](regras_negocio.md#rn02)
- [RN03 · Isolamento de Dados e Carteira do Treinador](regras_negocio.md#rn03)
- [RN04 · Segregação de Edição Cadastral e Clínica](regras_negocio.md#rn04)
- [RN05 · Política de Exclusão de Conta e Dados (LGPD)](regras_negocio.md#rn05)
- [RN16 · Consentimento Legal para Atletas Menores de Idade](regras_negocio.md#rn16)

**Verificação e validação:**

- **Verificação (Métrica):** 100% dos dados pessoais, métricas e vídeos trafegam criptografados (HTTPS/TLS) e retornam bloqueio de acesso (HTTP 403) para usuários sem vínculo ativo; mediante solicitação do atleta, encerramento da conta ou desvinculação pelo treinador, os registros e arquivos elegíveis são removidos definitivamente do banco de dados e do storage (ou anonimizados quando houver obrigação legal de retenção), com revogação imediata de acesso e geração de protocolo de confirmação em ≤ 500 ms.
**Validação (Justificativa):** Traduz a conformidade com a LGPD em critérios verificáveis de minimização, finalidade explícita, controle de acesso, retenção e direitos do titular, assegurando a privacidade dos usuários sem comprometer a integridade do acompanhamento esportivo nem as obrigações legais de guarda ou anonimização de registros históricos.

**Checklist estruturado:**

- [ ] A coleta restringe-se aos dados estritamente necessários ao acompanhamento esportivo, com finalidade explícita
- [ ] Apenas o aluno(atleta) titular e o treinador(professor) vinculado possuem acesso aos dados e vídeos de execução
- [ ] Os dados pessoais são mantidos apenas enquanto a conta do usuário permanecer ativa
- [ ] Mediante solicitação do titular, encerramento da conta ou desvinculação pelo treinador, os registros e vídeos elegíveis são eliminados definitivamente (ressalvadas as obrigações legais de retenção ou anonimização de registros históricos)

## RNF06 · Compatibilidade de Vídeo {#rnf06}

**Categoria:** Suportabilidade

**MVP:** Obrigatório

**Descrição:** O sistema deve aceitar e processar submissões de arquivos de vídeo nos formatos .mp4 e .mov.

**Origem e perfis:**

- CP5, CP6
- Aluno (Atleta) e Professor (Treinador)

**Regras de negócio associadas:**

- [RN09 · Limite de Mídia por Submissão de Exercício](regras_negocio.md#rn09)

**Verificação e validação:**

- **Verificação (Métrica):** Testes automatizados e manuais de upload comprovando que `100%` dos arquivos válidos nos contêineres `.mp4` (H.264/HEVC) e `.mov` (QuickTime/iOS) dentro dos limites estabelecidos (RNF13) são aceitos e reproduzidos corretamente, enquanto `100%` dos formatos não suportados (ex.: `.avi`, `.mkv`, `.wmv`, `.exe`) são rejeitados antes do envio (RNF15).
- **Validação (Justificativa):** Garante compatibilidade nativa com os formatos padrão de gravação de smartphones Android (`.mp4`) e iOS/iPhone (`.mov`), evitando que o atleta precise converter o vídeo manualmente antes de enviá-lo.

**Checklist estruturado:**

- [ ] Vídeos gravados e exportados no formato `.mp4` são aceitos, armazenados e reproduzidos corretamente na plataforma
- [ ] Vídeos gravados nativamente em dispositivos iOS no formato `.mov` são aceitos, armazenados e reproduzidos corretamente
- [ ] Arquivos com extensões ou MIME types fora da lista permitida (`.mp4` e `.mov`) são bloqueados com feedback claro antes do upload (RNF15)
- [ ] Os players web de avaliação do treinador reproduzem ambos os formatos sem exigir plugins externos

## RNF07 · Feedback Visual de Upload {#rnf07}

**Categoria:** Usabilidade

**MVP:** Associados a RFs do MVP

**Descrição:** A aplicação web deve exibir um indicador visual de progresso dinâmico (com porcentagem de 1% a 99%) durante a submissão do vídeo, informando o estado em tempo real até ao término (100%).

**Origem e perfis:**

- CP5
- Aluno (Atleta)

**Verificação e validação:**

- **Verificação (Métrica):** Testes funcionais e de simulação de rede (throttling 3G/4G) no envio de vídeos válidos (até 50 MB), comprovando a atualização contínua da barra/percentual de progresso de `1%` a `99%` durante a transferência e transição para `100%` (confirmação de conclusão) em `≤ 1,0 s` após o término do upload.
- **Validação (Justificativa):** Evita que o atleta feche a aba, recarregue a página ou reenvie o vídeo duplicado por falta de retorno visual durante o envio de arquivos maiores em conexões móveis.

**Checklist estruturado:**

- [ ] Um indicador visual de progresso é exibido logo após iniciar o upload do vídeo
- [ ] O percentual é atualizado dinamicamente de 1% a 99% acompanhando os bytes transferidos (eventos de progresso da requisição)
- [ ] Ao concluir o envio e persistência, o indicador atinge 100% e exibe confirmação clara de sucesso para o usuário (atleta)
- [ ] Em caso de queda de conexão ou falha durante o upload, o progresso é interrompido e uma mensagem de erro clara é exibida

**Registro de evidências da verificação:**

- **Método:** análise documental/local das regras e critérios de aceite de progresso de upload (US42 CA02 / RF3501) e preparação de testes de simulação de rede (throttling 3G/4G) com transição para 100% em ≤ 1,0 s.
- **Ambiente:** ambiente local de documentação e revisão do PR #154 (docs/aplicacao_dor_dod.md e docs/analise_upload_desempenho.md); execução prática de simulação de rede em ambiente de homologação ainda não realizada.
- **Resultado esperado:** progresso dinâmico de 1% a 99% durante a transferência e conclusão em 100% em ≤ 1,0 s (com bloqueio/mensagem de erro em falha). No contexto local do PR #154, as divergências de classificação e aceite foram mapeadas sem execução de teste de upload em homologação.
- **Evidências:** registros em docs/aplicacao_dor_dod.md e docs/analise_upload_desempenho.md (PR #154); relatórios de teste funcional e throttling pendentes.
- **Status:** registro local vinculado ao PR #154; validação prática em ambiente de homologação pendente.

## RNF08 · Controle de Acesso Baseado em Funções (RBAC) {#rnf08}

**Categoria:** Confiabilidade / Segurança

**MVP:** Obrigatório

**Descrição:** O sistema deve aplicar controle de acesso rígido baseado em papéis (RBAC) e em vínculo de cadastro, garantindo que endpoints e visões referentes ao perfil Professor (Treinador) não sejam acessíveis por Alunos (Atletas), e assegurando que cada aluno acesse exclusivamente seus próprios dados, treinos e mídias, enquanto cada treinador visualize e gerencie apenas os registros dos alunos vinculados à sua própria carteira. Requisições não autenticadas recebem 401 antes de qualquer outra verificação, e o acesso a um recurso de outra carteira recebe 403.

**Origem e perfis:**

- CP7
- Aluno (Atleta) e Professor (Treinador)

**Regras de negócio associadas:**

- [RN03 · Isolamento de Dados da Carteira do Treinador](regras_negocio.md#rn03)

**Verificação e validação:**

- **Verificação (Métrica):** Testes automatizados de autorização e segurança de API/rotas comprovando que 100% das tentativas de acesso indevido retornam HTTP 403 Forbidden — incluindo Atletas acessando endpoints de Treinador, Atletas acessando registros de outros Atletas e Treinadores acessando dados de alunos fora da sua carteira — além de HTTP 401 Unauthorized para requisições não autenticadas, com 0 rotas restritas acessíveis via navegação direta no frontend por Atletas.

- **Validação (Justificativa):** Protege as funcionalidades exclusivas de gestão do treinador e garante a privacidade dos registros individuais, impedindo tanto o acesso de atletas a recursos administrativos quanto o vazamento de dados entre contas de diferentes alunos ou carteiras de diferentes treinadores.

**Checklist estruturado:**

- [ ] Todos os endpoints exclusivos do perfil Professor (Treinador) validam o papel (role) no backend e bloqueiam acessos de Alunos (Atletas) com HTTP 403

- [ ] Todos os endpoints de consulta e edição validam o vínculo de cadastro no backend, bloqueando com HTTP 403 o acesso a registros de outros alunos ou de carteiras de outros treinadores

- [ ] Requisições sem autenticação válida recebem HTTP 401 antes de acessar rotas protegidas

- [ ] As rotas e componentes de interface exclusivos do Professor (Treinador) são ocultados e bloqueados no roteamento do frontend para usuários com perfil Aluno (Atleta)

- [ ] Testes automatizados cobrem tentativas de acesso indevido entre perfis distintos e entre contas do mesmo perfil nas operações críticas do MVP

## RNF09 · Isolamento Multi-inquilino de Dados {#rnf09}

**Categoria:** Confiabilidade / Segurança

**MVP:** Obrigatório

**Descrição:** O acesso aos vídeos, dados de histórico, feedbacks e treinos/planejamentos de um atleta deve ser restrito exclusivamente ao próprio atleta e ao treinador devidamente vinculado a ele.

**Origem e perfis:**

- CP8
- Aluno (Atleta) e Professor (Treinador)

**Regras de negócio associadas:**

- [RN03 · Isolamento de Dados da Carteira do Treinador](regras_negocio.md#rn03)

**Verificação e validação:**

- **Verificação (Métrica):** Testes automatizados de autorização por propriedade/vínculo (IDOR / isolamento multi-tenant) comprovando que `100%` das tentativas de consulta ou download de vídeos, histórico de treinos, testes físicos e feedbacks de um atleta realizadas por outro atleta ou por um treinador sem vínculo ativo retornam `HTTP 403 Forbidden` (ou `404` sem vazar existência), com `0` registros cruzados retornados nas listagens.
- **Validação (Justificativa):** Previne vazamento horizontal de dados pessoais, métricas físicas e vídeos de treino entre usuários da plataforma, garantindo confidencialidade no modelo multi-inquilino.

**Checklist estruturado:**

- [ ] Consultas de histórico, perfil, testes físicos, vídeos e feedbacks filtram estritamente pelo ID do próprio atleta ou pelos atletas com vínculo ativo ao treinador autenticado
- [ ] Requisições diretas por ID (IDOR) a recursos de atletas não vinculados são bloqueadas no backend com HTTP 403
- [ ] Treinadores sem vínculo ativo com o atleta não visualizam nem acessam seus vídeos, planejamentos ou feedbacks
- [ ] Testes automatizados validam o isolamento de dados entre dois atletas distintos e entre dois treinadores com carteiras separadas

## RNF10 · Desempenho no Carregamento do Histórico {#rnf10}

**Categoria:** Desempenho

**MVP:** Associados a RFs do MVP

**Descrição:** As telas de consulta do histórico de planejamentos e dos feedbacks recebidos pelo atleta, contempladas no MVP, devem carregar completamente em até 5 segundos, sob simulação de limitação de rede (perfil Fast 4G no DevTools dos navegadores homologados) e carga nominal de até 50 requisições simultâneas ao servidor.

**Origem e perfis:**

- CP1, CP2
- Aluno (Atleta) e Professor (Treinador)

**Verificação e validação:**

- **Verificação (Métrica):** Testes de desempenho combinando simulação de rede em perfil `Fast 4G` no DevTools dos navegadores homologados (RNF03) e teste de carga com `50` requisições simultâneas (ex.: k6/Locust), comprovando tempo total de carregamento completo das consultas de histórico de planejamentos e feedbacks `≤ 5,0 s` no percentil 95 (`p95`) e `0%` de erros HTTP `5xx`.
- **Validação (Justificativa):** Assegura que as consultas de histórico de planejamentos e feedbacks recebidos permaneçam responsivas em conexões móveis e durante períodos de uso simultâneo.

**Checklist estruturado:**

- [ ] A consulta do histórico de planejamentos carrega completamente em até 5 segundos sob perfil Fast 4G nos navegadores homologados (RNF03)
- [ ] A consulta dos feedbacks recebidos carrega completamente em até 5 segundos sob perfil Fast 4G nos navegadores homologados (RNF03)
- [ ] A API mantém tempo de resposta dentro do limite estabelecido e sem falhas HTTP 5xx sob carga de 50 requisições simultâneas
- [ ] Os parâmetros e resultados dos testes de desempenho (Fast 4G e 50 requisições simultâneas) estão documentados e reproduzíveis

**Registro de evidências da verificação:**

- **Método:** conferência local das condições de carregamento (≤ 5 s, Fast 4G e até 50 requisições simultâneas) e análise das divergências de versão/critérios no PR #154 (docs/aplicacao_dor_dod.md e docs/analise_upload_desempenho.md), combinada à execução planejada de throttling Fast 4G e teste de carga (k6 ou Locust) com medição de p95 e HTTP 5xx.
- **Ambiente:** ambiente local de documentação e análise do PR #154 (docs/aplicacao_dor_dod.md e docs/analise_upload_desempenho.md), sem execução de teste de carga em ambiente de homologação até o momento.
- **Resultado esperado:** carregamento completo em até 5 s no p95 e 0 erros HTTP 5xx; no recorte local do PR #154, foi registrada a conciliação de escopo/condições sem medição de carga em homologação.
- **Evidências:** registros locais em docs/aplicacao_dor_dod.md e docs/analise_upload_desempenho.md (PR #154); relatórios de carga (k6/Locust) e logs HTTP pendentes.
- **Status:** registro local vinculado ao PR #154; validação de desempenho em ambiente de homologação pendente.

## RNF11 · Integridade e Consistência na Catalogação de Exercícios {#rnf11}

**Categoria:** Confiabilidade (Integridade de Dados)

**MVP:** Associado a RFs do MVP

**Descrição:** O sistema deve manter os resultados de busca e filtragem da biblioteca de exercícios (por nome e por fundamento) imediatamente atualizados após operações de cadastro, edição ou exclusão realizadas pelo treinador, impedindo que exercícios removidos ou orientações desatualizadas apareçam nas consultas de novas prescrições, sem comprometer os registros históricos já vinculados aos treinos realizados.

**Origem e perfis:**

- CP4
- Atleta e Treinador

**Regras de negócio associadas:**

- [RN13 · Integridade Referencial na Exclusão de Planejamentos e Exercícios](regras_negocio.md#rn13)
- [RN14 · Gestão da Biblioteca de Exercícios](regras_negocio.md#rn14)

**Verificação e validação:**

- **Verificação (Métrica):** Testes funcionais e de integração comprovando 0 exercícios removidos ou dados desatualizados exibidos nas buscas por nome e filtros por fundamento após operações de cadastro, edição ou exclusão (100% de atualização dos resultados em ≤ 1,0 s), mantendo 100% dos registros de treinos passados íntegros após a exclusão de um exercício.
- **Validação (Justificativa):** Garante que o treinador prescreva apenas exercícios ativos e com orientações corretivas atualizadas, evitando falhas de sincronização ou cache desatualizado na interface sem perder a rastreabilidade dos treinos já executados pelos atletas.

**Checklist estruturado:**

- [ ] Após o treinador cadastrar ou editar um exercício (nome, objetivo, fundamento, vídeo-base, erros comuns e orientações), os dados atualizados refletem imediatamente nas consultas
- [ ] A exclusão de um exercício remove-o imediatamente das listagens de busca e filtro para novas prescrições, preservando intactos os treinos históricos onde ele foi utilizado
- [ ] Consultas por nome e filtragem por fundamento retornam exatamente os registros ativos correspondentes, sem duplicidades ou referências quebradas

## RNF12 · Armazenamento Isolado e Proteção de Mídias {#rnf12}

**Categoria:** Confiabilidade / Segurança

**MVP:** Obrigatório

**Descrição:** Os vídeos enviados pelos atletas devem ser armazenados de forma isolada em armazenamento de objetos em nuvem (externo ao contêiner da aplicação), com criptografia em repouso (AES-256 / SSE) e controle de acesso restrito aos usuários vinculados ao treino. No **MVP (piso mínimo obrigatório)**, toda mídia trafega via HTTPS/TLS, é persistida em bucket privado sem URLs públicas permanentes e acessada apenas mediante requisição autenticada ou URL assinada de curta duração; recursos avançados como chaves gerenciadas pelo cliente (KMS/CMK), marca d'água (watermark) e transcodificação adaptativa permanecem como **escopo evolutivo pós-MVP**.

**Origem e perfis:**

- CP5, CP8
- Atleta e Treinador

**Regras de negócio associadas:**

- [RN03 · Isolamento de Dados da Carteira do Treinador](regras_negocio.md#rn03)
- [RN05 · Política de Exclusão de Conta e Dados (LGPD)](regras_negocio.md#rn05)
- [RN09 · Limite de Mídia por Submissão de Exercício](regras_negocio.md#rn09)

**Verificação e validação:**

- **Verificação (Métrica):** 100% dos vídeos enviados são gravados em object storage externo com criptografia AES-256 habilitada; 0 URLs públicas permanentes expostas; 100% das tentativas de acesso por usuários sem vínculo retornam HTTP 403; e 0 bytes permanecem recuperáveis após solicitação de exclusão (RN05).
- **Validação (Justificativa):** Garante o piso obrigatório de confidencialidade e isolamento das mídias desde a primeira versão do MVP, separando-o claramente de evoluções futuras de criptografia avançada e processamento de vídeo.

**Checklist estruturado:**

- [ ] Os vídeos enviados são armazenados em object storage externo ao contêiner da aplicação, com criptografia em repouso (AES-256) ativa
- [ ] Nenhum arquivo de vídeo é acessível por URL pública estática (somente via endpoint autenticado ou URL assinada temporária)
- [ ] Requisições de acesso feitas por usuários sem vínculo ativo atleta-treinador são bloqueadas com HTTP 403
- [ ] A exclusão da conta ou solicitação do titular remove definitivamente o arquivo do storage em nuvem

## RNF13 · Limites de Duração e Tamanho no Envio de Vídeos {#rnf13}


**Categoria:** Suportabilidade / Usabilidade

**MVP:** Associado a RFs do MVP

**Descrição:** Os vídeos de execução técnica enviados pelos atletas devem respeitar o teto máximo global de 60 segundos de duração e 50 MB de tamanho por arquivo, garantindo estabilidade no upload em redes móveis, previsibilidade de armazenamento e reprodução fluida para avaliação do treinador.

**Origem e perfis:**

- CP5
- Atleta

**Regras de negócio associadas:**

- [RN09 · Limite de Mídia por Submissão de Exercício](regras_negocio.md#rn09)

**Decisão de projeto (Justificativa técnica):**

- **Teto do MVP (60 s e 50 MB por arquivo):** O tamanho de 50 MB segue o limite aplicado no envio e na substituição de vídeos de execução. Em uma gravação de 60 segundos, o tamanho ainda depende da taxa de bits. O aplicativo informa o limite antes do envio, e o servidor verifica o arquivo recebido. [Implementação do envio](https://github.com/mdsreq-fga-unb/REQ-2026.2-T01-SpaceJam/pull/146)
- **Adoção de limite único no MVP:** Embora o domínio admita execuções de durações distintas conforme o exercício (conforme esclarecido por Lucas / ata de 26/09), decidiu-se manter um **teto único global de 60 s no MVP** — suficiente para cobrir a execução completa de qualquer exercício individual sem adicionar complexidade de configuração por exercício no cadastro da biblioteca —, deixando a parametrização de duração máxima por exercício como evolução futura pós-MVP.

**Verificação e validação:**

- **Verificação (Métrica):** 100% dos arquivos com duração `> 60 s` ou tamanho `> 50 MB` são bloqueados antes da conclusão do upload, enquanto 100% dos vídeos válidos em `1080p @ 30 fps` (`≤ 60 s` e `≤ 50 MB`) são aceitos e persistidos sem necessidade de reprocessamento manual.
- **Validação (Justificativa):** Documenta formalmente o critério técnico por trás dos parâmetros numéricos e registra a decisão de escopo do MVP, tornando o requisito reproduzível e auditável.

**Checklist estruturado:**

- [ ] Vídeos com duração superior a 60 segundos são rejeitados com feedback claro ao atleta
- [ ] Arquivos com tamanho superior a 50 MB são bloqueados imediatamente no aplicativo/navegador antes do início do envio, além de serem rejeitados pelo servidor caso enviados diretamente à API, onde será feita validação redundante no servidor (segurança):
- [ ] Vídeos gravados em dispositivos móveis no padrão 1080p a 30 fps com até 60 segundos (≤ 50 MB) são enviados e reproduzidos sem falhas
- [ ] A decisão técnica sobre o teto único (60 s / 50 MB) e o adiamento da duração variável por exercício pós-MVP está registrada e vinculada à RN09

## RNF14 · Assistência e Validação no Preenchimento de Dados {#rnf14}

**Categoria:** Usabilidade

**MVP:** Associados a RFs do MVP

**Descrição:** No **MVP (patamar mínimo obrigatório)**, o sistema deve destacar campos obrigatórios, validar formatos e faixas de valores exigidos pelos fluxos do MVP (incluindo limites numéricos/inteiros e bloqueio de submissão inválida nos critérios de aceitação que referenciam este requisito) e impedir o envio de dados inválidos com indicação do erro. Recursos avançados de assistência proativa e máscaras complementares ficam como **escopo evolutivo**.

**Origem e perfis:**

- CP1, CP3
- Todos os utilizadores (Atleta e Treinador)
**Verificação e validação:**

- **Verificação (Métrica):** Testes funcionais e automatizados de interface nos formulários de cadastro, perfil, testes físicos, planejamentos, exercícios e feedbacks comprovando que `100%` dos campos formatáveis aplicam máscara em tempo real durante a digitação, `100%` dos campos obrigatórios exibem indicação visual clara e `0` requisições de submissão são disparadas ao backend enquanto houver campos obrigatórios vazios ou formatos inválidos.
- **Validação (Justificativa):** Reduz erros de digitação, evita chamadas desnecessárias à API e orienta imediatamente o usuário sobre o preenchimento esperado antes da submissão.

**Checklist estruturado:**

- [ ] Campos com padrão específico (como datas, contatos, durações ou métricas numéricas) aplicam máscara de entrada em tempo real durante a digitação
- [ ] Todos os campos obrigatórios possuem destaque visual explícito antes mesmo da tentativa de envio
- [ ] A validação client-side bloqueia o envio do formulário e exibe mensagens específicas junto ao campo quando há dados ausentes ou em formato inválido
- [ ] Ao corrigir o campo inválido, o alerta de erro é removido imediatamente sem perda dos demais dados já preenchidos

**Registro de evidências da verificação:**

- **Método:** inspeção e testes funcionais nos formulários e endpoints dos RFs associados do MVP (cadastro, perfil, planejamentos, treinos/exercícios, feedbacks e upload) verificando bloqueio de dados ausentes, inválidos ou fora da faixa permitida.
- **Ambiente:** ambiente local de desenvolvimento e homologação do MVP nos navegadores homologados.
- **Resultado esperado:** 100% dos campos obrigatórios e regras de validação/faixa exigidas pelos CAs do MVP bloqueiam submissões inválidas com feedback claro; melhorias evolutivas adicionais registradas separadamente.
- **Evidências:** cenários executados nos critérios de aceitação vinculados e registros de testes locais/homologação.
- **Status:** reclassificado para Associados a RFs do MVP; evidências de execução em homologação pendentes.

## RNF15 · Feedback e Prevenção de Erros no Pré-Envio de Mídia {#rnf15}

**Categoria:** Usabilidade

**MVP:** Obrigatório

**Descrição:** O processamento da prévia e a validação prévia do arquivo de mídia (vídeo) selecionado devem ocorrer integralmente no navegador (lado do cliente), garantindo resposta imediata e assegurando que nenhum dado do arquivo seja transmitido ao servidor ou persistido temporariamente antes da confirmação explícita de envio pelo usuário.

> **Nota de Escopo (Distinção RNF15 × RNF16):** Este requisito trata exclusivamente dos **atributos de qualidade da operação local** — desempenho da renderização no cliente, economia de banda e contenção de tráfego de rede antes do envio (prevenindo submissões acidentais irreversíveis). Os elementos visuais, componentes de tela, mensagens de interface e fluxos de interação do usuário são especificados no **RNF16** (Usabilidade/Comportamento de Interface) e nos critérios de aceitação dos requisitos funcionais de envio de mídia.

**Origem e perfis:**

- OE3 - CP5
- Atleta

**Regras de negócio associadas:**

- [RN09 · Limite de Mídia por Submissão de Exercício](regras_negocio.md#rn09)
- [RN10 · Imutabilidade de Vídeo Após Feedback](regras_negocio.md#rn10)

**Verificação e validação:**

- **Verificação (Métrica):** Prévia/troca local em ≤ 1,0s (até 50 MB) e 0 bytes enviados ao servidor antes da confirmação final.
- **Validação (Justificativa):** Evita o envio acidental de vídeos incorretos (que ficariam imutáveis após o registro de feedback pelo treinador, conforme a RN10), poupa o pacote de dados móveis do atleta e elimina custos com armazenamento temporário de rascunhos no servidor.

**Checklist estruturado:**

- [ ] A prévia local do arquivo é exibida em até 1,0s após a seleção
- [ ] Nenhuma requisição de upload é disparada antes da confirmação
- [ ] A troca ou remoção limpa o estado anterior sem recarregar a tela
- [ ] Arquivos inválidos exibem feedback imediato antes do envio

## RNF16 · Conformidade de Privacidade e Consentimento de Cookies {#rnf16}

**Categoria:** Segurança (Privacidade / LGPD)

**MVP:** Obrigatório

**Descrição:** O sistema deve garantir o registro auditável e imutável do consentimento do usuário em conformidade com a LGPD (Arts. 7º e 8º), bloqueando o acesso às funcionalidades da plataforma enquanto não houver aceite expresso da versão vigente dos Termos de Uso e da Política de Privacidade (com gravação de identificador do usuário, data, hora e número da versão aceita). Adicionalmente, a aplicação web não deve salvar cookies opcionais (estatísticas ou monitoramento) nem disparar scripts de telemetria antes da autorização explícita do usuário, permitindo alterar ou revogar essa permissão de cookies a qualquer momento.

**Origem e perfis:**

- Global / CP8
- Todos os utilizadores (Atleta e Treinador)
**Regras de negócio associadas:**

- [RN15 · Obrigatoriedade de Aceite dos Termos e Privacidade](regras_negocio.md#rn15)

**Verificação e validação:**

- **Verificação (Métrica):** 100% das requisições a funcionalidades protegidas bloqueadas (HTTP 403 ou redirecionamento obrigatório) para usuários sem aceite na versão vigente dos termos; 100% dos aceites persistidos com timestamp e versão; 0 cookies opcionais gravados e 0 scripts de monitoramento disparados antes do consentimento explícito, com registro salvo em ≤ 500 ms.
- **Validação (Justificativa):** Assegura validade jurídica e rastreabilidade do consentimento exigidos pela LGPD (Arts. 7º e 8º), garantindo prova auditável de aceite dos termos vigentes e impedindo coleta indevida de dados de navegação sem autorização.
**Checklist estruturado:**

- [ ] O sistema impede o acesso às funcionalidades da plataforma caso o usuário não tenha aceitado a versão vigente dos Termos de Uso e da Política de Privacidade
- [ ] Cada aceite registra de forma auditável o usuário, a data/hora e a versão exata dos documentos aceitos, exigindo novo aceite após atualizações
- [ ] Nenhum cookie opcional é salvo e nenhum script de estatística ou monitoramento é carregado no primeiro acesso antes da escolha expressa do usuário
- [ ] O usuário consegue consultar, alterar ou revogar suas preferências de cookies opcionais a qualquer momento

## RNF17 · Persistência Durável de Dados e Mídias {#rnf17}

**Categoria:** Confiabilidade

**MVP:** Obrigatório

**Descrição:** O sistema deve garantir a persistência durável de todos os dados estruturados (cadastros, exercícios, planejamentos, treinos e feedbacks) em banco de dados relacional (PostgreSQL) e dos arquivos de mídia (vídeos-base da biblioteca do professor e vídeos de execução dos atletas) em armazenamento de objetos externo à imagem dos contêineres da aplicação. No **MVP (piso mínimo obrigatório)**, os dados e vídeos devem sobreviver integralmente a reinicializações, atualizações e redeploys do ambiente sem perda ou quebra de integridade referencial; mecanismos avançados como backups automáticos *point-in-time* (PITR), replicação multi-região e plano formal de recuperação de desastres (DR) ficam como **escopo evolutivo pós-MVP**.

**Origem e perfis:**

- Global
- Todos os utilizadores (Atleta e Treinador)
**Regras de negócio associadas:**

- [RN13 · Integridade Referencial na Exclusão de Planejamentos e Exercícios](regras_negocio.md#rn13)
- [RN14 · Gestão da Biblioteca de Exercícios](regras_negocio.md#rn14)

**Verificação e validação:**

- **Verificação (Métrica):** Após ciclo controlado de reinicialização e redeploy dos serviços da aplicação, 0 registros estruturados são perdidos no PostgreSQL (`100%` de retenção), `100%` dos vídeos-base e de execução permanecem acessíveis no storage e 0 referências quebradas ocorrem após operações de exclusão (RN13).
- **Validação (Justificativa):** Elimina o risco de perda de estado em ambientes containerizados no MVP, formalizando o requisito mínimo de continuidade operacional e conectando-o aos fluxos de biblioteca e execução.

**Checklist estruturado:**

- [ ] Dados estruturados (usuários, treinos, feedbacks e catálogo) permanecem íntegros no PostgreSQL após reinicialização ou redeploy dos contêineres
- [ ] Vídeos-base cadastrados pelo treinador na biblioteca (RN14) e vídeos enviados pelos atletas permanecem recuperáveis após reinicializações
- [ ] A aplicação de migrações de banco de dados preserva os registros existentes sem perda de dados
- [ ] Operações de exclusão mantêm a integridade referencial do histórico conforme a RN13

**Registro de evidências da verificação:**

- **Método:** execução de ciclo controlado de reinicialização e redeploy dos serviços; conferência da integridade dos registros no PostgreSQL; verificação da recuperação dos vídeos no Supabase Storage; e execução de operações de exclusão para verificar a integridade referencial.
- **Ambiente:** ambiente de homologação do MVP, com PostgreSQL e Supabase Storage configurados conforme a arquitetura da aplicação.
- **Resultado esperado:** 100% dos registros estruturados preservados, 100% dos vídeos de teste recuperáveis após reinicialização e redeploy e nenhuma referência quebrada após operações de exclusão.
- **Evidências:** registros de execução dos testes, consultas de conferência no PostgreSQL, comprovação da recuperação dos vídeos no Supabase Storage e resultados dos testes de exclusão.
- **Status:** pendente de validação em ambiente de homologação, até a execução dos testes.

## RNF18 · Interface de Feedback Anotado {#rnf18}

**Categoria:** Usabilidade

**MVP:** Evolutivos

**Descrição:** A interface do treinador deve permitir a associação de notas e observações textuais diretamente vinculadas à linha do tempo dos vídeos enviados pelos atletas.

**Origem e perfis:**

- CP6
- Professor (Treinador)

**Regras de negócio associadas:**

- [RN10 · Imutabilidade de Vídeo Após Feedback](regras_negocio.md#rn10)
- [RN11 · Exclusividade do Treinador sobre o Feedback](regras_negocio.md#rn11)

**Pendência de escopo:**

- O MVP entrega o feedback textual do [RF3604](requisitos.md#rf3604), vinculado ao vídeo e ao exercício, sem exigência de marcação por timestamp.
- A anotação diretamente vinculada à linha do tempo descrita neste RNF permanece como evolução pós-MVP e depende de confirmação do cliente sobre a forma de apresentação (ver [ata de 08/10/2026](../atas/2026-10-08-lucas/#pontos-a-esclarecer)).

**Verificação e validação:**

- **Verificação (Métrica):** `100%` das anotações salvas com timestamp válido dentro da duração do vídeo (`0 s` até o fim), `0` anotações órfãs ou fora do intervalo e edição/exclusão restrita ao autor original (RN11), com persistência e reexibição correta após recarregar o vídeo.
- **Validação (Justificativa):** Permite ao treinador apontar erros e acertos em momentos específicos da execução, complementando o feedback textual geral do RF3604 sem alterar o escopo já entregue no MVP.

**Checklist estruturado:**

- [ ] O treinador consegue criar notas textuais associadas a um timestamp válido do vídeo
- [ ] As anotações são persistidas e reexibidas nos pontos corretos após recarregar o vídeo
- [ ] Apenas o autor original pode editar ou excluir a anotação (RN11)
- [ ] Anotações sem timestamp ou fora da duração do vídeo são bloqueadas
- [ ] A implementação da linha do tempo foi formalmente confirmada com o cliente antes do incremento