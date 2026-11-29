"""US48 (RF3607) — Notificações do aluno sobre o feedback do treinador.

    GET  notificacoes/contagem/      → {naoLidas}: leve, consultada a cada 60 s pelo app
    GET  notificacoes/               → {naoLidas, itens}: as 20 mais recentes, ao abrir o sino
    PATCH notificacoes/<id>/lida/    → marca uma como lida
    POST notificacoes/lidas/         → marca todas como lidas

Cada usuário só enxerga as próprias notificações (RN03, RNF09).
"""
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.contas.permissions import ROTA_PROTEGIDA

from .models import Notificacao

LIMITE_LISTA = 20


class NotificacaoSerializer(serializers.ModelSerializer):
    lida = serializers.BooleanField(read_only=True)
    criadaEm = serializers.DateTimeField(source="criada_em", read_only=True)
    treinadorNome = serializers.SerializerMethodField()
    treinoId = serializers.IntegerField(source="feedback.video.item_treino.treino_id", read_only=True)
    exercicioId = serializers.IntegerField(source="feedback.video.item_treino_id", read_only=True)
    exercicioNome = serializers.CharField(source="feedback.video.item_treino.nome", read_only=True)
    tentativa = serializers.IntegerField(source="feedback.video.tentativa", read_only=True)

    class Meta:
        model = Notificacao
        fields = [
            "id", "tipo", "lida", "criadaEm", "treinadorNome",
            "treinoId", "exercicioId", "exercicioNome", "tentativa",
        ]

    def get_treinadorNome(self, obj):
        treinador = obj.feedback.treinador
        return treinador.first_name or treinador.get_full_name() or treinador.username


def _minhas(request):
    return Notificacao.objects.filter(destinatario=request.user)


def _nao_lidas(request):
    return _minhas(request).filter(lida_em__isnull=True).count()


class ContagemNotificacoesView(APIView):
    permission_classes = [*ROTA_PROTEGIDA]

    def get(self, request):
        return Response({"naoLidas": _nao_lidas(request)}, status=status.HTTP_200_OK)


class NotificacoesView(APIView):
    permission_classes = [*ROTA_PROTEGIDA]

    def get(self, request):
        itens = _minhas(request).select_related(
            "feedback__treinador", "feedback__video__item_treino"
        )[:LIMITE_LISTA]
        return Response(
            {"naoLidas": _nao_lidas(request), "itens": NotificacaoSerializer(itens, many=True).data},
            status=status.HTTP_200_OK,
        )


class MarcarNotificacaoLidaView(APIView):
    permission_classes = [*ROTA_PROTEGIDA]

    def patch(self, request, notificacao_id: int):
        notificacao = get_object_or_404(_minhas(request), pk=notificacao_id)
        if notificacao.lida_em is None:
            notificacao.lida_em = timezone.now()
            notificacao.save(update_fields=["lida_em"])
        return Response(status=status.HTTP_204_NO_CONTENT)


class MarcarTodasLidasView(APIView):
    permission_classes = [*ROTA_PROTEGIDA]

    def post(self, request):
        _minhas(request).filter(lida_em__isnull=True).update(lida_em=timezone.now())
        return Response(status=status.HTTP_204_NO_CONTENT)
