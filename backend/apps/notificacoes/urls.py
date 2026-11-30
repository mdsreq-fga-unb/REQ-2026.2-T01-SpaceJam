from django.urls import path

from .views import (
    ContagemNotificacoesView,
    MarcarNotificacaoLidaView,
    MarcarTodasLidasView,
    NotificacoesView,
)

# Incluídas em /api/notificacoes/.
urlpatterns = [
    path("", NotificacoesView.as_view(), name="notificacoes"),
    path("contagem/", ContagemNotificacoesView.as_view(), name="notificacoes-contagem"),
    path("lidas/", MarcarTodasLidasView.as_view(), name="notificacoes-lidas"),
    path("<int:notificacao_id>/lida/", MarcarNotificacaoLidaView.as_view(), name="notificacao-lida"),
]
