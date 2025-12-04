"use client";
import React, { useState } from "react";
import styles from "./page.module.css"; // reaproveite seus estilos
import Link from "next/link";
import { Droplets, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
const GridMotion = dynamic(() => import("@/hooks/GrindMotion"), {
  ssr: false,
});
import TextType from "@/hooks/TextType";
import ToastNotice from "@/components/ToastNotice";

const rotaBaseFront = process.env.NEXT_PUBLIC_FRONT_URL|| "http://localhost:3000";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const items = [
  `${rotaBaseFront}/img/imagem1.jpeg`,
  `${rotaBaseFront}/img/imagem2.jpeg`,
  `${rotaBaseFront}/img/imagem3.jpeg`,
  `${rotaBaseFront}/img/imagem4.jpeg`,
  `${rotaBaseFront}/img/imagem5.jpeg`,
  `${rotaBaseFront}/img/imagem6.jpeg`,
  `${rotaBaseFront}/img/imagem7.jpeg`,
  `${rotaBaseFront}/img/imagem4.jpeg`,
  `${rotaBaseFront}/img/imagem2.jpeg`,
  `${rotaBaseFront}/img/imagem5.jpeg`,
  `${rotaBaseFront}/img/imagem1.jpeg`,
  `${rotaBaseFront}/img/imagem3.jpeg`,
  `${rotaBaseFront}/img/imagem6.jpeg`,
  `${rotaBaseFront}/img/imagem7.jpeg`,
  `${rotaBaseFront}/img/imagem3.jpeg`,
  `${rotaBaseFront}/img/imagem1.jpeg`,
  `${rotaBaseFront}/img/imagem2.jpeg`,
  `${rotaBaseFront}/img/imagem7.jpeg`,
  `${rotaBaseFront}/img/imagem4.jpeg`,
  `${rotaBaseFront}/img/imagem5.jpeg`,
  `${rotaBaseFront}/img/imagem6.jpeg`,
  `${rotaBaseFront}/img/imagem1.jpeg`,
  `${rotaBaseFront}/img/imagem2.jpeg`,
  `${rotaBaseFront}/img/imagem3.jpeg`,
  `${rotaBaseFront}/img/imagem4.jpeg`,
  `${rotaBaseFront}/img/imagem5.jpeg`,
  `${rotaBaseFront}/img/imagem6.jpeg`,
  `${rotaBaseFront}/img/imagem7.jpeg`,
];

export default function CriarConta() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");

  const [showPass1, setShowPass1] = useState(false);
  const [showPass2, setShowPass2] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // opcional (mantido)
  const [okMessage, setOkMessage] = useState(""); // opcional (mantido)

  // estado do toast
  const [toast, setToast] = useState({
    open: false,
    status: "sucesso", // "sucesso" | "erro"
    texto: "",
    duracao: 5000,
  });

  function validarCampos() {
    if (!nome || nome.trim().length < 2)
      return "Informe seu nome (mín. 2 caracteres).";
    const emailOk = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);
    if (!emailOk) return "Email inválido.";
    if (!senha || senha.length < 6)
      return "A senha deve ter pelo menos 6 caracteres.";
    if (senha !== confirmar) return "As senhas não conferem.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setOkMessage("");

    const msg = validarCampos();
    if (msg) {
      setError(msg);
      setToast({ open: true, status: "erro", texto: msg, duracao: 4000 });
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ nome, email, senha }),
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        const msg =
          (data && (data.message || data.error)) || "Falha ao registrar.";
        setToast({ open: true, status: "erro", texto: msg, duracao: 5000 });
        throw new Error(msg);
      }

      // aceita tanto { success: true, payload: { user } } quanto 201 sem corpo
      if (data?.success === false) {
        const msg2 = data?.message || "Falha ao registrar.";
        setToast({ open: true, status: "erro", texto: msg2, duracao: 5000 });
        throw new Error(msg2);
      }

      setOkMessage("Conta criado com sucesso!");
      setToast({
        open: true,
        status: "sucesso",
        texto: "Conta criada com sucesso!",
        duracao: 3000,
      });

      // redireciona após breve feedback
      setTimeout(() => router.push("/login"), 500);
    } catch (err) {
      setError(err?.message || "Erro desconhecido ao registrar.");
      if (!toast.open) {
        setToast({
          open: true,
          status: "erro",
          texto: "Erro desconhecido ao registrar.",
          duracao: 5000,
        });
      }
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className={styles.container}>
      {/* toast topo/centro */}
      {toast.open && (
        <ToastNotice
          status={toast.status}
          texto={toast.texto}
          duracao={toast.duracao}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        />
      )}

      <GridMotion items={items} />

      <div className={styles.gridMotion}>
        <TextType
          className={styles.textoFodA}
          text={["MELITECH", "\nMeliponário\nIFRO Vilhena"]}
          typingSpeed={75}
          pauseDuration={2500}
          showCursor={true}
          cursorCharacter="|"
        />
      </div>

      <form className={styles.formulario} onSubmit={handleSubmit} noValidate>
        <div className={styles.boasVindas}>
          <h2>Criar conta</h2>
          <h3>Preencha os dados para começar</h3>
        </div>

        <div className={styles.containerLogin}>
          <label className={styles.containerEmail} htmlFor="nome">
            <span>Nome</span>
            <input
              id="nome"
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              disabled={loading}
            />
          </label>

          <label className={styles.containerEmail} htmlFor="email">
            <span>Email</span>
            <input
              id="email"
              type="email"
              placeholder="seu@gmail.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </label>

          <label className={styles.containerPassword} htmlFor="senha">
            <span>Senha</span>
            <div className={styles.inputButon}>
              <input
                id="senha"
                type={showPass1 ? "text" : "password"}
                placeholder="mín. 6 caracteres"
                autoComplete="new-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                aria-label={showPass1 ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setShowPass1((v) => !v)}
                className={styles.togglePassword}
                disabled={loading}
              >
                {showPass1 ? <Eye /> : <EyeOff />}
              </button>
            </div>
          </label>

          <label className={styles.containerPassword} htmlFor="confirmar">
            <span>Confirmar senha</span>
            <div className={styles.inputButon}>
              <input
                id="confirmar"
                type={showPass2 ? "text" : "password"}
                placeholder="confirmar senha"
                autoComplete="new-password"
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                aria-label={
                  showPass2 ? "Ocultar confirmação" : "Mostrar confirmação"
                }
                onClick={() => setShowPass2((v) => !v)}
                className={styles.togglePassword}
                disabled={loading}
              >
                {showPass2 ? <Eye /> : <EyeOff />}
              </button>
            </div>
          </label>
        </div>

        <button className={styles.botaoLogin} type="submit" disabled={loading}>
          {loading ? "Criando…" : "Criar conta"}
        </button>

        <div className={styles.or}>
          <hr />
          <span>OU</span>
          <hr />
        </div>
        <Link href="/login" className={styles.botaoCriar}>
          Já tenho conta
        </Link>
      </form>
    </div>
  );
}
