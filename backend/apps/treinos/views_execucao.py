from django.db import IntegrityError, transaction
from django.db.models import Prefetch
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.contas.permissions import IsAluno, IsTreinador, ROTA_PROTEGIDA
from apps.videos.models import VideoExecucao

from .models import DificuldadeAluno, FeedbackAluno, Treino
from .serializers_execucao import (
    AvaliarConclusaoTreinadorSerializer,
    DificuldadeAlunoSerializer,
    FeedbackAlunoSerializer,
    RegistrarStatusAlunoSerializer,
    SalvarDificuldadeAlunoSerializer,
    SalvarFeedbackAlunoSerializer,
    TreinoDetalheSerializer,
    TreinoStatusConsultaSerializer,
)


def _validar_acesso_treino(usuario, treino):
    aluno = treino.planejamento.aluno
    if usuario.is_treinador and aluno.treinador_id == usuario.pk:
        return
    if usuario.is_aluno and aluno.pk == usuario.pk:
        return
    raise PermissionDenied("Você não tem permissão para acessar este treino.")


def _obter_treino_com_permissao(request, treino_id, *, bloquear_linha=False, incluir_exercicios=False):
    queryset = Treino.objects.select_related("planejamento__aluno", "planejamento__treinador")
    if bloquear_linha:
        queryset = queryset.select_for_update(of=("self",))
    if incluir_exercicios:
        queryset = queryset.prefetch_related(
            "exercicios__feedback_aluno__aluno",
            "exercicios__dificuldade_aluno__aluno",
            # US42: todas as tentativas de vídeo com o feedback do treinador, numa consulta só.
            Prefetch(
                "exercicios__videos",
                queryset=VideoExecucao.objects.select_related("feedback_treinador").order_by("-tentativa"),
            ),
        )
    treino = get_object_or_404(queryset, pk=treino_id)
    _validar_acesso_treino(request.user, treino)
    return treino


class TreinoDetalheView(APIView):
    """Consulta completa do treino (usada pela tela DetalheTreino)."""

    permission_classes = [*ROTA_PROTEGIDA]

    def get(self, request, treino_id: int):
        treino = _obter_treino_com_permissao(request, treino_id, incluir_exercicios=True)
        serializer = TreinoDetalheSerializer(treino)
        return Response(serializer.data, status=status.HTTP_200_OK)


class TreinoStatusView(APIView):
    """US23 (RF2306) — Consultar status do treino (Treinador da carteira ou próprio Aluno)."""

    permission_classes = [*ROTA_PROTEGIDA]

    def get(self, request, treino_id: int):
        treino = _obter_treino_com_permissao(request, treino_id)
        serializer = TreinoStatusConsultaSerializer(treino)
        return Response(serializer.data, status=status.HTTP_200_OK)


class TreinoRegistrarStatusAlunoView(APIView):
    """US29 (RF2312) — Aluno marca treino como FEITO (idempotente) ou desfaz para EM_ANDAMENTO."""

    permission_classes = [*ROTA_PROTEGIDA, IsAluno]

    def patch(self, request, treino_id: int):
        serializer = RegistrarStatusAlunoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        novo_status = serializer.validated_data["status"]

        with transaction.atomic():
            treino = _obter_treino_com_permissao(request, treino_id, bloquear_linha=True)

            if treino.esta_concluido:
                return Response(
                    {"detail": "Treinos já concluídos pelo treinador não podem ter o status alterado."},
                    status=status.HTTP_409_CONFLICT,
                )

            if novo_status == Treino.Status.FEITO:
                if treino.status != Treino.Status.FEITO:
                    treino.status = Treino.Status.FEITO
                    treino.realizado_em = timezone.now()
                    treino.save(update_fields=["status", "realizado_em"])
            elif novo_status == Treino.Status.EM_ANDAMENTO:
                if treino.status == Treino.Status.CORRIGIR_REFAZER:
                    return Response(
                        {"detail": "Treino devolvido para correção deve ser marcado como Feito após nova execução."},
                        status=status.HTTP_409_CONFLICT,
                    )
                if treino.status != Treino.Status.EM_ANDAMENTO:
                    treino.status = Treino.Status.EM_ANDAMENTO
                    treino.realizado_em = None
                    treino.save(update_fields=["status", "realizado_em"])

        return Response(TreinoStatusConsultaSerializer(treino).data, status=status.HTTP_200_OK)


class TreinoConcluirTreinadorView(APIView):
    """US15 (RF1215) — Treinador registra conclusão irreversível (CONCLUIDO) ou devolve (CORRIGIR_REFAZER)."""

    permission_classes = [*ROTA_PROTEGIDA, IsTreinador]

    def patch(self, request, treino_id: int):
        serializer = AvaliarConclusaoTreinadorSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        novo_status = serializer.validated_data["status"]

        with transaction.atomic():
            treino = _obter_treino_com_permissao(request, treino_id, bloquear_linha=True)

            if treino.esta_concluido:
                return Response(
                    {"detail": "Este treino já foi concluído e não pode mais ser alterado."},
                    status=status.HTTP_409_CONFLICT,
                )

            treino.status = novo_status
            treino.save(update_fields=["status"])

        return Response(TreinoStatusConsultaSerializer(treino).data, status=status.HTTP_200_OK)

def _obter_item_treino_do_aluno(request, item_id):
    treinos = Treino.objects.select_related("planejamento__aluno").select_for_update(of=("self",))
    treino = get_object_or_404(treinos, exercicios__pk=item_id)
    _validar_acesso_treino(request.user, treino)
    item = get_object_or_404(treino.exercicios.select_related("feedback_aluno__aluno"), pk=item_id)
    return treino, item


class ItemTreinoFeedbackAlunoView(APIView):
    """US49 (RF3608 — POST) e US50 (RF3609 — PATCH) — Registrar e editar feedback do aluno."""

    permission_classes = [*ROTA_PROTEGIDA, IsAluno]

    def post(self, request, item_id: int):
        """US49 (RF3608) — Registrar feedback único do aluno enquanto o treino não estiver concluído."""
        serializer = SalvarFeedbackAlunoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            with transaction.atomic():
                treino, item = _obter_item_treino_do_aluno(request, item_id)

                if treino.esta_concluido:
                    return Response(
                        {"detail": "Não é possível registrar feedback em um treino já concluído."},
                        status=status.HTTP_409_CONFLICT,
                    )

                if hasattr(item, "feedback_aluno"):
                    return Response(
                        {"detail": "Você já registrou um feedback para este exercício. Utilize a edição."},
                        status=status.HTTP_409_CONFLICT,
                    )

                feedback = FeedbackAluno.objects.create(
                    item_treino=item,
                    aluno=request.user,
                    texto=serializer.validated_data["texto"],
                )
        except IntegrityError:
            return Response(
                {"detail": "Você já registrou um feedback para este exercício. Utilize a edição."},
                status=status.HTTP_409_CONFLICT,
            )

        return Response(
            FeedbackAlunoSerializer(feedback).data,
            status=status.HTTP_201_CREATED,
        )

    def patch(self, request, item_id: int):
        """US50 (RF3609) — Editar feedback do próprio aluno enquanto o treino não estiver concluído."""
        serializer = SalvarFeedbackAlunoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        with transaction.atomic():
            treino, item = _obter_item_treino_do_aluno(request, item_id)

            if not hasattr(item, "feedback_aluno"):
                return Response(
                    {"detail": "Nenhum feedback encontrado para este exercício."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            feedback = item.feedback_aluno
            if feedback.aluno_id != request.user.id:
                raise PermissionDenied("Apenas o autor pode editar este feedback.")

            if treino.esta_concluido:
                return Response(
                    {"detail": "Não é possível editar feedback de um treino já concluído."},
                    status=status.HTTP_409_CONFLICT,
                )

            feedback.texto = serializer.validated_data["texto"]
            feedback.editado_em = timezone.now()
            feedback.save(update_fields=["texto", "editado_em"])

        return Response(
            FeedbackAlunoSerializer(feedback).data,
            status=status.HTTP_200_OK,
        )

def _obter_item_treino_dificuldade_do_aluno(request, item_id):
    treinos = Treino.objects.select_related("planejamento__aluno").select_for_update(of=("self",))
    treino = get_object_or_404(treinos, exercicios__pk=item_id)
    _validar_acesso_treino(request.user, treino)
    item = get_object_or_404(treino.exercicios.select_related("dificuldade_aluno__aluno"), pk=item_id)
    return treino, item


class ItemTreinoDificuldadeAlunoView(APIView):
    """US13 (RF1213 — POST) e US14 (RF1214 — PATCH) — Registrar e editar dificuldade (1 a 5) do aluno."""

    permission_classes = [*ROTA_PROTEGIDA, IsAluno]

    def post(self, request, item_id: int):
        """US13 (RF1213) — Registrar dificuldade única (1 a 5) enquanto o treino não estiver concluído."""
        serializer = SalvarDificuldadeAlunoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            with transaction.atomic():
                treino, item = _obter_item_treino_dificuldade_do_aluno(request, item_id)

                if treino.esta_concluido:
                    return Response(
                        {"detail": "Não é possível registrar dificuldade em um treino já concluído."},
                        status=status.HTTP_409_CONFLICT,
                    )

                if hasattr(item, "dificuldade_aluno"):
                    return Response(
                        {"detail": "Você já registrou a dificuldade para este exercício. Utilize a edição."},
                        status=status.HTTP_409_CONFLICT,
                    )

                dificuldade = DificuldadeAluno.objects.create(
                    item_treino=item,
                    aluno=request.user,
                    nota=serializer.validated_data["nota"],
                )
        except IntegrityError:
            return Response(
                {"detail": "Você já registrou a dificuldade para este exercício. Utilize a edição."},
                status=status.HTTP_409_CONFLICT,
            )

        return Response(
            DificuldadeAlunoSerializer(dificuldade).data,
            status=status.HTTP_201_CREATED,
        )

    def patch(self, request, item_id: int):
        """US14 (RF1214) — Editar dificuldade do próprio aluno enquanto o treino não estiver concluído."""
        serializer = SalvarDificuldadeAlunoSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        with transaction.atomic():
            treino, item = _obter_item_treino_dificuldade_do_aluno(request, item_id)

            if not hasattr(item, "dificuldade_aluno"):
                return Response(
                    {"detail": "Nenhuma dificuldade registrada para este exercício."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            dificuldade = item.dificuldade_aluno
            if dificuldade.aluno_id != request.user.id:
                raise PermissionDenied("Apenas o autor pode editar esta dificuldade.")

            if treino.esta_concluido:
                return Response(
                    {"detail": "Não é possível editar dificuldade de um treino já concluído."},
                    status=status.HTTP_409_CONFLICT,
                )

            dificuldade.nota = serializer.validated_data["nota"]
            dificuldade.editado_em = timezone.now()
            dificuldade.save(update_fields=["nota", "editado_em"])

        return Response(
            DificuldadeAlunoSerializer(dificuldade).data,
            status=status.HTTP_200_OK,
        )