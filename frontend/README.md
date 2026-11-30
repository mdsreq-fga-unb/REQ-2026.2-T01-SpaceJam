# Frontend de acesso

Implementação de US01–US05 em React/Vite, preparada para o contrato de contas da branch `backend-acesso`, commit `8628d27886ff83152a68f53ca80f5409422bf4e1`.

## Configuração

Copie `.env.example` para `.env` dentro de `frontend/` e execute `npm install` e `npm run dev`. Reinicie o Vite ao mudar variáveis de ambiente.

- `VITE_API_URL`: base pública da API, incluindo `/api`. O padrão `/api` usa a mesma origem da aplicação.
- `VITE_PROXY_TARGET`: endereço do backend para o proxy de desenvolvimento; padrão `http://localhost:8000`.

Os Termos de Uso e a Política de Privacidade (US63) vêm do backend (`GET /auth/termos/vigentes/`), configurados por `TERMOS_USO_URL` e `POLITICA_PRIVACIDADE_URL` no `.env` da raiz. Sem os dois, o aceite fica indisponível. As rotas `/termos-de-uso` e `/politica-de-privacidade` exibem o texto da versão 1.0, mantido em `src/features/termos/documentosLegais.ts` (fonte única). Pontos pendentes de confirmação aparecem destacados e contados na página, e a página avisa se `VERSAO_DOCUMENTOS_LEGAIS` divergir da versão vigente do backend. Ao alterar o texto, atualize junto o espelho em `docs/legal/`. Não há aceitações automáticas.

Todas as variáveis `VITE_` ficam visíveis no navegador. Não coloque nelas senhas, chaves Django, credenciais do banco ou código de ativação. A configuração do treinador pertence ao backend. Em produção, providencie o encaminhamento de `/api` pelo servidor; o proxy do Vite só existe em desenvolvimento. Uma API em outra origem depende de configuração de CORS no backend, ausente na versão examinada.

## Contrato utilizado

| Fluxo | Método e rota após a base da API | Dados enviados |
| --- | --- | --- |
| Cadastro de aluno adulto | `POST /auth/cadastro/aluno/` | Identificação, `codigo_treinador`, `data_nascimento`, medidas, `frequencia_semanal`, objetivos, senha e aceite explícito |
| Cadastro de treinador | `POST /auth/cadastro/treinador/` | Identificação, telefone, `codigo_ativacao`, senha e aceite explícito |
| Login de aluno | `POST /auth/login/aluno/` | `apelido`, `senha` |
| Login de treinador | `POST /auth/login/treinador/` | `email`, `senha` |
| Consulta da sessão | `GET /auth/me/` | Access token no cabeçalho Bearer |
| Saída | `POST /auth/logout/` | Refresh token no corpo e access token no cabeçalho |
| Documentos vigentes | `GET /auth/termos/vigentes/` | Nenhum (rota pública) |
| Atualização de termos | `POST /auth/aceitar-termos/` | `aceite_termos: true` e `versao` exibida, somente após ação da pessoa |

A interface recebe altura e envergadura em centímetros e converte para metros, sem arredondamento silencioso. Peso continua em kg. O servidor decide intervalos e precisão válidos; erros de validação são exibidos junto aos campos. O cadastro não inicia sessão automaticamente. O código de convite retornado ao treinador é mostrado após o cadastro.

O login conserva os tokens access e refresh e confirma o perfil pelo servidor. A saída elimina a sessão local imediatamente e envia o refresh com o access no cabeçalho. O backend revoga o refresh, rejeita o access usado no logout e recusa refresh de outro usuário. Se o encerramento falhar, a interface informa que ele não foi confirmado no servidor. A restauração da sessão consulta `/auth/me/`; não foi acrescentada renovação automática do access token.

## Erros comuns e orientações corretivas (US37)

Telas do treinador para manter os pares **erro comum + orientação corretiva** de cada exercício da biblioteca. O acesso é pelo botão "Erros e orientações" no detalhe do exercício. Todas as rotas usam `RotaProtegida papel="TREINADOR"`; a proteção de verdade continua no backend (CA04).

| Rota | Tela | Chamada à API |
| --- | --- | --- |
| `/exercicios/:exercicioId/erros-orientacoes` | Lista do exercício, com estado vazio | `GET /exercicios/:id/` (campo `erros_orientacoes`) |
| `/exercicios/:exercicioId/erros-orientacoes/novo` | Adicionar nova orientação | `POST /exercicios/:id/erros-comuns/` |
| `/exercicios/:exercicioId/erros-orientacoes/:erroId/editar` | Editar orientação (CA01) | `PUT /exercicios/:id/erros-comuns/:erroId/` |
| `/exercicios/:exercicioId/erros-orientacoes/:erroId/remover` | Confirmar a remoção (CA02) | `DELETE /exercicios/:id/erros-comuns/:erroId/` |

- O corpo leva só `erro` e `orientacao_corretiva`; o exercício vem sempre da URL. Os dois campos são obrigatórios e têm limite de 1000 caracteres, os mesmos do backend. Os espaços nas pontas são removidos antes do envio.
- Os erros 400 do backend aparecem no campo correspondente; 403, 404 e falhas de rede aparecem em `role="alert"`, sem perder o que foi digitado.
- Depois de salvar ou remover, a lista mostra um aviso em `role="status"`. O aviso sai do histórico do navegador e não reaparece ao recarregar.
- A remoção é definitiva e vale só para o exercício. Treinos já prescritos devem manter a cópia das orientações (RN23); essa parte depende da prescrição (RF2307).
- O formulário do exercício (US39) não envia a lista, portanto editar o exercício não apaga os itens. O campo de texto antigo "Erros comuns" saiu da consulta e do formulário do exercício; o valor já salvo é preservado ao editar, e os erros passam a ser mantidos só em "Erros e orientações".
- Código: `src/features/exercicios/` (`ErrosOrientacoesExercicio.tsx`, `ErroOrientacaoPage.tsx`, `RemoverErroOrientacaoPage.tsx`, `components/ErroOrientacaoForm.tsx` e `ErrosOrientacoes.module.css`). Testes: `tests/us37-erros-orientacoes-*.test.ts(x)`.

## Vídeo de execução do exercício (US42)

O aluno envia, substitui ou reenvia o vídeo da execução de um exercício do treino, e o treinador assiste a esse vídeo. A API está descrita em `backend/README.md` (seção US42). O código fica em `src/features/videos/`, e os testes em `tests/us42-*.test.ts(x)`.

| Rota | Tela | Quem |
| --- | --- | --- |
| `/treinos/:treinoId?exercicio=:itemId` | Exercício do treino com o cartão "Vídeo da execução" | Aluno e treinador |
| `/treinos/:treinoId/exercicios/:itemId/video/enviar` | Envio: escolher, verificar, prévia, enviar, confirmar | Aluno |
| `/treinos/:treinoId/exercicios/:itemId/video[?tentativa=N]` | Assistir ao vídeo, com status, feedback do treinador e tentativas | Aluno dono e treinador (CA04) |
| `/treinos/meus-videos` | Meus vídeos, agrupados por treino e exercício | Aluno |

- **O servidor decide a ação.** O botão mostrado vem de `envioVideo`/`envio` e pode ser "Enviar vídeo da execução", "Substituir vídeo" (RN10, CA05) ou "Enviar nova tentativa" (RN09/RN06). Quando o envio está bloqueado (treino concluído, exercício validado ou vídeo já avaliado), a tela explica o motivo em vez de deixar o aluno tentar e falhar. Com o vídeo já avaliado (`VIDEO_AVALIADO`), "Substituir vídeo" continua visível, mas **inativo** e descrito pelo motivo (`motivoId` em `BotaoSubstituirVideo`, sem seletor de arquivo), no exercício, em Meus vídeos e na tela de assistir (US43 CA01).
- **Nada sai do aparelho antes da confirmação (RNF15, CA03).** Formato, tamanho e duração são verificados localmente. A duração é lida no cabeçalho MP4/MOV, como no backend, por isso funciona até com vídeos HEVC que o navegador não reproduz. Os limites ficam em `verificacaoVideo.ts`: 60 s e 50 MB, os mesmos de `VIDEO_MAX_SEGUNDOS`/`VIDEO_MAX_BYTES`; altere os dois juntos. Quando um vídeo é recusado, a tela mostra qual regra falhou e o valor encontrado.
- **Duração ilegível não bloqueia.** Se o cabeçalho não puder ser lido, a duração vem do player do navegador; se nenhum dos dois ler, o envio segue com o aviso "a duração será conferida no envio" e o servidor valida a duração real. Formato e tamanho sempre bloqueiam. Vídeo vazio (0 bytes, típico de vídeo só na nuvem) tem mensagem própria.
- **Seletor da galeria no Android.** Com `accept` só de tipos de mídia, o Chrome do Android abre o Google Fotos/Photo Picker, que entrega arquivos ilegíveis para a página (`NotReadableError`). Por isso, no celular, "Escolher da galeria" usa um `accept` com um tipo que não é de mídia (`ACEITE_GALERIA_CELULAR`), e o Android abre o seletor nativo ("Arquivos"/"Câmera"). Todo botão que escolhe um vídeo já gravado ("Escolher da galeria", "Escolher outro vídeo", "Selecionar outro arquivo" e "Substituir vídeo") usa a mesma regra (`aceiteDaGaleria()`). O seletor da câmera ("Gravar agora") não mudou. Tipo vazio ou genérico é inferido pela extensão.
- **"Substituir vídeo" abre o seletor no clique.** O navegador só deixa abrir o seletor de arquivos dentro do clique do usuário, então o botão (`BotaoSubstituirVideo`) abre o seletor ali mesmo, e o arquivo segue em memória (`arquivoEscolhido.ts`, nada no histórico) para a revisão "Revise a substituição". "Enviar vídeo da execução" e "Enviar nova tentativa" levam à tela com "Gravar agora" e "Escolher da galeria".
- **Envio direto ao Storage (CA02).** `XMLHttpRequest` com barra de progresso real. A barra fica em 99% até o `POST .../video/` confirmar. Fechar a aba durante o envio pede confirmação, e cancelar pede confirmação num diálogo. Se a conexão cair, a tela informa em que porcentagem parou, e "Tentar novamente" reaproveita o mesmo arquivo.
- **Erros padronizados.** O `code` do backend define a tela: `409` de bloqueio, `ARQUIVO_INVALIDO` (volta à verificação), `401` (sessão expirada) e qualquer outro erro, inclusive `503 ARMAZENAMENTO_INDISPONIVEL`, que leva a "Não foi possível concluir", com "Tentar novamente" quando faz sentido.
- **Assistir.** O vídeo toca pelo link de 10 minutos. Se o link vencer com a tela aberta, um novo é pedido automaticamente e o vídeo retoma do mesmo ponto.
- **Volta ao exercício.** As telas de vídeo voltam com `?exercicio=<id>` e um aviso de confirmação no `state`. O endereço é limpo em seguida, então recarregar a página não repete o aviso.

## Feedback do treinador (US45/US46) e notificações (US48)

- **Fluxo do treinador:** Treino → Consultar exercício → Assistir ao vídeo do aluno (`/treinos/:treinoId/exercicios/:itemId/video`) → **Registrar feedback** ou **Editar feedback** → `/treinos/:treinoId/exercicios/:itemId/feedback` (`FeedbackTreinadorPage`).
- **Avaliar execução / Editar feedback:** texto obrigatório (`CampoFeedback`, mesmas regras do feedback do aluno) e avaliação opcional do exercício (Concluído ou Corrigir/Refazer). Envia `POST` ou `PATCH` em `/api/treinos/exercicios/:itemId/video/feedback/`. Cancelar volta ao vídeo sem enviar nada. Não há exclusão (RF3606 é Posterior).
- **Feedback publicado:** "Voltar ao treino" é a ação principal, porque o próximo passo comum é avaliar o exercício seguinte; "Editar feedback" é secundária. "Concluir este treino?" e "Treino concluído" continuam em `EstadoTreino`.
- **Notificações do aluno:** `NotificacoesProvider` (em `App.tsx`) é a fonte única da contagem: busca `GET /api/notificacoes/contagem/` ao entrar, ao trocar de tela, a cada 60 s com a aba visível e ao voltar à aba, e para após um 401. O sino (`SinoNotificacoes`, em `TreinoLayout` e `LayoutAluno`) só carrega a lista ao ser aberto; abrir um aviso marca como lido e leva ao vídeo com o feedback. O detalhe do treino destaca o aviso não lido daquele treino ("Ver feedback").
- **Componentes compartilhados:** `PlayerVideo` (vídeo com renovação do link de 10 min) e `CampoFeedback`.
- **Testes:** `tests/us45-us46-feedback-treinador.test.tsx` e `tests/notificacoes.test.tsx`.

## Pendências para o incremento

- Validar com o responsável pela plataforma os pontos destacados nos documentos legais (DoD06) e publicar com zero pendências, mantendo `VERSAO_DOCUMENTOS_LEGAIS` igual a `TERMOS_VERSAO_ATUAL`. Configurar uma URL não comprova conteúdo, disponibilidade ou validação do documento.
- Definir com os responsáveis o fluxo comprovável de consentimento de menores (RN16/US65). Até lá, frontend e backend recusam o cadastro de menores de 18 anos, como preveem os Termos v1.0.
- Garantir a preservação das revogações de access no ambiente de entrega. O backend usa `LocMemCache`, restrito ao processo: perda ou remoção da entrada permite reutilizar o access ainda não expirado; outros processos não compartilham essas revogações. A revogação do refresh é registrada no banco.
- Confirmar ativação/treinador único no ambiente de entrega, destinos finais após login e executar os fluxos no PostgreSQL/Docker previsto pela equipe. A tela de conta existente foi mantida; a biblioteca de exercícios não foi incorporada.

## Verificações

`npm test -- --pool=threads`, `npm run lint` e `npm run build` executam a suíte padrão e as verificações estáticas. Os testes de contrato isolam a rede com respostas simuladas.

`tests/acesso-api-real.test.tsx` é opcional e usa HTTP real. Só execute contra uma cópia descartável do backend, com banco vazio, migrações aplicadas e proxy do Vite ativo. Defina `SPACE_JAM_API_TEST_URL` com a base local (por exemplo `http://127.0.0.1:5173/api`) e `SPACE_JAM_TEST_ACTIVATION_CODE` com o código desse backend de teste, apenas no processo de testes. Execute `npm test -- --pool=threads tests/acesso-api-real.test.tsx`. Não use banco da equipe: a suíte cria contas fictícias e o backend permite apenas um treinador. Na execução padrão esses testes ficam ignorados por falta das variáveis explícitas.

A suíte renderiza os componentes React em jsdom e usa a API real pelo proxy do Vite. Além dos fluxos de acesso, ela verifica edição e consulta de cadastro, perfil de aluno vinculado e troca de senha com rejeição das credenciais da sessão anterior.

Para incluir a recuperação de senha no teste HTTP, aponte `SPACE_JAM_TEST_MAIL_DIR` para um diretório vazio em que as mensagens serão gravadas. Use o backend de e-mail em arquivo do Django com `EMAIL_FILE_PATH` ou um SMTP de teste que grave as mensagens recebidas nesse diretório. Configure `FRONTEND_URL` com a origem do frontend local. O teste lê o link gerado, redefine a senha e verifica que o link não pode ser reutilizado.

Os resultados registram o comportamento no ambiente de teste. A revisão independente, os documentos de termos vigentes e a validação pelo cliente seguem o fluxo da equipe.

### Integração da Iteração 2

- US07 e US53 permitem que o aluno atualize e consulte seus dados cadastrais. O telefone é opcional e pode ser removido ao limpar o campo.
- US08 e US10 conectam a troca de senha e a recuperação com link de uso único à API de contas. Para validar o fluxo com a configuração de entrega, use PostgreSQL 16 e configure o backend SMTP do Django.
- US52 carrega a carteira do treinador de `GET /api/alunos-acompanhados/`. A ação **Ver perfil** usa o identificador devolvido na lista para abrir o perfil real da US61.
- US61 também funciona pela rota direta. A exibição de lesões registradas depende da persistência pela US11.
- US11 permite ao treinador abrir **Registrar lesão** no perfil de um aluno acompanhado. O formulário envia a descrição de até 300 caracteres para `POST /api/contas/alunos/{aluno_id}/lesoes/` e mostra o registro salvo no histórico. A rota exige o backend da US11 com as migrações de contas aplicadas.

## Status de treino e feedback na Iteração 3

- **US23** — A rota autenticada `/treinos/:treinoId` carrega o detalhe e o status pela API. O treinador abre o treino pelo planejamento de um aluno acompanhado.
- **US29** — O aluno pode marcar um treino como feito, inclusive depois de devolvido, e desfazer a marcação enquanto o treino aguarda avaliação.
- **US15** — O treinador pode devolver o treino para correção ou confirmar a conclusão. A tela usa o estado retornado pelo servidor e atualiza a consulta ao receber HTTP 409.
- **US49 e US50** — Na tela do exercício do treino, o aluno registra seu feedback com `POST` e edita o mesmo registro com `PATCH`, em `/api/treinos/exercicios/:itemId/feedback-aluno/`. O detalhe do treino já inclui o feedback salvo e sua marca de edição. Após a conclusão o formulário fica indisponível.

A navegação do aluno pelo próprio planejamento é a US60. A prescrição, a execução e o feedback usam os mesmos identificadores de treino e exercício. Os testes da rota e do formulário ficam em `tests/TreinoPage.test.tsx`.

## Iteração 4 · biblioteca e histórico

| US | Acesso na aplicação | Integração |
| --- | --- | --- |
| US33 | Biblioteca → Consultar exercício → Erros e orientações → Associar erros e orientações | A API lista pares disponíveis em `GET /api/exercicios/:exercicioId/erros-comuns/candidatos/` e copia os selecionados pelo `POST /api/exercicios/:exercicioId/erros-comuns/associar/`. Cada cópia pertence ao exercício de destino. A prescrição preserva os pares conforme a RN23. |
| US41 | Campo “Buscar por nome” na biblioteca, em `/exercicios` | A busca aceita parte do nome e ignora maiúsculas e minúsculas. Cadastro e edição atualizam a lista pela resposta da API. |
| US28 | Perfil do aluno acompanhado → Ver histórico de treinos | `GET /api/treinos/alunos/:alunoId/historico/` traz os treinos concluídos do aluno da carteira, com paginação. |
| US58 | Menu Histórico na conta do aluno | `GET /api/treinos/meu-historico/` traz os treinos do próprio aluno em todos os estados, com paginação. |

Os detalhes dos dois históricos usam `GET /api/treinos/:treinoId/`, com os dados preservados da prescrição e os feedbacks do aluno. O detalhe também exibe a dificuldade registrada pelo aluno. O feedback do treinador ainda depende das histórias correspondentes. O detalhe da US28 também depende da integração de vídeos de execução. Na US41, falta validar o efeito da exclusão na busca quando essa operação estiver disponível.

A rota `/previa/iteracao-4` usa dados fictícios para revisar os estados da interface em desenvolvimento. O build de produção exclui essa rota. Os testes das rotas integradas ficam em `tests/IntegracaoBibliotecaHistoricos.test.tsx`.

## Iteração 4 · dificuldades, feedback do aluno e exclusão de dados

- **US12, US13 e US14:** no detalhe do exercício, a nota pertence ao item prescrito. O aluno salva por `POST` e edita por `PATCH` em `/api/treinos/exercicios/:itemId/dificuldade/`. O primeiro registro confirma que o aluno realizou aquele exercício e está disponível com o treino em andamento. Quando a API informa que um exercício ainda não foi realizado, a tela usa essa informação. A tela e a API bloqueiam alterações após a conclusão.
- **US51:** no detalhe e no histórico do treino, o treinador consulta o feedback do aluno em somente leitura, com a indicação de edição. A medição do CA04 depende do ambiente de entrega.
- **US64:** na conta do aluno, a entrada fica em **Preferências de privacidade → Excluir meus dados**. O fluxo usa a senha atual e a confirmação explícita em `POST /api/auth/excluir-conta/`. Depois da resposta de sucesso, a tela mostra o protocolo e encerra a sessão. A remoção de arquivos de vídeo (CA03) depende da integração do armazenamento de vídeos de execução.

A rota `/previa/iteracao-4/registros` permanece disponível somente em desenvolvimento,
com dados fictícios em memória para revisar os estados das telas.
