from django.utils import timezone

from .models import Notificacao


def notificar_feedback(feedback, tipo):
    """Avisa o aluno dono do vídeo (US48 CA01–CA03). Chame dentro da transação do feedback.

    O destinatário vem do vídeo, nunca da requisição. Se o aluno ainda não leu o aviso
    anterior deste feedback, o mesmo aviso é reaproveitado (como "editado" quando for o
    caso), para não acumular alertas repetidos.
    """
    agora = timezone.now()
    pendente = feedback.notificacoes.filter(lida_em__isnull=True).first()
    if pendente is not None:
        pendente.criada_em = agora
        if tipo == Notificacao.Tipo.FEEDBACK_EDITADO:
            pendente.tipo = tipo
        pendente.save(update_fields=["criada_em", "tipo"])
        return pendente
    return Notificacao.objects.create(
        destinatario_id=feedback.video.aluno_id, tipo=tipo, feedback=feedback, criada_em=agora
    )
