from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from apps.videos.tests import BaseVideo

from .models import Notificacao


class NotificacoesFeedbackTests(BaseVideo, APITestCase):
    """US48 (RF3607) / US46 CA03 — O aluno é avisado quando o treinador registra ou edita o feedback."""

    def setUp(self):
        self.criar_cenario()
        self.video = self.criar_video()
        self.url_feedback = reverse("video-feedback-treinador", kwargs={"item_id": self.item.id})

    def registrar(self, **dados):
        self.client.force_authenticate(user=self.treinador)
        return self.client.post(self.url_feedback, {"texto": "Boa base.", **dados}, format="json")

    def editar(self, **dados):
        self.client.force_authenticate(user=self.treinador)
        return self.client.patch(self.url_feedback, dados, format="json")

    def como(self, usuario):
        self.client.force_authenticate(user=usuario)
        return self.client

    def contagem(self, usuario):
        return self.como(usuario).get(reverse("notificacoes-contagem")).data["naoLidas"]

    # --- CA01: registrar gera o alerta ---

    def test_ca01_registrar_feedback_notifica_o_aluno(self):
        self.registrar()

        notificacao = Notificacao.objects.get()
        self.assertEqual(notificacao.destinatario, self.aluno)
        self.assertEqual(notificacao.tipo, Notificacao.Tipo.FEEDBACK_REGISTRADO)
        self.assertEqual(self.contagem(self.aluno), 1)

    def test_falha_ao_registrar_nao_notifica(self):
        self.registrar(texto="   ")

        self.assertFalse(Notificacao.objects.exists())

    # --- CA02: editar gera novo alerta, sem acumular repetidos ---

    def test_ca02_edicao_com_aviso_pendente_reaproveita_o_aviso_como_editado(self):
        self.registrar()
        anterior = Notificacao.objects.get()

        self.editar(texto="Abaixe o quadril.")

        notificacao = Notificacao.objects.get()
        self.assertEqual(notificacao.tipo, Notificacao.Tipo.FEEDBACK_EDITADO)
        self.assertGreaterEqual(notificacao.criada_em, anterior.criada_em)
        self.assertEqual(self.contagem(self.aluno), 1)

    def test_ca02_edicao_depois_de_lida_cria_novo_aviso(self):
        self.registrar()
        self.como(self.aluno).post(reverse("notificacoes-lidas"))

        self.editar(texto="Abaixe o quadril.")

        self.assertEqual(Notificacao.objects.count(), 2)
        self.assertEqual(self.contagem(self.aluno), 1)

    def test_ca02_mudar_so_a_avaliacao_tambem_avisa(self):
        self.registrar()
        self.como(self.aluno).post(reverse("notificacoes-lidas"))

        self.editar(texto="Boa base.", avaliacao="CORRIGIR")

        self.assertEqual(self.contagem(self.aluno), 1)

    def test_ca02_edicao_sem_mudanca_nao_avisa(self):
        self.registrar()
        self.como(self.aluno).post(reverse("notificacoes-lidas"))

        self.editar(texto="Boa base.")

        self.assertEqual(self.contagem(self.aluno), 0)

    # --- CA03: destinatário único (RN03, RNF09) ---

    def test_ca03_so_o_dono_do_video_ve_o_aviso(self):
        self.registrar()

        lista = self.como(self.outro_aluno).get(reverse("notificacoes"))

        self.assertEqual(lista.data, {"naoLidas": 0, "itens": []})
        self.assertEqual(self.contagem(self.outro_aluno), 0)
        self.assertEqual(self.contagem(self.treinador), 0)

    def test_ca03_nao_marca_aviso_de_outro_usuario(self):
        self.registrar()
        notificacao = Notificacao.objects.get()

        resposta = self.como(self.outro_aluno).patch(
            reverse("notificacao-lida", kwargs={"notificacao_id": notificacao.id})
        )

        self.assertEqual(resposta.status_code, status.HTTP_404_NOT_FOUND)
        notificacao.refresh_from_db()
        self.assertIsNone(notificacao.lida_em)

    # --- CA04: o aviso leva ao feedback no exercício ---

    def test_ca04_lista_traz_o_caminho_do_exercicio(self):
        self.registrar()

        resposta = self.como(self.aluno).get(reverse("notificacoes"))

        self.assertEqual(resposta.status_code, status.HTTP_200_OK)
        self.assertEqual(resposta.data["naoLidas"], 1)
        item = resposta.data["itens"][0]
        self.assertEqual(item["tipo"], Notificacao.Tipo.FEEDBACK_REGISTRADO)
        self.assertFalse(item["lida"])
        self.assertEqual(item["treinoId"], self.treino.id)
        self.assertEqual(item["exercicioId"], self.item.id)
        self.assertEqual(item["exercicioNome"], "Bandeja")
        self.assertEqual(item["tentativa"], 1)
        self.assertEqual(item["treinadorNome"], "treinador")

    def test_marcar_uma_como_lida(self):
        self.registrar()
        notificacao = Notificacao.objects.get()

        resposta = self.como(self.aluno).patch(
            reverse("notificacao-lida", kwargs={"notificacao_id": notificacao.id})
        )

        self.assertEqual(resposta.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(self.contagem(self.aluno), 0)
        self.assertTrue(self.como(self.aluno).get(reverse("notificacoes")).data["itens"][0]["lida"])

    def test_marcar_todas_como_lidas(self):
        self.registrar()
        segundo = self.criar_video(caminho="dev/aluno_1/item_1/outro.mp4", tentativa=2)
        self.avaliar(segundo)
        Notificacao.objects.create(
            destinatario=self.aluno, tipo=Notificacao.Tipo.FEEDBACK_REGISTRADO,
            feedback=segundo.feedback_treinador, criada_em=segundo.enviado_em,
        )

        resposta = self.como(self.aluno).post(reverse("notificacoes-lidas"))

        self.assertEqual(resposta.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(self.contagem(self.aluno), 0)

    def test_sem_login_nao_consulta(self):
        resposta = self.client.get(reverse("notificacoes-contagem"))

        self.assertIn(resposta.status_code, (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN))
