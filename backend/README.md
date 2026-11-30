# Backend — Space Jam

API em Django + Django REST Framework, com PostgreSQL e autenticação JWT.

> Documentação técnica para a equipe. Este arquivo fica no repositório e **não entra na publicação do MkDocs**, que publica apenas o conteúdo de `docs/`.

## Como executar

A partir da raiz do repositório, com o arquivo `.env` criado a partir do `.env.example`:

```bash
docker compose up -d
```

- API: `http://localhost:8000/api/` (health check em `/api/health/`)
- Django Admin: `http://localhost:8000/admin/`

Verificações:

```bash
docker compose exec backend python manage.py check
docker compose exec backend python manage.py makemigrations --check --dry-run
docker compose exec backend python manage.py test
```

## API: Termos de Uso e Política de Privacidade (US63)

O aceite da versão vigente dos documentos é obrigatório (RN15). A regra fica centralizada em `apps/contas/termos.py`, e o bloqueio é a permissão global `TermosVigentesAceitos` (`DEFAULT_PERMISSION_CLASSES`).

Usuários autenticados com termos pendentes recebem `403` em todas as rotas protegidas. Ficam liberadas as rotas públicas (cadastros, logins, refresh, health e `auth/termos/vigentes/`) e as rotas autenticadas `auth/me/`, `auth/aceitar-termos/` e `auth/logout/`. Sem autenticação, a resposta continua sendo `401`.

### Rotas

| Rota | Acesso | Corpo / resposta |
| --- | --- | --- |
| `GET /api/auth/termos/vigentes/` | Pública | `{ "versao", "termos_uso_url", "politica_privacidade_url", "disponivel" }`. As URLs vêm `null` quando os documentos estão indisponíveis. |
| `POST /api/auth/aceitar-termos/` | Autenticada | Corpo `{ "aceite_termos": true, "versao": "1.0" }` (`versao` é opcional). Resposta com os dados do usuário. |

### Respostas

Os erros seguem o formato `{ "detail": "...", "code": "..." }`.

| Status | `code` | Quando |
| --- | --- | --- |
| `200` | — | Aceite de uma versão já aceita. Nenhum registro novo é criado (idempotente). |
| `201` | — | Aceite registrado no histórico (`HistoricoAceiteTermos`) e no cache do usuário. |
| `400` | `ACEITE_OBRIGATORIO` | `aceite_termos` ausente ou falso. Vale também para os cadastros de aluno e treinador. |
| `403` | `TERMOS_PENDENTES` | Rota protegida acessada com termos pendentes. Inclui `versao_atual`. |
| `409` | `TERMOS_VERSAO_DIVERGENTE` | `versao` enviada difere da vigente. Inclui `versao_atual`. |
| `503` | `TERMOS_INDISPONIVEIS` | Documentos não configurados. Vale também para os cadastros de aluno e treinador. |

### Variáveis de ambiente

Definidas no `.env` da raiz (modelo em `.env.example`):

| Variável | Uso |
| --- | --- |
| `TERMOS_VERSAO_ATUAL` | Versão vigente dos documentos. Ao alterá-la, todos os usuários precisam aceitar de novo. |
| `TERMOS_USO_URL` | Endereço dos Termos de Uso (`http(s)://…` ou caminho iniciado por `/`). |
| `POLITICA_PRIVACIDADE_URL` | Endereço da Política de Privacidade, no mesmo formato. |

Sem as duas URLs válidas, o aceite e os cadastros respondem `503`. O frontend lê esses valores pela rota `GET /api/auth/termos/vigentes/`.

### Documentos

O texto da versão 1.0 dos Termos de Uso e da Política de Privacidade é exibido pelas rotas `/termos-de-uso` e `/politica-de-privacidade` do frontend, a partir de `frontend/src/features/termos/documentosLegais.ts`. O espelho em `docs/legal/` deve ser atualizado junto e continua no `exclude_docs` do `mkdocs.yml` até a aprovação formal. Os pontos ainda pendentes de confirmação aparecem destacados nas páginas.

O cadastro de aluno recusa menores de 18 anos (`400`, campo `data_nascimento`) até existir o fluxo verificável de consentimento do responsável (RN16/US65). O campo `consentimento_responsavel` do modelo foi mantido para esse fluxo futuro.

## Recuperação de senha (US10)

A solicitação e a redefinição são públicas. Elas estão disponíveis antes do login e do aceite dos termos.

| Rota | Corpo da solicitação |
| --- | --- |
| POST /api/auth/recuperar-senha/ | email |
| POST /api/auth/redefinir-senha/ | token, nova_senha, confirmacao_senha |

O pedido retorna HTTP 200 com a mesma mensagem para endereços cadastrados, desconhecidos, limitados ou com falha de envio. Falhas do serviço de e-mail ficam registradas no log. O link mais recente permanece válido por até uma hora, sobrevive à reinicialização da aplicação e só pode ser usado uma vez. Erros de link retornam HTTP 400 com código token_invalido, token_expirado ou token_usado. Após a redefinição, entre novamente com a nova senha.

Configure FRONTEND_URL com a URL pública do frontend. Em produção, use HTTPS e configure o backend SMTP com as variáveis EMAIL_* do arquivo .env.example. Em desenvolvimento, o backend de console exibe a mensagem no log local. O limite padrão é de cinco pedidos por e-mail e vinte por IP em quinze minutos. A aplicação conta o IP da conexão. Em ambientes atrás de proxy, aplique também o limite por IP do cliente na borda.

Execute as migrações do Django antes de liberar o fluxo. Solicitações emitidas antes da mudança de armazenamento precisam ser refeitas.

## API: Erros comuns e orientações corretivas (US37)

Cada exercício da biblioteca pode ter uma lista de pares **erro comum + orientação corretiva** (modelo `ErroComumExercicio`, em `apps/exercicios/`). A US37 (RF2420) permite ao treinador editar (CA01) e remover (CA02) esses pares. O cadastro (US36) usa a mesma API.

Cada item pertence a um único exercício; não há catálogo compartilhado entre exercícios. A lista é opcional no exercício, mas, dentro de um item, o erro e a orientação são obrigatórios (RN22).

As telas do treinador que usam esta API estão descritas em `frontend/README.md`, na seção "Erros comuns e orientações corretivas (US37)".

### Acesso

As rotas usam `[*ROTA_PROTEGIDA, IsTreinador]` (`apps/contas/permissions.py`):

- sem autenticação: `401`;
- treinador ou aluno com termos pendentes: `403` com `code` `TERMOS_PENDENTES` (US63);
- aluno com termos aceitos: `403` (CA04, RN14, RNF08).

O exercício vem sempre da URL. Um exercício inexistente, ou um item acessado pelo exercício errado, responde `404`. Campos `exercicio` ou `id` enviados no corpo são ignorados.

### Rotas dos erros comuns

| Rota | Ação | Resposta de sucesso |
| --- | --- | --- |
| `GET /api/exercicios/<exercicio_id>/erros-comuns/` | Lista os itens do exercício, em ordem de criação | `200` com a lista de itens |
| `POST /api/exercicios/<exercicio_id>/erros-comuns/` | Cadastra um item (US36) | `201` com o item criado |
| `GET /api/exercicios/<exercicio_id>/erros-comuns/<id>/` | Consulta um item | `200` com o item |
| `PUT /api/exercicios/<exercicio_id>/erros-comuns/<id>/` | Edita o item; os dois campos são obrigatórios (CA01) | `200` com o item atualizado |
| `PATCH /api/exercicios/<exercicio_id>/erros-comuns/<id>/` | Edita só os campos enviados (CA01) | `200` com o item atualizado |
| `DELETE /api/exercicios/<exercicio_id>/erros-comuns/<id>/` | Remove o item **de forma definitiva** (CA02; "Remover orientação" e a confirmação "Remover orientação?" nas telas) | `204` sem corpo |

Corpo de `POST` e `PUT`:

```json
{ "erro": "Olhar somente para a bola.", "orientacao_corretiva": "Mantenha o olhar à frente durante o deslocamento." }
```

Item na resposta:

```json
{
  "id": 1,
  "erro": "Olhar somente para a bola.",
  "orientacao_corretiva": "Mantenha o olhar à frente durante o deslocamento.",
  "criado_em": "2026-11-25T10:09:43.361995-03:00",
  "atualizado_em": "2026-11-25T11:14:41.857730-03:00"
}
```

### Validação e erros

| Status | Quando | Corpo |
| --- | --- | --- |
| `400` | `erro` ou `orientacao_corretiva` ausente (no `POST` e no `PUT`), vazio, só com espaços ou com mais de 1000 caracteres | `{ "<campo>": ["mensagem"] }` |
| `401` | Requisição sem autenticação, ou token inválido ou vencido | `{ "detail": "..." }`; com token inválido ou vencido, também `code` `token_not_valid` |
| `403` | Aluno (`"Apenas treinadores podem fazer isso."`) ou termos pendentes (`code` `TERMOS_PENDENTES`) | `{ "detail": "..." }` |
| `404` | Exercício inexistente, item inexistente ou item de outro exercício | `{ "detail": "..." }` |

Os espaços nas pontas dos dois textos são removidos ao salvar.

### Consulta do exercício

`GET /api/exercicios/` e `GET /api/exercicios/<id>/` trazem o campo **somente leitura** `erros_orientacoes`, com os itens no formato acima. O `PUT`/`PATCH` do exercício (US39) ignora esse campo e nunca apaga itens. O campo de texto antigo `erros_comuns` continua no exercício, sem migração, por compatibilidade com a US39.

Criar, editar ou remover um item não altera o exercício (`atualizado_em` e `erros_comuns` ficam como estavam).

### Treinos já prescritos (RN23) — contrato para o RF2307

A prescrição de treinos ainda não existe. Quando for implementada, ela deve **copiar** os dados do exercício no momento da prescrição, usando `snapshot_exercicio(exercicio)` de `apps/exercicios/services.py`, e **não** referenciar o exercício nem os itens. É isso que garante que editar ou remover itens na biblioteca não altere treinos já prescritos, já que a remoção do item é definitiva.

A função devolve dados puros, sem ids e serializáveis em JSON:

```json
{
  "nome": "Drible com deslocamento",
  "objetivo": "Conduzir a bola em movimento",
  "fundamento": "DRIBLE",
  "fundamento_nome": "Drible",
  "orientacoes": "",
  "erros_comuns": "",
  "video_base": "",
  "erros_orientacoes": [
    { "erro": "Olhar somente para a bola.", "orientacao_corretiva": "Mantenha o olhar à frente durante o deslocamento." }
  ]
}
```

Para copiar vários exercícios sem uma consulta por exercício, carregue-os com `prefetch_related("erros_orientacoes")`. O teste integrado do CA03 (`test_ca03_treino_prescrito_mantem_orientacoes`, em `apps/exercicios/tests.py`) está marcado como pulado até o RF2307 existir e já traz o roteiro a seguir.

## API: Vídeo de execução do exercício (US42)

O aluno envia um vídeo da execução de um exercício do treino para o treinador avaliar (RF3501). O código fica em `apps/videos/`, e toda chamada ao Supabase Storage passa por `apps/videos/storage.py`.

### Por que o vídeo não passa pelo Django

O arquivo vai do aparelho **direto** ao Supabase Storage, por um link de envio assinado. O Django confere quem pode enviar, escolhe o caminho do arquivo e, no fim, confere o que chegou. Assim a API só recebe JSON pequeno: um vídeo de dezenas de MB não ocupa o servidor durante o envio, não esbarra em limites de tamanho de requisição da hospedagem (4,5 MB na Vercel) e a barra de progresso (CA02) mede o envio real.

O link de envio vale para um único caminho, escolhido pelo Django, não sobrescreve arquivos e vence em 2 horas.

### Fluxo

1. `POST /api/treinos/exercicios/<item_id>/video/upload-url/` (aluno dono do treino) com `{ "nomeArquivo", "tipo", "tamanhoBytes", "duracaoSegundos" }` (`tipo` e `duracaoSegundos` são opcionais; ver Limites). Responde `urlUpload`, `tipoConteudo`, `comprovante`, `modo` (`NOVO`, `SUBSTITUICAO` ou `NOVA_TENTATIVA`) e `substituiVideo`. O app só chama esta rota **depois** que o aluno confirma na prévia (RNF15/CA03).
2. O app envia o arquivo com `PUT` em `urlUpload` (`XMLHttpRequest` + `FormData`, com o tipo `tipoConteudo`).
3. `POST /api/treinos/exercicios/<item_id>/video/` com `{ "comprovante" }`. Primeiro confere a autoria: quem não é o aluno dono do treino recebe `403` antes de qualquer análise do comprovante (US43 CA04). Depois confere o arquivo real e cria a submissão (`201`), substitui o vídeo ainda não avaliado e apaga o antigo (`200`, CA05) ou abre nova tentativa (`201`, RN09/RN06). A resposta traz `modo`.
4. `GET /api/treinos/exercicios/<item_id>/video/` (aluno dono ou treinador da carteira, CA04). Responde o vídeo atual e `urlVisualizacao`, válida por 10 minutos (se vencer, chame de novo). `?tentativa=N` traz uma submissão anterior.
5. `GET /api/treinos/meus-videos/` (só aluno). Lista todos os vídeos do aluno, de todos os treinos (filtro opcional `?treino=<id>`), com `exercicioNome`, `treinoId`, `treinoNome`, `tentativa`, `status` (`AGUARDANDO_AVALIACAO` ou `AVALIADO`), `feedbackTreinador`, `atual` e, no vídeo atual de cada exercício, `envio` (abaixo). Tentativas antigas vêm com `atual: false` e `envio: null`.

6. `GET /api/treinos/exercicios/<item_id>/video-aluno/` (só treinador da carteira, US56). Traz aluno, exercício, treino, o vídeo com `urlVisualizacao`, `feedbackAluno`, `exercicioStatus` e `treinoStatus`. `?tentativa=N` traz uma submissão anterior.
7. `POST` / `PATCH /api/treinos/exercicios/<item_id>/video/feedback/` (só treinador da carteira). Detalhes em "Feedback do treinador" abaixo.

`<item_id>` é o `exercicios[].id` de `GET /api/treinos/<treino_id>/`, que também traz por exercício `status`, `videoExecucao` (vídeo da submissão atual ou `null`) e `envioVideo`.

### O que o aluno pode fazer (`envioVideo` / `envio`)

`{ "permitido", "modo", "motivo" }`, decidido em `apps/videos/tentativas.py` e aplicado igual nas rotas de envio. A tela mostra só o botão que o servidor vai aceitar:

| Situação | `modo` | `motivo` | Botão |
| --- | --- | --- | --- |
| Sem vídeo | `NOVO` | — | Enviar vídeo |
| Vídeo sem feedback do treinador (RN10) | `SUBSTITUICAO` | — | Substituir vídeo |
| Vídeo avaliado e exercício (ou treino) devolvido para "Corrigir/Refazer" (RN09/RN06) | `NOVA_TENTATIVA` | — | Enviar nova tentativa |
| Vídeo avaliado, sem devolução | — | `VIDEO_AVALIADO` | Substituir vídeo **inativo**, com o motivo ao lado (vídeo imutável, US43 CA01) |
| Exercício validado como "Concluído" (RN06) | — | `EXERCICIO_CONCLUIDO` | nenhum |
| Treino concluído (RN07) | — | `TREINO_CONCLUIDO` | nenhum |

Cada submissão tem um único vídeo (`VideoExecucao.tentativa`, único por exercício). Uma nova tentativa não apaga a anterior: ela fica no histórico com o feedback recebido. O feedback do treinador (`FeedbackTreinador`, um por vídeo) é registrado e editado pela rota da US45/US46; no admin ele é só consulta.

### Limites (RN09, RNF06, RNF13)

Formatos `.mp4`/`.mov`, até `VIDEO_MAX_SEGUNDOS` (60) e `VIDEO_MAX_BYTES` (**50 MB por arquivo**, limite adotado pelo projeto; a documentação será ajustada).

- **Tamanho:** conferido no app, no passo 1, pelo próprio bucket durante o envio (testado: 51 MB recusado com `400`; o app trata `400`/`413`/`415` como arquivo recusado) e no passo 3, com o tamanho real do arquivo. Arquivo vazio é recusado no passo 1 e no passo 3.
- **Formato:** extensão e tipo no passo 1; tipo real do arquivo no passo 3; e a estrutura MP4/MOV do arquivo (um `.avi` renomeado é recusado). Seletores de mídia do Android podem informar tipo vazio ou `application/octet-stream`, ou um nome sem extensão: o tipo vem da extensão e a extensão vem do tipo. Sem nenhum dos dois, ou com uma extensão errada (ex.: `.avi`), o pedido é recusado. `tipoConteudo` sempre volta como `video/mp4` ou `video/quicktime`, compatível com a política do bucket.
- **Duração:** informada pelo app no passo 1 (opcional: se o aparelho não conseguir lê-la, o campo pode faltar) e **lida do próprio arquivo** no passo 3 (`apps/videos/midia.py`). O servidor busca por Range HTTP só os cabeçalhos das caixas e o `moov/mvhd` (alguns KB), sem baixar nem decodificar o vídeo. A duração salva é a real, arredondada para cima.

Arquivo recusado no passo 3 é apagado do Storage antes da resposta.

### Erros (`{ "detail", "code" }` em todas as respostas de erro destas rotas)

| Status | `code` | Quando |
| --- | --- | --- |
| `400` | `ARQUIVO_INVALIDO` | Passo 1: dados fora dos limites (vem também `campos: { "<campo>": ["mensagem"] }`). Passo 3: arquivo real fora do formato, do tamanho ou da duração, ou ilegível (e é apagado) |
| `400` | `COMPROVANTE_INVALIDO` | Aluno dono do treino com comprovante ausente, alterado, de outro exercício, ou com mais de 2 horas (outro aluno recebe `403`, ver abaixo) |
| `400` | `ARQUIVO_NAO_ENCONTRADO` | O arquivo não chegou ao Storage |
| `401` | `NAO_AUTENTICADO` | Sem login |
| `403` | `SEM_PERMISSAO` / `TERMOS_PENDENTES` | Outro aluno (em qualquer passo, inclusive na confirmação, US43 CA04), treinador de outra carteira, papel errado / termos não aceitos (RN15) |
| `404` | `NAO_ENCONTRADO` / `VIDEO_NAO_ENCONTRADO` | Exercício inexistente / exercício sem vídeo (ou tentativa inexistente) |
| `409` | `VIDEO_AVALIADO` | Treinador já registrou feedback (RN10), inclusive se avaliou enquanto o arquivo subia |
| `409` | `EXERCICIO_CONCLUIDO` / `TREINO_CONCLUIDO` | Exercício validado / treino concluído pelo treinador |
| `400` | `FEEDBACK_INVALIDO` | Feedback do treinador vazio, só com espaços, acima de 1.000 caracteres ou com `avaliacao` inválida (vem `campos`) |
| `404` | `FEEDBACK_NAO_ENCONTRADO` | Edição sem feedback registrado na submissão atual |
| `409` | `FEEDBACK_JA_REGISTRADO` | Segundo registro no mesmo vídeo (use a edição) |
| `503` | `ARMAZENAMENTO_INDISPONIVEL` | Storage fora do ar ou `.env` sem as variáveis `SUPABASE_*` |

Qualquer erro que o app não trate de forma específica pode cair na tela genérica "Não foi possível concluir", usando `detail` como texto.

### Feedback do treinador (US45/US46)

`exercicios/<item_id>/video/feedback/` age sempre sobre a **submissão atual** do exercício. Só o treinador da carteira do aluno usa a rota (RN11, RN03); aluno recebe `403`.

- `POST` (US45) com `{ "texto", "avaliacao"? }` → `201`. `texto`: obrigatório, sem ser só espaços, até 1.000 caracteres (RNF14). `avaliacao` (opcional): `CONCLUIDO` ou `CORRIGIR`, grava o status do exercício (RN06). `CORRIGIR` libera uma nova tentativa de vídeo; sem `avaliacao`, o status não muda.
- `PATCH` (US46) com os mesmos campos → `200`. Só o autor edita (`403` para outro treinador). Texto inválido devolve `400` e mantém o anterior. `editadoEm` só muda quando o texto muda.
- Resposta: `{ "id", "texto", "criadoEm", "editadoEm", "exercicioStatus" }`.
- Com o treino concluído, as duas respondem `409 TREINO_CONCLUIDO`. Não há exclusão: o RF3606 segue como Posterior, e `DELETE` responde `405`.
- Registrar o feedback trava o vídeo para o aluno (RN10, `VIDEO_AVALIADO`). Registrar, ou editar mudando algo, gera uma notificação ao aluno (abaixo).

### Configuração e cuidados

- Variáveis em `.env.example`: `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (só no backend), `SUPABASE_BUCKET_VIDEOS`, `SUPABASE_PREFIXO` (a sua pasta no bucket compartilhado, como `dev-maria`), `VIDEO_MAX_BYTES` e `VIDEO_MAX_SEGUNDOS`.
- O bucket é **privado** e sem policies, com o mesmo limite de tamanho de `VIDEO_MAX_BYTES` e os tipos `video/mp4, video/quicktime`.
- Apagar a ficha do vídeo (edição ou exclusão do treino, exclusão da conta) apaga o arquivo do Storage (`apps/videos/signals.py`, RN05), incluindo todas as tentativas.
- **Envios não confirmados (RNF15):** se o app sobe o arquivo e fecha antes do passo 3, o arquivo fica sem ficha. `python manage.py limpar_videos_orfaos` (ou `--simular`) apaga os que têm mais de 2 horas, só na pasta `SUPABASE_PREFIXO`. Rode periodicamente (ex.: cron diário).

## API: Notificações (US48, US46 CA03)

Avisos in-app ao aluno quando o treinador registra ou edita o feedback de um vídeo dele. O código fica em `apps/notificacoes/`. Só o aluno dono do vídeo recebe (RN03, RNF09), e cada usuário só enxerga as próprias notificações.

| Rota | Resposta | Uso |
| --- | --- | --- |
| `GET /api/notificacoes/contagem/` | `{ "naoLidas" }` | Consultada pelo app a cada 60 s com a aba visível e ao voltar ao app |
| `GET /api/notificacoes/` | `{ "naoLidas", "itens" }` (20 mais recentes) | Ao abrir o sino. Cada item: `id`, `tipo` (`FEEDBACK_REGISTRADO` ou `FEEDBACK_EDITADO`), `lida`, `criadaEm`, `treinadorNome`, `treinoId`, `exercicioId`, `exercicioNome`, `tentativa` |
| `PATCH /api/notificacoes/<id>/lida/` | `204` | Ao abrir o aviso. Notificação de outro usuário: `404` |
| `POST /api/notificacoes/lidas/` | `204` | "Marcar todas como lidas" |

Se o aluno ainda não leu o aviso de um feedback e o treinador o edita, o mesmo aviso é reaproveitado (passa a "editado" e sobe para o topo), em vez de acumular alertas repetidos. Não há envio em tempo real (sem WebSocket).
