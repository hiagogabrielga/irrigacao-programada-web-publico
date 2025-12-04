"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import Link from "next/link";
import { Droplets, Eye, EyeOff } from "lucide-react";
import GridMotion from "@/hooks/GrindMotion";
import TextType from "@/hooks/TextType";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import ToastNotice from "@/components/ToastNotice";



const rotaBaseFront = process.env.NEXT_PUBLIC_FRONT_URL|| "http://localhost:3000";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
// NOTE: garanta que o container pai defina a largura/altura adequadas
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

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // você pode manter seus states de erro/ok se quiser,
  // mas para o toast vamos centralizar aqui:
  const [toast, setToast] = useState({
    open: false,
    status: "sucesso", // "sucesso" | "erro"
    texto: "",
    duracao: 5000,
  });

  async function handleSubmit(e) {
    e.preventDefault();

    // validações simples
    if (!email || !senha) {
      setToast({
        open: true,
        status: "erro",
        texto: "Preencha email e senha.",
        duracao: 4000,
      });
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch(`${API_URL}/auth`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, senha }),
        credentials: "include",
      });

      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        //console.log(data.mensage)
        const msg = "Falha ao autenticar.";
        // 👉 mostra o toast de erro (NÃO renderize JSX aqui)
        setToast({
          open: true,
          status: "erro",
          texto: msg,
          duracao: 5000,
        });
        throw new Error(msg);
      }

      if (!data?.success || !data?.payload?.user) {
        setToast({
          open: true,
          status: "erro",
          texto: "Resposta inesperada do servidor.",
          duracao: 5000,
        });
        throw new Error("Resposta inesperada do servidor.");
      }

      // salva cookie (somente dados do usuário)
      Cookies.set("melitech_user", JSON.stringify(data.payload.user), {
        expires: 7,
        sameSite: "lax",
        secure: true,
        path: "/",
      });
      // 👉 mostra o toast de sucesso
      setToast({
        open: true,
        status: "sucesso",
        texto: "Login realizado com sucesso!",
        duracao: 3000,
      });

      // redireciona após um pequeno delay (opcional)
      setTimeout(() => {
        router.push("/meusControladores");
      }, 300);
    } catch (err) {
      // se quiser, pode fazer um fallback aqui também
      if (!toast.open) {
        setToast({
          open: true,
          status: "erro",
          texto: "Erro desconhecido ao autenticar.",
          duracao: 5000,
        });
      }
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className={styles.container}>
      {toast.open && (
        <ToastNotice
          status={toast.status}
          texto={toast.texto}
          duracao={toast.duracao}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        />
      )}
      <GridMotion className={styles.grid} items={items} />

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
          <h2>Bem-vindo de volta</h2>
          <h3>Entre com suas credenciais para acessar o sistema</h3>
        </div>

        <div className={styles.containerLogin}>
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
                type={showPassword ? "text" : "password"}
                placeholder="irrigado#123"
                autoComplete="current-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setShowPassword((v) => !v)}
                className={styles.togglePassword}
                disabled={loading}
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>
          </label>

          <Link href="#">Esqueceu a senha?</Link>
        </div>

        <button className={styles.botaoLogin} type="submit" disabled={loading}>
          {loading ? "Entrando…" : "Login"}
        </button>

        <div className={styles.or}>
          <hr />
          <span>OU</span>
          <hr />
        </div>
        <Link href="./criarConta" className={styles.botaoCriar}>
          Criar conta
        </Link>
      </form>
    </div>
  );
}
