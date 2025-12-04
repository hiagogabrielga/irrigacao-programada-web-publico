"use client";
import React, { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { Droplet, LogOut, MapPin, Menu, X } from "lucide-react";
import styles from "./lateralBar.module.css"; // ✅ CSS separado

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function Sidebar() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [userId, setUserId] = useState("");
  const [locais, setLocais] = useState([]);
  const [loadingLocais, setLoadingLocais] = useState(false);
  const [erroLocais, setErroLocais] = useState("");
  const [jwtToken, setJwtToken] = useState(null);
  const [open, setOpen] = useState(false);

  const [showInput, setShowInput] = useState(false);
  const [nomeAmbiente, setNomeAmbiente] = useState("");

  useEffect(() => {
    const cookie = Cookies.get("melitech_user");
    if (!cookie) return;
    try {
      const dados = JSON.parse(cookie);
      setNome(dados.Nome || dados.nome || "");
      setUserId(dados.Id || dados.id || "");
    } catch (err) {
      console.error("Erro ao ler cookie melitech_user:", err);
    }
  }, []);

  async function buscarAmbientes() {
    if (!userId) return;
    setLoadingLocais(true);
    setErroLocais("");
    try {
      const headers = { "Content-Type": "application/json" };
      if (jwtToken) headers["Authorization"] = `Bearer ${jwtToken}`;

      const resp = await fetch(`${API_URL}/ambiente/user`, {
        method: "GET",
        headers,
        credentials: "include",
      });

      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        throw new Error(
          data?.message || data?.error || "Falha ao buscar locais."
        );
      }
      const data = await resp.json().catch(() => []);
      const lista = Array.isArray(data)
        ? data
        : data?.payload && Array.isArray(data.payload)
        ? data.payload
        : [];
      setLocais(lista);
    } catch (err) {
      setErroLocais(err?.message || "Erro ao carregar locais.");
    } finally {
      setLoadingLocais(false);
    }
  }

  // envia o ambiente — só quando válido
  async function adcionarAmbientes() {
    // validações de segurança no front
    const nomeTrim = (nomeAmbiente || "").trim();
    if (!nomeTrim) {
      setErroLocais("O nome do ambiente não pode ficar vazio.");
      return;
    }
    if (nomeTrim.length > 50) {
      setErroLocais("O nome do ambiente não pode ter mais de 50 caracteres.");
      return;
    }

    setLoadingLocais(true);
    setErroLocais("");
    try {
      const resp = await fetch(`${API_URL}/ambiente/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ Nome: nomeTrim }),
      });

      if (!resp.ok) {
        const data = await resp.json().catch(() => ({}));
        // limpa o campo mesmo se ocorrer erro de servidor? opcional
        // setNomeAmbiente("");
        throw new Error(
          data?.message || data?.error || "Falha ao enviar local."
        );
      }

      // sucesso -> recarregar lista
      setNomeAmbiente("");
      setShowInput(false);
      buscarAmbientes();
    } catch (err) {
      setErroLocais(err?.message || "Erro ao enviar local.");
    } finally {
      setLoadingLocais(false);
    }
  }

  useEffect(() => {
    buscarAmbientes();
  }, [userId]);

  const clearAllCookies = () => {
    const all = Cookies.get();
    Object.keys(all).forEach((k) => {
      Cookies.remove(k, { path: "/" });
    });
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: { Accept: "application/json" },
        credentials: 'include'
        // credentials: "include",
      }).catch(() => {});
    } finally {
      clearAllCookies();
      router.push("/login");
    }
  };

  const inicial = useMemo(
    () => (nome?.trim() ? nome.trim()[0].toUpperCase() : "U"),
    [nome]
  );

  // fecha o drawer ao navegar
  const handleItemClick = () => setOpen(false);

  // Handler do botão: se input não está visível, abre; se está visível, tenta salvar
  const handleAddButton = () => {
    if (!showInput) {
      setErroLocais("");
      setShowInput(true);
      return;
    }
    // se já está mostrando input, tenta enviar (validações dentro de adcionarAmbientes)
    adcionarAmbientes();
  };

  return (
    <>
      {/* Botão flutuante para abrir no mobile */}
      <button
        className={styles.mobileToggle}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay para mobile */}
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)} />
      )}

      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ""}`}>
        {/* Cabeçalho do usuário */}
        <div className={styles.header}>
          <div className={styles.avatar}>{inicial}</div>
          <div className={styles.userBlock}>
            <strong className={styles.userName}>
              {nome.split(" ")[0] || "Usuário"}
            </strong>
          </div>
        </div>

        {/* Lista de locais */}
        <section className={styles.section}>
          <h4 className={styles.sectionTitle}>Meus locais</h4>
          {loadingLocais && <p className={styles.muted}>Carregando locais…</p>}
          {!loadingLocais && erroLocais && (
            <p className={`${styles.muted} ${styles.errorText}`}>
              {erroLocais}
            </p>
          )}
          {!loadingLocais && !erroLocais && locais?.length === 0 && (
            <p className={styles.muted}>
              Você ainda não possui locais vinculados.
            </p>
          )}
          {!loadingLocais && locais?.length > 0 && (
            <ul className={styles.list}>
              {locais.map((l) => {
                const key = l?.id || l?.Id || l?.ID || l?.nome || String(l);
                const nomeLocal = l?.nome || l?.Nome || String(l);
                return (
                  <li
                    key={key}
                    className={styles.item}
                    onClick={handleItemClick}
                  >
                    <MapPin size={16} />
                    <span className={styles.itemText}>{nomeLocal}</span>
                  </li>
                );
              })}
            </ul>
          )}
          <div className={styles.list}>
            <div
              className={styles.nomeAmbiente}
              style={showInput ? { height: "70px" } : { height: "0px" }}
            >
              <button
                className={styles.close}
                onClick={() => {
                  setShowInput(false);
                  setNomeAmbiente("");
                  setErroLocais("");
                }}
              >
                <X />
              </button>
              <span className={styles.spanInput}>Nome do ambiente</span>
              <input
                className={styles.input}
                type="text"
                placeholder="Nome do ambiente"
                value={nomeAmbiente}
                maxLength={50} // <- aqui
                onChange={(e) => {
                  // limita a 50 chars no front-end e evita espaços só
                  const val = e.target.value.slice(0, 50);
                  setNomeAmbiente(val);
                }}
              />
            </div>

            <button
              className={`${styles.butonAdd} ${
                showInput && nomeAmbiente.trim().length === 0? styles.desabilitado : ""
              }`}
              onClick={handleAddButton}
              // desabilita se input visível e campo vazio (não permite salvar vazio)
              disabled={showInput && nomeAmbiente.trim().length === 0}
            >
              {showInput ? "Salvar" : "Adicionar ambiente"}
            </button>
          </div>
        </section>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          <LogOut size={18} />
          <span>Sair</span>
        </button>
      </aside>
    </>
  );
}
