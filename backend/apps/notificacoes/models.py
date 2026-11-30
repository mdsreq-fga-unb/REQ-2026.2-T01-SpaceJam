from django.conf import settings
from django.db import models


class Notificacao(models.Model):
    """US48 (RF3607) / US46 CA03 — Alerta in-app para o aluno sobre o feedback do treinador.

    Só o aluno dono do vídeo recebe (RN03, RNF09). O app consulta a contagem de não
    lidas periodicamente; não há envio em tempo real.
    """

    class Tipo(models.TextChoices):
        FEEDBACK_REGISTRADO = "FEEDBACK_REGISTRADO", "Feedback registrado"
        FEEDBACK_EDITADO = "FEEDBACK_EDITADO", "Feedback editado"

    destinatario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notificacoes",
        limit_choices_to={"papel": "ALUNO"},
    )
    tipo = models.CharField(max_length=30, choices=Tipo.choices)
    feedback = models.ForeignKey(
        "videos.FeedbackTreinador", on_delete=models.CASCADE, related_name="notificacoes"
    )
    criada_em = models.DateTimeField()
    lida_em = models.DateTimeField(null=True, blank=True)

    class Meta:
        verbose_name = "Notificação"
        verbose_name_plural = "Notificações"
        ordering = ["-criada_em", "-id"]
        indexes = [models.Index(fields=["destinatario", "lida_em"], name="notificacao_nao_lidas")]

    @property
    def lida(self):
        return self.lida_em is not None

    def __str__(self):
        return f"{self.get_tipo_display()} para {self.destinatario.username}"
