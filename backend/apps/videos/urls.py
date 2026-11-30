from django.urls import path

from .views import (
    FeedbackTreinadorView,
    MeusVideosView,
    SolicitarEnvioVideoView,
    VideoExecucaoTreinadorView,
    VideoExecucaoView,
)


# Incluídas em /api/treinos/, ao lado de exercicios/<id>/feedback-aluno/.
urlpatterns = [
    path(
        "exercicios/<int:item_id>/video/upload-url/",
        SolicitarEnvioVideoView.as_view(),
        name="video-execucao-upload-url",
    ),
    path(
        "exercicios/<int:item_id>/video/",
        VideoExecucaoView.as_view(),
        name="video-execucao",
    ),
    path("meus-videos/", MeusVideosView.as_view(), name="meus-videos"),
    path(
        "exercicios/<int:item_id>/video-aluno/",
        VideoExecucaoTreinadorView.as_view(),
        name="video-execucao-treinador",
    ),
    # US45/US46 — feedback do treinador na submissão atual do exercício.
    path(
        "exercicios/<int:item_id>/video/feedback/",
        FeedbackTreinadorView.as_view(),
        name="video-feedback-treinador",
    ),
]
